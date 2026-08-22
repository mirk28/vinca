'use strict';
/**
 * Uklanja iz galerije sve što nije arheološki artefakt:
 * medalje, marke, mostove, pejzaže, grupe ljudi, planove, razglednice…
 *
 *   node tools/prune-non-artefacts.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');

const NON_ARTEFACT = /medalie|medal\b|medaille|numismatic|frimärke|filatel|postage|stamp\b|posta\b|carte\s*po[sș]tal|postcard|br[uü]cke|bridge|podul?\b|podului|inaugurare|inaugurării|peisaj|landscape|überschwemm|flood|autostrad|strada\s+din|strad[aă]\s+din|pia[tț][aă]\s+din|gruppe\s+davor|ofit[eț]er|batalion|regiment|trupelor|planul\s+situa|fabricii\s+de\s+ciment|pavilion|centenarul\s+primelor|centenarului\s+inaugur|carol\s*i\b|anghel\s+saligny|weitsicht|donaubrücke|donau-bron|aerialphoto|lunc[aă]|ora[sș]\b|canal;|fluviu|km\s*\.?159|valul\s+mare\s+de\s+p[aă]m[aâ]nt|modern\s+bridge|railway|railroad|train\b|lokomotiv|people\b|crowd\b|portrait\b|suit(s)?\b|uniform|dunărea\s+la|exlibris|екслибрис|^cernavod[aă]$/i;

/** Object-language only — culture names alone are NOT enough (avoids Cernavodă bridge dumps). */
const ARTEFACT = /figur|idol|statuet|antropomorf|zoomorf|sculpt|skulptur|praroditel|foremother|thinker|mislilac|g[aâ]nditor|sitting\s*woman|hyjnesh|boginj|vidovdank|ceramic|kerami|pottery|vessel|vas\b|posud|zdela|altar|tablet|pintader|prosopomorf|poklopac|clay\s*figure|artefact|artifact|plastik|amulet|sekir|axe\b|ornament|beads|nakit|golubic|dove\b|bull\b|bik\b|fragment\s+ceramic|p[aă]m[aâ]nt\s+ars|fired\s+clay|disc\s+ornamental|castron|bitronconic/i;

