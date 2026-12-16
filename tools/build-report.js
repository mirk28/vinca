/*
 * Provera integriteta baze i generisanje IZVESTAJ.md iz js/data-*.js.
 * Pokretanje:  node tools/build-report.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const JS = path.join(ROOT, 'js');

const DATA = fs.readdirSync(JS).filter(f => f.startsWith('data-')).sort();
const FILES = ['core.js', ...DATA];

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of FILES) {
  vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8'), sandbox, { filename: f });
}

const DB = sandbox.window.VINCA;
const META = DB.meta;
const culOrder = c => (META.cultures[c] ? META.cultures[c].order : 99);
const CUL_KEYS = Object.keys(META.cultures).sort((a, b) => culOrder(a) - culOrder(b));
const S = DB.sites;
S.sort((a, b) => (culOrder(a.culture) - culOrder(b.culture)) ||
  String(a.country).localeCompare(String(b.country), 'sr') || a.id.localeCompare(b.id));

/* Lokalna slika iz manifesta je ravnopravan predmet: aplikacija je spaja sa
   opisanim zapisima u pripremiPredmete, pa i izveštaj mora, inače IZVESTAJ.md
   prikazuje manji katalog od onog koji sajt zaista prikazuje. Spajanje ide pre
   provere integriteta, da se i ovi zapisi provere. */
for (const s of S) {
  const lok = (DB.images && DB.images[s.id]) || [];
  if (!lok.length) continue;
  s.finds = (s.finds || []).concat(lok.map((im, i) => ({
    fid: `${s.id}-loc${i + 1}`,
    title: im.title || im.file,
    type: im.type || 'antropomorfna',
    material: im.material || '',
    dating: im.dating || '',
    museum: im.museum || '',
    inv: im.inv || '',
    img: im.path,
    credit: im.credit,
    license: im.license,
    srcUrl: im.srcUrl || ''
  })));
}

/* ==================== PROVERA INTEGRITETA ====================
   Svaki zapis mora razrešiti svaku pretragu koju app.js radi pri crtanju
   markera, galerije, tabele i detaljnog panela. Ako nešto ne prođe, rad se
   prekida — tako aplikacija ne može da se nađe u stanju sa neispravnim
   zapisom. */

const problems = [];
const seen = new Set();
const fids = new Set();
let predmeta = 0, slika = 0, dozvola = 0, samoLink = 0;

