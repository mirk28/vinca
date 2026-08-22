'use strict';
/**
 * Filtrira harvest proposals i ubacuje ih u js/data-commons-gallery.js (ADD niz).
 *   node tools/apply-commons-harvest.js
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PROP = path.join(__dirname, '_out', 'commons-gallery-proposals.json');
const TARGET = path.join(ROOT, 'js', 'data-commons-gallery.js');

const JUNK = /billy.?idol|ganesh|durga|hindu|jhullelal|madhubani|idol.?lane|idol.?colombia|idol.?producer|music.?idol|vietnam.?idol|chaitanya|assam|kolkata|shiva|moustache|wooden.?idol|eye.?idol.?met|tarentum|manttorino|bes figures|oniro\s*&\s*grils|hippodrome|logo\.png|\.PNG$/i;

const CULTURE_HINT = {
  vin: /vin[cčç]a|vinca|vidovdank|hyjnesh|predionica|gomolava|divlje|kraljevo|plo[cč]nik|promachon|topolnica|turda[sş]|tartaria|tărtăria|belo.?brdo|kosovo|prištin|prishtin|novog?\s*sad|clay.?figure|seated.?figure.?from.?vin/i,
  lep: /lepenski|praroditel|foremother|đerdap|djerdap/i,
  cuc: /cucuteni|trypill|precucuteni|târpești|tarpesti/i,
  ham: /hamangia|cernavod|gânditor|ganditor|thinker.?of/i,
  but: /butmir/i,
  vuc: /vu[cč]edol|vucedol|golubic/i,
  sta: /star[cč]evo|starcevo|körös|koros/i,
  kar: /gumelni|karanovo|kodžadermen|kodjadermen/i
};

const FALLBACK = {
  vin: 'zbr-014',
  lep: 'lep-001',
  cuc: 'cuc-001',
  ham: 'ham-001',
  but: 'but-001',
  vuc: 'vuc-001',
  sta: 'sta-001',
  kar: 'kar-001'
};

function loadExisting() {
  const set = new Set();
  const jsDir = path.join(ROOT, 'js');
  for (const f of fs.readdirSync(jsDir).filter((x) => x.startsWith('data') && x.endsWith('.js'))) {
    const txt = fs.readFileSync(path.join(jsDir, f), 'utf8');
    for (const m of txt.matchAll(/commons:\s*['"]([^'"]+)['"]/g)) {
      set.add(m[1].replace(/ /g, '_').toLowerCase());
    }
  }
  return set;
}

function esc(s) {
  return String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");
}

function wikiFileUrl(file) {
  return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replace(/ /g, '_'));
}

function typeGuess(file, title) {
  const t = (file + ' ' + title).toLowerCase();
  if (/prosopomorf|poklopac|pintader/.test(t)) return 'prosopomorfna';
  if (/zoomorf|dove|golub|bull|bik|fish|riba/.test(t)) return 'zoomorfna';
  if (/hibrid|lepenski|foremother|praroditel/.test(t)) return 'hibridna';
  if (/tablet|pločic|tartaria|turda/.test(t)) return 'simbol';
  return 'antropomorfna';
}

function accept(p) {
  if (JUNK.test(p.commons) || JUNK.test(p.title || '')) return false;
  const hint = CULTURE_HINT[p.culture];
  if (p.score >= 2) return true;
  if (hint && hint.test(p.commons + ' ' + (p.title || ''))) return true;
  // Category-sourced with Vinča ceramics etc. already score-matched; reject score-0 noise
  return false;
}

function resolveSite(p) {
  // Don't keep wrong Cucuteni museum for Vinča fallback
  if (p.suggestedSiteId === 'zbr-001' && p.culture === 'vin') {
    return FALLBACK.vin;
  }
  if (p.score >= 2 && p.suggestedSiteId) return p.suggestedSiteId;
  const hint = CULTURE_HINT[p.culture];
  if (hint && hint.test(p.commons) && p.suggestedSiteId && p.suggestedSiteId !== 'zbr-001') {
    return p.suggestedSiteId;
  }
  return FALLBACK[p.culture] || p.suggestedSiteId;
}

const data = JSON.parse(fs.readFileSync(PROP, 'utf8'));
const existing = loadExisting();
const kept = [];
const seen = new Set();

for (const p of data.proposals) {
  if (!accept(p)) continue;
  const key = p.commons.replace(/ /g, '_').toLowerCase();
  if (existing.has(key) || seen.has(key)) continue;
  seen.add(key);
  kept.push({ ...p, suggestedSiteId: resolveSite(p) });
}

const bySite = {};
kept.forEach((p) => {
  const id = p.suggestedSiteId;
  if (!bySite[id]) bySite[id] = [];
  bySite[id].push(p);
});

const blocks = Object.keys(bySite).sort().map((siteId) => {
  const finds = bySite[siteId].map((p, i) => {
    const fid = siteId + '-cm-x' + String(i + 1).padStart(2, '0');
    const title = (p.title || p.commons.replace(/\.[^.]+$/, '')).replace(/_/g, ' ').slice(0, 120);
    return `        {
          fid: '${fid}',
          title: '${esc(title)}',
          type: '${typeGuess(p.commons, title)}',
          material: 'pečena zemlja',
          dating: '',
          museum: '',
          commons: '${esc(p.commons)}',
          credit: '${esc(p.credit || 'Wikimedia Commons')}',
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

if (!blocks.length) {
  console.log('Nothing to apply');
  process.exit(0);
}

let src = fs.readFileSync(TARGET, 'utf8');
const next = src.replace(
  /\n  \];\r?\n\r?\n  function byId\(id\)/,
  ',\n' + blocks.join(',\n') + '\n  ];\n\n  function byId(id)'
);
if (next === src) {
  console.error('Could not find ADD array end marker in', TARGET);
  process.exit(1);
}
fs.writeFileSync(TARGET, next);

fs.writeFileSync(
  path.join(__dirname, '_out', 'commons-gallery-applied.json'),
  JSON.stringify({ applied: kept.length, bySite: Object.fromEntries(Object.entries(bySite).map(([k, v]) => [k, v.length])), items: kept }, null, 2)
);

console.log('Applied', kept.length, 'finds across', Object.keys(bySite).length, 'sites →', path.relative(ROOT, TARGET));
Object.entries(bySite).forEach(([k, v]) => console.log(' ', k, v.length));
