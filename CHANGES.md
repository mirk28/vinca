# CHANGES: map moved from Leaflet to MapLibre GL

Branch `maplibre-migration`. Baseline and audit: [MAP_AUDIT.md](MAP_AUDIT.md). Nothing is deployed.

## What changed

- **Map library:** Leaflet 1.9.4 and markercluster were replaced by MapLibre GL JS 5.24.2.
  - It is loaded from unpkg, with jsdelivr as the fallback.
  - It is lazy: it loads only when the Map view is opened. Gallery, tables, statistics and methodology no longer download any map library.
- **Basemaps:** all are free, need no key and set no cookies.
  - *Dark historic* (default) and *Light historic*: our own vector styles, `styles/*.json`.
  - OpenFreeMap *Liberty*, *Positron* and *Dark*.
  - OpenTopoMap and OpenStreetMap, as raster layers.
  - Every layer carries its attribution.
- **Raster fallback:** if OpenFreeMap fails (an error, or no vector tile within 12 s on a visible page), the map switches to the OSM raster by itself, and the basemap menu follows.
- **Slow connections:** when the browser reports Save-Data or a 2g/3g connection (Network Information API, Chromium-based browsers), the map starts on the OSM raster instead of a vector style. The basemap menu shows it, and any basemap can still be picked. `lightOnSlow: false` in `MapGL.create()` turns this off.
- **Relief switch:** hillshade from Mapzen Terrain Tiles (AWS Open Data, Terrarium encoding). It is off by default.
- **Points:** one GeoJSON source per set (`sites` and `museums`), using MapLibre's built-in clustering.
  - Filters only replace the data with `setData`; layers are never rebuilt.
  - Colour (culture), size (figurine count), shape (site type) and hollow (no published figurines) are data-driven properties.
  - Icons are drawn on a canvas on demand.
  - The legend is unchanged.
- **Popups:** hover shows the same tooltip card as before, with its image. It is shown only on devices that can hover.
  - Click or tap opens the detail panel.
  - Several sites at exactly the same point (65 places, up to 16 sites each) open a list to pick from. This replaces Leaflet's spiderfy.
  - Clicking a cluster zooms in to where it splits.
- **Map labels follow the site language:** sr-cyr, sr-lat, en, de, it, fr, ru and zh, through OSM `name:*` tags with fallbacks.
- **i18n:** new strings in all 7 dictionaries: basemap names, relief, the stack list and the "map failed" message. `translit.js` leaves MapLibre's controls and brand names alone.
- **Shared code:** `js/map-gl.js` and `tools/build-map-styles.js` are byte-identical in vinca and hidrotop (srb.do.rs). Edit one, then copy it to the other.
- **Tests:** the smoke test now stubs MapLibre instead of Leaflet. New checks cover:
  - the layers and their order;
  - clustering;
  - basemap switching;
  - OpenTopoMap attribution;
  - the relief toggle;
  - museum click and filter;
  - label language.
- **Unchanged:** URLs, filters, exports, data files, `IZVESTAJ.md` and `js/data-images.js`.

## Performance

Local server, cold cache, median of 3 runs (2 for throttled), Chrome via Playwright.
- "Throttled" means 150 ms latency, 1.6 Mb/s and CPU ×4 at 390 px width.
- "First map render" is MapLibre's `load`; "map ready" is the first `idle`, when all tiles are drawn.
- For Leaflet, "map ready" means all tile images and markers were present.
- After the migration, tile bytes include the requests MapLibre makes from its web worker.

| `/sr-cyr/map` | Before (Leaflet) | After (MapLibre) |
|---|---|---|
| FCP, desktop | 152 ms | 148 ms |
| DOMContentLoaded, desktop | 580 ms | 543 ms |
| First map render, desktop | — | 971 ms |
| Map ready, desktop | 601 ms | 1083 ms |
| Map ready, mobile 390 px | 599 ms | 1012 ms |
| DOMContentLoaded, throttled | 6462 ms | 5823 ms |
| Map ready, throttled | 6577 ms | 11579 ms |
| Map ready, throttled, browser reports 3g | — | 9156 ms (OSM raster start) |
| Map library | 56 KB | 282 KB (lazy) |
| Tiles + fonts, desktop | 51 KB | 1478 KB |
| Tiles + fonts, mobile | 31 KB | 968 KB |
| Total transfer, desktop | 546 KB | 2211 KB |

On the statistics, tables and gallery pages, the map library went from 56 KB to 0 KB, and no tiles are loaded.

What the numbers say:
- The page itself is no slower, and DCL is a little faster because Leaflet no longer blocks parsing.
- The first view of the map is slower and heavier. OpenFreeMap vector tiles at country zoom are about 200 KB each, against a few KB for a raster PNG.
- After the first view, panning and zooming are drawn on the client from the same tiles, with no new image per zoom step, and the tiles stay in the browser cache.
- Already removed to save weight (see `tools/build-map-styles.js`):
  - the Natural Earth relief raster (1.4–3.9 MB per view);
  - two of the three font stacks;
  - the sprite.

## How to edit the map styles

1. Open `tools/build-map-styles.js`.
   - Colours are in `PALETTES`, one entry for the dark style and one for the light.
   - Layers and zoom ranges are in `buildLayers()`.
   - `FONT` and `WITH_RELIEF` sit at the top.
2. Run `node tools/build-map-styles.js`. It needs internet, because it reads OpenFreeMap's Positron style for the layer filters. It rewrites `styles/dark-historic.json` and `styles/light-historic.json`.
3. Copy the script and both JSON files to hidrotop, so the two sites stay the same.

Label layers carry `metadata: {"historic:label": true}`. `js/map-gl.js` rewrites their `text-field` when the language changes, so keep that flag on any new label layer.

To add a basemap:
- add it to `BASEMAPS` in `js/map-gl.js`;
- add an `<option>` to `#basemap` in `index.html`;
- add a `basemap.*` key to `js/i18n.js` and `js/i18n-locales.js`.

## Known issues

- **First view on a slow connection is slower** than with Leaflet: about 11.6 s against 6.6 s on the throttled profile. The cause is vector tile size, not code.
  - When the browser reports Save-Data or 2g/3g, the map starts on the OSM raster: about 9.2 s. It is still above Leaflet, because the 282 KB library loads after the page.
  - Firefox and Safari do not report the connection type, so their users always get the vector default.
- **MapLibre needs WebGL.** Without it, or if both CDNs fail, the map area shows a message, and every other view works.
- **Cluster counts need OpenFreeMap's glyph server**, also on the raster basemaps. If OpenFreeMap is down, cluster circles still show, but without numbers.
- **Label language depends on OSM data.** Places without a `name:xx` tag fall back to the Latin or local name. OpenFreeMap's own styles (Liberty, Positron, Dark) keep their built-in labels.
- **Spiderfy is gone.** Coincident sites open a list instead.
- **The map position is not in the URL** (it was not before either).
- **Hillshade tiles are about 90 KB each.** That is why the relief switch is off by default.
- **OpenFreeMap is a free community service without an SLA.** The OSM raster fallback covers outages.
- **Touch was checked with mobile emulation** (375 px, touch events), not on a physical phone.
