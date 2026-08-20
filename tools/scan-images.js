/*
 * Pravi js/data-images.js iz sadržaja foldera img/.
 *
 * Statična stranica ne može da izlista folder, pa se spisak lokalnih slika
 * mora unaprediti u JavaScript fajl. Ovaj alat to radi i istovremeno sprovodi
 * osnovno pravilo kataloga: nijedna slika bez autora i licence.
 *
 * Kako se dodaje slika:
 *   1. napraviti folder img/<id-nalazišta>/, npr. img/vin-001/
 *   2. ubaciti fotografije (.jpg .jpeg .png .webp .avif)
 *   3. u istom folderu napraviti IZVORI.txt sa po jednim redom za svaku sliku:
 *
 *      fajl | naslov predmeta | autor fotografije | licenca | adresa izvora | tip
 *
 *      Prva četiri polja su obavezna. `licenca` mora biti jedan od ključeva iz
 *      META.licenses u js/core.js. `tip` je ključ iz META.findtypes i ako se
 *      izostavi uzima se „antropomorfna". Redovi koji počinju sa # su beleške.
 *   4. pokrenuti:  npm run images
 *
 * Pokretanje:  node tools/scan-images.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const IMG = path.join(ROOT, 'img');
const IZLAZ = path.join(ROOT, 'js', 'data-images.js');
const SLIKE = /\.(jpe?g|png|webp|avif|gif)$/i;

const sandbox = { window: {} };
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'core.js'), 'utf8'), sandbox, { filename: 'core.js' });
const META = sandbox.window.VINCA.meta;

const problemi = [];
const manifest = {};
let ukupno = 0;

if (fs.existsSync(IMG)) {
  const folderi = fs.readdirSync(IMG, { withFileTypes: true })
    .filter(d => d.isDirectory())
    .map(d => d.name)
    .sort();

  for (const id of folderi) {
    const dir = path.join(IMG, id);
    const fajlovi = fs.readdirSync(dir).filter(f => SLIKE.test(f)).sort();
    if (!fajlovi.length) continue;

    const izvori = path.join(dir, 'IZVORI.txt');
    if (!fs.existsSync(izvori)) {
      problemi.push(`img/${id}/ ima ${fajlovi.length} slika a nema IZVORI.txt — ` +
        'bez autora i licence slika ne može ući u katalog');
      continue;
    }

    const zapisi = new Map();
    fs.readFileSync(izvori, 'utf8').split(/\r?\n/).forEach((red, i) => {
      const t = red.trim();
      if (!t || t.startsWith('#')) return;
      const p = t.split('|').map(x => x.trim());
      const [fajl, naslov, credit, license, srcUrl, tip] = p;
      const gde = `img/${id}/IZVORI.txt red ${i + 1}`;
      if (p.length < 4 || !fajl || !naslov || !credit || !license) {
        problemi.push(`${gde}: potrebna su najmanje četiri polja — fajl | naslov | autor | licenca`);
        return;
      }
      if (!META.licenses[license]) {
        problemi.push(`${gde}: nepoznata licenca "${license}"; dopuštene su: ` +
          Object.keys(META.licenses).join(', '));
        return;
      }
      if (tip && !META.findtypes[tip]) {
        problemi.push(`${gde}: nepoznat tip predmeta "${tip}"`);
        return;
      }
      zapisi.set(fajl, {
        file: fajl,
        path: `img/${id}/${fajl}`,
        title: naslov,
        credit,
        license,
        srcUrl: srcUrl || '',
        type: tip || 'antropomorfna'
      });
    });

    for (const f of fajlovi) {
      if (!zapisi.has(f)) {
        problemi.push(`img/${id}/${f}: nema reda u IZVORI.txt`);
      }
    }
    for (const f of zapisi.keys()) {
      if (!fajlovi.includes(f)) {
        problemi.push(`img/${id}/IZVORI.txt navodi "${f}", ali tog fajla nema u folderu`);
      }
    }

    const lista = fajlovi.filter(f => zapisi.has(f)).map(f => zapisi.get(f));
    if (lista.length) { manifest[id] = lista; ukupno += lista.length; }
  }
}

if (problemi.length) {
  console.error(`Pronađeno ${problemi.length} problema u folderu img/:\n  ` + problemi.join('\n  '));
  process.exit(1);
}

/* Nalazišta se proveravaju tek ovde, jer se za to moraju učitati i podaci —
   a manifest ima smisla proveriti i kad podataka još nema. */
const DATA = fs.readdirSync(path.join(ROOT, 'js'))
  .filter(f => f.startsWith('data-') && f !== 'data-images.js')
  .sort();
for (const f of DATA) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), sandbox, { filename: f });
}
const IDS = new Set((sandbox.window.VINCA.sites || []).map(s => s.id));
const siroci = Object.keys(manifest).filter(id => !IDS.has(id));
if (siroci.length) {
  console.error('Folderi u img/ koji ne odgovaraju nijednom nalazištu: ' + siroci.join(', '));
  process.exit(1);
}

const out = `/* GENERISANO — ne uređivati ručno.
 * Spisak lokalnih slika iz foldera img/, po nalazištima.
 * Regeneracija:  npm run images   (tools/scan-images.js)
 */
window.VINCA = window.VINCA || { sites: [], images: {} };
window.VINCA.images = ${JSON.stringify(manifest, null, 2)};
`;

fs.writeFileSync(IZLAZ, out, 'utf8');
console.log(`js/data-images.js: ${ukupno} lokalnih slika u ${Object.keys(manifest).length} foldera.`);
