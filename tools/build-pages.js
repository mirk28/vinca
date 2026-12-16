#!/usr/bin/env node
/*
 * Statične ulazne stranice za pretraživače i društvene mreže.
 *
 * Sajt je SPA: jedan index.html, a ruter (js/router.js) bira jezik i prikaz iz
 * putanje. Srpska ćirilica je koren bez prefiksa (/, /map…), ostali jezici
 * /{lang}/{page}. Pretraživači i pregledi linkova (Facebook, X,
 * Viber…) često ne pokreću JS, pa za svaku kombinaciju jezika i stranice
 * ovde nastaje kopija index.html sa sopstvenim <title>, opisom, canonical,
 * hreflang i OG oznakama. Početna dobija i unapred iscrtan sadržaj.
 *
 *   node tools/build-pages.js          → {page}.html u korenu (ćirilica),
 *                                        {lang}/index.html, {lang}/{page}.html,
 *                                        sr-cyr/* preusmerenja na stare adrese,
 *                                        sitemap.xml, SEO blok u index.html i
 *                                        data/vinca-corpus.{csv,geojson,json}
 *   node tools/build-pages.js --check  → samo index.html i sitemap.xml, bez kopija
 *
 * GitHub Pages služi /en/map iz en/map.html, /en/ iz en/index.html i /map iz map.html. Kopije se
 * ne čuvaju u repozitorijumu (.gitignore); pravi ih korak objave u deploy.yml.
 * Tekstovi su u js/site.js.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const ROOT = path.join(__dirname, '..');
const site = require(path.join(ROOT, 'js', 'site.js'));
const onlyRoot = process.argv.includes('--check');

/* Preslovljavanje iz js/translit.js, bez DOM-a. */
function loadTranslit() {
  const sandbox = { window: {}, document: { body: null, addEventListener() {} } };
  sandbox.window.document = sandbox.document;
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', 'translit.js'), 'utf8'), sandbox);
  return sandbox.window.VINCA_PISMO.uĆirilicu;
}
const toCyr = loadTranslit();

/* Nazivi tabova (za kartice na početnoj) iz js/i18n.js i rečnika stranih jezika. */
function loadTabs() {
  const sandbox = {
    window: {}, localStorage: { getItem() { return null; }, setItem() {} },
    location: { pathname: '/' }, CustomEvent: function () {},
    document: {
      body: null, documentElement: {}, addEventListener() {}, dispatchEvent() {},
      querySelector() { return null; }, querySelectorAll() { return []; }, getElementById() { return null; }
    }
  };
  sandbox.window = Object.assign(sandbox.window, sandbox);
  vm.createContext(sandbox);
  for (const f of ['i18n.js', 'i18n-locales.js', 'i18n-ro.js', 'i18n-bg.js', 'i18n-hu.js']) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), sandbox);
  }
  const I = sandbox.window.VINCA_I18N;
  return function (locale, key) {
    I.setLang(locale.startsWith('sr') ? 'sr' : locale, false);
    return I.t(key);
  };
}
let tabText;
try { tabText = loadTabs(); } catch (e) { tabText = (l, k) => k; }

/* ------------------------------------------------------------ Baza --- */
/* Ista baza koju učitava index.html (core.js + data-*.js), uz lokalne slike
   kao predmete, kao u app.js. Iz nje nastaju stalni fajlovi za preuzimanje
   i Dataset u JSON-LD. */
const IZVOZ = require(path.join(ROOT, 'js', 'export.js'));
function loadDb() {
  const files = [...fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8')
    .matchAll(/<script src="js\/([^"]+)"><\/script>/g)].map(m => m[1])
    .filter(f => f === 'core.js' || /^data-/.test(f));
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  for (const f of files) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, 'js', f), 'utf8'), sandbox, { filename: f });
  }
  const db = sandbox.window.VINCA;
  return IZVOZ.withLocalImages(db.sites, db.images, site.ORIGIN)
    .sort((x, y) => x.id.localeCompare(y.id));
}
const SITES = loadDb();
const DATA_JSON = IZVOZ.json(SITES);

