'use strict';
/**
 * Širi Commons harvest: više kategorija/pretraga, sporiji ritam, zbirka fallback.
 * Piše tools/_out/commons-gallery-proposals.json
 * i tools/_out/commons-gallery-append.js (blokovi spremni za data-commons-gallery.js).
 *
 *   node tools/harvest-commons-gallery.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const https = require('https');

const ROOT = path.join(__dirname, '..');
const OUT_JSON = path.join(__dirname, '_out', 'commons-gallery-proposals.json');
const OUT_JS = path.join(__dirname, '_out', 'commons-gallery-append.js');

const QUERIES = [
  { kind: 'category', title: 'Category:Vinča culture', culture: 'vin' },
  { kind: 'category', title: 'Category:Ceramics of Vinča culture', culture: 'vin' },
  { kind: 'category', title: 'Category:Lepenski Vir', culture: 'lep' },
  { kind: 'category', title: 'Category:Cucuteni-Trypillian culture', culture: 'cuc' },
  { kind: 'category', title: 'Category:Cucuteni culture', culture: 'cuc' },
  { kind: 'category', title: 'Category:Hamangia culture', culture: 'ham' },
  { kind: 'category', title: 'Category:Butmir culture', culture: 'but' },
  { kind: 'category', title: 'Category:Vučedol culture', culture: 'vuc' },
  { kind: 'category', title: 'Category:Gumelnița culture', culture: 'kar' },
  { kind: 'category', title: 'Category:Starčevo culture', culture: 'sta' },
  { kind: 'search', q: 'Vinča OR Vinca figurine OR idol -map -svg', culture: 'vin' },
  { kind: 'search', q: 'Vidovdanka OR "Lady of Vinca" OR Predionica OR Hyjnesha', culture: 'vin' },
  { kind: 'search', q: 'Pločnik OR Plocnik OR Divostin OR Selevac figurine', culture: 'vin' },
  { kind: 'search', q: 'Lepenski Vir sculpture OR Praroditeljka OR Foremother', culture: 'lep' },
  { kind: 'search', q: 'Cucuteni figurine OR Trypillia figurine OR Precucuteni', culture: 'cuc' },
  { kind: 'search', q: 'Hamangia Thinker OR Gânditorul OR Cernavodă figurine', culture: 'ham' },
  { kind: 'search', q: 'Starčevo OR Starcevo figurine OR Körös figurine', culture: 'sta' },
  { kind: 'search', q: 'Gumelnița OR Gumelnita OR Karanovo figurine', culture: 'kar' },
  { kind: 'search', q: 'Butmir figurine OR Vučedol OR Vucedol dove', culture: 'vuc' },
  { kind: 'search', q: 'Turdaş OR Turdas OR Tărtăria OR Tartaria tablet OR figurine Vinča', culture: 'vin' }
];

const CULTURE_FALLBACK = {
  vin: 'zbr-014',
  lep: 'lep-001',
  cuc: 'cuc-001',
  ham: 'ham-001',
  but: 'but-001',
  vuc: 'vuc-001',
  sta: 'sta-001',
  kar: 'kar-001'
};

const FIG_RE = /figur|vinca.?idol|vin[cč].*idol|skulptur|sculpture|antropomorf|zoomorf|praroditel|foremother|thinker|mislilac|hyjnesh|pintader|prosopomorf|poklopac|dove|golub|clay.?figure|statuet|keramičk|ceramic figur|boginj|vidovdank|vincafigure|gânditor|ganditor|sitting.?woman|cernavod|trypill|cucuteni|lepenski|hamangia|vu[cč]edol|butmir|star[cč]evo|gumelni/i;
const SKIP_RE = /map|locator|excavation|panoramio|curator|information.?sign|profile|landslide|museum.?space|muzejski prostor|naselje|settlement.?site|peoples\.jpg|culture\.png|culture\.svg|svg$|reconstruction|replica of the altar|naptár|csillagtérkép|loom|kućica|protected archeological|exhibition mainhall|european-middle|neolithic vinca culture (en|sr)|early european farmer|brick sidewalk|photography by david|billy.?idol|ganesh|hindu|idol.?lane|vietnam.?idol|music.?idol|tarentum|oniro/i;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'VINCA-CORPUS/1.0 (gallery harvest; local tool)' } }, (res) => {
      let d = '';
      res.on('data', (c) => { d += c; });
      res.on('end', () => {
        if (/^You are/i.test(d) || res.statusCode === 429) {
          reject(new Error('rate-limited'));
          return;
        }
        try { resolve(JSON.parse(d)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}

async function api(params, attempt) {
  const q = new URLSearchParams(Object.assign({ format: 'json', origin: '*' }, params));
  try {
    return await get('https://commons.wikimedia.org/w/api.php?' + q.toString());
  } catch (e) {
    if (attempt < 5 && /rate-limited|Unexpected token/.test(String(e.message))) {
      await sleep(2500 * (attempt + 1));
      return api(params, attempt + 1);
    }
    throw e;
  }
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
  if (/CC BY\b/i.test(s)) return 'CC BY';
  return null;
}

function loadExisting() {
  const set = new Set();
  const jsDir = path.join(ROOT, 'js');
  for (const f of fs.readdirSync(jsDir).filter((x) => x.startsWith('data') && x.endsWith('.js'))) {
    const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
    for (const m of txt.matchAll(/commons:\s*['"]([^'"]+)['"]/g)) {
      set.add(m[1].replace(/ /g, '_').toLowerCase());
    }
    for (const m of txt.matchAll(/wiki\/File:([^"'\\\s]+)/g)) {
      try {
        set.add(decodeURIComponent(m[1]).replace(/ /g, '_').toLowerCase());
      } catch (_) {
        set.add(m[1].replace(/ /g, '_').toLowerCase());
      }
    }
  }
  return set;
}

function loadSites() {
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
      sites.push({
        id,
        name: name.replace(/\\'/g, "'"),
        local: local.replace(/\\'/g, "'"),
        culture
      });
    }
  }
  return sites;
}

function scoreSite(fileTitle, site) {
  const t = fileTitle.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const parts = [site.name, site.local].join(' ').toLowerCase()
    .normalize('NFD').replace(/\p{M}/gu, '');
  const nameBits = parts.split(/[^a-z0-9]+/i).filter((w) => w.length > 3);
  let score = 0;
  for (const w of nameBits) {
    if (t.includes(w)) score += 2;
  }
  const pairs = [
    [/divlje\s*polje|ratina|kraljevo/i, /divlje|ratina|kraljevo/i],
    [/gomolava|hrtkov/i, /gomolava|hrtkov/i],
    [/lepenski/i, /lepenski/i],
    [/predionica|prishtina|priština|kosovo|hyjnesh/i, /predionica|prishtin|prištin|kosovo/i],
    [/vinča|vinca|belo\s*brdo|vidovdank|lady of vinca/i, /vin[cč]a|belo|vidov/i],
    [/cernavod|hamangia|thinker|ganditor|gânditor/i, /cernavod|hamangia/i],
    [/cucuteni|trypill|precucuteni/i, /cucuteni|trypill/i],
    [/vu[cč]edol|vucedol|dove|golub/i, /vu[cč]edol|vucedol/i],
    [/butmir/i, /butmir/i],
    [/star[cč]evo|starcevo|koros|körös/i, /star[cč]evo|starcevo/i],
    [/gumelni|karanovo/i, /gumelni|karanovo/i],
    [/plo[cč]nik|plocnik/i, /plo[cč]nik|plocnik/i],
    [/novog?\s*sad|petrovaradin/i, /novi sad|petrovaradin/i],
    [/turda[sş]|tordos|tărtăria|tartaria/i, /turda|tartaria|tărtăria/i]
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
    const j = await api(params, 0);
    for (const m of (j.query && j.query.categorymembers) || []) files.push(m.title);
    cont = j.continue && j.continue.cmcontinue;
    await sleep(700);
  } while (cont);
  return files;
}

async function searchFiles(q) {
  const j = await api({
    action: 'query', list: 'search', srsearch: q + ' filetype:bitmap', srnamespace: '6', srlimit: '50'
  }, 0);
  await sleep(700);
  return ((j.query && j.query.search) || []).map((h) => h.title);
}

async function imageMeta(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 20) {
    const chunk = titles.slice(i, i + 20);
    let j;
    try {
      j = await api({
        action: 'query', titles: chunk.join('|'), prop: 'imageinfo', iiprop: 'extmetadata'
      }, 0);
    } catch (e) {
      console.warn('meta fail', e.message);
      await sleep(3000);
      continue;
    }
    for (const p of Object.values((j.query && j.query.pages) || {})) {
      if (p.missing || !p.imageinfo) continue;
      const m = p.imageinfo[0].extmetadata || {};
      out[p.title] = {
        license: mapLicense(m.LicenseShortName && m.LicenseShortName.value),
        artist: (m.Artist && m.Artist.value || '').replace(/<[^>]+>/g, '').trim(),
        objectName: (m.ObjectName && m.ObjectName.value || '').replace(/<[^>]+>/g, '').trim()
      };
    }
    await sleep(900);
  }
  return out;
}

function esc(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function wikiFileUrl(file) {
  return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replace(/ /g, '_')).replace(/%2F/gi, '/');
}

function typeGuess(file, title) {
  const t = (file + ' ' + title).toLowerCase();
  if (/prosopomorf|poklopac|pintader/.test(t)) return 'prosopomorfna';
  if (/zoomorf|dove|golub|bull|bik|fish|riba/.test(t)) return 'zoomorfna';
  if (/hibrid|lepenski|foremother|praroditel/.test(t)) return 'hibridna';
  return 'antropomorfna';
}

(async () => {
  const existing = loadExisting();
  const sites = loadSites();
  const byFile = new Map();

  for (const qq of QUERIES) {
    console.log('…', qq.title || qq.q);
    let titles = [];
    try {
      titles = qq.kind === 'category' ? await categoryFiles(qq.title) : await searchFiles(qq.q);
    } catch (e) {
      console.warn('query failed', qq.title || qq.q, e.message);
      await sleep(4000);
      continue;
    }
    titles = titles.filter((t) => FIG_RE.test(t) && !SKIP_RE.test(t));
    const meta = await imageMeta(titles);
    for (const title of titles) {
      const file = title.replace(/^File:/, '');
      const key = file.replace(/ /g, '_').toLowerCase();
      if (existing.has(key)) continue;
      if (byFile.has(key)) continue;
      const info = meta[title] || {};
      if (!info.license) continue;
      const culSites = sites.filter((s) => s.culture === qq.culture);
      let best = null;
      let bestScore = 0;
      for (const s of culSites) {
        const sc = scoreSite(file, s);
        if (sc > bestScore) {
          bestScore = sc;
          best = s;
        }
      }
      const siteId = (best && bestScore >= 2)
        ? best.id
        : (CULTURE_FALLBACK[qq.culture] || null);
      if (!siteId) continue;
      byFile.set(key, {
        commons: file,
        culture: qq.culture,
        license: info.license,
        credit: info.artist || 'Wikimedia Commons',
        title: info.objectName || file.replace(/\.[^.]+$/, '').replace(/_/g, ' '),
        suggestedSiteId: siteId,
        score: bestScore,
        query: qq.title || qq.q
      });
    }
    await sleep(1000);
  }

  const proposals = [...byFile.values()].sort((a, b) => (b.score - a.score) || a.commons.localeCompare(b.commons));
  fs.mkdirSync(path.dirname(OUT_JSON), { recursive: true });
  fs.writeFileSync(OUT_JSON, JSON.stringify({
    generated: new Date().toISOString(),
    count: proposals.length,
    proposals
  }, null, 2));

  // Group by site for JS append
  const bySite = {};
  proposals.forEach((p, i) => {
    const id = p.suggestedSiteId;
    if (!bySite[id]) bySite[id] = [];
    bySite[id].push({ ...p, n: i + 1 });
  });

  const blocks = Object.keys(bySite).sort().map((siteId) => {
    const finds = bySite[siteId].map((p, i) => {
      const fid = siteId + '-cm-h' + String(i + 1).padStart(2, '0');
      return `        {
          fid: '${fid}',
          title: '${esc(p.title)}',
          type: '${typeGuess(p.commons, p.title)}',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: '${esc(p.commons)}',
          credit: '${esc(p.credit)}',
          license: '${esc(p.license)}',
          srcUrl: '${esc(wikiFileUrl(p.commons))}'
        }`;
    }).join(',\n');
    return `    {
      siteId: '${siteId}',
      finds: [
${finds}
      ]
    }`;
  });

  fs.writeFileSync(OUT_JS, '/* auto harvest — paste into ADD in data-commons-gallery.js */\n[\n' + blocks.join(',\n') + '\n]\n');
  console.log('Wrote', proposals.length, 'proposals →', path.relative(ROOT, OUT_JSON));
  console.log('Append JS →', path.relative(ROOT, OUT_JS));
  console.log('Sites touched:', Object.keys(bySite).length);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
