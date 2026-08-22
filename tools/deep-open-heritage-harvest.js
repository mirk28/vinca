'use strict';
/**
 * Duboki zakonski harvest: Commons (kategorije + podkategorije) + Europeana (reusability=open).
 * Ne skida fajlove lokalno — samo predloge za remote thumbs.
 *
 *   node tools/deep-open-heritage-harvest.js
 *
 * Izlaz:
 *   tools/_out/deep-heritage-proposals.json
 */
const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, '_out', 'deep-heritage-proposals.json');
const EUROPEANA_KEY = process.env.EUROPEANA_API_KEY || 'apidemo';

const CATEGORY_ROOTS = [
  { title: 'Category:Vinča culture', culture: 'vin' },
  { title: 'Category:Ceramics of Vinča culture', culture: 'vin' },
  { title: 'Category:Archaeological artifacts of Vinča culture', culture: 'vin' },
  { title: 'Category:Lepenski Vir', culture: 'lep' },
  { title: 'Category:Cucuteni-Trypillian culture', culture: 'cuc' },
  { title: 'Category:Cucuteni culture', culture: 'cuc' },
  { title: 'Category:Trypillian culture', culture: 'cuc' },
  { title: 'Category:Hamangia culture', culture: 'ham' },
  { title: 'Category:Butmir culture', culture: 'but' },
  { title: 'Category:Vučedol culture', culture: 'vuc' },
  { title: 'Category:Gumelnița culture', culture: 'kar' },
  { title: 'Category:Kodžadermen-Gumelnița-Karanovo culture', culture: 'kar' },
  { title: 'Category:Starčevo culture', culture: 'sta' },
  { title: 'Category:Starčevo–Körös–Criș culture', culture: 'sta' }
];

const SEARCHES = [
  { q: 'Vinča culture OR "Vinca culture" (figurine OR idol OR ceramic OR pottery OR anthropomorphic)', culture: 'vin' },
  { q: 'Vidovdanka OR "Lady of Vinca" OR Predionica OR Hyjnesha OR "Goddess on the Throne"', culture: 'vin' },
  { q: 'Pločnik OR Plocnik OR Divostin OR Selevac OR Gomolava (Vinča OR Vinca OR figurine)', culture: 'vin' },
  { q: 'Turdaş OR Turdas OR Tărtăria OR Tartaria (Vinča OR Vinca OR tablet OR figurine)', culture: 'vin' },
  { q: 'Lepenski Vir (sculpture OR Praroditeljka OR Foremother OR boulder OR skulptura)', culture: 'lep' },
  { q: 'Cucuteni OR Trypillia OR Tripolye OR Precucuteni (figurine OR idol OR ceramic)', culture: 'cuc' },
  { q: 'Hamangia (Thinker OR Gânditorul OR Cernavodă OR figurine OR Sitting Woman)', culture: 'ham' },
  { q: 'Starčevo OR Starcevo OR Körös OR Koros OR Criş (figurine OR idol OR ceramic)', culture: 'sta' },
  { q: 'Gumelnița OR Gumelnita OR Karanovo OR Kodžadermen (figurine OR idol)', culture: 'kar' },
  { q: 'Butmir (figurine OR idol OR ceramic OR pottery)', culture: 'but' },
  { q: 'Vučedol OR Vucedol (dove OR golubica OR figurine OR ceramic)', culture: 'vuc' }
];

const EUROPEANA_QUERIES = [
  { q: 'Vinča OR "Vinca culture" OR "vinčanska"', culture: 'vin' },
  { q: 'Lepenski Vir', culture: 'lep' },
  { q: 'Cucuteni OR Trypillia OR Tripolye', culture: 'cuc' },
  { q: 'Hamangia OR Gânditorul OR Cernavodă', culture: 'ham' },
  { q: 'Starčevo OR Starcevo OR Körös', culture: 'sta' },
  { q: 'Gumelnița OR Gumelnita OR Karanovo', culture: 'kar' },
  { q: 'Butmir', culture: 'but' },
  { q: 'Vučedol OR Vucedol', culture: 'vuc' }
];

const FALLBACK = {
  vin: 'zbr-014', lep: 'lep-001', cuc: 'cuc-001', ham: 'ham-001',
  but: 'but-001', vuc: 'vuc-001', sta: 'sta-001', kar: 'kar-001'
};