/* Datum izmene baze: menja se samo kad se promeni sadržaj izvoza, da
   provera u CI-ju (--check) ne pada svaki dan. Čuva se u data/dataset-meta.json. */
function datasetMeta() {
  const hash = require('crypto').createHash('sha256').update(DATA_JSON.replace(/\r\n/g, '\n')).digest('hex').slice(0, 16);
  const metaPath = path.join(ROOT, 'data', 'dataset-meta.json');
  let meta = null;
  try { meta = JSON.parse(fs.readFileSync(metaPath, 'utf8')); } catch (e) { /* prvi put */ }
  if (!meta || meta.hash !== hash) {
    meta = { hash, dateModified: new Date().toISOString().slice(0, 10) };
    fs.mkdirSync(path.dirname(metaPath), { recursive: true });
    fs.writeFileSync(metaPath, JSON.stringify(meta, null, 2) + '\n');
  }
  return meta;
}
const DS_META = datasetMeta();

/* Godina p.n.e. u ISO 8601 (astronomsko brojanje: 1. p.n.e. = 0000). */
function isoYear(y) {
  const a = y < 0 ? y + 1 : y;
  return (a < 0 ? '-' : '') + String(Math.abs(a)).padStart(4, '0');
}

const DS_STATS = (() => {
  /* Okvir karte bez muzejskih zbirki van terena (Klivlend, Kijev…). */
  const teren = SITES.filter(s => s.sitetype !== 'zbirka');
  const r2 = n => Math.round(n * 100) / 100;
  return {
    sites: SITES.length,
    finds: SITES.reduce((a, s) => a + (s.finds || []).length, 0),
    box: [r2(Math.min(...teren.map(s => s.lat))), r2(Math.min(...teren.map(s => s.lon))),
      r2(Math.max(...teren.map(s => s.lat))), r2(Math.max(...teren.map(s => s.lon)))].join(' '),
    temporal: isoYear(Math.min(...SITES.map(s => s.from))) + '/' + isoYear(Math.max(...SITES.map(s => s.to)))
  };
})();

const AUTHOR = {
  '@type': 'Person',
  '@id': site.ORIGIN + '/#autor',
  name: 'Marko Mihajlović',
  alternateName: 'Marko Mihajlovic'
};

const DATA_FILES = [
  { file: 'vinca-corpus.csv', mime: 'text/csv', text: () => '﻿' + IZVOZ.csv(SITES) },
  { file: 'vinca-corpus.geojson', mime: 'application/geo+json', text: () => IZVOZ.geojson(SITES) },
  { file: 'vinca-corpus.json', mime: 'application/json', text: () => DATA_JSON }
];

