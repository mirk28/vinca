# Gazetteer staging area

Source acquisition and extraction for the Serbian part of the catalogue. Nothing
in this folder is live data. The files here are **input for the findspot
resolver**, which owns all edits to `js/data-*.js`.

Rules this folder follows:

- No coordinate is ever invented. Where a source names a locality but gives no
  coordinate, `lat`/`lon` are `null` and `location_note` says why.
- A coordinate that was *retrieved* rather than published always says so, and
  names the authority it came from, so the resolver can set `conf` honestly.
- Names are recorded as the source prints them. Where a parse is uncertain the
  record carries `parse_note` and the untouched source string.
- Only facts are extracted (names, places, datings, citations). No prose.

## Where things stand

| | |
| --- | --- |
| Records staged | 2 656 |
| Distinct findspots | 1 904 |
| Not matched to any record in `js/data-*.js` | 1 680 |
| With a coordinate | 663 |
| … published by the source | 418 |
| … retrieved here from a naming authority | 245 |
| Still without a coordinate | 1 993 |
| … but with the village positioned | 1 279 |
| Records the source itself calls Vinča | 235 |
| Records dated Neolithic or Eneolithic | 576 |

## Staging files

Each is UTF-8 NDJSON, one JSON object per site record.

| File | Records | Coords | Source |
| --- | --- | --- | --- |
| `agsrb-maplist-sites.ndjson` | 902 | 62 | Distribution-map legends of seven `Arheološka građa Srbije` volumes |
| `agsrb-district-sites.ndjson` | 569 | 66 | Numbered catalogues of the Šabac, Negotin and Požarevac volumes |
| `nwserbia-364-sites.ndjson` | 364 | 44 | Milanović, Antonijević & Živanović 2023, *Studia Praehistorica* 17, 35–102, Appendix (pp. 75–102) |
| `agsrb-coord-sites.ndjson` | 293 | 293 | The seven volumes in the same series that print a GPS reading per entry |
| `ap-index-sites.ndjson` | 241 | 53 | *Arheološki pregled* article index, Serbian Archaeological Society |
| `milanovic-starinar69-sites.ndjson` | 142 | 18 | Milanović 2019, *Starinar* LXIX, 61–84, Appendix (pp. 83–84) |
| `nkd-register-sites.ndjson` | 84 | 84 | IS NKD national heritage register, `nasledje.gov.rs` |
| `maric-vrsac-sites.ndjson` | 41 | 41 | Marić 2016 PhD thesis, ch. 5.4, Vršac and Bela Crkva |
| `aleksinac-sites.ndjson` | 20 | 2 | Milojević & Trajković-Filipović, Aleksinac basin monograph, finds catalogue |

`combined-sites.ndjson` is all nine merged, one record per source entry, with
retrieved coordinates folded in — **read this one** unless you need provenance
by file. `catalog-index.json` is a read-only index of the records currently in
`js/data-*.js`, used to decide what is new.

### Fields common to all staging files

- `source`, `source_ref` — which source and which entry in it
- `site_name`, `locality`, `settlement`, `municipality` — the findspot name, the
  village and (where known) the municipality, as printed
- `lat`, `lon` — a coordinate, **either** published by the source **or**
  retrieved from a naming authority; the two are distinguished by
  `coordinate_authority`, which is absent on the former
- `location_note` — what locational information the source actually gives
- `culture_phase`, `epochs`, `sitetype`
- `bibliography` / `source_url` — full citation with page numbers
- `in_catalog` — catalogue ids whose whole compound name matches this record
- `in_catalog_possible` — catalogue ids matching only one name element; these
  are hints, not identifications, because toponyms such as *Selište*, *Gradac*,
  *Livade* and *Čair* each name a dozen unrelated findspots in Serbia

### Fields on a record whose coordinate was retrieved, not published

- `coordinate_authority` — `GeoNames`, `OpenStreetMap` or
  `IS NKD heritage register`
- `coordinate_authority_ref` — the authority's own identifier for the feature
- `coordinate_feature` — the feature's name and class in that authority
- `coordinate_match` — how safe the match is; see the tiers below
- `km_from_named_village`, `village_used_for_check` — the corroboration
- `position_precision` — states that this locates the *toponym*, not a trench

### Fields on a record that is still unplaced

- `coordinate_match` — why it could not be placed
- `coordinate_candidates` — the features that matched by name but were rejected,
  for a human to adjudicate
- `settlement_coordinate` — the centre of the village the source names, with an
  explicit note that **this is not the findspot**. It is supplied only so the
  resolver can enter the record at village precision and set `conf` accordingly.

## How coordinates are retrieved

`geocode.py` takes every staged record that has a findspot name but no published
coordinate and looks the toponym up in three authorities: the GeoNames national
dump for Serbia, OpenStreetMap, and the archaeological entries of the IS NKD
register. A Serbian *potes* — a field, hill, spring or hamlet name — is often a
real toponym one of these carries, so the position can be *retrieved* rather
than estimated.

