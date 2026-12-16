/* IZVOZ — CSV, JSON i GeoJSON iz zapisa nalazišta.
 *
 * Isti kod koriste dugmad za izvoz u app.js (filtrirani skup, u pregledaču)
 * i tools/build-pages.js (cela baza, stalni fajlovi data/vinca-corpus.*
 * na koje upućuje Dataset u JSON-LD). Radi i u Node-u, bez DOM-a.
 * Polja koja počinju donjom crtom dodaje app.js za prikaz; u izvoz ne ulaze.
 */
(function (root) {
  'use strict';

  var CSV_COLS = ['id', 'name', 'local', 'culture', 'phase', 'from', 'to', 'sitetype', 'country', 'region',
    'lat', 'lon', 'conf', 'nfig', 'digs', 'museum', 'desc', 'finds', 'src'];

  function bezInternih(o) {
    var out = {};
    Object.keys(o).forEach(function (k) { if (k.charAt(0) !== '_') out[k] = o[k]; });
    return out;
  }

  function zapis(s) {
    var o = bezInternih(s);
    if (Array.isArray(o.finds)) o.finds = o.finds.map(bezInternih);
    return o;
  }

  function csv(sites) {
    var q = function (v) { return '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"'; };
    return CSV_COLS.join(';') + '\n' + sites.map(function (s) {
      return CSV_COLS.map(function (c) {
        if (c === 'src' || c === 'museum') return q((s[c] || []).join(' | '));
        if (c === 'finds') return q((s.finds || []).map(function (f) { return f.title; }).join(' | '));
        return q(s[c]);
      }).join(';');
    }).join('\n');
  }

  function json(sites) {
    return JSON.stringify(sites.map(zapis), null, 2);
  }

  function geojson(sites) {
    return JSON.stringify({
      type: 'FeatureCollection',
      features: sites.map(function (s) {
        var props = zapis(s);
        delete props.lat; delete props.lon;
        return { type: 'Feature', geometry: { type: 'Point', coordinates: [s.lon, s.lat] }, properties: props };
      })
    }, null, 2);
  }

  /* Lokalna slika iz manifesta (VINCA.images) je ravnopravan predmet, kao u
   * app.js i tools/build-report.js. Za izvoz van pregledača: nove kopije
   * zapisa, putanje slika apsolutne kad je zadat `base`. */
  function withLocalImages(sites, images, base) {
    var abs = function (p) { return p && base && !/^https?:/.test(p) ? base + '/' + p : p; };
    return sites.map(function (s) {
      var lok = (images && images[s.id]) || [];
      var finds = (s.finds || []).map(function (f) {
        var c = bezInternih(f);
        if (c.img) c.img = abs(c.img);
        return c;
      }).concat(lok.map(function (im, i) {
        return {
          fid: s.id + '-loc' + (i + 1),
          title: im.title || im.file,
          type: im.type || 'antropomorfna',
          material: im.material || '',
          dating: im.dating || '',
          museum: im.museum || '',
          inv: im.inv || '',
          img: abs(im.path),
          credit: im.credit,
          license: im.license,
          srcUrl: im.srcUrl || ''
        };
      }));
      var o = bezInternih(s);
      if (finds.length) o.finds = finds;
      return o;
    });
  }

  var api = {
    CSV_COLS: CSV_COLS, record: zapis, csv: csv, json: json, geojson: geojson,
    withLocalImages: withLocalImages
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.VINCA_EXPORT = api;
})(typeof window !== 'undefined' ? window : this);
