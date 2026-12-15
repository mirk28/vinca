(function () {
  'use strict';

  var DB = window.VINCA;
  var META = DB.meta;
  var culOrder = function (c) { return META.cultures[c].order; };
  var CUL_KEYS = Object.keys(META.cultures).sort(function (a, b) { return culOrder(a) - culOrder(b); });

  var ALL = DB.sites.slice().sort(function (a, b) {
    return (culOrder(a.culture) - culOrder(b.culture)) ||
      String(a.country).localeCompare(String(b.country), 'sr') ||
      a.id.localeCompare(b.id);
  });

  var $ = function (s) { return document.querySelector(s); };
  var esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  var I18N = window.VINCA_I18N;
  function t(key, vars) { return I18N ? I18N.t(key, vars) : key; }
  function culLabel(k) { return I18N ? I18N.cultureField(k, 'label') : META.cultures[k].label; }
  function culField(k, field) { return I18N ? I18N.cultureField(k, field) : META.cultures[k][field]; }
  function stShort(k) { return I18N ? I18N.sitetypeField(k, 'short') : META.sitetypes[k].short; }
  function stLabel(k) { return I18N ? I18N.sitetypeField(k, 'label') : META.sitetypes[k].label; }
  function ftLabel(k) { return I18N ? I18N.findtypeLabel(k) : (META.findtypes[k] || {}).label || k; }
  function confTxt(k) { return I18N ? I18N.confLabel(k) : META.conf[k].label; }
  function zemlja(name) { return I18N ? I18N.countryName(name) : name; }
  function bandLabel(bd) { return I18N ? I18N.nfigLabel(bd) : bd.label; }
  /* Katalogski prose: native *En/*De… polje, pa descEn za strani jezik, pa SR. */
  function katalogTekst(s, polje) {
    if (!I18N) return s[polje] || '';
    var code = I18N.tekući();
    if (code === 'sr') return s[polje] || '';
    var suf = I18N.descSuffix ? I18N.descSuffix(code) : (code === 'en' ? 'En' : '');
    if (suf && s[polje + suf]) return s[polje + suf];
    if (code !== 'en' && s[polje + 'En']) return s[polje + 'En'];
    return s[polje] || '';
  }

  /* ====================== SLIKE, LICENCE, PREDMETI ======================
   * Umesto da se u bazi ponavlja puna adresa, za slobodne slike se čuva samo
   * naziv fajla na Commons-u; iz njega se grade i adresa slike i adresa
   * stranice sa podacima o autoru i licenci. Lokalna slika, ako postoji, ima
   * prednost — tako aplikacija radi i bez interneta.                     */

  function commonsThumb(name, w) {
    return 'https://commons.wikimedia.org/wiki/Special:FilePath/' +
      encodeURIComponent(name.replace(/ /g, '_')) + '?width=' + w;
  }
  function commonsPage(name) {
    return 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(name.replace(/ /g, '_'));
  }

  function licenseOf(f) {
    return META.licenses[f.license] || { label: f.license || 'nenavedena licenca', free: false };
  }

  function pripremiPredmete(s) {
    var lista = (s.finds || []).slice();

    // Slike ubačene ručno u img/<id-nalazišta>/ dolaze iz manifesta koji
    // pravi tools/scan-images.js i dopisuju se na kraj spiska predmeta.
    (DB.images && DB.images[s.id] ? DB.images[s.id] : []).forEach(function (im, i) {
      lista.push({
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
      });
    });

    lista.forEach(function (f) {
      var lic = licenseOf(f);
      var lokalna = f.img && f.img.indexOf('img/') === 0 ? f.img : '';
      var druga = (!lokalna && f.img) ? f.img : '';
      f._free = !!lic.free;
      f._lic = lic;
      f._puna = lokalna || (lic.free ? (druga || (f.commons ? commonsThumb(f.commons, 1200) : '')) : '');
      f._mala = lokalna || (lic.free ? (druga || (f.commons ? commonsThumb(f.commons, 480) : '')) : '');
      f._preview = lokalna || (lic.free ? (druga || (f.commons ? commonsThumb(f.commons, 200) : '')) : '') || f._mala;
      f._izvor = f.srcUrl || (f.commons ? commonsPage(f.commons) : '');
      f._site = s;
      f._sources = [];
      f._dupHide = false;
      f._galleryHide = false;
    });

    s._finds = lista;
    s._tipovi = lista.map(function (f) { return f.type; });
    return s;
  }
  ALL.forEach(pripremiPredmete);

  /* Isti medij (Commons / lokalna putanja / srcUrl) — jedan prikaz, više izvora.
   * Zatim isti predmet pod različitim snimcima (objectKey). */
  function commonsFromUrl(u) {
    if (!u) return '';
    u = String(u).split('?')[0].split('#')[0];
    var m = u.match(/\/wiki\/File:([^/]+)/i) || u.match(/Special:FilePath\/([^/]+)/i);
    if (!m) return '';
    try {
      return decodeURIComponent(m[1]).replace(/ /g, '_').toLowerCase();
    } catch (e) {
      return m[1].replace(/ /g, '_').toLowerCase();
    }
  }

  function mediaKey(f) {
    if (f.commons) {
      return 'c:' + String(f.commons).replace(/ /g, '_').toLowerCase();
    }
    var fromUrl = commonsFromUrl(f.srcUrl || f._izvor);
    if (fromUrl) return 'c:' + fromUrl;
    if (f.img && f.img.indexOf('img/') === 0) return 'i:' + f.img;
    var u = f.srcUrl || f._izvor || '';
    if (!u) return null;
    return 'u:' + String(u).split('?')[0];
  }

  function mediaRank(f) {
    if (f.img && f.img.indexOf('img/') === 0) return 3;
    if (f._free && f.commons) return 2;
    if (f._free && f._mala) return 1;
    return 0;
  }

  function sourceEntry(f) {
    return {
      url: f._izvor || '',
      credit: f.credit || '',
      license: f.license || '',
      title: f.title || '',
      fid: f.fid
    };
  }

  function mergeIntoPrimary(primary, other) {
    var seen = {};
    (primary._sources || []).forEach(function (src) {
      if (src.url) seen[src.url] = 1;
    });
    if (primary._izvor) seen[primary._izvor] = 1;
    function add(f) {
      var e = sourceEntry(f);
      if (!e.url || seen[e.url]) return;
      seen[e.url] = 1;
      primary._sources.push(e);
    }
    add(other);
    (other._sources || []).forEach(function (src) {
      if (!src.url || seen[src.url]) return;
      seen[src.url] = 1;
      primary._sources.push(src);
    });
    other._dupHide = true;
    other._galleryHide = true;
  }

  function foldKey(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[„""']/g, '');
  }

  /* Samo poznati predmeti (i eksplicitni višestruki snimci istog).
   * Generički stem naslova („Antropomorfna figurina…”) se NE spaja —
   * to je ranije sakrivalo različite predmete i smanjivalo galeriju. */
  function objectKey(f) {
    if (f.objectKey) return String(f.objectKey);
    var blob = foldKey([f.title, f.commons, f.img, f.srcUrl].filter(Boolean).join(' '));
    var site = f._site && f._site.id;

    if (site === 'lep-001') {
      if (/praroditeljka|foremother/.test(blob)) return 'praroditeljka';
      if (/lepenski.?vir.?head|ribljim? ustima|head underexposed|muzej.?14/.test(blob)) {
        return 'praroditeljka';
      }
      if (/kamena skulptura.*postavka muzeja|lepenski_vir_sculpture_[12]/.test(blob)) {
        return 'praroditeljka';
      }
    }
    if (/vidovdanka|lady of vinca|gospa od vin/.test(blob)) return 'vidovdanka';

    /* Višestruki snimci istog predmeta ostaju odvojeni u galeriji (više slika);
     * isti Commons fajl i dalje spaja mediaKey. */
    return null;
  }

  function mergeByKey(getKey, scopeSites) {
    scopeSites.forEach(function (s) {
      var byKey = {};
      s._finds.forEach(function (f) {
        if (f._dupHide) return;
        var k = getKey(f);
        if (!k) return;
        var full = (typeof k === 'string' && k.indexOf('::') >= 0) ? k : (s.id + '::' + k);
        if (!byKey[full]) {
          byKey[full] = f;
          return;
        }
        var cur = byKey[full];
        if (mediaRank(f) > mediaRank(cur)) {
          mergeIntoPrimary(f, cur);
          byKey[full] = f;
        } else {
          mergeIntoPrimary(cur, f);
        }
      });
    });
  }

  // Unutar nalazišta: isti Commons/fajl, zatim isti predmet.
  mergeByKey(mediaKey, ALL);
  mergeByKey(objectKey, ALL);

  ALL.forEach(function (s) {
    s._findsVisible = s._finds.filter(function (f) { return !f._dupHide; });
    s._slike = s._findsVisible.filter(function (f) { return f._mala; });
  });

  /* Galerija: samo artefakti — ne medalje, marke, mostovi, pejzaži, razglednice. */
  (function () {
    var NON = /medalie|medal\b|medaille|numismatic|frimärke|filatel|postage|\bstamp\b|posta\b|po[sș]tal|carte\s*po|postcard|cartipostale|br[uü]cke|\bbridge\b|podul?\b|podului|inaugur|peisaj|landscape|überschwemm|flood|autostrad|carol\s*i\b|gruppe\s+davor|donaubrück|weitsicht|ofi[tț]er|batalion|planul\s+situa|ciment|pavilion|strada\s+din|pia[tț][aă]\s+din|dunărea\s+la|^cernavod[aă]$/i;
    var OBJ = /figur|idol|statuet|antropomorf|zoomorf|sculpt|skulptur|praroditel|foremother|thinker|mislilac|g[aâ]nditor|sitting\s*woman|hyjnesh|boginj|vidovdank|ceramic|kerami|pottery|vessel|vas\b|posud|zdela|altar|tablet|pintadera|prosopomorf|poklopac|clay|artefact|artifact|plastik|amulet|sekir|\baxe\b|ornament|golubic|\bdove\b|\bbull\b|bitronconic|castron|disc\s+ornamental|p[aă]m[aâ]nt\s+ars/i;
    var SITE = /arheološko\s+nalazište|excavation|nalazište|aerial|lokalitet|lepenski\s+vir\s*\(?\s*\d|reconstruction|reenacting|kućica/i;
    ALL.forEach(function (s) {
      s._finds.forEach(function (f) {
        if (f._galleryHide) return;
        var title = String(f.title || '');
        var blob = [title, f.commons || '', f.img || '', f.europeanaId || ''].join(' ');
        if (NON.test(title) || NON.test(blob)) {
          f._galleryHide = true;
          return;
        }
        if (/cartipostale|\/postcards?\//i.test(blob)) {
          f._galleryHide = true;
          return;
        }
        if (SITE.test(blob) && !OBJ.test(title) && !OBJ.test(String(f.commons || ''))) {
          f._galleryHide = true;
          return;
        }
        if (/^(lepenski\s+vir|star[cč]evo|cucuteni|vin[cč]a|hamangia|cernavod[aă])[\s\d\-_()]*$/i.test(title.trim())) {
          f._galleryHide = true;
        }
      });
    });
  })();

  // Globalno: isti medij na više nalazišta — jedna kartica u galeriji.
  (function () {
    var byKey = {};
    ALL.forEach(function (s) {
      s._finds.forEach(function (f) {
        if (f._dupHide) return;
        var k = mediaKey(f);
        if (!k) return;
        if (!byKey[k]) {
          byKey[k] = f;
          return;
        }
        var cur = byKey[k];
        var winner = mediaRank(f) > mediaRank(cur) ? f : cur;
        var loser = winner === f ? cur : f;
        byKey[k] = winner;
        loser._galleryHide = true;
        var url = loser._izvor;
        if (url) {
          var seen = {};
          if (winner._izvor) seen[winner._izvor] = 1;
          (winner._sources || []).forEach(function (src) {
            if (src.url) seen[src.url] = 1;
          });
          if (!seen[url]) {
            winner._sources.push(sourceEntry(loser));
          }
        }
      });
    });
  })();

  // Globalno po poznatom predmetu (npr. Vidovdanka na više zapisa).
  (function () {
    var byKey = {};
    ALL.forEach(function (s) {
      s._finds.forEach(function (f) {
        if (f._dupHide || f._galleryHide) return;
        var k = objectKey(f);
        if (!k || k.indexOf('stem:') === 0) return;
        if (!byKey[k]) {
          byKey[k] = f;
          return;
        }
        var cur = byKey[k];
        var winner = mediaRank(f) > mediaRank(cur) ? f : cur;
        var loser = winner === f ? cur : f;
        byKey[k] = winner;
        loser._galleryHide = true;
        if (loser._izvor) {
          var seen = {};
          if (winner._izvor) seen[winner._izvor] = 1;
          (winner._sources || []).forEach(function (src) {
            if (src.url) seen[src.url] = 1;
          });
          if (!seen[loser._izvor]) winner._sources.push(sourceEntry(loser));
        }
      });
    });
  })();

  // Filter grupiše po normalizovanoj državi (v. META.countryGroups); prikaz,
  // tabela i izvoz i dalje čitaju izvorno polje `country`.
  ALL.forEach(function (s) { s._drzava = META.countryGroups[s.country] || s.country; });

  function band(n) {
    for (var i = 0; i < META.nfigBands.length; i++) {
      if (n <= META.nfigBands[i].max) return META.nfigBands[i];
    }
    return META.nfigBands[META.nfigBands.length - 1];
  }

  /* Godine su u bazi negativni brojevi, jer se samo tako mogu porediti i
     sortirati; u prikazu se okreću u uobičajen zapis. */
  function opseg(a, b) { return t('bce', { a: Math.abs(a), b: Math.abs(b) }); }

  var state = {
    q: '',
    culture: new Set(), sitetype: new Set(), findtype: new Set(),
    country: new Set(), museum: new Set(),
    from: META.span.from, to: META.span.to,
    onlyImg: false,
    onlyFinds: false,
    showSites: true,
    showMuseums: true,
    filtered: ALL
  };

  /* ============================ MAPA ============================ */

  /* MapLibre GL preko js/map-gl.js (zajednički modul sa srb.do.rs). Biblioteka
     se učitava tek kad se prvi put otvori karta (showView → mapa.ensure()), pa
     galerija, tabele i statistika ne plaćaju njenu težinu. Tačke su jedan
     GeoJSON izvor sa ugrađenim klasterovanjem; filteri samo zamenjuju podatke
     (setData), slojevi se ne prave ponovo. */

  var siteById = {};
  ALL.forEach(function (s) { siteById[s.id] = s; });
  var MUSEUMS = window.VINCA_MUSEUMS || [];
  var museumById = {};
  MUSEUMS.forEach(function (m) { museumById[m.id] = m; });

  function jezikKarte() {
    return I18N && I18N.localeCode ? I18N.localeCode() : 'sr-cyr';
  }

  /* Podloga prati temu sajta: tamna istorijska uz tamnu, svetla uz svetlu.
     Korisnik i dalje može da izabere bilo koju drugu u filterima. */
  function podlogaTeme() {
    return document.documentElement.getAttribute('data-theme') === 'light'
      ? 'light-historic' : 'dark-historic';
  }
  $('#basemap').value = podlogaTeme();

  var mapa = window.MapGL.create({
    container: 'map',
    center: [20.8, 44.6],
    zoom: 6,
    minZoom: 2,
    basemap: $('#basemap').value || 'dark-historic',
    stylesBase: 'styles/',
    labelLang: jezikKarte(),
    sets: [
      { id: 'museums', cluster: false,
        tooltip: function (id) { return museumTipHtml(museumById[id]); },
        onClick: function (id) { museumKlik(museumById[id]); },
        stackLabel: function (id) {
          var m = museumById[id];
          return { name: m.name, color: '#62c3e8', sub: zemlja(m.country) || m.country || '' };
        } },
      { id: 'sites', cluster: true, clusterRadius: 40, clusterMaxZoom: 8,
        tooltip: function (id) { return tipHtml(siteById[id]); },
        onClick: function (id) { openDetail(siteById[id]); },
        stackLabel: function (id) {
          var s = siteById[id];
          return { name: s.name, color: pinColor(s), sub: META.cultures[s.culture].short + ' · ' + stShort(s.sitetype) };
        } }
    ],
    text: {
      stack: function (n) { return t('map.stack', { n: n }); },
      stackHint: function (n) { return t('map.stack_hint', { n: n }); },
      failed: t('map.failed')
    }
  });
  window.VINCA_MAP = mapa;

  $('#basemap').addEventListener('change', function (e) { mapa.setBasemap(e.target.value); });
  /* Ako OpenFreeMap ne odgovori, modul sam prelazi na rasterski OSM; izbor to prati. */
  mapa.on('basemap', function (e) { $('#basemap').value = e.key; });
  $('#hillshade').addEventListener('change', function (e) { mapa.setHillshade(e.target.checked); });
  /* Slika koja ne može da se učita (spoljni server ne radi, format koji
   * pregledač ne prikazuje) ne sme da ostavi alt tekst preko kartice:
   * zamenjuje se istim okvirom kao predmet bez slike. Događaj error ne
   * putuje naviše, pa se hvata u fazi hvatanja. */
  document.addEventListener('error', function (e) {
    var im = e.target;
    if (!im || im.tagName !== 'IMG' || !im.parentNode || !im.parentNode.classList ||
        !im.parentNode.classList.contains('gal-card')) return;
    var d = document.createElement('div');
    d.className = 'noimg';
    d.innerHTML = '<span class="noimg-label">' + t('gal.noimg') + '</span>';
    im.parentNode.replaceChild(d, im);
  }, true);

  document.addEventListener('vinca:theme', function () {
    var cur = $('#basemap').value;
    if (cur === 'dark-historic' || cur === 'light-historic') {
      var next = podlogaTeme();
      if (next !== cur) { $('#basemap').value = next; mapa.setBasemap(next); }
    }
    if (window.VINCA_STATS && $('#view-stats').classList.contains('active')) {
      try { window.VINCA_STATS.destroy(); window.VINCA_STATS.render(state.filtered, true); } catch (err) { /* ignore */ }
    }
  });

  function dms(v, isLat) {
    var hemi = isLat ? (v >= 0 ? 'N' : 'S') : (v >= 0 ? 'E' : 'W');
    // Zaokruživanje na desetinke sekunde ide pre prenosa, da 0.3° nikad ne
    // ispadne kao 17'60.0".
    var total = Math.round(Math.abs(v) * 36000) / 10;
    var d = Math.floor(total / 3600);
    var m = Math.floor((total - d * 3600) / 60);
    var s = total - d * 3600 - m * 60;
    return d + '°' + String(m).padStart(2, '0') + "'" + s.toFixed(1).padStart(4, '0') + '"' + hemi;
  }
  function coordText(s) { return s.lat.toFixed(4) + ', ' + s.lon.toFixed(4); }

  // Boja nosi kulturu, veličina obim zbirke, a šupalj marker označava
  // nalazište bez ijedne objavljene figurine — tri ose odjednom.
  function pinColor(s) { return META.cultures[s.culture].color; }
  function pinSize(s) { return band(s.nfig).size; }

  /* Oblik nosi tip nalazišta, kao ranije CSS klase .pin.{tip}. */
  var OBLIK = {
    naselje: 'circle', tel: 'triangle', nekropola: 'diamond', pecina: 'halfdisc',
    svetiliste: 'star', ostava: 'square', zbirka: 'dashedsq'
  };

  function siteFeature(s) {
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [s.lon, s.lat] },
      properties: {
        id: s.id,
        shape: OBLIK[s.sitetype] || 'circle',
        color: pinColor(s),
        hollow: !s.nfig,
        size: pinSize(s)
      }
    };
  }

  function tipHtml(s) {
    var cu = META.cultures[s.culture], bd = band(s.nfig);
    var prva = s._slike[0];
    return (prva ? '<img class="t-thumb" src="' + esc(prva._mala) + '" alt="" loading="lazy">' : '') +
      '<div class="t-name" data-lat>' + esc(s.name) + '</div>' +
      '<div class="t-modern" data-lat>' + esc(cu.short) + ' · ' + esc(s.phase) + '</div>' +
      '<div class="t-meta">' +
        '<b>' + META.sitetypes[s.sitetype].icon + ' ' + esc(stShort(s.sitetype)) + '</b>' +
        ' · <span style="color:' + cu.color + '">' + esc(culLabel(s.culture)) + '</span><br>' +
        esc(zemlja(s.country)) + (s.region ? ' — ' + esc(s.region) : '') + '<br>' +
        t('tip.duration') + opseg(s.from, s.to) + '<br>' +
        t('tip.finds') + '<b>' + (s._findsVisible || s._finds).length + '</b>' +
        (s._slike.length ? t('tip.with_image') + '<b>' + s._slike.length + '</b>' : '') +
      '</div>' +
      '<div class="t-coord">' + coordText(s) + '  ·  ' + dms(s.lat, true) + ' ' + dms(s.lon, false) + '</div>' +
      '<div class="t-badge" style="background:' + bd.color + '22;color:' + bd.color + ';border:1px solid ' + bd.color + '55">' +
        esc(bandLabel(bd)) + '</div>' +
      '<div class="t-cta">' + t('tip.cta') + '</div>';
  }

  var featureIndex = {};
  ALL.forEach(function (s) { featureIndex[s.id] = siteFeature(s); });

  /* ============================ MUZEJI (sloj) ============================ */

  /* Muzeji su poseban skup tačaka ispod nalazišta (prvi u `sets`), bez klastera. */
  /* Filter muzeja postavljen klikom na marker — briše se kad se zatvori panel. */
  var museumFilterFromMap = false;

  function museumTipHtml(m) {
    var nalazista = sitesForMuseum(m);
    var predmeti = findsForMuseum(m);
    var byCul = nfigByCultureForMuseum(m, nalazista);
    var figurina = byCul.reduce(function (a, x) { return a + x.n; }, 0);
    var culLine = byCul.map(function (c) {
      return '<span style="color:' + c.color + '">' + esc(c.short) + '</span>&nbsp;<b>' + c.n + '</b>';
    }).join(' · ');
    return '<div class="t-name" data-lat>' + esc(m.name) + '</div>' +
      (m.country ? '<div class="t-modern" data-lat>' + esc(zemlja(m.country) || m.country) + '</div>' : '') +
      '<div class="t-meta">' + t('museum.tip.sites') + '<b>' + nalazista.length + '</b></div>' +
      (figurina
        ? '<div class="t-meta">' + t('museum.tip.nfig') + '<b>' + figurina + '</b></div>' +
          (culLine ? '<div class="t-meta t-cul-split">' + culLine + '</div>' : '')
        : '') +
      (predmeti.length
        ? '<div class="t-meta">' + t('museum.tip.finds') + '<b>' + predmeti.length + '</b></div>'
        : '') +
      '<div class="t-coord">' + m.lat.toFixed(4) + ', ' + m.lon.toFixed(4) + '</div>' +
      '<div class="t-cta">' + t('museum.tip.cta') + '</div>';
  }

  function museumFeature(m) {
    var active = state.museum.size > 0 && museumMatchesFilter(m);
    return {
      type: 'Feature',
      geometry: { type: 'Point', coordinates: [m.lon, m.lat] },
      properties: {
        id: m.id,
        shape: active ? 'museum-active' : 'museum',
        color: active ? '#8ad6f0' : '#62c3e8',
        size: 11,
        opacity: state.museum.size && !active ? 0.35 : 1
      }
    };
  }

  function museumMatchesFilter(m) {
    if (!state.museum.size) return true;
    var hit = false;
    state.museum.forEach(function (sel) {
      if (m.name === sel || (m.aliases && m.aliases.indexOf(sel) >= 0)) hit = true;
    });
    return hit;
  }

  function filterSitesByMuseum(name) {
    var sel = padajuci.museum;
    state.museum.clear();
    state.museum.add(name);
    if (sel) sel.value = name;
    apply();
  }

  function clearMuseumMapFilter() {
    if (!museumFilterFromMap) return;
    museumFilterFromMap = false;
    state.museum.clear();
    var sel = padajuci.museum;
    if (sel) sel.value = '';
    apply();
  }

  function museumKlik(m) {
    var canon = m.name;
    if (m.aliases && m.aliases.length) {
      /* Prefer alias that exists in the museum select options. */
      var sel = padajuci.museum;
      if (sel) {
        for (var i = 0; i < m.aliases.length; i++) {
          if ([].some.call(sel.options, function (o) { return o.value === m.aliases[i]; })) {
            canon = m.aliases[i];
            break;
          }
        }
      }
    }
    openMuseumDetail(m);
    museumFilterFromMap = true;
    filterSitesByMuseum(canon);
  }

  function syncMuseumLayer() {
    var show = $('#f-show-museums');
    if (show) show.checked = state.showMuseums;
    mapa.setVisible('museums', state.showMuseums);
    mapa.setPoints('museums', MUSEUMS.map(museumFeature));
  }

  function syncSiteLayer() {
    mapa.setVisible('sites', state.showSites);
  }

  if ($('#f-show-museums')) {
    $('#f-show-museums').addEventListener('change', function (e) {
      state.showMuseums = e.target.checked;
      apply();
    });
  }

  /* ============================ PREDMETI ============================ */

  function findSourcesHtml(f) {
    var urls = {};
    var rows = [];
    function add(url, credit, license) {
      if (!url || urls[url]) return;
      urls[url] = 1;
      var meta = [credit, license].filter(Boolean).join(' · ');
      rows.push(
        '<li><a href="' + esc(url) + '" target="_blank" rel="noopener" data-lat>' +
          esc(url.replace(/^https?:\/\/(www\.)?/, '').slice(0, 56)) +
          (url.length > 56 ? '…' : '') + '</a>' +
          (meta ? '<span class="fsrc-meta" data-lat> — ' + esc(meta) + '</span>' : '') + '</li>'
      );
    }
    add(f._izvor, f.credit, f.license);
    (f._sources || []).forEach(function (src) {
      add(src.url, src.credit, src.license);
    });
    if (rows.length < 2) return '';
    return '<div class="fsrc"><div class="fsrc-label">' + t('detail.image_sources') + '</div><ul>' +
      rows.join('') + '</ul></div>';
  }

  function findCard(f, klasa, opts) {
    opts = opts || {};
    var ft = META.findtypes[f.type] || { label: f.type, icon: '·' };
    var tip = ftLabel(f.type);
    var slika = f._mala
      ? '<img src="' + esc(f._mala) + '" alt="' + esc(f.title) + '" loading="lazy">'
      : '<div class="noimg">' + ft.icon + '</div>';
    var mere = [f.material, f.h ? f.h + ' cm' : ''].filter(Boolean).join(' · ');
    var kontekst = opts.fromMuseum
      ? (f._site ? '<br><span data-lat>' + esc(f._site.name) + '</span>' : '')
      : (f.museum ? '<br><span data-lat>' + esc(f.museum) + '</span>' : '');
    return '<div class="' + klasa + '" data-fid="' + esc(f.fid) + '" data-site="' + esc(f._site.id) + '">' +
      slika +
      '<div class="fmeta">' +
        '<div class="ftitle" data-lat>' + esc(f.title) + '</div>' +
        '<div class="fsub">' + ft.icon + ' ' + esc(tip.toLowerCase()) +
          (mere ? '<br>' + esc(mere) : '') +
          (f.dating ? '<br><span data-lat>' + esc(f.dating) + '</span>' : '') +
          kontekst +
          (f.inv ? ' <span data-lat>' + esc(f.inv) + '</span>' : '') + '</div>' +
        '<div class="flic">' + (f._free
          ? '<span data-lat>' + esc(f.credit) + ' · ' + esc(f.license) + '</span>'
          : t('find.protected')) + '</div>' +
        findSourcesHtml(f) +
      '</div></div>';
  }

  function nadjiPredmet(siteId, fid) {
    var s = ALL.find(function (x) { return x.id === siteId; });
    if (!s) return null;
    return s._finds.find(function (f) { return f.fid === fid; }) || null;
  }

  /* ============================ LIGHTBOX ============================ */

  function otvoriSliku(f) {
    if (!f) return;
    var tip = ftLabel(f.type);
    var mere = [f.material, f.h ? t('lightbox.height', { h: f.h }) : ''].filter(Boolean).join(' · ');
    $('#lightbox-img').src = f._puna || '';
    $('#lightbox-img').alt = f.title;
    $('#lightbox-img').style.display = f._puna ? '' : 'none';
    $('#lightbox-cap').innerHTML =
      '<strong data-lat>' + esc(f.title) + '</strong><br>' +
      esc(tip) + (mere ? ' · ' + esc(mere) : '') +
      (f.dating ? ' · <span data-lat>' + esc(f.dating) + '</span>' : '') + '<br>' +
      '<span data-lat>' + esc(f._site.name) + '</span>, ' + esc(zemlja(f._site.country)) +
      (f.museum ? ' · <span data-lat>' + esc(f.museum) + '</span>' : '') +
      (f.inv ? ' <span data-lat>' + esc(f.inv) + '</span>' : '') + '<br>' +
      t('lightbox.foto') + '<span data-lat>' + esc(f.credit) + '</span>' + t('lightbox.license') +
      '<span data-lat>' + esc(f.license) + '</span>' +
      (f._izvor ? ' · <a href="' + esc(f._izvor) + '" target="_blank" rel="noopener">' + t('lightbox.source') + '</a>' : '');
    $('#lightbox').hidden = false;
  }
  function zatvoriSliku() { $('#lightbox').hidden = true; $('#lightbox-img').src = ''; }

  $('#lightbox-close').addEventListener('click', zatvoriSliku);
  $('#lightbox').addEventListener('click', function (e) {
    if (e.target === $('#lightbox') || e.target.tagName === 'FIGURE') zatvoriSliku();
  });

  /* ============================ DETALJ ============================ */

  var otvoreno = null;
  var otvorenoMuzej = null;

  function museumNames(m) {
    var names = {};
    names[m.name] = 1;
    (m.aliases || []).forEach(function (a) { if (a) names[a] = 1; });
    return names;
  }

  function findsForMuseum(m) {
    var names = museumNames(m);
    var out = [];
    ALL.forEach(function (s) {
      (s._findsVisible || s._finds).forEach(function (f) {
        if (f.museum && names[f.museum]) out.push(f);
      });
    });
    out.sort(function (a, b) {
      return (b._mala ? 1 : 0) - (a._mala ? 1 : 0) ||
        culOrder(a._site.culture) - culOrder(b._site.culture) ||
        a._site.name.localeCompare(b._site.name, 'sr') ||
        String(a.fid).localeCompare(String(b.fid));
    });
    return out;
  }

  function sitesForMuseum(m) {
    var names = museumNames(m);
    return ALL.filter(function (s) {
      return (s.museum || []).some(function (name) { return names[name]; });
    }).sort(function (a, b) {
      return culOrder(a.culture) - culOrder(b.culture) ||
        a.name.localeCompare(b.name, 'sr');
    });
  }

  /* Obim zbirke (nfig) po nalazištima koja navode ovaj muzej — uključuje i
     građu koja nije izdvojena kao pojedinačni katalogski predmet. Kad nalazište
     deli građu na više ustanova, udeo nije poznat pa se nfig deli ravnomerno. */
  function nfigShareForSite(s, names) {
    if (!s.nfig) return 0;
    var museums = s.museum || [];
    var hit = 0;
    museums.forEach(function (name) { if (names[name]) hit++; });
    if (!hit) return 0;
    if (museums.length <= 1) return s.nfig;
    return Math.max(1, Math.round(s.nfig * hit / museums.length));
  }

  function nfigByCultureForMuseum(m, nalazista) {
    var names = museumNames(m);
    var list = nalazista || sitesForMuseum(m);
    var by = {};
    list.forEach(function (s) {
      var share = nfigShareForSite(s, names);
      if (!share) return;
      by[s.culture] = (by[s.culture] || 0) + share;
    });
    return CUL_KEYS.filter(function (k) { return by[k]; }).map(function (k) {
      var cu = META.cultures[k];
      return { key: k, n: by[k], color: cu.color, short: cu.short, label: culLabel(k) };
    });
  }

  function nfigForMuseum(m, nalazista) {
    return nfigByCultureForMuseum(m, nalazista).reduce(function (a, x) { return a + x.n; }, 0);
  }

  function museumCultureSplitHtml(byCul) {
    if (!byCul.length) return '';
    return '<div class="d-section-title">' + t('detail.museum_by_culture') + '</div>' +
      '<ul class="d-cul-split">' + byCul.map(function (c) {
        return '<li>' +
          '<span class="dot" style="background:' + c.color + '"></span>' +
          '<span data-lat>' + esc(c.label) + '</span>' +
          '<b style="color:' + c.color + '">' + c.n + '</b>' +
          '</li>';
      }).join('') + '</ul>';
  }

  function openDetail(s) {
    otvoreno = s;
    otvorenoMuzej = null;
    var cu = META.cultures[s.culture], st = META.sitetypes[s.sitetype], bd = band(s.nfig);
    var wikiQ = encodeURIComponent(s.name.replace(/\s*\(.*?\)\s*/g, '').split('—')[0].trim());
    var html =
      '<span class="d-culture" data-lat style="color:' + cu.color + ';border-color:' + cu.color + '66">' +
        esc(cu.short) + ' · ' + esc(s.phase) + '</span>' +
      '<h2 data-lat>' + esc(s.name) + '</h2>' +
      (s.local ? '<div class="d-local" data-lat>' + esc(s.local) + '</div>' : '') +
      '<div class="d-badges">' +
        '<span class="d-badge" style="background:' + cu.color + '22;color:' + cu.color + ';border:1px solid ' + cu.color + '55">' + esc(culLabel(s.culture)) + '</span>' +
        '<span class="d-badge" style="background:' + bd.color + '22;color:' + bd.color + ';border:1px solid ' + bd.color + '55">' + esc(bandLabel(bd)) + '</span>' +
        '<span class="d-badge" style="background:#ffffff10;color:var(--fg-dim);border:1px solid var(--line)">' + esc(stShort(s.sitetype)) + '</span>' +
        '<span class="d-badge" style="background:#ffffff10;color:var(--fg-dim);border:1px solid var(--line)">' + esc(confTxt(s.conf)) + '</span>' +
      '</div>' +
      (s._findsVisible && s._findsVisible.length
        ? '<div class="d-section-title">' + t('detail.finds', { n: s._findsVisible.length }) + '</div>' +
          '<div class="finds">' + s._findsVisible.map(function (f) { return findCard(f, 'find'); }).join('') + '</div>'
        : '') +
      '<div class="d-section-title">' + t('detail.collection') + '</div>' +
      '<p class="d-desc">' + esc(katalogTekst(s, 'desc')) + '</p>' +
      '<dl class="d-grid">' +
        '<dt>' + t('detail.culture') + '</dt><dd>' + esc(culLabel(s.culture)) + '<br><span data-lat style="color:var(--fg-dim)">' + esc(s.phase) + '</span></dd>' +
        '<dt>' + t('detail.duration') + '</dt><dd>' + opseg(s.from, s.to) + '</dd>' +
        '<dt>' + t('detail.sitetype') + '</dt><dd>' + st.icon + ' ' + esc(stLabel(s.sitetype)) + '</dd>' +
        '<dt>' + t('detail.location') + '</dt><dd>' + esc(zemlja(s.country)) + (s.region ? '<br><span style="color:var(--fg-dim)">' + esc(s.region) + '</span>' : '') + '</dd>' +
        '<dt>' + t('detail.coords') + '</dt><dd class="d-coord">' + coordText(s) + '<br>' + dms(s.lat, true) + ' &nbsp; ' + dms(s.lon, false) + '</dd>' +
        '<dt>' + t('detail.digs') + '</dt><dd data-lat>' + esc(katalogTekst(s, 'digs')) + '</dd>' +
        '<dt>' + t('detail.museum') + '</dt><dd data-lat>' + esc(s.museum.join('; ')) + '</dd>' +
        '<dt>' + t('detail.nfig') + '</dt><dd>' + (s.nfig ? t('detail.nfig_n', { n: s.nfig }) : t('detail.nfig_none')) + '</dd>' +
      '</dl>' +
      '<div class="d-section-title">' + t('detail.sources') + '</div>' +
      '<ul class="d-src" data-lat>' + s.src.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>' +
      '<div class="d-links">' +
        '<a href="https://www.openstreetmap.org/?mlat=' + s.lat + '&mlon=' + s.lon + '#map=13/' + s.lat + '/' + s.lon + '" target="_blank" rel="noopener" data-lat>OpenStreetMap</a>' +
        '<a href="https://www.google.com/maps/search/?api=1&query=' + s.lat + ',' + s.lon + '" target="_blank" rel="noopener" data-lat>Google Maps</a>' +
        (s.wiki
          ? '<a href="' + esc(s.wiki) + '" target="_blank" rel="noopener">' + t('detail.wiki') + '</a>'
          : '<a href="https://sr.wikipedia.org/w/index.php?search=' + wikiQ + '" target="_blank" rel="noopener">' + t('detail.wiki') + '</a>') +
      '</div>';

    $('#detail-body').innerHTML = html;
    $('#detail').classList.add('open');
  }

  function openMuseumDetail(m) {
    otvoreno = null;
    otvorenoMuzej = m;
    var nalazista = sitesForMuseum(m);
    var predmeti = findsForMuseum(m);
    var byCul = nfigByCultureForMuseum(m, nalazista);
    var figurina = byCul.reduce(function (a, x) { return a + x.n; }, 0);
    var saSlikom = predmeti.filter(function (f) { return f._mala; }).length;
    var wikiQ = encodeURIComponent(m.name.replace(/\s*\(.*?\)\s*/g, '').split('—')[0].trim());
    var html =
      '<span class="d-culture" data-lat style="color:var(--museum);border-color:rgba(98,195,232,.4)">' +
        esc(t('detail.museum_badge')) + '</span>' +
      '<h2 data-lat>' + esc(m.name) + '</h2>' +
      (m.country ? '<div class="d-local" data-lat>' + esc(zemlja(m.country) || m.country) + '</div>' : '') +
      '<div class="d-badges">' +
        '<span class="d-badge" style="background:rgba(98,195,232,.14);color:var(--museum);border:1px solid rgba(98,195,232,.35)">' +
          t('detail.museum_sites_n', { n: nalazista.length }) + '</span>' +
        (figurina
          ? '<span class="d-badge" style="background:rgba(201,162,39,.14);color:var(--accent);border:1px solid rgba(201,162,39,.35)">' +
              t('detail.museum_nfig_n', { n: figurina }) + '</span>'
          : '') +
        '<span class="d-badge" style="background:#ffffff10;color:var(--fg-dim);border:1px solid var(--line)">' +
          t('detail.museum_finds_n', { n: predmeti.length }) + '</span>' +
        (saSlikom
          ? '<span class="d-badge" style="background:#ffffff10;color:var(--fg-dim);border:1px solid var(--line)">' +
              t('detail.museum_images_n', { n: saSlikom }) + '</span>'
          : '') +
        (m.conf
          ? '<span class="d-badge" style="background:#ffffff10;color:var(--fg-dim);border:1px solid var(--line)">' +
              esc(confTxt(m.conf)) + '</span>'
          : '') +
      '</div>' +
      (figurina
        ? '<p class="d-desc" style="color:var(--fg-dim)">' + t('detail.museum_nfig_note', { n: figurina }) + '</p>'
        : '') +
      museumCultureSplitHtml(byCul) +
      (predmeti.length
        ? '<div class="d-section-title">' + t('detail.finds', { n: predmeti.length }) + '</div>' +
          '<div class="finds">' + predmeti.map(function (f) {
            return findCard(f, 'find', { fromMuseum: true });
          }).join('') + '</div>'
        : '<p class="d-desc" style="color:var(--fg-dim)">' + t('detail.museum_finds_empty') + '</p>') +
      (nalazista.length
        ? '<div class="d-section-title">' + t('detail.museum_sites', { n: nalazista.length }) + '</div>' +
          '<ul class="d-src d-museum-sites">' + nalazista.map(function (s) {
            var cu = META.cultures[s.culture];
            var nfigTxt = s.nfig
              ? '<span class="d-site-nfig">' + t('detail.museum_site_nfig', { n: s.nfig }) + '</span>'
              : '';
            return '<li><button type="button" class="d-site-link" data-open-site="' + esc(s.id) + '">' +
              '<span class="dot" style="background:' + cu.color + '"></span>' +
              '<span data-lat>' + esc(s.name) + '</span>' +
              '<span class="d-site-meta">' + esc(culLabel(s.culture)) + nfigTxt + '</span>' +
              '</button></li>';
          }).join('') + '</ul>'
        : '') +
      '<dl class="d-grid">' +
        '<dt>' + t('detail.location') + '</dt><dd data-lat>' + esc(zemlja(m.country) || m.country || '—') + '</dd>' +
        '<dt>' + t('detail.coords') + '</dt><dd class="d-coord">' +
          m.lat.toFixed(5) + ', ' + m.lon.toFixed(5) + '<br>' +
          dms(m.lat, true) + ' &nbsp; ' + dms(m.lon, false) + '</dd>' +
        '<dt>' + t('detail.nfig') + '</dt><dd>' +
          (figurina ? t('detail.nfig_n', { n: figurina }) : t('detail.nfig_none')) + '</dd>' +
      '</dl>' +
      '<div class="d-links">' +
        '<a href="https://www.openstreetmap.org/?mlat=' + m.lat + '&mlon=' + m.lon + '#map=15/' + m.lat + '/' + m.lon + '" target="_blank" rel="noopener" data-lat>OpenStreetMap</a>' +
        '<a href="https://www.google.com/maps/search/?api=1&query=' + m.lat + ',' + m.lon + '" target="_blank" rel="noopener" data-lat>Google Maps</a>' +
        '<a href="https://www.google.com/search?q=' + wikiQ + '" target="_blank" rel="noopener">' + t('detail.wiki') + '</a>' +
      '</div>';

    $('#detail-body').innerHTML = html;
    $('#detail').classList.add('open');
  }

  function closeDetail() {
    var clearMuzej = museumFilterFromMap;
    $('#detail').classList.remove('open');
    otvoreno = null;
    otvorenoMuzej = null;
    if (clearMuzej) clearMuseumMapFilter();
  }

  $('#detail-close').addEventListener('click', closeDetail);
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (!$('#lightbox').hidden) { zatvoriSliku(); return; }
    if ($('#detail').classList.contains('open')) closeDetail();
  });
  $('#detail-body').addEventListener('click', function (e) {
    if (e.target.closest('a')) return;
    var siteBtn = e.target.closest('[data-open-site]');
    if (siteBtn) {
      var site = ALL.find(function (x) { return x.id === siteBtn.getAttribute('data-open-site'); });
      if (site) openDetail(site);
      return;
    }
    var k = e.target.closest('.find');
    if (k) otvoriSliku(nadjiPredmet(k.dataset.site, k.dataset.fid));
  });

  /* ============================ FILTERI ============================ */

  function facet(key) {
    var counts = {};
    ALL.forEach(function (s) { counts[s[key]] = (counts[s[key]] || 0) + 1; });
    return counts;
  }
  // Muzeji i tipovi predmeta su višestruki po nalazištu, pa se ne mogu
  // prebrojati kao obično polje.
  function facetList(fn) {
    var counts = {};
    ALL.forEach(function (s) {
      var vidjeno = {};
      fn(s).forEach(function (v) {
        if (!v || vidjeno[v]) return;
        vidjeno[v] = 1;
        counts[v] = (counts[v] || 0) + 1;
      });
    });
    return counts;
  }

  var dugmad = {};
  var padajuci = {};

  function buildChips(containerId, key, entries) {
    var el = $(containerId);
    el.innerHTML = entries.map(function (e) {
      return '<span class="chip" data-key="' + key + '" data-val="' + esc(e.val) + '"' +
        (e.lat ? ' data-lat' : '') +
        (e.title ? ' title="' + esc(e.title) + '"' : '') + '>' +
        (e.iso ? '<img class="flag" src="https://flagcdn.com/w40/' + e.iso + '.png" width="16" height="12" alt="" loading="lazy" decoding="async">' : '') +
        (e.color ? '<span class="dot" style="background:' + e.color + '"></span>' : '') +
        esc(e.label) + ' <span class="n">' + e.n + '</span></span>';
    }).join('');
    dugmad[key] = [].slice.call(el.querySelectorAll('.chip'));
    el.addEventListener('click', function (ev) {
      var chip = ev.target.closest('.chip');
      if (!chip || chip.classList.contains('off')) return;
      var v = chip.dataset.val, set = state[key];
      if (set.has(v)) set.delete(v); else set.add(v);
      chip.classList.toggle('on');
      apply();
    });
  }

  function buildSelect(selId, key, entries) {
    var el = $(selId);
    if (!el) return;
    padajuci[key] = el;
    el.innerHTML = '<option value="">' + esc(t('filter.all')) + '</option>' +
      entries.map(function (e) {
        return '<option value="' + esc(e.val) + '" data-label="' + esc(e.label) + '"' +
          (e.n ? '' : ' disabled') + '>' +
          esc(e.label) + ' (' + e.n + ')</option>';
      }).join('');
    el.addEventListener('change', function () {
      state[key].clear();
      if (el.value) state[key].add(el.value);
      apply();
    });
  }

  function ispisiOpciju(opt, n) {
    var base = opt.getAttribute('data-label') || opt.value;
    opt.textContent = base + ' (' + n + ')';
    /* Izabrana opcija ostaje dostupna da korisnik može da je poništi. */
    opt.disabled = !n && opt.value !== opt.parentNode.value;
  }

  var culCounts = facet('culture'), stCounts = facet('sitetype'), ctryCounts = facet('_drzava');
  var ftCounts = facetList(function (s) { return s._tipovi; });
  var muCounts = facetList(function (s) { return s.museum; });

  buildChips('#f-culture', 'culture', CUL_KEYS.map(function (k) {
    return { val: k, label: META.cultures[k].short, n: culCounts[k] || 0,
             color: META.cultures[k].color, title: culLabel(k), lat: true };
  }));
  buildSelect('#f-sitetype', 'sitetype', Object.keys(META.sitetypes).map(function (k) {
    return { val: k, label: META.sitetypes[k].icon + ' ' + stShort(k), n: stCounts[k] || 0 };
  }).filter(function (e) { return e.n; }));
  buildSelect('#f-findtype', 'findtype', Object.keys(META.findtypes).map(function (k) {
    return {
      val: k,
      label: META.findtypes[k].icon + ' ' + ftLabel(k),
      n: ftCounts[k] || 0
    };
  }).filter(function (e) { return e.n; }));
  /* Države koje u bazi imaju samo muzejske zbirke (bez nalazišta) ne ulaze u
     filter — markeri zbirki ostaju na karti, ali lista ne nudi prazan izbor
     „država bez nalazišta". */
  var drzaveSaNalazistem = {};
  ALL.forEach(function (s) {
    if (s.sitetype !== 'zbirka') drzaveSaNalazistem[s._drzava] = 1;
  });
  buildChips('#f-country', 'country', Object.keys(ctryCounts).filter(function (k) {
    return drzaveSaNalazistem[k];
  }).sort(function (a, b) {
    return (ctryCounts[b] - ctryCounts[a]) || a.localeCompare(b, 'sr');
  }).map(function (k) {
    var meta = META.countries[k] || {};
    return {
      val: k,
      label: meta.short || k,
      iso: meta.iso || '',
      title: zemlja(k),
      n: ctryCounts[k],
      lat: true
    };
  }));
  buildSelect('#f-museum', 'museum', Object.keys(muCounts).sort(function (a, b) {
    return (muCounts[b] - muCounts[a]) || a.localeCompare(b, 'sr');
  }).map(function (k) {
    return { val: k, label: k, n: muCounts[k] };
  }));

  document.querySelectorAll('.mini[data-all]').forEach(function (b) {
    b.addEventListener('click', function () {
      var key = b.dataset.all;
      state[key].clear();
      document.querySelectorAll('.chip[data-key="' + key + '"]').forEach(function (c) { c.classList.remove('on'); });
      var sel = padajuci[key];
      if (sel) sel.value = '';
      apply();
    });
  });

  /* Hronologija: jedna traka, dve ručke. Granice (min/max) prate raspon
     zapisa koji prolaze ostale filtere; ručke se same poravnaju na taj raspon
     kad se filteri promene, a korisnik i dalje može da suzi unutar njega. */
  var rFrom = $('#r-from'), rTo = $('#r-to');
  var KORAK = 50;
  var bounds = { from: META.span.from, to: META.span.to };

  function zaokružiDole(n) { return Math.floor(n / KORAK) * KORAK; }
  function zaokružiGore(n) { return Math.ceil(n / KORAK) * KORAK; }

  function postaviGranice(od, doo) {
    if (od === null || doo === null || od > doo) {
      od = META.span.from; doo = META.span.to;
    }
    od = Math.max(META.span.from, zaokružiDole(od));
    doo = Math.min(META.span.to, zaokružiGore(doo));
    if (doo < od) doo = od;
    bounds.from = od; bounds.to = doo;
    [rFrom, rTo].forEach(function (r) { r.min = od; r.max = doo; });
    $('#range-bound-from').textContent = Math.abs(od);
    $('#range-bound-to').textContent = Math.abs(doo);
  }

  function ispisiOpseg() {
    var ceo = state.from === bounds.from && state.to === bounds.to;
    $('#rangeout').textContent = (ceo ? t('range.full') : t('range.partial')) + opseg(state.from, state.to);
  }

  function trakaIzbora() {
    var raspon = bounds.to - bounds.from || 1;
    var traka = $('#rangespan-bar');
    traka.style.left = ((state.from - bounds.from) / raspon * 100) + '%';
    traka.style.width = ((state.to - state.from) / raspon * 100) + '%';
  }

  function poravnajRucke(od, doo, forsiran) {
    var a = Number(rFrom.value), b = Number(rTo.value);
    var ceo = a === Number(rFrom.min) && b === Number(rTo.max);
    postaviGranice(od, doo);
    if (forsiran || ceo || a < bounds.from || b > bounds.to || a > b) {
      rFrom.value = bounds.from;
      rTo.value = bounds.to;
    } else {
      if (a < bounds.from) rFrom.value = bounds.from;
      if (b > bounds.to) rTo.value = bounds.to;
      if (Number(rFrom.value) > Number(rTo.value)) rFrom.value = rTo.value;
    }
    state.from = Number(rFrom.value);
    state.to = Number(rTo.value);
    ispisiOpseg();
    trakaIzbora();
  }

  postaviGranice(META.span.from, META.span.to);
  rFrom.value = META.span.from;
  rTo.value = META.span.to;
  state.from = META.span.from;
  state.to = META.span.to;
  ispisiOpseg();
  trakaIzbora();

  function hronologija() {
    var a = Number(rFrom.value), b = Number(rTo.value);
    if (a > b) {
      if (this === rFrom) { b = a; rTo.value = b; }
      else { a = b; rFrom.value = a; }
    }
    // Gornja ručka ispred: da se može uhvatiti i kad su blizu.
    rTo.style.zIndex = a > (bounds.from + bounds.to) / 2 ? 4 : 3;
    state.from = a; state.to = b;
    ispisiOpseg();
    trakaIzbora();
    apply(true);
  }
  rFrom.addEventListener('input', hronologija);
  rTo.addEventListener('input', hronologija);

  $('#only-img').addEventListener('change', function (e) {
    state.onlyImg = e.target.checked;
    apply();
  });

  function countVisibleMuseums() {
    return MUSEUMS.filter(museumMatchesFilter).length;
  }

  function renderResultCount(predmeta, slika) {
    var muzeja = countVisibleMuseums();
    function item(key, body, pressed, muted) {
      var cls = 'rc-item';
      if (pressed && (key === 'finds' || key === 'images')) cls += ' is-on';
      if (muted) cls += ' is-off';
      return '<button type="button" class="' + cls + '" data-map-filter="' + key +
        '" title="' + esc(t('results.tip.' + key)) + '" aria-pressed="' +
        (pressed ? 'true' : 'false') + '">' + body + '</button>';
    }
    $('#resultcount').innerHTML =
      item('sites',
        '<b>' + state.filtered.length + '</b> / ' + ALL.length + ' ' + t('results.sites'),
        state.showSites, !state.showSites) +
      '<span class="rc-sep" aria-hidden="true">·</span>' +
      item('finds',
        '<b>' + predmeta + '</b> ' + t('results.finds'),
        state.onlyFinds, false) +
      '<span class="rc-sep" aria-hidden="true">·</span>' +
      item('images',
        '<b>' + slika + '</b> ' + t('results.images'),
        state.onlyImg, false) +
      '<span class="rc-sep" aria-hidden="true">·</span>' +
      item('museums',
        '<b>' + muzeja + '</b> ' + t('results.museums'),
        state.showMuseums, !state.showMuseums);
  }

  $('#resultcount').addEventListener('click', function (e) {
    var btn = e.target.closest('[data-map-filter]');
    if (!btn || !$('#resultcount').contains(btn)) return;
    var key = btn.getAttribute('data-map-filter');
    if (key === 'sites') {
      state.showSites = !state.showSites;
      apply();
      return;
    }
    if (key === 'museums') {
      state.showMuseums = !state.showMuseums;
      apply();
      return;
    }
    if (key === 'finds') {
      state.onlyFinds = !state.onlyFinds;
      apply();
      return;
    }
    if (key === 'images') {
      state.onlyImg = !state.onlyImg;
      var imgBox = $('#only-img');
      if (imgBox) imgBox.checked = state.onlyImg;
      apply();
    }
  });

  var qEl = $('#q'), qTimer;
  qEl.addEventListener('input', function () {
    clearTimeout(qTimer);
    qTimer = setTimeout(function () {
      // Baza je pisana latinicom, pa se ćirilični upit prevodi pre poređenja —
      // inače pretraga ne bi radila u ćiriličnom prikazu.
      var q = qEl.value.trim();
      if (window.VINCA_PISMO) q = window.VINCA_PISMO.uLatinicu(q);
      state.q = q.toLowerCase();
      apply();
    }, 160);
  });

  /* Grupa dugmadi propušta nalazište ako nosi bar jednu izabranu vrednost te
     grupe (ILI unutar grupe), a grupe se slažu jedna na drugu (I među
     grupama). Isti spisak služi i za brojeve na dugmadima. */
  var GRUPE = [
    { key: 'culture',  vred: function (s) { return [s.culture]; } },
    { key: 'sitetype', vred: function (s) { return [s.sitetype]; } },
    { key: 'country',  vred: function (s) { return [s._drzava]; } },
    { key: 'findtype', vred: function (s) { return s._tipovi; } },
    { key: 'museum',   vred: function (s) { return s.museum; } }
  ];

  function uGrupi(g, s) {
    var izbor = state[g.key];
    if (!izbor.size) return true;
    var v = g.vred(s);
    for (var i = 0; i < v.length; i++) { if (izbor.has(v[i])) return true; }
    return false;
  }

  // Poklapanje opsega, ne obuhvatanje: nalazište koje traje 5400–4500 mora
  // izaći i kad je izabrano 5000–4900.
  function uOpsegu(s) { return !(s.to < state.from || s.from > state.to); }

  // Brojevi na dugmadima: dok su ručke na celom obuhvatu trenutnih granica,
  // hronologija se ne računa protiv njih — inače bi izbor Lepenskog Vira
  // ugasio mlađe kulture jer im se rasponi ne poklapaju, a ILI u grupi
  // kultura mora ostati prohodan.
  function uOpseguZaBroj(s) {
    if (state.from === bounds.from && state.to === bounds.to) return true;
    return uOpsegu(s);
  }

  function vanGrupa(s) {
    if (state.onlyImg && !s._slike.length) return false;
    if (state.onlyFinds && !(s._findsVisible || s._finds).length) return false;
    if (state.q) {
      var hay = [s.name, s.local, s.phase, s.country, s.region, s.desc, s.digs,
                 META.cultures[s.culture].label, META.sitetypes[s.sitetype].label,
                 s.museum.join(' '), s.src.join(' '),
                 s._finds.map(function (f) {
                   return [f.title, f.material, f.museum, f.inv, f.dating].join(' ');
                 }).join(' ')].join(' ').toLowerCase();
      if (hay.indexOf(state.q) === -1) return false;
    }
    return true;
  }

  function matches(s) {
    if (!vanGrupa(s) || !uOpsegu(s)) return false;
    for (var i = 0; i < GRUPE.length; i++) { if (!uGrupi(GRUPE[i], s)) return false; }
    return true;
  }

  /* Brojevi na dugmadima se računaju prema zapisima koji prolaze SVE OSTALE
     filtere, pa dugme unapred kaže koliko bi ostalo ako se pritisne, i nijedna
     kombinacija ne završi nečujno u praznom. Jedan prolaz kroz bazu daje sve
     grupe odjednom: zapis koji pada na više od jedne grupe ne ulazi nigde, a
     zapis koji pada na tačno jednu ulazi samo u nju. Isti prolaz meri i
     hronološki raspon za granice klizača. */
  function rasponOstalih() {
    var imaFilter = state.onlyImg || state.onlyFinds || !!state.q;
    for (var g = 0; g < GRUPE.length; g++) {
      if (state[GRUPE[g].key].size) { imaFilter = true; break; }
    }
    // Bez drugih filtera traka drži ceo katalogski okvir iz META.span.
    if (!imaFilter) return { od: META.span.from, doo: META.span.to };

    var od = null, doo = null;
    ALL.forEach(function (s) {
      if (!vanGrupa(s)) return;
      for (var i = 0; i < GRUPE.length; i++) {
        if (!uGrupi(GRUPE[i], s)) return;
      }
      if (od === null || s.from < od) od = s.from;
      if (doo === null || s.to > doo) doo = s.to;
    });
    return { od: od, doo: doo };
  }

  function osveziPanel() {
    var brojevi = GRUPE.map(function () { return {}; });

    ALL.forEach(function (s) {
      if (!vanGrupa(s)) return;
      var i, palo = 0, pala = -1;
      for (i = 0; i < GRUPE.length; i++) {
        if (!uGrupi(GRUPE[i], s)) { palo++; pala = i; }
      }
      if (palo > 1 || !uOpseguZaBroj(s)) return;
      for (i = 0; i < GRUPE.length; i++) {
        if (palo && i !== pala) continue;
        var v = GRUPE[i].vred(s), vidjeno = {};
        for (var j = 0; j < v.length; j++) {
          if (!v[j] || vidjeno[v[j]]) continue;
          vidjeno[v[j]] = 1;
          brojevi[i][v[j]] = (brojevi[i][v[j]] || 0) + 1;
        }
      }
    });

    GRUPE.forEach(function (g, i) {
      (dugmad[g.key] || []).forEach(function (chip) {
        var n = brojevi[i][chip.dataset.val] || 0;
        chip.querySelector('.n').textContent = n;
        // Izabrano dugme ne sme da postane nedostupno, inače korisnik ne bi
        // mogao da poništi sopstveni izbor.
        chip.classList.toggle('off', !n && !chip.classList.contains('on'));
      });
      var sel = padajuci[g.key];
      if (sel) {
        [].forEach.call(sel.options, function (opt) {
          if (!opt.value) return;
          ispisiOpciju(opt, brojevi[i][opt.value] || 0);
        });
      }
    });
  }

  function apply(izKlizaca) {
    window.__VINCA_MUTE_PISMO = true;
    try {
    // Granice klizača prate ostale filtere. Ručke se poravnaju na ceo novi
    // raspon kad se filteri promene; pomeranje samih ručaka ne resetuje izbor.
    var r = rasponOstalih();
    poravnajRucke(r.od, r.doo, !izKlizaca);

    state.filtered = ALL.filter(matches);
    osveziPanel();
    mapa.setPoints('sites', state.showSites
      ? state.filtered.map(function (s) { return featureIndex[s.id]; })
      : []);
    syncSiteLayer();
    syncMuseumLayer();
    var predmeta = state.filtered.reduce(function (n, s) {
      return n + (s._findsVisible || s._finds).length;
    }, 0);
    var slika = state.filtered.reduce(function (n, s) { return n + s._slike.length; }, 0);
    renderResultCount(predmeta, slika);
    // Dno fioke na telefonu: brojač je na vrhu, van vidokruga posle biranja
    // filtera, pa se ponavlja na dugmetu kojim se fioka zatvara.
    $('#drawer-apply').innerHTML = t('filter.apply_n', { n: state.filtered.length });
    renderTable();
    renderGallery();
    if (window.VINCA_STATS) {
      try { window.VINCA_STATS.render(state.filtered); } catch (err) {
        console.warn('VINCA_STATS.render', err);
      }
    }
    } finally {
      window.__VINCA_MUTE_PISMO = false;
      if (window.VINCA_PISMO && window.VINCA_PISMO.tekuće() === 'cyr' &&
          !(window.VINCA_I18N && window.VINCA_I18N.isForeign && window.VINCA_I18N.isForeign())) {
        window.VINCA_PISMO.postavi('cyr', false);
      }
    }
  }

  /* ============================ GALERIJA ============================ */

  function renderGallery() {
    var predmeti = [];
    state.filtered.forEach(function (s) {
      s._finds.forEach(function (f) {
        if (f._dupHide || f._galleryHide) return;
        predmeti.push(f);
      });
    });
    predmeti.sort(function (a, b) {
      // Slike prvo, pa po kulturi i nalazištu — inače bi kartice bez slike
      // razbile mrežu na početku.
      return (b._mala ? 1 : 0) - (a._mala ? 1 : 0) ||
        culOrder(a._site.culture) - culOrder(b._site.culture) ||
        a._site.name.localeCompare(b._site.name, 'sr') ||
        String(a.fid).localeCompare(String(b.fid));
    });

    var saSlikom = predmeti.filter(function (f) { return f._mala; }).length;
    var html = '<div class="gal-head"><h1>' + t('gal.title') + '</h1>' +
      '<span class="count">' + t('gal.count', { n: predmeti.length, images: saSlikom }) + '</span></div>' +
      '<p class="gal-note">' + t('gal.note') + '</p>';

    if (!predmeti.length) {
      html += '<p style="color:var(--fg-dim);padding:24px 0">' + t('gal.empty') + '</p>';
      $('#gallerywrap').innerHTML = html;
      if (window.VINCA_EXT_GALLERY) {
        window.VINCA_EXT_GALLERY.render($('#gallerywrap'), state);
      }
      return;
    }

    html += '<div class="gal-grid">' + predmeti.map(function (f) {
      var cu = META.cultures[f._site.culture];
      var ft = META.findtypes[f.type] || { label: f.type, icon: '·' };
      var tip = ftLabel(f.type);
      var mere = [f.material, f.h ? f.h + ' cm' : ''].filter(Boolean).join(' · ');
      var thumb = f._preview || f._mala;
      var srcHint = !f._free && f._izvor
        ? '<br><span class="gal-src">' + t('gal.open_source') + '</span>'
        : '';
      return '<div class="gal-card" data-fid="' + esc(f.fid) + '" data-site="' + esc(f._site.id) + '">' +
        (thumb
          ? '<img src="' + esc(thumb) + '" alt="' + esc(f.title) + '" loading="lazy">'
          : '<div class="noimg" style="background:' + cu.color + '18;color:' + cu.color + '">' +
              '<span class="noimg-icon" aria-hidden="true">' + ft.icon + '</span>' +
              '<span class="noimg-label">' + t('gal.noimg') + '</span></div>') +
        '<div class="gal-body">' +
          '<h3 data-lat>' + esc(f.title) + '</h3>' +
          '<div class="site" data-lat>' + esc(f._site.name) + '</div>' +
          '<div class="meta">' + ft.icon + ' ' + esc(tip) +
            (mere ? '<br>' + esc(mere) : '') +
            (f.dating ? '<br><span data-lat>' + esc(f.dating) + '</span>' : '') +
            (f.museum ? '<br><span data-lat>' + esc(f.museum) + '</span>' : '') + '</div>' +
          '<span class="gal-tag" style="background:' + cu.color + '22;color:' + cu.color + '">' + esc(cu.short) + '</span>' +
          '<div class="lic">' + (f._free
            ? t('gal.photo') + '<span data-lat>' + esc(f.credit) + '</span> · <span data-lat>' + esc(f.license) + '</span>'
            : t('gal.protected')) +
            srcHint + '</div>' +
        '</div></div>';
    }).join('') + '</div>';

    $('#gallerywrap').innerHTML = html;
    $('#gallerywrap').querySelectorAll('.gal-card:not(.gal-ext)').forEach(function (k) {
      k.addEventListener('click', function () {
        var f = nadjiPredmet(k.dataset.site, k.dataset.fid);
        if (!f) return;
        if (f._free && (f._puna || f._mala)) {
          otvoriSliku(f);
          return;
        }
        if (!f._free && f._izvor) {
          window.open(f._izvor, '_blank', 'noopener,noreferrer');
          return;
        }
        openDetail(f._site);
      });
    });
    if (window.VINCA_EXT_GALLERY) {
      window.VINCA_EXT_GALLERY.render($('#gallerywrap'), state);
    }
  }

  /* ============================ TABELE ============================ */

  var sortKey = 'name', sortDir = 1;

  function renderTable() {
    var byCul = {};
    state.filtered.forEach(function (s) {
      (byCul[s.culture] = byCul[s.culture] || {});
      (byCul[s.culture][s.country] = byCul[s.culture][s.country] || []).push(s);
    });

    var html = '';
    CUL_KEYS.forEach(function (c) {
      if (!byCul[c]) return;
      var cu = META.cultures[c];
      var zemlje = Object.keys(byCul[c]).sort(function (a, b) { return a.localeCompare(b, 'sr'); });
      var ukupno = zemlje.reduce(function (n, z) { return n + byCul[c][z].length; }, 0);

      html += '<div class="cul-head" style="border-color:' + cu.color + '">' +
        '<h1 style="color:' + cu.color + '">' + esc(culLabel(c)) + '</h1>' +
        '<span class="count">' + t('table.sites_meta', {
          n: ukupno,
          span: esc(culField(c, 'span')),
          note: esc(culField(c, 'note'))
        }) + '</span>' +
        '<p class="cul-intro">' + esc(culField(c, 'intro')) + '</p></div>';

      zemlje.forEach(function (z) {
        var rows = byCul[c][z].slice().sort(function (a, b) {
          if (sortKey === 'lat') return (a.lat - b.lat) * sortDir;
          if (sortKey === 'nfig') return (a.nfig - b.nfig) * sortDir;
          if (sortKey === 'from') return (a.from - b.from) * sortDir;
          return String(a[sortKey] || '').localeCompare(String(b[sortKey] || ''), 'sr') * sortDir;
        });

        html += '<div class="ctry-block">' +
          '<div class="ctry-head"><span class="bar" style="background:' + cu.color + '"></span>' +
          '<h2>' + esc(zemlja(z)) + '</h2>' +
          '<span class="count">' + t('table.sites_n', { n: rows.length }) + '</span></div>' +
          '<table class="db"><thead><tr>' +
            '<th data-sort="name">' + t('table.th.site') + '</th>' +
            '<th data-sort="phase">' + t('table.th.phase') + '</th>' +
            '<th data-sort="from">' + t('table.th.duration') + '</th>' +
            '<th data-sort="sitetype">' + t('table.th.type') + '</th>' +
            '<th data-sort="region">' + t('table.th.region') + '</th>' +
            '<th data-sort="lat">' + t('table.th.coords') + '</th>' +
            '<th data-sort="nfig">' + t('table.th.nfig') + '</th>' +
            '<th data-sort="desc">' + t('table.th.museum') + '</th>' +
          '</tr></thead><tbody>';

        rows.forEach(function (s) {
          var bd = band(s.nfig), st = META.sitetypes[s.sitetype];
          html += '<tr data-id="' + s.id + '">' +
            '<td class="nm" data-lat>' + esc(s.name) +
              (s.local && s.local !== s.name ? '<br><span style="color:var(--fg-dim);font-weight:400">' + esc(s.local) + '</span>' : '') + '</td>' +
            '<td data-label="' + esc(t('table.th.phase')) + '" data-lat>' + esc(s.phase) + '</td>' +
            '<td data-label="' + esc(t('table.th.duration')) + '">' + opseg(s.from, s.to) + '</td>' +
            '<td data-label="' + esc(t('table.th.type')) + '">' + st.icon + ' ' + esc(stShort(s.sitetype)) + '</td>' +
            '<td data-label="' + esc(t('table.th.region')) + '">' + esc(s.region) + '</td>' +
            '<td class="co" data-label="' + esc(t('table.th.coords')) + '">' + coordText(s) + '</td>' +
            '<td data-label="' + esc(t('table.th.nfig')) + '"><span class="tag" style="background:' + bd.color + '22;color:' + bd.color + '">' +
              (s.nfig ? s.nfig : '—') + '</span>' +
              ((s._findsVisible || s._finds).length ? '<br><span style="color:var(--fg-dim)">' + t('table.in_catalog', { n: (s._findsVisible || s._finds).length }) + '</span>' : '') + '</td>' +
            '<td class="ds" data-label="' + esc(t('table.th.museum')) + '">' +
              (function () {
                var d = katalogTekst(s, 'desc');
                return esc(d.length > 210 ? d.slice(0, 210).replace(/\s\S*$/, '') + '…' : d);
              })() +
              '<br><span data-lat style="color:#67707e">' + esc(s.museum.join('; ')) + '</span></td>' +
          '</tr>';
        });
        html += '</tbody></table></div>';
      });
    });

    if (!html) html = '<p style="color:var(--fg-dim);padding:40px 0">' + t('table.empty') + '</p>';
    $('#tablewrap').innerHTML = html;

    $('#tablewrap').querySelectorAll('th[data-sort]').forEach(function (th) {
      th.addEventListener('click', function () {
        var k = th.dataset.sort;
        if (sortKey === k) sortDir = -sortDir; else { sortKey = k; sortDir = 1; }
        renderTable();
      });
    });
    $('#tablewrap').querySelectorAll('tr[data-id]').forEach(function (tr) {
      tr.addEventListener('click', function () {
        openDetail(ALL.find(function (x) { return x.id === tr.dataset.id; }));
      });
    });
  }

  /* ============================ METODOLOGIJA ============================ */

  function renderAbout() {
    var strani = I18N && I18N.isForeign && I18N.isForeign();
    var n = ALL.length;
    var byCul = facet('culture'), byType = facet('sitetype');
    var predmeta = ALL.reduce(function (a, s) {
      return a + (s._findsVisible || s._finds).length;
    }, 0);
    var slika = ALL.reduce(function (a, s) { return a + s._slike.length; }, 0);
    var figurina = ALL.reduce(function (a, s) { return a + s.nfig; }, 0);
    var drzave = new Set();
    ALL.forEach(function (s) { s.country.split('/').forEach(function (c) { drzave.add(c.trim()); }); });
    var muzeja = Object.keys(muCounts).length;
    var bezSlike = ALL.filter(function (s) { return !s._slike.length; }).length;
    var loc = (I18N && I18N.numberLocale) ? I18N.numberLocale() : (strani ? 'en-GB' : 'sr-RS');

    var cultTable =
      '<table class="meta"><thead><tr><th>' + t('about.th.culture') + '</th><th>' + t('about.th.duration') +
      '</th><th>' + t('about.th.sites') + '</th><th>' + t('about.th.space') + '</th></tr></thead><tbody>' +
        CUL_KEYS.map(function (k) {
          var cu = META.cultures[k];
          var note = culField(k, 'note');
          var prostor = note.indexOf(' · ') >= 0 ? note.split(' · ').slice(1).join(' · ') : note;
          return '<tr><td><strong style="color:' + cu.color + '">' + esc(cu.short) + '</strong> — ' + esc(culLabel(k)) +
            '</td><td>' + esc(culField(k, 'span')) + '</td><td>' + (byCul[k] || 0) + '</td><td style="color:var(--fg-dim)">' +
            esc(prostor) + '</td></tr>';
        }).join('') +
      '</tbody></table>';

    var cultList = '<ul>' + CUL_KEYS.map(function (k) {
      var cu = META.cultures[k];
      return '<li><strong style="color:' + cu.color + '">' + esc(culLabel(k)) + ' (' + (byCul[k] || 0) + ')</strong>. ' +
        culField(k, 'desc') + '</li>';
    }).join('') + '</ul>';

    var findList = '<ul>' + Object.keys(META.findtypes).map(function (k) {
      return '<li><strong>' + META.findtypes[k].icon + ' ' + esc(ftLabel(k)) + '</strong>' +
        (ftCounts[k] ? t('about.findtypes_on', { n: ftCounts[k] }) : '') + '</li>';
    }).join('') + '</ul>';

    var lit =
      '<ul>' +
        '<li><strong>M. Vasić, <em>Preistoriska Vinča</em> I–IV</strong> (1932–1936) — osnovna objava Belog Brda i ' +
        'do danas najveći korpus vinčanske plastike na jednom mestu.</li>' +
        '<li><strong>M. Garašanin, <em>Hronologija vinčanske grupe</em></strong> (1951) i <em>Praistorija na tlu ' +
        'SR Srbije</em> (1973) — periodizacija Vinča A–D koja je i danas u upotrebi.</li>' +
        '<li><strong>D. Srejović, <em>Lepenski Vir</em></strong> (1969) i <em>Umetnost Lepenskog Vira</em> (1979) — ' +
        'objava đerdapske skulpture.</li>' +
        '<li><strong>D. Srejović i L. Babović, <em>Umetnost Lepenskog Vira</em></strong> (1983); ' +
        '<strong>D. Borić</strong>, radovi o hronologiji Đerdapa (2002–2016).</li>' +
        '<li><strong>N. Tasić (ur.), <em>Vinča — praistorijska metropola</em></strong> (2008) — sinteza posle ' +
        'obnovljenih iskopavanja.</li>' +
        '<li><strong>J. Chapman, <em>The Vinča Culture of South-East Europe</em></strong> (1981) i ' +
        '<em>Fragmentation in Archaeology</em> (2000) — najuticajnije objašnjenje namernog lomljenja figurina.</li>' +
        '<li><strong>D. Bailey, <em>Prehistoric Figurines</em></strong> (2005) — kritika tumačenja plastike kao ' +
        'religijske predstave.</li>' +
        '<li><strong>Gh. Lazarovici, <em>Neoliticul Banatului</em></strong> (1979); <strong>Z. Maxim</strong> za ' +
        'Erdelj; <strong>S. Marinescu-Bîlcu</strong> za Cucuteni.</li>' +
        '<li><strong>H. Todorova, <em>Eneolithic Bulgaria</em></strong> (1978) i <em>Die kupferzeitlichen Äxte</em>; ' +
        '<strong>I. Ivanov</strong> za Varnu.</li>' +
        '<li><strong>A. Benac</strong>, <em>Studije o kamenom i bakarnom dobu u sjeverozapadnom Balkanu</em> (1964); ' +
        '<strong>J. Müller, K. Rassmann, N. Hofmann (ur.), <em>Okolište</em></strong> (2013).</li>' +
        '<li><strong>M. Gimbutas, <em>The Goddesses and Gods of Old Europe</em></strong> (1974/1982) — navedena ' +
        'zato što je oblikovala celu popularnu sliku ovog materijala, uz napomenu da njena tumačenja struka ' +
        'danas ne prihvata.</li>' +
      '</ul>';

    var stats =
      '<h2>' + t('about.h.scope') + '</h2>' +
      '<div class="statgrid">' +
        '<div class="stat"><div class="v">' + n + '</div><div class="k">' + t('about.k.sites') + '</div></div>' +
        '<div class="stat"><div class="v">' + predmeta + '</div><div class="k">' + t('about.k.finds') + '</div></div>' +
        '<div class="stat"><div class="v">' + slika + '</div><div class="k">' + t('about.k.images') + '</div></div>' +
        '<div class="stat"><div class="v">' + figurina.toLocaleString(loc) + '</div><div class="k">' + t('about.k.nfig') + '</div></div>' +
        '<div class="stat"><div class="v">' + drzave.size + '</div><div class="k">' + t('about.k.countries') + '</div></div>' +
        '<div class="stat"><div class="v">' + muzeja + '</div><div class="k">' + t('about.k.museums') + '</div></div>' +
        CUL_KEYS.map(function (k) {
          var cu = META.cultures[k];
          return '<div class="stat"><div class="v" style="color:' + cu.color + '">' + (byCul[k] || 0) +
            '</div><div class="k">' + esc(culField(k, 'stat')) + '</div></div>';
        }).join('') +
        '<div class="stat"><div class="v">' + (byType.tel || 0) + '</div><div class="k">' + t('about.k.tels') + '</div></div>' +
        '<div class="stat"><div class="v">' + (byType.nekropola || 0) + '</div><div class="k">' + t('about.k.necropoleis') + '</div></div>' +
      '</div>';

    var body;
    if (strani) {
      body =
        t('about.unit', { bez: bezSlike, n: n }) +
        t('about.cultures_h') + t('about.cultures_p') + cultTable + cultList +
        t('about.coords_h') + t('about.coords_p') + t('about.djerdap') +
        t('about.dating_h') + t('about.dating_p') + t('about.dating_note') +
        t('about.types_h') + t('about.types_p') + findList + t('about.figurine_note') +
        t('about.images_h') + t('about.images_p') +
        '<ul>' + t('about.images_li1') + t('about.images_li2') + t('about.images_li3') + '</ul>' +
        t('about.museum_note') +
        t('about.errors_h') + t('about.errors') +
        t('about.lit_h') + t('about.lit_p') + lit +
        t('about.limits_h') + t('about.limits_p');
    } else {
      body =
        '<div class="callout"><strong>Šta je ovde jedinica zapisa.</strong> Jedan zapis je jedno <em>nalazište</em>, ' +
        'a pojedinačni predmeti stoje unutar njega. Razlog je praktičan i on određuje ceo katalog: figurina iz ' +
        'evropskog neolita ima na desetine hiljada, a fotografija pod slobodnom licencom ima nekoliko stotina. ' +
        'Da je predmet bio jedinica zapisa, karta bi prikazivala ne rasprostiranje plastike nego rasprostiranje ' +
        'fotografa. Zato nalazište ulazi u bazu sa opisom zbirke, brojem objavljenih figurina i literaturom i bez ' +
        'ijedne slike — trenutno ih je takvih ' + bezSlike + ' od ' + n + '.</div>' +
        '<h2>Osam kultura i zašto stoje zajedno</h2>' +
        '<p>Katalog je zamišljen oko <strong>vinčanske kulture</strong>, ali vinčanska plastika se ne može čitati sama. ' +
        'Ono što je na njoj posebno vidi se jedino u poređenju: da figurina stoji u kući a ne u grobu, vidi se prema ' +
        'Hamangiji, gde stoji u grobu; da je od pečene zemlje, vidi se prema Lepenskom Viru, gde je od peščara; da je ' +
        'brojna, vidi se prema Starčevu, gde je nema skoro nikako; da je ornament urezan a ne slikan, vidi se prema ' +
        'Cucuteniju; da se posle kraja vinčanskog kruga figuralna tradicija nastavlja u zoomorfnim kultnim sudovima, ' +
        'vidi se prema Vučedolu. Zato su u bazi i njeni prethodnici, susedi i naslednici, svaki sa sopstvenom bojom na karti.</p>' +
        cultTable + cultList +
        '<h2>Odakle koordinate</h2>' +
        '<p>Koordinate nisu merene na terenu. Za nalazišta koja imaju uređen prostor ili obeleženo zaštićeno ' +
        'područje — Vinča-Belo Brdo, Lepenski Vir, Pločnik, Butmir, Karanovo — tačka je uzeta sa same lokacije i ' +
        'nosi oznaku <em>ubikacija sigurna</em>. Za nalazišta poznata samo po imenu sela i položaja iz literature ' +
        'tačka je centar tog položaja: <em>ubikacija približna</em>. Za nekoliko nalazišta koja su uništena ' +
        'melioracijom, gradnjom ili podizanjem nivoa vode posle izgradnje hidroelektrana ostaje samo opisna ' +
        'lokalizacija iz izveštaja o iskopavanju: <em>ubikacija pretpostavljena</em>.</p>' +
        '<div class="callout"><strong>Đerdap je poseban slučaj.</strong> Izgradnjom Hidroelektrane Đerdap I 1969–1972. ' +
        'nivo Dunava podignut je toliko da je većina lepenskih naselja potopljena. Samo naselje Lepenski Vir je ' +
        'premešteno 30 metara uzbrdo i danas stoji na novoj koti; Vlasac, Padina i Hajdučka Vodenica su pod vodom. ' +
        'Koordinate u ovoj bazi upućuju na izvorni položaj po iskopavačkim planovima, a ne na današnju obalu.</div>' +
        '<h2>Datovanje i njegove granice</h2>' +
        '<p>Polja <code>od</code> i <code>do</code> daju okvir trajanja <em>nalazišta</em>, ne pojedinačnog predmeta, ' +
        'i izražena su u kalibrovanim godinama pre naše ere. Za nalazišta sa objavljenim nizom radiokarbonskih datuma ' +
        '(Vinča-Belo Brdo, Lepenski Vir, Okolište, Uivar) okvir prati te datume. Za nalazišta datovana samo tipološki, ' +
        'po keramici, okvir je okvir odgovarajuće faze — što znači da je širi nego što bi stvarno trajanje bilo.</p>' +
        '<div class="callout"><strong>Zašto se datumi u literaturi razlikuju za vekove.</strong> Stariji radovi, ' +
        'uključujući Vasićeve i Garašaninove, koriste nekalibrovane radiokarbonske godine ili čisto tipološko ' +
        'datovanje po egejskim paralelama, i vinčansku kulturu redovno spuštaju do 3000. p.n.e. Kalibracija ' +
        'radiokarbonske skale, sprovedena šezdesetih i sedamdesetih godina, pomerila je ceo evropski neolit ' +
        'nazad za oko hiljadu godina — i tim je oborena i osnovna pretpostavka starije škole, da balkanski neolit ' +
        'zavisi od Egeje i Anatolije. Ovaj katalog dosledno koristi kalibrovane datume, pa se brojevi neće poklapati ' +
        'sa onima iz literature pre 1980.</div>' +
        '<h2>Tipologija predmeta</h2>' +
        '<p>Podela na tipove je namerno gruba, jer se detaljne tipologije razlikuju od kulture do kulture i od ' +
        'istraživača do istraživača. Ono što se u ovoj bazi razdvaja jesu vrste predmeta koje se u literaturi ' +
        'razlikuju bez spora:</p>' + findList +
        '<div class="callout"><strong>Šta „figurina" ovde nije.</strong> U broj objavljenih figurina po nalazištu ' +
        'nisu ušli tegovi za razboj, kalemovi, prosti konusi i fragmenti neodređene namene, iako se u starijim ' +
        'izveštajima često vode zajedno sa plastikom. Ušli su fragmenti figurina koje su izdavači objavili kao ' +
        'takve — što je važno jer je većina neolitske plastike nađena polomljena, i to je verovatno bilo namerno.</div>' +
        '<h2>Slike, autori i licence</h2>' +
        '<p>Pravilo je jedno i proverava se automatski pri svakoj izmeni baze: <strong>nijedna slika bez navedenog ' +
        'autora i licence</strong>. Alat <code>tools/build-report.js</code> prekida rad ako predmet ima sliku a nema ' +
        'polja <code>credit</code> i <code>license</code>, ili ako licenca nije jedna od popisanih. Slike stižu iz ' +
        'tri kanala:</p><ul>' +
        '<li><strong>Slobodne slike sa Wikimedia Commons-a i drugih otvorenih arhiva.</strong> U bazi se čuva samo ' +
        'naziv fajla, a aplikacija iz njega gradi i adresu slike i adresu stranice na kojoj stoje puni podaci o ' +
        'autoru i licenci. Klik na sliku u galeriji vodi upravo tamo.</li>' +
        '<li><strong>Lokalne slike koje dodaje korisnik.</strong> Fajlovi se ubace u <code>img/&lt;id-nalazišta&gt;/</code>, ' +
        'autor i licenca se upišu u <code>IZVORI.txt</code> u istom folderu, i pokrene se <code>npm run images</code>. ' +
        'Lokalna slika ima prednost nad daljinskom, pa aplikacija tako radi i bez interneta.</li>' +
        '<li><strong>Samo veza ka izvoru.</strong> Za predmete čija je fotografija pod punom autorskopravnom ' +
        'zaštitom — a to je većina muzejskih fotografija — kartica u galeriji ostaje, ali bez slike: nosi opis, ' +
        'mere, inventarski broj i vezu ka muzejskoj stranici. Njih se ne izostavlja, jer bi baza inače prikazivala ' +
        'samo ono što je slučajno slobodno.</li>' +
        '</ul>' +
        '<div class="callout"><strong>Napomena o muzejskim fotografijama.</strong> Da je predmet star sedam hiljada ' +
        'godina ne znači da je fotografija tog predmeta slobodna. Predmet je javno dobro, fotografija je delo sa ' +
        'sopstvenim autorom i sopstvenim rokom zaštite. Zato ovde nema ni jedne muzejske fotografije preuzete bez ' +
        'osnova, a tamo gde slobodne slike nema, stoji veza ka izvoru — što je i jedini ispravan način da katalog ' +
        'bude obuhvatan a da ne prisvaja tuđe.</div>' +
        '<h2>Sistematske greške koje ovaj katalog izbegava</h2><ol>' +
        '<li><strong>Karta figurina nije karta rasprostiranja.</strong> Gustina tačaka na ovoj karti pre svega ' +
        'pokazuje gde se kopalo. Podunavlje i Pomoravlje su gusti zato što su tu bili instituti i velike ' +
        'zaštitne kampanje pred izgradnju hidroelektrana i puteva; belina u zapadnoj Srbiji i unutrašnjosti ' +
        'Bosne najvećim delom znači da tamo nije bilo sistematskog rekognosciranja, ne da tamo nije bilo ljudi.</li>' +
        '<li><strong>„Boginja majka" kao gotov odgovor.</strong> Tumačenje svake ženske figurine kao ' +
        'predstave boginje plodnosti, koje su u XX veku raširili Gimbutas i Gelb, danas se u struci ne prihvata ' +
        'kao opšte objašnjenje. Protivnalazi su konkretni: znatan deo vinčanske plastike je bespolan ili muški, ' +
        'nalazi se u smeću i u zapunama kuća a ne na oltarima, i namerno je lomljen. Ovaj katalog beleži šta je ' +
        'nađeno i gde, a ne šta je predmet značio.</li>' +
        '<li><strong>Vinčansko pismo.</strong> Urezani znaci sa Turdaša, Tărtărije i Gradešnice postoje i ' +
        'zabeleženi su u bazi kao predmeti tipa <em>pločica sa znacima</em>. Ono što ne postoji jeste dokaz da su ' +
        'oni pismo: nema ponovljenih nizova dovoljne dužine, nema dvojezičnih tekstova, a broj različitih znakova ' +
        'ne odgovara ni slogovnom ni azbučnom sistemu. Tvrdnja da su starije od klinastog pisma zasniva se na ' +
        'tačnom datovanju i pogrešnoj pretpostavci — da je znak isto što i pismo.</li>' +
        '<li><strong>Tărtărijske pločice i njihova stratigrafija.</strong> Najcitiraniji predmet ovog kruga ' +
        'istovremeno je i najproblematičniji: pločice je 1961. objavio N. Vlassa, ali položaj nalaza nije ' +
        'dokumentovan fotografijom niti planom, a nađene su zajedno sa predmetima različitog datovanja. ' +
        'Zbirka je zabeležena, sa izričitom napomenom o tome, jer je izostavljanje ne bi učinilo manje citiranom.</li>' +
        '<li><strong>Brojevi iz starijih izveštaja.</strong> Broj figurina po nalazištu nije uporediv između ' +
        'kampanja: Vasić je početkom XX veka beležio celu plastiku zajedno sa tegovima i kalemovima, dok savremene ' +
        'objave razdvajaju kategorije. Zato je polje o obimu zbirke <em>približno</em> i služi poređenju veličine, ' +
        'ne prebrojavanju.</li>' +
        '<li><strong>Pripisivanje kulturi na osnovu jednog fragmenta.</strong> Nalazište sa tri fragmenta ' +
        'vinčanske keramike nije vinčansko naselje. Tamo gde je pripadnost sporna, to stoji u opisu zbirke, a ne ' +
        'ćuti se radi urednije karte.</li>' +
        '</ol>' +
        '<h2>Literatura koja stoji ispod cele baze</h2>' +
        '<p>Uz izvore navedene kod svakog nalazišta, ovo su radovi na kojima počiva podela na kulture, hronologija i ' +
        'tipologija:</p>' + lit +
        '<h2>Ograničenja</h2>' +
        '<p>Ovo je istraživački alat, ne konačan naučni katalog. Broj figurina po nalazištu je približan i preuzet ' +
        'iz objavljenih izveštaja, koji su međusobno neuporedivi po kriterijumima. Pripisivanje predmeta fazi ' +
        'unutar kulture prati objavu i nije proveravano nezavisno. Nekoliko nalazišta poznato je samo iz ' +
        'rekognosciranja i njihova pripadnost kulturi je verovatna, ne dokazana — to stoji u opisu zbirke. ' +
        'Svaki unos pre naučne upotrebe treba proveriti u navedenoj primarnoj literaturi.</p>';
    }

    $('#aboutwrap').innerHTML = stats + body;
  }

  /* ============================ IZVOZ ============================ */

  function download(name, text, mime) {
    var b = new Blob(['\ufeff' + text], { type: mime + ';charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(b); a.download = name; a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  function izvozniZapis(s) {
    var o = {};
    Object.keys(s).forEach(function (k) { if (k.charAt(0) !== '_') o[k] = s[k]; });
    return o;
  }

  $('#exp-csv').addEventListener('click', function () {
    var cols = ['id', 'name', 'local', 'culture', 'phase', 'from', 'to', 'sitetype', 'country', 'region',
                'lat', 'lon', 'conf', 'nfig', 'digs', 'museum', 'desc', 'finds', 'src'];
    var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
    var csv = cols.join(';') + '\n' + state.filtered.map(function (s) {
      return cols.map(function (c) {
        if (c === 'src' || c === 'museum') return q((s[c] || []).join(' | '));
        if (c === 'finds') return q((s.finds || []).map(function (f) { return f.title; }).join(' | '));
        return q(s[c]);
      }).join(';');
    }).join('\n');
    download('vinca-corpus.csv', csv, 'text/csv');
  });

  $('#exp-json').addEventListener('click', function () {
    download('vinca-corpus.json', JSON.stringify(state.filtered.map(izvozniZapis), null, 2), 'application/json');
  });

  $('#exp-geojson').addEventListener('click', function () {
    var gj = {
      type: 'FeatureCollection',
      features: state.filtered.map(function (s) {
        var props = izvozniZapis(s);
        delete props.lat; delete props.lon;
        return { type: 'Feature', geometry: { type: 'Point', coordinates: [s.lon, s.lat] }, properties: props };
      })
    };
    download('vinca-corpus.geojson', JSON.stringify(gj, null, 2), 'application/geo+json');
  });

  /* ======================= FIOKA I LEGENDA ======================= */

  var uzak = window.matchMedia('(max-width: 900px)');
  var telefon = window.matchMedia('(max-width: 700px)');

  /* ============================ VIEW SWITCH ============================ */

  function showView(page) {
    var R = window.VINCA_ROUTER;
    var pages = (R && R.PAGES) || {
      home: { tab: '#tab-home', view: '#view-home' },
      map: { tab: '#tab-map', view: '#view-map' },
      gallery: { tab: '#tab-gallery', view: '#view-gallery' },
      tables: { tab: '#tab-table', view: '#view-table' },
      statistics: { tab: '#tab-stats', view: '#view-stats' },
      methodology: { tab: '#tab-about', view: '#view-about' }
    };
    if (!pages[page]) page = 'home';

    Object.keys(pages).forEach(function (p) {
      var meta = pages[p];
      var tabEl = $(meta.tab);
      var viewEl = $(meta.view);
      if (tabEl) tabEl.classList.toggle('active', p === page);
      if (viewEl) viewEl.classList.toggle('active', p === page);
    });

    if (page === 'map') {
      mapa.setLabelLang(jezikKarte()); // pismo je možda promenjeno posle pravljenja karte
      mapa.ensure().then(function () { mapa.resize(); }, function () { /* poruka je u #map */ });
      setTimeout(function () { mapa.resize(); }, 30);
    }
    if (page === 'statistics' && window.VINCA_STATS) {
      try { window.VINCA_STATS.render(state.filtered, true); } catch (err) {
        console.warn('VINCA_STATS', err);
      }
      setTimeout(function () {
        try { window.VINCA_STATS.resize(); } catch (err) { /* ignore */ }
      }, 40);
    }
    if (uzak.matches) zatvoriFioku();
  }

  function spaNavClick(e, go) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (e.button != null && e.button !== 0) return;
    e.preventDefault();
    go();
  }

  if (window.VINCA_ROUTER) {
    window.VINCA_ROUTER.onPage(showView);
    showView(window.VINCA_ROUTER.current().page);
    Object.keys(window.VINCA_ROUTER.PAGES).forEach(function (page) {
      var tabEl = $(window.VINCA_ROUTER.PAGES[page].tab);
      if (!tabEl) return;
      tabEl.addEventListener('click', function (e) {
        spaNavClick(e, function () { window.VINCA_ROUTER.setPage(page); });
      });
    });
    var brandHome = $('#brand-home');
    if (brandHome) {
      brandHome.addEventListener('click', function (e) {
        spaNavClick(e, function () { window.VINCA_ROUTER.setPage('home'); });
      });
    }
  } else {
    showView('home');
  }

  /* Početna: izbor kulture otvara kartu samo sa tom kulturom. */
  window.VINCA_APP = {
    showCulture: function (k) {
      if (!META.cultures[k]) return;
      state.culture.clear();
      state.culture.add(k);
      document.querySelectorAll('.chip[data-key="culture"]').forEach(function (c) {
        c.classList.toggle('on', c.dataset.val === k);
      });
      apply();
      if (window.VINCA_ROUTER) window.VINCA_ROUTER.setPage('map');
      else showView('map');
    }
  };

  function osveziKartu() {
    setTimeout(function () { mapa.resize(); }, 220);
  }

  function otvoriFioku() {
    document.body.classList.remove('filters-closed');
    $('#sidebar').classList.add('open');
    $('#drawer-open').setAttribute('aria-expanded', 'true');
    if (uzak.matches) {
      $('#scrim').hidden = false;
      $('#drawer-close').focus();
    } else {
      osveziKartu();
    }
  }
  function zatvoriFioku(vratiFokus) {
    var zatvorena = document.body.classList.contains('filters-closed') &&
      !$('#sidebar').classList.contains('open');
    if (zatvorena) return;
    document.body.classList.add('filters-closed');
    $('#sidebar').classList.remove('open');
    $('#scrim').hidden = true;
    $('#drawer-open').setAttribute('aria-expanded', 'false');
    if (vratiFokus) $('#drawer-open').focus();
    if (!uzak.matches) osveziKartu();
  }

  function uskladiFiokuSaSirinom() {
    if (uzak.matches) {
      // Telefon/tablet: fioka je preko sadržaja i počinje zatvorena.
      document.body.classList.add('filters-closed');
      $('#sidebar').classList.remove('open');
      $('#scrim').hidden = true;
      $('#drawer-open').setAttribute('aria-expanded', 'false');
    } else {
      // Sto: traka je kolona; podrazumevano otvorena, bez zastora.
      document.body.classList.remove('filters-closed');
      $('#sidebar').classList.remove('open');
      $('#scrim').hidden = true;
      $('#drawer-open').setAttribute('aria-expanded', 'true');
      osveziKartu();
    }
  }

  $('#drawer-open').addEventListener('click', function () {
    if (document.body.classList.contains('filters-closed') ||
        (uzak.matches && !$('#sidebar').classList.contains('open'))) {
      otvoriFioku();
    } else {
      zatvoriFioku(true);
    }
  });
  $('#drawer-close').addEventListener('click', function () { zatvoriFioku(true); });
  $('#drawer-apply').addEventListener('click', function () { zatvoriFioku(true); });
  $('#scrim').addEventListener('click', function () { zatvoriFioku(true); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && $('#lightbox').hidden) zatvoriFioku(true);
  });

  uzak.addEventListener('change', uskladiFiokuSaSirinom);
  uskladiFiokuSaSirinom();

  var legToggle = $('#legend-toggle');
  legToggle.addEventListener('click', function () {
    if (!telefon.matches) return;
    legToggle.setAttribute('aria-expanded',
      legToggle.getAttribute('aria-expanded') === 'true' ? 'false' : 'true');
  });
  function legendaPremaSirini() {
    legToggle.setAttribute('aria-expanded', telefon.matches ? 'false' : 'true');
  }
  telefon.addEventListener('change', legendaPremaSirini);
  legendaPremaSirini();

  /* ============================ INIT ============================ */

  function renderLegend() {
    $('#legend-title').textContent = t('legend.title');
    $('#legend-list').innerHTML = CUL_KEYS.map(function (k) {
      var cu = META.cultures[k];
      return '<li><span class="dot" style="background:' + cu.color + '"></span>' + esc(culLabel(k)) + '</li>';
    }).join('') +
      '<li><span class="dot" style="background:transparent;border:2px solid var(--fg-dim)"></span>' +
      t('legend.hollow') + '</li>' +
      '<li><span class="legend-museum-swatch"></span>' + t('legend.museums') + '</li>';
    $('#legend-note').textContent = t('legend.note');
  }

  function osveziChipNatpise() {
    (dugmad.culture || []).forEach(function (chip) {
      chip.setAttribute('title', culLabel(chip.dataset.val));
    });
    (dugmad.country || []).forEach(function (chip) {
      chip.setAttribute('title', zemlja(chip.dataset.val));
    });
    Object.keys(padajuci).forEach(function (key) {
      var sel = padajuci[key];
      if (!sel) return;
      var allOpt = sel.options[0];
      if (allOpt && !allOpt.value) allOpt.textContent = t('filter.all');
      [].forEach.call(sel.options, function (opt) {
        if (!opt.value) return;
        var nMatch = /\((\d+)\)\s*$/.exec(opt.textContent);
        var n = nMatch ? nMatch[1] : '0';
        var label;
        if (key === 'sitetype') {
          label = META.sitetypes[opt.value].icon + ' ' + stShort(opt.value);
        } else if (key === 'findtype') {
          label = META.findtypes[opt.value].icon + ' ' + ftLabel(opt.value);
        } else {
          label = opt.getAttribute('data-label') || opt.value;
        }
        opt.setAttribute('data-label', label);
        opt.textContent = label + ' (' + n + ')';
      });
    });
  }

  function osveziJezik() {
    mapa.setLabelLang(jezikKarte());
    /* Smoke test može da isključi težak refresh (tabela 600+ redova × 2)
       i da proveri samo chrome. U pregledaču zastavica nije postavljena. */
    if (window.__VINCA_SKIP_LANG_UI) {
      renderLegend();
      ispisiOpseg();
      return;
    }
    window.__VINCA_MUTE_PISMO = true;
    try {
      osveziChipNatpise();
      ispisiOpseg();
      renderLegend();
      renderAbout();
      apply();
      if ($('#detail').classList.contains('open')) {
        if (otvorenoMuzej) openMuseumDetail(otvorenoMuzej);
        else if (otvoreno) openDetail(otvoreno);
      }
    } finally {
      window.__VINCA_MUTE_PISMO = false;
    }
  }

  document.addEventListener('vinca:lang', osveziJezik);
  // Prelaz ćirilica ↔ latinica ne menja jezik, ali menja pismo imena na karti.
  document.addEventListener('vinca:pismo', function () { mapa.setLabelLang(jezikKarte()); });

  ispisiOpseg();
  renderLegend();
  renderAbout();
  apply();

  console.log('VINČA-CORPUS: ' + ALL.length + ' nalazišta, ' +
    ALL.reduce(function (a, s) { return a + (s._findsVisible || s._finds).length; }, 0) + ' predmeta učitano.');
})();
