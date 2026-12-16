/* STATISTIKA — grafikoni nad trenutno filtriranim skupom nalazišta.
 * Zavisi od Chart.js (globalni Chart) i VINCA / VINCA_I18N. */
(function () {
  'use strict';

  var META = (window.VINCA && window.VINCA.meta) || {};
  var charts = {};
  var shellLang = null;
  var lastSites = null;
  var PALETTE = [
    '#d4a12a', '#cf7a3a', '#6fae4a', '#2fb3a8', '#a678d8',
    '#e05c4a', '#4a90d9', '#c9a227', '#8b9bb4', '#5c6b7a',
    '#b86b3a', '#3d9b8f', '#9a6bb5', '#d47a6a'
  ];

  function I18N() { return window.VINCA_I18N; }
  function t(key, vars) {
    var i = I18N();
    return i ? i.t(key, vars) : key;
  }
  /* Chart.js crta po canvasu — DOM-preslovljavanje ga ne dira. */
  function scr(s) {
    var p = window.VINCA_PISMO;
    return p && p.prikaži ? p.prikaži(s) : String(s == null ? '' : s);
  }
  function ct(key, vars) { return scr(t(key, vars)); }
  function lang() {
    var i = I18N();
    return i ? i.tekući() : 'sr';
  }
  function culOrder(c) {
    return (META.cultures[c] && META.cultures[c].order) || 0;
  }
  function culKeys() {
    return Object.keys(META.cultures || {}).sort(function (a, b) {
      return culOrder(a) - culOrder(b);
    });
  }
  function culLabel(k) {
    var i = I18N();
    return i ? i.cultureField(k, 'label') : (META.cultures[k] || {}).label || k;
  }
  function culShort(k) {
    return scr((META.cultures[k] && META.cultures[k].short) || k);
  }
  function culColor(k) {
    return (META.cultures[k] && META.cultures[k].color) || '#8b9bb4';
  }
  function stShort(k) {
    var i = I18N();
    var s = i ? i.sitetypeField(k, 'short') : (META.sitetypes[k] || {}).short || k;
    return scr(s);
  }
  function ftLabel(k) {
    var i = I18N();
    var s = i ? i.findtypeLabel(k) : ((META.findtypes[k] || {}).label || k);
    return scr(s);
  }
  function confTxt(k) {
    var i = I18N();
    var s = i ? i.confLabel(k) : ((META.conf[k] || {}).label || k);
    return scr(s);
  }
  function zemlja(name) {
    var i = I18N();
    var s = i ? i.countryName(name) : name;
    return scr(s);
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0');
  }

  function destroyAll() {
    Object.keys(charts).forEach(function (id) {
      try { charts[id].destroy(); } catch (e) { /* ignore */ }
      delete charts[id];
    });
  }

  /* Boje grafikona čitaju CSS promenljive teme, pa prate svetlu i tamnu. */
  function cssVar(name, fallback) {
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
      return v || fallback;
    } catch (e) { return fallback; }
  }
  function gridC() { return cssVar('--line-soft', '#21262f'); }

  function themeDefaults() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.color = cssVar('--fg-dim', '#9aa3b2');
    Chart.defaults.borderColor = cssVar('--line', '#2a313c');
    Chart.defaults.font.family = 'Segoe UI, Inter, system-ui, sans-serif';
    Chart.defaults.font.size = 13;
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
    Chart.defaults.plugins.legend.labels.boxHeight = 12;
    Chart.defaults.plugins.tooltip.backgroundColor = cssVar('--bg2', '#1a1f28');
    Chart.defaults.plugins.tooltip.titleColor = cssVar('--fg', '#e8ebf0');
    Chart.defaults.plugins.tooltip.bodyColor = cssVar('--fg-soft', '#cdd3dc');
    Chart.defaults.plugins.tooltip.borderColor = cssVar('--line', '#313846');
    Chart.defaults.plugins.tooltip.borderWidth = 1;
    Chart.defaults.plugins.tooltip.callbacks = Chart.defaults.plugins.tooltip.callbacks || {};
    Chart.defaults.plugins.tooltip.callbacks.label = tipLabelAbsPct;
  }

  /* Apsolutni broj + udeo (%). Za stacked = udeo u stubu; inače udeo u seriji. */
  function tipValue(ctx) {
    if (typeof ctx.raw === 'number') return ctx.raw;
    var p = ctx.parsed;
    if (p == null) return 0;
    if (typeof p === 'number') return p;
    var axis = (ctx.chart.options && ctx.chart.options.indexAxis) || 'x';
    if (axis === 'y') return Number(p.x) || 0;
    if (p.y != null) return Number(p.y) || 0;
    if (p.x != null) return Number(p.x) || 0;
    return 0;
  }

  function tipSum(ctx) {
    var chart = ctx.chart;
    var type = chart.config.type;
    var sum = 0;
    if (type === 'doughnut' || type === 'pie') {
      (ctx.dataset.data || []).forEach(function (x) { sum += Number(x) || 0; });
      return sum;
    }
    if (ctx.dataset.stack) {
      chart.data.datasets.forEach(function (ds, i) {
        var meta = chart.getDatasetMeta(i);
        if (meta && meta.hidden) return;
        if (ds.stack !== ctx.dataset.stack) return;
        sum += Number(ds.data[ctx.dataIndex]) || 0;
      });
      return sum;
    }
    (ctx.dataset.data || []).forEach(function (x) { sum += Number(x) || 0; });
    return sum;
  }

  function tipLabelAbsPct(ctx) {
    var v = tipValue(ctx);
    var sum = tipSum(ctx);
    var pct = sum ? Math.round((v / sum) * 100) : 0;
    var name = ctx.dataset.label || ctx.label || '';
    if (name) return ' ' + name + ': ' + fmt(v) + ' (' + pct + '%)';
    return ' ' + fmt(v) + ' (' + pct + '%)';
  }

  function countBy(items, keyFn) {
    var m = {};
    items.forEach(function (it) {
      var k = keyFn(it);
      if (k == null || k === '') return;
      m[k] = (m[k] || 0) + 1;
    });
    return m;
  }

  function sortedEntries(map, limit) {
    var arr = Object.keys(map).map(function (k) {
      return { key: k, n: map[k] };
    }).sort(function (a, b) { return b.n - a.n || String(a.key).localeCompare(String(b.key), 'sr'); });
    if (limit && arr.length > limit) {
      var head = arr.slice(0, limit - 1);
      var rest = arr.slice(limit - 1).reduce(function (s, x) { return s + x.n; }, 0);
      head.push({ key: '__other__', n: rest });
      return head;
    }
    return arr;
  }

  function imgBucket(s) {
    if (s._slike && s._slike.length) return 'free';
    if (s._finds && s._finds.length) return 'link';
    return 'none';
  }

  function densityBucket(n) {
    if (n <= 0) return '0';
    if (n === 1) return '1';
    if (n <= 5) return '2_5';
    if (n <= 10) return '6_10';
    return '10p';
  }

  function centuryBins(sites) {
    var span = META.span || { from: -9500, to: -2200 };
    var fromC = Math.floor(span.from / 100) * 100;
    var toC = Math.ceil(span.to / 100) * 100;
    var labels = [];
    var centuries = [];
    for (var y = fromC; y <= toC; y += 100) {
      centuries.push(y);
      labels.push(String(Math.abs(y)));
    }
    var keys = culKeys();
    var series = {};
    keys.forEach(function (c) {
      series[c] = centuries.map(function () { return 0; });
    });
    sites.forEach(function (s) {
      var a = s.from;
      var b = s.to;
      if (a == null || b == null) return;
      if (a > b) { var tmp = a; a = b; b = tmp; }
      centuries.forEach(function (cy, i) {
        var cEnd = cy + 99;
        if (a <= cEnd && b >= cy) {
          if (series[s.culture]) series[s.culture][i]++;
        }
      });
    });
    return { labels: labels, series: series, keys: keys };
  }

  function artefactCoverage(sites) {
    var official = 0;
    var published = 0;
    sites.forEach(function (s) {
      if (s.nfig > 0) official += s.nfig;
      (s._finds || []).forEach(function (f) {
        if (f._dupHide) return;
        published++;
      });
    });
    var unpublished = Math.max(0, official - published);
    return {
      official: official,
      published: published,
      unpublished: unpublished
    };
  }

  function coverageDoughnut(id, cov) {
    upsert(id, {
      type: 'doughnut',
      data: {
        labels: [
          ct('stats.cov.unpublished'),
          ct('stats.cov.published')
        ],
        datasets: [{
          data: [cov.unpublished, cov.published],
          backgroundColor: ['#d4a12a', '#4a90d9'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { font: { size: 13 } } },
          tooltip: {
            callbacks: {
              label: tipLabelAbsPct,
              afterBody: function () {
                return [
                  ct('stats.cov.tip_official') + ': ' + fmt(cov.official),
                  ct('stats.cov.tip_published') + ': ' + fmt(cov.published)
                ];
              }
            }
          }
        }
      }
    });
  }

  function kpi(sites) {
    var finds = 0, nfig = 0, images = 0;
    var countries = {}, museums = {};
    sites.forEach(function (s) {
      finds += (s._finds && s._finds.length) || 0;
      if (s.nfig > 0) nfig += s.nfig;
      // Samo slobodne licence: oznaka je „slobodnih slika". Slike objavljene
      // uz ličnu dozvolu autora vide se u galeriji, ali se ovde ne broje.
      (s._slike || []).forEach(function (f) { if (f._free) images++; });
      if (s._drzava) countries[s._drzava] = 1;
      (s.museum || []).forEach(function (m) {
        if (m) museums[m] = 1;
      });
    });
    return {
      sites: sites.length,
      finds: finds,
      nfig: nfig,
      images: images,
      countries: Object.keys(countries).length,
      museums: Object.keys(museums).length
    };
  }

  function buildShell(wrap) {
    var chartIds = [
      'artefacts_cov',
      'sites_country', 'sites_culture',
      'rs_ro_gap',
      'sr_docs',
      'nfig_culture', 'finds_type',
      'sitetype', 'images', 'conf',
      'chrono', 'cul_country', 'museums', 'density'
    ];
    var notes = {
      artefacts_cov: 'stats.note.artefacts_cov',
      rs_ro_gap: 'stats.note.rs_ro_gap',
      sr_docs: 'stats.note.sr_docs',
      nfig_culture: 'stats.note.nfig',
      chrono: 'stats.note.chrono'
    };
    var pieIds = {
      artefacts_cov: 1,
      sites_country: 1,
      sites_culture: 1,
      sr_docs: 1
    };
    var html =
      '<div class="stats-head">' +
        '<p class="stats-intro">' + esc(t('stats.intro')) + '</p>' +
        '<p class="stats-note">' + esc(t('stats.note.filters')) + '</p>' +
      '</div>' +
      '<div class="statgrid stats-kpi" id="stats-kpi"></div>' +
      '<div class="stats-grid">';
    chartIds.forEach(function (id) {
      var wide = id === 'chrono' || id === 'cul_country' ||
        id === 'artefacts_cov' || id === 'rs_ro_gap' || id === 'sr_docs';
      var pie = !!pieIds[id];
      var title = t('stats.chart.' + id);
      html +=
        '<article class="stats-card' + (wide ? ' stats-card-wide' : '') +
          '" data-chart="' + id + '">' +
          '<h3 class="stats-card-title" data-i18n-chart="' + id + '">' +
            esc(title) + '</h3>' +
          (notes[id] ? '<p class="stats-card-note" data-i18n-note="' + notes[id] + '">' +
            esc(t(notes[id])) + '</p>' : '') +
          '<div class="stats-canvas-wrap' +
            (pie || id === 'rs_ro_gap' ? ' stats-canvas-pie' : '') +
            '"><canvas id="chart-' + id + '" aria-label="' +
            esc(title) + '"></canvas></div>' +
          (id === 'artefacts_cov'
            ? '<blockquote class="stats-card-analysis" id="stats-cov-analysis"></blockquote>'
            : '') +
          (id === 'rs_ro_gap'
            ? '<blockquote class="stats-card-analysis" id="stats-rsro-analysis"></blockquote>'
            : '') +
          (id === 'sr_docs'
            ? '<blockquote class="stats-card-analysis" id="stats-srdocs-analysis"></blockquote>'
            : '') +
        '</article>';
    });
    html += '</div>';
    wrap.innerHTML = html;
    shellLang = lang();
  }

  function renderKpis(wrap, sites) {
    var k = kpi(sites);
    var el = wrap.querySelector('#stats-kpi');
    if (!el) return;
    var items = [
      ['sites', k.sites],
      ['finds', k.finds],
      ['nfig', k.nfig],
      ['images', k.images],
      ['countries', k.countries],
      ['museums', k.museums]
    ];
    el.innerHTML = items.map(function (it) {
      return '<div class="stat" data-kpi="' + it[0] + '"><div class="v">' + fmt(it[1]) +
        '</div><div class="k">' + esc(t('stats.k.' + it[0])) + '</div></div>';
    }).join('');
  }

  function upsert(id, config) {
    if (typeof Chart === 'undefined') return;
    var canvas = document.getElementById('chart-' + id);
    if (!canvas) return;
    if (charts[id]) {
      try { charts[id].destroy(); } catch (e) { /* ignore */ }
      delete charts[id];
    }
    charts[id] = new Chart(canvas.getContext('2d'), config);
  }

  function barOpts(indexAxis, xTitle, yTitle) {
    return {
      responsive: true,
      maintainAspectRatio: false,
      indexAxis: indexAxis || 'x',
      plugins: { legend: { display: false } },
      scales: {
        x: {
          grid: { color: gridC() },
          title: xTitle ? { display: true, text: scr(xTitle) } : undefined,
          ticks: { autoSkip: true, maxRotation: 0 }
        },
        y: {
          grid: { color: gridC() },
          title: yTitle ? { display: true, text: scr(yTitle) } : undefined,
          beginAtZero: true,
          ticks: { precision: 0 }
        }
      }
    };
  }

  function doughnutOpts() {
    return {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'right', labels: { font: { size: 12 } } }
      }
    };
  }

  function countryTotals(sites, name) {
    var sitesN = 0;
    var nfigN = 0;
    sites.forEach(function (s) {
      if ((s._drzava || s.country) !== name) return;
      sitesN++;
      if (s.nfig > 0) nfigN += s.nfig;
    });
    return { sites: sitesN, nfig: nfigN };
  }

  /* Dual-axis: same chart scale would hide the story (nfig ≫ sites).
     Left axis = sites, right = Σ nfig — Serbia’s site bar dwarfs Romania’s,
     while the nfig bars stay nearly level. */
  function renderRsRoGap(sites) {
    var card = document.querySelector('[data-chart="rs_ro_gap"]');
    var analysis = document.getElementById('stats-rsro-analysis');
    var rs = countryTotals(sites, 'Srbija');
    var ro = countryTotals(sites, 'Rumunija');
    if (!rs.sites && !ro.sites) {
      if (card) card.style.display = 'none';
      if (charts.rs_ro_gap) {
        try { charts.rs_ro_gap.destroy(); } catch (e) { /* ignore */ }
        delete charts.rs_ro_gap;
      }
      return;
    }
    if (card) card.style.display = '';

    var sitesRatio = ro.sites ? (rs.sites / ro.sites) : 0;
    var densRs = rs.sites ? rs.nfig / rs.sites : 0;
    var densRo = ro.sites ? ro.nfig / ro.sites : 0;
    var densRatio = densRs > 0 ? densRo / densRs : 0;
    var dec = lang() === 'en' ? '.' : ',';
    function f1(n) { return n.toFixed(1).replace('.', dec); }

    if (analysis) {
      analysis.textContent = t('stats.analysis.rs_ro_gap', {
        sitesRs: fmt(rs.sites),
        sitesRo: fmt(ro.sites),
        sitesRatio: sitesRatio ? f1(sitesRatio) : '—',
        nfigRs: fmt(rs.nfig),
        nfigRo: fmt(ro.nfig),
        densRs: f1(densRs),
        densRo: f1(densRo),
        densRatio: densRatio ? String(Math.round(densRatio)) : '—'
      });
    }

    upsert('rs_ro_gap', {
      type: 'bar',
      data: {
        labels: [zemlja('Srbija'), zemlja('Rumunija')],
        datasets: [
          {
            label: ct('stats.rsro.sites'),
            data: [rs.sites, ro.sites],
            backgroundColor: '#d4a12a',
            borderWidth: 0,
            yAxisID: 'y',
            order: 2,
            barPercentage: 0.7,
            categoryPercentage: 0.65
          },
          {
            label: ct('stats.rsro.nfig'),
            data: [rs.nfig, ro.nfig],
            backgroundColor: '#4a90d9',
            borderWidth: 0,
            yAxisID: 'y1',
            order: 1,
            barPercentage: 0.7,
            categoryPercentage: 0.65
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top', labels: { font: { size: 13 } } }
        },
        scales: {
          x: {
            grid: { color: gridC() },
            ticks: { font: { size: 14, weight: '600' } }
          },
          y: {
            type: 'linear',
            position: 'left',
            beginAtZero: true,
            grid: { color: gridC() },
            title: {
              display: true,
              text: ct('stats.rsro.sites'),
              color: '#d4a12a'
            },
            ticks: { precision: 0, color: '#d4a12a' }
          },
          y1: {
            type: 'linear',
            position: 'right',
            beginAtZero: true,
            grid: { drawOnChartArea: false },
            title: {
              display: true,
              text: ct('stats.rsro.nfig'),
              color: '#4a90d9'
            },
            ticks: { precision: 0, color: '#4a90d9' }
          }
        }
      }
    });
  }

  function siteHasDocumentedArtefacts(s) {
    if (s.nfig > 0) return true;
    var finds = s._finds || [];
    for (var i = 0; i < finds.length; i++) {
      if (!finds[i]._dupHide) return true;
    }
    return false;
  }

  function renderSrDocs(sites) {
    var card = document.querySelector('[data-chart="sr_docs"]');
    var analysis = document.getElementById('stats-srdocs-analysis');
    var withDocs = 0;
    var without = 0;
    sites.forEach(function (s) {
      if ((s._drzava || s.country) !== 'Srbija') return;
      if (siteHasDocumentedArtefacts(s)) withDocs++;
      else without++;
    });
    var total = withDocs + without;
    if (!total) {
      if (card) card.style.display = 'none';
      if (charts.sr_docs) {
        try { charts.sr_docs.destroy(); } catch (e) { /* ignore */ }
        delete charts.sr_docs;
      }
      return;
    }
    if (card) card.style.display = '';

    var pctZero = Math.round((100 * without) / total);
    var pctDocs = Math.round((100 * withDocs) / total);
    if (analysis) {
      analysis.textContent = t('stats.analysis.sr_docs', {
        withDocs: fmt(withDocs),
        without: fmt(without),
        total: fmt(total),
        pctZero: pctZero,
        pctDocs: pctDocs
      });
    }

    upsert('sr_docs', {
      type: 'doughnut',
      data: {
        labels: [
          ct('stats.srdocs.with'),
          ct('stats.srdocs.without')
        ],
        datasets: [{
          data: [withDocs, without],
          backgroundColor: ['#4a90d9', '#5c6b7a'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { font: { size: 13 } } }
        }
      }
    });
  }

  function updateCharts(sites) {
    themeDefaults();
    var keys = culKeys();

    /* 0. Published vs unpublished (Σ nfig remainder in stores) */
    var covAll = artefactCoverage(sites);
    coverageDoughnut('artefacts_cov', covAll);
    var analysisEl = document.getElementById('stats-cov-analysis');
    if (analysisEl) {
      var pctHidden = covAll.official
        ? Math.round((100 * covAll.unpublished) / covAll.official)
        : 0;
      analysisEl.textContent = t('stats.analysis.artefacts_cov', { pct: pctHidden });
    }

    /* 1. Sites by country (pie) */
    var byCtry = countBy(sites, function (s) { return s._drzava || s.country; });
    var ctryEnt = sortedEntries(byCtry, 10);
    upsert('sites_country', {
      type: 'doughnut',
      data: {
        labels: ctryEnt.map(function (e) {
          return e.key === '__other__' ? ct('stats.other') : zemlja(e.key);
        }),
        datasets: [{
          data: ctryEnt.map(function (e) { return e.n; }),
          backgroundColor: ctryEnt.map(function (_, i) { return PALETTE[i % PALETTE.length]; }),
          borderWidth: 0
        }]
      },
      options: doughnutOpts()
    });

    /* 2. Sites by culture (pie) */
    var byCul = countBy(sites, function (s) { return s.culture; });
    upsert('sites_culture', {
      type: 'doughnut',
      data: {
        labels: keys.map(culShort),
        datasets: [{
          data: keys.map(function (k) { return byCul[k] || 0; }),
          backgroundColor: keys.map(culColor),
          borderWidth: 0
        }]
      },
      options: doughnutOpts()
    });

    /* 3. Serbia vs Romania: sites ≫ but Σ nfig ≈ — dual-axis grouped bars */
    renderRsRoGap(sites);

    /* 3b. Serbia: sites with documented nfig vs nfig=0 */
    renderSrDocs(sites);

    /* 4. Σ nfig by culture */
    var nfigCul = {};
    keys.forEach(function (k) { nfigCul[k] = 0; });
    sites.forEach(function (s) {
      if (s.nfig > 0) nfigCul[s.culture] = (nfigCul[s.culture] || 0) + s.nfig;
    });
    upsert('nfig_culture', {
      type: 'bar',
      data: {
        labels: keys.map(culShort),
        datasets: [{
          data: keys.map(function (k) { return nfigCul[k] || 0; }),
          backgroundColor: keys.map(culColor),
          borderWidth: 0
        }]
      },
      options: barOpts('y', t('stats.axis.nfig'), null)
    });

    /* 4. Finds by type */
    var finds = [];
    sites.forEach(function (s) {
      (s._finds || []).forEach(function (f) { finds.push(f); });
    });
    var byFt = countBy(finds, function (f) { return f.type; });
    var ftKeys = Object.keys(META.findtypes || {}).filter(function (k) { return byFt[k]; });
    if (!ftKeys.length) ftKeys = Object.keys(byFt);
    upsert('finds_type', {
      type: 'doughnut',
      data: {
        labels: ftKeys.map(ftLabel),
        datasets: [{
          data: ftKeys.map(function (k) { return byFt[k] || 0; }),
          backgroundColor: ftKeys.map(function (_, i) { return PALETTE[i % PALETTE.length]; }),
          borderWidth: 0
        }]
      },
      options: doughnutOpts()
    });

    /* 5. Site types */
    var bySt = countBy(sites, function (s) { return s.sitetype; });
    var stKeys = Object.keys(META.sitetypes || {}).filter(function (k) { return bySt[k]; });
    if (!stKeys.length) stKeys = Object.keys(bySt);
    upsert('sitetype', {
      type: 'doughnut',
      data: {
        labels: stKeys.map(stShort),
        datasets: [{
          data: stKeys.map(function (k) { return bySt[k] || 0; }),
          backgroundColor: stKeys.map(function (_, i) { return PALETTE[i % PALETTE.length]; }),
          borderWidth: 0
        }]
      },
      options: doughnutOpts()
    });

    /* 6. Image coverage */
    var imgMap = countBy(sites, imgBucket);
    var imgOrder = ['free', 'link', 'none'];
    var imgColors = { free: '#2fb3a8', link: '#d4a12a', none: '#5c6b7a' };
    upsert('images', {
      type: 'doughnut',
      data: {
        labels: imgOrder.map(function (k) { return ct('stats.img.' + k); }),
        datasets: [{
          data: imgOrder.map(function (k) { return imgMap[k] || 0; }),
          backgroundColor: imgOrder.map(function (k) { return imgColors[k]; }),
          borderWidth: 0
        }]
      },
      options: doughnutOpts()
    });

    /* 7. Confidence */
    var confOrder = ['visoka', 'srednja', 'niska'];
    var byConf = countBy(sites, function (s) { return s.conf; });
    var confColors = { visoka: '#6fae4a', srednja: '#d4a12a', niska: '#e05c4a' };
    upsert('conf', {
      type: 'bar',
      data: {
        labels: confOrder.map(confTxt),
        datasets: [{
          data: confOrder.map(function (k) { return byConf[k] || 0; }),
          backgroundColor: confOrder.map(function (k) { return confColors[k]; }),
          borderWidth: 0
        }]
      },
      options: barOpts('x', null, t('stats.axis.sites'))
    });

    /* 9. Chronology occupancy stacked by culture */
    var chron = centuryBins(sites);
    upsert('chrono', {
      type: 'bar',
      data: {
        labels: chron.labels,
        datasets: chron.keys.map(function (c) {
          return {
            label: culShort(c),
            data: chron.series[c],
            backgroundColor: culColor(c),
            borderWidth: 0,
            stack: 'occ'
          };
        })
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'bottom', labels: { font: { size: 12 } } }
        },
        scales: {
          x: {
            stacked: true,
            grid: { color: gridC() },
            title: { display: true, text: ct('stats.axis.bce') },
            ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 18 }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            grid: { color: gridC() },
            title: { display: true, text: ct('stats.axis.sites') },
            ticks: { precision: 0 }
          }
        }
      }
    });

    /* 10. Culture × country stacked */
    var ctryAll = sortedEntries(byCtry, 10).filter(function (e) { return e.key !== '__other__'; });
    if (!ctryAll.length) {
      ctryAll = sortedEntries(byCtry, 8);
    }
    var culCtry = {};
    keys.forEach(function (c) {
      culCtry[c] = ctryAll.map(function () { return 0; });
    });
    var ctryIndex = {};
    ctryAll.forEach(function (e, i) { ctryIndex[e.key] = i; });
    sites.forEach(function (s) {
      var d = s._drzava || s.country;
      if (ctryIndex[d] == null) return;
      if (culCtry[s.culture]) culCtry[s.culture][ctryIndex[d]]++;
    });
    upsert('cul_country', {
      type: 'bar',
      data: {
        labels: ctryAll.map(function (e) {
          return e.key === '__other__' ? ct('stats.other') : zemlja(e.key);
        }),
        datasets: keys.map(function (c) {
          return {
            label: culShort(c),
            data: culCtry[c],
            backgroundColor: culColor(c),
            borderWidth: 0,
            stack: 'cc'
          };
        })
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        indexAxis: 'y',
        plugins: {
          legend: { position: 'bottom', labels: { font: { size: 12 } } }
        },
        scales: {
          x: {
            stacked: true,
            beginAtZero: true,
            grid: { color: gridC() },
            title: { display: true, text: ct('stats.axis.sites') },
            ticks: { precision: 0 }
          },
          y: { stacked: true, grid: { color: gridC() } }
        }
      }
    });

    /* 11. Top museums */
    var musMap = {};
    sites.forEach(function (s) {
      (s.museum || []).forEach(function (m) {
        if (!m) return;
        musMap[m] = (musMap[m] || 0) + 1;
      });
    });
    var musEnt = sortedEntries(musMap, 12);
    upsert('museums', {
      type: 'bar',
      data: {
        labels: musEnt.map(function (e) {
          if (e.key === '__other__') return ct('stats.other');
          /* Nazivi muzeja ostaju latinicom (strana imena / data-lat praksa). */
          var lab = e.key;
          return lab.length > 42 ? lab.slice(0, 40) + '…' : lab;
        }),
        datasets: [{
          data: musEnt.map(function (e) { return e.n; }),
          backgroundColor: musEnt.map(function (_, i) { return PALETTE[i % PALETTE.length]; }),
          borderWidth: 0
        }]
      },
      options: barOpts('y', t('stats.axis.sites'), null)
    });

    /* 12. Catalogue density */
    var densOrder = ['0', '1', '2_5', '6_10', '10p'];
    var densMap = {};
    densOrder.forEach(function (k) { densMap[k] = 0; });
    sites.forEach(function (s) {
      var b = densityBucket((s._finds && s._finds.length) || 0);
      densMap[b]++;
    });
    upsert('density', {
      type: 'bar',
      data: {
        labels: densOrder.map(function (k) { return ct('stats.density.' + k); }),
        datasets: [{
          data: densOrder.map(function (k) { return densMap[k] || 0; }),
          backgroundColor: '#4a90d9',
          borderWidth: 0
        }]
      },
      options: barOpts('x', t('stats.axis.finds'), t('stats.axis.sites'))
    });
  }

  function render(sites, force) {
    var wrap = document.getElementById('statswrap');
    if (!wrap) return;
    sites = sites || [];
    lastSites = sites;

    /* Teški Chart.js crteži samo dok je tab vidljiv — inače apply() na karti
       ne sme da čeka 12 platna u display:none (i CDN greška ne sme da ruši app). */
    var view = document.getElementById('view-stats');
    if (!force && view && !view.classList.contains('active')) return;

    try {
      if (!sites.length) {
        destroyAll();
        shellLang = null;
        wrap.innerHTML = '<p class="stats-empty">' + esc(t('stats.empty')) + '</p>';
        return;
      }

      if (shellLang !== lang() || !wrap.querySelector('.stats-grid') ||
          !document.getElementById('chart-artefacts_cov') ||
          !document.getElementById('stats-cov-analysis') ||
          !document.getElementById('chart-rs_ro_gap') ||
          !document.getElementById('chart-sr_docs') ||
          document.getElementById('chart-artefacts_cov_c0')) {
        destroyAll();
        buildShell(wrap);
      } else {
        wrap.querySelectorAll('[data-i18n-chart]').forEach(function (el) {
          var id = el.getAttribute('data-i18n-chart');
          el.textContent = t('stats.chart.' + id);
        });
        wrap.querySelectorAll('[data-i18n-note]').forEach(function (el) {
          el.textContent = t(el.getAttribute('data-i18n-note'));
        });
        var intro = wrap.querySelector('.stats-intro');
        if (intro) intro.textContent = t('stats.intro');
        var note = wrap.querySelector('.stats-note');
        if (note) note.textContent = t('stats.note.filters');
      }

      renderKpis(wrap, sites);
      updateCharts(sites);
    } catch (err) {
      console.warn('VINCA_STATS.render failed', err);
    }
  }

  function resize() {
    Object.keys(charts).forEach(function (id) {
      try { charts[id].resize(); } catch (e) { /* ignore */ }
    });
  }

  window.VINCA_STATS = {
    render: render,
    kpi: kpi,
    destroy: destroyAll,
    resize: resize
  };

  /* Canvas legende ne prolaze kroz DOM-preslovljavanje — ponovo iscrtaj. */
  document.addEventListener('vinca:pismo', function () {
    var view = document.getElementById('view-stats');
    if (!view || !view.classList.contains('active')) return;
    if (lastSites) render(lastSites, true);
  });
})();