for (const s of S) {
  const err = m => problems.push(`${s.id} (${s.name}): ${m}`);
  if (seen.has(s.id)) err('duplikat id-a'); else seen.add(s.id);
  if (!META.cultures[s.culture]) err(`nepoznata kultura "${s.culture}"`);
  if (!META.sitetypes[s.sitetype]) err(`nepoznat tip nalazišta "${s.sitetype}"`);
  if (!META.conf[s.conf]) err(`nepoznata pouzdanost ubikacije "${s.conf}"`);
  if (typeof s.lat !== 'number' || Math.abs(s.lat) > 90) err(`neispravna geografska širina "${s.lat}"`);
  if (typeof s.lon !== 'number' || Math.abs(s.lon) > 180) err(`neispravna geografska dužina "${s.lon}"`);
  if (typeof s.from !== 'number' || typeof s.to !== 'number') err('polja from i to moraju biti brojevi');
  else {
    if (s.from >= s.to) err(`from (${s.from}) mora biti stariji od to (${s.to})`);
    if (s.from < META.span.from || s.to > META.span.to) {
      err(`trajanje ${s.from}..${s.to} izlazi iz obuhvata ${META.span.from}..${META.span.to} u core.js`);
    }
  }
  if (typeof s.nfig !== 'number' || s.nfig < 0 || !Number.isFinite(s.nfig)) {
    err(`neispravan broj figurina "${s.nfig}"`);
  }
  for (const f of ['name', 'phase', 'country', 'region', 'digs', 'desc']) {
    if (!s[f] || !String(s[f]).trim()) err(`prazno polje "${f}"`);
  }
  if (!Array.isArray(s.museum) || !s.museum.length) err('nema navedenog muzeja ili zbirke');
  if (!Array.isArray(s.src) || !s.src.length) err('nema navedenih izvora');

  for (const f of s.finds || []) {
    predmeta++;
    const ferr = m => problems.push(`${s.id} → ${f.fid || '(bez fid)'}: ${m}`);
    if (!f.fid) ferr('predmet nema fid');
    else if (fids.has(f.fid)) ferr('duplikat fid-a'); else fids.add(f.fid);
    if (f.fid && f.fid.indexOf(s.id) !== 0) ferr(`fid mora počinjati id-om nalazišta "${s.id}"`);
    if (!f.title || !String(f.title).trim()) ferr('predmet nema naslov');
    if (!META.findtypes[f.type]) ferr(`nepoznat tip predmeta "${f.type}"`);
    if (f.h !== undefined && (typeof f.h !== 'number' || f.h < 0)) ferr(`neispravna visina "${f.h}"`);

    // Srce licencnog režima: nijedna slika bez autora i licence, i nijedna
    // ugrađena slika pod licencom koja to ne dopušta.
    const lic = META.licenses[f.license];
    if (!lic) {
      ferr(`nepoznata licenca "${f.license}"; dopuštene su: ` + Object.keys(META.licenses).join(', '));
    }
    if (!f.credit || !String(f.credit).trim()) ferr('slika nema navedenog autora (credit)');
    const imaSliku = !!(f.img || f.commons);
    if (lic && lic.free) {
      if (!imaSliku) ferr('licenca je slobodna, ali nije navedena ni slika (img/commons) ni razlog');
      slika++;
    } else if (lic && lic.shown) {
      // Lična dozvola autora: slika se prikazuje, ali autor mora biti naveden.
      if (!imaSliku) ferr('slika uz dozvolu autora nema img');
      dozvola++;
    } else if (lic) {
      if (imaSliku) ferr('zaštićena fotografija ne sme imati ugrađenu sliku — samo srcUrl');
      if (!f.srcUrl) ferr('zaštićena fotografija mora imati srcUrl ka stranici izvora');
      samoLink++;
    }
    if (f.img && f.commons) ferr('navedeni su i img i commons — treba jedno');
  }
}

// Opisi se međusobno pozivaju oznakama oblika „v. vin-004". Takva veza puca
// nečujno kad se zapis preimenuje, pa se proverava zasebno.
const IDS = new Set(S.map(s => s.id));
let xrefs = 0;
for (const s of S) {
  for (const ref of String(s.desc).match(/\b(?:vin|sta|lep|but|ham|cuc|kar)-\d{3}\b/g) || []) {
    xrefs++;
    if (!IDS.has(ref)) problems.push(`${s.id} — upućuje na nepostojeće nalazište "${ref}"`);
  }
}

// Svaka kultura definisana u core.js mora imati zapise, inače bi filter,
// legenda i tabela imali praznu stavku.
for (const c of CUL_KEYS) {
  if (!S.some(s => s.culture === c)) problems.push(`kultura "${c}" nema nijedan zapis u bazi`);
  const cu = META.cultures[c];
  for (const f of ['label', 'short', 'color', 'span', 'note', 'stat', 'intro', 'desc']) {
    if (!cu[f]) problems.push(`kultura "${c}" nema polje "${f}" u core.js`);
  }
  if (typeof cu.order !== 'number') problems.push(`kultura "${c}" nema numeričko polje order`);
}

if (problems.length) {
  console.error(`Pronađeno ${problems.length} problema u bazi:\n  ` + problems.join('\n  '));
  process.exit(1);
}
console.log(`Provera integriteta: ${S.length} nalazišta i ${predmeta} predmeta ispravno ` +
  `(${slika} sa slobodnom slikom, ${dozvola} sa slikom uz dozvolu autora, ${samoLink} samo sa vezom ka izvoru), ` +
  `${xrefs} unakrsnih referenci razrešeno.`);

/* ==================== IZVEŠTAJ ==================== */

const cell = s => String(s == null ? '' : s).replace(/\|/g, '\\|').replace(/\r?\n/g, ' ');
const coord = s => `${s.lat.toFixed(4)}, ${s.lon.toFixed(4)}`;
const opseg = (a, b) => `${Math.abs(a)}–${Math.abs(b)}. p.n.e.`;
const count = (key, rows = S) => rows.reduce((a, s) => (a[s[key]] = (a[s[key]] || 0) + 1, a), {});