A match is only accepted when it is unambiguous near the right village. The
village itself is located from GeoNames, and is used **only to test candidates**;
it never becomes the record's coordinate. Accepted tiers, as they appear in
`coordinate_match`:

| Tier | Records |
| --- | --- |
| unique near the named village (≤ 6 km) | 107 |
| unique in the country, village not located | 96 |
| unique within the municipality | 30 |
| unique in the country and in the right region | 12 |

And the reasons the remaining 1 993 are still null:

| Reason | Records |
| --- | --- |
| toponym not carried by any of the three authorities | 1 342 |
| no feature of that name near the named village | 333 |
| ambiguous, and the village could not be located either | 207 |
| the only match lies too far from the named village | 52 |
| the source gives no findspot name to search on | 38 |
| several features of that name near the village | 18 |
| the findspot name is just the village name | 3 |

**The first row is not yet a finding, and should not be read as one.** GeoNames
and the heritage register are national files and were consulted for every one of
those 1 342 records, but the OpenStreetMap half of the harvest is incomplete:
the public Overpass servers stopped answering partway through, so only the
southern latitude bands were ever downloaded. Splitting those records by the
latitude of the village they name:

| | Records |
| --- | --- |
| OpenStreetMap was actually consulted | 243 |
| OpenStreetMap band was requested but failed | 59 |
| OpenStreetMap was never harvested for that area | 549 |
| village not located, so the band is unknown | 491 |

So the "not in OSM" verdict is only tested for about a fifth of them, and the
untested part includes Belgrade, Srem, Banat, Bačka and northern Mačva — much of
the Vinča distribution. `osm_names.py` is written and ready; it needs a working
Overpass endpoint, and it should be re-run before anyone concludes that these
toponyms are unmapped.

That said, for the records where OSM *was* consulted the hit rate was low, and
the underlying difficulty is real: a *potes* is a field name known locally and
printed once in an archaeological report. Placing the remainder will need the
cadastral parcel record or the original excavation sketch, not another web
gazetteer.

Two cautions for anyone re-running the harvest. `overpass.osm.ch` answers HTTP
200 with an empty element list rather than failing, which is indistinguishable
from a genuine "no such toponym" and quietly poisons the cache; `osm_names.py`
now sends a control name in every batch and rejects any response that does not
contain it. And `osm_selftest.py` checks each mirror against toponyms that are
certainly mapped, which is the quickest way to tell a broken endpoint from an
empty answer.

### Progress against the coordinate gap

The previous pass identified 718 records that named a findspot but had no
position. Recomputed on the same four files, that set is 724 records, 643 of
them without a coordinate. Of those, **90 now carry a retrieved coordinate**
(64 GeoNames, 20 OpenStreetMap, 6 heritage register) and a further 367 have
their village positioned, leaving 553 unplaced at findspot level.

## How many Vinča findspots are there in Serbia?

An estimate, from this harvest rather than from the literature's own guesses,
because the catalogue's scope depends on it.

Two independent routes converge:

**From survey density.** Northwestern Serbia is the one region with a modern,
exhaustive published survey: 364 prehistoric findspots over roughly 6 000 km² of
Mačva, Posavina, Pocerina, Tamnava–Kolubara, Jadar and Rađevina, of which
Chapman dated 156 to Vinča. Vinča settlement concentrates on loess and river
terrace, which is perhaps 45 000–55 000 km² of Serbia, but no other region has
been walked as intensively and much of that area is hillier than Mačva. Taking
the observed 0.026 Vinča findspots per km² and discounting by half for terrain
and survey effort gives roughly 600–1 200.

**From what is actually in print.** This harvest has 1 904 distinct findspots,
235 of them called Vinča by the source and a further 164 dated *млађи неолит*
in map legends that never use the culture name — in this region very largely the
same thing. That is about 400 from the district volumes and regional papers that
could be reached, and those cover perhaps 60 % of Serbia's districts, implying
around 650–700 already published somewhere.

So the honest ceiling is **roughly 800–1 200 findspots in Serbia with a Vinča
component that are documented in print**, against the 150 Vinča records the
catalogue holds today. The binding constraint is not discovery but coordinates:
of the 400-odd Vinča or late Neolithic records staged here, 222 have a position.
A realistic catalogue built only from what can be sourced and placed without new
fieldwork or cadastral access is **400–600 findspots**, and reaching the upper
end of that needs the print-only district volumes and the Pančevo Banat volume,
whose 307 entries all carry a satellite fix.

## Further papers fetched but not yet staged

`rai_pick.py` identified 114 field-survey and topography papers in the
Archaeological Institute's repository; 15 had been downloaded before, and this
pass added five more with `rai_fetch.py`. None of them prints coordinates, so
they are held for a later pass rather than staged now:

