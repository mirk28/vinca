# RESEARCH — data-research pass, December 2026

Branch `data-research`, cut from `main`. Not pushed, not deployed.

## What was added

- **57 new sites** (728 sites now, plus the 15 unchanged museum collections, in 14 countries
  and territories as the report counts them): 20 Starčevo–Körös–Criș, 6 Vinča outside Serbia, 2 Butmir, 5 Vučedol,
  3 Hamangia, 12 Cucuteni–Trypillia, 9 Karanovo–Gumelnița. They sit at the end of the existing
  data files under the marker comment `DOPUNA 2026-12`.
- **18 local images** from Wikimedia Commons, harvested with the existing image pipeline from the
  list `tools/zetva/dr-01.txt` (author and licence read from Commons metadata; batch logged in
  `tools/ZETVA.txt`).
- **37 Europeana objects** (remote images, as the existing Europeana gallery already does),
  appended to `js/data-europeana-gallery.js` for 19 sites.
- `README.md` counts updated; `IZVESTAJ.md` and `js/data-images.js` regenerated.

No existing record, id, URL, filter or export was changed.

### New sites

| id | site | country | type | location confidence |
|---|---|---|---|---|
| but-008 | Zagrebnice — Donja Papratnica | Bosna i Hercegovina | naselje | srednja |
| but-009 | Kundruci — Radovlje | Bosna i Hercegovina | naselje | srednja |
| cuc-023 | Traian — Dealul Fântânilor | Rumunija | naselje | srednja |
| cuc-024 | Izvoare | Rumunija | naselje | srednja |
| cuc-025 | Târgu Frumos — Baza Pătule | Rumunija | naselje | srednja |
| cuc-026 | Dumești — Între Pâraie | Rumunija | naselje | srednja |
| cuc-027 | Vorniceni — Pod Ibăneasa | Rumunija | naselje | srednja |
| cuc-028 | Păuleni-Ciuc — Dâmbul Cetății | Rumunija | naselje | srednja |
| cuc-029 | Cărbuna — ostava | Moldavija | ostava | srednja |
| cuc-030 | Luka-Vrublivecka | Ukrajina | naselje | niska |
| cuc-031 | Bernašivka I | Ukrajina | naselje | visoka |
| cuc-032 | Sabatinivka II | Ukrajina | naselje | visoka |
| cuc-033 | Volodimirivka | Ukrajina | naselje | srednja |
| cuc-034 | Kolomijščina I | Ukrajina | naselje | niska |
| ham-008 | Cheia — Vatra satului | Rumunija | naselje | srednja |
| ham-009 | Mangalia — naselje i nekropola | Rumunija | naselje | niska |
| ham-010 | Limanu | Rumunija | nekropola | srednja |
| kar-024 | Kodžadermen | Bugarska | tel | niska |
| kar-025 | Drama — Merdžumekja | Bugarska | tel | srednja |
| kar-026 | Dolnoslav | Bugarska | tel | srednja |
| kar-027 | Košarna — tel | Bugarska | tel | niska |
| kar-028 | Smjadovo — nekropola | Bugarska | nekropola | niska |
| kar-029 | Provadija — Solnicata | Bugarska | tel | visoka |
| kar-030 | Bordușani — Popină | Rumunija | tel | srednja |
| kar-031 | Vitănești — Măgurice | Rumunija | tel | srednja |
| kar-032 | Luncavița — Cetățuia | Rumunija | tel | niska |
| sta-093 | Ecsegfalva 23 | Mađarska | naselje | srednja |
| sta-094 | Szarvas 23 | Mađarska | naselje | niska |
| sta-095 | Hódmezővásárhely — Kotacpart, Vata-tanya | Mađarska | naselje | niska |
| sta-096 | Röszke — Lúdvár | Mađarska | naselje | srednja |
| sta-097 | Maroslele — Pana | Mađarska | naselje | srednja |
| sta-098 | Alsónyék — Bátaszék (starčevačko naselje) | Mađarska | naselje | srednja |
| sta-099 | Lánycsók | Mađarska | naselje | srednja |
| sta-100 | Vörs — Máriaasszonysziget | Mađarska | naselje | srednja |
| sta-101 | Gellénháza — Városrét | Mađarska | naselje | srednja |
| sta-102 | Tiszaszőlős — Domaháza-puszta | Mađarska | naselje | niska |
| sta-103 | Ocna Sibiului — Triguri | Rumunija | naselje | srednja |
| sta-104 | Șeușa — La cărarea morii | Rumunija | naselje | srednja |
| sta-105 | Miercurea Sibiului — Petriș | Rumunija | naselje | srednja |
| sta-106 | Dudeștii Vechi — Movila lui Deciov | Rumunija | tel | srednja |
| sta-107 | Tășnad — Sere | Rumunija | naselje | srednja |
| sta-108 | Măgura — Buduiasca | Rumunija | naselje | srednja |
| sta-109 | Zadubravlje — Dužine | Hrvatska | naselje | srednja |
| sta-110 | Vinkovci — Tržnica (starčevačko naselje) | Hrvatska | tel | srednja |
| sta-111 | Tumba Madžari | Severna Makedonija | tel | visoka |
| sta-112 | Govrlevo — Cerje | Severna Makedonija | naselje | srednja |
| vin-112 | Alba Iulia — Lumea Nouă | Rumunija | naselje | niska |
| vin-113 | Orăștie — Dealul Pemilor, punct X2 | Rumunija | naselje | niska |
| vin-209 | Szederkény — Kukorica-dűlő | Mađarska | naselje | srednja |
| vin-210 | Versend — Gilencsa | Mađarska | naselje | srednja |
| vin-211 | Beran Krš | Crna Gora | naselje | srednja |
| vin-212 | Bapska — Gradac | Hrvatska | tel | srednja |
| vuc-008 | Ig — Dežmanova kolišča | Slovenija | naselje | srednja |
| vuc-009 | Debelo brdo | Bosna i Hercegovina | naselje | visoka |
| vuc-010 | Zecovi — Gradina | Bosna i Hercegovina | naselje | srednja |
| vuc-011 | Pécs-Nagyárpád — Dióstető | Mađarska | naselje | srednja |
| vuc-012 | Vrdnik — Pećine | Srbija | naselje | niska |

