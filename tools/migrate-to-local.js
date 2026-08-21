/*
 * Prelazak sa daljinskih naziva sa Commons-a na lokalne slike u img/.
 *
 * Katalog je počeo tako što je predmet nosio samo polje `commons` — naziv fajna
 * na Wikimedia Commons-u, iz kog aplikacija gradi adresu slike. To radi, ali
 * zavisi od tuđeg servera i od toga da fajl tamo ostane pod istim imenom.
 * Odluka je da slika stoji u repozitorijumu, pa se ti zapisi prevode na
 * `img: 'img/<id>/<fajl>.jpg'`.
 *
 * Dva koraka, jer između njih ide preuzimanje:
 *
 *   1. node tools/migrate-to-local.js --spisak
 *        pravi tools/zetva/migracija.txt iz svih predmeta koji još imaju
 *        `commons`, sa njihovim postojećim podacima
 *
 *   2. python tools/harvest.py tools/zetva/migracija.txt
 *        preuzima slike u img/<id>/ i upisuje autora i licencu u IZVORI.txt
 *
 *   3. node tools/migrate-to-local.js --prepisi
 *        u js/data-*.js zamenjuje `commons: '…'` sa `img: 'img/<id>/…'`,
 *        prepoznajući fajl po naslovu iz IZVORI.txt
 *
 * Bezbedno je pokrenuti ponovo: prepisuje samo ono što još ima `commons`.
 * Posle prepisivanja isti predmet stoji na dva mesta — opisan u js/data-*.js i
 * kao red u IZVORI.txt — pa ga tools/scan-images.js izbacuje iz manifesta da se
 * ne pojavi dvaput. Opisan zapis ima prednost.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const JS = path.join(ROOT, 'js');
const IMG = path.join(ROOT, 'img');
const SPISAK = path.join(ROOT, 'tools', 'zetva', 'migracija.txt');

const DATA = fs.readdirSync(JS).filter(f => f.startsWith('data-') && f !== 'data-images.js').sort();

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ['core.js', ...DATA]) {
  vm.runInContext(fs.readFileSync(path.join(JS, f), 'utf8'), sandbox, { filename: f });
}
const SITES = sandbox.window.VINCA.sites;

const SVI = [];
const daljinski = [];
for (const s of SITES) {
  for (const f of s.finds || []) {
    SVI.push({ s, f });
    if (f.commons) daljinski.push({ s, f });
  }
}

const cist = v => String(v || '').replace(/\|/g, '/').replace(/\s+/g, ' ').trim();

if (process.argv[2] === '--spisak') {
  if (!daljinski.length) {
    console.log('Nema više predmeta sa daljinskim nazivom — migracija je završena.');
    process.exit(0);
  }
  const redovi = daljinski.map(({ s, f }) => [
    cist(f.commons), s.id, cist(f.title), f.type, '',
    cist(f.material), cist(f.dating), cist(f.museum), cist(f.inv)
  ].join(' | '));

  fs.mkdirSync(path.dirname(SPISAK), { recursive: true });
  fs.writeFileSync(SPISAK,
    '# GENERISANO — node tools/migrate-to-local.js --spisak\n' +
    '# Prelazak postojećih zapisa sa Commons-a na lokalnu sliku.\n' +
    '# commons fajl | id | naslov | tip | isečak | materijal | datovanje | muzej | inv\n\n' +
    redovi.join('\n') + '\n', 'utf8');
  console.log(`${SPISAK}: ${redovi.length} predmeta za preuzimanje.`);
  process.exit(0);
}

if (process.argv[2] === '--prepisi') {
  /* Naslov → naziv fajla, po IZVORI.txt u folderu nalazišta. Naslov je veza
     između zapisa u bazi i preuzetog fajla, jer ime fajla pravi harvest.py. */
  const poNaslovu = new Map();
  for (const id of fs.existsSync(IMG) ? fs.readdirSync(IMG) : []) {
    const izvori = path.join(IMG, id, 'IZVORI.txt');
    if (!fs.statSync(path.join(IMG, id)).isDirectory() || !fs.existsSync(izvori)) continue;
    for (const red of fs.readFileSync(izvori, 'utf8').split(/\r?\n/)) {
      const t = red.trim();
      if (!t || t.startsWith('#')) continue;
      const [fajl, naslov] = t.split('|').map(x => x.trim());
      const izvor = (t.split('|').map(x => x.trim())[4]) || '';
      if (fajl && naslov) poNaslovu.set(id + '\u0000' + naslov, { fajl, izvor });
    }
  }

  let prepisano = 0, veza = 0;
  const nedostaju = [];
  for (const f of DATA) {
    const put = path.join(JS, f);
    let tekst = fs.readFileSync(put, 'utf8');
    let menjano = false;

    for (const { s, f: nalaz } of SVI) {
      const zapis = poNaslovu.get(s.id + '\u0000' + cist(nalaz.title));
      if (!zapis) {
        if (nalaz.commons) nedostaju.push(`${nalaz.fid} — "${nalaz.title}"`);
        continue;
      }
      const { fajl, izvor } = zapis;
      const putanja = `img: 'img/${s.id}/${fajl}'`;

      if (nalaz.commons) {
        /* Naziv sa Commons-a stoji pod jednostrukim navodnicima, osim kad sam
           sadrži apostrof („Goddess' head.JPG") — tada je pisan dvostrukim. */
        const staro = [`commons: '${nalaz.commons}'`, `commons: "${nalaz.commons}"`]
          .find(v => tekst.includes(v));
        if (!staro) continue;
        if (tekst.split(staro).length > 2) {
          console.error(`Dvosmislenost: "${nalaz.commons}" se u ${f} javlja više puta.`);
          process.exit(1);
        }
        tekst = tekst.replace(staro, putanja);
        menjano = true;
        prepisano++;
      }

      /* Lokalna slika sama ne vodi nikuda. Bez `srcUrl` predmet ostaje bez veze
         ka stranici sa punim podacima o autoru i licenci, a to je jedina stvar
         koju katalog obećava bezuslovno. */
      if (izvor && tekst.includes(putanja) && !tekst.includes(`srcUrl: '${izvor}'`)) {
        tekst = tekst.replace(putanja, `${putanja},\n      srcUrl: '${izvor}'`);
        menjano = true;
        veza++;
      }
    }
    if (menjano) fs.writeFileSync(put, tekst, 'utf8');
  }

  console.log(`Prepisano ${prepisano} zapisa na lokalnu sliku, ` +
    `${veza} dobilo vezu ka stranici izvora.`);
  if (nedostaju.length) {
    console.error(`Bez preuzete slike ostalo ${nedostaju.length}:\n  ` +
      [...new Set(nedostaju)].join('\n  '));
    process.exit(1);
  }
  process.exit(0);
}

console.log(`Predmeta sa daljinskim nazivom: ${daljinski.length}.\n` +
  'Pokretanje:  --spisak  pa harvest.py  pa  --prepisi');
