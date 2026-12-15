#!/usr/bin/env node
/*
 * Builds the two map styles, styles/dark-historic.json and
 * styles/light-historic.json, from OpenFreeMap's Positron style.
 *
 *   node tools/build-map-styles.js
 *
 * Shared between vinca and hidrotop (the same file is copied into both repos).
 *
 * What it does:
 *   - downloads https://tiles.openfreemap.org/styles/positron (layer filters,
 *     sources, glyphs and sprite come from there, so the styles follow
 *     OpenFreeMap's schema);
 *   - keeps only what helps read a historical map: water, rivers, woods,
 *     borders, main roads (faint) and place / water / peak names;
 *   - drops modern clutter: buildings, POIs, shop labels, minor roads,
 *     railways, airports, road names and shields;
 *   - recolours everything from the PALETTES below (pastel Serbian-flag
 *     palette matching css/styles.css: navy night, cream day).
 *
 * Kept light on purpose (measured on the first load of the Balkans view):
 *   - one font, Noto Sans Regular: every extra font stack costs 40–75 KB per
 *     Unicode range (Latin, Cyrillic, Greek…) before the first label shows;
 *   - no sprite: the styles use no sprite icons, and map-gl.js draws markers;
 *   - Natural Earth shaded relief is off (WITH_RELIEF): its tiles are ~200 KB
 *     each, 1.4–3.9 MB per view. The "relief" switch (terrain hillshade in
 *     js/map-gl.js) gives the same shape on demand.
 *
 * To change colours, edit PALETTES and run the script again. To change which
 * layers exist or their zoom ranges, edit buildLayers(). The output JSON can
 * also be edited by hand, but the next run will overwrite it.
 *
 * Label language is set at runtime by js/map-gl.js (setLabelLang), on every
 * symbol layer that has metadata "historic:label": true.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SOURCE_URL = 'https://tiles.openfreemap.org/styles/positron';
const OUT_DIR = path.join(__dirname, '..', 'styles');
const FONT = ['Noto Sans Regular'];
const WITH_RELIEF = false;

const PALETTES = {
  'dark-historic': {
    name: 'Dark historic (OpenFreeMap)',
    background: '#121722',
    relief: { opacity: 0.32, saturation: -0.85, brightnessMax: 0.42, contrast: 0.15 },
    wood: '#161d22', woodOpacity: 0.85,
    ice: '#1b2230',
    residential: '#171d29',
    water: '#1c3a57',
    waterway: '#5b8fc4', waterwayMinor: '#3d6d9c',
    road: '#262d3b', roadMajor: '#313a4b',
    boundary: '#8a7462', boundaryState: '#3a4152',
    waterLabel: '#9fc3ee', waterHalo: 'rgba(14,18,27,.85)',
    peakLabel: '#c9a9a6',
    placeLabel: '#e6e1d6', placeLabelMinor: '#aeb4c0', placeHalo: 'rgba(14,18,27,.9)',
    stateLabel: '#7a8295', countryLabel: '#e6b896'
  },
  'light-historic': {
    name: 'Light historic (OpenFreeMap)',
    background: '#f3eee4',
    relief: { opacity: 0.45, saturation: -0.6, brightnessMax: 1, contrast: 0 },
    wood: '#e3e4cf', woodOpacity: 0.9,
    ice: '#faf8f3',
    residential: '#ebe4d6',
    water: '#b9d0e8',
    waterway: '#7ba3cf', waterwayMinor: '#a3bfdc',
    road: '#e1d8c8', roadMajor: '#d8cdb9',
    boundary: '#c9a07f', boundaryState: '#d8cbbb',
    waterLabel: '#2c5b97', waterHalo: 'rgba(248,244,236,.9)',
    peakLabel: '#7a5a4e',
    placeLabel: '#2b2f3a', placeLabelMinor: '#5a5f6b', placeHalo: 'rgba(248,244,236,.92)',
    stateLabel: '#9a8f80', countryLabel: '#a0561f'
  }
};

/* Default label text; js/map-gl.js swaps it for the page language. */
const NAME = ['coalesce', ['get', 'name:latin'], ['get', 'name']];
const LABEL = { 'historic:label': true };

