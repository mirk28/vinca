# Map audit: vinca.do.rs (before the MapLibre migration)

Date: 2026-12-14. Branch: `maplibre-migration` (from `main` @ 375ec7d). Nothing in the code has changed yet.

## Stack

| Item | Current state |
|---|---|
| Map library | Leaflet 1.9.4 + Leaflet.markercluster 1.5.3, loaded from unpkg in `<head>`/end of `<body>` of `index.html` |
| Framework | None: plain ES5 in IIFEs, global `window.*` objects |
| Build | None. GitHub Pages publishes the repo as is (`.github/workflows/deploy.yml`) |
| Dev server | `npm start` → `npx serve -s -l 4173 .` (SPA fallback) |
| Tests | `npm run check` = lint (`node --check`) + `tools/scan-images.js` + `tools/build-report.js` + `tools/smoke-test.js` (jsdom with a **Leaflet stub**); CI runs it on every push/PR |
| Map init | `js/app.js` ~L350–600 (section `MAPA` and `MUZEJI`), `L.map('map', { worldCopyJump, minZoom: 3 }).setView([44.6, 20.8], 7)` |
| Other CDN | Chart.js 4.4.8 (statistics page) |

## Data

- Points are **inline JS**: `js/core.js` (`window.VINCA` with `meta` + `sites`) plus 16 `js/data-*.js` files that push sites into it, plus `js/data-museums.js` (`window.VINCA_MUSEUMS`), `js/data-images.js` (image manifest), gallery files. ~1.45 MB raw / ~220 KB gzip, all loaded eagerly by `<script>` tags.
- **686 sites** (635 settlement, 17 tell, 15 collection, 9 necropolis, 7 cave, 2 sanctuary, 1 hoard) + **111 museums**.
- **230 sites share a coordinate with another site** (65 stacks, up to 16 at one point). Today the cluster's spiderfy is the only way to reach them on the map.
- `data/external-media.json` is fetched by the gallery (not by the map).
- Bounding box spans lon −81.6…31 (one collection outside Europe), lat 41.5…50.5.

## Map features in use

| Feature | Where / how |
|---|---|
| Basemaps | `TILES` in `app.js`: CARTO Dark (default), CARTO Positron, OSM, OpenTopoMap; `<select id="basemap">` replaces the `L.tileLayer` |
| Attribution | Leaflet default control; strings `© OpenStreetMap, © CARTO`, `© OpenStreetMap contributors`, `© OpenTopoMap (CC-BY-SA)` (OpenTopoMap is missing "© OpenStreetMap contributors, SRTM") |
| Site markers | One `L.marker` + `L.divIcon` per site, HTML `<div class="pin {sitetype} [hollow]">`. **Colour = culture** (8 cultures, `META.cultures[k].color`), **size = figurine band** (11/13/16/19/23 px, `META.nfigBands`), **shape = site type** via CSS (circle, triangle `tel`, rotated square `nekropola`, half-disc `pecina`, star `svetiliste`, square `ostava`, `zbirka` style), **hollow = nfig 0** |
| Clustering | `L.markerClusterGroup({ maxClusterRadius: 40, spiderfyOnMaxZoom: true, disableClusteringAtZoom: 10 })`, default cluster icons restyled in CSS |
| Hover tooltip | `bindTooltip(tipHtml)`: thumbnail image, name, culture/phase, type, country, duration, finds count, coords (decimal + DMS), band badge. Hidden by CSS at ≤700 px (touch) |
| Click | `openDetail(site)` → right-hand detail panel with finds, images (lightbox), sources, OSM/Google/Wikipedia links |
| Museum layer | Separate `L.layerGroup` in custom pane `museums` (z 350, under sites), not clustered. Tooltip with per-culture counts. Click → museum detail + sets museum filter; closing panel clears it. Active museum highlighted, others dimmed to 0.35 opacity |
| Filters | Search text, culture chips, "only with image", modern country chips, chronology dual range slider (BCE), find type, site type, museum select, show/hide museums, result-count toggles (sites/finds/images/museums). All go through `apply()` → `cluster.clearLayers(); cluster.addLayers(...)` |
| Legend | `#legend` overlay: culture colours, hollow marker, museum swatch, note on shape/size; collapsible on phones |
| Export | CSV / JSON / GeoJSON of `state.filtered` (not map-dependent) |
| i18n | 8 locales (`sr-cyr`, `sr-lat`, `en`, `de`, `it`, `fr`, `ru`, `zh`) via `js/i18n.js` + `js/i18n-locales.js`; `js/translit.js` converts Latin→Cyrillic in the DOM and skips `.leaflet-control-attribution`, `.leaflet-control-layers` and `[data-lat]`. Basemap option labels are i18n keys `basemap.*` |
| URL state | `js/router.js`: `/{lang}/{page}` (`map`, `gallery`, `tables`, `statistics`, `methodology`), `404.html` SPA fallback. **No map centre/zoom or filter state in the URL** |
| Gallery/table → map | Table rows and gallery cards open the detail panel / lightbox; none of them pans or zooms the map |
| Mobile | Drawer sidebar ≤900 px, legend collapsed ≤700 px, tooltips off ≤700 px (tap → detail), larger zoom buttons, `map.invalidateSize()` after drawer/view changes |

