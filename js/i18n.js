/* JEZIK — sučelje (sr / en / de / it / fr / ro / bg / hu / ru / zh)
 *
 * Katalog (name, local, digs, museum, src, phase) ostaje na srpskom/izvornom.
 * Opisi: desc + descEn (+ opcioni descDe…); strani jezici padaju na descEn.
 * Ovaj modul prevodi chrome, META oznake u UI i metodološku stranicu.
 * Ćirilica/latinica važi samo dok je jezik srpski.
 */
(function () {
  'use strict';

  var KEY = 'vinca.lang';
  var lang = 'sr';
  var FOREIGN = { en: 1, de: 1, it: 1, fr: 1, ro: 1, bg: 1, hu: 1, ru: 1, zh: 1 };
  var HTML_LANG = {
    sr: 'sr-Latn',
    en: 'en',
    de: 'de',
    it: 'it',
    fr: 'fr',
    ro: 'ro',
    bg: 'bg',
    hu: 'hu',
    ru: 'ru',
    zh: 'zh-Hans'
  };
  var DESC_SUFFIX = {
    en: 'En',
    de: 'De',
    it: 'It',
    fr: 'Fr',
    ro: 'Ro',
    bg: 'Bg',
    hu: 'Hu',
    ru: 'Ru',
    zh: 'Zh'
  };

  var SR = {
    'doc.title': 'Vinča — koreni evropske civilizacije',
    'doc.description': 'Interaktivna karta i katalog neolitskih nalazišta Balkana sa antropomorfnom i zoomorfnom plastikom: vinčanska kultura, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni i Karanovo-Gumelnița, sa slikama predmeta i izvorima.',
    'brand.title': 'Vinča — koreni evropske civilizacije',
    'brand.slogan': 'Neolitska nalazišta Balkana — ',
    'brand.home': 'Početna',
    'tab.map': 'Karta',
    'tab.gallery': 'Galerija',
    'tab.table': 'Tabele',
    'tab.stats': 'Statistika',
    'tab.about': 'Metodologija',
    'stats.intro': 'Grafikoni prate trenutne filtere u levoj traci — isti skup kao karta, galerija i tabele.',
    'stats.empty': 'Nijedno nalazište ne odgovara filterima.',
    'stats.k.sites': 'nalazišta',
    'stats.k.finds': 'artefakata u katalogu',
    'stats.k.nfig': 'objavljenih artefakata (Σ)',
    'stats.k.images': 'slobodnih slika',
    'stats.k.countries': 'država',
    'stats.k.museums': 'muzeja',
    'stats.chart.sites_culture': 'Nalazišta po kulturi',
    'stats.chart.sites_country': 'Nalazišta po državi',
    'stats.chart.rs_ro_gap': 'Srbija vs Rumunija — nalazišta ≫ artefakti ≈',
    'stats.chart.sr_docs': 'Srbija — nalazišta sa dokumentovanim artefaktima vs bez',
    'stats.srdocs.with': 'Sa dokumentovanim artefaktima',
    'stats.srdocs.without': 'Bez dokumentovanih (često neistraženo)',
    'stats.note.sr_docs': '„Dokumentovano“ = objavljen obim zbirke (Σ) ili bar jedan predmet u katalogu. Nula ne znači da artefakata nema na terenu — najčešće da nikad nije istraženo ni objavljeno.',
    'stats.analysis.sr_docs': 'Od {total} nalazišta u Srbiji, {without} ({pctZero}%) nema ni objavljen obim zbirke ni predmet u katalogu — to su uglavnom lokacije iz rekognosciranja ili gazetteera, nikad sistematski iskopavane. Samo {withDocs} ({pctDocs}%) ulazi u dokumentovani skup. To delimično ublažava kontrast sa Rumunijom: Srbija „pobeduje“ u broju tačaka na mapi, ali veliki deo tih tačaka još nema dokumentovanu zbirku — pa poređenje gustine po svim nalazištima precenjuje jaz u publikovanju.',
    'stats.chart.nfig_culture': 'Objavljeni artefakti (Σ) po kulturi',
    'stats.chart.finds_type': 'Artefakti u katalogu po tipu',
    'stats.chart.sitetype': 'Tip nalazišta',
    'stats.chart.images': 'Pokriće slikama (nalazišta)',
    'stats.chart.conf': 'Pouzdanost ubikacije',
    'stats.chart.chrono': 'Hronološka zauzetost (po veku)',
    'stats.chart.cul_country': 'Kultura × država (nalazišta)',
    'stats.chart.museums': 'Najčešći muzeji (nalazišta)',
    'stats.chart.density': 'Gustina kataloga (artefakata po nalazištu)',
    'stats.chart.artefacts_cov': 'Publikovano vs nepublikovano — pokriće artefakata',
    'stats.cov.unpublished': 'Nepublikovano (depoi)',
    'stats.cov.published': 'Publikovano (u katalogu)',
    'stats.cov.tip_official': 'Σ objavljenih (zvanično)',
    'stats.cov.tip_published': 'u katalogu',
    'stats.rsro.sites': 'Nalazišta',
    'stats.rsro.nfig': 'Σ artefakata (objavljeno)',
    'stats.note.nfig': 'Σ = 0 znači da obim zbirke nije objavljen, ne da artefakata nema.',
    'stats.note.artefacts_cov': 'Dva međusobno isključiva segmenta od Σ objavljenih artefakata: nepublikovano (preostalo u depoima / van kataloga) i publikovano (predmeti u katalogu — figurine, poklopci, nakit, posude i ostalo).',
    'stats.note.rs_ro_gap': 'Dve ose: levo nalazišta (zlatno), desno Σ artefakata (plavo). Bez odvojenih skala razlika u nalazištima bi nestala jer su artefakti brojčano veći.',
    'stats.analysis.artefacts_cov': 'Podaci ukazuju na ekstremnu asimetriju dostupnosti: oko {pct}% zvanično poznate populacije artefakata nije zastupljeno u javnom katalogu i, po dostupnim pokazateljima, ostaje u muzejskim depoima. Posmatrano kao odnos pokrivenosti, katalog opisuje samo tanki rep poznatog skupa. Takav obrazac nije tehnička sitnica — to je sistemski jaz između dokumentovanog nasleđa i onoga što je stvarno dostupno javnosti, sa posledicama za istraživanje, obrazovanje i kulturnu demokratiju na planetarnom nivou.',
    'stats.analysis.rs_ro_gap': 'Srbija beleži oko {sitesRatio}× više nalazišta od Rumunije ({sitesRs} prema {sitesRo}), dok je zbir objavljenih artefakata istog reda veličine — {nfigRs} naspram {nfigRo}. Gustina publikovanja po nalazištu stoga divergira oštro: ~{densRs} u Srbiji naspram ~{densRo} u Rumuniji (faktor ~{densRatio}×). To je jasan signal nejednakog dokumentovanja, ne nužno nejednakog arheološkog potencijala.',
    'stats.note.chrono': 'Za svaki vek broji se nalazište čiji se opseg [from, to] preklapa sa tim vekom.',
    'stats.note.filters': 'Promenite filtere da uporedite podskupove (npr. jedna kultura u jednoj državi).',
    'stats.img.free': 'sa slobodnom slikom',
    'stats.img.link': 'samo link / bez slobodne slike',
    'stats.img.none': 'bez artefakata u katalogu',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'ostalo',
    'stats.axis.sites': 'nalazišta',
    'stats.axis.finds': 'artefakata',
    'stats.axis.nfig': 'artefakata',
    'stats.axis.bce': 'vek (p.n.e.)',
    'lang.aria': 'Jezik i pismo',
    'script.aria': 'Pismo',
    'aria.filters': 'Filteri i pretraga',
    'aria.close_filters': 'Zatvori filtere',
    'aria.close': 'Zatvori',
    'aria.close_image': 'Zatvori sliku',
    'aria.range_from': 'Od (p.n.e.)',
    'aria.range_to': 'Do (p.n.e.)',
    'filter.heading': 'Filteri',
    'filter.search': 'Pretraga',
    'filter.search_ph': 'nalazište, predmet, muzej, literatura…',
    'filter.culture': 'Kultura',
    'filter.countries': 'Savremene države',
    'filter.chrono': 'Hronologija (godine p.n.e.)',
    'filter.chrono_note': 'Nalazište ulazi u izbor ako se njegovo trajanje makar delimično poklapa sa izabranim opsegom. Granice klizača prate ostale filtere.',
    'filter.findtype': 'Tip predmeta',
    'filter.only_img': 'samo nalazišta sa slikom',
    'filter.sitetype': 'Tip nalazišta',
    'filter.museum': 'Muzej i zbirka',
    'filter.show_museums': 'prikaži muzeje na karti',
    'filter.basemap': 'Podloga',
    'filter.export': 'Izvoz filtriranog skupa',
    'filter.all': 'sve',
    'filter.apply': 'Prikaži rezultate',
    'filter.apply_n': 'Prikaži <b>{n}</b> nalazišta',
    'basemap.dark_historic': 'Tamna istorijska (OpenFreeMap)',
    'basemap.light_historic': 'Svetla istorijska (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Svetla (OpenFreeMap Positron)',
    'basemap.dark': 'Tamna (OpenFreeMap Dark)',
    'filter.hillshade': 'reljef (senčenje terena)',
    'map.stack': '{n} na istoj tački',
    'map.stack_hint': '{n} na istoj tački — kliknite za spisak',
    'map.failed': 'Karta nije mogla da se učita. Proverite vezu i osvežite stranicu.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Topografska (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} nalazišta &nbsp;·&nbsp; <b>{finds}</b> predmeta &nbsp;·&nbsp; <b>{images}</b> slika &nbsp;·&nbsp; <b>{museums}</b> muzeja',
    'results.sites': 'nalazišta',
    'results.finds': 'predmeta',
    'results.images': 'slika',
    'results.museums': 'muzeja',
    'results.tip.sites': 'Prikaži ili sakrij nalazišta na karti',
    'results.tip.finds': 'Samo nalazišta sa predmetima u katalogu',
    'results.tip.images': 'Samo nalazišta sa slikom',
    'results.tip.museums': 'Prikaži ili sakrij muzeje na karti',
    'range.full': 'ceo obuhvat: ',
    'range.partial': 'od–do: ',
    'bce': '{a}–{b}. p.n.e.',
    'legend.title': 'Legenda — kultura',
    'legend.hollow': 'šupalj marker = broj figurina nije objavljen',
    'legend.museums': 'muzej / zbirka (zgrada)',
    'legend.note': 'Oblik markera označava tip nalazišta, a veličina obim zbirke figurina. Pređite mišem za brzi pregled, kliknite za predmete i izvore.',
    'museum.tip.sites': 'Nalazišta u katalogu: ',
    'museum.tip.nfig': 'Figurina (približno): ',
    'museum.tip.finds': 'U katalogu (pojedinačno): ',
    'museum.tip.cta': 'klik — prikaži zbirku i filtriraj nalazišta',
    'tip.duration': 'Trajanje: ',
    'tip.finds': 'Predmeta u katalogu: ',
    'tip.with_image': ' · sa slikom: ',
    'tip.cta': 'klik za opis zbirke, predmete i izvore',
    'detail.finds': 'Predmeti u katalogu ({n})',
    'detail.collection': 'Zbirka figurina i kontekst nalaza',
    'detail.culture': 'Kultura i faza',
    'detail.duration': 'Trajanje',
    'detail.sitetype': 'Tip nalazišta',
    'detail.location': 'Lokacija',
    'detail.coords': 'Koordinate',
    'detail.digs': 'Iskopavanja',
    'detail.museum': 'Građa se čuva',
    'detail.museum_badge': 'muzej / zbirka',
    'detail.museum_sites': 'Nalazišta u katalogu ({n})',
    'detail.museum_sites_n': '{n} nalazišta',
    'detail.museum_finds_n': '{n} u katalogu',
    'detail.museum_nfig_n': '≈ {n} figurina',
    'detail.museum_nfig_note': 'Približan obim zbirke prema objavljenoj građi nalazišta koja se čuvaju ovde: <b>{n}</b> figurina — uključuje i predmete koji nisu izdvojeni kao pojedinačni katalogski zapisi.',
    'detail.museum_by_culture': 'Po kulturama',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} sa slikom',
    'detail.museum_finds_empty': 'Nema pojedinačnih predmeta u katalogu za ovaj muzej.',
    'detail.nfig': 'Obim zbirke',
    'detail.nfig_n': '<b>{n}</b> figurina (približno, po objavljenoj građi)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">broj nije objavljen</em>',
    'detail.sources': 'Izvori i literatura',
    'detail.image_sources': 'Izvori slike',
    'detail.wiki': 'Vikipedija',
    'gal.title': 'Galerija predmeta',
    'gal.count': '{n} predmeta · {images} sa slikom',
    'gal.note': 'Pregled predmeta iz trenutno filtriranog skupa. Klik na slobodnu (CC) fotografiju otvara je na ovom sajtu. Zaštićene stavke bez ugrađene slike: klik vodi na spoljašnji izvor (muzej ili navedeni link). Ista slika iz više zapisa prikazuje se jednom; ostali izvori su na panelu nalazišta. Filter „samo nalazišta sa slikom“ uklanja nalazišta bez slobodne fotografije.',
    'gal.empty': 'Nijedan predmet ne odgovara filterima.',
    'gal.noimg': 'bez slobodne slike',
    'gal.open_source': 'klik → stranica izvora',
    'gal.photo': 'foto: ',
    'gal.protected': 'fotografija zaštićena — vidi kod izvora',
    'gal.ext.title': 'Spoljašnji izvori',
    'gal.ext.count': '{n} ugrađenih veza',
    'gal.ext.note': 'Zvanični ugrađeni prikazi (Pinterest, Instagram, YouTube). Sadržaj ostaje na platformi — ništa se ne preuzima. Učitava se tek kad skrolujete do kartice.',
    'gal.ext.lazy_hint': 'ugrađeno pri učitavanju u vidokrug',
    'gal.ext.hosted': 'ugrađeno sa platforme',
    'gal.ext.open_source': 'otvori na platformi',
    'gal.ext.open_pinterest': 'Otvori pin na Pinterestu',
    'gal.ext.open_instagram': 'Otvori na Instagramu',
    'gal.ext.open_link': 'Otvori izvor',
    'find.protected': 'zaštićeno — vidi kod izvora',
    'lightbox.foto': 'Foto: ',
    'lightbox.license': ' · licenca ',
    'lightbox.source': 'stranica izvora',
    'lightbox.height': 'visina {h} cm',
    'table.sites_n': '{n} nalazišta',
    'table.sites_meta': '{n} nalazišta · {span} · {note}',
    'table.th.site': 'Nalazište',
    'table.th.phase': 'Faza',
    'table.th.duration': 'Trajanje',
    'table.th.type': 'Tip',
    'table.th.region': 'Oblast',
    'table.th.coords': 'Koordinate',
    'table.th.nfig': 'Figurina',
    'table.th.museum': 'Zbirka i muzej',
    'table.in_catalog': '{n} u katalogu',
    'table.empty': 'Nijedno nalazište ne odgovara filterima.',
    'about.h.scope': 'Obim, metod i granice ovog kataloga',
    'about.k.sites': 'nalazišta',
    'about.k.finds': 'predmeta u katalogu',
    'about.k.images': 'slika u galeriji',
    'about.k.nfig': 'objavljenih figurina ukupno',
    'about.k.countries': 'država i teritorija',
    'about.k.museums': 'muzeja i zbirki',
    'about.k.tels': 'telova',
    'about.k.necropoleis': 'nekropola',
    'about.th.culture': 'Kultura',
    'about.th.duration': 'Trajanje',
    'about.th.sites': 'Nalazišta',
    'about.th.space': 'Prostor',
    'about.findtypes_on': ' — na {n} nalazišta u bazi',

    'sitetype.naselje.short': 'naselje',
    'sitetype.naselje.label': 'Naselje (ravno, jednoslojno ili višeslojno)',
    'sitetype.tel.short': 'tel',
    'sitetype.tel.label': 'Tel — naselje sa nagomilanim slojevima',
    'sitetype.nekropola.short': 'nekropola',
    'sitetype.nekropola.label': 'Nekropola',
    'sitetype.pecina.short': 'pećina',
    'sitetype.pecina.label': 'Pećina ili potkapina',
    'sitetype.svetiliste.short': 'svetilište',
    'sitetype.svetiliste.label': 'Svetilište ili kultno mesto',
    'sitetype.ostava.short': 'ostava',
    'sitetype.ostava.label': 'Ostava ili pojedinačan nalaz',
    'sitetype.zbirka.short': 'zbirka',
    'sitetype.zbirka.label': 'Muzejska zbirka bez dokumentovanog nalazišta',

    'findtype.antropomorfna': 'Antropomorfna figurina',
    'findtype.zoomorfna': 'Zoomorfna figurina',
    'findtype.prosopomorfna': 'Prozopomorfni poklopac ili maska',
    'findtype.hibridna': 'Hibridna predstava (čovek–životinja, čovek–riba)',
    'findtype.model-kuce': 'Model kuće ili svetilišta',
    'findtype.zrtvenik': 'Žrtvenik, oltar ili kultna posuda',
    'findtype.pintadera': 'Pintadera ili pečat',
    'findtype.plocica': 'Pločica ili predmet sa znacima',
    'findtype.nakit': 'Nakit, privesci i pločasti idoli',
    'findtype.posuda': 'Posuda, pehar ili amfora',
    'findtype.orudje': 'Oruđe i oružje (kamen, kost, rog)',
    'findtype.grob': 'Grob sa inventarom (dokumentacija iskopavanja)',
    'findtype.vitrina': 'Vitrina ili grupa predmeta',
    'findtype.ostaci': 'Životinjski ostaci i sirovina',

    'conf.visoka': 'ubikacija sigurna',
    'conf.srednja': 'ubikacija približna',
    'conf.niska': 'ubikacija pretpostavljena',

    'nfig.0': 'obim neobjavljen',
    'nfig.9': '1–9 figurina',
    'nfig.49': '10–49 figurina',
    'nfig.199': '50–199 figurina',
    'nfig.inf': '200 i više',

    'country.Srbija': 'Srbija',
    'country.Rumunija': 'Rumunija',
    'country.Bugarska': 'Bugarska',
    'country.Bosna i Hercegovina': 'Bosna i Hercegovina',
    'country.Ukrajina': 'Ukrajina',
    'country.Mađarska': 'Mađarska',
    'country.Moldavija': 'Moldavija',
    'country.Severna Makedonija': 'Severna Makedonija',
    'country.Hrvatska': 'Hrvatska',
    'country.Crna Gora': 'Crna Gora',
    'country.Slovenija': 'Slovenija',
    'country.Austrija': 'Austrija',
    'country.Sjedinjene Države': 'Sjedinjene Države',
    'country.Kosovo': 'Kosovo'
  };

  var EN = {
    'doc.title': 'Vinča — roots of European civilization',
    'doc.description': 'Interactive map and catalogue of Neolithic Balkan sites with anthropomorphic and zoomorphic figurines: Vinča culture, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni and Karanovo–Gumelnița, with object images and sources.',
    'brand.title': 'Vinča — roots of European civilization',
    'brand.slogan': 'Neolithic sites of the Balkans — ',
    'brand.home': 'Home',
    'tab.map': 'Map',
    'tab.gallery': 'Gallery',
    'tab.table': 'Tables',
    'tab.stats': 'Statistics',
    'tab.about': 'Methodology',
    'stats.intro': 'Charts follow the current filters in the left bar — the same set as the map, gallery and tables.',
    'stats.empty': 'No sites match the filters.',
    'stats.k.sites': 'sites',
    'stats.k.finds': 'catalogue artefacts',
    'stats.k.nfig': 'published artefacts (Σ)',
    'stats.k.images': 'free images',
    'stats.k.countries': 'countries',
    'stats.k.museums': 'museums',
    'stats.chart.sites_culture': 'Sites by culture',
    'stats.chart.sites_country': 'Sites by country',
    'stats.chart.rs_ro_gap': 'Serbia vs Romania — sites ≫ artefacts ≈',
    'stats.chart.sr_docs': 'Serbia — sites with documented artefacts vs none',
    'stats.srdocs.with': 'With documented artefacts',
    'stats.srdocs.without': 'None documented (often unexcavated)',
    'stats.note.sr_docs': '“Documented” = a published collection size (Σ) or at least one catalogue object. Zero does not mean artefacts are absent on site — usually that nothing was researched or published.',
    'stats.chart.nfig_culture': 'Published artefacts (Σ) by culture',
    'stats.chart.finds_type': 'Catalogue artefacts by type',
    'stats.chart.sitetype': 'Site type',
    'stats.chart.images': 'Image coverage (sites)',
    'stats.chart.conf': 'Location confidence',
    'stats.chart.chrono': 'Chronological occupancy (by century)',
    'stats.chart.cul_country': 'Culture × country (sites)',
    'stats.chart.museums': 'Top museums (sites)',
    'stats.chart.density': 'Catalogue density (artefacts per site)',
    'stats.chart.artefacts_cov': 'Published vs unpublished — artefact coverage',
    'stats.cov.unpublished': 'Unpublished (stores)',
    'stats.cov.published': 'Published (in catalogue)',
    'stats.cov.tip_official': 'Σ published (official)',
    'stats.cov.tip_published': 'in catalogue',
    'stats.rsro.sites': 'Sites',
    'stats.rsro.nfig': 'Σ artefacts (published)',
    'stats.note.nfig': 'Σ = 0 means the collection size is unpublished, not that there are no artefacts.',
    'stats.note.artefacts_cov': 'Two mutually exclusive slices of Σ published artefacts: unpublished (remainder in stores / outside the catalogue) and published (catalogue objects — figurines, lids, jewellery, vessels and the rest).',
    'stats.note.rs_ro_gap': 'Two axes: left = sites (gold), right = Σ artefacts (blue). A shared scale would hide the site gap because artefact counts are numerically larger.',
    'stats.analysis.artefacts_cov': 'The figures show an extreme access asymmetry: about {pct}% of the officially known artefact population is absent from the public catalogue and, on available indicators, remains in museum stores. Read as a coverage ratio, the catalogue describes only a thin tail of the known set. That pattern is not a technical footnote — it is a systemic gap between documented heritage and what is actually reachable by the public, with consequences for research, education and cultural democracy at a planetary scale.',
    'stats.analysis.rs_ro_gap': 'Serbia records about {sitesRatio}× more sites than Romania ({sitesRs} vs {sitesRo}), yet the published artefact totals sit in the same order of magnitude — {nfigRs} vs {nfigRo}. Publication density per site therefore diverges sharply: ~{densRs} in Serbia vs ~{densRo} in Romania (factor ~{densRatio}×). That is a clear signal of unequal documentation, not necessarily of unequal archaeological potential.',
    'stats.analysis.sr_docs': 'Of {total} sites in Serbia, {without} ({pctZero}%) have neither a published collection size nor a catalogue object — mostly survey or gazetteer points, never systematically excavated. Only {withDocs} ({pctDocs}%) enter the documented set. That partially softens the contrast with Romania: Serbia “wins” on map points, but a large share of those points still lack a documented assemblage — so density across all sites overstates the publication gap.',
    'stats.note.chrono': 'Each century counts sites whose [from, to] span overlaps that century.',
    'stats.note.filters': 'Change filters to compare subsets (e.g. one culture in one country).',
    'stats.img.free': 'with free image',
    'stats.img.link': 'link only / no free image',
    'stats.img.none': 'no catalogue artefacts',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'other',
    'stats.axis.sites': 'sites',
    'stats.axis.finds': 'artefacts',
    'stats.axis.nfig': 'artefacts',
    'stats.axis.bce': 'century (BCE)',
    'lang.aria': 'Language and script',
    'script.aria': 'Script',
    'aria.filters': 'Filters and search',
    'aria.close_filters': 'Close filters',
    'aria.close': 'Close',
    'aria.close_image': 'Close image',
    'aria.range_from': 'From (BCE)',
    'aria.range_to': 'To (BCE)',
    'filter.heading': 'Filters',
    'filter.search': 'Search',
    'filter.search_ph': 'site, object, museum, literature…',
    'filter.culture': 'Culture',
    'filter.countries': 'Modern countries',
    'filter.chrono': 'Chronology (years BCE)',
    'filter.chrono_note': 'A site is included if its date range overlaps the selected span at all. Slider bounds follow the other filters.',
    'filter.findtype': 'Object type',
    'filter.only_img': 'sites with images only',
    'filter.sitetype': 'Site type',
    'filter.museum': 'Museum and collection',
    'filter.show_museums': 'show museums on map',
    'filter.basemap': 'Basemap',
    'filter.export': 'Export filtered set',
    'filter.all': 'all',
    'filter.apply': 'Show results',
    'filter.apply_n': 'Show <b>{n}</b> sites',
    'basemap.dark_historic': 'Dark historic (OpenFreeMap)',
    'basemap.light_historic': 'Light historic (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Light (OpenFreeMap Positron)',
    'basemap.dark': 'Dark (OpenFreeMap Dark)',
    'filter.hillshade': 'relief (hillshading)',
    'map.stack': '{n} at the same spot',
    'map.stack_hint': '{n} at the same spot — click for the list',
    'map.failed': 'The map could not be loaded. Check your connection and reload the page.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Topographic (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} sites &nbsp;·&nbsp; <b>{finds}</b> objects &nbsp;·&nbsp; <b>{images}</b> images &nbsp;·&nbsp; <b>{museums}</b> museums',
    'results.sites': 'sites',
    'results.finds': 'objects',
    'results.images': 'images',
    'results.museums': 'museums',
    'results.tip.sites': 'Show or hide sites on the map',
    'results.tip.finds': 'Only sites with catalogue objects',
    'results.tip.images': 'Only sites with images',
    'results.tip.museums': 'Show or hide museums on the map',
    'range.full': 'full span: ',
    'range.partial': 'from–to: ',
    'bce': '{a}–{b} BCE',
    'legend.title': 'Legend — culture',
    'legend.hollow': 'hollow marker = figurine count unpublished',
    'legend.museums': 'museum / collection (building)',
    'legend.note': 'Marker shape shows site type; size shows figurine-collection scale. Hover for a quick look, click for objects and sources.',
    'museum.tip.sites': 'Sites in catalogue: ',
    'museum.tip.nfig': 'Figurines (approx.): ',
    'museum.tip.finds': 'In catalogue (individual): ',
    'museum.tip.cta': 'click — show collection and filter sites',
    'tip.duration': 'Duration: ',
    'tip.finds': 'Objects in catalogue: ',
    'tip.with_image': ' · with image: ',
    'tip.cta': 'click for collection notes, objects and sources',
    'detail.finds': 'Catalogue objects ({n})',
    'detail.collection': 'Figurine collection and find context',
    'detail.culture': 'Culture and phase',
    'detail.duration': 'Duration',
    'detail.sitetype': 'Site type',
    'detail.location': 'Location',
    'detail.coords': 'Coordinates',
    'detail.digs': 'Excavations',
    'detail.museum': 'Held at',
    'detail.museum_badge': 'museum / collection',
    'detail.museum_sites': 'Sites in catalogue ({n})',
    'detail.museum_sites_n': '{n} sites',
    'detail.museum_finds_n': '{n} in catalogue',
    'detail.museum_nfig_n': '≈ {n} figurines',
    'detail.museum_nfig_note': 'Approximate collection size from published site inventories held here: <b>{n}</b> figurines — includes objects not listed as individual catalogue records.',
    'detail.museum_by_culture': 'By culture',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} with image',
    'detail.museum_finds_empty': 'No individual catalogue objects for this museum.',
    'detail.nfig': 'Collection size',
    'detail.nfig_n': '<b>{n}</b> figurines (approximate, from published material)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">count unpublished</em>',
    'detail.sources': 'Sources and literature',
    'detail.image_sources': 'Image sources',
    'detail.wiki': 'Wikipedia',
    'gal.title': 'Object gallery',
    'gal.count': '{n} objects · {images} with image',
    'gal.note': 'Previews of objects from the currently filtered sites. Click a free (CC) photograph to open it on this site. Protected items without an embedded image: click opens the external source (museum or listed link). The same image from multiple records appears once; other sources are listed on the site panel. The “sites with images only” filter removes sites with no free photograph.',
    'gal.empty': 'No objects match the filters.',
    'gal.noimg': 'no free image',
    'gal.open_source': 'click → source page',
    'gal.photo': 'photo: ',
    'gal.protected': 'photograph protected — see source',
    'gal.ext.title': 'External sources',
    'gal.ext.count': '{n} embedded links',
    'gal.ext.note': 'Official embeds (Pinterest, Instagram, YouTube). Content stays on the platform — nothing is downloaded. Embeds load only when you scroll them into view.',
    'gal.ext.lazy_hint': 'loads when scrolled into view',
    'gal.ext.hosted': 'embedded from platform',
    'gal.ext.open_source': 'open on platform',
    'gal.ext.open_pinterest': 'Open pin on Pinterest',
    'gal.ext.open_instagram': 'Open on Instagram',
    'gal.ext.open_link': 'Open source',
    'find.protected': 'protected — see source',
    'lightbox.foto': 'Photo: ',
    'lightbox.license': ' · licence ',
    'lightbox.source': 'source page',
    'lightbox.height': 'height {h} cm',
    'table.sites_n': '{n} sites',
    'table.sites_meta': '{n} sites · {span} · {note}',
    'table.th.site': 'Site',
    'table.th.phase': 'Phase',
    'table.th.duration': 'Duration',
    'table.th.type': 'Type',
    'table.th.region': 'Region',
    'table.th.coords': 'Coordinates',
    'table.th.nfig': 'Figurines',
    'table.th.museum': 'Collection and museum',
    'table.in_catalog': '{n} in catalogue',
    'table.empty': 'No sites match the filters.',
    'about.h.scope': 'Scope, method and limits of this catalogue',
    'about.k.sites': 'sites',
    'about.k.finds': 'catalogue objects',
    'about.k.images': 'gallery images',
    'about.k.nfig': 'published figurines total',
    'about.k.countries': 'countries and territories',
    'about.k.museums': 'museums and collections',
    'about.k.tels': 'tells',
    'about.k.necropoleis': 'necropoleis',
    'about.th.culture': 'Culture',
    'about.th.duration': 'Duration',
    'about.th.sites': 'Sites',
    'about.th.space': 'Region',
    'about.findtypes_on': ' — at {n} sites in the database',

    'sitetype.naselje.short': 'settlement',
    'sitetype.naselje.label': 'Settlement (flat, single- or multi-layer)',
    'sitetype.tel.short': 'tell',
    'sitetype.tel.label': 'Tell — settlement with accumulated layers',
    'sitetype.nekropola.short': 'necropolis',
    'sitetype.nekropola.label': 'Necropolis',
    'sitetype.pecina.short': 'cave',
    'sitetype.pecina.label': 'Cave or rock shelter',
    'sitetype.svetiliste.short': 'sanctuary',
    'sitetype.svetiliste.label': 'Sanctuary or cult place',
    'sitetype.ostava.short': 'hoard',
    'sitetype.ostava.label': 'Hoard or isolated find',
    'sitetype.zbirka.short': 'collection',
    'sitetype.zbirka.label': 'Museum collection without a documented findspot',

    'findtype.antropomorfna': 'Anthropomorphic figurine',
    'findtype.zoomorfna': 'Zoomorphic figurine',
    'findtype.prosopomorfna': 'Prosopomorphic lid or mask',
    'findtype.hibridna': 'Hybrid figure (human–animal, human–fish)',
    'findtype.model-kuce': 'House or sanctuary model',
    'findtype.zrtvenik': 'Altar, offering stand or cult vessel',
    'findtype.pintadera': 'Pintadera or stamp seal',
    'findtype.plocica': 'Tablet or object with signs',
    'findtype.nakit': 'Jewellery, pendants and plaque idols',
    'findtype.posuda': 'Vessel, beaker or amphora',
    'findtype.orudje': 'Tools and weapons (stone, bone, antler)',
    'findtype.grob': 'Grave with inventory (excavation record)',
    'findtype.vitrina': 'Display case or object group',
    'findtype.ostaci': 'Animal remains and raw material',

    'conf.visoka': 'secure location',
    'conf.srednja': 'approximate location',
    'conf.niska': 'inferred location',

    'nfig.0': 'size unpublished',
    'nfig.9': '1–9 figurines',
    'nfig.49': '10–49 figurines',
    'nfig.199': '50–199 figurines',
    'nfig.inf': '200 and more',

    'country.Srbija': 'Serbia',
    'country.Rumunija': 'Romania',
    'country.Bugarska': 'Bulgaria',
    'country.Bosna i Hercegovina': 'Bosnia and Herzegovina',
    'country.Ukrajina': 'Ukraine',
    'country.Mađarska': 'Hungary',
    'country.Moldavija': 'Moldova',
    'country.Severna Makedonija': 'North Macedonia',
    'country.Hrvatska': 'Croatia',
    'country.Crna Gora': 'Montenegro',
    'country.Slovenija': 'Slovenia',
    'country.Austrija': 'Austria',
    'country.Sjedinjene Države': 'United States',
    'country.Kosovo': 'Kosovo',

    'culture.vin.label': 'Vinča culture',
    'culture.vin.span': '5400–4500 BCE',
    'culture.vin.note': 'Vinča A–D · Serbia, Banat, Transylvania, Kosovo, northern Macedonia, eastern Bosnia',
    'culture.vin.stat': 'Vinča culture',
    'culture.vin.intro': 'Core of the catalogue. Vinča is the largest producer of anthropomorphic figurines in the European Neolithic: they appear at every excavated settlement, in houses rather than graves, and number in the thousands. Alongside them come two forms almost unknown elsewhere — prosopomorphic lids with faces and tablets with incised signs from Turdaş and Tărtăria.',
    'culture.vin.desc': 'The largest Neolithic culture of the Balkans and the greatest producer of figurines in the European Neolithic. It lasted about nine centuries, with a core in the Danube and Morava basins and a reach from Transylvania to the Skopje basin. Plastic art is almost exclusively a household find, of fired clay, with a mask-like face and incised ornament that probably shows dress and jewellery. Vinča–Belo Brdo remains the main stratigraphic yardstick for south-east European Neolithic: nine metres of cultural deposit excavated by Vasić from 1908.',

    'culture.sta.label': 'Starčevo–Körös–Criș',
    'culture.sta.span': '6200–5300 BCE',
    'culture.sta.note': 'Starčevo I–IV · Serbia, Vojvodina, Hungary, Romania, Bosnia',
    'culture.sta.stat': 'Starčevo culture',
    'culture.sta.intro': 'The first Neolithic of the Balkans and the immediate predecessor of Vinča. Figurines are far scarcer: few pieces, often only a pillar torso without a face, while zoomorphic forms and four-legged altars are more common. That contrast makes the Starčevo layer essential here — without it, Vinča plastic looks like a continuation rather than a break.',
    'culture.sta.desc': 'The earliest Neolithic culture of the central Balkans, part of the Starčevo–Körös–Criș complex covering Serbia, the Pannonian basin and western Romania. Settlements are shallow and short-lived; pottery is painted in white and dark (barbotine). Figurines are few and typologically unlike Vinča: pillar-shaped, without a modelled face, with a strongly emphasised rear. The best-known objects of this culture are not figurines but four-legged altars and zoomorphic vessels.',

    'culture.lep.label': 'Lepenski Vir and the Iron Gates circle',
    'culture.lep.span': '9500–5500 BCE',
    'culture.lep.note': 'Proto-Lepenski Vir, Lepenski Vir I–III · Iron Gates, Serbia and Romania',
    'culture.lep.stat': 'Iron Gates circle',
    'culture.lep.intro': 'The only layer in this catalogue that is not fired clay. Iron Gates sculpture is of sandstone, monumental, set into house floors by the hearth, and older than pottery here by several centuries. It is also the only European case of a hunter-gatherer community producing stone sculpture across a chain of settlements before farming.',
    'culture.lep.desc': 'A Mesolithic–Early Neolithic settlement sequence in the Iron Gates gorge, following Srejović’s excavations of 1965–1970. Sculpture is of river sandstone pebbles, head-sized, set into the floors of trapezoidal houses beside a rectangular hearth. The motif is hybrid — a human face with fish-like mouth and eyes — and is read as tied to the Danube and fishing. Chronologically it precedes almost everything else in this database: the earliest layers reach the 9th millennium BCE.',

    'culture.but.label': 'Butmir culture',
    'culture.but.span': '5100–4500 BCE',
    'culture.but.note': 'Butmir I–III · central Bosnia, Neretva, Drina',
    'culture.but.stat': 'Butmir culture',
    'culture.but.intro': 'The western branch of Balkan Neolithic, discovered in 1893 near Sarajevo and shown to the world at the 1894 archaeology congress. Butmir plastic has its own type: a head with a pronounced nose and no mouth, an undecorated body, and a surface polished to a sheen. Butmir spiral pottery is among the finest of Neolithic Balkan ceramics.',
    'culture.but.desc': 'A culture of central Bosnia, contemporary with developed Vinča, centred on the Sarajevo field and the Bosna valley. Radimský excavated Butmir in 1893; Fiala and Hörnes’s publication made it one of the first European Neolithic cultures known internationally. Figurines are numerous and typologically coherent: realistic heads with a strong nose, often with eye hollows, and polished surfaces without incised ornament — a clear contrast with Vinča.',

    'culture.ham.label': 'Hamangia',
    'culture.ham.span': '5250–4500 BCE',
    'culture.ham.note': 'Hamangia I–IV · Dobruja, Romania and Bulgaria',
    'culture.ham.stat': 'Hamangia culture',
    'culture.ham.intro': 'The smallest family in the catalogue, yet it holds the best-known single object of the European Neolithic — the “Thinker” from Cernavodă. Hamangia is the only culture in this circle where figurines were found in graves, and the only one that makes seated male figures. It is also the only one with Aegean-type marble plastic.',
    'culture.ham.desc': 'A culture of Dobruja, between the Danube and the Black Sea, with a likely origin in the Anatolian–Aegean circle rather than the Balkan one. The Cernavodă cemetery produced the “Thinker” and the “Sitting Woman” — a pair from the same grave that became a visual emblem of European Neolithic. Unlike Vinča, Hamangia plastic is grave inventory, static and undecorated, with the body reduced to geometric masses.',

    'culture.cuc.label': 'Cucuteni–Trypillia',
    'culture.cuc.span': '5050–3500 BCE',
    'culture.cuc.note': 'Cucuteni A–B, Trypillia A–C · Romania, Moldova, Ukraine',
    'culture.cuc.stat': 'Cucuteni–Trypillia',
    'culture.cuc.intro': 'The largest and longest-lived culture in the circle, with settlements up to 320 ha — the largest in Europe before cities. Plastic is more stylised than Vinča: the body reduced to lozenge and cone, ornament cut in regular bands. Its hallmark is groups of figurines found together, such as the “Council of Goddesses” from Poduri–Dealul Ghindaru with twenty-one figures and thrones.',
    'culture.cuc.desc': 'An Eneolithic culture between the Carpathians and the Dnieper — Cucuteni in Romania, Trypillia in Ukraine. Famous for three-colour painted pottery and for huge settlements (Talianki, Maidanetske, Nebelivka) periodically burned to the ground — the “burned-house horizon”. Figurines are numerous, highly stylised, with incised ornament in regular bands and frequent group finds in vessels or by household altars.',

    'culture.kar.label': 'Karanovo–Gumelnița–Kodžadermen',
    'culture.kar.span': '4700–3900 BCE',
    'culture.kar.note': 'Karanovo V–VI, Gumelnița A–B · Bulgaria, southern Romania',
    'culture.kar.stat': 'Karanovo–Gumelnița',
    'culture.kar.intro': 'The tell culture of the eastern Balkans and the richest in metal: the Varna cemetery produced the world’s earliest worked gold. Plastic is diverse — from bone “en violon” idols through gold plaque figures to large clay groups such as the “Family” from Hotnitsa. Here figurines most clearly leave the household and enter graves and hoards.',
    'culture.kar.desc': 'An Eneolithic complex of the eastern Balkans: Karanovo V–VI in Bulgaria, Gumelnița in southern Romania, Kodžadermen in Dobruja. Settlements are tells — artificial mounds of accumulated layers several metres high. The culture is known for the earliest gold-working (Varna, c. 4600–4200 BCE) and for a wide typological range of plastic: clay figurines, gold plaque idols, bone “en violon” idols and group finds in hoards.',

    'culture.vuc.label': 'Vučedol culture',
    'culture.vuc.span': '3000–2200 BCE',
    'culture.vuc.note': 'Early–Classical–Late Vučedol · Slavonia, Syrmia, western Pannonia, central Bosnia, eastern Alps',
    'culture.vuc.stat': 'Vučedol culture',
    'culture.vuc.intro': 'The youngest layer in the catalogue and the successor of the Baden–Kostolac circle in the western Balkans. Plastic is not mass-produced like Vinča: characteristic are zoomorphic cult vessels — the famous “Vučedol dove” (more likely a partridge) — then foot/shoe models and rare anthropomorphic figures with incised white-inlaid ornament. Without it one cannot see what happened to the figural tradition after the end of the Vinča and Karanovo circles.',
    'culture.vuc.desc': 'A Late Eneolithic culture of the western Balkans and the Middle Danube, type site Vučedol near Vukovar. It lasted roughly from 3000 to 2200 BCE, with a core in eastern Slavonia and Syrmia and a reach into Hungary, Slovenia, Bosnia and the Bay of Kotor. It is known for advanced copper metallurgy, richly inlaid pottery and cult zoomorphic vessels. Anthropomorphic plastic is scarcer than in Vinča, but typologically clear and well documented (Schmidt 1945; Dimitrijević; Durman).'
  };

  /* Metodologija: engleski tekstovi; srpski ostaje ugrađen u app.js za SR. */
  EN['about.unit'] =
    '<div class="callout"><strong>What counts as a record here.</strong> One record is one <em>site</em>; ' +
    'individual objects sit inside it. The reason is practical and shapes the whole catalogue: European Neolithic ' +
    'figurines number in the tens of thousands, while freely licensed photographs number only a few hundred. ' +
    'If the object were the unit of record, the map would show the spread of photographers, not of plastic art. ' +
    'So a site enters the database with a collection note, a published figurine count and literature even without ' +
    'a single image — currently {bez} of {n} are like that.</div>';

  EN['about.cultures_h'] = '<h2>Eight cultures and why they sit together</h2>';
  EN['about.cultures_p'] =
    '<p>The catalogue is built around the <strong>Vinča culture</strong>, but Vinča plastic cannot be read alone. ' +
    'What is special about it shows only in comparison: that the figurine stands in the house rather than the grave ' +
    'is clear against Hamangia, where it stands in the grave; that it is fired clay against Lepenski Vir, where it ' +
    'is sandstone; that it is abundant against Starčevo, where there is almost none; that ornament is incised rather ' +
    'than painted against Cucuteni; that after the end of the Vinča circle figural tradition continues in zoomorphic ' +
    'cult vessels against Vučedol. So predecessors, neighbours and successors are in the database, each with its own map colour.</p>';

  EN['about.coords_h'] = '<h2>Where the coordinates come from</h2>';
  EN['about.coords_p'] =
    '<p>Coordinates were not surveyed in the field for this project. For sites with a managed area or marked ' +
    'protected zone — Vinča–Belo Brdo, Lepenski Vir, Pločnik, Butmir, Karanovo — the point is taken from the ' +
    'location itself and marked <em>secure location</em>. For sites known only by village name and a place in the ' +
    'literature, the point is the centre of that place: <em>approximate location</em>. For a few sites destroyed by ' +
    'drainage, building or reservoir flooding after dam construction, only a descriptive location from the ' +
    'excavation report remains: <em>inferred location</em>.</p>';

  EN['about.djerdap'] =
    '<div class="callout"><strong>The Iron Gates are a special case.</strong> Building Đerdap I hydropower plant ' +
    'in 1969–1972 raised the Danube so far that most Lepenski settlements were flooded. Only Lepenski Vir itself ' +
    'was moved 30 m upslope and now stands at a new elevation; Vlasac, Padina and Hajdučka Vodenica are under water. ' +
    'Coordinates in this database point to the original positions from excavation plans, not today’s shoreline.</div>';

  EN['about.dating_h'] = '<h2>Dating and its limits</h2>';
  EN['about.dating_p'] =
    '<p>The <code>from</code> and <code>to</code> fields give a duration frame for the <em>site</em>, not a single ' +
    'object, in calibrated years BCE. Where a published radiocarbon series exists (Vinča–Belo Brdo, Lepenski Vir, ' +
    'Okolište, Uivar), the frame follows those dates. Where dating is only typological, by pottery, the frame is ' +
    'the phase frame — wider than real occupation would have been.</p>';

  EN['about.dating_note'] =
    '<div class="callout"><strong>Why dates in the literature differ by centuries.</strong> Older works, including ' +
    'Vasić and Garašanin, use uncalibrated radiocarbon years or purely typological dating by Aegean parallels, and ' +
    'regularly push Vinča down to 3000 BCE. Calibration of the radiocarbon scale in the 1960s–70s moved the whole ' +
    'European Neolithic back by about a thousand years — and overturned the older school’s premise that Balkan ' +
    'Neolithic depends on the Aegean and Anatolia. This catalogue consistently uses calibrated dates, so the ' +
    'numbers will not match literature before 1980.</div>';

  EN['about.types_h'] = '<h2>Object typology</h2>';
  EN['about.types_p'] =
    '<p>The type division is deliberately coarse, because detailed typologies differ by culture and by researcher. ' +
    'What this database separates are object kinds that the literature distinguishes without serious dispute:</p>';

  EN['about.figurine_note'] =
    '<div class="callout"><strong>What a “figurine” is not here.</strong> Published figurine counts exclude loom ' +
    'weights, spools, plain cones and fragments of unclear function, even though older reports often list them with ' +
    'plastic. Fragments published as figurines are included — important because most Neolithic plastic was found ' +
    'broken, probably deliberately.</div>';

  EN['about.images_h'] = '<h2>Images, authors and licences</h2>';
  EN['about.images_p'] =
    '<p>One rule, checked automatically on every database change: <strong>no image without a named author and ' +
    'licence</strong>. <code>tools/build-report.js</code> stops if an object has an image but lacks <code>credit</code> ' +
    'and <code>license</code>, or if the licence is not one of the listed keys. Images arrive by three channels:</p>';

  EN['about.images_li1'] =
    '<li><strong>Free images from Wikimedia Commons and other open archives.</strong> The database stores only the ' +
    'file name; the app builds both the image URL and the file page with full author and licence data. A gallery ' +
    'click goes there.</li>';
  EN['about.images_li2'] =
    '<li><strong>Local images added by the user.</strong> Files go in <code>img/&lt;site-id&gt;/</code>, author and ' +
    'licence in <code>IZVORI.txt</code> in the same folder, then <code>npm run images</code>. A local image takes ' +
    'priority over a remote one, so the app also works offline.</li>';
  EN['about.images_li3'] =
    '<li><strong>Source link only.</strong> For objects whose photograph is under full copyright — most museum ' +
    'photographs — the gallery card remains but without an image: description, measures, inventory number and a ' +
    'link to the museum page. They are not dropped, or the database would show only what happens to be free.</li>';

  EN['about.museum_note'] =
    '<div class="callout"><strong>On museum photographs.</strong> That an object is seven thousand years old does ' +
    'not make its photograph free. The object may be public domain; the photograph is a work with its own author ' +
    'and term of protection. So no museum photograph is taken without a basis here, and where no free image ' +
    'exists, a source link stands — the only correct way for a catalogue to be broad without appropriating others’ work.</div>';

  EN['about.errors_h'] = '<h2>Systematic errors this catalogue avoids</h2>';
  EN['about.errors'] =
    '<ol>' +
    '<li><strong>A map of figurines is not a map of past distribution.</strong> Dot density here mainly shows ' +
    'where excavation happened. The Danube and Morava basins are dense because institutes and large rescue ' +
    'campaigns before dams and roads were there; blank areas in western Serbia and inland Bosnia mostly mean ' +
    'no systematic survey, not that no one lived there.</li>' +
    '<li><strong>“Mother goddess” as a ready answer.</strong> Reading every female figurine as a fertility goddess, ' +
    'spread in the 20th century by Gimbutas and others, is no longer accepted in the field as a general ' +
    'explanation. Counter-evidence is concrete: much Vinča plastic is sexless or male, found in rubbish and house ' +
    'fills rather than on altars, and deliberately broken. This catalogue records what was found and where, not ' +
    'what the object meant.</li>' +
    '<li><strong>Vinča script.</strong> Incised signs from Turdaş, Tărtăria and Gradešnica exist and are logged ' +
    'as <em>tablet with signs</em>. What does not exist is proof that they are writing: no repeated sequences of ' +
    'sufficient length, no bilingual texts, and the sign inventory fits neither a syllabary nor an alphabet. The ' +
    'claim that they predate cuneiform rests on correct dating and a false premise — that a sign equals writing.</li>' +
    '<li><strong>The Tărtăria tablets and their stratigraphy.</strong> The most cited object of this circle is also ' +
    'the most problematic: N. Vlassa published the tablets in 1961, but the find position was not documented by ' +
    'photograph or plan, and they were found with objects of different dates. The collection is recorded, with an ' +
    'explicit note, because omitting it would not make it less cited.</li>' +
    '<li><strong>Numbers from older reports.</strong> Figurine counts are not comparable across campaigns: early ' +
    '20th-century Vasić listed all plastic with weights and spools, while modern publications separate categories. ' +
    'So the collection-size field is <em>approximate</em> and serves size comparison, not a census.</li>' +
    '<li><strong>Assigning culture from a single sherd.</strong> A site with three Vinča pottery fragments is not ' +
    'a Vinča settlement. Where affiliation is disputed, that stands in the collection note rather than being ' +
    'silenced for a tidier map.</li>' +
    '</ol>';

  EN['about.lit_h'] = '<h2>Literature under the whole database</h2>';
  EN['about.lit_p'] =
    '<p>Besides sources listed at each site, these works underpin culture divisions, chronology and typology:</p>';
  /* Bibliography titles stay Latin / as published — reuse SR list structure from app with EN intro only. */

  EN['about.limits_h'] = '<h2>Limitations</h2>';
  EN['about.limits_p'] =
    '<p>This is a research tool, not a final scholarly catalogue. Figurine counts per site are approximate and ' +
    'taken from published reports that are not mutually comparable in criteria. Assigning objects to a phase ' +
    'within a culture follows the publication and was not independently checked. A few sites are known only from ' +
    'survey and their cultural affiliation is probable, not proven — that stands in the collection note. Every ' +
    'entry should be checked against the cited primary literature before scholarly use.</p>';

  var DICT = { sr: SR, en: EN };

  function fill(str, vars) {
    if (!vars) return str;
    return String(str).replace(/\{(\w+)\}/g, function (_, k) {
      return vars[k] !== undefined ? vars[k] : '{' + k + '}';
    });
  }

  function lookup(key) {
    var d = DICT[lang];
    if (d && d[key] !== undefined) return d[key];
    if (lang !== 'sr' && lang !== 'en' && EN[key] !== undefined) return EN[key];
    if (SR[key] !== undefined) return SR[key];
    return undefined;
  }

  function t(key, vars) {
    var s = lookup(key);
    if (s === undefined) return key;
    return fill(s, vars);
  }

  function cultureField(k, field) {
    var ek = 'culture.' + k + '.' + field;
    var hit = lookup(ek);
    if (hit !== undefined) return hit;
    var cu = (window.VINCA && window.VINCA.meta && window.VINCA.meta.cultures[k]) || {};
    return cu[field] || '';
  }

  function sitetypeField(k, field) {
    var key = 'sitetype.' + k + '.' + field;
    var hit = lookup(key);
    if (hit !== undefined) return hit;
    var st = (window.VINCA && window.VINCA.meta && window.VINCA.meta.sitetypes[k]) || {};
    return st[field] || k;
  }

  function findtypeLabel(k) {
    var key = 'findtype.' + k;
    var hit = lookup(key);
    if (hit !== undefined) return hit;
    var ft = (window.VINCA && window.VINCA.meta && window.VINCA.meta.findtypes[k]) || {};
    return ft.label || k;
  }

  function confLabel(k) {
    var key = 'conf.' + k;
    var hit = lookup(key);
    return hit !== undefined ? hit : k;
  }

  function nfigLabel(band) {
    if (!band) return '';
    if (band.max === 0) return t('nfig.0');
    if (band.max === 9) return t('nfig.9');
    if (band.max === 49) return t('nfig.49');
    if (band.max === 199) return t('nfig.199');
    return t('nfig.inf');
  }

  function countryName(name) {
    var key = 'country.' + name;
    var hit = lookup(key);
    return hit !== undefined ? hit : name;
  }

  function registerDict(code, dict) {
    if (!code || !dict || !FOREIGN[code]) return;
    DICT[code] = dict;
  }

  function isForeign(code) {
    return !!(FOREIGN[code || lang]);
  }

  function descSuffix(code) {
    return DESC_SUFFIX[code || lang] || '';
  }

  function htmlLang(code) {
    code = code || lang;
    if (code === 'sr') {
      var p = window.VINCA_PISMO && window.VINCA_PISMO.tekuće();
      return p === 'cyr' ? 'sr-Cyrl' : 'sr-Latn';
    }
    return HTML_LANG[code] || code;
  }

  function numberLocale(code) {
    code = code || lang;
    return ({
      sr: 'sr-RS',
      en: 'en-GB',
      de: 'de-DE',
      it: 'it-IT',
      fr: 'fr-FR',
      ro: 'ro-RO',
      bg: 'bg-BG',
      hu: 'hu-HU',
      ru: 'ru-RU',
      zh: 'zh-CN'
    })[code] || 'en-GB';
  }

  function applyDom() {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (!key) return;
      if (el.hasAttribute('data-i18n-html')) el.innerHTML = t(key);
      else el.textContent = t(key);
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var ph = t(el.getAttribute('data-i18n-placeholder'));
      el.setAttribute('placeholder', ph);
      el.__latPh = ph;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      el.setAttribute('title', t(el.getAttribute('data-i18n-title')));
    });
    document.querySelectorAll('option[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    document.title = t('doc.title');
    document.__latTitle = t('doc.title');
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t('doc.description'));

    var brandSlogan = document.querySelector('.brand p');
    if (brandSlogan) {
      var em = brandSlogan.querySelector('em');
      var emHtml = em ? em.outerHTML : '';
      brandSlogan.innerHTML = t('brand.slogan') + emHtml;
    }
  }

  var pendingScript = null; /* set by setLocale before setLang('sr') */

  function localeCode() {
    if (FOREIGN[lang]) return lang;
    var p = window.VINCA_PISMO && window.VINCA_PISMO.tekuće();
    return p === 'lat' ? 'sr-lat' : 'sr-cyr';
  }

  function syncLangSelect() {
    var sel = document.getElementById('lang-select');
    if (!sel) return;
    var code = localeCode();
    if (sel.value !== code) sel.value = code;
  }

  function setLocale(code, persist) {
    if (FOREIGN[code]) {
      pendingScript = null;
      setLang(code, persist);
      return;
    }
    pendingScript = code === 'sr-lat' ? 'lat' : 'cyr';
    if (persist) {
      try { localStorage.setItem('vinca.pismo', pendingScript); } catch (e) { /* private */ }
    }
    setLang('sr', persist);
    pendingScript = null;
  }

  function setLang(next, persist) {
    if (next !== 'sr' && !FOREIGN[next]) next = 'sr';
    lang = next;

    /* Strani jezik pre DOM-a: MutationObserver inače može da „preslovi”
       tekst dok je pismo još ćirilica — skupo i pogrešno. */
    if (FOREIGN[lang] && window.VINCA_PISMO && window.VINCA_PISMO.postavi) {
      window.VINCA_PISMO.postavi('lat', false);
    }

    document.documentElement.lang = htmlLang(lang);
    applyDom();
    syncLangSelect();
    if (persist) {
      try { localStorage.setItem(KEY, lang); } catch (e) { /* private */ }
    }
    try {
      document.dispatchEvent(new CustomEvent('vinca:lang', { detail: { lang: lang } }));
    } catch (e) {
      var ev = document.createEvent('CustomEvent');
      ev.initCustomEvent('vinca:lang', true, true, { lang: lang });
      document.dispatchEvent(ev);
    }

    /* Posle osvežavanja UI na srpski — željeno ili sačuvano pismo. */
    if (lang === 'sr' && window.VINCA_PISMO && window.VINCA_PISMO.postavi) {
      var sač = pendingScript;
      if (!sač) {
        try { sač = localStorage.getItem('vinca.pismo'); } catch (err) { /* private */ }
      }
      window.VINCA_PISMO.postavi(sač || 'cyr', false);
      syncLangSelect();
    }
  }

  /* Jezik iz putanje /{lang}/… ima prioritet nad localStorage.
     Putanja bez prefiksa (/, /map…) je srpska ćirilica. */
  function localeFromPath() {
    var path = location.pathname || '';
    try { path = decodeURIComponent(path); } catch (e) { /* keep */ }
    var parts = path.replace(/\/+$/, '').split('/').filter(Boolean);
    if (parts[0] === 'index.html') parts.shift();
    var code = parts[0] && String(parts[0]).toLowerCase();
    if (code === 'sr-lat') return 'sr-lat';
    if (code && FOREIGN[code]) return code;
    return 'sr-cyr';
  }

  function start() {
    var fromUrl = localeFromPath();
    if (fromUrl) {
      setLocale(fromUrl, true);
    } else {
      var saved = null;
      try { saved = localStorage.getItem(KEY); } catch (e) { /* private */ }
      if (saved === 'sr' || FOREIGN[saved]) setLang(saved, false);
      else setLang('sr', false);
    }

    var sel = document.getElementById('lang-select');
    if (sel) {
      sel.addEventListener('change', function () {
        setLocale(sel.value, true);
      });
      syncLangSelect();
    }
  }

  window.VINCA_I18N = {
    t: t,
    setLang: setLang,
    setLocale: setLocale,
    localeCode: localeCode,
    syncLangSelect: syncLangSelect,
    tekući: function () { return lang; },
    isForeign: isForeign,
    descSuffix: descSuffix,
    numberLocale: numberLocale,
    registerDict: registerDict,
    apply: applyDom,
    cultureField: cultureField,
    sitetypeField: sitetypeField,
    findtypeLabel: findtypeLabel,
    confLabel: confLabel,
    nfigLabel: nfigLabel,
    countryName: countryName
  };

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