const CULTURE_HINT = {
  vin: /vin[cčç]a|vinca|vidovdank|hyjnesh|predionica|gomolava|divlje|kraljevo|plo[cč]nik|promachon|topolnica|turda[sş]|tartaria|tărtăria|belo.?brdo|kosovo|prištin|prishtin|divostin|selevac|rudna.?glava|potporanj|istarčevo.?vin/i,
  lep: /lepenski|praroditel|foremother|vlasac|padina|hajdučka|schela.?cladovei/i,
  cuc: /cucuteni|trypill|tripol|precucuteni|târpești|tarpesti|habasesti|hăbășești/i,
  ham: /hamangia|cernavod|gânditor|ganditor|thinker.?of.?hamangia|sitting.?woman/i,
  but: /butmir/i,
  vuc: /vu[cč]edol|vucedol|golubic/i,
  sta: /star[cč]evo|starcevo|körös|koros|cri[sşș]/i,
  kar: /gumelni|karanovo|kodžadermen|kodjadermen|boian/i
};

const SKIP = /(?:^|[^a-z])(?:map|locator|excavation|panoram|curator|information.?sign|profile.?photo|landslide|museum.?space|muzejski prostor|naselje|settlement.?site|peoples\.jpg|culture\.(?:png|svg)|reconstruction|replica of the altar|naptár|csillagtérkép|loom|kućica|protected archeological|exhibition mainhall|european-middle|neolithic vinca culture (?:en|sr)|early european farmer|brick sidewalk|billy.?idol|ganesh|hindu|idol.?lane|vietnam.?idol|music.?idol|tarentum|oniro|hippodrome|logo|svg$|qr.?code|signboard|information table|exponents \d|locator map|culture locator|whg\)|linear pottery.*vinca culture and mesolithic)/i;

const JUNK_IDOL = /billy|ganesh|durga|hindu|phoenician|luristan|itkul|khinisli|kilia type|akhisar|manisa|aotearoa|hemba|valdivia|ancestor figure|spirit house|colombia|ya suy|madhubani|jhullelal|chaitanya|shiva|assam|kolkata|bes figures|manttorino|metal idol-standard|treelike idol|master of animals|astarte/i;

function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