## How the sites were checked

Three research agents (Fable) proposed 70 sites. Each record was read before import:

- culture and phase must fit the culture keys and date spans in `js/core.js`;
- excavators, years and at least one publication confirmed in an open source. Some bibliography
  was given by the researchers from memory; it was kept only where the work itself was confirmed,
  and descriptive placeholders in square brackets were removed;
- coordinates: most new points are the **centre of the village or town**, not the site itself.
  Each such record says so at the end of its description and has `conf: srednja` or `niska`.
  The Romanian heritage register (RAN, cimec.ro) could not be reached, so no RAN point was used;
- where the holding museum was not confirmed, `museum` is `nije objavljeno`, as in 461 existing
  records; "probable museum" guesses were not entered;
- `nfig` is 0 unless a published count was found (Gellénháza 1, Dumești 12 as one group find,
  Luka-Vrublivetska about 250 humans and animals together, Dolnoslav "over 500" as a lower bound).

Editorial decisions that follow existing precedents (please review):

- Tumba Madžari and Govrlevo are under `sta`, following sta-016 Anzabegovo.
- Maroslele-Pana (late Körös / proto-Vinča) is under `sta`; Miercurea Sibiului-Petriș holds both
  its Criș and its Vinča level in one `sta` record.
- Versend and Szederkény (mixed Vinča / LBK) and Bapska (Sopot with a Vinča layer) are under `vin`,
  because the catalogue has no LBK or Sopot key.
- Vinkovci-Tržnica (sta-110) is the Starčevo level of the same tell as vuc-002 and shares its point.
- Provadia-Solnitsata is under `kar`, as kar-002, -004, -005 and -011 are.
- Dudeștii Vechi (sta-106) is typed `tel` because the source calls it a multi-layer mound.

## How the images were checked

- **Europeana:** each record's rights statement was read again from the Europeana record API and
  matched the proposed licence (all CC BY-SA 4.0) and image URL. Credit is the providing museum.
  Most originals are 1200 px on the long side, which is what Europeana serves.
- **Commons:** the harvest reads author and licence from Commons `extmetadata` and accepts only
  free licences. One file came back as the generic "slobodna" with an unknown author; its Commons
  page says CC BY-SA 3.0 rs, credit Museum of Vojvodina, so that line in `img/sta-002/IZVORI.txt`
  was set to `Muzej Vojvodine (autor snimka nepoznat) | CC BY-SA 3.0`.
- No NC or ND image was used (the site is CC BY 4.0). The harvest was run with a generic client
  name; the repository's tools were not changed.
- Three of the new images were opened and checked by eye against their records.

## Held back and why

### Sites

