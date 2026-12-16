#!/usr/bin/env node
/*
 * OG slike (1200×630) za svaki jezik i stranicu: assets/og/{locale}-{page}.jpg
 *
 * Isti dizajn kao nekadašnja assets/og-image.jpg (znak, figurina u luku,
 * vinčanski znaci), sa naslovom i opisom te stranice na tom jeziku iz
 * js/site.js. Srpska ćirilica se dobija preslovljavanjem (js/translit.js).
 *
 *   node tools/build-og.js            → sve slike
 *   node tools/build-og.js en ro      → samo navedeni jezici
 *
 * Iscrtava lokalni Chrome ili Edge u headless režimu (putanja se može zadati
 * promenljivom CHROME), a PNG pretvara u JPG Python sa Pillow-om. Slike se
 * čuvaju u repozitorijumu; CI ih ne pravi. Pokrenuti posle izmene tekstova
 * seo.* / home.h1 u js/site.js. tools/build-pages.js upisuje putanje u og:image.
 */
'use strict';
const fs = require('fs');
const os = require('os');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'assets', 'og');
const site = require(path.join(ROOT, 'js', 'site.js'));

function loadTranslit() {
  const sandbox = { window: {}, document: { body: null, addEventListener() {} } };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'translit.js'), 'utf8'), sandbox);
  return sandbox.window.VINCA_PISMO.uĆirilicu;
}
const toCyr = loadTranslit();
const T = (L, key) => site.text(L, key, null, toCyr);

function findChrome() {
  const cands = [
    process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'
  ].filter(Boolean);
  const hit = cands.find(p => fs.existsSync(p));
  if (!hit) { console.error('build-og: Chrome/Edge nije pronađen (zadajte CHROME=…)'); process.exit(1); }
  return hit;
}

/* Naslov na slici: početna nosi ime sajta, ostale stranice svoj SEO naslov
   bez „| Vinča“ na kraju, a ime sajta ide iznad kao nadnaslov. */
function texts(L, page) {
  const home = T(L, 'home.h1');
  const title = page === 'home' ? home : T(L, 'seo.' + page + '.title').split(' | ')[0];
  return {
    kicker: page === 'home' ? '' : home,
    title,
    desc: T(L, 'seo.' + page + '.desc')
  };
}

const esc = site.esc;
const fileUrl = p => 'file:///' + path.join(ROOT, p).replace(/\\/g, '/');

/* Znaci u redu ispod opisa, naizmenično zlatni i plavi (kao na staroj slici). */
const SIGN_ROW = [0, 1, 7, 10, 9, 11, 6, 5];

