'use strict';
/** Supplemental Commons category pass for names missed in deep harvest. */
const fs = require('fs');
const path = require('path');
const https = require('https');
const ROOT = path.join(__dirname, '..');
const OUT = path.join(__dirname, '_out', 'deep-heritage-supplement.json');

const ROOTS = [
  { title: 'Category:Cucuteni-Trypillia culture', culture: 'cuc' },
  { title: 'Category:Cucuteni eneolitic art museum in Piatra Neamț', culture: 'cuc' },
  { title: 'Category:Thinker of Hamangia', culture: 'ham' },
  { title: 'Category:Hamangia culture pottery', culture: 'ham' },
  { title: 'Category:The Sitting Woman, Hamangia culture', culture: 'ham' },
  { title: 'Category:Gumelnița-Karanovo culture', culture: 'kar' },
  { title: 'Category:Karanovo culture', culture: 'kar' },
  { title: 'Category:Hamangia culture', culture: 'ham' }
];

const FALLBACK = { cuc: 'cuc-001', ham: 'ham-001', kar: 'kar-001' };
const SKIP = /map|locator|church|commune|settlement of trypillia culture|excavation|svg$|logo|reconstruction|reenacting/i;
const ARTIFACT = /figur|idol|thinker|sitting|pottery|ceramic|vessel|sculpt|statuet|antropomorf|zoomorf|altar|clay|artefact|artifact|plastik/i;

function sleep(ms) { return new Promise((r) => setTimeout(r, ms)); }
function get(url) {
  return new Promise((resolve, reject) => {
    https.get(url, { headers: { 'User-Agent': 'VINCA-CORPUS/1.0' } }, (res) => {
      let d = '';
      res.on('data', (c) => { d += c; });
      res.on('end', () => {
        if (/^You are/i.test(d) || res.statusCode === 429) return reject(new Error('rl'));
        try { resolve(JSON.parse(d)); } catch (e) { reject(e); }
      });
    }).on('error', reject);
  });
}
async function api(params, n) {
  n = n || 0;
  const q = new URLSearchParams(Object.assign({ format: 'json' }, params));
  try {
    return await get('https://commons.wikimedia.org/w/api.php?' + q);
  } catch (e) {
    if (n < 5) { await sleep(2000 * (n + 1)); return api(params, n + 1); }
    throw e;
  }
}
function mapLic(s) {
  if (!s) return null;
  if (/CC0|Public domain/i.test(s)) return 'CC0';
  if (/CC BY-SA 4/i.test(s)) return 'CC BY-SA 4.0';
  if (/CC BY-SA 3/i.test(s)) return 'CC BY-SA 3.0';
  if (/CC BY-SA/i.test(s)) return 'CC BY-SA';
  if (/CC BY 4/i.test(s)) return 'CC BY 4.0';
  if (/CC BY 3/i.test(s)) return 'CC BY 3.0';
  if (/CC BY/i.test(s)) return 'CC BY 4.0';
  return null;
}
function existing() {
  const set = new Set();
  for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter((x) => x.startsWith('data') && x.endsWith('.js'))) {
    const t = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
    for (const m of t.matchAll(/commons:\s*['"]([^'"]+)['"]/g)) set.add(m[1].replace(/ /g, '_').toLowerCase());
  }
  return set;
}
async function catFiles(title) {
  const files = [];
  let cont = null;
  do {
    const p = { action: 'query', list: 'categorymembers', cmtitle: title, cmtype: 'file', cmlimit: '100' };
    if (cont) p.cmcontinue = cont;
    const j = await api(p);
    for (const m of (j.query && j.query.categorymembers) || []) files.push(m.title);
    cont = j.continue && j.continue.cmcontinue;
    await sleep(600);
  } while (cont);
  // subcats one level
  const j2 = await api({ action: 'query', list: 'categorymembers', cmtitle: title, cmtype: 'subcat', cmlimit: '50' });
  for (const m of (j2.query && j2.query.categorymembers) || []) {
    await sleep(500);
    let c2 = null;
    do {
      const p = { action: 'query', list: 'categorymembers', cmtitle: m.title, cmtype: 'file', cmlimit: '100' };
      if (c2) p.cmcontinue = c2;
      const j = await api(p);
      for (const f of (j.query && j.query.categorymembers) || []) files.push(f.title);
      c2 = j.continue && j.continue.cmcontinue;
      await sleep(500);
    } while (c2);
  }
  return files;
}

(async () => {
  const have = existing();
  const proposals = [];
  const seen = new Set();
  for (const root of ROOTS) {
    console.log('…', root.title);
    let files = [];
    try { files = await catFiles(root.title); } catch (e) { console.warn(e.message); continue; }
    console.log(' ', files.length);
    for (let i = 0; i < files.length; i += 20) {
      const chunk = files.slice(i, i + 20);
      let j;
      try {
        j = await api({ action: 'query', titles: chunk.join('|'), prop: 'imageinfo', iiprop: 'extmetadata|mime' });
      } catch (e) { continue; }
      for (const p of Object.values((j.query && j.query.pages) || {})) {
        if (!p.imageinfo) continue;
        const file = p.title.replace(/^File:/, '');
        const key = file.replace(/ /g, '_').toLowerCase();
        if (have.has(key) || seen.has(key)) continue;
        if (SKIP.test(file) || !ARTIFACT.test(file)) continue;
        const m = p.imageinfo[0].extmetadata || {};
        const lic = mapLic(m.LicenseShortName && m.LicenseShortName.value);
        if (!lic) continue;
        if (p.imageinfo[0].mime && !/^image\//.test(p.imageinfo[0].mime)) continue;
        seen.add(key);
        const title = ((m.ObjectName && m.ObjectName.value) || file).replace(/<[^>]+>/g, '').replace(/_/g, ' ').slice(0, 120);
        const credit = ((m.Artist && m.Artist.value) || 'Wikimedia Commons').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
        proposals.push({
          source: 'commons', culture: root.culture, commons: file, license: lic, credit, title,
          suggestedSiteId: FALLBACK[root.culture], score: 0, type: /thinker|sitting|figur|idol|sculpt/i.test(file) ? 'antropomorfna' : 'keramika',
          fromCategory: true
        });
      }
      await sleep(800);
    }
  }
  // merge into deep-heritage-proposals for apply
  const mainPath = path.join(__dirname, '_out', 'deep-heritage-proposals.json');
  const main = JSON.parse(fs.readFileSync(mainPath, 'utf8'));
  const before = main.proposals.length;
  const keys = new Set(main.proposals.filter((p) => p.commons).map((p) => p.commons.replace(/ /g, '_').toLowerCase()));
  for (const p of proposals) {
    const k = p.commons.replace(/ /g, '_').toLowerCase();
    if (keys.has(k)) continue;
    keys.add(k);
    main.proposals.push(p);
  }
  main.commons = main.proposals.filter((p) => p.source === 'commons').length;
  main.total = main.proposals.length;
  main.supplementAdded = main.proposals.length - before;
  fs.writeFileSync(mainPath, JSON.stringify(main, null, 2));
  fs.writeFileSync(OUT, JSON.stringify({ count: proposals.length, proposals }, null, 2));
  console.log('Supplement proposals', proposals.length, 'merged; total now', main.total);
})().catch((e) => { console.error(e); process.exit(1); });
