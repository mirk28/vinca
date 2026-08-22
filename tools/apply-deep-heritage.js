'use strict';
/**
 * Primena deep-heritage-proposals.json u js/data-commons-gallery.js + js/data-europeana-gallery.js
 * Strogi filter: samo otvorene licence + kulturna relevantnost.
 *
 *   node tools/apply-deep-heritage.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const PROP = path.join(__dirname, '_out', 'deep-heritage-proposals.json');
const COMMONS_TARGET = path.join(ROOT, 'js', 'data-commons-gallery.js');
const EU_TARGET = path.join(ROOT, 'js', 'data-europeana-gallery.js');
const INDEX = path.join(ROOT, 'index.html');

const CULTURE_HINT = {
  vin: /vin[čç]a|vinca\s+culture|vinčansk|vidovdank|hyjnesh|predionica|gomolava|divlje|kraljevo|plo[cč]nik|promachon|topolnica|turda[sş]|tartaria|tărtăria|belo.?brdo|kosovo|prištin|prishtin|divostin|selevac|potporanj|jakovo|boto[sš]|crnokala[cč]ka|anza|tordo[sş]|part[aă]/i,
  lep: /lepenski|praroditel|foremother|vlasac|padina|hajdučka|schela.?cladovei|iron.?gates|đerdap|djerdap/i,
  cuc: /cucuteni|trypill|tripol|precucuteni|târpești|tarpesti|habasesti|hăbășești|petreni|varna.?necropolis.?cucuteni/i,
  ham: /hamangia|gânditor|ganditor|thinker.?of|sitting.?woman|cernavod[aă].*(figur|thinker|gânditor|sitting|hamangia)/i,
  but: /butmir/i,
  vuc: /vu[cč]edol|vucedol|golubic/i,
  sta: /star[cč]evo|starcevo|körös|koros|cri[sşș]/i,
  kar: /gumelni|karanovo|kodžadermen|kodjadermen|boian/i
};

const ARTIFACT = /figur|idol|skulptur|sculpture|antropomorf|zoomorf|praroditel|foremother|thinker|mislilac|hyjnesh|pintader|prosopomorf|poklopac|dove|golub|clay.?figure|statuet|kerami|ceramic|pottery|vessel|bowl|altar|tablet|boginj|vidovdank|vincafigure|gânditor|ganditor|sitting.?woman|plastik|artefact|artifact|zdela|posud|amulet|pendant|axe|sekir|ornament|beads|nakit|glava|head|mask|tron|throne|golubic|bull|bik|fragment ceramic|vas (de|din)/i;

const SKIP = /map|locator|excavation|panoram|curator|information.?sign|profile|landslide|museum.?space|muzejski prostor|naselje|settlement|peoples\.jpg|culture\.(?:png|svg)|reconstruction|replica of the altar|naptár|loom|kućica|protected archeological|exhibition mainhall|european-middle|early european farmer|billy|ganesh|hindu|idol.?lane|vietnam.?idol|music.?idol|tarentum|oniro|hippodrome|logo|svg$|qr.?code|signboard|information table|whg\)|linear pottery|dna|genome|migration|facial.?reconstruction|people.?of|man \(eef|woman \(eef|medal|medalie|stamp|frimärke|filatel|posta\b|poștal|postcard|podul|bridge|brücke|carol\s*i|inaugur|peisaj|landscape|überschwemm|inundat|flood|autostrad|strasse|piaț|street|gruppe davor|planul|trupelor|ofițer|batalion|ciment|pavilion|numismatic|reenacting|railway|donaubrück|weitsicht|fetești|anghel saligny/i;

const JUNK = /billy|ganesh|durga|hindu|phoenician|luristan|itkul|khinisli|kilia type|akhisar|aotearoa|hemba|valdivia|ancestor figure|spirit house|astarte|metal idol-standard|treelike idol|master of animals|colombia|madhubani|jhullelal|chaitanya|shiva|ya suy|assam|bes figures/i;

const FALLBACK = {
  vin: 'zbr-014', lep: 'lep-001', cuc: 'cuc-001', ham: 'ham-001',
  but: 'but-001', vuc: 'vuc-001', sta: 'sta-001', kar: 'kar-001'
};

function loadExisting() {
  const set = new Set();
  for (const f of fs.readdirSync(path.join(ROOT, 'js')).filter((x) => x.startsWith('data') && x.endsWith('.js'))) {
    const txt = fs.readFileSync(path.join(ROOT, 'js', f), 'utf8');
    for (const m of txt.matchAll(/commons:\s*['"]([^'"]+)['"]/g)) {
      set.add('c:' + m[1].replace(/ /g, '_').toLowerCase());
    }
    for (const m of txt.matchAll(/europeanaId:\s*['"]([^'"]+)['"]/g)) {
      set.add('eu:' + m[1].toLowerCase());
    }
  }
  return set;
}

function esc(s) {
  return String(s || '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'");
}

function wikiUrl(file) {
  return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(file.replace(/ /g, '_'));
}

function normLic(lic) {
  if (lic === 'CC BY') return 'CC BY 4.0';
  return lic;
}

function acceptCommons(p) {
  const blob = p.commons + ' ' + (p.title || '');
  if (SKIP.test(blob) || JUNK.test(blob)) return false;
  if (p.fromCategory) {
    // category membership = culture context; still require artifact-ish OR ceramics category noise OK if not SKIP
    return ARTIFACT.test(blob) || /vin[cč]a|vinca|lepenski|cucuteni|trypill|hamangia|butmir|vu[cč]edol|star[cč]evo|gumelni|karanovo/i.test(blob);
  }
  const hint = CULTURE_HINT[p.culture];
  return !!(hint && hint.test(blob) && ARTIFACT.test(blob));
}

function acceptEuropeana(p) {
  const blob = [p.title, p.credit, p.culture].join(' ');
  if (SKIP.test(blob) || JUNK.test(blob)) return false;
  if (/vinca\s+(minor|major|herbacea|difformis)|periwinkle|apocynaceae|botanic|herbarium|flora\b/i.test(blob)) {
    return false;
  }
  // Medals / stamps / bridges / landscapes are never artefacts — even if they depict one
  if (/medalie|medal\b|medaille|numismatic|frimärke|filatel|postage|\bstamp\b|posta\b|po[sș]tal|carte\s*po|postcard|br[uü]cke|\bbridge\b|podul?\b|podului|inaugur|peisaj|landscape|überschwemm|flood|autostrad|carol\s*i\b|gruppe\s+davor|ofi[tț]er|batalion|planul\s+situa|ciment|pavilion|donaubrück|weitsicht|fetești.?cernavod/i.test(blob)) {
    return false;
  }
  if (!ARTIFACT.test(blob)) return false;
  const hint = CULTURE_HINT[p.culture];
  if (!hint || !hint.test(blob)) return false;
  if (p.culture === 'vin') {
    if (!/vin[čc]a|vinca\s+culture|vinčansk|neolit|neolithic|figur|idol|ceramic|pottery|tablet|turda|tartaria|belo\s*brdo/i.test(blob)) {
      return false;
    }
  }
  if (p.culture === 'ham') {
    if (!/hamangia|gânditor|ganditor|thinker|sitting.?woman|statuet|figur/i.test(blob)) {
      return false;
    }
  }
  if (!p.img || !/^https?:\/\//i.test(p.img)) return false;
  if (/\.pdf($|\?)/i.test(p.img)) return false;
  return true;
}

function siteOf(p) {
  if (p.suggestedSiteId && p.score >= 2) return p.suggestedSiteId;
  // Don't assign random gazetteer hits from weak name matches
  return FALLBACK[p.culture] || p.suggestedSiteId;
}

const data = JSON.parse(fs.readFileSync(PROP, 'utf8'));
const existing = loadExisting();
const commonsKept = [];
const euKept = [];
const seen = new Set();

for (const p of data.proposals) {
  if (p.source === 'commons') {
    if (!acceptCommons(p)) continue;
    const key = 'c:' + p.commons.replace(/ /g, '_').toLowerCase();
    if (existing.has(key) || seen.has(key)) continue;
    seen.add(key);
    commonsKept.push({ ...p, suggestedSiteId: siteOf(p), license: normLic(p.license) });
  } else if (p.source === 'europeana') {
    if (!acceptEuropeana(p)) continue;
    const key = 'eu:' + String(p.europeanaId).toLowerCase();
    if (existing.has(key) || seen.has(key)) continue;
    seen.add(key);
    euKept.push({ ...p, suggestedSiteId: siteOf(p), license: normLic(p.license) });
  }
}

function groupBySite(list) {
  const by = {};
  list.forEach((p) => {
    const id = p.suggestedSiteId;
    if (!by[id]) by[id] = [];
    by[id].push(p);
  });
  return by;
}

function commonsBlocks(by) {
  return Object.keys(by).sort().map((siteId) => {
    const finds = by[siteId].map((p, i) => {
      const fid = siteId + '-cm-d' + String(i + 1).padStart(3, '0');
      return `        {
          fid: '${fid}',
          title: '${esc(p.title)}',
          type: '${esc(p.type || 'antropomorfna')}',
          material: '',
          dating: '',
          museum: '',
          commons: '${esc(p.commons)}',
          credit: '${esc(p.credit)}',
          license: '${esc(p.license)}',
          srcUrl: '${esc(wikiUrl(p.commons))}'
        }`;
    }).join(',\n');
    return `    {\n      siteId: '${siteId}',\n      finds: [\n${finds}\n      ]\n    }`;
  });
}

function europeanaFile(by) {
  const blocks = Object.keys(by).sort().map((siteId) => {
    const finds = by[siteId].map((p, i) => {
      const fid = siteId + '-eu-' + String(i + 1).padStart(3, '0');
      return `        {
          fid: '${fid}',
          title: '${esc(p.title)}',
          type: '${esc(p.type || 'antropomorfna')}',
          material: '',
          dating: '',
          museum: '${esc(p.credit)}',
          img: '${esc(p.img)}',
          europeanaId: '${esc(p.europeanaId)}',
          credit: '${esc(p.credit + ' / Europeana')}',
          license: '${esc(p.license)}',
          srcUrl: '${esc(p.srcUrl)}'
        }`;
    }).join(',\n');
    return `    {\n      siteId: '${siteId}',\n      finds: [\n${finds}\n      ]\n    }`;
  });

  return `/* Europeana open-reuse (CC0 / CC BY / CC BY-SA) — remote thumbs, no local hosting.
 * Generated by tools/apply-deep-heritage.js — do not scrape; rights checked via reusability=open.
 */