const SITE_PHOTO = /arheološko\s+nalazište|archaeological\s+site|excavation|nalazište|site\s+photo|panorama|aerial|trench|dig\s+site|lokalitet|lepenski\s+vir\s*\(?\s*\d|lepenski\s+vir\s+\d|star[cč]evo\s+\d|information\s+sign|signboard|kućica|house\s+replica|reconstruction|reenacting|cartipostale|postcards?/i;

function isArtefactFind(f) {
  const title = String(f.title || '');
  const commons = String(f.commons || '');
  const img = String(f.img || '');
  const blob = [title, commons, img, f.europeanaId || ''].join(' ');
  if (NON_ARTEFACT.test(title) || NON_ARTEFACT.test(blob)) return false;
  if (/cartipostale|\/postcards?\/|numismatic/i.test(img + ' ' + (f.europeanaId || ''))) return false;
  if (SITE_PHOTO.test(blob) && !ARTEFACT.test(title) && !ARTEFACT.test(commons)) return false;
  // Generic site labels alone
  if (/^(lepenski\s+vir|star[cč]evo|cucuteni|vin[cč]a|hamangia|butmir|vu[cč]edol|gumelni|cernavod[aă])[\s\d\-_()]*$/i.test(title.trim())) {
    return false;
  }
  if (ARTEFACT.test(title) || ARTEFACT.test(commons)) return true;
  return false;
}

function loadGallery(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const sandbox = { window: { VINCA: { sites: [], images: {} } } };
  vm.runInNewContext(code, sandbox);
  // Re-parse ADD by eval-like extract: easier to regenerate from regex blocks
  return code;
}

function parseAddBlocks(code) {
  // Extract finds objects via Function
  const m = code.match(/var ADD = (\[[\s\S]*?\n  \];)/);
  if (!m) throw new Error('ADD not found in ' + code.slice(0, 80));
  // eslint-disable-next-line no-new-func
  const ADD = Function('return (' + m[1].replace(/;\s*$/, '') + ')')();
  return ADD;
}

function esc(s) {
  return String(s || '')
    .replace(/[\r\n\t]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/\\/g, '\\\\')
    .replace(/'/g, "\\'");
}

function renderCommons(ADD) {
  const blocks = ADD.map((block) => {
    const finds = block.finds.map((f) => `        {
          fid: '${esc(f.fid)}',
          title: '${esc(f.title)}',
          type: '${esc(f.type || 'antropomorfna')}',
          material: '${esc(f.material || '')}',
          dating: '${esc(f.dating || '')}',
          museum: '${esc(f.museum || '')}',
          commons: '${esc(f.commons)}',
          credit: '${esc(f.credit || 'Wikimedia Commons')}',
          license: '${esc(f.license)}',
          srcUrl: '${esc(f.srcUrl)}'
        }`).join(',\n');
    return `    {
      siteId: '${esc(block.siteId)}',
      finds: [
${finds}
      ]
    }`;
  }).join(',\n');

  // Keep original IIFE wrapper from file — replace only ADD body via caller
  return blocks;
}

function renderEuropeana(ADD) {
  const blocks = ADD.filter((b) => b.finds && b.finds.length).map((block) => {
    const finds = block.finds.map((f) => `        {
          fid: '${esc(f.fid)}',
          title: '${esc(f.title)}',
          type: '${esc(f.type || 'antropomorfna')}',
          material: '${esc(f.material || '')}',
          dating: '${esc(f.dating || '')}',
          museum: '${esc(f.museum || '')}',
          img: '${esc(f.img)}',
          europeanaId: '${esc(f.europeanaId)}',
          credit: '${esc(f.credit)}',
          license: '${esc(f.license)}',
          srcUrl: '${esc(f.srcUrl)}'
        }`).join(',\n');
    return `    {
      siteId: '${esc(block.siteId)}',
      finds: [
${finds}
      ]
    }`;
  }).join(',\n');

  return `/* Europeana open-reuse (CC0 / CC BY / CC BY-SA) — remote thumbs, no local hosting.
 * Artefacts only (medals/stamps/landscapes pruned).
 */
(function () {
  'use strict';
  var DB = window.VINCA = window.VINCA || { sites: [], images: {} };
  var ADD = [
${blocks}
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

function pruneCommonsFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const ADD = parseAddBlocks(code);
  let before = 0;
  let after = 0;
  const next = ADD.map((block) => {
    before += block.finds.length;
    const finds = block.finds.filter(isArtefactFind);
    after += finds.length;
    return { ...block, finds };
  }).filter((b) => b.finds.length);

  const blocks = renderCommons(next);
  const re = /var ADD = \[[\s\S]*?\n  \];/;
  if (!re.test(code)) {
    // try CRLF
    const re2 = /var ADD = \[[\s\S]*?\r?\n  \];/;
    if (!re2.test(code)) throw new Error('ADD pattern not found');
  }
  const replaced = code.replace(/var ADD = \[[\s\S]*?\r?\n  \];/, 'var ADD = [\n' + blocks + '\n  ];');
  if (replaced === code) {
    // Fallback: rewrite whole file from template header of original
    const head = code.slice(0, code.indexOf('var ADD ='));
    const tailMatch = code.match(/\n  function byId\(id\)[\s\S]*$/);
    if (!tailMatch) throw new Error('Failed to rewrite commons ADD');
    fs.writeFileSync(filePath, head + 'var ADD = [\n' + blocks + '\n  ];\n' + tailMatch[0].replace(/^\n/, ''));
    return { before, after, removed: before - after };
  }
  fs.writeFileSync(filePath, replaced);
  return { before, after, removed: before - after };
}

function pruneEuropeanaFile(filePath) {
  const code = fs.readFileSync(filePath, 'utf8');
  const ADD = parseAddBlocks(code);
  let before = 0;
  let after = 0;
  const next = ADD.map((block) => {
    before += block.finds.length;
    const finds = block.finds.filter(isArtefactFind);
    after += finds.length;
    return { ...block, finds };
  }).filter((b) => b.finds.length);
  fs.writeFileSync(filePath, renderEuropeana(next));
  return { before, after, removed: before - after };
}

const cm = pruneCommonsFile(path.join(ROOT, 'js', 'data-commons-gallery.js'));
const eu = pruneEuropeanaFile(path.join(ROOT, 'js', 'data-europeana-gallery.js'));
console.log('Commons:', cm);
console.log('Europeana:', eu);
console.log('Total removed:', cm.removed + eu.removed);