function byId(style, id) {
  const l = style.layers.find(x => x.id === id);
  if (!l) throw new Error('OpenFreeMap positron no longer has layer ' + id);
  return l;
}

function buildLayers(base, P) {
  const f = id => byId(base, id).filter;
  const lineGeom = ['match', ['geometry-type'], ['LineString', 'MultiLineString'], true, false];
  return [
    { id: 'background', type: 'background', paint: { 'background-color': P.background } },

    // Natural Earth shaded relief: gives mountains shape at low zoom, fades out
    // where the vector detail takes over. Hillshade from terrain tiles is a
    // separate toggle in js/map-gl.js.
    ...(!WITH_RELIEF ? [] : [{ id: 'relief', type: 'raster', source: 'ne2_shaded', maxzoom: 8,
      paint: {
        'raster-opacity': ['interpolate', ['linear'], ['zoom'], 0, P.relief.opacity, 6, P.relief.opacity, 8, 0],
        'raster-saturation': P.relief.saturation,
        'raster-brightness-max': P.relief.brightnessMax,
        'raster-contrast': P.relief.contrast,
        'raster-fade-duration': 0
      } }]),

    { id: 'landcover_ice', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover',
      filter: ['match', ['get', 'subclass'], ['glacier', 'ice_shelf'], true, false],
      paint: { 'fill-color': P.ice, 'fill-opacity': 0.8 } },
    { id: 'landcover_wood', type: 'fill', source: 'openmaptiles', 'source-layer': 'landcover', minzoom: 6,
      filter: f('landcover_wood'),
      paint: { 'fill-color': P.wood,
        'fill-opacity': ['interpolate', ['linear'], ['zoom'], 6, 0, 8, P.woodOpacity] } },
    { id: 'landuse_residential', type: 'fill', source: 'openmaptiles', 'source-layer': 'landuse', minzoom: 9,
      filter: f('landuse_residential'),
      paint: { 'fill-color': P.residential, 'fill-opacity': ['interpolate', ['linear'], ['zoom'], 9, 0, 11, 0.7] } },

    // Rivers: drawn early and wide enough to read as the spine of the map.
    { id: 'waterway_river', type: 'line', source: 'openmaptiles', 'source-layer': 'waterway',
      filter: ['all', lineGeom, ['==', ['get', 'class'], 'river'], ['!=', ['get', 'brunnel'], 'tunnel']],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': P.waterway,
        'line-width': ['interpolate', ['exponential', 1.4], ['zoom'], 3, 0.7, 6, 1.4, 9, 2, 12, 3.2, 16, 7] } },
    { id: 'waterway_other', type: 'line', source: 'openmaptiles', 'source-layer': 'waterway', minzoom: 9,
      filter: ['all', lineGeom, ['!=', ['get', 'class'], 'river'], ['!=', ['get', 'brunnel'], 'tunnel']],
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': P.waterwayMinor,
        'line-width': ['interpolate', ['linear'], ['zoom'], 9, 0.4, 14, 1.6] } },
    { id: 'water', type: 'fill', source: 'openmaptiles', 'source-layer': 'water',
      filter: f('water'), paint: { 'fill-color': P.water } },

    // Only the big roads, faint, as orientation.
    { id: 'road_motorway', type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', minzoom: 6,
      filter: f('highway_motorway_inner'),
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': P.roadMajor, 'line-opacity': 0.75,
        'line-width': ['interpolate', ['linear'], ['zoom'], 6, 0.5, 12, 2, 16, 5] } },
    { id: 'road_major', type: 'line', source: 'openmaptiles', 'source-layer': 'transportation', minzoom: 9,
      filter: f('highway_major_inner'),
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': P.road, 'line-opacity': 0.7,
        'line-width': ['interpolate', ['linear'], ['zoom'], 9, 0.4, 14, 2.4] } },

    { id: 'boundary_state', type: 'line', source: 'openmaptiles', 'source-layer': 'boundary', minzoom: 5,
      filter: f('boundary_3'),
      layout: { 'line-join': 'round' },
      paint: { 'line-color': P.boundaryState, 'line-dasharray': [2, 2],
        'line-width': ['interpolate', ['linear'], ['zoom'], 5, 0.5, 12, 1.2] } },
    { id: 'boundary_country', type: 'line', source: 'openmaptiles', 'source-layer': 'boundary',
      filter: f('boundary_2'),
      layout: { 'line-cap': 'round', 'line-join': 'round' },
      paint: { 'line-color': P.boundary, 'line-opacity': 0.8,
        'line-width': ['interpolate', ['linear'], ['zoom'], 2, 0.5, 6, 1, 12, 2] } },
    { id: 'boundary_disputed', type: 'line', source: 'openmaptiles', 'source-layer': 'boundary',
      filter: f('boundary_disputed'),
      paint: { 'line-color': P.boundary, 'line-dasharray': [1, 2], 'line-width': 1 } },

    // ---- labels ----
    { id: 'waterway_label', type: 'symbol', source: 'openmaptiles', 'source-layer': 'waterway', minzoom: 7,
      metadata: LABEL,
      filter: ['all', lineGeom, ['==', ['get', 'class'], 'river']],
      layout: { 'symbol-placement': 'line', 'symbol-spacing': 400, 'text-field': NAME,
        'text-font': FONT, 'text-letter-spacing': 0.12,
        'text-size': ['interpolate', ['linear'], ['zoom'], 7, 11, 12, 14] },
      paint: { 'text-color': P.waterLabel, 'text-halo-color': P.waterHalo, 'text-halo-width': 1.4 } },
    { id: 'water_name_line', type: 'symbol', source: 'openmaptiles', 'source-layer': 'water_name',
      metadata: LABEL, filter: f('water_name_line_label'),
      layout: { 'symbol-placement': 'line', 'symbol-spacing': 400, 'text-field': NAME,
        'text-font': FONT, 'text-letter-spacing': 0.15, 'text-size': 13 },
      paint: { 'text-color': P.waterLabel, 'text-halo-color': P.waterHalo, 'text-halo-width': 1.4 } },
    { id: 'water_name_point', type: 'symbol', source: 'openmaptiles', 'source-layer': 'water_name',
      metadata: LABEL, filter: f('water_name_point_label'),
      layout: { 'text-field': NAME, 'text-font': FONT, 'text-max-width': 6,
        'text-letter-spacing': 0.15,
        'text-size': ['interpolate', ['linear'], ['zoom'], 2, 10, 8, 14] },
      paint: { 'text-color': P.waterLabel, 'text-halo-color': P.waterHalo, 'text-halo-width': 1.4 } },
    { id: 'mountain_peak', type: 'symbol', source: 'openmaptiles', 'source-layer': 'mountain_peak', minzoom: 9,
      metadata: Object.assign({ 'historic:peak': true }, LABEL),
      filter: ['all', ['match', ['get', 'class'], ['peak', 'volcano'], true, false], ['<=', ['coalesce', ['get', 'rank'], 99], 3]],
      layout: { 'text-field': ['concat', '▲ ', NAME, ['case', ['has', 'ele'], ['concat', '\n', ['to-string', ['get', 'ele']], ' m'], '']],
        'text-font': FONT, 'text-size': 11, 'text-max-width': 8, 'text-anchor': 'top' },
      paint: { 'text-color': P.peakLabel, 'text-halo-color': P.placeHalo, 'text-halo-width': 1.2 } },
    { id: 'label_village', type: 'symbol', source: 'openmaptiles', 'source-layer': 'place', minzoom: 10,
      metadata: LABEL, filter: f('label_village'),
      layout: { 'text-field': NAME, 'text-font': FONT, 'text-max-width': 8,
        'text-size': ['interpolate', ['linear'], ['zoom'], 10, 10.5, 14, 13] },
      paint: { 'text-color': P.placeLabelMinor, 'text-halo-color': P.placeHalo, 'text-halo-width': 1.2 } },
    { id: 'label_town', type: 'symbol', source: 'openmaptiles', 'source-layer': 'place', minzoom: 7,
      metadata: LABEL, filter: f('label_town'),
      layout: { 'text-field': NAME, 'text-font': FONT, 'text-max-width': 8,
        'text-size': ['interpolate', ['linear'], ['zoom'], 7, 11, 12, 14] },
      paint: { 'text-color': P.placeLabelMinor, 'text-halo-color': P.placeHalo, 'text-halo-width': 1.2 } },
    { id: 'label_state', type: 'symbol', source: 'openmaptiles', 'source-layer': 'place', minzoom: 5, maxzoom: 9,
      metadata: LABEL, filter: f('label_state'),
      layout: { 'text-field': NAME, 'text-font': FONT, 'text-transform': 'uppercase',
        'text-letter-spacing': 0.18, 'text-size': 10, 'text-max-width': 9 },
      paint: { 'text-color': P.stateLabel, 'text-halo-color': P.placeHalo, 'text-halo-width': 1 } },
    { id: 'label_city', type: 'symbol', source: 'openmaptiles', 'source-layer': 'place', minzoom: 4,
      metadata: LABEL, filter: f('label_city'),
      layout: { 'text-field': NAME, 'text-font': FONT, 'text-max-width': 8,
        'text-size': ['interpolate', ['linear'], ['zoom'], 4, 11, 8, 14, 12, 18] },
      paint: { 'text-color': P.placeLabel, 'text-halo-color': P.placeHalo, 'text-halo-width': 1.4 } },
    { id: 'label_city_capital', type: 'symbol', source: 'openmaptiles', 'source-layer': 'place', minzoom: 3,
      metadata: LABEL, filter: f('label_city_capital'),
      layout: { 'text-field': NAME, 'text-font': FONT, 'text-max-width': 8,
        'text-size': ['interpolate', ['linear'], ['zoom'], 3, 11, 8, 15, 12, 20] },
      paint: { 'text-color': P.placeLabel, 'text-halo-color': P.placeHalo, 'text-halo-width': 1.4 } },
    ...['label_country_3', 'label_country_2', 'label_country_1'].map(id => ({
      id, type: 'symbol', source: 'openmaptiles', 'source-layer': 'place', maxzoom: 7,
      metadata: LABEL, filter: f(id),
      layout: { 'text-field': NAME, 'text-font': FONT, 'text-transform': 'uppercase',
        'text-letter-spacing': 0.2, 'text-max-width': 7,
        'text-size': ['interpolate', ['linear'], ['zoom'], 2, 9, 6, 14] },
      paint: { 'text-color': P.countryLabel, 'text-halo-color': P.placeHalo, 'text-halo-width': 1.2 }
    }))
  ];
}

(async () => {
  const res = await fetch(SOURCE_URL);
  if (!res.ok) throw new Error('GET ' + SOURCE_URL + ' → ' + res.status);
  const base = await res.json();
  fs.mkdirSync(OUT_DIR, { recursive: true });
  for (const [key, P] of Object.entries(PALETTES)) {
    const style = {
      version: 8,
      name: P.name,
      metadata: {
        'historic:generator': 'tools/build-map-styles.js',
        'historic:derived-from': SOURCE_URL,
        'historic:dark': key.startsWith('dark')
      },
      sources: Object.assign({ openmaptiles: base.sources.openmaptiles }, !WITH_RELIEF ? {} : {
        ne2_shaded: Object.assign({}, base.sources.ne2_shaded, {
          attribution: '<a href="https://www.naturalearthdata.com/" target="_blank" rel="noopener">Natural Earth</a>'
        })
      }),
      glyphs: base.glyphs,
      layers: buildLayers(base, P)
    };
    const file = path.join(OUT_DIR, key + '.json');
    fs.writeFileSync(file, JSON.stringify(style, null, 1) + '\n');
    console.log('wrote', path.relative(process.cwd(), file), style.layers.length, 'layers');
  }
})().catch(e => { console.error(e); process.exit(1); });