(function () {
  'use strict';
  var DB = window.VINCA = window.VINCA || { sites: [], images: {} };
  var ADD = [
${blocks.join(',\n')}
  ];
  function byId(id) {
    for (var i = 0; i < DB.sites.length; i++) {
      if (DB.sites[i].id === id) return DB.sites[i];
    }
    return null;
  }
  ADD.forEach(function (block) {
    var s = byId(block.siteId);
    if (!s) return;
    s.finds = s.finds || [];
    var have = {};
    s.finds.forEach(function (f) {
      if (f.fid) have[f.fid] = 1;
      if (f.europeanaId) have['eu:' + f.europeanaId] = 1;
      if (f.img) have['i:' + f.img] = 1;
    });
    block.finds.forEach(function (f) {
      if (have[f.fid] || (f.europeanaId && have['eu:' + f.europeanaId]) || (f.img && have['i:' + f.img])) return;
      s.finds.push(f);
    });
  });
})();
`;
}

// --- patch commons gallery ---
const cBy = groupBySite(commonsKept);
const cBlocks = commonsBlocks(cBy);
let cSrc = fs.readFileSync(COMMONS_TARGET, 'utf8');
cSrc = cSrc.replace(/\n    \}\n,\n    \{/g, '\n    },\n    {');
if (cBlocks.length) {
  const next = cSrc.replace(
    /\n  \];\r?\n\r?\n  function byId\(id\)/,
    ',\n' + cBlocks.join(',\n') + '\n  ];\n\n  function byId(id)'
  );
  if (next === cSrc) throw new Error('Could not patch data-commons-gallery.js');
  fs.writeFileSync(COMMONS_TARGET, next);
}

// --- write europeana gallery (only if new items; never wipe existing) ---
const eBy = groupBySite(euKept);
if (euKept.length) {
  fs.writeFileSync(EU_TARGET, europeanaFile(eBy));
} else if (!fs.existsSync(EU_TARGET) || fs.readFileSync(EU_TARGET, 'utf8').length < 200) {
  fs.writeFileSync(EU_TARGET, europeanaFile({}));
}

// --- wire index.html ---
let index = fs.readFileSync(INDEX, 'utf8');
if (!index.includes('data-europeana-gallery.js')) {
  index = index.replace(
    '<script src="js/data-commons-gallery.js"></script>',
    '<script src="js/data-commons-gallery.js"></script>\n<script src="js/data-europeana-gallery.js"></script>'
  );
  fs.writeFileSync(INDEX, index);
}

// Ensure CC BY alias exists
let core = fs.readFileSync(path.join(ROOT, 'js', 'core.js'), 'utf8');
if (!core.includes("'CC BY':")) {
  core = core.replace(
    "'CC BY 3.0':               { label: 'CC BY 3.0', free: true },",
    "'CC BY 3.0':               { label: 'CC BY 3.0', free: true },\n    'CC BY':                   { label: 'CC BY', free: true },"
  );
  fs.writeFileSync(path.join(ROOT, 'js', 'core.js'), core);
}

fs.writeFileSync(path.join(__dirname, '_out', 'deep-heritage-applied.json'), JSON.stringify({
  commonsApplied: commonsKept.length,
  europeanaApplied: euKept.length,
  commonsBySite: Object.fromEntries(Object.entries(cBy).map(([k, v]) => [k, v.length])),
  europeanaBySite: Object.fromEntries(Object.entries(eBy).map(([k, v]) => [k, v.length]))
}, null, 2));

console.log('Commons applied:', commonsKept.length, 'sites', Object.keys(cBy).length);
console.log('Europeana applied:', euKept.length, 'sites', Object.keys(eBy).length);
Object.entries(cBy).forEach(([k, v]) => console.log('  CM', k, v.length));
Object.entries(eBy).forEach(([k, v]) => console.log('  EU', k, v.length));