/* Zbirka nije nalazište i ne sme da ulazi u brojanje nalazišta — inače
   izveštaj tvrdi da je iskopano mesto ono što je samo muzejska vitrina. */
const NALAZISTA = S.filter(s => s.sitetype !== 'zbirka');
const ZBIRKE = S.filter(s => s.sitetype === 'zbirka');

const byCul = count('culture', NALAZISTA), byType = count('sitetype');
const zbirkeCul = count('culture', ZBIRKE);
const DRZAVE = new Set(S.flatMap(s => s.country.split('/').map(c => c.trim())));
const MUZEJI = new Set(S.flatMap(s => s.museum));
const figurina = S.reduce((a, s) => a + s.nfig, 0);
const svePredmeti = S.flatMap(s => (s.finds || []).map(f => ({ f, s })));

const FINDTYPE_COUNT = {};
for (const { f } of svePredmeti) FINDTYPE_COUNT[f.type] = (FINDTYPE_COUNT[f.type] || 0) + 1;

/* Predmet koji ima samo fotografiju. Broj se objavljuje da praznina bude
   vidljiva: za veliki deo materijala slika je jedino što postoji. */
const bezPodataka = svePredmeti.filter(({ f }) => !f.dating && !f.inv).length;

let out = `# VINČA-CORPUS

**Katalog neolitskih nalazišta Balkana — plastika, keramika, nakit i grobni inventar**

| Kultura | Trajanje | Nalazišta | Zbirki | Predmeta | Figurina (objavljeno) |
|---|---|---|---|---|---|
${CUL_KEYS.map(c => {
  const rows = S.filter(s => s.culture === c);
  const n = rows.reduce((a, s) => a + s.nfig, 0);
  const p = rows.reduce((a, s) => a + (s.finds || []).length, 0);
  return `| **${META.cultures[c].short}** — ${META.cultures[c].label} | ${META.cultures[c].span} | ` +
    `${byCul[c] || 0} | ${zbirkeCul[c] || 0} | ${p} | ${n.toLocaleString('sr-RS')} |`;
}).join('\n')}

*Automatski generisano iz baze — ne uređivati ručno. Izvor: \`js/data-*.js\`. Regeneracija: \`node tools/build-report.js\`*

---

## Sažetak

| Pokazatelj | Vrednost |
|---|---|
| Nalazišta | **${NALAZISTA.length}** |
| Muzejskih zbirki bez dokumentovanog nalazišta | ${ZBIRKE.length} |
| Predmeta u katalogu | **${predmeta}** |
| Predmeta sa slobodnom slikom | ${slika} |
| Predmeta sa slikom uz dozvolu autora | ${dozvola} |
| Predmeta samo sa vezom ka izvoru | ${samoLink} |
| Predmeta bez datovanja i inventarskog broja | ${bezPodataka} |
| Objavljenih figurina ukupno (približno) | **${figurina.toLocaleString('sr-RS')}** |
| Država i teritorija | ${DRZAVE.size} |
| Muzeja i zbirki | ${MUZEJI.size} |
| Naselja / telova / nekropola / pećina / svetilišta / ostava | ${byType.naselje || 0} / ${byType.tel || 0} / ${byType.nekropola || 0} / ${byType.pecina || 0} / ${byType.svetiliste || 0} / ${byType.ostava || 0} |

### Jedinica zapisa

Jedan zapis je jedno **nalazište**; pojedinačni predmeti stoje unutar njega, u polju \`finds\`. Razlog određuje ceo katalog: figurina iz evropskog neolita ima na desetine hiljada, a fotografija pod slobodnom licencom ima nekoliko stotina. Da je predmet bio jedinica zapisa, karta bi prikazivala ne rasprostiranje plastike nego rasprostiranje fotografa.

### Tipovi predmeta u bazi

| Tip | Predmeta |
|---|---|
${Object.keys(META.findtypes).filter(k => FINDTYPE_COUNT[k])
  .map(k => `| ${META.findtypes[k].icon} ${META.findtypes[k].label} | ${FINDTYPE_COUNT[k]} |`).join('\n')}

### Licencni režim slika

Nijedna slika u bazi ne postoji bez polja \`credit\` i \`license\`; generator prekida rad ako ih nema. Zaštićena fotografija ne sme imati ugrađenu sliku — samo vezu ka stranici izvora. Izuzetak su fotografije čiji je autor lično dozvolio objavljivanje na ovom sajtu (\`uz dozvolu autora\`): one se prikazuju uz ime autora, ali nisu slobodne i ne broje se kao slobodne slike.

| Licenca | Ugrađivanje | Predmeta |
|---|---|---|
${Object.keys(META.licenses).map(k => {
  const n = svePredmeti.filter(({ f }) => f.license === k).length;
  return `| \`${k}\` | ${META.licenses[k].free ? 'dopušteno' : META.licenses[k].shown ? 'uz ličnu dozvolu autora' : 'samo veza ka izvoru'} | ${n} |`;
}).join('\n')}

