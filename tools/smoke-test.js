/*
 * Pokreće app.js u jsdom-u, sa minimalnim Leaflet stubom, i proverava da se
 * karta, filteri, hronološki klizači, galerija, tabele, panel detalja i
 * lightbox izvršavaju bez greške i daju očekivan sadržaj. Zamena za ručnu
 * proveru u pregledaču.
 *
 * Pokretanje:  node tools/smoke-test.js
 */
const fs = require('fs');
const path = require('path');
const { JSDOM } = require('jsdom');

const ROOT = path.join(__dirname, '..');
const failures = [];
const ok = (cond, msg) => { if (!cond) failures.push(msg); };

const dom = new JSDOM(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8'), {
  url: 'http://localhost/',
  runScripts: 'outside-only'
});
const { window } = dom;

  /* --- Minimalni MapLibre stub: beleži izvore, slojeve i stilove koje
     js/map-gl.js postavlja. Sam crtež se ne proverava (nema WebGL-a u jsdom-u);
     markeri se čitaju iz GeoJSON izvora koji modul drži (VINCA_MAP). --- */
  const gl = { sources: {}, layers: [], styles: [], built: 0 };
  class StubMap {
    constructor(o) {
      this.o = o; this.h = {}; this.st = { layers: [] }; gl.built++; gl.styles.push(o.style);
      this.touchZoomRotate = { disableRotation() {} };
    }
    on(ev, fn) {
      (this.h[ev] = this.h[ev] || []).push(fn);
      if (ev === 'style.load') fn();
      if (ev === 'data') fn({ sourceId: 'openmaptiles', tile: {} });   // vektorske pločice „stigle"
      return this;
    }
    once() { return this; }
    addControl() { return this; }
    addSource(id, d) { gl.sources[id] = Object.assign({ setData(fc) { this.data = fc; } }, d); }
    getSource(id) { return gl.sources[id]; }
    addLayer(l) { gl.layers.push(l); this.st.layers.push(l); }
    getLayer(id) { return gl.layers.find(l => l.id === id); }
    removeLayer(id) { gl.layers = gl.layers.filter(l => l.id !== id); this.st.layers = gl.layers.slice(); }
    setLayoutProperty(id, k, v) { const l = this.getLayer(id); if (l) { l.layout = l.layout || {}; l.layout[k] = v; } }
    getStyle() { return this.st; }
    isStyleLoaded() { return true; }
    setStyle(st) {
      gl.styles.push(st); gl.sources = {}; gl.layers = []; this.st = { layers: [] };
      (this.h['style.load'] || []).forEach(f => f());
      (this.h.data || []).forEach(f => f({ sourceId: 'openmaptiles', tile: {} }));
    }
    hasImage() { return false; } addImage() {} resize() {}
    getCanvas() { return { style: {} }; }
    queryRenderedFeatures() { return []; }
    getMaxZoom() { return 18; } easeTo() {}
  }
  class StubPopup {
    setLngLat() { return this; } setHTML() { return this; } addTo() { return this; } remove() {}
    getElement() { return window.document.createElement('div'); }
  }
  const created = {
    get markers() { return window.VINCA_MAP ? window.VINCA_MAP.getPoints('sites').features : []; },
    get museums() { return window.VINCA_MAP ? window.VINCA_MAP.getPoints('museums').features : []; },
    get tooltips() {
      const set = window.VINCA_MAP.options.sets.find(x => x.id === 'sites');
      return this.markers.filter(f => String(set.tooltip(f.properties.id)).includes('t-name')).length;
    }
  };

window.maplibregl = {
  Map: StubMap, Popup: StubPopup,
  NavigationControl: class {}, AttributionControl: class {}, ScaleControl: class {}
};
window.URL.createObjectURL = () => 'blob:stub';
window.URL.revokeObjectURL = () => {};

/* Test je sinhron sve do pretrage na kraju, pa jsdom ne stiže do mikrozadataka:
   zapisi MutationObserver-a (translit.js) bi se gomilali i držali u memoriji
   svaku zamenjenu galeriju i tabelu. Pregledač ih isporučuje posle svakog
   događaja; isto se ovde radi ručno, posle svakog dispatchEvent-a. */
{
  const posmatrači = [];
  const IzvorniMO = window.MutationObserver;
  window.MutationObserver = class extends IzvorniMO {
    constructor(cb) { super(cb); this.__cb = cb; posmatrači.push(this); }
  };
  const isprazni = () => {
    for (const o of posmatrači) {
      const zapisi = o.takeRecords();
      if (zapisi.length) o.__cb(zapisi, o);
    }
  };
  const izvorniDispatch = window.EventTarget.prototype.dispatchEvent;
  window.EventTarget.prototype.dispatchEvent = function (ev) {
    const r = izvorniDispatch.call(this, ev);
    isprazni();
    return r;
  };
}

/* Fetch za data/external-media.json u jsdom-u. */
window.fetch = async (url) => {
  const u = String(url);
  if (u.includes('external-media.json')) {
    const body = fs.readFileSync(path.join(ROOT, 'data', 'external-media.json'), 'utf8');
    return { ok: true, status: 200, json: async () => JSON.parse(body) };
  }
  return { ok: false, status: 404, json: async () => ({}) };
};

/* IntersectionObserver: beleži observe, ne aktivira odmah — provera lazy učitavanja. */
window.__ioObserved = [];
window.IntersectionObserver = class {
  constructor(cb, opts) { this.cb = cb; this.opts = opts; this.targets = []; }
  observe(el) {
    this.targets.push(el);
    window.__ioObserved.push(el);
  }
  unobserve(el) { this.targets = this.targets.filter(t => t !== el); }
  disconnect() { this.targets = []; }
};

/* Chart.js stiže sa CDN-a u pregledaču; u jsdom-u stub dovoljan da stats.js
   napravi ljusku i KPI bez stvarnog crtanja. */
window.HTMLCanvasElement.prototype.getContext = function () {
  return { canvas: this };
};
window.Chart = function Chart(ctx, config) {
  this.config = config;
  this.data = config.data;
  this.options = config.options || {};
  this.destroy = function () {};
  this.update = function () {};
  this.resize = function () {};
};
window.Chart.defaults = {
  color: '', borderColor: '', font: {},
  plugins: { legend: { labels: {} }, tooltip: {} }
};

/* --- matchMedia: jsdom ga uopšte nema. Stub razume samo `max-width`, što je
   sve što app.js pita, i vezuje ga za promenljivu širinu — pa se ponašanje na
   telefonu može stvarno pokrenuti, a ne samo pretpostaviti. --- */
let širina = 1400;
const upiti = [];
window.matchMedia = q => {
  const m = /max-width:\s*(\d+)px/.exec(q);
  const max = m ? Number(m[1]) : Infinity;
  const mql = {
    media: q, slušaoci: [],
    get matches() { return širina <= max; },
    addEventListener(_, h) { this.slušaoci.push(h); },
    removeEventListener(_, h) { this.slušaoci = this.slušaoci.filter(x => x !== h); },
    addListener(h) { this.slušaoci.push(h); },
    removeListener() {}
  };
  upiti.push(mql);
  return mql;
};
const postaviŠirinu = w => {
  širina = w;
  upiti.forEach(m => m.slušaoci.forEach(h => h({ matches: m.matches, media: m.media })));
};

/* --- Učitavanje istih fajlova koje učitava index.html, u istom redu --- */
const load = f => window.eval(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'));
const FILES = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
  .matchAll(/<script src="js\/([^"]+)"><\/script>/g)].map(m => m[1]);
ok(FILES[0] === 'core.js', 'core.js nije prvi skript u index.html');
ok(FILES.includes('i18n.js'), 'index.html ne učitava i18n.js');
ok(FILES.includes('stats.js'), 'index.html ne učitava stats.js');
ok(FILES.includes('gallery-external.js'), 'index.html ne učitava gallery-external.js');
ok(FILES.includes('app.js') && FILES.includes('translit.js'),
  'index.html ne učitava app.js i translit.js');
ok(FILES.indexOf('i18n.js') < FILES.indexOf('app.js'),
  'i18n.js mora da se učita pre app.js');
ok(FILES.indexOf('stats.js') < FILES.indexOf('app.js'),
  'stats.js mora da se učita pre app.js');
ok(FILES.indexOf('gallery-external.js') < FILES.indexOf('app.js'),
  'gallery-external.js mora da se učita pre app.js');
ok(FILES.includes('data-museums.js'), 'index.html ne učitava data-museums.js');
ok(FILES.indexOf('data-museums.js') < FILES.indexOf('app.js'),
  'data-museums.js mora da se učita pre app.js');
ok(FILES.includes('router.js'), 'index.html ne učitava router.js');
ok(FILES.indexOf('i18n.js') < FILES.indexOf('router.js') &&
  FILES.indexOf('router.js') < FILES.indexOf('app.js'),
  'router.js mora da stoji posle i18n.js i pre app.js');
ok(fs.existsSync(path.join(ROOT, '404.html')), 'nedostaje 404.html za SPA fallback');
ok(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').includes('<base href="/">'),
  'index.html nema <base href="/">');
let tekući = '';
try {
  for (const f of FILES) { tekući = f; load(f); }
} catch (e) {
  console.error(`Greška pri izvršavanju js/${tekući}: ${e && e.stack}`);
  process.exit(1);
}

const $ = s => window.document.querySelector(s);
const $$ = s => [...window.document.querySelectorAll(s)];
const klik = el => el.dispatchEvent(new window.MouseEvent('click', {
  bubbles: true, cancelable: true, button: 0
}));

ok(Array.isArray(window.VINCA_MUSEUMS) && window.VINCA_MUSEUMS.length >= 100,
  `muzeji na karti: očekivano ≥100, ima ${window.VINCA_MUSEUMS && window.VINCA_MUSEUMS.length}`);
