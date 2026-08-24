#!/usr/bin/env node
/* Extract unique museum strings + zbirka coordinate seeds. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script src="js\/([^"]+)"><\/script>/g)].map((m) => m[1]);

const sandbox = {
  window: {},
  document: {
    addEventListener() {},
    body: null,
    documentElement: { lang: '' },
    querySelector() { return null; },
    querySelectorAll() { return []; },
    createElement() { return {}; },
    dispatchEvent() {}
  },
  localStorage: { getItem() { return null; }, setItem() {} },
  CustomEvent: function CustomEvent() {}
};
sandbox.window = sandbox;

const code = files
  .filter((f) => f.startsWith('data-') || f === 'core.js')
  .map((f) => fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'))
  .join('\n');
vm.runInNewContext(code + '\nthis.VINCA = window.VINCA;', sandbox, { timeout: 30000 });

const sites = sandbox.window.VINCA.sites;
const set = new Map();
for (const s of sites) {
  for (const m of s.museum || []) {
    if (!set.has(m)) set.set(m, { name: m, sites: 0, zbirka: null });
    const e = set.get(m);
    e.sites++;
    if (s.sitetype === 'zbirka' && !e.zbirka) {
      e.zbirka = {
        id: s.id,
        lat: s.lat,
        lon: s.lon,
        name: s.name,
        country: s.country,
        region: s.region || ''
      };
    }
  }
}

const arr = [...set.values()].sort((a, b) => a.name.localeCompare(b.name, 'sr'));
const outDir = path.join(ROOT, 'tools', '_out');
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, 'museums-unique.json'), JSON.stringify(arr, null, 2));
console.log('unique', arr.length);
console.log('with zbirka seed', arr.filter((x) => x.zbirka).length);
console.log('nije objavljeno', arr.filter((x) => /nije objavljeno/i.test(x.name)).length);
arr.forEach((x) => {
  console.log((x.zbirka ? '*' : ' ') + String(x.sites).padStart(4) + '  ' + x.name);
});