---
`;

for (const c of CUL_KEYS) {
  const culRows = S.filter(s => s.culture === c);
  if (!culRows.length) continue;
  const cu = META.cultures[c];
  const nf = culRows.reduce((a, s) => a + s.nfig, 0);
  const np = culRows.reduce((a, s) => a + (s.finds || []).length, 0);

  out += `\n---\n\n# ${cu.short} — ${cu.label}\n\n`;
  out += `**${cu.span}** · ${cu.note}\n\n`;
  out += `${cu.intro}\n\n`;
  out += `${cu.desc.replace(/<\/?[a-z]+>/g, '')}\n\n`;
  out += `*${culRows.length} nalazišta · ${nf.toLocaleString('sr-RS')} objavljenih figurina · ${np} predmeta u katalogu*\n`;

  const zemlje = [...new Set(culRows.map(s => s.country))].sort((a, b) => a.localeCompare(b, 'sr'));
  for (const z of zemlje) {
    const rows = culRows.filter(s => s.country === z);
    out += `\n## ${cu.short} · ${z}\n\n`;
    out += `*${rows.length} nalazišta*\n\n`;
    out += '| Nalazište | Faza / trajanje | Tip | Oblast i koordinate | Figurina | Zbirka, muzej i izvori |\n';
    out += '|---|---|---|---|---|---|\n';
    for (const s of rows) {
      const naziv = cell(s.name) + (s.local && s.local !== s.name ? `<br>*${cell(s.local)}*` : '') +
        `<br>\`${s.id}\``;
      const faza = `${cell(s.phase)}<br>${opseg(s.from, s.to)}`;
      const tip = `${META.sitetypes[s.sitetype].short}<br>*${cell(META.conf[s.conf].label)}*`;
      const loc = `${cell(s.region)}<br>\`${coord(s)}\``;
      const fig = s.nfig ? `**${s.nfig}**` : '—';
      const predmetiTxt = (s.finds || []).length
        ? `<br><br>**Predmeti:** ${(s.finds || []).map(f =>
            `${cell(f.title)} (${f.type}${f.h ? ', ' + f.h + ' cm' : ''}${META.licenses[f.license] && META.licenses[f.license].free ? ', slika' : META.licenses[f.license] && META.licenses[f.license].shown ? ', slika uz dozvolu autora' : ', bez slobodne slike'})`
          ).join('; ')}`
        : '';
      const zb = `${cell(s.desc)}<br><br>**Iskopavanja:** ${cell(s.digs)}<br>**Čuva se:** ${cell(s.museum.join('; '))}` +
        predmetiTxt + `<br><br>**Izvori:** ${cell(s.src.join('; '))}`;
      out += `| ${naziv} | ${faza} | ${tip} | ${loc} | ${fig} | ${zb} |\n`;
    }
    out += '\n';
  }
}

out += `
---

## Popis slika, autora i licenci

Svaka slika u katalogu, sa autorom i licencom. Predmeti bez slobodne fotografije ili dozvole autora nose vezu ka stranici izvora i ovde su izostavljeni.

| Predmet | Nalazište | Autor | Licenca |
|---|---|---|---|
${svePredmeti.filter(({ f }) => META.licenses[f.license] && (META.licenses[f.license].free || META.licenses[f.license].shown))
  .map(({ f, s }) => `| ${cell(f.title)} | ${cell(s.name)} | ${cell(f.credit)} | \`${f.license}\` |`).join('\n')}

---

## Metodologija u kratkom

### Odakle koordinate