| Paper | Text | Findspot mentions |
| --- | --- | --- |
| Градинска налазишта, Сокобањска котлина 2022–2024 | 150 kB | 168 |
| Археолошка истраживања југоисточних падина Космаја | 67 kB | 74 |
| Археолошка проспекција доњег тока Западне Мораве 2018, Трстеник | 40 kB | 44 |
| Систематско рекогносцирање праисторије Рудника и околине | 41 kB | 27 |
| Obrasci naseljavanja … u ranom eneolitu (4500–3800 BC) | 7 kB | 6 |

`Каснонеолитски локалитети у Алексиначкој котлини` was downloaded but is a
scanned PDF that no extractor on this machine could read; it would need OCR.

## Sources that could not be obtained

- **Chapman 1981, BAR 117/119** — the gazetteer of 639 Vinča sites. Held by
  HathiTrust as two volumes (`pst.000009366831`, `pst.000009366763`), both in
  copyright and search-only, behind a bot check. Absent from archive.org
  entirely (searched by title, author and series). On Fulcrum as BAR Digital
  `hh63sz62b`, institutional login only; the site returns 403 to unauthenticated
  requests. Checked the three Serbian theses in `_raw/` that cite him most —
  Milanović 2016, Marić 2016, Bogosavljević Petrović 2015 — and all cite him
  discursively for chronology and site size, none reproduces the gazetteer.
  Still partially recovered by way of table 3 of the 2023 northwestern Serbia
  paper, which gives his dating for 156 findspots.
- **`Arheološka topografija Banata` vol. 4 (Pančevo I, 2020)** — would be the
  single best source still outstanding: 307 sites in Banatski Brestovac,
  Omoljica, Ivanovo, Starčevo and Vojlovica, i.e. core Vinča and Starčevo
  ground, and the volume states that **every** site was positioned with a
  satellite receiver in Gauss–Krüger coordinates. Only Krstić's medieval
  toponymy chapter is openly posted (`_raw/atb4-krstic.pdf`, from
  `rih.iib.ac.rs`); it carries the front matter and bibliography but not the
  catalogue. The full monograph is listed on the authors' academia.edu pages,
  which require an account to download.
- **`Arheološka građa Srbije` volumes not held here** — Knjaževac (Stojić &
  Ilijić 2011) and the remaining district volumes are print-only.
- **Милановић 2017** — cited by its own author as unpublished, but the 2016
  doctoral dissertation behind it *is* here (`_raw/milanovic-thesis.pdf`, from
  the Belgrade e-theses repository) and was checked: chapter 3 discusses the
  sites region by region but prints no coordinates anywhere in 813 000
  characters of text.
- **Overpass / OpenStreetMap** — not a source that is unavailable in principle,
  but it was unavailable in practice for most of this pass: `overpass-api.de`
  timed out or refused the connection, `kumi.systems` and `private.coffee`
  returned 500/502, and `osm.ch` answered with empty result sets. See the
  coverage caveat above.
- **Scindeks** — search endpoints still reject unauthenticated requests
  (403/410). Its *Starinar* holdings were reached instead through DOISerbia and
  the publisher's own open-access PDFs.
- **Nardus** — the OAI endpoint responds but the search index returns zero hits
  for every query, including generic ones. The dissertations that matter were
  found through the Belgrade repository and `rai.ai.ac.rs` instead.

## Notes on individual files

### `agsrb-maplist-sites.ndjson`

Every volume in the series prints a distribution map of the region's prehistoric
findspots with a numbered legend naming each one and listing its periods. The
legend parses far more reliably than the catalogue proper, which is per-village
narrative prose, and for several volumes it is also more complete — the
Požarevac legend names 145 findspots where the numbered catalogue yields 84, and
Loznica 191 where only the 50 GPS-bearing entries were taken.

Each volume prints one map per period, so a findspot recurs under a different
number on each; records are therefore merged on the village-and-locality pair,
not on the number, and `agsrb_entry_nos_across_maps` keeps every number it had.
`periods_verbatim` is the union of the period lists across those maps.

Note that most legends say *млађи неолит* (late Neolithic) without naming Vinča,
which is why `is_vinca` is true for only 45 of them while 164 are dated
Neolithic. In this region the two are largely the same thing, but that
inference is the resolver's to make, not the extractor's.

### `agsrb-coord-sites.ndjson`

The volumes in the series that print a GPS reading and an elevation for every
catalogue entry: Kapuran's north-eastern Serbia (125), Bor–Majdanpek (47),
Loznica (50), Negotin (24), the Svrljiški/Trgoviški/Beli Timok valleys (15), the
early Neolithic Timok survey (15) and the upper Belica (17). Readings are
converted to decimal degrees, which is arithmetic on the published value, not an
estimate; `coordinate_verbatim` keeps the original.