function requestJson(url, attempt) {
  attempt = attempt || 0;
  return new Promise((resolve, reject) => {
    const lib = url.startsWith('https') ? https : http;
    lib.get(url, {
      headers: { 'User-Agent': 'VINCA-CORPUS/1.0 (deep open-heritage harvest; research tool)' },
      timeout: 60000
    }, (res) => {
      let d = '';
      res.on('data', (c) => { d += c; });
      res.on('end', () => {
        if (res.statusCode === 429 || /^You are/i.test(d)) {
          reject(new Error('rate-limited'));
          return;
        }
        if (res.statusCode >= 400) {
          reject(new Error('HTTP ' + res.statusCode));
          return;
        }
        try { resolve(JSON.parse(d)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  }).catch(async (e) => {
    if (attempt < 6 && /rate-limited|Unexpected|HTTP 5/.test(String(e.message))) {
      await sleep(2000 * (attempt + 1));
      return requestJson(url, attempt + 1);
    }
    throw e;
  });
}

async function commonsApi(params) {
  const q = new URLSearchParams(Object.assign({ format: 'json', origin: '*' }, params));
  return requestJson('https://commons.wikimedia.org/w/api.php?' + q.toString());
}

function mapLicense(short, rightsUrl) {
  const s = (short || '').trim();
  const r = (rightsUrl || '').toLowerCase();
  if (/^CC0$/i.test(s) || /public.?domain/i.test(s) || /cc0|publicdomain/i.test(r)) return 'CC0';
  if (/CC BY-SA 4\.0/i.test(s) || /by-sa\/4/i.test(r)) return 'CC BY-SA 4.0';
  if (/CC BY-SA 3\.0/i.test(s) || /by-sa\/3/i.test(r)) return 'CC BY-SA 3.0';
  if (/CC BY-SA/i.test(s) || /by-sa\//i.test(r)) return 'CC BY-SA';
  if (/CC BY 4\.0/i.test(s) || /by\/4/i.test(r)) return 'CC BY 4.0';
  if (/CC BY 3\.0/i.test(s) || /by\/3/i.test(r)) return 'CC BY 3.0';
  if (/^CC BY\b/i.test(s) || /creativecommons.org\/licenses\/by\//i.test(r)) return 'CC BY';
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
      try { set.add(decodeURIComponent(m[1]).replace(/ /g, '_').toLowerCase()); }
      catch (_) { set.add(m[1].replace(/ /g, '_').toLowerCase()); }
    }
    for (const m of txt.matchAll(/europeanaId:\s*['"]([^'"]+)['"]/g)) {
      set.add('eu:' + m[1].toLowerCase());
    }
    for (const m of txt.matchAll(/srcUrl:\s*['"](https:\/\/www\.europeana\.eu\/[^'"]+)['"]/g)) {
      set.add('euurl:' + m[1].toLowerCase());
    }
  }
  return set;
}

function loadSites() {
  const sites = [];
  const jsDir = path.join(ROOT, 'js');
  for (const f of fs.readdirSync(jsDir).filter((x) => x.startsWith('data-') && x.endsWith('.js') && x !== 'data-images.js' && x !== 'data-commons-gallery.js')) {
    const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
    for (const b of txt.split(/\n\{/)) {
      const id = (b.match(/id:\s*'([^']+)'/) || [])[1];
      if (!id) continue;
      const name = ((b.match(/name:\s*'((?:\\'|[^'])*)'/) || [])[1] || '').replace(/\\'/g, "'");
      const local = ((b.match(/local:\s*'((?:\\'|[^'])*)'/) || [])[1] || '').replace(/\\'/g, "'");
      const culture = (b.match(/culture:\s*'([^']+)'/) || [])[1] || '';
      sites.push({ id, name, local, culture });
    }
  }
  return sites;
}

function scoreSite(fileTitle, site) {
  const t = fileTitle.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  const parts = [site.name, site.local].join(' ').toLowerCase().normalize('NFD').replace(/\p{M}/gu, '');
  let score = 0;
  for (const w of parts.split(/[^a-z0-9]+/i).filter((x) => x.length > 3)) {
    if (t.includes(w)) score += 2;
  }
  const pairs = [
    [/divlje|ratina|kraljevo/i, /divlje|ratina|kraljevo/i],
    [/gomolava/i, /gomolava/i],
    [/lepenski/i, /lepenski/i],
    [/predionica|prishtina|priština|hyjnesh|kosovo/i, /predionica|prishtin|prištin|kosovo/i],
    [/vin[cč]a|vinca|belo|vidovdank|lady of vinca/i, /vin[cč]a|belo|vidov/i],
    [/cernavod|hamangia|thinker|ganditor/i, /cernavod|hamangia/i],
    [/cucuteni|trypill/i, /cucuteni|trypill/i],
    [/vu[cč]edol|golub/i, /vu[cč]edol|vucedol/i],
    [/butmir/i, /butmir/i],
    [/star[cč]evo|koros|körös/i, /star[cč]evo|starcevo/i],
    [/gumelni|karanovo/i, /gumelni|karanovo/i],
    [/plo[cč]nik/i, /plo[cč]nik|plocnik/i],
    [/novog?\s*sad|petrovaradin/i, /novi sad|petrovaradin/i]
  ];
  for (const [a, b] of pairs) {
    if (a.test(fileTitle) && b.test(parts)) score += 5;
  }
  return score;
}

function resolveSite(file, culture, sites) {
  const culSites = sites.filter((s) => s.culture === culture);
  let best = null;
  let bestScore = 0;
  for (const s of culSites) {
    const sc = scoreSite(file, s);
    if (sc > bestScore) {
      bestScore = sc;
      best = s;
    }
  }
  if (best && bestScore >= 2) return { siteId: best.id, score: bestScore };
  return { siteId: FALLBACK[culture], score: bestScore };
}

function typeGuess(name) {
  const t = name.toLowerCase();
  if (/prosopomorf|poklopac|pintader/.test(t)) return 'prosopomorfna';
  if (/zoomorf|dove|golub|bull|bik|fish|riba|animal/.test(t)) return 'zoomorfna';
  if (/hibrid|lepenski|foremother|praroditel|boulder|skulptur/.test(t)) return 'hibridna';
  if (/tablet|pločic|tartaria|symbol|simbol/.test(t)) return 'simbol';
  if (/figur|idol|antropomorf|goddess|hyjnesh|thinker|statuet|clay.?figure|boginj/.test(t)) return 'antropomorfna';
  if (/ceramic|pottery|vessel|bowl|zdela|posud|altar|keramik/.test(t)) return 'keramika';
  return 'antropomorfna';
}

async function walkCategory(rootTitle, culture, maxDepth) {
  const files = new Set();
  const seenCat = new Set();
  async function walk(title, depth) {
    if (depth > maxDepth || seenCat.has(title)) return;
    seenCat.add(title);
    let cont = null;
    do {
      const params = {
        action: 'query', list: 'categorymembers', cmtitle: title, cmlimit: '100'
      };
      if (cont) params.cmcontinue = cont;
      let j;
      try {
        j = await commonsApi(params);
      } catch (e) {
        console.warn('cat fail', title, e.message);
        return;
      }
      for (const m of (j.query && j.query.categorymembers) || []) {
        if (m.title.startsWith('File:')) files.add(m.title);
        else if (m.title.startsWith('Category:') && depth < maxDepth) {
          await sleep(400);
          await walk(m.title, depth + 1);
        }
      }
      cont = j.continue && j.continue.cmcontinue;
      await sleep(500);
    } while (cont);
  }
  await walk(rootTitle, 0);
  return [...files].map((t) => ({ title: t, culture, fromCategory: true }));
}

async function searchFiles(q, culture) {
  const j = await commonsApi({
    action: 'query', list: 'search',
    srsearch: q + ' filetype:bitmap',
    srnamespace: '6', srlimit: '50'
  });
  await sleep(700);
  return ((j.query && j.query.search) || []).map((h) => ({
    title: h.title, culture, fromCategory: false
  }));
}

async function imageMeta(titles) {
  const out = {};
  for (let i = 0; i < titles.length; i += 20) {
    const chunk = titles.slice(i, i + 20);
    try {
      const j = await commonsApi({
        action: 'query', titles: chunk.join('|'),
        prop: 'imageinfo', iiprop: 'extmetadata|url|mime',
        iiurlwidth: '400'
      });
      for (const p of Object.values((j.query && j.query.pages) || {})) {
        if (p.missing || !p.imageinfo) continue;
        const ii = p.imageinfo[0];
        const m = ii.extmetadata || {};
        const lic = mapLicense(m.LicenseShortName && m.LicenseShortName.value);
        out[p.title] = {
          license: lic,
          artist: (m.Artist && m.Artist.value || '').replace(/<[^>]+>/g, '').trim(),
          objectName: (m.ObjectName && m.ObjectName.value || '').replace(/<[^>]+>/g, '').trim(),
          mime: ii.mime || '',
          thumb: ii.thumburl || ii.url || ''
        };
      }
    } catch (e) {
      console.warn('meta fail', e.message);
    }
    await sleep(900);
  }
  return out;
}

async function europeanaSearch(q, culture) {
  const items = [];
  let start = 1;
  const rows = 100;
  for (let page = 0; page < 3; page++) {
    const url = 'https://api.europeana.eu/record/v2/search.json?' + new URLSearchParams({
      wskey: EUROPEANA_KEY,
      query: q,
      reusability: 'open',
      media: 'true',
      qf: 'TYPE:IMAGE',
      rows: String(rows),
      start: String(start),
      profile: 'rich'
    }).toString();
    let j;
    try {
      j = await requestJson(url);
    } catch (e) {
      console.warn('europeana fail', q, e.message);
      break;
    }
    const batch = j.items || [];
    if (!batch.length) break;
    for (const it of batch) {
      const rights = (it.rights && it.rights[0]) || '';
      const license = mapLicense('', rights);
      if (!license) continue;
      const media = (it.edmIsShownBy && it.edmIsShownBy[0])
        || (it.edmPreview && it.edmPreview[0])
        || '';
      if (!media || !/^https?:\/\//i.test(media)) continue;
      const title = (it.title && it.title[0]) || 'Europeana object';
      const blob = [title, (it.dcDescription && it.dcDescription[0]) || '', q].join(' ');
      // Must relate to culture — Europeana keyword search is noisy
      const hint = CULTURE_HINT[culture];
      if (hint && !hint.test(blob) && !hint.test(q)) {
        // allow if query term appears strongly in title
        const qBits = q.split(/\s+OR\s+/i).map((x) => x.replace(/["']/g, '').trim()).filter((x) => x.length > 3);
        if (!qBits.some((b) => new RegExp(b.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i').test(blob))) continue;
      }
      if (JUNK_IDOL.test(title) || SKIP.test(title)) continue;
      items.push({
        source: 'europeana',
        culture,
        europeanaId: it.id,
        title: title.slice(0, 140),
        license,
        credit: (it.dataProvider && it.dataProvider[0]) || 'Europeana',
        img: media,
        srcUrl: (it.guid || ('https://www.europeana.eu/item' + it.id)).split('?')[0],
        rights
      });
    }
    start += rows;
    if (start > (j.totalResults || 0)) break;
    await sleep(800);
  }
  return items;
}

(async () => {
  const existing = loadExisting();
  const sites = loadSites();
  const fileMap = new Map();

  console.log('=== Commons categories (deep) ===');
  for (const root of CATEGORY_ROOTS) {
    console.log('…', root.title);
    let list = [];
    try {
      list = await walkCategory(root.title, root.culture, 2);
    } catch (e) {
      console.warn('walk fail', root.title, e.message);
      continue;
    }
    console.log('   files', list.length);
    for (const item of list) {
      const key = item.title.replace(/^File:/, '').replace(/ /g, '_').toLowerCase();
      if (!fileMap.has(key)) fileMap.set(key, item);
    }
  }

  console.log('=== Commons searches ===');
  for (const s of SEARCHES) {
    console.log('…', s.q.slice(0, 60));
    try {
      const list = await searchFiles(s.q, s.culture);
      for (const item of list) {
        const key = item.title.replace(/^File:/, '').replace(/ /g, '_').toLowerCase();
        if (!fileMap.has(key)) fileMap.set(key, item);
      }
    } catch (e) {
      console.warn('search fail', e.message);
    }
  }

  const titles = [...fileMap.values()].map((x) => x.title);
  console.log('Meta for', titles.length, 'files…');
  const meta = await imageMeta(titles);

  const commonsProposals = [];
  for (const item of fileMap.values()) {
    const file = item.title.replace(/^File:/, '');
    const key = file.replace(/ /g, '_').toLowerCase();
    if (existing.has(key)) continue;
    if (SKIP.test(file) || JUNK_IDOL.test(file)) continue;
    const info = meta[item.title];
    if (!info || !info.license) continue;
    if (info.mime && !/^image\//i.test(info.mime)) continue;

    // From search (not category): require culture hint
    if (!item.fromCategory) {
      const hint = CULTURE_HINT[item.culture];
      if (hint && !hint.test(file + ' ' + (info.objectName || ''))) continue;
    }

    const { siteId, score } = resolveSite(file, item.culture, sites);
    const title = (info.objectName || file.replace(/\.[^.]+$/, '')).replace(/_/g, ' ').slice(0, 140);
    commonsProposals.push({
      source: 'commons',
      commons: file,
      culture: item.culture,
      license: info.license,
      credit: info.artist || 'Wikimedia Commons',
      title,
      suggestedSiteId: siteId,
      score,
      type: typeGuess(file + ' ' + title),
      fromCategory: !!item.fromCategory
    });
  }

  console.log('=== Europeana open ===');
  const euProposals = [];
  const euSeen = new Set();
  for (const eq of EUROPEANA_QUERIES) {
    console.log('… EU', eq.culture, eq.q);
    const items = await europeanaSearch(eq.q, eq.culture);
    for (const it of items) {
      const idKey = 'eu:' + String(it.europeanaId).toLowerCase();
      if (existing.has(idKey) || euSeen.has(idKey)) continue;
      euSeen.add(idKey);
      const { siteId, score } = resolveSite(it.title, it.culture, sites);
      euProposals.push({
        ...it,
        suggestedSiteId: siteId,
        score,
        type: typeGuess(it.title)
      });
    }
  }

  const all = commonsProposals.concat(euProposals);
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify({
    generated: new Date().toISOString(),
    commons: commonsProposals.length,
    europeana: euProposals.length,
    total: all.length,
    proposals: all
  }, null, 2));
  console.log('Wrote', all.length, 'proposals (', commonsProposals.length, 'Commons +', euProposals.length, 'Europeana ) →', path.relative(ROOT, OUT));
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
