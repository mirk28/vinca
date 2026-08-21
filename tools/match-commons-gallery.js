#!/usr/bin/env node
/**
 * Predlaže Commons fajlove iz ključnih kategorija / pretraga za povezivanje
 * sa nalazištima. Ne menja bazu — piše tools/_out/commons-gallery-proposals.json.
 *
 *   node tools/match-commons-gallery.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, '_out', 'commons-gallery-proposals.json');

const QUERIES = [
  { kind: 'category', title: 'Category:Vinča culture', culture: 'vin' },
  { kind: 'category', title: 'Category:Lepenski Vir', culture: 'lep' },
  { kind: 'category', title: 'Category:Cucuteni-Trypillian culture', culture: 'cuc' },
  { kind: 'category', title: 'Category:Hamangia culture', culture: 'ham' },
  { kind: 'category', title: 'Category:Butmir culture', culture: 'but' },
  { kind: 'category', title: 'Category:Vučedol culture', culture: 'vuc' },
  { kind: 'search', q: 'Starčevo figurine OR Starcevo figurine', culture: 'sta' },
  { kind: 'search', q: 'Gumelnița figurine OR Gumelnita figurine', culture: 'kar' }
];

const FIG_RE = /figur|idol|skulptur|sculpture|antropomorf|zoomorf|praroditel|foremother|thinker|mislilac|goddess|hyjnesh|pintader|prosopomorf|poklopac|dove|golub/i;
const SKIP_RE = /map|locator|excavation|panoramio|curator|information.?sign|profile|landslide|museum.?space|muzejski prostor|naselje|settlement.?site|peoples\.jpg|culture\.png|svg$/i;

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'VINCA-CORPUS/1.0 (gallery match; local research tool)' } }, (res) => {
      let d = '';
      res.on('data', (c) => { d += c; });
      res.on('end', () => {
        try { resolve(JSON.parse(d)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

function api(params) {
  const q = new URLSearchParams(Object.assign({ format: 'json', origin: '*' }, params));
  return get('https://commons.wikimedia.org/w/api.php?' + q.toString());
}

function loadExisting() {
  const set = new Set();
  const jsDir = path.join(ROOT, 'js');
  for (const f of fs.readdirSync(jsDir).filter((x) => x.startsWith('data') && x.endsWith('.js'))) {
    const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
    for (const m of txt.matchAll(/commons:\s*['"]([^'"]+)['"]/g)) set.add(m[1].replace(/ /g, '_'));
    for (const m of txt.matchAll(/File:([^"'\\\s]+)/g)) set.add(decodeURIComponent(m[1]).replace(/ /g, '_'));
    for (const m of txt.matchAll(/wiki\/File:([^"'\\\s]+)/g)) {
      try { set.add(decodeURIComponent(m[1]).replace(/ /g, '_')); } catch (_) { set.add(m[1]); }
    }
  }
  return set;
}

function loadSites() {
  // Minimal: eval data files is heavy; parse id/name/local/culture with regex.
  const sites = [];
  const jsDir = path.join(ROOT, 'js');
  for (const f of fs.readdirSync(jsDir).filter((x) => x.startsWith('data-') && x.endsWith('.js') && x !== 'data-images.js')) {
    const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
    const blocks = txt.split(/\n\{/);
    for (const b of blocks) {
      const id = (b.match(/id:\s*'([^']+)'/) || [])[1];
      if (!id) continue;
      const name = (b.match(/name:\s*'((?:\\'|[^'])*)'/) || [])[1] || '';
      const local = (b.match(/local:\s*'((?:\\'|[^'])*)'/) || [])[1] || '';
      const culture = (b.match(/culture:\s*'([^']+)'/) || [])[1] || '';
      sites.push({ id, name: name.replace(/\\'/g, "'"), local: local.replace(/\\'/g, "'"), culture });
    }
  }
  return sites;
}

function mapLicense(short) {
  if (!short) return null;
  const s = short.trim();
  if (/^CC0$/i.test(s) || /Public domain/i.test(s)) return 'CC0';
  if (/CC BY-SA 4\.0/i.test(s)) return 'CC BY-SA 4.0';
  if (/CC BY-SA 3\.0/i.test(s)) return 'CC BY-SA 3.0';
  if (/CC BY-SA/i.test(s)) return 'CC BY-SA';
  if (/CC BY 4\.0/i.test(s)) return 'CC BY 4.0';
  if (/CC BY 3\.0/i.test(s)) return 'CC BY 3.0';
  if (/CC BY\b/i.test(s)) return 'CC BY 4.0';
  return null;
}

function scoreSite(fileTitle, site) {
  const t = fileTitle.toLowerCase();
  const parts = [site.name, site.local].join(' ').toLowerCase()
    .normalize('NFD').replace(/\p{M}/gu, '');
  const nameBits = parts.split(/[^a-z0-9čćžšđ]+/i).filter((w) => w.length > 3);
  let score = 0;
  for (const w of nameBits) {
    if (t.includes(w.toLowerCase().normalize('NFD').replace(/\p{M}/gu, ''))) score += 2;
  }
  // Common toponyms
  const pairs = [
    [/divlje\s*polje|ratina|kraljevo/i, /divlje|ratina|kraljevo/i],
    [/gomolava|hrtkov/i, /gomolava|hrtkov/i],
    [/lepenski/i, /lepenski/i],
    [/predionica|priština|prishtina|kosovo/i, /predionica|priština|prishtin|kosovo/i],
    [/vinča|vinca|belo\s*brdo/i, /vin[cč]a|belo/i],
    [/cernavod|hamangia|mislilac|thinker/i, /cernavod|hamangia/i],
    [/cucuteni|trypill/i, /cucuteni|trypill/i],
    [/vu[cč]edol|vucedol|dove|golub/i, /vu[cč]edol|vucedol/i],
    [/butmir/i, /butmir/i],
    [/star[cč]evo|starcevo/i, /star[cč]evo|starcevo/i]
  ];
  for (const [fileRe, siteRe] of pairs) {
    if (fileRe.test(fileTitle) && siteRe.test(parts)) score += 5;
  }
  return score;
}

async function categoryFiles(cmtitle) {
  const files = [];
  let cont = null;
  do {
    const params = {
      action: 'query', list: 'categorymembers', cmtitle, cmtype: 'file', cmlimit: '100'
    };
    if (cont) params.cmcontinue = cont;
    const j = await api(params);
    for (const m of (j.query && j.query.categorymembers) || []) files.push(m.title);
    cont = j.continue && j.continue.cmcontinue;
  } while (cont);
  return files;
}

async function searchFiles(q) {
  const j = await api({
    action: 'query', list: 'search', srsearch: q + ' filetype:bitmap', srnamespace: '6', srlimit: '30'
  });
  return ((j.query && j.query.search) || []).map((h) => h.title);
}

async function imageMeta(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 40) {
    const chunk = titles.slice(i, i + 40);
    const j = await api({
      action: 'query', titles: chunk.join('|'), prop: 'imageinfo', iiprop: 'extmetadata'
    });
    for (const p of Object.values((j.query && j.query.pages) || {})) {
      if (p.missing || !p.imageinfo) continue;
      const m = p.imageinfo[0].extmetadata || {};
      out[p.title] = {
        license: mapLicense(m.LicenseShortName && m.LicenseShortName.value),
        licenseRaw: m.LicenseShortName && m.LicenseShortName.value,
        artist: (m.Artist && m.Artist.value || '').replace(/<[^>]+>/g, '').trim(),
        objectName: (m.ObjectName && m.ObjectName.value || '').replace(/<[^>]+>/g, '').trim()
      };
    }
    await new Promise((r) => setTimeout(r, 400));
  }
  return out;
}

(async () => {
  const existing = loadExisting();
  const sites = loadSites();
  const proposals = [];

  for (const qq of QUERIES) {
    let titles = [];
    try {
      titles = qq.kind === 'category' ? await categoryFiles(qq.title) : await searchFiles(qq.q);
    } catch (e) {
      console.warn('query failed', qq, e.message);
      continue;
    }
    titles = titles.filter((t) => FIG_RE.test(t) && !SKIP_RE.test(t));
    const meta = await imageMeta(titles);
    for (const title of titles) {
      const file = title.replace(/^File:/, '');
      const key = file.replace(/ /g, '_');
      if ([...existing].some((e) => e === key || decodeURIComponent(e) === key)) continue;
      const info = meta[title] || {};
      if (!info.license) continue;
      const culSites = sites.filter((s) => s.culture === qq.culture);
      let best = null; let bestScore = 0;
      for (const s of culSites) {
        const sc = scoreSite(file, s);
        if (sc > bestScore) { bestScore = sc; best = s; }
      }
      if (bestScore < 2 && culSites[0]) {
        // weak: still list under culture without site
        best = null;
      } else if (bestScore < 2) best = null;
      proposals.push({
        commons: file,
        culture: qq.culture,
        license: info.license,
        credit: info.artist || 'Wikimedia Commons',
        title: info.objectName || file.replace(/\.[^.]+$/, ''),
        suggestedSiteId: best && bestScore >= 2 ? best.id : null,
        score: bestScore,
        query: qq.title || qq.q
      });
    }
    await new Promise((r) => setTimeout(r, 500));
  }

  proposals.sort((a, b) => (b.score - a.score) || a.commons.localeCompare(b.commons));
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({ generated: new Date().toISOString(), count: proposals.length, proposals }, null, 2));
  console.log('Wrote', proposals.length, 'proposals →', path.relative(ROOT, OUT));
  console.log('With site suggestion:', proposals.filter((p) => p.suggestedSiteId).length);
})().catch((e) => { console.error(e); process.exit(1); });