### `nwserbia-364-sites.ndjson`

Covers Mačva, Posavina, Pocerina, Tamnava–Kolubara, Jadar–Lešnica and
Rađevina–Azbukovica. Extra fields:

- `position_precision` — the authors' own statement, `precise` (185 sites),
  `approximately` (109) or `very approximately` (70). Only take the first group
  as mappable to a findspot rather than a village.
- `microregion`, `topography`, `site_area`
- `dating_by_authority` — per-site dating from the paper's table 3, attributed to
  each of the six authorities it tabulates
- `dated_vinca_by` — which of those called the site Vinča or Late Neolithic
- `in_chapman_1981_vinca_list` — true for the 156 sites that **Chapman 1981**
  dated to Vinča; the only route this project has found to any part of his list
- `references_in_appendix` — page-level references, mostly to Trbuhović &
  Vasiljević 1983 and Stojić & Cerović 2011

### `ap-index-sites.ndjson`

Built from the Serbian Archaeological Society's digitised index of *Arheološki
pregled*, harvested facet by facet. The index prints only a citation string, so
`locality`/`settlement` are parsed out of it and `name_atoms` keeps every name
element for checking. `municipality` comes from the index's own facet.

### `milanovic-starinar69-sites.ndjson`

The Danube–Morava–Nišava belt and eastern Serbia. `position_method_code` records
how the author fixed each position: `1` from published descriptions or plans,
`2` by field GPS, `3` reconstructed from toponyms on 1:25 000 maps. The paper
states he held latitude and longitude for every site but prints only altitudes.

### `nkd-register-sites.ndjson`

Filtered from the IS NKD register to records whose dating, name or description
points at the Neolithic or Eneolithic. Multi-period sites are included where a
Neolithic component is described; `chronology_tags` says which keyword kept the
record.

### `maric-vrsac-sites.ndjson`

Marić's GIS thesis catalogues the late Neolithic sites of Vršac and Bela Crkva
in two sections — 21 whose finds are in the Vršac museum depot (5.4.1) and 20
known only from the literature (5.4.2) — each with a UTM 34T grid reference.
`lat`/`lon` are an inverse projection of the published grid reference.

### `aleksinac-sites.ndjson`

The Aleksinac basin monograph prints no site gazetteer, only a catalogue of the
finds in the Aleksinac and Niš depots. Folding its 215 object entries on the
findspot they came from yields 20 sites with a dating grounded in the material.
`artefact_count` is how many objects each site accounts for.

## Scripts

Run from the repository root, in this order — `geocode.py` reads the staging
files and `combine.py` reads `geocode.py`'s output.

    python tools/gazetteer/catalog_index.py         # index js/data-*.js (read-only)

    python tools/gazetteer/ap_harvest.py            # harvest the AP index
    python tools/gazetteer/ap_stage.py              # -> ap-index-sites.ndjson
    python tools/gazetteer/nkd_stage.py             # -> nkd-register-sites.ndjson
    python tools/gazetteer/milanovic_stage.py       # -> milanovic-starinar69-sites.ndjson
    python tools/gazetteer/nwserbia_stage.py        # -> nwserbia-364-sites.ndjson
    python tools/gazetteer/agsrb_coords.py          # -> agsrb-coord-sites.ndjson
    python tools/gazetteer/agsrb_stage.py           # -> agsrb-district-sites.ndjson
    python tools/gazetteer/agsrb_maplist.py         # -> agsrb-maplist-sites.ndjson
    python tools/gazetteer/maric_stage.py           # -> maric-vrsac-sites.ndjson
    python tools/gazetteer/aleksinac_stage.py       # -> aleksinac-sites.ndjson

    python tools/gazetteer/osm_selftest.py          # is any Overpass mirror usable?
    python tools/gazetteer/osm_names.py             # ask OSM about unplaced toponyms
    python tools/gazetteer/geocode.py               # -> geocoded-sites.ndjson
    python tools/gazetteer/combine.py               # -> combined-sites.ndjson, summary.json

    python tools/gazetteer/stats.py                 # the figures quoted above
    python tools/gazetteer/resolved718.py           # progress against the coordinate gap
    python tools/gazetteer/osm_coverage.py          # how far 'not in OSM' can be trusted
    python tools/gazetteer/rai_fetch.py <words>     # fetch more papers from the pick list
    python tools/gazetteer/peek.py <file> [n] [cols]

`osm_geocode.py` bulk-harvests OSM toponyms by tile. It is kept because its
output is cached in `_raw/`, but `osm_names.py` is the one to run: the public
Overpass servers throttle a whole-country query to a crawl, and asking only
about the names actually needed is both faster and politer.

`_raw/` holds the fetched pages and PDFs so nothing needs re-downloading.
