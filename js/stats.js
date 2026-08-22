/* STATISTIKA — grafikoni nad trenutno filtriranim skupom nalazišta.
 * Zavisi od Chart.js (globalni Chart) i VINCA / VINCA_I18N. */
(function () {
  'use strict';

  var META = (window.VINCA && window.VINCA.meta) || {};
  var charts = {};
  var shellLang = null;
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
    return (META.cultures[k] && META.cultures[k].short) || k;
  }
  function culColor(k) {
    return (META.cultures[k] && META.cultures[k].color) || '#8b9bb4';
  }
  function stShort(k) {
    var i = I18N();
    return i ? i.sitetypeField(k, 'short') : (META.sitetypes[k] || {}).short || k;
  }
  function ftLabel(k) {
    var i = I18N();
    return i ? i.findtypeLabel(k) : ((META.findtypes[k] || {}).label || k);
  }
  function confTxt(k) {
    var i = I18N();
    return i ? i.confLabel(k) : ((META.conf[k] || {}).label || k);
  }
  function zemlja(name) {
    var i = I18N();
    return i ? i.countryName(name) : name;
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

  function themeDefaults() {
    if (typeof Chart === 'undefined') return;
    Chart.defaults.color = '#9aa3b2';
    Chart.defaults.borderColor = '#2a313c';
    Chart.defaults.font.family = 'Segoe UI, Inter, system-ui, sans-serif';
    Chart.defaults.font.size = 11;
    Chart.defaults.plugins.legend.labels.boxWidth = 12;
    Chart.defaults.plugins.legend.labels.boxHeight = 12;
    Chart.defaults.plugins.tooltip.backgroundColor = '#1a1f28';
    Chart.defaults.plugins.tooltip.titleColor = '#e8ebf0';
    Chart.defaults.plugins.tooltip.bodyColor = '#cdd3dc';
    Chart.defaults.plugins.tooltip.borderColor = '#313846';
    Chart.defaults.plugins.tooltip.borderWidth = 1;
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
    var cc = 0;
    sites.forEach(function (s) {
      if (s.nfig > 0) official += s.nfig;
      (s._finds || []).forEach(function (f) {
        if (f._dupHide) return;
        published++;
        if (f._free) cc++;
      });
    });
    /* Nested partition: CC ⊆ published; published usually ⊆ official (depot remainder). */
    var depot = Math.max(0, official - published);
    var publishedNoCc = Math.max(0, published - cc);
    return {
      official: official,
      published: published,
      cc: cc,
      depot: depot,
      publishedNoCc: publishedNoCc
    };
  }

  function topCountries(sites, n) {
    var byCtry = countBy(sites, function (s) { return s._drzava || s.country; });
    return sortedEntries(byCtry, null).slice(0, n || 3);
  }

  function coverageDoughnut(id, cov) {
    upsert(id, {
      type: 'doughnut',
      data: {
        labels: [
          t('stats.cov.depot'),
          t('stats.cov.published_nocc'),
          t('stats.cov.cc')
        ],
        datasets: [{
          data: [cov.depot, cov.publishedNoCc, cov.cc],
          backgroundColor: ['#d4a12a', '#4a90d9', '#2fb3a8'],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { font: { size: 11 } } },
          tooltip: {
            callbacks: {
              label: function (ctx) {
                var v = ctx.raw || 0;
                var sum = (ctx.dataset.data || []).reduce(function (a, b) { return a + b; }, 0);
                var pct = sum ? Math.round((v / sum) * 100) : 0;
                return ' ' + ctx.label + ': ' + fmt(v) + ' (' + pct + '%)';
              },
              afterBody: function () {
                return [
                  t('stats.cov.tip_official') + ': ' + fmt(cov.official),
                  t('stats.cov.tip_published') + ': ' + fmt(cov.published),
                  t('stats.cov.tip_cc') + ': ' + fmt(cov.cc)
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
      images += (s._slike && s._slike.length) || 0;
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
      'artefacts_cov', 'artefacts_cov_top3',
      'sites_culture', 'sites_country', 'nfig_culture', 'finds_type',
      'sitetype', 'images', 'license', 'conf',
      'chrono', 'cul_country', 'museums', 'density'
    ];
    var notes = {
      artefacts_cov: 'stats.note.artefacts_cov',
      artefacts_cov_top3: 'stats.note.artefacts_cov_top3',
      nfig_culture: 'stats.note.nfig',
      chrono: 'stats.note.chrono'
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
        id === 'artefacts_cov' || id === 'artefacts_cov_top3';
      var pie = id === 'artefacts_cov' || id === 'artefacts_cov_top3';
      html +=
        '<article class="stats-card' + (wide ? ' stats-card-wide' : '') +
          '" data-chart="' + id + '">' +
          '<h3 class="stats-card-title" data-i18n-chart="' + id + '">' +
            esc(t('stats.chart.' + id)) + '</h3>' +
          (notes[id] ? '<p class="stats-card-note" data-i18n-note="' + notes[id] + '">' +
            esc(t(notes[id])) + '</p>' : '') +
          '<div class="stats-canvas-wrap' + (pie ? ' stats-canvas-pie' : '') +
            '"><canvas id="chart-' + id + '" aria-label="' +
            esc(t('stats.chart.' + id)) + '"></canvas></div>' +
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
          grid: { color: '#21262f' },
          title: xTitle ? { display: true, text: xTitle } : undefined,
          ticks: { autoSkip: true, maxRotation: 0 }
        },
        y: {
          grid: { color: '#21262f' },
          title: yTitle ? { display: true, text: yTitle } : undefined,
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
        legend: { position: 'right', labels: { font: { size: 10 } } }
      }
    };
  }

  function updateCharts(sites) {
    themeDefaults();
    var keys = culKeys();

    /* 0a. Official nfig vs CC-licensed catalogue finds */
    coverageDoughnut('artefacts_cov', artefactCoverage(sites));

    /* 0b. Same, but only sites in top-3 countries by site count */
    var top3 = topCountries(sites, 3);
    var topKeys = {};
    top3.forEach(function (e) { topKeys[e.key] = 1; });
    var topSites = sites.filter(function (s) {
      return topKeys[s._drzava || s.country];
    });
    var topNote = document.querySelector('[data-chart="artefacts_cov_top3"] .stats-card-note');
    if (topNote) {
      var names = top3.map(function (e) {
        return zemlja(e.key) + ' (' + fmt(e.n) + ')';
      }).join(' · ');
      topNote.textContent = names
        ? t('stats.note.artefacts_cov_top3') + ' ' + names
        : t('stats.note.artefacts_cov_top3');
    }
    coverageDoughnut('artefacts_cov_top3', artefactCoverage(topSites));

    /* 1. Sites by culture */
    var byCul = countBy(sites, function (s) { return s.culture; });
    upsert('sites_culture', {
      type: 'bar',
      data: {
        labels: keys.map(culShort),
        datasets: [{
          data: keys.map(function (k) { return byCul[k] || 0; }),
          backgroundColor: keys.map(culColor),
          borderWidth: 0
        }]
      },
      options: barOpts('y', t('stats.axis.sites'), null)
    });

    /* 2. Sites by country */
    var byCtry = countBy(sites, function (s) { return s._drzava || s.country; });
    var ctryEnt = sortedEntries(byCtry, 12);
    upsert('sites_country', {
      type: 'bar',
      data: {
        labels: ctryEnt.map(function (e) {
          return e.key === '__other__' ? t('stats.other') : zemlja(e.key);
        }),
        datasets: [{
          data: ctryEnt.map(function (e) { return e.n; }),
          backgroundColor: ctryEnt.map(function (_, i) { return PALETTE[i % PALETTE.length]; }),
          borderWidth: 0
        }]
      },
      options: barOpts('y', t('stats.axis.sites'), null)
    });

    /* 3. Σ nfig by culture */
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
        labels: imgOrder.map(function (k) { return t('stats.img.' + k); }),
        datasets: [{
          data: imgOrder.map(function (k) { return imgMap[k] || 0; }),
          backgroundColor: imgOrder.map(function (k) { return imgColors[k]; }),
          borderWidth: 0
        }]
      },
      options: doughnutOpts()
    });

    /* 7. License mix */
    var byLic = countBy(finds, function (f) { return f.license || '?'; });
    var licEnt = sortedEntries(byLic, 10);
    upsert('license', {
      type: 'doughnut',
      data: {
        labels: licEnt.map(function (e) {
          return e.key === '__other__' ? t('stats.other') : e.key;
        }),
        datasets: [{
          data: licEnt.map(function (e) { return e.n; }),
          backgroundColor: licEnt.map(function (_, i) { return PALETTE[i % PALETTE.length]; }),
          borderWidth: 0
        }]
      },
      options: doughnutOpts()
    });

    /* 8. Confidence */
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
          legend: { position: 'bottom', labels: { font: { size: 10 } } }
        },
        scales: {
          x: {
            stacked: true,
            grid: { color: '#21262f' },
            title: { display: true, text: t('stats.axis.bce') },
            ticks: { maxRotation: 0, autoSkip: true, maxTicksLimit: 18 }
          },
          y: {
            stacked: true,
            beginAtZero: true,
            grid: { color: '#21262f' },
            title: { display: true, text: t('stats.axis.sites') },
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
          return e.key === '__other__' ? t('stats.other') : zemlja(e.key);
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
          legend: { position: 'bottom', labels: { font: { size: 10 } } }
        },
        scales: {
          x: {
            stacked: true,
            beginAtZero: true,
            grid: { color: '#21262f' },
            title: { display: true, text: t('stats.axis.sites') },
            ticks: { precision: 0 }
          },
          y: { stacked: true, grid: { color: '#21262f' } }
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
          var lab = e.key === '__other__' ? t('stats.other') : e.key;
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
        labels: densOrder.map(function (k) { return t('stats.density.' + k); }),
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

      if (shellLang !== lang() || !wrap.querySelector('.stats-grid')) {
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
    destroy: destroyAll,
    resize: resize
  };
})();