/* WebSite + Dataset + autor, na jeziku stranice. */
function graphLd(L) {
  const fill = { sites: DS_STATS.sites, finds: DS_STATS.finds };
  const langs = [...new Set(site.LOCALES.map(l => l.startsWith('sr') ? 'sr' : l))];
  const graph = [
    AUTHOR,
    {
      '@type': 'WebSite',
      '@id': site.ORIGIN + '/#site',
      url: site.ORIGIN + '/',
      name: 'Vinča — koreni evropske civilizacije',
      alternateName: ['Винча — корени европске цивилизације', 'Vinča — roots of European civilization'],
      inLanguage: langs,
      author: { '@id': AUTHOR['@id'] },
      publisher: { '@id': AUTHOR['@id'] }
    },
    {
      '@type': 'Dataset',
      '@id': site.ORIGIN + '/#dataset',
      name: 'VINČA-CORPUS — ' + T(L, 'ds.title'),
      alternateName: 'VINČA-CORPUS',
      description: site.text(L, 'ds.desc', fill, L === 'sr-cyr' ? toCyr : null),
      url: site.pageUrl(L, 'home'),
      inLanguage: site.HREFLANG[L],
      creator: { '@id': AUTHOR['@id'] },
      publisher: { '@id': AUTHOR['@id'] },
      creditText: 'Marko Mihajlović, VINČA-CORPUS (vinca.do.rs), CC BY 4.0',
      license: 'https://creativecommons.org/licenses/by/4.0/',
      isAccessibleForFree: true,
      dateModified: DS_META.dateModified,
      keywords: ['Vinča', 'neolit', 'Neolithic', 'figurine', 'arheologija', 'archaeology', 'Balkan',
        'Starčevo', 'Lepenski Vir', 'Butmir', 'Hamangia', 'Cucuteni', 'Karanovo', 'Gumelnița', 'Vučedol'],
      spatialCoverage: {
        '@type': 'Place',
        name: 'Balkan',
        geo: { '@type': 'GeoShape', box: DS_STATS.box }
      },
      temporalCoverage: DS_STATS.temporal,
      variableMeasured: ['culture', 'phase', 'dating (from–to, years BCE)', 'site type', 'country', 'region',
        'latitude', 'longitude', 'location confidence', 'published figurine count', 'excavations',
        'museum', 'catalogued objects', 'sources'],
      distribution: DATA_FILES.map(d => ({
        '@type': 'DataDownload',
        encodingFormat: d.mime,
        contentUrl: site.ORIGIN + '/data/' + d.file
      }))
    }
  ];
  return '<script type="application/ld+json">' +
    JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c') +
    '</script>';
}

const esc = site.esc;
const T = (L, key) => site.text(L, key, null, toCyr);

/* Slika za deljenje: assets/og/{jezik}-{strana}.jpg iz tools/build-og.js.
   Upit ?v= je deo heša sadržaja, da mreže povuku novu sliku kad se promeni. */
function ogImage(L, page) {
  const rel = 'assets/og/' + L + '-' + page + '.jpg';
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    throw new Error('Nema ' + rel + ': pokreni node tools/build-og.js');
  }
  const v = crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex').slice(0, 8);
  return site.ORIGIN + '/' + rel + '?v=' + v;
}

function seoBlock(L, page, canonical) {
  const titleLat = site.text(L === 'sr-cyr' ? 'sr-lat' : L, 'seo.' + page + '.title');
  const title = L === 'sr-cyr' ? toCyr(titleLat) : titleLat;
  const desc = T(L, 'seo.' + page + '.desc');
  const url = canonical || site.pageUrl(L, page);
  const lines = [
    '<title>' + esc(title) + '</title>',
    '<meta name="description" content="' + esc(desc) + '">',
    '<link rel="canonical" href="' + url + '">'
  ];
  for (const loc of site.LOCALES) {
    lines.push('<link rel="alternate" hreflang="' + site.HREFLANG[loc] + '" href="' + site.pageUrl(loc, page) + '">');
  }
  lines.push('<link rel="alternate" hreflang="x-default" href="' +
    site.pageUrl('sr-cyr', page) + '">');
  lines.push(
    '<meta property="og:type" content="website">',
    '<meta property="og:site_name" content="Vinča">',
    '<meta property="og:title" content="' + esc(title) + '">',
    '<meta property="og:description" content="' + esc(desc) + '">',
    '<meta property="og:url" content="' + url + '">',
    '<meta property="og:locale" content="' + site.OG_LOCALE[L] + '">'
  );
  const alt = new Set(site.LOCALES.map(loc => site.OG_LOCALE[loc]));
  alt.delete(site.OG_LOCALE[L]);
  for (const og of alt) lines.push('<meta property="og:locale:alternate" content="' + og + '">');
  const img = ogImage(L, page);
  lines.push(
    '<meta property="og:image" content="' + img + '">',
    '<meta property="og:image:type" content="image/jpeg">',
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    '<meta property="og:image:alt" content="' + esc(title) + '">',
    '<meta name="twitter:card" content="summary_large_image">',
    '<meta name="twitter:title" content="' + esc(title) + '">',
    '<meta name="twitter:description" content="' + esc(desc) + '">',
    '<meta name="twitter:image" content="' + img + '">',
    '<meta name="twitter:image:alt" content="' + esc(title) + '">'
  );
  lines.push(graphLd(L));
  if (page === 'home') {
    /* Pitanja sa početne kao FAQPage: odgovori koje pretraživači i AI
       asistenti mogu da citiraju, na jeziku te stranice. */
    const faq = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      inLanguage: site.HREFLANG[L],
      mainEntity: site.faqItems(k => T(L, k)).map(qa => ({
        '@type': 'Question',
        name: qa[0],
        acceptedAnswer: { '@type': 'Answer', text: qa[1] }
      }))
    };
    lines.push('<script type="application/ld+json">' +
      JSON.stringify(faq).replace(/</g, '\\u003c') + '</script>');
  }
  return '<!--seo:start-->\n' + lines.join('\n') + '\n<!--seo:end-->';
}