ok($('#f-show-museums'), 'nedostaje checkbox #f-show-museums za muzejski sloj');
const setLocale = code => {
  ok($('#lang-select'), 'nedostaje #lang-select');
  if (window.VINCA_I18N && window.VINCA_I18N.setLocale) {
    window.VINCA_I18N.setLocale(code, true);
  } else {
    const sel = $('#lang-select');
    sel.value = code;
    sel.dispatchEvent(new window.Event('change', { bubbles: true }));
  }
};
const čekaj = (ms = 0) => new Promise(r => setTimeout(r, ms));

const DB = window.VINCA;
const META = DB.meta;
const SITES = DB.sites;
const N = SITES.length;
const CUL = Object.keys(META.cultures).sort((a, b) => META.cultures[a].order - META.cultures[b].order);

/* Predmeti nalazišta su opisani zapisi iz js/data-*.js PLUS lokalne slike iz
 * manifesta koji pravi tools/scan-images.js. Aplikacija ih spaja u
 * pripremiPredmete, pa očekivanja ovog testa moraju da spoje isto — inače test
 * meri samo polovinu kataloga. Spajanje mora biti istovetno, uključujući i
 * način na koji se gradi fid, jer se po njemu traži predmet iz galerije. */
const nalazi = s => (s.finds || []).concat(
  (DB.images && DB.images[s.id] ? DB.images[s.id] : []).map((im, i) => ({
    fid: s.id + '-loc' + (i + 1),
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
const slobodna = f => {
  const lic = META.licenses[f.license];
  return !!(lic && lic.free && (f.img || f.commons));
};
/* Prikazuje se i slika čiji je autor lično dozvolio objavljivanje (licenca sa
   `shown`), iako nije slobodna. */
const prikaziva = f => {
  const lic = META.licenses[f.license];
  return !!(lic && (lic.free || lic.shown) && (f.img || f.commons));
};
const saSlikom = s => nalazi(s).some(prikaziva);
/* Filter po državi grupiše po normalizovanoj vrednosti iz core.js (Kosovo ide
   pod Srbiju), a zapis zadržava izvorno polje `country`. */
const drzava = s => META.countryGroups[s.country] || s.country;
const predmetaU = lista => lista.reduce((n, s) => {
  if (s._findsVisible) return n + s._findsVisible.length;
  return n + nalazi(s).length;
}, 0);
const galFinds = s => (s._finds || []).filter(f => !f._dupHide && !f._galleryHide);
const predmetaGal = lista => lista.reduce((n, s) => n + galFinds(s).length, 0);

/* --- 0. Preslovljavanje --- */
{
  const T = window.VINCA_PISMO;
  ok(T, 'translit.js nije izložio VINCA_PISMO');

  ok(window.document.documentElement.lang === 'sr-Cyrl',
    `podrazumevano pismo nije ćirilica: lang="${window.document.documentElement.lang}"`);
  ok($('#tab-map').textContent === 'Карта', `jezičak karte nije preslovljen: "${$('#tab-map').textContent}"`);
  ok($('#tab-gallery').textContent === 'Галерија',
    `jezičak galerije nije preslovljen: "${$('#tab-gallery').textContent}"`);
  ok($('#tab-stats').textContent === 'Статистика',
    `jezičak statistike nije preslovljen: "${$('#tab-stats').textContent}"`);
  ok($('#q').getAttribute('placeholder').includes('налазиште'),
    `placeholder pretrage nije preslovljen: "${$('#q').getAttribute('placeholder')}"`);

  // Zaglavlje i naslov kartice prelaze u ćirilicu; imena kultura u sloganu
  // ostaju latinicom (data-lat).
  ok($('.brand h1').textContent === 'Винча — корени европске цивилизације',
    `znak zaglavlja nije preslovljen: "${$('.brand h1').textContent}"`);
  ok(window.document.title === 'Винча — корени европске цивилизације',
    `naslov kartice nije preslovljen: "${window.document.title}"`);
  ok($('.brand p').textContent.startsWith('Неолитска налазишта Балкана'),
    `slogan nije „Neolitska nalazišta…": "${$('.brand p').textContent}"`);
  ok($('.brand p em').textContent.includes('Vin\u010Da'),
    `spisak kultura u zaglavlju je preslovljen: "${$('.brand p em').textContent}"`);
  ok($$('.chip[data-key="culture"]').every(c => !/[\u0400-\u04FF]/.test(c.textContent)),
    'oznake kultura u filteru su preslovljene, a to su latinične skraćenice');

  // Skraćenice država (SRB, RO…) su latinične kao oznake kultura — ne
  // preslovljavaju se. Pun naziv ostaje u title atributu.
  ok($$('.chip[data-key="country"]').every(c => !/[\u0400-\u04FF]/.test(c.textContent)),
    'oznake država u filteru su preslovljene, a to su latinične skraćenice');
  ok($$('.chip[data-key="country"]').every(c => META.countries[c.dataset.val]),
    'filter države ima skraćenicu za svaku ponuđenu državu');
  ok($$('.chip[data-key="country"]').every(c => {
    const m = META.countries[c.dataset.val];
    return m && c.textContent.includes(m.short) && c.getAttribute('title') === c.dataset.val;
  }), 'dugme države ne pokazuje skraćenicu ili pun naziv u title');
  ok($$('.chip[data-key="country"]').every(c => {
    const img = c.querySelector('img.flag');
    const m = META.countries[c.dataset.val];
    return img && m && img.getAttribute('src') && img.getAttribute('src').includes('/' + m.iso + '.png');
  }), 'dugme države nema sliku zastave');

  // Naziv nalazišta u tabeli mora stajati doslovno kao u bazi.
  const poId = new Map(SITES.map(s => [s.id, s]));
  let provereno = 0;
  for (const tr of $$('#tablewrap tr[data-id]')) {
    const s = poId.get(tr.dataset.id);
    if (!s) continue;
    const ćelija = tr.querySelector('td.nm');
    if (!ćelija.textContent.startsWith(s.name)) {
      ok(false, `naziv "${s.name}" (${s.id}) je izmenjen u tabeli: "${ćelija.textContent}"`);
      break;
    }
    provereno++;
  }
  ok(provereno === N, `provereno ${provereno}/${N} naziva u tabeli`);
  ok($('#lang-select') && $('#lang-select').value === 'sr-cyr',
    `padajući meni nije na SR · ћир: "${$('#lang-select') && $('#lang-select').value}"`);

  ok($('#exp-geojson').textContent === 'GeoJSON',
    `dugme za izvoz je preslovljeno: "${$('#exp-geojson').textContent}"`);
  ok($('#basemap').textContent.includes('OpenFreeMap') && $('#basemap').textContent.includes('OpenTopoMap') &&
    $('#basemap').textContent.includes('Тамна') && !$('#basemap').textContent.includes('ОпенФрее'),
    `izbor podloge nije tačno preslovljen: "${$('#basemap').textContent.replace(/\s+/g, ' ').trim()}"`);

  // Digraf mora da se raspozna od slučajnog susreta d+ž, l+j, n+j.
  ok(T.uĆirilicu('Ljubljana i Njegoš, džak') === 'Љубљана и Његош, џак',
    `digrafi: "${T.uĆirilicu('Ljubljana i Njegoš, džak')}"`);
  ok(T.uĆirilicu('nadživeti') === 'надживети',
    `nadživeti nije d+ž nego digraf: "${T.uĆirilicu('nadživeti')}"`);
  ok(T.uĆirilicu('injekcija') === 'инјекција',
    `injekcija nije n+j nego digraf: "${T.uĆirilicu('injekcija')}"`);

  // Tri sloja zaštite stranih oblika: dijakritik, imenovani izuzetak, marka.
  for (const [ulaz, zašto] of [
    ['Turdaș', 'rumunski dijakritik'],
    ['Gumelnița', 'rumunski dijakritik'],
    ['Parța', 'rumunski dijakritik'],
    ['Székesfehérvár', 'mađarski dijakritik'],
    ['Cucuteni', 'imenovani izuzetak'],
    ['Hamangia', 'imenovani izuzetak'],
    ['Tartaria', 'imenovani izuzetak'],
    ['Durankulak', 'imenovani izuzetak'],
    ['Wikimedia Commons', 'ime izvora'],
    ['OpenStreetMap', 'ime marke'],
    ['Google Maps', 'ime marke'],
    ['CSV', 'naziv formata'],
    ['GeoJSON', 'naziv formata']
  ]) {
    ok(T.uĆirilicu(ulaz) === ulaz, `"${ulaz}" (${zašto}) preslovljeno u "${T.uĆirilicu(ulaz)}"`);
  }
  ok(T.uĆirilicu('Turdaș je dao ime kulturi') === 'Turdaș је дао име култури',
    `mešana rečenica: "${T.uĆirilicu('Turdaș je dao ime kulturi')}"`);

  // Zaštita izvučena iz baze ne sme da preraste u zaštitu srpskih reči.
  for (const [ulaz, izlaz] of [
    ['Vinča i Pločnik', 'Винча и Плочник'],
    ['figurine od pečene zemlje', 'фигурине од печене земље'],
    ['naselje i nekropola', 'насеље и некропола'],
    ['V milenijum p.n.e.', 'V миленијум п.н.е.']
  ]) {
    ok(T.uĆirilicu(ulaz) === izlaz,
      `"${ulaz}" preslovljeno u "${T.uĆirilicu(ulaz)}", očekivano "${izlaz}"`);
  }

  const rečenica = 'Đačko društvo iz Njujorka čuvalo je džezvu i ljubičicu.';
  ok(T.uLatinicu(T.uĆirilicu(rečenica)) === rečenica,
    `povratni prolaz kvari tekst: "${T.uLatinicu(T.uĆirilicu(rečenica))}"`);

  setLocale('sr-lat');
  ok($('#tab-map').textContent === 'Karta',
    `prebacivanje na latinicu ne vraća original: "${$('#tab-map').textContent}"`);
  ok(window.document.documentElement.lang === 'sr-Latn',
    `lang nije promenjen na sr-Latn: "${window.document.documentElement.lang}"`);
  ok(!/[\u0400-\u04FF]/.test($('#legend-list').textContent),
    'legenda je ostala ćirilična posle prebacivanja na latinicu');
}

/* --- 0b. Jezik SR / EN --- */
{
  ok(window.VINCA_I18N, 'i18n.js nije izložio VINCA_I18N');
  ok($('#lang-select'), 'nedostaje padajući meni jezika #lang-select');
  ok($('#lang-select option[value="sr-cyr"]') &&
     $('#lang-select option[value="sr-lat"]') &&
     $('#lang-select option[value="en"]') &&
     $('#lang-select option[value="de"]') &&
     $('#lang-select option[value="it"]') &&
     $('#lang-select option[value="fr"]') &&
     $('#lang-select option[value="ro"]') &&
     $('#lang-select option[value="bg"]') &&
     $('#lang-select option[value="hu"]') &&
     $('#lang-select option[value="ru"]') &&
     $('#lang-select option[value="zh"]'),
    'padajući meni nema opcije SR ћир / SR lat / EN / DE / IT / FR / RO / BG / HU / RU / ZH');
  for (const f of ['i18n-ro.js', 'i18n-bg.js', 'i18n-hu.js']) {
    ok(FILES.includes(f) && FILES.indexOf('i18n.js') < FILES.indexOf(f),
      `index.html ne učitava ${f} posle i18n.js`);
  }

  ok(FILES.includes('i18n-locales.js'), 'index.html ne učitava i18n-locales.js');
  ok(FILES.indexOf('i18n.js') < FILES.indexOf('i18n-locales.js'),
    'i18n-locales.js mora da se učita posle i18n.js');

  /* Bez punog rebuild-a tabele: inače jsdom potroši heap na 2× 679 redova. */
  window.__VINCA_SKIP_LANG_UI = true;
  try {
    setLocale('en');
    ok($('#tab-map').textContent === 'Map',
      `EN ne menja jezičak karte: "${$('#tab-map').textContent}"`);
    ok($('#tab-stats').textContent === 'Statistics',
      `EN ne menja jezičak statistike: "${$('#tab-stats').textContent}"`);
    ok(window.document.documentElement.lang.startsWith('en'),
      `html[lang] nije engleski: "${window.document.documentElement.lang}"`);
    ok($('#lang-select').value === 'en',
      `padajući meni nije na EN: "${$('#lang-select').value}"`);
    ok($('.brand h1').textContent.includes('roots of European'),
      `EN naslov nije preveden: "${$('.brand h1').textContent}"`);
    ok($('#legend-title').textContent === 'Legend — culture',
      `EN legenda: "${$('#legend-title').textContent}"`);

    setLocale('de');
    ok($('#tab-map').textContent === 'Karte',
      `DE ne menja jezičak karte: "${$('#tab-map').textContent}"`);
    ok(window.document.documentElement.lang === 'de',
      `html[lang] nije de: "${window.document.documentElement.lang}"`);
    ok($('#lang-select').value === 'de',
      `padajući meni nije na DE: "${$('#lang-select').value}"`);
    ok(window.VINCA_I18N.isForeign(), 'DE nije označen kao strani jezik');

    for (const [code, mapa] of [['ro', 'Hartă'], ['bg', 'Карта'], ['hu', 'Térkép']]) {
      setLocale(code);
      ok($('#tab-map').textContent === mapa,
        `${code.toUpperCase()} ne menja jezičak karte: "${$('#tab-map').textContent}"`);
      ok(window.document.documentElement.lang === code,
        `html[lang] nije ${code}: "${window.document.documentElement.lang}"`);
      ok($('#lang-select').value === code,
        `padajući meni nije na ${code}: "${$('#lang-select').value}"`);
    }

    setLocale('zh');
    ok($('#tab-map').textContent.length > 0 && $('#tab-map').textContent !== 'Karta' &&
       $('#tab-map').textContent !== 'Map',
      `ZH ne menja jezičak karte: "${$('#tab-map').textContent}"`);
    ok(window.document.documentElement.lang === 'zh-Hans',
      `html[lang] nije zh-Hans: "${window.document.documentElement.lang}"`);

    setLocale('sr-lat');
    ok($('#tab-map').textContent === 'Karta',
      `povratak na SR ne vraća jezičak: "${$('#tab-map').textContent}"`);
    ok($('#lang-select').value === 'sr-lat',
      `povratak na SR · lat nije izabran: "${$('#lang-select').value}"`);
    ok(!window.VINCA_I18N.isForeign(), 'SR ne sme da bude strani jezik');
    ok(window.document.documentElement.lang === 'sr-Latn',
      `povratak na SR treba da vrati sačuvano latinično pismo: "${window.document.documentElement.lang}"`);
  } finally {
    window.__VINCA_SKIP_LANG_UI = false;
  }
}
/* Ostale provere porede latinične natpise iz core.js, pa idu u latiničnom
   prikazu. */

/* --- 1. Shema iz plana stvarno postoji u bazi --- */
ok(CUL.length === 8, `core.js definiše ${CUL.length} kultura, očekivano 8`);
for (const k of ['vin', 'sta', 'lep', 'but', 'ham', 'cuc', 'kar', 'vuc']) {
  ok(META.cultures[k], `nedostaje kultura "${k}" u core.js`);
  ok(SITES.some(s => s.culture === k), `kultura "${k}" nema nijedno nalazište`);
}
ok(META.span.from < META.span.to, 'hronološki obuhvat u core.js je izokrenut');
for (const s of SITES) {
  ok(s.from >= META.span.from && s.to <= META.span.to,
    `nalazište ${s.id} ispada iz hronološkog obuhvata iz core.js`);
}
ok(SITES.some(s => s.sitetype === 'tel'), 'nijedno nalazište nije tel');
ok(SITES.some(s => s.sitetype === 'nekropola'), 'nijedna nekropola u bazi');
ok(SITES.some(s => s.sitetype === 'pecina'), 'nijedna pećina u bazi');
ok(SITES.some(s => !nalazi(s).length),
  'svako nalazište ima predmet — dvoslojni zapis dopušta i nalazište bez slike');

/* --- 2. Inicijalno stanje --- */
ok(created.markers.length === N, `na karti je ${created.markers.length} markera, očekivano ${N}`);
ok(created.tooltips >= N, `vezano je ${created.tooltips} tooltipova, očekivano bar ${N}`);
ok($('#resultcount').textContent.includes(String(N)),
  `brojač rezultata ne prikazuje ${N}: "${$('#resultcount').textContent}"`);
ok($('#resultcount').textContent.includes(String(predmetaU(SITES))),
  `brojač ne prikazuje ukupan broj predmeta (${predmetaU(SITES)}): "${$('#resultcount').textContent}"`);

/* --- 3. Filter po kulturi ima tačne brojeve i sužava kartu, tabelu i galeriju --- */
const culChips = $$('.chip[data-key="culture"]');
ok(culChips.length === CUL.length, `filter kultura ima ${culChips.length} dugmadi, očekivano ${CUL.length}`);
for (const k of CUL) {
  const chip = culChips.find(c => c.dataset.val === k);
  const uKulturi = SITES.filter(s => s.culture === k);
  ok(chip, `nedostaje dugme za kulturu "${k}"`);
  if (!chip) continue;
  ok(chip.textContent.includes(String(uKulturi.length)),
    `dugme "${k}" prikazuje "${chip.textContent.trim()}", očekivano ${uKulturi.length}`);

  klik(chip);
  ok(created.markers.length === uKulturi.length,
    `filter "${k}": na karti ${created.markers.length} markera, očekivano ${uKulturi.length}`);
  ok($$('#tablewrap tr[data-id]').length === uKulturi.length,
    `filter "${k}": u tabeli ${$$('#tablewrap tr[data-id]').length} redova, očekivano ${uKulturi.length}`);
  ok($('#tablewrap').textContent.includes(META.cultures[k].label),
    `filter "${k}": tabela nema naslov kulture`);
  ok($$('#gallerywrap .gal-card').length === predmetaGal(uKulturi),
    `filter "${k}": galerija ima ${$$('#gallerywrap .gal-card').length} kartica, ` +
    `očekivano ${predmetaGal(uKulturi)}`);
  klik(chip);
}
ok(created.markers.length === N, 'poništavanje filtera kulture ne vraća sva nalazišta');

/* --- 4. Tabela grupiše sve kulture, redom iz core.js --- */
{
  const body = $('#tablewrap').textContent;
  const positions = CUL.map(k => ({ k, i: body.indexOf(META.cultures[k].label) }));
  for (const { k, i } of positions) ok(i >= 0, `tabela nema odeljak za kulturu "${k}"`);
  const actual = positions.slice().sort((a, b) => a.i - b.i).map(x => x.k);
  ok(JSON.stringify(actual) === JSON.stringify(CUL),
    `redosled kultura u tabeli je ${actual.join(', ')}, očekivano ${CUL.join(', ')}`);
}

/* --- 5. Boja i veličina markera --- */
{
  const culColors = CUL.map(k => META.cultures[k].color);
  const poKulturi = created.markers.filter(m => culColors.includes(m.properties.color)).length;
  ok(poKulturi === N, `${poKulturi}/${N} markera koristi boju kulture`);
  ok(created.markers.some(m => m.properties.hollow),
    'nijedan marker nije šupalj — nalazište bez objavljenog broja figurina se ne raspoznaje');
  for (const k of CUL) {
    ok(created.markers.some(m => m.properties.color === META.cultures[k].color),
      `nijedan marker ne koristi boju kulture "${k}" (${META.cultures[k].color})`);
    ok($('#legend-list').textContent.includes(META.cultures[k].label),
      `legenda ne prikazuje kulturu "${k}"`);
  }

  // Veličina markera prati opseg zbirke, pa najveće i najmanje ne smeju biti iste.
  const veličine = new Set(created.markers.map(m => m.properties.size));
  ok(veličine.size >= 3, `markeri imaju ${veličine.size} različitih veličina, očekivano bar 3`);

  ok($('#legend-title').textContent.includes('kultur'),
    `legenda ne najavljuje kulturu: "${$('#legend-title').textContent}"`);
  const legendOrder = [...$('#legend-list').querySelectorAll('li')]
    .map(li => li.textContent.trim())
    .filter(t => !t.startsWith('šupalj') && !/muzej\s*\/\s*zbirka/i.test(t));
  const wanted = CUL.map(k => META.cultures[k].label);
  ok(JSON.stringify(legendOrder) === JSON.stringify(wanted),
    `redosled legende je ${legendOrder.join(' | ')}, očekivano ${wanted.join(' | ')}`);
  ok($('#legend-list').textContent.toLowerCase().includes('muzej'),
    'legenda ne pominje muzejski sloj');
}

/* --- 6. Ostali filteri: tip nalazišta, savremena država, tip predmeta, muzej --- */
for (const [key, brojač] of [
  ['sitetype', v => SITES.filter(s => s.sitetype === v).length],
  ['country', v => SITES.filter(s => drzava(s) === v).length],
  ['findtype', v => SITES.filter(s => nalazi(s).some(f => f.type === v)).length],
  ['museum', v => SITES.filter(s => s.museum.includes(v)).length]
]) {
  const chips = $$(`.chip[data-key="${key}"]`);
  const sel = $(`#f-${key}`);
  if (sel && sel.tagName === 'SELECT') {
    const opts = [...sel.options].filter(o => o.value);
    ok(opts.length > 0, `filter "${key}" nije izgrađen`);
    const uzorakIdx = opts.length > 20
      ? [...new Set([0, opts.length >> 1, opts.length - 1])]
      : opts.map((_, i) => i);
    const zaBroj = opts.length > 40 ? uzorakIdx.map(i => opts[i]) : opts;
    for (const opt of zaBroj) {
      const v = opt.value;
      const očekivano = brojač(v);
      ok(opt.textContent.includes(String(očekivano)),
        `opcija "${key}=${v}" prikazuje "${opt.textContent.trim()}", očekivano ${očekivano}`);
      if (!uzorakIdx.includes(opts.indexOf(opt))) continue;
      sel.value = v;
      sel.dispatchEvent(new window.Event('change', { bubbles: true }));
      ok(created.markers.length === očekivano,
        `filter "${key}=${v}": na karti ${created.markers.length}, očekivano ${očekivano}`);
      sel.value = '';
      sel.dispatchEvent(new window.Event('change', { bubbles: true }));
    }
    ok(created.markers.length === N, `poništavanje filtera "${key}" ne vraća sva nalazišta`);
    continue;
  }
  ok(chips.length > 0, `filter "${key}" nije izgrađen`);
  /* Broj na dugmetu proverava se za svako, jer je to čitanje. Sam klik ponovo
     iscrtava tabelu i celu galeriju, pa se za velike grupe — muzeja ih je
     preko devedeset — pokreće na uzorku: prvo, srednje i poslednje dugme.
     Mehanizam je isti za sve vrednosti, a jsdom bez toga potroši više
     gigabajta na skoro dve stotine iscrtavanja. */
  /* Za velike grupe brojeve proveravamo samo na uzorku — sa 600+ nalazišta
     svaki klik ponovo crta tabelu i galeriju, pa puni prolaz iscrpljuje memoriju. */
  const uzorak = chips.length > 20
    ? [...new Set([0, chips.length >> 1, chips.length - 1])].map(i => chips[i])
    : chips;
  const zaBroj = chips.length > 40 ? uzorak : chips;
  for (const chip of zaBroj) {
    const v = chip.dataset.val;
    const očekivano = brojač(v);
    ok(chip.textContent.includes(String(očekivano)),
      `dugme "${key}=${v}" prikazuje "${chip.textContent.trim()}", očekivano ${očekivano}`);
    if (!uzorak.includes(chip)) continue;
    klik(chip);
    ok(created.markers.length === očekivano,
      `filter "${key}=${v}": na karti ${created.markers.length}, očekivano ${očekivano}`);
    klik(chip);
  }
  ok(created.markers.length === N, `poništavanje filtera "${key}" ne vraća sva nalazišta`);
}

/* Dugme „sve" mora da počisti i stanje i oznake na dugmadima. */
{
  const chip = $$('.chip[data-key="country"]')[0];
  klik(chip);
  ok(created.markers.length < N, 'filter države nije ništa suzio');
  klik($('.mini[data-all="country"]'));
  ok(created.markers.length === N, 'dugme „sve" ne poništava filter države');
  ok(!$$('.chip[data-key="country"]').some(c => c.classList.contains('on')),
    'dugme „sve" ne skida oznaku sa dugmadi');
}

/* --- 6a. Savremene države: posle kulture, Kosovo pod Srbijom, bez zbirki-samo --- */
{
  const grupe = [...$('#sidebar').querySelectorAll('.chips')].map(el => el.id);
  ok(grupe.length === 2, `panel ima ${grupe.length} grupa dugmadi, očekivano 2 (kultura, država)`);
  ok(grupe[0] === 'f-culture', `prva grupa filtera je „${grupe[0]}", očekivano f-culture`);
  ok(grupe[1] === 'f-country', `druga grupa filtera je „${grupe[1]}", očekivano f-country`);
  ok($('#f-findtype') && $('#f-findtype').tagName === 'SELECT' &&
     $('#f-sitetype') && $('#f-sitetype').tagName === 'SELECT' &&
     $('#f-museum') && $('#f-museum').tagName === 'SELECT',
    'tip predmeta / tip nalazišta / muzej nisu padajući meniji');

  const dugmad = $$('.chip[data-key="country"]');
  const saNalazistem = new Set(SITES.filter(s => s.sitetype !== 'zbirka').map(drzava));
  const samoZbirka = [...new Set(SITES.map(drzava))]
    .filter(d => !saNalazistem.has(d));
  ok(!dugmad.some(c => c.dataset.val === 'Kosovo'),
    'Kosovo ima sopstveno dugme, a mora ući pod Srbiju');
  ok(dugmad.length === saNalazistem.size,
    `filter nudi ${dugmad.length} država sa nalazištem, očekivano ${saNalazistem.size}`);
  for (const d of samoZbirka) {
    ok(!dugmad.some(c => c.dataset.val === d),
      `država samo sa muzejom („${d}") stoji u filteru`);
  }
  const brojevi = dugmad.map(c => Number(c.querySelector('.n').textContent));
  ok(brojevi.every((n, i) => i === 0 || brojevi[i - 1] >= n),
    `države nisu poređane po broju: ${dugmad.map(c => c.textContent.trim()).join(', ')}`);
  ok(dugmad[0] && dugmad[0].dataset.val === 'Srbija',
    `prva država je „${dugmad[0] && dugmad[0].dataset.val}", očekivano Srbija`);

  const srbija = dugmad.find(c => c.dataset.val === 'Srbija');
  const očekivano = SITES.filter(s => drzava(s) === 'Srbija').length;
  ok(očekivano > SITES.filter(s => s.country === 'Srbija').length,
    'nijedan kosovski zapis nije ušao pod Srbiju — provera je besmislena');
  ok(srbija && Number(srbija.querySelector('.n').textContent) === očekivano,
    `dugme „Srbija" prikazuje "${srbija && srbija.textContent.trim()}", očekivano ${očekivano}`);

  // Zapis i dalje mora da dokumentuje ono što u njemu piše.
  const kos = SITES.find(s => s.country === 'Kosovo');
  klik(srbija);
  ok(created.markers.length === očekivano,
    `filter „Srbija": na karti ${created.markers.length}, očekivano ${očekivano}`);
  const red = $(`#tablewrap tr[data-id="${kos.id}"]`);
  ok(red, `kosovsko nalazište "${kos.id}" ne ulazi pod Srbiju u tabeli`);
  if (red) {
    klik(red);
    ok($('#detail').textContent.includes(kos.country),
      `panel detalja ne prikazuje izvornu državu zapisa "${kos.country}"`);
    klik($('#detail-close'));
  }
  klik(srbija);
  ok(created.markers.length === N, 'poništavanje filtera države ne vraća sva nalazišta');
}

/* --- 6b. Grupe filtera se međusobno sužavaju --- */
{
  const brojChip = c => Number(c.querySelector('.n').textContent);
  const brojOpt = opt => {
    const m = /\((\d+)\)\s*$/.exec(opt.textContent || '');
    return m ? Number(m[1]) : 0;
  };
  const countryChips = $$('.chip[data-key="country"]');
  const selectOpts = ['#f-sitetype', '#f-findtype', '#f-museum']
    .flatMap(id => [...$(id).options].filter(o => o.value));
  const kulture = $$('.chip[data-key="culture"]');
  const preCountry = new Map(countryChips.map(c => [c, brojChip(c)]));
  const preOpts = new Map(selectOpts.map(o => [o, brojOpt(o)]));
  const preKulture = new Map(kulture.map(c => [c, brojChip(c)]));

  ok($('#f-culture') && $('#only-img') &&
     $('#only-img').closest('.panel') === $('#f-culture').closest('.panel'),
    'checkbox „samo sa slikom" nije odmah ispod filtera kulture');
  ok($('#f-findtype') && $('#f-findtype').tagName === 'SELECT',
    'tip predmeta nije padajući meni');
  ok($('#f-sitetype') && $('#f-sitetype').tagName === 'SELECT',
    'tip nalazišta nije padajući meni');
  ok($('#f-museum') && $('#f-museum').tagName === 'SELECT',
    'muzej nije padajući meni');

  const lep = kulture.find(c => c.dataset.val === 'lep');
  klik(lep);
  ok(countryChips.some(c => brojChip(c) < preCountry.get(c)) ||
      selectOpts.some(o => brojOpt(o) < preOpts.get(o)),
    'izbor kulture ne menja brojeve u ostalim grupama');
  ok(countryChips.some(c => c.classList.contains('off')) ||
      selectOpts.some(o => o.disabled),
    'nijedna opcija nije postala nedostupna, iako kombinacija nema nijedan zapis');
  ok(countryChips.every(c => !c.classList.contains('off') || brojChip(c) === 0),
    'nedostupno je dugme države koje i dalje ima zapisa');
  ok(selectOpts.every(o => !o.disabled || brojOpt(o) === 0 || o.value === o.parentNode.value),
    'nedostupna je opcija koja i dalje ima zapisa');
  ok(!lep.classList.contains('off'), 'izabrano dugme je postalo nedostupno');
  // ILI unutar grupe: sopstvena grupa se ne broji protiv sebe (dok je
  // hronologija na celom obuhvatu granica koje je sama postavila).
  ok(kulture.every(c => brojChip(c) === preKulture.get(c)),
    'izbor kulture je promenio brojeve u sopstvenoj grupi');

  const nedostupno = countryChips.find(c => c.classList.contains('off'));
  if (nedostupno) {
    const bilo = created.markers.length;
    klik(nedostupno);
    ok(created.markers.length === bilo && !nedostupno.classList.contains('on'),
      'nedostupno dugme i dalje menja izbor');
  }

  // Klizač prati izbor: granice i ručke skoče na raspon izabrane kulture.
  const lepSites = SITES.filter(s => s.culture === 'lep');
  const odLep = Math.min(...lepSites.map(s => s.from));
  const doLep = Math.max(...lepSites.map(s => s.to));
  ok(Number($('#r-from').min) <= odLep && Number($('#r-to').max) >= doLep,
    `granice klizača ne pokrivaju Lepenski Vir: ${$('#r-from').min}…${$('#r-to').max}`);
  ok(Number($('#r-from').value) === Number($('#r-from').min) &&
      Number($('#r-to').value) === Number($('#r-to').max),
    'izbor kulture nije poravnao ručke na ceo novi obuhvat');
  ok($('#rangeout').textContent.includes(String(Math.abs(Number($('#r-from').value)))),
    `ispis ne pokazuje novi raspon: "${$('#rangeout').textContent}"`);

  const posleCountry = new Map(countryChips.map(c => [c, brojChip(c)]));
  const posleOpts = new Map(selectOpts.map(o => [o, brojOpt(o)]));
  const rTo = $('#r-to');
  const suzeno = Number(rTo.min) + 50;
  ok(suzeno < Number(rTo.max), 'raspon kulture je preuzak za proveru sužavanja');
  rTo.value = suzeno;
  rTo.dispatchEvent(new window.Event('input', { bubbles: true }));
  ok(countryChips.some(c => brojChip(c) < posleCountry.get(c)) ||
      selectOpts.some(o => brojOpt(o) < posleOpts.get(o)),
    'hronološki opseg ne sužava brojeve na filterima');
  rTo.value = rTo.max;
  rTo.dispatchEvent(new window.Event('input', { bubbles: true }));
  ok(countryChips.every(c => brojChip(c) === posleCountry.get(c)) &&
      selectOpts.every(o => brojOpt(o) === posleOpts.get(o)),
    'vraćanje klizača ne vraća brojeve na filterima');
  ok(!countryChips.some(c => c.classList.contains('off') && brojChip(c) > 0),
    'nedostupno dugme ima zapisa');
  ok(!selectOpts.some(o => o.disabled && brojOpt(o) > 0 && o.value !== o.parentNode.value),
    'nedostupna opcija ima zapisa');
  klik(lep);
}

/* --- 7. Hronološki klizač (jedna traka, dve ručke) --- */
{
  const rFrom = $('#r-from'), rTo = $('#r-to');
  ok(rFrom.closest('.dualrange') && rTo.closest('.dualrange') === rFrom.closest('.dualrange'),
    'ručke „od" i „do" nisu na istoj traci');
  ok(Number(rFrom.min) === META.span.from && Number(rTo.max) === META.span.to,
    `granice klizača su ${rFrom.min}…${rTo.max}, očekivano ${META.span.from}…${META.span.to}`);
  ok($('#rangeout').textContent.includes('ceo obuhvat'),
    `ispis opsega ne kaže da je izabran ceo obuhvat: "${$('#rangeout').textContent}"`);

  const granica = -5000;
  rTo.value = granica;
  rTo.dispatchEvent(new window.Event('input', { bubbles: true }));
  const očekivano = SITES.filter(s => !(s.to < META.span.from || s.from > granica)).length;
  ok(created.markers.length === očekivano,
    `hronološki filter do ${granica}: na karti ${created.markers.length}, očekivano ${očekivano}`);
  ok(očekivano < N, 'hronološki filter ništa ne isključuje — provera je besmislena');
  ok(!$('#rangeout').textContent.includes('ceo obuhvat'),
    'ispis opsega i dalje tvrdi da je izabran ceo obuhvat');

  // „od" ne sme da pretekne „do": klizač se sam poravnava.
  rFrom.value = -4000;
  rFrom.dispatchEvent(new window.Event('input', { bubbles: true }));
  ok(Number(rTo.value) >= Number(rFrom.value),
    `„do" (${rTo.value}) je ostalo ispred „od" (${rFrom.value})`);

  rFrom.value = META.span.from; rTo.value = META.span.to;
  rTo.dispatchEvent(new window.Event('input', { bubbles: true }));
  rFrom.dispatchEvent(new window.Event('input', { bubbles: true }));
  ok(created.markers.length === N, 'vraćanje klizača na krajeve ne vraća sva nalazišta');

  // Uz kulturu se granice suze; posle „sve" se vraćaju na ceo katalog.
  const lep = $$('.chip[data-key="culture"]').find(c => c.dataset.val === 'lep');
  klik(lep);
  ok(Number(rFrom.min) > META.span.from || Number(rTo.max) < META.span.to,
    'izbor kulture nije suzio granice klizača');
  klik($('.mini[data-all="culture"]'));
  ok(Number(rFrom.min) === META.span.from && Number(rTo.max) === META.span.to,
    'poništavanje kulture ne vraća granice klizača');
}

/* --- 8. „Samo nalazišta sa slikom" --- */
{
  const sa = SITES.filter(saSlikom).length;
  ok(sa > 0 && sa < N, `nalazišta sa prikazivom slikom: ${sa} od ${N} — provera nema smisla`);
  const cb = $('#only-img');
  cb.checked = true;
  cb.dispatchEvent(new window.Event('change', { bubbles: true }));
  ok(created.markers.length === sa,
    `„samo sa slikom": na karti ${created.markers.length}, očekivano ${sa}`);
  ok($$('#gallerywrap .gal-card img').length > 0, 'galerija je bez ijedne slike u tom režimu');
  cb.checked = false;
  cb.dispatchEvent(new window.Event('change', { bubbles: true }));
  ok(created.markers.length === N, 'skidanje kvačice ne vraća sva nalazišta');
}

/* --- 9. Galerija --- */
{
  const ukupno = predmetaGal(SITES);
  const kartice = $$('#gallerywrap .gal-card');
  ok(kartice.length === ukupno, `galerija ima ${kartice.length} kartica, očekivano ${ukupno}`);
  ok(ukupno <= predmetaU(SITES),
    `galerija (${ukupno}) ne sme imati više kartica od predmeta u katalogu (${predmetaU(SITES)})`);

  const slobodnih = SITES.reduce((n, s) => n + galFinds(s).filter(f => f._mala).length, 0);
  ok($$('#gallerywrap .gal-card img').length === slobodnih,
    `galerija prikazuje ${$$('#gallerywrap .gal-card img').length} slika, očekivano ${slobodnih}`);
  ok($('#gallerywrap .gal-head .count').textContent.includes(String(slobodnih)),
    `zaglavlje galerije ne prikazuje broj slika: "${$('#gallerywrap .gal-head .count').textContent}"`);

  // Isti commons / srcUrl ne sme dva puta u mreži.
  const keys = new Set();
  let dupKey = 0;
  SITES.forEach(s => galFinds(s).forEach(f => {
    const k = f.commons
      ? 'c:' + String(f.commons).replace(/ /g, '_').toLowerCase()
      : (f.img && f.img.indexOf('img/') === 0 ? 'i:' + f.img : (f._izvor || f.srcUrl || ''));
    if (!k) return;
    const norm = String(k).split('?')[0];
    if (keys.has(norm)) dupKey++;
    else keys.add(norm);
  }));
  ok(dupKey === 0, `galerija ima ${dupKey} duplikata istog medija`);

  // Slike prvo: kartice bez slike ne smeju da razbiju mrežu na početku.
  const prvaBez = kartice.findIndex(k => k.querySelector('.noimg'));
  const poslednjaSa = kartice.reduce((i, k, j) => (k.querySelector('img') ? j : i), -1);
  ok(prvaBez === -1 || prvaBez > poslednjaSa,
    `kartica bez slike (${prvaBez}) stoji pre kartice sa slikom (${poslednjaSa})`);

  // Svaka kartica mora imati oznaku kulture i red o licenci.
  const bezLicence = kartice.filter(k => !k.querySelector('.lic')).length;
  const bezOznake = kartice.filter(k => !k.querySelector('.gal-tag')).length;
  ok(bezLicence === 0, `${bezLicence} kartica u galeriji je bez podatka o licenci`);
  ok(bezOznake === 0, `${bezOznake} kartica u galeriji je bez oznake kulture`);
}

/* --- 10. Galerija: CC → lightbox; zaštićeno → spoljašnji izvor --- */
{
  const otvoreno = [];
  const stariOpen = window.open;
  window.open = (url, target, feat) => { otvoreno.push({ url, target, feat }); return null; };

  const karta = $$('#gallerywrap .gal-card').find(k => k.querySelector('img'));
  ok(karta, 'u galeriji nema ni jedne kartice sa slikom');
  const f = SITES.flatMap(s => s._finds || []).find(x => x.fid === karta.dataset.fid);
  ok(f, `predmet "${karta.dataset.fid}" iz galerije ne postoji u bazi`);
  ok(f._show, 'prva kartica sa slikom treba da se sme prikazati (slobodna licenca ili dozvola autora)');

  klik(karta);
  ok(otvoreno.length === 0, `slobodna slika ne sme window.open (otvoreno=${otvoreno.length})`);
  ok(!$('#lightbox').hidden, 'klik na slobodnu sliku u galeriji ne otvara lightbox');
  window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  ok($('#lightbox').hidden, 'lightbox se ne zatvara na Escape posle galerije');

  // Zaštićena kartica (bez ugrađene slike) sa izvorom → novi tab.
  const bez = $$('#gallerywrap .gal-card').find(k => k.querySelector('.noimg'));
  ok(bez, 'nema kartice .noimg za proveru glifa tipa');
  if (bez) {
    ok(bez.querySelector('.noimg-icon'), 'kartica bez slike nema glif tipa predmeta');
    otvoreno.length = 0;
    klik(bez);
    const fBez = SITES.flatMap(s => s._finds || []).find(x => x.fid === bez.dataset.fid);
    const imaIzvor = fBez && !fBez._free && fBez._izvor;
    if (imaIzvor) {
      ok(otvoreno.length === 1, 'kartica bez slike sa izvorom ne otvara novi tab');
      ok($('#lightbox').hidden, 'kartica bez slike ne sme lightbox');
    } else {
      ok(otvoreno.length === 0, 'kartica bez izvora ne sme da zove window.open');
      ok($('#detail').classList.contains('open'), 'kartica bez izvora ne otvara panel nalazišta');
      klik($('#detail-close'));
    }
  }

  // Lightbox i dalje radi iz panela detalja.
  const sSaSlikom = SITES.find(x => galFinds(x).some(f => f._mala));
  klik($(`#tablewrap tr[data-id="${sSaSlikom.id}"]`));
  const kartica = $$('#detail-body .find').find(k => k.querySelector('img'));
  if (kartica) {
    klik(kartica);
    ok(!$('#lightbox').hidden, 'klik na predmet u panelu ne otvara lightbox');
    window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    ok($('#lightbox').hidden, 'lightbox se ne zatvara na Escape');
  }
  klik($('#detail-close'));

  window.open = stariOpen;
}

/* --- 11. Panel detalja radi za svaku kulturu --- */
/* Slike prvo: galerija predmeta mora stajati pod oznakama, a pre opisa i polja.
   Redosled se čita iz same kompozicije panela, jer je to ono što korisnik vidi. */
const redomUPanelu = () => {
  const deca = [...$('#detail-body').children];
  const gde = sel => deca.findIndex(el => el.matches(sel));
  return {
    oznake: gde('.d-badges'), predmeti: gde('.finds'), opis: gde('.d-desc'), polja: gde('.d-grid'),
    prviNaslov: (deca.find(el => el.matches('.d-section-title')) || {}).textContent
  };
};
for (const k of CUL) {
  const s = SITES.find(x => x.culture === k && nalazi(x).length) || SITES.find(x => x.culture === k);
  const row = $(`#tablewrap tr[data-id="${s.id}"]`);
  ok(row, `nema reda u tabeli za "${s.id}"`);
  if (!row) continue;
  klik(row);
  const d = $('#detail').textContent;
  ok(d.includes(s.name), `panel detalja ne prikazuje "${s.name}"`);
  ok(d.includes(META.cultures[k].label), `panel detalja ne prikazuje kulturu za "${s.name}"`);
  ok(d.includes(META.sitetypes[s.sitetype].label), `panel detalja ne prikazuje tip nalazišta za "${s.name}"`);
  ok(d.includes(s.src[0]), `panel detalja ne prikazuje prvi izvor za "${s.name}"`);
  ok($('#detail').querySelector('.d-links a[href*="openstreetmap"]'), 'panel detalja nema vezu ka OSM-u');
  const red = redomUPanelu();
  ok(red.oznake >= 0 && red.opis > red.oznake && red.polja > red.opis,
    `redosled panela za "${s.name}" nije oznake → opis → polja: ` +
    `oznake ${red.oznake}, opis ${red.opis}, polja ${red.polja}`);
  if ((s._findsVisible && s._findsVisible.length) || nalazi(s).length) {
    const očekivanoFind = s._findsVisible ? s._findsVisible.length : nalazi(s).length;
    ok($$('#detail-body .find').length === očekivanoFind,
      `panel za "${s.name}" prikazuje ${$$('#detail-body .find').length} predmeta, ` +
      `očekivano ${očekivanoFind}`);
    ok(red.predmeti > red.oznake && red.predmeti < red.opis && red.predmeti < red.polja,
      `predmeti u panelu za "${s.name}" ne stoje pre opisa (${red.opis}) i polja (${red.polja}), ` +
      `nego na ${red.predmeti}`);
    ok(/Predmeti u katalogu/.test(red.prviNaslov || ''),
      `prvi naslov u panelu za "${s.name}" nije odeljak predmeta nego „${red.prviNaslov}"`);
  }
}

/* Nalazište bez predmeta ne sme da otvori prazan odeljak na vrhu panela. */
{
  const s = SITES.find(x => !nalazi(x).length);
  ok(s, 'nema nalazišta bez predmeta — provera praznog odeljka je besmislena');
  klik($(`#tablewrap tr[data-id="${s.id}"]`));
  ok($$('#detail-body .finds').length === 0,
    `panel za "${s.name}" iscrtava mrežu predmeta iako ih nema`);
  ok(!$('#detail-body').textContent.includes('Predmeti u katalogu'),
    `panel za "${s.name}" najavljuje predmete kojih nema`);
  const red = redomUPanelu();
  ok(/Zbirka figurina/.test(red.prviNaslov || ''),
    `bez predmeta prvi naslov u panelu nije opis nego „${red.prviNaslov}"`);
  ok(red.opis > red.oznake && red.polja > red.opis,
    `bez predmeta redosled panela nije oznake → opis → polja: ` +
    `oznake ${red.oznake}, opis ${red.opis}, polja ${red.polja}`);
  klik($('#detail-close'));
}

/* Klik na predmet u panelu otvara istu sliku kao iz galerije. */
{
  const s = SITES.find(x => nalazi(x).some(slobodna));
  klik($(`#tablewrap tr[data-id="${s.id}"]`));
  const kartica = $$('#detail-body .find').find(k => k.querySelector('img'));
  ok(kartica, `panel za "${s.name}" nema ni jedan predmet sa slikom`);
  if (kartica) {
    klik(kartica);
    ok(!$('#lightbox').hidden, 'klik na predmet u panelu ne otvara sliku');
    klik($('#lightbox-close'));
  }
}

/* --- 12. Pretraga --- */
const pretraga = async (v, najmanje, opis) => {
  const q = $('#q');
  q.value = v;
  q.dispatchEvent(new window.Event('input', { bubbles: true }));
  await čekaj(220);
  ok(created.markers.length >= najmanje,
    `pretraga „${v}" nalazi ${created.markers.length} nalazišta, očekivano bar ${najmanje}${opis ? ' — ' + opis : ''}`);
};

/* --- 13. Metodologija --- */
{
  const about = $('#aboutwrap').textContent;
  for (const k of CUL) {
    ok(about.includes(META.cultures[k].label), `odeljak Metodologija ne pominje kulturu "${k}"`);
  }
  for (const naslov of [
    'Šta je ovde jedinica zapisa',
    'Osam kultura',
    'Odakle koordinate',
    'Datovanje i njegove granice',
    'Tipologija predmeta',
    'Slike, autori i licence',
    'Sistematske greške',
    'Ograničenja'
  ]) {
    ok(about.includes(naslov), `nedostaje odeljak „${naslov}" u Metodologiji`);
  }
  ok(about.includes('Vinčansko pismo'), 'nedostaje stavka o vinčanskom pismu u spisku grešaka');
  ok(about.includes('Boginja majka'), 'nedostaje stavka o „boginji majci" u spisku grešaka');
  ok(about.includes('Đerdap je poseban slučaj'), 'nedostaje napomena o potopljenim đerdapskim nalazištima');
  ok($$('#aboutwrap .stat').length >= 6 + CUL.length,
    `brojčanik u Metodologiji ima ${$$('#aboutwrap .stat').length} polja, očekivano bar ${6 + CUL.length}`);
  ok(about.includes(String(N)), `brojčanik ne prikazuje ukupan broj nalazišta (${N})`);
}

/* --- 13b. Statistika --- */
{
  ok($('#tab-stats') && $('#view-stats') && $('#statswrap'),
    'nedostaje tab ili panel Statistike');
  ok(window.VINCA_STATS && typeof window.VINCA_STATS.render === 'function',
    'VINCA_STATS nije izložen');

  klik($('#tab-stats'));
  ok($('#tab-stats').classList.contains('active') && $('#view-stats').classList.contains('active'),
    'klik na Statistiku ne aktivira #view-stats');
  ok(!$('#view-map').classList.contains('active'),
    'karta ostaje aktivna posle prelaska na Statistiku');

  const kpiSites = $('#stats-kpi .stat[data-kpi="sites"] .v');
  ok(kpiSites, 'KPI traka nema polje nalazišta');
  const kpiN = Number(String(kpiSites.textContent).replace(/\s/g, ''));
  ok(kpiN === N, `KPI nalazišta = ${kpiN}, očekivano ${N} (ceo korpus)`);
  ok($$('#statswrap canvas').length >= 12,
    `Statistika ima ${$$('#statswrap canvas').length} platna, očekivano bar 12`);

  const vinChip = $$('.chip[data-key="culture"]').find(c => c.dataset.val === 'vin');
  ok(vinChip, 'nema chip-a za vinčansku kulturu');
  klik(vinChip);
  const vinN = SITES.filter(s => s.culture === 'vin').length;
  const kpiAfter = Number(String($('#stats-kpi .stat[data-kpi="sites"] .v').textContent).replace(/\s/g, ''));
  ok(kpiAfter === vinN,
    `posle filtera VIN KPI = ${kpiAfter}, očekivano ${vinN}`);
  klik($('.mini[data-all="culture"]'));
  const kpiReset = Number(String($('#stats-kpi .stat[data-kpi="sites"] .v').textContent).replace(/\s/g, ''));
  ok(kpiReset === N, `reset kulture ne vraća KPI na ${N} (dobijeno ${kpiReset})`);

  klik($('#tab-map'));
}

/* --- 13c. Deljivi URL-ovi (jezik + strana) --- */
{
  const R = window.VINCA_ROUTER;
  ok(R && typeof R.parse === 'function' && typeof R.setPage === 'function',
    'VINCA_ROUTER nije izložen');

  const pEn = R.parse('/en/statistics');
  ok(pEn.valid && pEn.lang === 'en' && pEn.page === 'statistics',
    `parse(/en/statistics) = ${JSON.stringify(pEn)}`);
  const pSr = R.parse('/sr/gallery');
  ok(pSr.valid && pSr.lang === 'sr-cyr' && pSr.page === 'gallery',
    `parse(/sr/gallery) alias = ${JSON.stringify(pSr)}`);
  ok(R.build('de', 'methodology') === '/de/methodology',
    `build(de, methodology) = ${R.build('de', 'methodology')}`);
  /* Ćirilica je koren bez prefiksa; stare /sr-cyr/ adrese se i dalje čitaju. */
  ok(R.build('sr-cyr', 'home') === '/' && R.build('sr-cyr', 'map') === '/map',
    `build(sr-cyr) = ${R.build('sr-cyr', 'home')} ${R.build('sr-cyr', 'map')}`);
  const pRoot = R.parse('/gallery');
  ok(pRoot.valid && pRoot.lang === 'sr-cyr' && pRoot.page === 'gallery',
    `parse(/gallery) = ${JSON.stringify(pRoot)}`);
  const pOld = R.parse('/sr-cyr/map');
  ok(pOld.valid && pOld.lang === 'sr-cyr' && pOld.page === 'map',
    `parse(/sr-cyr/map) = ${JSON.stringify(pOld)}`);
  const pHome = R.parse('/');
  ok(pHome.valid && pHome.lang === 'sr-cyr' && pHome.page === 'home',
    `parse(/) = ${JSON.stringify(pHome)}`);

  R.navigate('en', 'statistics', { replace: true });
  ok(window.location.pathname === '/en/statistics',
    `navigate ne postavlja path: ${window.location.pathname}`);
  ok($('#view-stats').classList.contains('active') && $('#tab-stats').classList.contains('active'),
    'navigate(en, statistics) ne aktivira #view-stats');
  ok(window.VINCA_I18N.localeCode() === 'en',
    `navigate ne postavlja jezik EN: ${window.VINCA_I18N.localeCode()}`);
  ok($('#tab-stats').getAttribute('href') === '/en/statistics',
    `href taba statistike: ${$('#tab-stats').getAttribute('href')}`);
  ok($('#brand-home') && $('#brand-home').getAttribute('href') === '/en/',
    `brand home href: ${$('#brand-home') && $('#brand-home').getAttribute('href')}`);

  klik($('#brand-home'));
  ok(window.location.pathname === '/en/' && $('#view-home').classList.contains('active') &&
     window.document.body.classList.contains('page-home'),
    `klik na brand ne vraća na početnu: ${window.location.pathname}`);
  ok($('#homewrap h1') && $('#homewrap h1').textContent.length > 0,
    'početna strana nema naslov');

  klik($('#tab-map'));
  ok(window.location.pathname === '/en/map' && $('#view-map').classList.contains('active') &&
     !window.document.body.classList.contains('page-home'),
    `klik na Kartu sa početne ne otvara mapu: ${window.location.pathname}`);
  ok(!window.document.body.classList.contains('no-filters'),
    'karta ne sme da sakrije filtere');

  klik($('#tab-about'));
  ok($('#view-about').classList.contains('active') &&
     window.document.body.classList.contains('no-filters') &&
     window.document.body.classList.contains('page-methodology'),
    'metodologija mora da sakrije traku sa filterima (body.no-filters)');

  R.navigate('en', 'statistics', { replace: true });
  klik($('#tab-gallery'));
  ok(window.location.pathname === '/en/gallery',
    `klik na Galeriju ne menja URL: ${window.location.pathname}`);
  ok($('#view-gallery').classList.contains('active'),
    'klik na Galeriju ne aktivira #view-gallery');

  setLocale('sr-lat');
  ok(window.location.pathname === '/sr-lat/gallery',
    `promena jezika ne ažurira URL: ${window.location.pathname}`);
  ok(window.VINCA_I18N.localeCode() === 'sr-lat',
    `setLocale(sr-lat) nije primenjen: ${window.VINCA_I18N.localeCode()}`);

  /* Deep link pri učitavanju: samo i18n + router na /en/statistics */
  {
    const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
    const dom2 = new JSDOM(html, {
      url: 'http://localhost/en/statistics',
      runScripts: 'outside-only'
    });
    const w2 = dom2.window;
    w2.matchMedia = () => ({
      matches: false, media: '', addEventListener() {}, removeEventListener() {},
      addListener() {}, removeListener() {}
    });
    const load2 = f => w2.eval(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'));
    load2('core.js');
    load2('i18n.js');
    load2('i18n-locales.js');
    load2('i18n-ro.js');
    load2('i18n-bg.js');
    load2('i18n-hu.js');
    load2('router.js');
    ok(w2.VINCA_I18N.localeCode() === 'en',
      `deep link ne postavlja EN: ${w2.VINCA_I18N && w2.VINCA_I18N.localeCode()}`);
    ok(w2.VINCA_ROUTER.current().page === 'statistics' &&
      w2.VINCA_ROUTER.current().lang === 'en',
      `deep link current = ${JSON.stringify(w2.VINCA_ROUTER && w2.VINCA_ROUTER.current())}`);
    ok(w2.location.pathname === '/en/statistics',
      `deep link pathname = ${w2.location.pathname}`);
  }

  R.navigate('sr-cyr', 'map', { replace: true });
  setLocale('sr-cyr');
}

/* --- 14. Ponašanje na uskom ekranu --- */
{
  const ćelije = $$('#tablewrap tr[data-id] td').filter(td => !td.classList.contains('nm'));
  const bezOznake = ćelije.filter(td => !td.getAttribute('data-label'));
  ok(ćelije.length > 0, 'tabela nema ćelija za proveru oznaka');
  ok(bezOznake.length === 0, `${bezOznake.length} ćelija tabele nema data-label`);

  const fioka = $('#sidebar'), zastor = $('#scrim'), otvori = $('#drawer-open');
  ok(zastor.hidden && !fioka.classList.contains('open'), 'fioka je otvorena pre nego što je dirnuta');

  // Na stonoj širini traka se sklapa i širi bez zastora.
  postaviŠirinu(1400);
  ok(!window.document.body.classList.contains('filters-closed'),
    'filteri su zatvoreni na stolu pre nego što su dirnuti');
  ok(otvori.getAttribute('aria-expanded') === 'true',
    'dugme filtera nije označeno kao otvoreno na stolu');
  klik(otvori);
  ok(window.document.body.classList.contains('filters-closed'),
    'dugme filtera ne zatvara bočnu traku na stolu');
  ok(otvori.getAttribute('aria-expanded') === 'false',
    'aria-expanded nije skinut posle zatvaranja na stolu');
  klik(otvori);
  ok(!window.document.body.classList.contains('filters-closed'),
    'dugme filtera ne vraća bočnu traku na stolu');
  klik($('#drawer-close'));
  ok(window.document.body.classList.contains('filters-closed'),
    'X ne zatvara bočnu traku na stolu');
  klik(otvori);

  postaviŠirinu(390);
  ok($('#legend-toggle').getAttribute('aria-expanded') === 'false',
    'legenda na telefonu nije sklopljena');

  klik(otvori);
  ok(fioka.classList.contains('open') && !zastor.hidden, 'dugme za filtere ne otvara fioku');
  ok(otvori.getAttribute('aria-expanded') === 'true', 'aria-expanded nije postavljen pri otvaranju');

  for (const [sel, kako] of [['#scrim', 'zastor'], ['#drawer-close', 'X'], ['#drawer-apply', 'dugme na dnu']]) {
    if (!fioka.classList.contains('open')) klik(otvori);
    ok(fioka.classList.contains('open'), `fioka nije otvorena pre zatvaranja na ${kako}`);
    klik($(sel));
    ok(!fioka.classList.contains('open') && zastor.hidden, `fioka se ne zatvara na ${kako}`);
  }

  klik(otvori);
  window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
  ok(!fioka.classList.contains('open'), 'fioka se ne zatvara na Escape');

  ok($('#drawer-apply').textContent.includes(String(N)),
    `dugme na dnu fioke ne prikazuje broj pogodaka: "${$('#drawer-apply').textContent}"`);

  // Prelazak na jezičak mora da zatvori fioku, jer je sadržaj ispod nje.
  klik(otvori);
  klik($('#tab-gallery'));
  ok(!fioka.classList.contains('open'), 'promena prikaza ne zatvara fioku');
  ok($('#view-gallery').classList.contains('active'), 'jezičak Galerija ne otvara galeriju');
  klik($('#tab-map'));
  ok($('#view-map').classList.contains('active'), 'jezičak Karta ne vraća kartu');

  klik(otvori);
  postaviŠirinu(1400);
  ok(!fioka.classList.contains('open') && zastor.hidden,
    'zastor ostaje posle širenja prozora na stonu širinu');
  ok(!window.document.body.classList.contains('filters-closed'),
    'bočna traka ostaje zatvorena posle širenja na sto');
  ok($('#legend-toggle').getAttribute('aria-expanded') === 'true',
    'legenda ostaje sklopljena na stonoj širini');
}

/* --- 15. Sadržaj iscrtan POSLE prelaska na ćirilicu --- */
(async () => {
  await pretraga('vinča', 20, 'naziv kulture je u opisima i nazivima');
  await pretraga('mislilac', 1, 'naziv predmeta iz polja finds');
  await pretraga('narodni muzej u beogradu', 3, 'naziv muzeja');
  await pretraga('gimbutas', 2, 'ime iz literature');
  await pretraga('', N, 'brisanje pretrage vraća sve');

  // Spoljašnja galerija: sekcija postoji, iframei tek posle aktivacije (lazy).
  klik($('#tab-gallery'));
  await čekaj(100);
  ok(window.VINCA_EXT_GALLERY, 'VINCA_EXT_GALLERY nije izložen');
  ok($('#gal-external'), 'sekcija #gal-external nije u galeriji');
  const extCards = $$('#gal-external .gal-card.gal-ext');
  ok(extCards.length >= 1, `spoljašnja galerija ima ${extCards.length} kartica`);
  ok(extCards.every(c => c.querySelector('.gal-ext-ph')),
    'embedi su učitani odmah umesto lazy placeholder-a');
  ok(!$('#gal-external iframe'), 'iframe ugrađen pre IntersectionObserver aktivacije');
  ok(window.__ioObserved.length >= 1, 'IntersectionObserver nije pratio spoljašnje kartice');
  const prvaExt = extCards[0];
  window.VINCA_EXT_GALLERY._activateCard(prvaExt);
  ok(prvaExt.getAttribute('data-ext-loaded') === '1', 'ručna aktivacija ne postavlja data-ext-loaded');
  ok(prvaExt.querySelector('iframe, blockquote.instagram-media, a.gal-ext-fallback'),
    'aktivacija nije ubacila zvanični embed markup');

  setLocale('sr-cyr');

  const s = SITES.find(x => x.local && x.wiki && nalazi(x).some(slobodna));
  klik($(`#tablewrap tr[data-id="${s.id}"]`));

  // Leafletovo sučelje je tuđi tekst pun imena marki; u jsdom-u je Leaflet
  // zamenjen stubom, pa se pravilo proverava na ručnom čvoru.
  const POTPIS = '\u00a9 OpenStreetMap contributors, \u00a9 CARTO';
  const pod = window.document.createElement('div');
  pod.className = 'leaflet-control-attribution';
  pod.textContent = POTPIS;
  window.document.body.appendChild(pod);

  await čekaj(0);

  const d = $('#detail');
  for (const [sel, čeka] of [
    ['h2', s.name], ['.d-local', s.local], ['.d-src li', s.src[0]],
    ['.d-links a[href*="openstreetmap"]', 'OpenStreetMap'],
    ['.d-links a[href*="google"]', 'Google Maps']
  ]) {
    const el = d.querySelector(sel);
    ok(el && el.textContent.includes(čeka),
      `u panelu (${s.id}) "${sel}" ne sadrži "${čeka}" nego "${el && el.textContent}"`);
  }
  ok(d.querySelector('.d-links a:last-child').textContent === 'Википедија',
    'link ka Vikipediji nije preslovljen — to je srpska reč');
  ok(d.textContent.includes('Координате'),
    'naslovi polja u naknadno iscrtanom panelu nisu preslovljeni');
  ok(pod.textContent === POTPIS, `potpis karte je preslovljen: "${pod.textContent}"`);
  pod.remove();

  // Predmet u naknadno iscrtanom panelu: naziv i licenca ostaju latinicom.
  const kartica = $$('#detail-body .find').find(k => k.querySelector('img'));
  if (kartica) {
    const f = nalazi(s).find(x => x.fid === kartica.dataset.fid);
    ok(kartica.querySelector('.ftitle').textContent === f.title,
      `naziv predmeta je preslovljen: "${kartica.querySelector('.ftitle').textContent}"`);
    ok(kartica.querySelector('.flic').textContent.includes(f.license),
      `licenca je preslovljena: "${kartica.querySelector('.flic').textContent}"`);
    klik(kartica);
    ok($('#lightbox-cap').textContent.includes(f.credit),
      `autor u lightboxu je preslovljen: "${$('#lightbox-cap').textContent}"`);
    klik($('#lightbox-close'));
  }

  /* --- 16. Karta (MapLibre preko js/map-gl.js) --- */
  ok(!FILES.some(f => /leaflet/i.test(f)) && !/leaflet/i.test(fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')),
    'index.html još učitava Leaflet');
  ok(FILES.indexOf('map-gl.js') >= 0 && FILES.indexOf('map-gl.js') < FILES.indexOf('app.js'),
    'map-gl.js mora da se učita pre app.js');
  ok(gl.built === 1, `karta je napravljena ${gl.built} puta, očekivano jednom`);
  ok(gl.sources['set-sites'] && gl.sources['set-sites'].cluster === true, 'izvor nalazišta nije klasterovan');
  ok(gl.sources['set-museums'] && !gl.sources['set-museums'].cluster, 'izvor muzeja ne sme biti klasterovan');
  const slojevi = gl.layers.map(l => l.id);
  ok(slojevi.indexOf('museums-points') >= 0 && slojevi.indexOf('museums-points') < slojevi.indexOf('sites-clusters'),
    `muzeji moraju biti ispod nalazišta: ${slojevi.join(', ')}`);
  ok(slojevi.includes('hillshade'), 'nema sloja za senčenje reljefa');
  ok(gl.sources['set-sites'].data.features.length === created.markers.length,
    'izvor na karti i stanje filtera nisu usklađeni');
  ok(created.museums.length === window.VINCA_MUSEUMS.length,
    `muzeja na karti ${created.museums.length}, očekivano ${window.VINCA_MUSEUMS.length}`);
  ok(fs.existsSync(path.join(ROOT, 'styles', 'dark-historic.json')) &&
    fs.existsSync(path.join(ROOT, 'styles', 'light-historic.json')), 'nedostaju stilovi karte u styles/');
  {
    const sel = $('#basemap');
    sel.value = 'light-historic';
    sel.dispatchEvent(new window.Event('change', { bubbles: true }));
    ok(String(gl.styles[gl.styles.length - 1]).endsWith('styles/light-historic.json'),
      `promena podloge ne menja stil: ${gl.styles[gl.styles.length - 1]}`);
    ok(gl.sources['set-sites'] && gl.layers.some(l => l.id === 'sites-points'),
      'posle promene podloge nalazišta nisu vraćena na kartu');
    sel.value = 'topo';
    sel.dispatchEvent(new window.Event('change', { bubbles: true }));
    const topo = gl.styles[gl.styles.length - 1];
    ok(topo && topo.sources && /opentopomap/.test(topo.sources.raster.tiles[0]) &&
      /OpenStreetMap/.test(topo.sources.raster.attribution) && /OpenTopoMap/.test(topo.sources.raster.attribution),
      'OpenTopoMap nema ispravnu atribuciju');
    sel.value = 'dark-historic';
    sel.dispatchEvent(new window.Event('change', { bubbles: true }));
    const hs = $('#hillshade');
    hs.checked = true; hs.dispatchEvent(new window.Event('change', { bubbles: true }));
    ok(gl.layers.find(l => l.id === 'hillshade').layout.visibility === 'visible', 'reljef se ne uključuje');
    hs.checked = false; hs.dispatchEvent(new window.Event('change', { bubbles: true }));
  }
  {
    // Klik na muzej filtrira nalazišta i ističe muzej; ostali se prigušuju.
    const muzSet = window.VINCA_MAP.options.sets.find(x => x.id === 'museums');
    const m = window.VINCA_MUSEUMS.find(x => window.VINCA.sites.some(s => (s.museum || []).includes(x.name)));
    if (m) {
      muzSet.onClick(m.id);
      const f = created.museums.find(x => x.properties.id === m.id);
      ok(f && f.properties.shape === 'museum-active', 'izabrani muzej nije istaknut');
      ok(created.museums.some(x => x.properties.opacity < 1), 'ostali muzeji nisu prigušeni');
      ok(created.markers.length < N, 'klik na muzej ne sužava nalazišta');
      klik($('#detail-close'));
      ok(created.markers.length === N, 'zatvaranje panela muzeja ne vraća sva nalazišta');
    }
  }
  {
    // Natpisi na karti prate jezik stranice.
    setLocale('de');
    const lbl = gl.layers.find(l => l.metadata && l.metadata['historic:label']);
    ok(!lbl || JSON.stringify(lbl.layout['text-field']).includes('name:de'), 'natpisi karte ne prate nemački');
    setLocale('sr-cyr');
  }

  {
    // Spora veza (Save-Data, 2g/3g): vektorska podrazumevana podloga kreće kao OSM raster.
    Object.defineProperty(window.navigator, 'connection', { value: { effectiveType: '3g', saveData: false }, configurable: true });
    const div = window.document.createElement('div');
    window.document.body.appendChild(div);
    const javljeno = [];
    const spora = window.MapGL.create({ container: div, basemap: 'dark-historic', sets: [] });
    spora.on('basemap', e => javljeno.push(e));
    await spora.ensure();
    ok(spora.basemap === 'osm' && spora.lightStart, `na sporoj vezi karta ne kreće kao raster: ${spora.basemap}`);
    ok(javljeno.some(e => e.key === 'osm' && e.slow), 'izbor podloge nije obavešten o rasterskom početku');
    const brza = window.MapGL.create({ container: div, basemap: 'dark-historic', sets: [], lightOnSlow: false });
    await brza.ensure();
    ok(brza.basemap === 'dark-historic', 'lightOnSlow: false ne isključuje rasterski početak');
    delete window.navigator.connection;
    div.remove();
  }

  izveštaj();
})();

function izveštaj() {
  if (failures.length) {
    console.error(`Smoke test: ${failures.length} problema\n  ` + failures.join('\n  '));
    process.exit(1);
  }
  console.log(`Smoke test: prošao — ${N} nalazišta, ${predmetaU(SITES)} predmeta, ${CUL.length} kultura, ` +
    'boja markera po kulturi, pet grupa filtera koje se međusobno sužavaju (kultura ' +
    'prva), hronološki klizači, galerija i lightbox, tabele, ' +
    `panel detalja sa slikama na vrhu, oba pisma (${N} naziva ostalo nepromenjeno u ćirilici) ` +
    'i fioka na uskom ekranu.');
}