Koordinate nisu merene na terenu. Za nalazišta sa uređenim prostorom ili obeleženim zaštićenim područjem tačka je uzeta sa same lokacije (*ubikacija sigurna*). Za nalazišta poznata samo po imenu sela i položaja iz literature tačka je centar tog položaja (*ubikacija približna*). Za nalazišta uništena melioracijom, gradnjom ili podizanjem nivoa vode ostaje opisna lokalizacija iz izveštaja o iskopavanju (*ubikacija pretpostavljena*).

Đerdap je poseban slučaj: izgradnjom Hidroelektrane Đerdap I 1969–1972. većina lepenskih naselja je potopljena. Samo Lepenski Vir je premešten uzbrdo; Vlasac, Padina i Hajdučka Vodenica su pod vodom. Koordinate upućuju na izvorni položaj po iskopavačkim planovima, ne na današnju obalu.

### Datovanje

Polja \`from\` i \`to\` daju okvir trajanja *nalazišta*, ne pojedinačnog predmeta, u kalibrovanim godinama pre naše ere. Stariji radovi koriste nekalibrovane datume i vinčansku kulturu redovno spuštaju do 3000. p.n.e.; kalibracija radiokarbonske skale pomerila je ceo evropski neolit nazad za oko hiljadu godina i time oborila pretpostavku da balkanski neolit zavisi od Egeje. Ovaj katalog dosledno koristi kalibrovane datume.

### Šta „figurina" ovde nije

U broj objavljenih figurina po nalazištu nisu ušli tegovi za razboj, kalemovi, prosti konusi i fragmenti neodređene namene, iako se u starijim izveštajima često vode zajedno sa plastikom. Ušli su fragmenti figurina koje su izdavači objavili kao takve — što je važno jer je većina neolitske plastike nađena polomljena, i to je verovatno bilo namerno.

### Sistematske greške koje katalog izbegava

1. **Karta figurina nije karta rasprostiranja.** Gustina tačaka pre svega pokazuje gde se kopalo. Podunavlje i Pomoravlje su gusti zbog velikih zaštitnih kampanja pred izgradnju hidroelektrana i puteva; belina u zapadnoj Srbiji i unutrašnjosti Bosne najvećim delom znači da tamo nije bilo sistematskog rekognosciranja.
2. **„Boginja majka" kao gotov odgovor.** Tumačenje svake ženske figurine kao boginje plodnosti danas se ne prihvata kao opšte objašnjenje: znatan deo vinčanske plastike je bespolan ili muški, nalazi se u zapunama i smeću a ne na oltarima, i namerno je lomljen.
3. **Vinčansko pismo.** Urezani znaci sa Turdaša, Tărtărije i Gradešnice zabeleženi su kao predmeti tipa *pločica sa znacima*. Ono što ne postoji jeste dokaz da su pismo: nema ponovljenih nizova dovoljne dužine, nema dvojezičnih tekstova, a broj različitih znakova ne odgovara ni slogovnom ni azbučnom sistemu.
4. **Tărtărijske pločice.** Najcitiraniji predmet ovog kruga je i najproblematičniji: položaj nalaza nije dokumentovan fotografijom niti planom. Zbirka je u bazi, sa izričitom napomenom o tome.
5. **Brojevi iz starijih izveštaja nisu uporedivi.** Vasić je beležio celu plastiku zajedno sa tegovima i kalemovima, savremene objave razdvajaju kategorije. Polje o obimu zbirke je približno i služi poređenju veličine, ne prebrojavanju.
6. **Pripisivanje kulturi na osnovu jednog fragmenta.** Nalazište sa tri fragmenta vinčanske keramike nije vinčansko naselje; tamo gde je pripadnost sporna, to stoji u opisu zbirke.

### Ograničenja

Ovo je istraživački alat, ne konačan naučni katalog. Broj figurina po nalazištu je približan i preuzet iz objavljenih izveštaja, koji su međusobno neuporedivi po kriterijumima. Pripisivanje predmeta fazi unutar kulture prati objavu i nije proveravano nezavisno. Svaki unos pre naučne upotrebe treba proveriti u navedenoj primarnoj literaturi.
`;

fs.writeFileSync(path.join(ROOT, 'IZVESTAJ.md'), out, 'utf8');
console.log(`IZVESTAJ.md generisan — ${S.length} nalazišta, ${CUL_KEYS.length} kultura, ${DRZAVE.size} država.`);