const VIEW_ID = {
  home: 'view-home', map: 'view-map', gallery: 'view-gallery',
  tables: 'view-table', statistics: 'view-stats', methodology: 'view-about'
};

const TAB_PAGE = {
  home: 'home', map: 'map', gallery: 'gallery',
  table: 'tables', stats: 'statistics', about: 'methodology'
};

/* Stara adresa /sr-cyr/… → nova bez prefiksa, uz upit i #. */
function redirectStub(page) {
  const to = site.pagePath('sr-cyr', page);
  return '<!DOCTYPE html>\n<html lang="sr-Cyrl">\n<head>\n<meta charset="utf-8">\n' +
    '<title>Винча</title>\n' +
    '<meta name="robots" content="noindex">\n' +
    '<link rel="canonical" href="' + site.pageUrl('sr-cyr', page) + '">\n' +
    '<meta http-equiv="refresh" content="0; url=' + to + '">\n' +
    '<script>location.replace(' + JSON.stringify(to) + ' + location.search + location.hash);</script>\n' +
    '</head>\n<body><a href="' + to + '">' + to + '</a></body>\n</html>\n';
}

function homeContent(L) {
  return site.homeHtml({
    locale: L,
    stats: null,
    cultures: [],
    t: (k, v) => site.text(L, k, v, toCyr),
    tab: k => {
      const s = tabText(L, k);
      return L === 'sr-cyr' ? toCyr(s) : s;
    }
  });
}