| Candidate | Reason |
|---|---|
| Szolnok-Szanda | only one bibliographic item confirmed; years and museum from memory |
| Leț-Várhegy | only Zaharia 1962 confirmed; levels and years from memory; Criș layer not tied to Várhegy |
| Limba (Oarda de Jos) | two source titles were placeholders |
| Vlašnja | everything from en.wikipedia; figurines there are Starčevo, so the culture key is uncertain |
| Arnautovići-Mile | who dug the Neolithic layer, and when, is unknown |
| Alihodže-Gradina | years and museum assumed |
| Velika Gruda | Adriatic Late Eneolithic tumulus with only Vučedol-style pottery (same issue as vuc-006) |
| Belegiš-Šančine, Batajnica-Velika humka | excavator, years and museum unknown |
| Târgușor-Urs | known only through a search snippet |
| Koshylivtsi-Oboz | only the site and Hadaczek 1914 confirmed |
| Poljanica tel | years, museum and location unconfirmed |
| Kozareva mogila | rests on one 2025 radio news piece |

Rejected by the researchers (duplicates, outside the culture spans, or unverifiable): Reštane,
Bardhosh, Szentpéterszeg, Varosh, Tápé-Lebő and Öcsöd (Tisza culture), Porodin and Veluška Tumba
(separate group), Slatina and Kremikovci, Vršnik, Lovas, Brdo-Kiseljak, Mujevine, Crkvine-Turbe,
Brajkovići, Tuk, Vojka, Gruda Boljevića, Agigea, Isaccea-Suhat, Shabla, Draganovo, Usatove,
Vykhvatyntsi and Brînzeni III (after 3500 BCE), Mărgineni, Dobrovodi, Tangâru, Vărăști, Brăilița,
Năvodari, Devnja, Sitagroi and Dikili Tash.

Candidates for a next round: Kremeštice (Berane), Ibrány-Nagyerdő, Nagykörű, Zăuan, Ostrovu Golu,
Cristian I, Becsehely, Sormás, Oleksandrivka, Timkove, Vărvăreuca, Rușeștii Noi, Buznea,
Valea Lupului, Hoisești, Fetești.

### Images

- Objects without a site in the base (Gruda Boljevića vessels, Deutschkreutz, Periam, Varoš,
  the Starčevo altar from Vučedol, the Târgu Mureș pendant, a British Museum visitor photo, the
  Varna head, Cucuteni showcase photos, and Romanian Criș/Vinča items from Cristian I, Perieni,
  Homorodu de Sus, Poienești, Zăuan, Padea, Cârcea-Viaduct, Chișoda Veche, Borjaš, Coslogeni and
  Toflea): not added; each needs a new site or `zbirka` record first.
- Durankulak graves 738 and 1162 (TIF): the same graves are already in `img/ham-004` as JPG.
- "Neolithic female figure b" (Méhtelek only by Commons category), the 2026 Lepenski Vir photos
  (possibly copies on display), the Pločnik axes photo (shows modern replicas), the KU Leuven
  Butmir slide (low-resolution stream only).
- A reserve of 33 further licence-clean candidates was not reviewed in this pass; the Kyiv
  Trypillia ceramics among them have no identified museum.

## Open questions about existing records (not changed)

- **vin-109** Foeni-Sălaș may be a Starčevo-Criș site (the Foeni group eponym is Foeni-Cimitirul
  Ortodox); **vin-204** Rudnik/Runik is described as Early Neolithic Starčevo. Check the culture key.
- **ham-002 / ham-003**: Carozza et al. 2020 give Baia-Golovița 1953–54 and 1960–61, Ceamurlia de
  Jos 1960, and the order Golovița (Hamangia II) before Ceamurlia (III).
- **ham-007** Techirghiol: rescue excavations by D. Galbenu 1959–1962 (Dealul Minerva).
- **vuc-005** Zók: excavated by I. Ecsedy 1977–1982.
- **but-003** Okolište: the point (43.993) seems 4–5 km south of the site near Radovlje (44.037).
- Gomolava (vin-005) and Donje Moštre (but-006) have Vučedol horizons that could be added there.
- Should the `cuc` span move past 3500 BCE to admit late Trypillia C II?
- Hofmann & Hofmann 2013 (Offa 69/70) probably gives Butmir figurine counts per site.

## Known issue found during the checks

The full `npm run check` passes on this branch (last run: lint, images, report and smoke test
all OK; 743 records, 552 objects loaded). During the work the smoke test ran out of memory once
with the 8 GB heap that `npm test` sets (`--max-old-space-size=8192`), and that also happened
on clean `main`, so the test sits near the memory limit and may fail now and then in CI. With
`NODE_OPTIONS=--max-old-space-size=12288` it always passed.
