/*
 * Proverava da svaki naziv fajla u polju `commons` stvarno postoji na
 * Wikimedia Commons-u, i ispisuje licencu koju Commons prijavljuje.
 *
 * Ovo je JEDINI alat u projektu koji traži internet, pa se ne poziva iz
 * `npm run check` — pokreće se ručno posle dodavanja novih slika:
 *
 *   node tools/check-commons.js
 *
 * Naziv fajla se u bazi upisuje bez prefiksa „File:". Ako alat prijavi da
 * fajla nema, najčešći razlog je preimenovanje na Commons-u; tada se u bazu
 * upisuje novi naziv, a ne stara adresa.
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const API = 'https://commons.wikimedia.org/w/api.php';

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ['core.js', ...fs.readdirSync(path.join(ROOT, 'js'))
  .filter(f => f.startsWith('data-')).sort()]) {
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), sandbox, { filename: f });
}
const SITES = sandbox.window.VINCA.sites;

const predmeti = [];
for (const s of SITES) {
  for (const f of s.finds || []) {
    if (f.commons) predmeti.push({ site: s.id, fid: f.fid, name: f.commons, license: f.license });
  }
}

const parti = [];
for (let i = 0; i < predmeti.length; i += 25) parti.push(predmeti.slice(i, i + 25));

(async () => {
  const nema = [], nesigurne = [];
  let ima = 0;

  for (const grupa of parti) {
    const titles = grupa.map(p => 'File:' + p.name).join('|');
    const url = `${API}?action=query&format=json&prop=imageinfo&iiprop=extmetadata` +
      `&titles=${encodeURIComponent(titles)}`;
    const res = await fetch(url, { headers: { 'User-Agent': 'vinca-corpus/1.0 (provera slika)' } });
    if (!res.ok) { console.error(`Commons API: HTTP ${res.status}`); process.exit(1); }
    const data = await res.json();
    const strane = Object.values((data.query && data.query.pages) || {});

    for (const p of grupa) {
      const str = strane.find(x => x.title === 'File:' + p.name);
      if (!str || str.missing !== undefined || !str.imageinfo) {
        nema.push(`${p.fid} (${p.site}): nema fajla „${p.name}"`);
        continue;
      }
      ima++;
      const md = str.imageinfo[0].extmetadata || {};
      const licenca = (md.LicenseShortName && md.LicenseShortName.value) || '';
      const slobodna = /public domain|cc0|cc by/i.test(licenca);
      if (!slobodna) {
        nesigurne.push(`${p.fid}: Commons prijavljuje „${licenca}", u bazi stoji „${p.license}"`);
      }
    }
  }

  if (nesigurne.length) {
    console.error(`Slike čija licenca na Commons-u ne izgleda slobodna (${nesigurne.length}):\n  ` +
      nesigurne.join('\n  '));
  }
  if (nema.length) {
    console.error(`Nedostajući fajlovi na Commons-u (${nema.length}):\n  ` + nema.join('\n  '));
    process.exit(1);
  }
  console.log(`Commons: sve ${ima} slika postoji.` +
    (nesigurne.length ? ` ${nesigurne.length} licenci treba proveriti ručno.` : ''));
})();