function html(L, page) {
  const t = texts(L, page);
  const zh = L === 'zh';
  const serif = zh ? '"Noto Serif SC", "Source Han Serif SC", "SimSun", serif'
    : '"Iowan Old Style", "Palatino Linotype", Georgia, serif';
  const sans = zh ? '"Microsoft YaHei", "Noto Sans SC", sans-serif'
    : '"Segoe UI", Inter, system-ui, sans-serif';
  const signs = SIGN_ROW.map((i, n) =>
    '<svg viewBox="0 0 40 40" class="' + (n % 2 ? 'b' : 'g') + '"><path d="' + site.SIGNS[i] + '"/></svg>').join('');
  return `<!DOCTYPE html><html lang="${site.HREFLANG[L]}"><head><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0;padding:0}
html,body{width:1200px;height:630px;overflow:hidden}
body{background:radial-gradient(ellipse 900px 520px at 20% 92%,#26324a 0%,#161d2b 55%,#111723 100%);
  color:#f3ede2;font-family:${sans};position:relative}
.stripe{position:absolute;left:0;right:0;top:0;height:10px;
  background:linear-gradient(#d96d6d 0 3px,#8fb3e0 3px 6px,#f3ede2 6px 8px,transparent 8px)}
.text{position:absolute;left:72px;top:96px;width:610px;height:500px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:18px;margin-bottom:30px}
.brand img{width:64px;height:64px;border-radius:12px}
.brand span{font:600 20px/1 ${sans};letter-spacing:.14em;color:#8fb8f0}
.kicker{font:600 21px/1.3 ${sans};color:#e0a46c;margin-bottom:12px;letter-spacing:.01em}
h1{font-family:${serif};font-weight:700;font-size:66px;line-height:1.08;color:#f6f1e7;margin-bottom:22px}
p{font-size:23px;line-height:1.5;color:#c9d2e2;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden}
.signs{display:flex;gap:22px;margin-top:auto;padding-top:20px}
.signs svg{width:30px;height:30px;fill:none;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.signs .g{stroke:#e0a46c}.signs .b{stroke:#8fb8f0}
.arch{position:absolute;right:76px;top:46px;width:390px;height:500px;border-radius:195px 195px 34px 34px;
  border:2px solid #2c3850;padding:14px}
.arch div{width:100%;height:100%;border-radius:181px 181px 22px 22px;overflow:hidden;background:#cdbba9}
.arch img{width:100%;height:100%;object-fit:cover;object-position:50% 40%}
</style></head><body>
<div class="stripe"></div>
<div class="text">
  <div class="brand"><img src="${fileUrl('favicon.svg')}" alt=""><span>VINCA.DO.RS</span></div>
  ${t.kicker ? '<div class="kicker">' + esc(t.kicker) + '</div>' : ''}
  <h1 id="h">${esc(t.title)}</h1>
  <p id="d">${esc(t.desc)}</p>
  <div class="signs">${signs}</div>
</div>
<div class="arch"><div><img src="${fileUrl('assets/hero-figurina.jpg')}" alt=""></div></div>
<script>
/* Naslov se smanjuje dok naslov + opis ne stanu iznad reda znakova. */
(function () {
  var h = document.getElementById('h'), box = document.querySelector('.text'),
      signs = document.querySelector('.signs'), size = 66;
  function fits() { return signs.getBoundingClientRect().bottom <= box.getBoundingClientRect().bottom + 0.5 &&
    h.getBoundingClientRect().height <= size * 1.08 * 3 + 2; }
  while (!fits() && size > 34) { size -= 2; h.style.fontSize = size + 'px'; }
})();
</script>
</body></html>`;
}

const chrome = findChrome();
const only = process.argv.slice(2);
const locales = only.length ? site.LOCALES.filter(l => only.includes(l)) : site.LOCALES;
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'vinca-og-'));
fs.mkdirSync(OUT, { recursive: true });

const pngs = [];
for (const L of locales) {
  for (const page of site.PAGES) {
    const name = L + '-' + page;
    const htmlPath = path.join(tmp, name + '.html');
    const pngPath = path.join(tmp, name + '.png');
    fs.writeFileSync(htmlPath, html(L, page));
    execFileSync(chrome, [
      '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
      '--allow-file-access-from-files', '--virtual-time-budget=3000',
      '--window-size=1200,630', '--screenshot=' + pngPath, 'file:///' + htmlPath.replace(/\\/g, '/')
    ], { stdio: 'ignore' });
    if (!fs.existsSync(pngPath)) { console.error('build-og: nema snimka za ' + name); process.exit(1); }
    pngs.push([pngPath, path.join(OUT, name + '.jpg')]);
  }
}

/* PNG → JPG (Pillow); JPG je oko deset puta manji za fotografiju. */
const py = 'import sys,json\nfrom PIL import Image\n' +
  'for a,b in json.load(sys.stdin):\n  Image.open(a).convert("RGB").save(b,"JPEG",quality=84,optimize=True,progressive=True)\n';
execFileSync(process.env.PYTHON || 'python', ['-c', py], { input: JSON.stringify(pngs) });
fs.rmSync(tmp, { recursive: true, force: true });
console.log('build-og: ' + pngs.length + ' slika u assets/og/');