## Baseline performance (local `serve`, cold cache, median of 3, headless Chrome 1366×820 / 390×844)

| Metric | Desktop | Mobile | Mobile, throttled (150 ms RTT, 1.6 Mb/s, CPU ×4) |
|---|---|---|---|
| First contentful paint | 152 ms | 152 ms | 1 348 ms |
| DOMContentLoaded | 580 ms | 577 ms | 6 462 ms |
| Map ready (tiles + markers drawn) | 601 ms | 599 ms | 6 577 ms |
| Total transferred | 546 KB | 526 KB | 526 KB |
| JS transferred | 464 KB | 464 KB | 464 KB |
| Leaflet + markercluster (JS+CSS) | 56 KB | 56 KB | 56 KB |
| Basemap tiles | 51 KB | 31 KB | 31 KB |
| Site data JS | 220 KB | 220 KB | 220 KB |

DOM: ~200 marker elements visible at the start view. No console errors.

## Findings that shape the migration

1. **Library weight goes up, not down.** MapLibre GL JS 5.x is ~271 KB gzip JS + 10 KB CSS, against ~51 KB for Leaflet + markercluster. The speed gain must come from lazy-loading it (only on `/…/map`), from rendering points on the GPU instead of ~700 DOM markers, and from vector tiles; on a cold mobile load of the map page the first render will probably not be faster than today. The numbers will be reported as measured.
2. **Marker shapes, sizes and hollow state** need icon images (SDF, recoloured per culture) for a symbol layer; plain circles would lose the site-type axis.
3. **Stacked points (230 sites)** need a replacement for spiderfy: a list popup when a cluster cannot be split further or several sites share one point.
4. **The smoke test stubs Leaflet** and counts `L.marker`s; it must be rewritten for the new map API, or the map must be isolated behind a small interface the stub can mimic.
5. `translit.js` must skip the MapLibre attribution control (`.maplibregl-ctrl-attrib`) the way it skips Leaflet's today.
6. Data cannot be lazy-loaded per page: the table, gallery and statistics need the same data. The map lib, styles and tiles can be.

## Shared code with hidrotop

Both projects come from the same template: identical `TILES` table, `L.map` + `markerClusterGroup` setup, `dms()`, divIcon pin pattern, tooltip CSS (`.tip .t-*`), legend markup, drawer/legend behaviour, export functions, translit skip list, and the same jsdom smoke-test stub. A shared `js/map-gl.js` (styles, basemap switcher with fallback, hillshade toggle, clustered GeoJSON layer with shape icons, hover popup / click / stack list helpers) copied into both repos fits both without a build step.