function render(template, L, page, canonical) {
  let html = template.replace(/<!--seo:start-->[\s\S]*?<!--seo:end-->/, seoBlock(L, page, canonical));
  html = html.replace(/<html lang="[^"]*"/, '<html lang="' + site.HREFLANG[L] + '"');
  /* Linkovi u zaglavlju vode na isti jezik i bez JS-a. */
  html = html.replace(/(<a id="tab-([a-z]+)" role="tab" href=")[^"]*"/g,
    (m, pre, id) => pre + site.pagePath(L, TAB_PAGE[id] || 'home') + '"');
  html = html.replace(/(<a id="brand-home" class="brand" href=")[^"]*"/, '$1' + site.pagePath(L, 'home') + '"');
  /* Aktivan prikaz od prvog iscrtavanja, da strana ne blesne praznim. */
  html = html.replace(/(<section id="view-[a-z]+" class="view) active"/g, '$1"');
  html = html.replace('<section id="' + VIEW_ID[page] + '" class="view"', '<section id="' + VIEW_ID[page] + '" class="view active"');
  const bodyClass = { home: 'page-home no-filters', methodology: 'page-methodology no-filters' }[page];
  html = html.replace(/<body[^>]*>/, bodyClass ? '<body class="' + bodyClass + '">' : '<body>');
  html = html.replace(/<div id="homewrap">[\s\S]*?<\/div><!--\/homewrap-->/,
    '<div id="homewrap">' + (page === 'home' ? homeContent(L) : '') + '</div><!--/homewrap-->');
  return html;
}

const indexPath = path.join(ROOT, 'index.html');
const template = fs.readFileSync(indexPath, 'utf8');
if (!/<!--seo:start-->/.test(template) || !/<!--\/homewrap-->/.test(template)) {
  console.error('index.html: nedostaje <!--seo:start--> ili <!--/homewrap--> oznaka');
  process.exit(1);
}

/* Koren: srpska ćirilica, početna, canonical na / (x-default). */
const rootHtml = render(template, 'sr-cyr', 'home');
if (rootHtml !== template) fs.writeFileSync(indexPath, rootHtml);

let n = 0;
if (!onlyRoot) {
  for (const L of site.LOCALES) {
    fs.mkdirSync(path.join(ROOT, L), { recursive: true });
    for (const page of site.PAGES) {
      const file = page === 'home' ? path.join(L, 'index.html') : path.join(L, page + '.html');
      if (L === 'sr-cyr') {
        /* Ćirilica živi u korenu; sr-cyr/ samo preusmerava stare linkove. */
        fs.writeFileSync(path.join(ROOT, file), redirectStub(page));
        if (page === 'home') continue; // koren je index.html, već napisan
        fs.writeFileSync(path.join(ROOT, page + '.html'), render(template, L, page));
      } else {
        fs.writeFileSync(path.join(ROOT, file), render(template, L, page));
      }
      n++;
    }
  }
}

/* Stalni fajlovi baze za preuzimanje (Dataset.distribution). Ne čuvaju se
   u repozitorijumu; pravi ih korak objave, kao i stranice. */
if (!onlyRoot) {
  for (const d of DATA_FILES) fs.writeFileSync(path.join(ROOT, 'data', d.file), d.text());
}

/* sitemap.xml sa hreflang alternativama za svaku stranicu. */
const today = new Date().toISOString().slice(0, 10);
const urls = [];
for (const page of site.PAGES) {
  for (const L of site.LOCALES) {
    const alts = site.LOCALES.map(loc =>
      '    <xhtml:link rel="alternate" hreflang="' + site.HREFLANG[loc] + '" href="' + site.pageUrl(loc, page) + '"/>');
    alts.push('    <xhtml:link rel="alternate" hreflang="x-default" href="' +
      site.pageUrl('sr-cyr', page) + '"/>');
    urls.push('  <url>\n    <loc>' + site.pageUrl(L, page) + '</loc>\n    <lastmod>' + today + '</lastmod>\n' +
      '    <changefreq>' + (page === 'home' || page === 'map' ? 'weekly' : 'monthly') + '</changefreq>\n' +
      '    <priority>' + (page === 'home' ? '1.0' : page === 'map' ? '0.9' : '0.7') + '</priority>\n' +
      alts.join('\n') + '\n  </url>');
  }
}
const sitemap = '<?xml version="1.0" encoding="UTF-8"?>\n' +
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
  urls.join('\n') + '\n</urlset>\n';
const smPath = path.join(ROOT, 'sitemap.xml');
const oldSm = fs.existsSync(smPath) ? fs.readFileSync(smPath, 'utf8') : '';
/* lastmod se ne menja dok se spisak adresa ne promeni, da provera u CI-ju ne pada svaki dan. */
if (oldSm.replace(/<lastmod>[^<]*<\/lastmod>/g, '') !== sitemap.replace(/<lastmod>[^<]*<\/lastmod>/g, '')) {
  fs.writeFileSync(smPath, sitemap);
}

console.log('build-pages: ' + n + ' stranica, sitemap ' + urls.length + ' adresa' + (onlyRoot ? ' (samo index.html)' : ''));
