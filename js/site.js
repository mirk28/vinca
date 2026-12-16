/* SAJT — tema (svetla/tamna), SEO zaglavlje po jeziku i stranici, početna.
 *
 * Tekstovi stoje ovde, a ne u i18n.js, jer ih koristi i tools/build-pages.js
 * da u statične ulazne stranice (/{lang}/…) upiše naslov, opis, hreflang i
 * OG oznake. Srpski je pisan latinicom; ćirilica se dobija preslovljavanjem.
 * Modul radi i u Node-u (bez DOM-a): izvozi SITE_TEXT i pomoćne funkcije.
 */
(function (root) {
  'use strict';

  var ORIGIN = 'https://vinca.do.rs';
  var LOCALES = ['sr-cyr', 'sr-lat', 'en', 'de', 'it', 'fr', 'ro', 'bg', 'hu', 'ru', 'zh'];
  var PAGES = ['home', 'map', 'gallery', 'tables', 'statistics', 'methodology'];
  var HREFLANG = {
    'sr-cyr': 'sr-Cyrl', 'sr-lat': 'sr-Latn', en: 'en', de: 'de',
    it: 'it', fr: 'fr', ro: 'ro', bg: 'bg', hu: 'hu', ru: 'ru', zh: 'zh-Hans'
  };
  var OG_LOCALE = {
    'sr-cyr': 'sr_RS', 'sr-lat': 'sr_RS', en: 'en_GB', de: 'de_DE',
    it: 'it_IT', fr: 'fr_FR', ro: 'ro_RO', bg: 'bg_BG', hu: 'hu_HU', ru: 'ru_RU', zh: 'zh_CN'
  };
  var HERO = {
    src: 'assets/hero-figurina.webp',
    fallback: 'assets/hero-figurina.jpg',
    w: 733, h: 870,
    srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_figurine_1.jpg'
  };

  /* Stilizovani znaci vinčanskog tipa (crteži, ne precrtani natpisi). */
  var SIGNS = [
    'M10 8 20 20 30 8M20 20v14',
    'M11 7v26M11 11h18M11 20h18M11 29h18',
    'M9 9l22 22M31 9 9 31',
    'M6 31 13 9l7 22 7-22 7 22',
    'M20 5v30M12 13l8 6 8-6M12 22l8 6 8-6',
    'M20 6 34 32H6zM20 15v17',
    'M8 8v22h24V8M20 8v22',
    'M8 10l12 10-12 10M20 10l12 10-12 10',
    'M8 8h24v24H8zM8 8l24 24M32 8 8 32',
    'M9 31V9h22v17H16v-8h8',
    // krst sa četiri luka okrenuta ka središtu (Markov izbor)
    'M20 5v30M5 20h30M15 6a9 9 0 0 1-9 9M25 6a9 9 0 0 0 9 9M6 25a9 9 0 0 1 9 9M34 25a9 9 0 0 0-9 9',
    'M8 31 20 8l12 23M13 23h14'
  ];

  var STR = {};

  STR.sr = {
    site: 'Vinča — koreni evropske civilizacije',
    'tab.home': 'Početna',
    'theme.light': 'Uključi svetlu temu',
    'theme.dark': 'Uključi tamnu temu',
    'seo.home.title': 'Vinča — koreni evropske civilizacije | Karta neolita Balkana',
    'seo.home.desc': 'Vinčanska kultura, Lepenski Vir i neolit Balkana: karta 700+ nalazišta, prvi bakar Evrope, vinčanski znaci, figurine, slike i izvori.',
    'seo.map.title': 'Karta neolitskih nalazišta Balkana | Vinča',
    'seo.map.desc': 'Interaktivna karta više od 700 neolitskih nalazišta i muzeja Balkana, sa filterima po kulturi, državi, hronologiji i tipu predmeta.',
    'seo.gallery.title': 'Galerija vinčanskih figurina i neolitske plastike | Vinča',
    'seo.gallery.desc': 'Fotografije figurina, žrtvenika, posuda i predmeta sa znacima sa neolitskih nalazišta Balkana, pod slobodnim licencama, sa autorom, muzejom i izvorom.',
    'seo.tables.title': 'Tabele nalazišta po kulturama i državama | Vinča',
    'seo.tables.desc': 'Pregled neolitskih nalazišta Balkana po kulturama i državama: faze, datovanje, koordinate, muzeji i literatura.',
    'seo.statistics.title': 'Statistika neolitskih nalazišta Balkana | Vinča',
    'seo.statistics.desc': 'Grafikoni o nalazištima i predmetima: raspodela po kulturama i državama, hronologija, pokriće slikama i jaz u publikovanju.',
    'seo.methodology.title': 'Metodologija kataloga | Vinča',
    'seo.methodology.desc': 'Kako je katalog sastavljen: izbor kultura, izvori koordinata, datovanje, tipologija predmeta, licence slika i granice podataka.',
    'home.eyebrow': 'Neolit Balkana · karta · katalog · galerija',
    'home.h1': 'Vinča — koreni evropske civilizacije',
    'home.lead': 'Interaktivna karta i katalog neolitske plastike Balkana: figurine, prozopomorfni poklopci, žrtvenici i predmeti sa znacima iz osam kultura, sa slikama pod slobodnim licencama i izvorom uz svaki zapis.',
    'home.cta_map': 'Otvori kartu',
    'home.cta_gallery': 'Pogledaj galeriju',
    'home.caption': 'Antropomorfna figurina sa maskom, vinčanska kultura. Foto: Muzej Vojvodine, CC0.',
    'home.k.sites': 'nalazišta i zbirki',
    'home.k.finds': 'predmeta u katalogu',
    'home.k.images': 'slobodnih slika',
    'home.k.countries': 'država',
    'home.k.cultures': 'kultura',
    'home.what_h': 'Šta je vinčanska kultura?',
    'home.what_p1': 'Vinčanska kultura (oko 5400–4500. p.n.e.) jedna je od najvećih kultura mlađeg kamenog doba u Evropi. Ime je dobila po naselju Belo brdo u Vinči, na Dunavu kod Beograda, koje je Miloje Vasić istraživao od 1908. godine. Prostirala se od Erdelja i Banata do Kosova i severne Makedonije.',
    'home.what_p2': 'Po njoj su poznate figurine sa licem u obliku maske, bogato ukrašena keramika, rana metalurgija bakra na Belovodama i Pločniku i urezani znaci čije se značenje i danas raspravlja.',
    'home.explore_h': 'Šta ovde možete da istražite',
    'home.card.map': 'Svako nalazište je jedan marker: boja nosi kulturu, oblik tip nalazišta, veličina obim zbirke.',
    'home.card.gallery': 'Fotografije predmeta pod slobodnim licencama, sa autorom, muzejom i izvorom.',
    'home.card.tables': 'Pregled po kulturama i državama, sa fazama, koordinatama i literaturom.',
    'home.card.statistics': 'Grafikoni koji prate iste filtere: kulture, države, hronologija i pokriće slikama.',
    'home.card.methodology': 'Kako su birani zapisi, odakle su koordinate i gde su granice podataka.',
    'home.cultures_h': 'Osam kultura, jedna karta',
    'home.cultures_p': 'Vinčanska kultura je jezgro; susedne kulture su tu radi poređenja, jer se ono što je posebno u vinčanskoj plastici vidi tek pored drugih. Izaberite kulturu da je vidite na karti.',
    'home.culture_n': '{n} nalazišta',
    'home.signs_h': 'Vinčanski znaci',
    'home.signs_p': 'Na figurinama, posudama i pločicama urezani su znaci koji se ponavljaju od nalazišta do nalazišta. Da li su pismo, oznake ili verski simboli, nauka još nije rešila.',
    'home.signs_note': 'Prikazani znaci su stilizovani crteži, ne precrtani natpisi.',
    'home.stories_h': 'Gde je Evropa počela',
    'home.stories_p': 'Pre sedam hiljada godina, u Podunavlju i na Balkanu, desilo se mnogo toga što danas smatramo početkom evropske priče. Četiri priče sa karte:',
    'home.s1.k': 'oko 5000. p.n.e. · Belovode i Pločnik',
    'home.s1.h': 'Prvi bakar Evrope',
    'home.s1.p': 'Na Belovodama kod Petrovca na Mlavi pronađena je šljaka od topljenja malahita stara oko 7.000 godina, jedan od najstarijih pouzdano datovanih tragova topljenja bakra na svetu. Na Pločniku kod Prokuplja vinčanski majstori ostavili su bakarno oruđe i komadić kalajne bronze iz oko 4650. p.n.e., više od hiljadu godina pre početka bronzanog doba.',
    'home.s2.k': 'Vinčanski znaci · Tartarija',
    'home.s2.h': 'Znaci koji čekaju čitaoca',
    'home.s2.p': 'Na posudama, figurinama i pločicama ponavljaju se isti urezani znaci; Šan Vin ih je 1981. izdvojio više od dve stotine. Marija Gimbutas u njima je videla „staroevropsko pismo“, Harald Harman „podunavsko pismo“. Većina lingvista je opreznija: nema dugih nizova ni veze sa jezikom, pa govore o sistemu znakova ili protopismu. Spor je otvoren, i baš zato je uzbudljiv.',
    'home.s3.k': '9500–5500. p.n.e. · Đerdap',
    'home.s3.h': 'Lepenski Vir — prvi grad Evrope?',
    'home.s3.p': 'Na obali Dunava, u Đerdapu, lovci i ribari podigli su naselje kuća trapezaste osnove, poređanih u redove i okrenutih ka reci, sa kamenim ognjištima i skulpturama ribolikih lica. Dragoslav Srejović ga je istraživao od 1965, a pred potapanje Đerdapskim jezerom lokalitet je premešten na viši teren. Metropola nije bio, ali je jedno od najstarijih planski građenih naselja Evrope.',
    'home.s4.k': '5400–4500. p.n.e. · Vinča – Belo brdo',
    'home.s4.h': 'Deset metara istorije',
    'home.s4.p': 'Belo brdo u Vinči je humka koju su generacije gradile kuću na kuću skoro hiljadu godina, dok slojevi nisu narasli do desetak metara. Bilo je to jedno od najvećih naselja neolitske Evrope, sa kućama od pletera i lepa, radionicama i hiljadama figurina. Po njemu je cela kultura dobila ime.',
    'home.s_map': 'Na karti',
    'home.s_gallery': 'U galeriji',
    'home.faq_h': 'Pitanja i odgovori',
    'home.faq_p': 'Kratki odgovori na pitanja koja se najčešće postavljaju o Vinči i neolitu Balkana.',
    'home.q1': 'Šta je vinčanska kultura i koliko je stara?',
    'home.a1': 'Vinčanska kultura je neolitska kultura jugoistočne Evrope iz perioda oko 5400–4500. p.n.e., dakle stara oko 7.000 godina. Ime nosi po lokalitetu Belo brdo u Vinči kod Beograda, a obuhvatala je današnju Srbiju, zapadnu Rumuniju (Banat i Erdelj), istočnu Bosnu, Kosovo i severnu Makedoniju.',
    'home.q2': 'Gde se nalazi Vinča?',
    'home.a2': 'Arheološki lokalitet Vinča – Belo brdo nalazi se na desnoj obali Dunava, oko 14 km nizvodno od centra Beograda. Istraživanja je započeo Miloje Vasić 1908. godine, a nalazi se danas čuvaju u Narodnom muzeju Srbije, Muzeju grada Beograda i drugim zbirkama.',
    'home.q3': 'Da li su vinčanski znaci pismo?',
    'home.a3': 'To je otvoreno pitanje. Zagovornici, poput Marije Gimbutas i Haralda Harmana, smatraju da je reč o najstarijem pismu Evrope. Skeptici ukazuju da su znaci uglavnom pojedinačni, bez dugih nizova i bez dokazane veze sa jezikom, pa ih smatraju protopismom ili sistemom simbola. Natpisi nisu dešifrovani.',
    'home.q4': 'Gde je pronađena najstarija metalurgija bakra u Evropi?',
    'home.a4': 'Na nalazištu Belovode kod Petrovca na Mlavi pronađena je šljaka od topljenja bakarne rude iz oko 5000. p.n.e., jedan od najstarijih pouzdano datovanih dokaza o topljenju bakra na svetu. Na Pločniku kod Prokuplja nađeni su bakarno oruđe i jedan od najstarijih poznatih predmeta od kalajne bronze, iz oko 4650. p.n.e.',
    'home.q5': 'Da li je Lepenski Vir prvi grad u Evropi?',
    'home.a5': 'Ne u današnjem smislu reči. Lepenski Vir (oko 9500–5500. p.n.e.) bio je naselje lovaca, ribara i sakupljača sa kućama trapezaste osnove raspoređenim po planu, pa se ubraja u najstarija trajna, planski građena naselja Evrope. Velika naselja nalik gradovima javila su se kasnije, u vinčanskoj kulturi i kulturi Kukuteni–Tripolje.',
    'home.q6': 'Šta predstavljaju vinčanske figurine?',
    'home.a6': 'Pronađene su hiljade glinenih figurina, najčešće ljudskih likova sa licem u obliku maske, a ima i životinjskih. Tumače se kao kultni predmeti, prikazi predaka, amajlije ili igračke; Marija Gimbutas ih je vezivala za kult boginje. Jedinstvenog odgovora nema. Mnoge su pronađene slomljene, što neki istraživači vide kao nameru.',
    'home.q7': 'Šta su pločice iz Tartarije?',
    'home.a7': 'Tri male glinene pločice sa urezanim znacima pronađene su 1961. u Tartariji, u Rumuniji, na nalazištu vinčanske kulture. Znaci liče na vinčanske, a datovanje je sporno: ako su iz vremena oko 5300. p.n.e., kako tvrde neki autori, starije su od najstarijih mesopotamskih zapisa.',
    'home.q8': 'Zašto je vinčanska kultura nestala?',
    'home.a8': 'Oko 4500. p.n.e. vinčanska naselja se napuštaju, a mnoga stradaju u požarima. Uzroci su predmet rasprave: pominju se promene klime, iscrpljivanje zemljišta, društvene promene i dolazak novih zajednica. Verovatno je reč o spoju više činilaca.',
    'home.q9': 'Šta nudi vinca.do.rs?',
    'home.a9': 'Besplatnu interaktivnu kartu sa više od 700 neolitskih nalazišta i muzeja Balkana, katalog predmeta sa slikama pod slobodnim licencama, tabele i statistiku. Uz svaki zapis navedeni su izvor i literatura, a podaci se mogu preuzeti pod licencom CC BY 4.0.',
    'home.faq_src': 'Izvori: Radivojević i sar. 2010 i 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Podaci: CC BY 4.0 · Slike: licenca navedena uz svaku · Podloga karte: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'neolitska nalazišta i plastika Balkana',
    'ds.desc': 'Katalog neolitskih nalazišta Balkana sa antropomorfnom i zoomorfnom plastikom: vinčanska kultura, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni, Karanovo–Gumelnița i Vučedol. Obuhvata {sites} nalazišta i zbirki i {finds} predmeta u katalogu, sa koordinatama, datovanjem, slikama i izvorima.'
  };

  STR.en = {
    site: 'Vinča — roots of European civilization',
    'tab.home': 'Home',
    'theme.light': 'Switch to light theme',
    'theme.dark': 'Switch to dark theme',
    'seo.home.title': 'Vinča — roots of European civilization | Neolithic Balkans map',
    'seo.home.desc': 'Vinča culture, Lepenski Vir and the Neolithic Balkans: a map of 700+ sites, Europe\'s first copper, the Vinča signs, figurines, images and sources.',
    'seo.map.title': 'Map of Neolithic sites in the Balkans | Vinča',
    'seo.map.desc': 'Interactive map of more than 700 Neolithic sites and museums in the Balkans, filterable by culture, country, chronology and object type.',
    'seo.gallery.title': 'Gallery of Vinča figurines and Neolithic art | Vinča',
    'seo.gallery.desc': 'Photographs of figurines, altars, vessels and objects with signs from Neolithic sites in the Balkans, under free licences, with author, museum and source.',
    'seo.tables.title': 'Sites by culture and country | Vinča',
    'seo.tables.desc': 'Neolithic sites of the Balkans by culture and country: phases, dating, coordinates, museums and literature.',
    'seo.statistics.title': 'Statistics of Neolithic sites in the Balkans | Vinča',
    'seo.statistics.desc': 'Charts on sites and objects: distribution by culture and country, chronology, image coverage and the publication gap.',
    'seo.methodology.title': 'Catalogue methodology | Vinča',
    'seo.methodology.desc': 'How the catalogue was built: choice of cultures, coordinate sources, dating, object typology, image licences and the limits of the data.',
    'home.eyebrow': 'Neolithic Balkans · map · catalogue · gallery',
    'home.h1': 'Vinča — roots of European civilization',
    'home.lead': 'An interactive map and catalogue of Neolithic art in the Balkans: figurines, prosopomorphic lids, altars and objects with signs from eight cultures, with freely licensed images and a source for every entry.',
    'home.cta_map': 'Open the map',
    'home.cta_gallery': 'Browse the gallery',
    'home.caption': 'Anthropomorphic figurine with a mask, Vinča culture. Photo: Museum of Vojvodina, CC0.',
    'home.k.sites': 'sites and collections',
    'home.k.finds': 'objects in the catalogue',
    'home.k.images': 'free images',
    'home.k.countries': 'countries',
    'home.k.cultures': 'cultures',
    'home.what_h': 'What is the Vinča culture?',
    'home.what_p1': 'The Vinča culture (c. 5400–4500 BCE) is one of the largest Neolithic cultures of Europe. It is named after the Belo Brdo settlement at Vinča, on the Danube near Belgrade, excavated by Miloje Vasić from 1908. It spread from Transylvania and the Banat to Kosovo and northern North Macedonia.',
    'home.what_p2': 'It is known for figurines with mask-like faces, richly decorated pottery, early copper metallurgy at Belovode and Pločnik, and incised signs whose meaning is still debated.',
    'home.explore_h': 'What you can explore here',
    'home.card.map': 'Each site is one marker: colour shows the culture, shape the site type, size the collection.',
    'home.card.gallery': 'Freely licensed photographs of objects, with author, museum and source.',
    'home.card.tables': 'Sites by culture and country, with phases, coordinates and literature.',
    'home.card.statistics': 'Charts that follow the same filters: cultures, countries, chronology and image coverage.',
    'home.card.methodology': 'How entries were chosen, where the coordinates come from, and where the data ends.',
    'home.cultures_h': 'Eight cultures, one map',
    'home.cultures_p': 'Vinča is the core; neighbouring cultures are here for comparison, because what is distinctive in Vinča art only shows next to others. Pick a culture to see it on the map.',
    'home.culture_n': '{n} sites',
    'home.signs_h': 'Vinča signs',
    'home.signs_p': 'Signs incised on figurines, vessels and tablets recur from site to site. Whether they are writing, marks or religious symbols is still unresolved.',
    'home.signs_note': 'The signs shown are stylised drawings, not traced inscriptions.',
    'home.stories_h': 'Where Europe began',
    'home.stories_p': 'Seven thousand years ago, along the Danube and across the Balkans, much of what we now call the beginning of the European story took place. Four stories from the map:',
    'home.s1.k': 'c. 5000 BCE · Belovode and Pločnik',
    'home.s1.h': 'Europe\'s first copper',
    'home.s1.p': 'At Belovode, near Petrovac na Mlavi, archaeologists found slag from smelting malachite some 7,000 years ago, one of the oldest securely dated traces of copper smelting in the world. At Pločnik, near Prokuplje, Vinča metalworkers left copper tools and a scrap of tin bronze from around 4650 BCE, more than a thousand years before the Bronze Age began.',
    'home.s2.k': 'Vinča signs · Tărtăria',
    'home.s2.h': 'Signs still waiting for a reader',
    'home.s2.p': 'The same incised signs recur on pots, figurines and tablets; in 1981 Shan Winn catalogued more than two hundred of them. Marija Gimbutas saw an “Old European script”, Harald Haarmann a “Danube script”. Most linguists are more cautious: with no long sequences and no link to a language, they speak of a sign system or proto-writing. The debate is open, and that is exactly what makes it exciting.',
    'home.s3.k': '9500–5500 BCE · Iron Gates',
    'home.s3.h': 'Lepenski Vir: Europe\'s first town?',
    'home.s3.p': 'On the Danube, in the Iron Gates gorge, hunters and fishers built a settlement of trapezoidal houses set in rows facing the river, with stone hearths and sculptures of fish-like faces. Dragoslav Srejović excavated it from 1965, and before the reservoir flooded the gorge the site was moved to higher ground. It was no metropolis, but it is one of the oldest planned settlements in Europe.',
    'home.s4.k': '5400–4500 BCE · Vinča – Belo Brdo',
    'home.s4.h': 'Ten metres of history',
    'home.s4.p': 'Belo Brdo at Vinča is a mound that generations built house upon house for almost a thousand years, until the layers stood some ten metres deep. It was one of the largest settlements of Neolithic Europe, with wattle-and-daub houses, workshops and thousands of figurines. The whole culture is named after it.',
    'home.s_map': 'On the map',
    'home.s_gallery': 'In the gallery',
    'home.faq_h': 'Questions and answers',
    'home.faq_p': 'Short answers to the questions most often asked about Vinča and the Neolithic Balkans.',
    'home.q1': 'What is the Vinča culture and how old is it?',
    'home.a1': 'The Vinča culture is a Neolithic culture of southeastern Europe dating to about 5400–4500 BCE, roughly 7,000 years ago. It is named after the Belo Brdo site at Vinča near Belgrade and covered present-day Serbia, western Romania (the Banat and Transylvania), eastern Bosnia, Kosovo and northern North Macedonia.',
    'home.q2': 'Where is Vinča?',
    'home.a2': 'The Vinča – Belo Brdo archaeological site lies on the right bank of the Danube, about 14 km downstream from central Belgrade. Miloje Vasić began excavating it in 1908; the finds are now kept in the National Museum of Serbia, the Belgrade City Museum and other collections.',
    'home.q3': 'Are the Vinča signs a form of writing?',
    'home.a3': 'That is still an open question. Supporters such as Marija Gimbutas and Harald Haarmann regard them as Europe\'s oldest script. Sceptics point out that the signs mostly appear singly, without long sequences or a proven link to a language, and so treat them as proto-writing or a symbol system. The inscriptions have not been deciphered.',
    'home.q4': 'Where was the earliest copper metallurgy in Europe found?',
    'home.a4': 'At Belovode, near Petrovac na Mlavi in Serbia, slag from smelting copper ore dated to about 5000 BCE was found, one of the oldest securely dated pieces of evidence for copper smelting in the world. At Pločnik, near Prokuplje, copper tools and one of the oldest known tin-bronze objects, from about 4650 BCE, were found.',
    'home.q5': 'Was Lepenski Vir the first town in Europe?',
    'home.a5': 'Not in today\'s sense of the word. Lepenski Vir (c. 9500–5500 BCE) was a settlement of hunters, fishers and gatherers with trapezoidal houses laid out to a plan, which places it among the oldest permanent, planned settlements in Europe. Large town-like settlements appeared later, in the Vinča and Cucuteni–Trypillia cultures.',
    'home.q6': 'What do the Vinča figurines represent?',
    'home.a6': 'Thousands of clay figurines have been found, most of them human figures with mask-like faces, along with animals. They are read as cult objects, images of ancestors, amulets or toys; Marija Gimbutas linked them to a goddess cult. There is no single answer. Many were found broken, which some researchers see as deliberate.',
    'home.q7': 'What are the Tărtăria tablets?',
    'home.a7': 'Three small clay tablets with incised signs were found in 1961 at Tărtăria in Romania, at a Vinča-culture site. The signs resemble Vinča signs, and the dating is disputed: if they date to around 5300 BCE, as some authors argue, they are older than the earliest Mesopotamian records.',
    'home.q8': 'Why did the Vinča culture disappear?',
    'home.a8': 'Around 4500 BCE Vinča settlements were abandoned, and many burned down. The causes are debated: climate change, soil exhaustion, social change and the arrival of new communities have all been proposed. A combination of several factors is most likely.',
    'home.q9': 'What does vinca.do.rs offer?',
    'home.a9': 'A free interactive map of more than 700 Neolithic sites and museums of the Balkans, a catalogue of objects with freely licensed images, tables and statistics. Every record lists its source and literature, and the data can be downloaded under a CC BY 4.0 licence.',
    'home.faq_src': 'Sources: Radivojević et al. 2010 and 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Data: CC BY 4.0 · Images: licence given with each · Basemap: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'Neolithic sites and figurative art of the Balkans',
    'ds.desc': 'Catalogue of Neolithic sites of the Balkans with anthropomorphic and zoomorphic figurines: the Vinča culture, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni, Karanovo–Gumelnița and Vučedol. It covers {sites} sites and collections and {finds} catalogued objects, with coordinates, dating, images and sources.'
  };

  STR.de = {
    site: 'Vinča — Wurzeln der europäischen Zivilisation',
    'tab.home': 'Start',
    'theme.light': 'Helles Design einschalten',
    'theme.dark': 'Dunkles Design einschalten',
    'seo.home.title': 'Vinča — Wurzeln der europäischen Zivilisation | Neolithikum-Karte',
    'seo.home.desc': 'Vinča-Kultur, Lepenski Vir und das Neolithikum des Balkans: Karte mit 700+ Fundorten, Europas erstes Kupfer, Vinča-Zeichen, Figurinen, Bilder und Quellen.',
    'seo.map.title': 'Karte neolithischer Fundstellen des Balkans | Vinča',
    'seo.map.desc': 'Interaktive Karte mit über 700 neolithischen Fundstellen und Museen des Balkans, filterbar nach Kultur, Land, Chronologie und Objekttyp.',
    'seo.gallery.title': 'Galerie der Vinča-Figurinen und neolithischen Plastik | Vinča',
    'seo.gallery.desc': 'Fotos von Figurinen, Altären, Gefäßen und Objekten mit Zeichen von neolithischen Fundstellen des Balkans, frei lizenziert, mit Urheber, Museum und Quelle.',
    'seo.tables.title': 'Fundstellen nach Kultur und Land | Vinča',
    'seo.tables.desc': 'Neolithische Fundstellen des Balkans nach Kultur und Land: Phasen, Datierung, Koordinaten, Museen und Literatur.',
    'seo.statistics.title': 'Statistik neolithischer Fundstellen des Balkans | Vinča',
    'seo.statistics.desc': 'Diagramme zu Fundstellen und Objekten: Verteilung nach Kultur und Land, Chronologie, Bildabdeckung und Publikationslücke.',
    'seo.methodology.title': 'Methodik des Katalogs | Vinča',
    'seo.methodology.desc': 'Wie der Katalog entstand: Auswahl der Kulturen, Herkunft der Koordinaten, Datierung, Typologie, Bildlizenzen und Grenzen der Daten.',
    'home.eyebrow': 'Neolithikum des Balkans · Karte · Katalog · Galerie',
    'home.h1': 'Vinča — Wurzeln der europäischen Zivilisation',
    'home.lead': 'Interaktive Karte und Katalog neolithischer Plastik des Balkans: Figurinen, prosopomorphe Deckel, Altäre und Objekte mit Zeichen aus acht Kulturen, mit frei lizenzierten Bildern und einer Quelle zu jedem Eintrag.',
    'home.cta_map': 'Karte öffnen',
    'home.cta_gallery': 'Galerie ansehen',
    'home.caption': 'Anthropomorphe Figurine mit Maske, Vinča-Kultur. Foto: Museum der Vojvodina, CC0.',
    'home.k.sites': 'Fundstellen und Sammlungen',
    'home.k.finds': 'Objekte im Katalog',
    'home.k.images': 'freie Bilder',
    'home.k.countries': 'Länder',
    'home.k.cultures': 'Kulturen',
    'home.what_h': 'Was ist die Vinča-Kultur?',
    'home.what_p1': 'Die Vinča-Kultur (ca. 5400–4500 v. Chr.) ist eine der größten neolithischen Kulturen Europas. Benannt ist sie nach der Siedlung Belo Brdo in Vinča an der Donau bei Belgrad, die Miloje Vasić ab 1908 ausgrub. Sie reichte von Siebenbürgen und dem Banat bis in den Kosovo und den Norden Nordmazedoniens.',
    'home.what_p2': 'Bekannt ist sie für Figurinen mit maskenartigem Gesicht, reich verzierte Keramik, frühe Kupfermetallurgie in Belovode und Pločnik und eingeritzte Zeichen, deren Bedeutung bis heute umstritten ist.',
    'home.explore_h': 'Was Sie hier erkunden können',
    'home.card.map': 'Jede Fundstelle ist ein Marker: Farbe zeigt die Kultur, Form den Typ, Größe den Umfang der Sammlung.',
    'home.card.gallery': 'Frei lizenzierte Objektfotos mit Urheber, Museum und Quelle.',
    'home.card.tables': 'Fundstellen nach Kultur und Land, mit Phasen, Koordinaten und Literatur.',
    'home.card.statistics': 'Diagramme mit denselben Filtern: Kulturen, Länder, Chronologie und Bildabdeckung.',
    'home.card.methodology': 'Wie Einträge gewählt wurden, woher die Koordinaten stammen und wo die Daten enden.',
    'home.cultures_h': 'Acht Kulturen, eine Karte',
    'home.cultures_p': 'Vinča ist der Kern; die Nachbarkulturen dienen dem Vergleich, denn das Besondere der Vinča-Plastik zeigt sich erst neben anderen. Wählen Sie eine Kultur, um sie auf der Karte zu sehen.',
    'home.culture_n': '{n} Fundstellen',
    'home.signs_h': 'Vinča-Zeichen',
    'home.signs_p': 'Auf Figurinen, Gefäßen und Tafeln eingeritzte Zeichen wiederholen sich von Fundstelle zu Fundstelle. Ob Schrift, Marken oder religiöse Symbole, ist ungeklärt.',
    'home.signs_note': 'Die gezeigten Zeichen sind stilisierte Zeichnungen, keine abgepausten Inschriften.',
    'home.stories_h': 'Wo Europa begann',
    'home.stories_p': 'Vor siebentausend Jahren geschah an der Donau und auf dem Balkan vieles, was wir heute als Anfang der europäischen Geschichte sehen. Vier Geschichten von der Karte:',
    'home.s1.k': 'um 5000 v. Chr. · Belovode und Pločnik',
    'home.s1.h': 'Europas erstes Kupfer',
    'home.s1.p': 'In Belovode bei Petrovac na Mlavi fand man rund 7.000 Jahre alte Schlacke vom Verhütten von Malachit, eine der ältesten sicher datierten Spuren der Kupferverhüttung weltweit. In Pločnik bei Prokuplje hinterließen Vinča-Handwerker Kupferwerkzeuge und ein Stück Zinnbronze aus der Zeit um 4650 v. Chr., mehr als tausend Jahre vor Beginn der Bronzezeit.',
    'home.s2.k': 'Vinča-Zeichen · Tărtăria',
    'home.s2.h': 'Zeichen, die auf ihren Leser warten',
    'home.s2.p': 'Auf Gefäßen, Figurinen und Tafeln kehren dieselben eingeritzten Zeichen wieder; Shan Winn hat 1981 mehr als zweihundert davon erfasst. Marija Gimbutas sah darin eine „alteuropäische Schrift“, Harald Haarmann eine „Donauschrift“. Die meisten Sprachwissenschaftler sind vorsichtiger: Ohne lange Zeichenfolgen und ohne Bezug zu einer Sprache sprechen sie von einem Zeichensystem oder einer Protoschrift. Die Frage ist offen, und gerade das macht sie spannend.',
    'home.s3.k': '9500–5500 v. Chr. · Eisernes Tor',
    'home.s3.h': 'Lepenski Vir – Europas erste Stadt?',
    'home.s3.p': 'Am Donauufer im Eisernen Tor errichteten Jäger und Fischer eine Siedlung aus Häusern mit trapezförmigem Grundriss, in Reihen zum Fluss hin ausgerichtet, mit steinernen Feuerstellen und Skulpturen mit fischartigen Gesichtern. Dragoslav Srejović grub sie ab 1965 aus; vor der Flutung durch den Stausee wurde der Fundplatz auf höheres Gelände versetzt. Eine Metropole war sie nicht, aber eine der ältesten planmäßig angelegten Siedlungen Europas.',
    'home.s4.k': '5400–4500 v. Chr. · Vinča – Belo Brdo',
    'home.s4.h': 'Zehn Meter Geschichte',
    'home.s4.p': 'Belo Brdo in Vinča ist ein Siedlungshügel, auf dem Generationen fast tausend Jahre lang Haus auf Haus bauten, bis die Schichten rund zehn Meter mächtig waren. Es war eine der größten Siedlungen im neolithischen Europa, mit Flechtwerkhäusern, Werkstätten und Tausenden von Figurinen. Nach ihm ist die ganze Kultur benannt.',
    'home.s_map': 'Auf der Karte',
    'home.s_gallery': 'In der Galerie',
    'home.faq_h': 'Fragen und Antworten',
    'home.faq_p': 'Kurze Antworten auf die häufigsten Fragen zu Vinča und zum Neolithikum des Balkans.',
    'home.q1': 'Was ist die Vinča-Kultur und wie alt ist sie?',
    'home.a1': 'Die Vinča-Kultur ist eine neolithische Kultur Südosteuropas aus der Zeit um 5400–4500 v. Chr., also rund 7.000 Jahre alt. Benannt ist sie nach dem Fundort Belo Brdo in Vinča bei Belgrad; sie umfasste das heutige Serbien, Westrumänien (Banat und Siebenbürgen), Ostbosnien, den Kosovo und den Norden Nordmazedoniens.',
    'home.q2': 'Wo liegt Vinča?',
    'home.a2': 'Der Fundplatz Vinča – Belo Brdo liegt am rechten Donauufer, etwa 14 km flussabwärts vom Zentrum Belgrads. Miloje Vasić begann 1908 mit den Ausgrabungen; die Funde werden heute im Nationalmuseum Serbiens, im Museum der Stadt Belgrad und in anderen Sammlungen aufbewahrt.',
    'home.q3': 'Sind die Vinča-Zeichen eine Schrift?',
    'home.a3': 'Das ist eine offene Frage. Befürworter wie Marija Gimbutas und Harald Haarmann halten sie für die älteste Schrift Europas. Skeptiker weisen darauf hin, dass die Zeichen meist einzeln auftreten, ohne lange Folgen und ohne nachgewiesenen Bezug zu einer Sprache, und sehen darin eine Protoschrift oder ein Symbolsystem. Entziffert sind die Inschriften nicht.',
    'home.q4': 'Wo wurde die älteste Kupfermetallurgie Europas gefunden?',
    'home.a4': 'In Belovode bei Petrovac na Mlavi in Serbien fand man Schlacke vom Verhütten von Kupfererz aus der Zeit um 5000 v. Chr., einen der ältesten sicher datierten Belege für Kupferverhüttung weltweit. In Pločnik bei Prokuplje kamen Kupferwerkzeuge und einer der ältesten bekannten Gegenstände aus Zinnbronze zutage, um 4650 v. Chr.',
    'home.q5': 'War Lepenski Vir die erste Stadt Europas?',
    'home.a5': 'Nicht im heutigen Sinn. Lepenski Vir (um 9500–5500 v. Chr.) war eine Siedlung von Jägern, Fischern und Sammlern mit planvoll angeordneten Trapezhäusern und zählt damit zu den ältesten dauerhaften, geplanten Siedlungen Europas. Große stadtähnliche Siedlungen entstanden später, in der Vinča-Kultur und in der Cucuteni-Tripolje-Kultur.',
    'home.q6': 'Was stellen die Vinča-Figurinen dar?',
    'home.a6': 'Gefunden wurden Tausende Tonfigurinen, meist menschliche Gestalten mit maskenhaften Gesichtern, dazu Tierfiguren. Gedeutet werden sie als Kultgegenstände, Ahnenbilder, Amulette oder Spielzeug; Marija Gimbutas verband sie mit einem Göttinnenkult. Eine einheitliche Antwort gibt es nicht. Viele wurden zerbrochen gefunden, was manche Forscher für Absicht halten.',
    'home.q7': 'Was sind die Tafeln von Tărtăria?',
    'home.a7': 'Drei kleine Tontafeln mit eingeritzten Zeichen wurden 1961 in Tărtăria in Rumänien gefunden, an einem Fundort der Vinča-Kultur. Die Zeichen ähneln den Vinča-Zeichen, die Datierung ist umstritten: Stammen sie, wie manche Autoren meinen, aus der Zeit um 5300 v. Chr., sind sie älter als die frühesten mesopotamischen Schriftzeugnisse.',
    'home.q8': 'Warum verschwand die Vinča-Kultur?',
    'home.a8': 'Um 4500 v. Chr. wurden die Vinča-Siedlungen verlassen, viele brannten ab. Die Ursachen sind umstritten: Klimawandel, erschöpfte Böden, gesellschaftlicher Wandel und die Ankunft neuer Gemeinschaften werden genannt. Wahrscheinlich wirkten mehrere Faktoren zusammen.',
    'home.q9': 'Was bietet vinca.do.rs?',
    'home.a9': 'Eine kostenlose interaktive Karte mit mehr als 700 neolithischen Fundorten und Museen des Balkans, einen Objektkatalog mit frei lizenzierten Bildern, Tabellen und Statistiken. Zu jedem Eintrag sind Quelle und Literatur angegeben; die Daten stehen unter CC BY 4.0 zum Download bereit.',
    'home.faq_src': 'Quellen: Radivojević u. a. 2010 und 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Daten: CC BY 4.0 · Bilder: Lizenz jeweils angegeben · Karte: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'Neolithische Fundstellen und Plastik des Balkans',
    'ds.desc': 'Katalog neolithischer Fundstellen des Balkans mit anthropomorpher und zoomorpher Plastik: Vinča-Kultur, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni, Karanovo–Gumelnița und Vučedol. Er umfasst {sites} Fundstellen und Sammlungen sowie {finds} katalogisierte Objekte, mit Koordinaten, Datierung, Bildern und Quellen.'
  };

  STR.it = {
    site: 'Vinča — radici della civiltà europea',
    'tab.home': 'Home',
    'theme.light': 'Attiva il tema chiaro',
    'theme.dark': 'Attiva il tema scuro',
    'seo.home.title': 'Vinča — radici della civiltà europea | Mappa del Neolitico balcanico',
    'seo.home.desc': 'Cultura di Vinča, Lepenski Vir e Neolitico dei Balcani: mappa di 700+ siti, il primo rame d’Europa, i segni di Vinča, figurine, immagini e fonti.',
    'seo.map.title': 'Mappa dei siti neolitici dei Balcani | Vinča',
    'seo.map.desc': 'Mappa interattiva di oltre 700 siti neolitici e musei dei Balcani, filtrabile per cultura, paese, cronologia e tipo di oggetto.',
    'seo.gallery.title': 'Galleria di figurine di Vinča e plastica neolitica | Vinča',
    'seo.gallery.desc': 'Fotografie di figurine, altari, vasi e oggetti con segni da siti neolitici dei Balcani, con licenze libere, autore, museo e fonte.',
    'seo.tables.title': 'Siti per cultura e paese | Vinča',
    'seo.tables.desc': 'Siti neolitici dei Balcani per cultura e paese: fasi, datazione, coordinate, musei e bibliografia.',
    'seo.statistics.title': 'Statistiche dei siti neolitici dei Balcani | Vinča',
    'seo.statistics.desc': 'Grafici su siti e oggetti: distribuzione per cultura e paese, cronologia, copertura fotografica e lacune di pubblicazione.',
    'seo.methodology.title': 'Metodologia del catalogo | Vinča',
    'seo.methodology.desc': 'Come è stato costruito il catalogo: scelta delle culture, fonti delle coordinate, datazione, tipologia, licenze delle immagini e limiti dei dati.',
    'home.eyebrow': 'Neolitico dei Balcani · mappa · catalogo · galleria',
    'home.h1': 'Vinča — radici della civiltà europea',
    'home.lead': 'Mappa interattiva e catalogo della plastica neolitica dei Balcani: figurine, coperchi prosopomorfi, altari e oggetti con segni di otto culture, con immagini a licenza libera e una fonte per ogni voce.',
    'home.cta_map': 'Apri la mappa',
    'home.cta_gallery': 'Sfoglia la galleria',
    'home.caption': 'Figurina antropomorfa con maschera, cultura di Vinča. Foto: Museo della Voivodina, CC0.',
    'home.k.sites': 'siti e collezioni',
    'home.k.finds': 'oggetti in catalogo',
    'home.k.images': 'immagini libere',
    'home.k.countries': 'paesi',
    'home.k.cultures': 'culture',
    'home.what_h': 'Che cos’è la cultura di Vinča?',
    'home.what_p1': 'La cultura di Vinča (c. 5400–4500 a.C.) è una delle più grandi culture neolitiche d’Europa. Prende nome dall’insediamento di Belo Brdo a Vinča, sul Danubio presso Belgrado, scavato da Miloje Vasić dal 1908. Si estendeva dalla Transilvania e dal Banato al Kosovo e al nord della Macedonia del Nord.',
    'home.what_p2': 'È nota per le figurine dal volto a maschera, la ceramica riccamente decorata, la prima metallurgia del rame a Belovode e Pločnik e i segni incisi il cui significato è ancora discusso.',
    'home.explore_h': 'Che cosa puoi esplorare qui',
    'home.card.map': 'Ogni sito è un segnaposto: il colore indica la cultura, la forma il tipo, la dimensione la collezione.',
    'home.card.gallery': 'Fotografie di oggetti a licenza libera, con autore, museo e fonte.',
    'home.card.tables': 'Siti per cultura e paese, con fasi, coordinate e bibliografia.',
    'home.card.statistics': 'Grafici con gli stessi filtri: culture, paesi, cronologia e copertura fotografica.',
    'home.card.methodology': 'Come sono state scelte le voci, da dove vengono le coordinate e dove finiscono i dati.',
    'home.cultures_h': 'Otto culture, una mappa',
    'home.cultures_p': 'Vinča è il nucleo; le culture vicine servono al confronto, perché ciò che è peculiare nella plastica di Vinča si vede solo accanto alle altre. Scegli una cultura per vederla sulla mappa.',
    'home.culture_n': '{n} siti',
    'home.signs_h': 'Segni di Vinča',
    'home.signs_p': 'Segni incisi su figurine, vasi e tavolette ricorrono da sito a sito. Se siano scrittura, marchi o simboli religiosi resta irrisolto.',
    'home.signs_note': 'I segni mostrati sono disegni stilizzati, non iscrizioni ricalcate.',
    'home.stories_h': 'Dove è cominciata l’Europa',
    'home.stories_p': 'Settemila anni fa, lungo il Danubio e nei Balcani, accadde molto di ciò che oggi consideriamo l’inizio della storia europea. Quattro storie dalla mappa:',
    'home.s1.k': 'c. 5000 a.C. · Belovode e Pločnik',
    'home.s1.h': 'Il primo rame d’Europa',
    'home.s1.p': 'A Belovode, presso Petrovac na Mlavi, sono state trovate scorie della fusione della malachite risalenti a circa 7.000 anni fa, una delle più antiche tracce datate con sicurezza della fusione del rame al mondo. A Pločnik, vicino a Prokuplje, gli artigiani di Vinča lasciarono attrezzi di rame e un frammento di bronzo allo stagno del 4650 a.C. circa, più di mille anni prima dell’inizio dell’età del bronzo.',
    'home.s2.k': 'Segni di Vinča · Tărtăria',
    'home.s2.h': 'Segni che aspettano un lettore',
    'home.s2.p': 'Su vasi, figurine e tavolette ricorrono gli stessi segni incisi; nel 1981 Shan Winn ne catalogò più di duecento. Marija Gimbutas vi riconobbe una «scrittura antico-europea», Harald Haarmann una «scrittura danubiana». La maggior parte dei linguisti è più prudente: senza sequenze lunghe né legame con una lingua, parla di un sistema di segni o di protoscrittura. La questione è aperta, ed è proprio questo a renderla affascinante.',
    'home.s3.k': '9500–5500 a.C. · Porte di Ferro',
    'home.s3.h': 'Lepenski Vir, la prima città d’Europa?',
    'home.s3.p': 'Sulla riva del Danubio, nella gola delle Porte di Ferro, cacciatori e pescatori costruirono un villaggio di case a pianta trapezoidale, allineate in file e rivolte al fiume, con focolari in pietra e sculture dai volti simili a pesci. Dragoslav Srejović lo scavò dal 1965 e, prima che il lago artificiale sommergesse la gola, il sito fu trasferito più in alto. Non era una metropoli, ma è uno dei più antichi insediamenti pianificati d’Europa.',
    'home.s4.k': '5400–4500 a.C. · Vinča – Belo Brdo',
    'home.s4.h': 'Dieci metri di storia',
    'home.s4.p': 'Belo Brdo a Vinča è un tumulo su cui generazioni costruirono casa sopra casa per quasi mille anni, finché gli strati raggiunsero una decina di metri. Fu uno dei maggiori insediamenti dell’Europa neolitica, con case di graticcio e argilla, laboratori e migliaia di figurine. Da qui prende nome l’intera cultura.',
    'home.s_map': 'Sulla mappa',
    'home.s_gallery': 'Nella galleria',
    'home.faq_h': 'Domande e risposte',
    'home.faq_p': 'Risposte brevi alle domande più frequenti su Vinča e sul Neolitico dei Balcani.',
    'home.q1': 'Che cos’è la cultura di Vinča e quanto è antica?',
    'home.a1': 'La cultura di Vinča è una cultura neolitica dell’Europa sud-orientale datata a circa 5400–4500 a.C., cioè a circa 7.000 anni fa. Prende nome dal sito di Belo Brdo a Vinča, presso Belgrado, e comprendeva l’attuale Serbia, la Romania occidentale (Banato e Transilvania), la Bosnia orientale, il Kosovo e il nord della Macedonia del Nord.',
    'home.q2': 'Dove si trova Vinča?',
    'home.a2': 'Il sito archeologico di Vinča – Belo Brdo si trova sulla riva destra del Danubio, circa 14 km a valle del centro di Belgrado. Gli scavi furono avviati da Miloje Vasić nel 1908; i reperti sono oggi conservati nel Museo nazionale di Serbia, nel Museo della città di Belgrado e in altre collezioni.',
    'home.q3': 'I segni di Vinča sono una scrittura?',
    'home.a3': 'È una questione aperta. I sostenitori, come Marija Gimbutas e Harald Haarmann, li considerano la più antica scrittura d’Europa. Gli scettici osservano che i segni compaiono per lo più isolati, senza lunghe sequenze né un legame dimostrato con una lingua, e li ritengono una protoscrittura o un sistema di simboli. Le iscrizioni non sono state decifrate.',
    'home.q4': 'Dove è stata trovata la più antica metallurgia del rame in Europa?',
    'home.a4': 'A Belovode, presso Petrovac na Mlavi in Serbia, sono state trovate scorie della fusione di minerale di rame del 5000 a.C. circa, una delle più antiche prove datate con sicurezza della fusione del rame al mondo. A Pločnik, vicino a Prokuplje, sono emersi attrezzi di rame e uno dei più antichi oggetti noti in bronzo allo stagno, del 4650 a.C. circa.',
    'home.q5': 'Lepenski Vir è stata la prima città d’Europa?',
    'home.a5': 'Non nel senso odierno della parola. Lepenski Vir (c. 9500–5500 a.C.) era un insediamento di cacciatori, pescatori e raccoglitori con case trapezoidali disposte secondo un piano, e rientra quindi tra i più antichi insediamenti stabili e pianificati d’Europa. I grandi insediamenti simili a città comparvero più tardi, nella cultura di Vinča e in quella di Cucuteni-Trypillia.',
    'home.q6': 'Che cosa rappresentano le figurine di Vinča?',
    'home.a6': 'Sono state trovate migliaia di figurine d’argilla, per lo più figure umane dal volto a maschera, oltre a figure animali. Vengono interpretate come oggetti di culto, immagini di antenati, amuleti o giocattoli; Marija Gimbutas le collegava al culto di una dea. Una risposta unica non c’è. Molte sono state trovate rotte, il che per alcuni studiosi è intenzionale.',
    'home.q7': 'Che cosa sono le tavolette di Tărtăria?',
    'home.a7': 'Tre piccole tavolette d’argilla con segni incisi furono trovate nel 1961 a Tărtăria, in Romania, in un sito della cultura di Vinča. I segni somigliano a quelli di Vinča e la datazione è controversa: se risalgono al 5300 a.C. circa, come sostengono alcuni autori, sono più antiche delle prime registrazioni mesopotamiche.',
    'home.q8': 'Perché la cultura di Vinča scomparve?',
    'home.a8': 'Intorno al 4500 a.C. gli insediamenti di Vinča furono abbandonati e molti andarono distrutti da incendi. Le cause sono discusse: si citano cambiamenti climatici, impoverimento dei suoli, trasformazioni sociali e l’arrivo di nuove comunità. Probabilmente si trattò di una combinazione di fattori.',
    'home.q9': 'Che cosa offre vinca.do.rs?',
    'home.a9': 'Una mappa interattiva gratuita con oltre 700 siti neolitici e musei dei Balcani, un catalogo di oggetti con immagini a licenza libera, tabelle e statistiche. Ogni scheda indica fonte e bibliografia, e i dati si possono scaricare con licenza CC BY 4.0.',
    'home.faq_src': 'Fonti: Radivojević et al. 2010 e 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Dati: CC BY 4.0 · Immagini: licenza indicata per ciascuna · Mappa: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'Siti neolitici e plastica figurativa dei Balcani',
    'ds.desc': 'Catalogo dei siti neolitici dei Balcani con plastica antropomorfa e zoomorfa: cultura di Vinča, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni, Karanovo–Gumelnița e Vučedol. Comprende {sites} siti e collezioni e {finds} oggetti catalogati, con coordinate, datazioni, immagini e fonti.'
  };

  STR.fr = {
    site: 'Vinča — racines de la civilisation européenne',
    'tab.home': 'Accueil',
    'theme.light': 'Passer au thème clair',
    'theme.dark': 'Passer au thème sombre',
    'seo.home.title': 'Vinča — racines de la civilisation européenne | Carte du Néolithique',
    'seo.home.desc': 'Culture de Vinča, Lepenski Vir et Néolithique des Balkans : carte de 700+ sites, premier cuivre d’Europe, signes de Vinča, figurines, images et sources.',
    'seo.map.title': 'Carte des sites néolithiques des Balkans | Vinča',
    'seo.map.desc': 'Carte interactive de plus de 700 sites néolithiques et musées des Balkans, filtrable par culture, pays, chronologie et type d’objet.',
    'seo.gallery.title': 'Galerie des figurines de Vinča et de l’art néolithique | Vinča',
    'seo.gallery.desc': 'Photographies de figurines, autels, vases et objets à signes de sites néolithiques des Balkans, sous licences libres, avec auteur, musée et source.',
    'seo.tables.title': 'Sites par culture et par pays | Vinča',
    'seo.tables.desc': 'Sites néolithiques des Balkans par culture et par pays : phases, datation, coordonnées, musées et bibliographie.',
    'seo.statistics.title': 'Statistiques des sites néolithiques des Balkans | Vinča',
    'seo.statistics.desc': 'Graphiques sur les sites et les objets : répartition par culture et pays, chronologie, couverture photographique et déficit de publication.',
    'seo.methodology.title': 'Méthodologie du catalogue | Vinča',
    'seo.methodology.desc': 'Comment le catalogue a été construit : choix des cultures, sources des coordonnées, datation, typologie, licences des images et limites des données.',
    'home.eyebrow': 'Néolithique des Balkans · carte · catalogue · galerie',
    'home.h1': 'Vinča — racines de la civilisation européenne',
    'home.lead': 'Carte interactive et catalogue de la plastique néolithique des Balkans : figurines, couvercles prosopomorphes, autels et objets à signes de huit cultures, avec des images sous licence libre et une source pour chaque notice.',
    'home.cta_map': 'Ouvrir la carte',
    'home.cta_gallery': 'Voir la galerie',
    'home.caption': 'Figurine anthropomorphe à masque, culture de Vinča. Photo : Musée de Voïvodine, CC0.',
    'home.k.sites': 'sites et collections',
    'home.k.finds': 'objets au catalogue',
    'home.k.images': 'images libres',
    'home.k.countries': 'pays',
    'home.k.cultures': 'cultures',
    'home.what_h': 'Qu’est-ce que la culture de Vinča ?',
    'home.what_p1': 'La culture de Vinča (v. 5400–4500 av. J.-C.) est l’une des plus grandes cultures néolithiques d’Europe. Elle tient son nom de l’habitat de Belo Brdo à Vinča, sur le Danube près de Belgrade, fouillé par Miloje Vasić à partir de 1908. Elle s’étendait de la Transylvanie et du Banat jusqu’au Kosovo et au nord de la Macédoine du Nord.',
    'home.what_p2': 'On la connaît pour ses figurines au visage en masque, sa céramique richement décorée, une métallurgie précoce du cuivre à Belovode et Pločnik et des signes incisés dont le sens reste débattu.',
    'home.explore_h': 'Ce que vous pouvez explorer ici',
    'home.card.map': 'Chaque site est un marqueur : la couleur indique la culture, la forme le type, la taille la collection.',
    'home.card.gallery': 'Photographies d’objets sous licence libre, avec auteur, musée et source.',
    'home.card.tables': 'Sites par culture et par pays, avec phases, coordonnées et bibliographie.',
    'home.card.statistics': 'Graphiques suivant les mêmes filtres : cultures, pays, chronologie et couverture photo.',
    'home.card.methodology': 'Comment les notices ont été choisies, d’où viennent les coordonnées et où s’arrêtent les données.',
    'home.cultures_h': 'Huit cultures, une carte',
    'home.cultures_p': 'Vinča est le cœur ; les cultures voisines servent à la comparaison, car la singularité de la plastique de Vinča n’apparaît qu’à côté des autres. Choisissez une culture pour la voir sur la carte.',
    'home.culture_n': '{n} sites',
    'home.signs_h': 'Signes de Vinča',
    'home.signs_p': 'Des signes incisés sur des figurines, des vases et des tablettes reviennent d’un site à l’autre. Écriture, marques ou symboles religieux : la question reste ouverte.',
    'home.signs_note': 'Les signes présentés sont des dessins stylisés, non des relevés d’inscriptions.',
    'home.stories_h': 'Là où l’Europe a commencé',
    'home.stories_p': 'Il y a sept mille ans, le long du Danube et dans les Balkans, s’est joué une bonne part de ce que nous appelons aujourd’hui le début de l’histoire européenne. Quatre récits tirés de la carte :',
    'home.s1.k': 'v. 5000 av. J.-C. · Belovode et Pločnik',
    'home.s1.h': 'Le premier cuivre d’Europe',
    'home.s1.p': 'À Belovode, près de Petrovac na Mlavi, on a trouvé des scories de fonte de malachite vieilles d’environ 7 000 ans, l’une des plus anciennes traces de fonte du cuivre datées avec certitude au monde. À Pločnik, près de Prokuplje, les artisans de Vinča ont laissé des outils en cuivre et un fragment de bronze à l’étain daté vers 4650 av. J.-C., plus de mille ans avant le début de l’âge du bronze.',
    'home.s2.k': 'Signes de Vinča · Tărtăria',
    'home.s2.h': 'Des signes qui attendent leur lecteur',
    'home.s2.p': 'Les mêmes signes incisés reviennent sur les vases, les figurines et les tablettes ; en 1981, Shan Winn en a recensé plus de deux cents. Marija Gimbutas y voyait une « écriture de la Vieille Europe », Harald Haarmann une « écriture danubienne ». La plupart des linguistes sont plus prudents : faute de longues séquences et de lien avec une langue, ils parlent d’un système de signes ou de proto-écriture. Le débat reste ouvert, et c’est bien ce qui le rend passionnant.',
    'home.s3.k': '9500–5500 av. J.-C. · Portes de Fer',
    'home.s3.h': 'Lepenski Vir, première ville d’Europe ?',
    'home.s3.p': 'Sur la rive du Danube, dans les gorges des Portes de Fer, des chasseurs et des pêcheurs ont bâti un village de maisons à plan trapézoïdal, alignées en rangées face au fleuve, avec des foyers de pierre et des sculptures aux visages de poisson. Dragoslav Srejović l’a fouillé à partir de 1965 et, avant la mise en eau du barrage, le site a été déplacé plus haut. Ce n’était pas une métropole, mais c’est l’un des plus anciens habitats planifiés d’Europe.',
    'home.s4.k': '5400–4500 av. J.-C. · Vinča – Belo Brdo',
    'home.s4.h': 'Dix mètres d’histoire',
    'home.s4.p': 'Belo Brdo, à Vinča, est un tell que des générations ont élevé maison sur maison pendant près de mille ans, jusqu’à ce que les couches atteignent une dizaine de mètres. Ce fut l’un des plus grands habitats de l’Europe néolithique, avec des maisons en clayonnage et torchis, des ateliers et des milliers de figurines. C’est de lui que toute la culture tire son nom.',
    'home.s_map': 'Sur la carte',
    'home.s_gallery': 'Dans la galerie',
    'home.faq_h': 'Questions et réponses',
    'home.faq_p': 'Des réponses courtes aux questions les plus fréquentes sur Vinča et le Néolithique des Balkans.',
    'home.q1': 'Qu’est-ce que la culture de Vinča et de quand date-t-elle ?',
    'home.a1': 'La culture de Vinča est une culture néolithique d’Europe du Sud-Est datée d’environ 5400–4500 av. J.-C., soit il y a quelque 7 000 ans. Elle tient son nom du site de Belo Brdo à Vinča, près de Belgrade, et couvrait l’actuelle Serbie, l’ouest de la Roumanie (Banat et Transylvanie), l’est de la Bosnie, le Kosovo et le nord de la Macédoine du Nord.',
    'home.q2': 'Où se trouve Vinča ?',
    'home.a2': 'Le site archéologique de Vinča – Belo Brdo se trouve sur la rive droite du Danube, à environ 14 km en aval du centre de Belgrade. Miloje Vasić y a commencé les fouilles en 1908 ; les objets sont aujourd’hui conservés au Musée national de Serbie, au Musée de la ville de Belgrade et dans d’autres collections.',
    'home.q3': 'Les signes de Vinča sont-ils une écriture ?',
    'home.a3': 'La question reste ouverte. Ses partisans, comme Marija Gimbutas et Harald Haarmann, y voient la plus ancienne écriture d’Europe. Les sceptiques relèvent que les signes apparaissent le plus souvent isolés, sans longues séquences ni lien démontré avec une langue, et les considèrent comme une proto-écriture ou un système de symboles. Les inscriptions n’ont pas été déchiffrées.',
    'home.q4': 'Où a-t-on trouvé la plus ancienne métallurgie du cuivre en Europe ?',
    'home.a4': 'À Belovode, près de Petrovac na Mlavi en Serbie, on a découvert des scories de fonte de minerai de cuivre datées vers 5000 av. J.-C., l’une des plus anciennes preuves datées avec certitude de la fonte du cuivre au monde. À Pločnik, près de Prokuplje, ont été trouvés des outils en cuivre et l’un des plus anciens objets connus en bronze à l’étain, vers 4650 av. J.-C.',
    'home.q5': 'Lepenski Vir fut-elle la première ville d’Europe ?',
    'home.a5': 'Pas au sens actuel du mot. Lepenski Vir (v. 9500–5500 av. J.-C.) était un habitat de chasseurs, de pêcheurs et de cueilleurs aux maisons trapézoïdales disposées selon un plan, ce qui le place parmi les plus anciens habitats permanents et planifiés d’Europe. Les grands habitats de type urbain sont apparus plus tard, dans les cultures de Vinča et de Cucuteni-Trypillia.',
    'home.q6': 'Que représentent les figurines de Vinča ?',
    'home.a6': 'On a trouvé des milliers de figurines en argile, surtout des figures humaines au visage en forme de masque, ainsi que des animaux. On y voit des objets de culte, des images d’ancêtres, des amulettes ou des jouets ; Marija Gimbutas les rattachait au culte d’une déesse. Il n’y a pas de réponse unique. Beaucoup ont été retrouvées brisées, ce que certains chercheurs jugent intentionnel.',
    'home.q7': 'Que sont les tablettes de Tărtăria ?',
    'home.a7': 'Trois petites tablettes d’argile portant des signes incisés ont été découvertes en 1961 à Tărtăria, en Roumanie, sur un site de la culture de Vinča. Les signes ressemblent à ceux de Vinča et la datation est discutée : si elles remontent à environ 5300 av. J.-C., comme le soutiennent certains auteurs, elles sont plus anciennes que les premiers écrits mésopotamiens.',
    'home.q8': 'Pourquoi la culture de Vinča a-t-elle disparu ?',
    'home.a8': 'Vers 4500 av. J.-C., les villages de Vinča sont abandonnés et beaucoup sont détruits par le feu. Les causes sont débattues : changement climatique, épuisement des sols, transformations sociales et arrivée de nouvelles communautés. Une combinaison de plusieurs facteurs est la plus probable.',
    'home.q9': 'Que propose vinca.do.rs ?',
    'home.a9': 'Une carte interactive gratuite de plus de 700 sites néolithiques et musées des Balkans, un catalogue d’objets avec des images sous licence libre, des tableaux et des statistiques. Chaque fiche indique sa source et sa bibliographie, et les données sont téléchargeables sous licence CC BY 4.0.',
    'home.faq_src': 'Sources : Radivojević et al. 2010 et 2013 ; Winn 1981 ; Gimbutas 1991 ; Srejović 1969 ; Haarmann 1996.',
    'home.foot': 'Données : CC BY 4.0 · Images : licence indiquée pour chacune · Fond de carte : OpenFreeMap, © OpenStreetMap',
    'ds.title': 'Sites néolithiques et plastique figurative des Balkans',
    'ds.desc': 'Catalogue des sites néolithiques des Balkans livrant une plastique anthropomorphe et zoomorphe : culture de Vinča, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni, Karanovo–Gumelnița et Vučedol. Il recense {sites} sites et collections et {finds} objets catalogués, avec coordonnées, datations, images et sources.'
  };

  STR.ro = {
    site: 'Vinča — rădăcinile civilizației europene',
    'tab.home': 'Acasă',
    'theme.light': 'Comută la tema luminoasă',
    'theme.dark': 'Comută la tema întunecată',
    'seo.home.title': 'Vinča — rădăcinile civilizației europene | Harta Balcanilor neolitici',
    'seo.home.desc': 'Cultura Vinča, Lepenski Vir și neoliticul Balcanilor: hartă cu peste 700 de situri, primul cupru al Europei, semnele Vinča, figurine, imagini și surse.',
    'seo.map.title': 'Harta siturilor neolitice din Balcani | Vinča',
    'seo.map.desc': 'Hartă interactivă cu peste 700 de situri neolitice și muzee din Balcani, cu filtre după cultură, țară, cronologie și tipul obiectului.',
    'seo.gallery.title': 'Galerie de figurine Vinča și artă neolitică | Vinča',
    'seo.gallery.desc': 'Fotografii de figurine, altare, vase și obiecte cu semne din situri neolitice din Balcani, sub licențe libere, cu autor, muzeu și sursă.',
    'seo.tables.title': 'Situri după cultură și țară | Vinča',
    'seo.tables.desc': 'Siturile neolitice din Balcani după cultură și țară: faze, datare, coordonate, muzee și bibliografie.',
    'seo.statistics.title': 'Statistici ale siturilor neolitice din Balcani | Vinča',
    'seo.statistics.desc': 'Grafice despre situri și obiecte: distribuția pe culturi și țări, cronologie, acoperirea cu imagini și decalajul de publicare.',
    'seo.methodology.title': 'Metodologia catalogului | Vinča',
    'seo.methodology.desc': 'Cum a fost construit catalogul: alegerea culturilor, sursele coordonatelor, datarea, tipologia obiectelor, licențele imaginilor și limitele datelor.',
    'home.eyebrow': 'Balcanii neolitici · hartă · catalog · galerie',
    'home.h1': 'Vinča — rădăcinile civilizației europene',
    'home.lead': 'O hartă interactivă și un catalog al artei neolitice din Balcani: figurine, capace prosopomorfe, altare și obiecte cu semne din opt culturi, cu imagini sub licență liberă și o sursă pentru fiecare intrare.',
    'home.cta_map': 'Deschide harta',
    'home.cta_gallery': 'Răsfoiește galeria',
    'home.caption': 'Figurină antropomorfă cu mască, cultura Vinča. Foto: Muzeul Voivodinei, CC0.',
    'home.k.sites': 'situri și colecții',
    'home.k.finds': 'obiecte în catalog',
    'home.k.images': 'imagini libere',
    'home.k.countries': 'țări',
    'home.k.cultures': 'culturi',
    'home.what_h': 'Ce este cultura Vinča?',
    'home.what_p1': 'Cultura Vinča (cca 5400–4500 î.Hr.) este una dintre cele mai mari culturi neolitice ale Europei. Își trage numele de la așezarea Belo Brdo de la Vinča, pe Dunăre, lângă Belgrad, săpată de Miloje Vasić începând din 1908. S-a întins din Transilvania și Banat până în Kosovo și nordul Macedoniei de Nord.',
    'home.what_p2': 'Este cunoscută pentru figurinele cu chipuri ca niște măști, ceramica bogat decorată, metalurgia timpurie a cuprului de la Belovode și Pločnik și semnele incizate al căror sens este încă dezbătut.',
    'home.explore_h': 'Ce puteți explora aici',
    'home.card.map': 'Fiecare sit este un marcaj: culoarea arată cultura, forma tipul sitului, mărimea colecția.',
    'home.card.gallery': 'Fotografii ale obiectelor sub licență liberă, cu autor, muzeu și sursă.',
    'home.card.tables': 'Situri după cultură și țară, cu faze, coordonate și bibliografie.',
    'home.card.statistics': 'Grafice care urmează aceleași filtre: culturi, țări, cronologie și acoperire cu imagini.',
    'home.card.methodology': 'Cum au fost alese intrările, de unde provin coordonatele și unde se termină datele.',
    'home.cultures_h': 'Opt culturi, o singură hartă',
    'home.cultures_p': 'Vinča este nucleul; culturile vecine sunt aici pentru comparație, pentru că ceea ce este distinctiv în arta Vinča se vede doar alături de altele. Alegeți o cultură pentru a o vedea pe hartă.',
    'home.culture_n': '{n} situri',
    'home.signs_h': 'Semnele Vinča',
    'home.signs_p': 'Semnele incizate pe figurine, vase și tăblițe se repetă de la un sit la altul. Dacă sunt scriere, mărci sau simboluri religioase rămâne încă o întrebare nerezolvată.',
    'home.signs_note': 'Semnele prezentate sunt desene stilizate, nu inscripții copiate.',
    'home.stories_h': 'Unde a început Europa',
    'home.stories_p': 'Acum șapte mii de ani, de-a lungul Dunării și în tot cuprinsul Balcanilor, s-a petrecut o mare parte din ceea ce numim astăzi începutul poveștii europene. Patru povești de pe hartă:',
    'home.s1.k': 'cca 5000 î.Hr. · Belovode și Pločnik',
    'home.s1.h': 'Primul cupru al Europei',
    'home.s1.p': 'La Belovode, lângă Petrovac na Mlavi, arheologii au găsit zgură rezultată din topirea malahitului acum circa 7.000 de ani, una dintre cele mai vechi urme datate sigur ale topirii cuprului din lume. La Pločnik, lângă Prokuplje, metalurgii culturii Vinča au lăsat unelte de cupru și un fragment de bronz cu staniu din jurul anului 4650 î.Hr., cu peste o mie de ani înainte de începutul epocii bronzului.',
    'home.s2.k': 'Semnele Vinča · Tărtăria',
    'home.s2.h': 'Semne care încă își așteaptă cititorul',
    'home.s2.p': 'Aceleași semne incizate se repetă pe vase, figurine și tăblițe; în 1981 Shan Winn a catalogat peste două sute dintre ele. Marija Gimbutas a văzut în ele o „scriere a Vechii Europe”, Harald Haarmann o „scriere dunăreană”. Majoritatea lingviștilor sunt mai prudenți: în lipsa secvențelor lungi și a unei legături cu o limbă, ei vorbesc despre un sistem de semne sau despre proto-scriere. Dezbaterea rămâne deschisă, și tocmai asta o face pasionantă.',
    'home.s3.k': '9500–5500 î.Hr. · Porțile de Fier',
    'home.s3.h': 'Lepenski Vir: primul oraș al Europei?',
    'home.s3.p': 'Pe Dunăre, în defileul Porților de Fier, vânători și pescari au construit o așezare de case trapezoidale dispuse în rânduri, cu fața spre râu, cu vetre de piatră și sculpturi cu chipuri ca de pește. Dragoslav Srejović a săpat-o începând din 1965, iar înainte ca lacul de acumulare să inunde defileul, situl a fost mutat mai sus. Nu a fost o metropolă, dar este una dintre cele mai vechi așezări planificate din Europa.',
    'home.s4.k': '5400–4500 î.Hr. · Vinča – Belo Brdo',
    'home.s4.h': 'Zece metri de istorie',
    'home.s4.p': 'Belo Brdo de la Vinča este o movilă pe care generații întregi au clădit casă peste casă vreme de aproape o mie de ani, până când straturile au ajuns la o grosime de circa zece metri. A fost una dintre cele mai mari așezări ale Europei neolitice, cu case din nuiele lipite cu lut, ateliere și mii de figurine. Întreaga cultură îi poartă numele.',
    'home.s_map': 'Pe hartă',
    'home.s_gallery': 'În galerie',
    'home.faq_h': 'Întrebări și răspunsuri',
    'home.faq_p': 'Răspunsuri scurte la întrebările puse cel mai des despre Vinča și neoliticul Balcanilor.',
    'home.q1': 'Ce este cultura Vinča și cât de veche este?',
    'home.a1': 'Cultura Vinča este o cultură neolitică din sud-estul Europei, datată în jurul anilor 5400–4500 î.Hr., adică acum aproximativ 7.000 de ani. Își trage numele de la situl Belo Brdo de la Vinča, lângă Belgrad, și a acoperit teritoriul actual al Serbiei, vestul României (Banatul și Transilvania), estul Bosniei, Kosovo și nordul Macedoniei de Nord.',
    'home.q2': 'Unde se află Vinča?',
    'home.a2': 'Situl arheologic Vinča – Belo Brdo se află pe malul drept al Dunării, la aproximativ 14 km în aval de centrul Belgradului. Miloje Vasić a început săpăturile aici în 1908; descoperirile sunt păstrate astăzi la Muzeul Național al Serbiei, la Muzeul Orașului Belgrad și în alte colecții.',
    'home.q3': 'Sunt semnele Vinča o formă de scriere?',
    'home.a3': 'Aceasta este încă o întrebare deschisă. Susținători precum Marija Gimbutas și Harald Haarmann le consideră cea mai veche scriere a Europei. Scepticii arată că semnele apar mai ales izolat, fără secvențe lungi și fără o legătură dovedită cu o limbă, și de aceea le tratează ca proto-scriere sau sistem de simboluri. Inscripțiile nu au fost descifrate.',
    'home.q4': 'Unde a fost descoperită cea mai timpurie metalurgie a cuprului din Europa?',
    'home.a4': 'La Belovode, lângă Petrovac na Mlavi, în Serbia, a fost găsită zgură rezultată din topirea minereului de cupru, datată în jurul anului 5000 î.Hr., una dintre cele mai vechi dovezi datate sigur ale topirii cuprului din lume. La Pločnik, lângă Prokuplje, au fost găsite unelte de cupru și unul dintre cele mai vechi obiecte cunoscute din bronz cu staniu, din jurul anului 4650 î.Hr.',
    'home.q5': 'A fost Lepenski Vir primul oraș din Europa?',
    'home.a5': 'Nu în sensul de azi al cuvântului. Lepenski Vir (cca 9500–5500 î.Hr.) a fost o așezare de vânători, pescari și culegători, cu case trapezoidale dispuse după un plan, ceea ce o plasează printre cele mai vechi așezări permanente și planificate din Europa. Așezările mari, de tip urban, au apărut mai târziu, în culturile Vinča și Cucuteni–Tripolie.',
    'home.q6': 'Ce reprezintă figurinele Vinča?',
    'home.a6': 'Au fost găsite mii de figurine din lut, cele mai multe reprezentând figuri umane cu chipuri ca niște măști, alături de animale. Ele sunt interpretate ca obiecte de cult, imagini ale strămoșilor, amulete sau jucării; Marija Gimbutas le-a legat de un cult al zeiței. Nu există un răspuns unic. Multe au fost găsite sparte, lucru pe care unii cercetători îl consideră intenționat.',
    'home.q7': 'Ce sunt tăblițele de la Tărtăria?',
    'home.a7': 'Trei tăblițe mici de lut cu semne incizate au fost găsite în 1961 la Tărtăria, în România, într-un sit al culturii Vinča. Semnele seamănă cu semnele Vinča, iar datarea este disputată: dacă datează din jurul anului 5300 î.Hr., cum susțin unii autori, sunt mai vechi decât cele mai timpurii înscrisuri mesopotamiene.',
    'home.q8': 'De ce a dispărut cultura Vinča?',
    'home.a8': 'În jurul anului 4500 î.Hr., așezările Vinča au fost abandonate, iar multe au ars. Cauzele sunt dezbătute: au fost propuse schimbările climatice, epuizarea solului, schimbările sociale și sosirea unor noi comunități. Cel mai probabil a fost vorba de o combinație de mai mulți factori.',
    'home.q9': 'Ce oferă vinca.do.rs?',
    'home.a9': 'O hartă interactivă gratuită cu peste 700 de situri neolitice și muzee din Balcani, un catalog de obiecte cu imagini sub licență liberă, tabele și statistici. Fiecare înregistrare își indică sursa și bibliografia, iar datele pot fi descărcate sub licența CC BY 4.0.',
    'home.faq_src': 'Surse: Radivojević et al. 2010 și 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Date: CC BY 4.0 · Imagini: licența este indicată la fiecare · Hartă de bază: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'Situri neolitice și plastica Balcanilor',
    'ds.desc': 'Catalog al siturilor neolitice din Balcani cu plastică antropomorfă și zoomorfă: cultura Vinča, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni, Karanovo–Gumelnița și Vučedol. Cuprinde {sites} situri și colecții și {finds} obiecte catalogate, cu coordonate, datări, imagini și surse.'
  };

  STR.bg = {
    site: 'Винча — корените на европейската цивилизация',
    'tab.home': 'Начало',
    'theme.light': 'Включи светлата тема',
    'theme.dark': 'Включи тъмната тема',
    'seo.home.title': 'Винча — корените на европейската цивилизация | Карта на неолита на Балканите',
    'seo.home.desc': 'Култура Винча, Лепенски вир и неолитът на Балканите: карта на над 700 обекта, първата мед в Европа, винчанските знаци, фигурки, изображения и източници.',
    'seo.map.title': 'Карта на неолитните обекти на Балканите | Винча',
    'seo.map.desc': 'Интерактивна карта на над 700 неолитни обекта и музея на Балканите с филтри по култура, държава, хронология и тип предмет.',
    'seo.gallery.title': 'Галерия на винчанските фигурки и неолитното изкуство | Винча',
    'seo.gallery.desc': 'Фотографии на фигурки, жертвеници, съдове и предмети със знаци от неолитни обекти на Балканите, под свободни лицензи, с автор, музей и източник.',
    'seo.tables.title': 'Обекти по култура и държава | Винча',
    'seo.tables.desc': 'Неолитните обекти на Балканите по култура и държава: фази, датировка, координати, музеи и литература.',
    'seo.statistics.title': 'Статистика на неолитните обекти на Балканите | Винча',
    'seo.statistics.desc': 'Графики за обектите и предметите: разпределение по култура и държава, хронология, покритие с изображения и разликата в публикуваността.',
    'seo.methodology.title': 'Методология на каталога | Винча',
    'seo.methodology.desc': 'Как е съставен каталогът: избор на култури, източници на координатите, датировка, типология на предметите, лицензи на изображенията и граници на данните.',
    'home.eyebrow': 'Неолитът на Балканите · карта · каталог · галерия',
    'home.h1': 'Винча — корените на европейската цивилизация',
    'home.lead': 'Интерактивна карта и каталог на неолитното изкуство на Балканите: фигурки, просопоморфни капаци, жертвеници и предмети със знаци от осем култури, с изображения под свободни лицензи и източник за всеки запис.',
    'home.cta_map': 'Отвори картата',
    'home.cta_gallery': 'Разгледай галерията',
    'home.caption': 'Антропоморфна фигурка с маска, култура Винча. Снимка: Музей на Войводина, CC0.',
    'home.k.sites': 'обекта и колекции',
    'home.k.finds': 'предмета в каталога',
    'home.k.images': 'свободни изображения',
    'home.k.countries': 'държави',
    'home.k.cultures': 'култури',
    'home.what_h': 'Какво е културата Винча?',
    'home.what_p1': 'Културата Винча (ок. 5400–4500 г. пр.Хр.) е една от най-големите неолитни култури в Европа. Наречена е на селището Бело бърдо във Винча, на Дунав край Белград, което Милое Васич проучва от 1908 г. Тя се простира от Трансилвания и Банат до Косово и северната част на Северна Македония.',
    'home.what_p2': 'Известна е с фигурките с маскообразни лица, богато украсената керамика, ранната медна металургия в Беловоде и Плочник и врязаните знаци, чието значение все още се обсъжда.',
    'home.explore_h': 'Какво можете да разгледате тук',
    'home.card.map': 'Всеки обект е един маркер: цветът показва културата, формата — типа на обекта, а размерът — колекцията.',
    'home.card.gallery': 'Фотографии на предмети под свободни лицензи, с автор, музей и източник.',
    'home.card.tables': 'Обекти по култура и държава, с фази, координати и литература.',
    'home.card.statistics': 'Графики, които следват същите филтри: култури, държави, хронология и покритие с изображения.',
    'home.card.methodology': 'Как са подбрани записите, откъде идват координатите и докъде стигат данните.',
    'home.cultures_h': 'Осем култури, една карта',
    'home.cultures_p': 'Винча е ядрото; съседните култури са тук за сравнение, защото своеобразието на винчанското изкуство личи само до другите. Изберете култура, за да я видите на картата.',
    'home.culture_n': '{n} обекта',
    'home.signs_h': 'Винчанските знаци',
    'home.signs_p': 'Знаците, врязани върху фигурки, съдове и плочки, се повтарят от обект на обект. Дали са писмо, маркировки или религиозни символи, все още не е изяснено.',
    'home.signs_note': 'Показаните знаци са стилизирани рисунки, а не прерисувани надписи.',
    'home.stories_h': 'Където започва Европа',
    'home.stories_p': 'Преди седем хиляди години, по поречието на Дунав и из Балканите, се случва голяма част от онова, което днес наричаме начало на европейската история. Четири истории от картата:',
    'home.s1.k': 'ок. 5000 г. пр.Хр. · Беловоде и Плочник',
    'home.s1.h': 'Първата мед в Европа',
    'home.s1.p': 'В Беловоде, край Петровац на Млава, археолозите откриват шлака от топене на малахит отпреди около 7000 години — една от най-старите сигурно датирани следи от топене на мед в света. В Плочник, край Прокупле, винчанските металурзи оставят медни сечива и парченце калаен бронз от около 4650 г. пр.Хр., повече от хиляда години преди началото на бронзовата епоха.',
    'home.s2.k': 'Винчанските знаци · Тартария',
    'home.s2.h': 'Знаци, които още чакат своя читател',
    'home.s2.p': 'Едни и същи врязани знаци се повтарят върху съдове, фигурки и плочки; през 1981 г. Шан Уин каталогизира повече от двеста от тях. Мария Гимбутас вижда в тях „староевропейска писменост“, Харалд Хаарман — „дунавска писменост“. Повечето лингвисти са по-предпазливи: без дълги последователности и без връзка с език те говорят за знакова система или протописменост. Дебатът е открит — и точно това го прави вълнуващ.',
    'home.s3.k': '9500–5500 г. пр.Хр. · Железни врата',
    'home.s3.h': 'Лепенски вир: първият град в Европа?',
    'home.s3.p': 'На Дунав, в пролома Железни врата, ловци и рибари изграждат селище от трапецовидни жилища, подредени в редици с лице към реката, с каменни огнища и скулптури с рибоподобни лица. Драгослав Срейович го проучва от 1965 г., а преди язовирът да залее пролома, обектът е преместен на по-високо място. Не е бил мегаполис, но е едно от най-старите планирани селища в Европа.',
    'home.s4.k': '5400–4500 г. пр.Хр. · Винча – Бело бърдо',
    'home.s4.h': 'Десет метра история',
    'home.s4.p': 'Бело бърдо във Винча е могила, която поколения изграждат къща върху къща в продължение на почти хиляда години, докато пластовете достигат около десет метра дебелина. Това е едно от най-големите селища в неолитна Европа, с жилища от плет, измазан с глина, работилници и хиляди фигурки. На него е наречена цялата култура.',
    'home.s_map': 'На картата',
    'home.s_gallery': 'В галерията',
    'home.faq_h': 'Въпроси и отговори',
    'home.faq_p': 'Кратки отговори на най-често задаваните въпроси за Винча и неолита на Балканите.',
    'home.q1': 'Какво е културата Винча и колко е стара?',
    'home.a1': 'Културата Винча е неолитна култура в Югоизточна Европа, датирана около 5400–4500 г. пр.Хр., тоест на около 7000 години. Наречена е на обекта Бело бърдо във Винча край Белград и е обхващала днешна Сърбия, Западна Румъния (Банат и Трансилвания), Източна Босна, Косово и северната част на Северна Македония.',
    'home.q2': 'Къде се намира Винча?',
    'home.a2': 'Археологическият обект Винча – Бело бърдо се намира на десния бряг на Дунав, на около 14 км надолу по течението от центъра на Белград. Милое Васич започва разкопките през 1908 г.; находките днес се съхраняват в Националния музей на Сърбия, Музея на град Белград и други колекции.',
    'home.q3': 'Винчанските знаци писменост ли са?',
    'home.a3': 'Това все още е открит въпрос. Привърженици като Мария Гимбутас и Харалд Хаарман ги смятат за най-старата писменост в Европа. Скептиците посочват, че знаците се срещат предимно поединично, без дълги последователности и без доказана връзка с език, и затова ги разглеждат като протописменост или символна система. Надписите не са разчетени.',
    'home.q4': 'Къде е открита най-ранната медна металургия в Европа?',
    'home.a4': 'В Беловоде, край Петровац на Млава в Сърбия, е открита шлака от топене на медна руда, датирана около 5000 г. пр.Хр. — едно от най-старите сигурно датирани свидетелства за топене на мед в света. В Плочник, край Прокупле, са открити медни сечива и един от най-старите известни предмети от калаен бронз, от около 4650 г. пр.Хр.',
    'home.q5': 'Бил ли е Лепенски вир първият град в Европа?',
    'home.a5': 'Не и в днешния смисъл на думата. Лепенски вир (ок. 9500–5500 г. пр.Хр.) е селище на ловци, рибари и събирачи с трапецовидни жилища, разположени по план, което го нарежда сред най-старите постоянни, планирани селища в Европа. Големите селища от градски тип се появяват по-късно, в културите Винча и Кукутени–Триполе.',
    'home.q6': 'Какво изобразяват винчанските фигурки?',
    'home.a6': 'Открити са хиляди глинени фигурки, повечето от тях човешки фигури с маскообразни лица, както и животни. Тълкуват се като култови предмети, образи на предци, амулети или играчки; Мария Гимбутас ги свързва с култ към богиня. Единен отговор няма. Много от тях са намерени счупени, което някои изследователи смятат за умишлено.',
    'home.q7': 'Какво представляват плочките от Тартария?',
    'home.a7': 'Три малки глинени плочки с врязани знаци са открити през 1961 г. в Тартария, Румъния, на обект от културата Винча. Знаците наподобяват винчанските, а датировката е спорна: ако те са от около 5300 г. пр.Хр., както твърдят някои автори, те са по-стари от най-ранните месопотамски записи.',
    'home.q8': 'Защо изчезва културата Винча?',
    'home.a8': 'Около 4500 г. пр.Хр. винчанските селища са изоставени, а много от тях изгарят. Причините се обсъждат: предлагани са климатични промени, изтощаване на почвите, социални промени и пристигането на нови общности. Най-вероятно става дума за съчетание от няколко фактора.',
    'home.q9': 'Какво предлага vinca.do.rs?',
    'home.a9': 'Безплатна интерактивна карта на над 700 неолитни обекта и музея на Балканите, каталог на предмети с изображения под свободни лицензи, таблици и статистика. При всеки запис са посочени източникът и литературата, а данните могат да се изтеглят под лиценз CC BY 4.0.',
    'home.faq_src': 'Източници: Radivojević et al. 2010 и 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Данни: CC BY 4.0 · Изображения: лицензът е посочен при всяко · Картна основа: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'Неолитни обекти и пластика на Балканите',
    'ds.desc': 'Каталог на неолитните обекти на Балканите с антропоморфна и зооморфна пластика: културите Винча, Старчево, Лепенски вир, Бутмир, Хаманджия, Кукутени, Караново–Гумелница и Вучедол. Обхваща {sites} обекта и сбирки и {finds} каталогизирани предмета, с координати, датировки, изображения и източници.'
  };

  STR.hu = {
    site: 'Vinča — az európai civilizáció gyökerei',
    'tab.home': 'Kezdőlap',
    'theme.light': 'Váltás világos témára',
    'theme.dark': 'Váltás sötét témára',
    'seo.home.title': 'Vinča — az európai civilizáció gyökerei | A neolitikus Balkán térképe',
    'seo.home.desc': 'A Vinča-kultúra, Lepenski Vir és a Balkán neolitikuma: térkép 700+ lelőhellyel, Európa első reze, a vinčai jelek, szobrocskák, képek és források.',
    'seo.map.title': 'A Balkán újkőkori lelőhelyeinek térképe | Vinča',
    'seo.map.desc': 'A Balkán több mint 700 újkőkori lelőhelyének és múzeumának interaktív térképe, kultúra, ország, kronológia és tárgytípus szerint szűrhető.',
    'seo.gallery.title': 'Vinčai szobrocskák és újkőkori művészet galériája | Vinča',
    'seo.gallery.desc': 'Szobrocskák, oltárok, edények és jelekkel ellátott tárgyak fényképei a Balkán újkőkori lelőhelyeiről, szabad licenccel, szerzővel, múzeummal és forrással.',
    'seo.tables.title': 'Lelőhelyek kultúrák és országok szerint | Vinča',
    'seo.tables.desc': 'A Balkán újkőkori lelőhelyei kultúrák és országok szerint: fázisok, keltezés, koordináták, múzeumok és szakirodalom.',
    'seo.statistics.title': 'A balkáni újkőkori lelőhelyek statisztikája | Vinča',
    'seo.statistics.desc': 'Diagramok a lelőhelyekről és tárgyakról: megoszlás kultúrák és országok szerint, kronológia, képi lefedettség és a publikációs hiány.',
    'seo.methodology.title': 'A katalógus módszertana | Vinča',
    'seo.methodology.desc': 'Hogyan készült a katalógus: a kultúrák kiválasztása, a koordináták forrásai, keltezés, tárgytipológia, képlicencek és az adatok korlátai.',
    'home.eyebrow': 'Neolitikus Balkán · térkép · katalógus · galéria',
    'home.h1': 'Vinča — az európai civilizáció gyökerei',
    'home.lead': 'A balkáni újkőkori művészet interaktív térképe és katalógusa: szobrocskák, prosopomorf fedők, oltárok és jelekkel ellátott tárgyak nyolc kultúrából, szabad licencű képekkel és minden bejegyzéshez forrással.',
    'home.cta_map': 'A térkép megnyitása',
    'home.cta_gallery': 'A galéria böngészése',
    'home.caption': 'Maszkos antropomorf szobrocska, Vinča-kultúra. Fotó: Vajdasági Múzeum, CC0.',
    'home.k.sites': 'lelőhely és gyűjtemény',
    'home.k.finds': 'tárgy a katalógusban',
    'home.k.images': 'szabad kép',
    'home.k.countries': 'ország',
    'home.k.cultures': 'kultúra',
    'home.what_h': 'Mi a Vinča-kultúra?',
    'home.what_p1': 'A Vinča-kultúra (Kr. e. kb. 5400–4500) Európa egyik legnagyobb újkőkori kultúrája. Nevét a Belgrád melletti, Duna-parti Vinča Belo Brdo nevű településéről kapta, amelyet Miloje Vasić 1908-tól tárt fel. Erdélytől és a Bánságtól Koszovóig és Észak-Macedónia északi részéig terjedt.',
    'home.what_p2': 'Ismert maszkszerű arcú szobrocskáiról, gazdagon díszített kerámiájáról, a Belovodéban és Pločnikban kimutatott korai rézmetallurgiáról, valamint bekarcolt jeleiről, amelyek jelentése ma is vitatott.',
    'home.explore_h': 'Mit fedezhet fel itt',
    'home.card.map': 'Minden lelőhely egy jelölő: a szín a kultúrát, az alak a lelőhely típusát, a méret a gyűjteményt mutatja.',
    'home.card.gallery': 'Tárgyak szabad licencű fényképei szerzővel, múzeummal és forrással.',
    'home.card.tables': 'Lelőhelyek kultúrák és országok szerint, fázisokkal, koordinátákkal és szakirodalommal.',
    'home.card.statistics': 'Ugyanazokat a szűrőket követő diagramok: kultúrák, országok, kronológia és képi lefedettség.',
    'home.card.methodology': 'Hogyan választottuk ki a bejegyzéseket, honnan származnak a koordináták, és hol érnek véget az adatok.',
    'home.cultures_h': 'Nyolc kultúra, egy térkép',
    'home.cultures_p': 'A Vinča-kultúra a mag; a szomszédos kultúrák összehasonlításként szerepelnek, mert a vinčai művészet sajátosságai csak másokkal együtt látszanak. Válasszon egy kultúrát, hogy megjelenjen a térképen.',
    'home.culture_n': '{n} lelőhely',
    'home.signs_h': 'Vinčai jelek',
    'home.signs_p': 'A szobrocskákra, edényekre és táblácskákra karcolt jelek lelőhelyről lelőhelyre visszatérnek. Hogy írásról, jelölésekről vagy vallási szimbólumokról van-e szó, ma is megoldatlan kérdés.',
    'home.signs_note': 'A bemutatott jelek stilizált rajzok, nem átmásolt feliratok.',
    'home.stories_h': 'Ahol Európa elkezdődött',
    'home.stories_p': 'Hétezer évvel ezelőtt a Duna mentén és szerte a Balkánon zajlott le sok minden abból, amit ma az európai történet kezdetének nevezünk. Négy történet a térképről:',
    'home.s1.k': 'Kr. e. kb. 5000 · Belovode és Pločnik',
    'home.s1.h': 'Európa első reze',
    'home.s1.p': 'A Petrovac na Mlavi melletti Belovodéban a régészek mintegy 7000 évvel ezelőtti malachitolvasztás salakját találták meg — ez a rézolvasztás egyik legrégebbi, biztosan keltezett nyoma a világon. A Prokuplje melletti Pločnikban a vinčai fémművesek réz eszközöket és egy Kr. e. 4650 körüli ónbronz-darabkát hagytak hátra, több mint ezer évvel a bronzkor kezdete előtt.',
    'home.s2.k': 'Vinčai jelek · Tărtăria',
    'home.s2.h': 'Jelek, amelyek még olvasójukra várnak',
    'home.s2.p': 'Ugyanazok a bekarcolt jelek visszatérnek edényeken, szobrocskákon és táblácskákon; Shan Winn 1981-ben több mint kétszázat katalogizált közülük. Marija Gimbutas „óeurópai írást”, Harald Haarmann „dunai írást” látott bennük. A nyelvészek többsége óvatosabb: hosszú jelsorozatok és egy nyelvhez való kötődés híján jelrendszerről vagy proto-írásról beszélnek. A vita nyitott, és éppen ez teszi izgalmassá.',
    'home.s3.k': 'Kr. e. 9500–5500 · Vaskapu',
    'home.s3.h': 'Lepenski Vir: Európa első városa?',
    'home.s3.p': 'A Duna partján, a Vaskapu-szorosban vadászok és halászok trapéz alaprajzú, a folyó felé néző sorokba rendezett házakból álló települést építettek, kőből rakott tűzhelyekkel és halszerű arcokat ábrázoló szobrokkal. Dragoslav Srejović 1965-től tárta fel, és mielőtt a víztározó elárasztotta volna a szorost, a lelőhelyet magasabbra helyezték át. Nem volt nagyváros, de Európa egyik legrégebbi tervezett települése.',
    'home.s4.k': 'Kr. e. 5400–4500 · Vinča – Belo Brdo',
    'home.s4.h': 'Tíz méter történelem',
    'home.s4.p': 'A vinčai Belo Brdo olyan domb, amelyet nemzedékek építettek házat házra emelve csaknem ezer éven át, míg a rétegek mintegy tíz méter vastagra nem nőttek. Az újkőkori Európa egyik legnagyobb települése volt, paticsfalú házakkal, műhelyekkel és több ezer szobrocskával. Az egész kultúra róla kapta a nevét.',
    'home.s_map': 'A térképen',
    'home.s_gallery': 'A galériában',
    'home.faq_h': 'Kérdések és válaszok',
    'home.faq_p': 'Rövid válaszok a Vinča-kultúráról és a Balkán neolitikumáról leggyakrabban feltett kérdésekre.',
    'home.q1': 'Mi a Vinča-kultúra, és milyen régi?',
    'home.a1': 'A Vinča-kultúra Délkelet-Európa újkőkori kultúrája, Kr. e. kb. 5400–4500 közé keltezhető, vagyis nagyjából 7000 éves. Nevét a Belgrád melletti Vinča Belo Brdo nevű lelőhelyéről kapta, és kiterjedt a mai Szerbia, Nyugat-Románia (a Bánság és Erdély), Kelet-Bosznia, Koszovó és Észak-Macedónia északi részének területére.',
    'home.q2': 'Hol található Vinča?',
    'home.a2': 'A Vinča – Belo Brdo régészeti lelőhely a Duna jobb partján fekszik, Belgrád központjától mintegy 14 km-re lefelé a folyón. Feltárását Miloje Vasić kezdte meg 1908-ban; a leleteket ma a Szerb Nemzeti Múzeum, a Belgrádi Városi Múzeum és más gyűjtemények őrzik.',
    'home.q3': 'Írásnak tekinthetők-e a vinčai jelek?',
    'home.a3': 'Ez ma is nyitott kérdés. Hívei, például Marija Gimbutas és Harald Haarmann, Európa legrégebbi írásának tartják őket. A kételkedők rámutatnak, hogy a jelek többnyire önállóan fordulnak elő, hosszú sorozatok és egy nyelvhez való bizonyított kötődés nélkül, ezért proto-írásnak vagy szimbólumrendszernek tekintik őket. A feliratokat nem fejtették meg.',
    'home.q4': 'Hol találták meg Európa legkorábbi rézmetallurgiáját?',
    'home.a4': 'A szerbiai Petrovac na Mlavi melletti Belovodéban Kr. e. kb. 5000-re keltezett rézércolvasztási salak került elő — ez a rézolvasztás egyik legrégebbi, biztosan keltezett bizonyítéka a világon. A Prokuplje melletti Pločnikban réz eszközöket és az egyik legrégebbi ismert ónbronz tárgyat találták, Kr. e. kb. 4650-ből.',
    'home.q5': 'Lepenski Vir volt Európa első városa?',
    'home.a5': 'A szó mai értelmében nem. Lepenski Vir (Kr. e. kb. 9500–5500) vadászok, halászok és gyűjtögetők települése volt, terv szerint elrendezett trapéz alaprajzú házakkal, ami Európa legrégebbi állandó, tervezett települései közé sorolja. Nagy, városszerű települések később jelentek meg, a Vinča- és a Cucuteni–Tripolje-kultúrában.',
    'home.q6': 'Mit ábrázolnak a vinčai szobrocskák?',
    'home.a6': 'Több ezer agyagszobrocska került elő, többségük maszkszerű arcú emberi alak, mellettük állatok. Kultikus tárgyaknak, ősábrázolásoknak, amuletteknek vagy játékoknak tartják őket; Marija Gimbutas egy istennőkultusszal hozta összefüggésbe őket. Egyetlen válasz nincs. Sokat törötten találtak, amit egyes kutatók szándékosnak tartanak.',
    'home.q7': 'Mik a tărtăriai táblácskák?',
    'home.a7': 'Három kis, bekarcolt jelekkel ellátott agyagtáblácska került elő 1961-ben a romániai Tărtăriában (Alsótatárlaka), egy Vinča-kultúrájú lelőhelyen. A jelek a vinčai jelekre hasonlítanak, a keltezés vitatott: ha Kr. e. 5300 körüliek, ahogy egyes szerzők állítják, akkor régebbiek a legkorábbi mezopotámiai feljegyzéseknél.',
    'home.q8': 'Miért tűnt el a Vinča-kultúra?',
    'home.a8': 'Kr. e. 4500 körül a vinčai településeket elhagyták, és sok közülük leégett. Az okok vitatottak: felmerült az éghajlatváltozás, a talaj kimerülése, a társadalmi változások és új közösségek érkezése. Legvalószínűbb több tényező együttes hatása.',
    'home.q9': 'Mit kínál a vinca.do.rs?',
    'home.a9': 'Ingyenes interaktív térképet a Balkán több mint 700 újkőkori lelőhelyével és múzeumával, tárgykatalógust szabad licencű képekkel, táblázatokat és statisztikát. Minden rekordnál fel van tüntetve a forrás és a szakirodalom, az adatok pedig CC BY 4.0 licenc alatt letölthetők.',
    'home.faq_src': 'Források: Radivojević és mtsai 2010 és 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Adatok: CC BY 4.0 · Képek: a licenc mindegyiknél fel van tüntetve · Alaptérkép: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'A Balkán neolitikus lelőhelyei és plasztikája',
    'ds.desc': 'A Balkán neolitikus lelőhelyeinek katalógusa antropomorf és zoomorf plasztikával: Vinča-kultúra, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni, Karanovo–Gumelnița és Vučedol. {sites} lelőhelyet és gyűjteményt, valamint {finds} katalogizált tárgyat tartalmaz koordinátákkal, keltezéssel, képekkel és forrásokkal.'
  };

  STR.ru = {
    site: 'Винча — корни европейской цивилизации',
    'tab.home': 'Главная',
    'theme.light': 'Включить светлую тему',
    'theme.dark': 'Включить тёмную тему',
    'seo.home.title': 'Винча — корни европейской цивилизации | Карта неолита Балкан',
    'seo.home.desc': 'Культура Винча, Лепенски-Вир и неолит Балкан: карта 700+ памятников, первая медь Европы, знаки Винчи, статуэтки, изображения и источники.',
    'seo.map.title': 'Карта неолитических памятников Балкан | Винча',
    'seo.map.desc': 'Интерактивная карта более 700 неолитических памятников и музеев Балкан с фильтрами по культуре, стране, хронологии и типу предмета.',
    'seo.gallery.title': 'Галерея статуэток Винчи и неолитической пластики | Винча',
    'seo.gallery.desc': 'Фотографии статуэток, жертвенников, сосудов и предметов со знаками с неолитических памятников Балкан под свободными лицензиями, с автором, музеем и источником.',
    'seo.tables.title': 'Памятники по культурам и странам | Винча',
    'seo.tables.desc': 'Неолитические памятники Балкан по культурам и странам: фазы, датировка, координаты, музеи и литература.',
    'seo.statistics.title': 'Статистика неолитических памятников Балкан | Винча',
    'seo.statistics.desc': 'Графики по памятникам и предметам: распределение по культурам и странам, хронология, покрытие изображениями и разрыв в публикациях.',
    'seo.methodology.title': 'Методология каталога | Винча',
    'seo.methodology.desc': 'Как составлен каталог: выбор культур, источники координат, датировка, типология предметов, лицензии изображений и пределы данных.',
    'home.eyebrow': 'Неолит Балкан · карта · каталог · галерея',
    'home.h1': 'Винча — корни европейской цивилизации',
    'home.lead': 'Интерактивная карта и каталог неолитической пластики Балкан: статуэтки, просопоморфные крышки, жертвенники и предметы со знаками восьми культур, со свободно лицензированными изображениями и источником для каждой записи.',
    'home.cta_map': 'Открыть карту',
    'home.cta_gallery': 'Смотреть галерею',
    'home.caption': 'Антропоморфная статуэтка с маской, культура Винча. Фото: Музей Воеводины, CC0.',
    'home.k.sites': 'памятников и собраний',
    'home.k.finds': 'предметов в каталоге',
    'home.k.images': 'свободных изображений',
    'home.k.countries': 'стран',
    'home.k.cultures': 'культур',
    'home.what_h': 'Что такое культура Винча?',
    'home.what_p1': 'Культура Винча (ок. 5400–4500 гг. до н. э.) — одна из крупнейших неолитических культур Европы. Она названа по поселению Бело-Брдо в Винче, на Дунае близ Белграда, которое Милое Васич раскапывал с 1908 года. Она простиралась от Трансильвании и Баната до Косова и севера Северной Македонии.',
    'home.what_p2': 'Она известна статуэтками с лицом-маской, богато украшенной керамикой, ранней металлургией меди в Беловоде и Плочнике и резными знаками, значение которых обсуждается до сих пор.',
    'home.explore_h': 'Что здесь можно изучить',
    'home.card.map': 'Каждый памятник — один маркер: цвет показывает культуру, форма — тип, размер — объём собрания.',
    'home.card.gallery': 'Фотографии предметов под свободными лицензиями, с автором, музеем и источником.',
    'home.card.tables': 'Памятники по культурам и странам, с фазами, координатами и литературой.',
    'home.card.statistics': 'Графики с теми же фильтрами: культуры, страны, хронология и покрытие изображениями.',
    'home.card.methodology': 'Как отбирались записи, откуда координаты и где заканчиваются данные.',
    'home.cultures_h': 'Восемь культур, одна карта',
    'home.cultures_p': 'Винча — ядро; соседние культуры даны для сравнения, потому что своеобразие пластики Винчи видно только рядом с другими. Выберите культуру, чтобы увидеть её на карте.',
    'home.culture_n': 'памятников: {n}',
    'home.signs_h': 'Знаки Винчи',
    'home.signs_p': 'Знаки, вырезанные на статуэтках, сосудах и табличках, повторяются от памятника к памятнику. Письмо ли это, метки или религиозные символы, наука пока не решила.',
    'home.signs_note': 'Показанные знаки — стилизованные рисунки, а не копии надписей.',
    'home.stories_h': 'Где началась Европа',
    'home.stories_p': 'Семь тысяч лет назад на Дунае и на Балканах произошло многое из того, что мы сегодня считаем началом европейской истории. Четыре истории с карты:',
    'home.s1.k': 'ок. 5000 г. до н. э. · Беловоде и Плочник',
    'home.s1.h': 'Первая медь Европы',
    'home.s1.p': 'В Беловоде близ Петроваца-на-Млаве найден шлак от плавки малахита возрастом около 7000 лет — один из древнейших надёжно датированных следов выплавки меди в мире. В Плочнике близ Прокупле мастера культуры Винча оставили медные орудия и кусочек оловянной бронзы около 4650 г. до н. э., более чем за тысячу лет до начала бронзового века.',
    'home.s2.k': 'Знаки Винчи · Тэртэрия',
    'home.s2.h': 'Знаки, которые ждут своего читателя',
    'home.s2.p': 'Одни и те же процарапанные знаки повторяются на сосудах, статуэтках и табличках; в 1981 году Шан Винн выделил их больше двухсот. Мария Гимбутас видела в них «древнеевропейскую письменность», Харальд Хаарман — «дунайское письмо». Большинство лингвистов осторожнее: без длинных последовательностей и связи с языком они говорят о знаковой системе или протописьменности. Спор открыт, и именно этим он захватывает.',
    'home.s3.k': '9500–5500 гг. до н. э. · Железные Ворота',
    'home.s3.h': 'Лепенски-Вир — первый город Европы?',
    'home.s3.p': 'На берегу Дуная, в ущелье Железные Ворота, охотники и рыболовы построили посёлок из домов трапециевидной формы, выстроенных рядами лицом к реке, с каменными очагами и скульптурами с рыбоподобными лицами. Драгослав Срейович раскапывал его с 1965 года, а перед затоплением водохранилищем памятник перенесли выше. Мегаполисом он не был, но это одно из древнейших спланированных поселений Европы.',
    'home.s4.k': '5400–4500 гг. до н. э. · Винча – Бело-Брдо',
    'home.s4.h': 'Десять метров истории',
    'home.s4.p': 'Бело-Брдо в Винче — холм-телль, который поколения возводили дом на доме почти тысячу лет, пока слои не достигли примерно десяти метров. Это было одно из крупнейших поселений неолитической Европы, с плетнёвыми обмазанными глиной домами, мастерскими и тысячами статуэток. По нему названа вся культура.',
    'home.s_map': 'На карте',
    'home.s_gallery': 'В галерее',
    'home.faq_h': 'Вопросы и ответы',
    'home.faq_p': 'Короткие ответы на самые частые вопросы о Винче и неолите Балкан.',
    'home.q1': 'Что такое культура Винча и сколько ей лет?',
    'home.a1': 'Культура Винча — неолитическая культура Юго-Восточной Европы около 5400–4500 гг. до н. э., то есть ей около 7000 лет. Она названа по памятнику Бело-Брдо в Винче близ Белграда и охватывала нынешнюю Сербию, запад Румынии (Банат и Трансильванию), восток Боснии, Косово и север Северной Македонии.',
    'home.q2': 'Где находится Винча?',
    'home.a2': 'Археологический памятник Винча – Бело-Брдо находится на правом берегу Дуная, примерно в 14 км ниже по течению от центра Белграда. Раскопки начал Милое Васич в 1908 году; находки хранятся в Национальном музее Сербии, Музее города Белграда и других собраниях.',
    'home.q3': 'Являются ли знаки Винчи письменностью?',
    'home.a3': 'Это открытый вопрос. Сторонники, такие как Мария Гимбутас и Харальд Хаарман, считают их древнейшей письменностью Европы. Скептики отмечают, что знаки встречаются в основном поодиночке, без длинных последовательностей и доказанной связи с языком, и относят их к протописьменности или системе символов. Надписи не расшифрованы.',
    'home.q4': 'Где найдена древнейшая металлургия меди в Европе?',
    'home.a4': 'В Беловоде близ Петроваца-на-Млаве в Сербии найден шлак от плавки медной руды около 5000 г. до н. э. — одно из древнейших надёжно датированных свидетельств выплавки меди в мире. В Плочнике близ Прокупле найдены медные орудия и один из древнейших известных предметов из оловянной бронзы, около 4650 г. до н. э.',
    'home.q5': 'Был ли Лепенски-Вир первым городом Европы?',
    'home.a5': 'Не в современном смысле слова. Лепенски-Вир (ок. 9500–5500 гг. до н. э.) был поселением охотников, рыболовов и собирателей с трапециевидными домами, расположенными по плану, поэтому он входит в число древнейших постоянных спланированных поселений Европы. Крупные поселения городского типа появились позже — в культурах Винча и Кукутени–Триполье.',
    'home.q6': 'Что изображают статуэтки Винчи?',
    'home.a6': 'Найдены тысячи глиняных статуэток, чаще всего человеческие фигуры с лицом-маской, а также животные. Их толкуют как культовые предметы, изображения предков, амулеты или игрушки; Мария Гимбутас связывала их с культом богини. Единого ответа нет. Многие найдены разбитыми, и некоторые исследователи видят в этом умысел.',
    'home.q7': 'Что такое тэртэрийские таблички?',
    'home.a7': 'Три небольшие глиняные таблички с процарапанными знаками найдены в 1961 году в Тэртэрии, в Румынии, на памятнике культуры Винча. Знаки похожи на винчанские, а датировка спорна: если они относятся примерно к 5300 г. до н. э., как считают некоторые авторы, они старше древнейших месопотамских записей.',
    'home.q8': 'Почему исчезла культура Винча?',
    'home.a8': 'Около 4500 г. до н. э. поселения Винчи были оставлены, многие сгорели. Причины обсуждаются: называют изменения климата, истощение почв, социальные перемены и приход новых сообществ. Вероятнее всего, сработало сочетание нескольких факторов.',
    'home.q9': 'Что предлагает vinca.do.rs?',
    'home.a9': 'Бесплатную интерактивную карту более чем 700 неолитических памятников и музеев Балкан, каталог предметов с изображениями под свободными лицензиями, таблицы и статистику. У каждой записи указаны источник и литература, а данные можно скачать по лицензии CC BY 4.0.',
    'home.faq_src': 'Источники: Radivojević et al. 2010 и 2013; Winn 1981; Gimbutas 1991; Srejović 1969; Haarmann 1996.',
    'home.foot': 'Данные: CC BY 4.0 · Изображения: лицензия указана у каждого · Подложка: OpenFreeMap, © OpenStreetMap',
    'ds.title': 'Неолитические памятники и пластика Балкан',
    'ds.desc': 'Каталог неолитических памятников Балкан с антропоморфной и зооморфной пластикой: культура Винча, Старчево, Лепенски-Вир, Бутмир, Хаманджия, Кукутени, Караново–Гумельница и Вучедол. Памятников и собраний: {sites}; предметов в каталоге: {finds}. С координатами, датировками, изображениями и источниками.'
  };

  STR.zh = {
    site: '温查——欧洲文明之根',
    'tab.home': '首页',
    'theme.light': '切换到浅色主题',
    'theme.dark': '切换到深色主题',
    'seo.home.title': '温查——欧洲文明之根 | 巴尔干新石器时代地图',
    'seo.home.desc': '温查文化、莱彭斯基维尔与巴尔干新石器时代：700多处遗址地图、欧洲最早的铜、温查符号、小雕像、图片与文献来源。',
    'seo.map.title': '巴尔干新石器时代遗址地图 | 温查',
    'seo.map.desc': '巴尔干700多处新石器时代遗址与博物馆的交互式地图，可按文化、国家、年代和器物类型筛选。',
    'seo.gallery.title': '温查小雕像与新石器时代艺术图库 | 温查',
    'seo.gallery.desc': '巴尔干新石器时代遗址出土的小雕像、祭台、陶器及刻符器物照片，采用自由许可，注明作者、博物馆与来源。',
    'seo.tables.title': '按文化和国家分列的遗址 | 温查',
    'seo.tables.desc': '按文化和国家分列的巴尔干新石器时代遗址：分期、年代、坐标、博物馆与文献。',
    'seo.statistics.title': '巴尔干新石器时代遗址统计 | 温查',
    'seo.statistics.desc': '关于遗址和器物的图表：按文化与国家的分布、年代、图片覆盖率以及发表缺口。',
    'seo.methodology.title': '目录方法 | 温查',
    'seo.methodology.desc': '目录如何编制：文化的选择、坐标来源、年代测定、器物类型、图片许可以及数据的局限。',
    'home.eyebrow': '巴尔干新石器时代 · 地图 · 目录 · 图库',
    'home.h1': '温查——欧洲文明之根',
    'home.lead': '巴尔干新石器时代雕塑的交互式地图与目录：来自八种文化的小雕像、人面器盖、祭台和刻符器物，配有自由许可的图片，每条记录均注明来源。',
    'home.cta_map': '打开地图',
    'home.cta_gallery': '浏览图库',
    'home.caption': '戴面具的人形小雕像，温查文化。照片：伏伊伏丁那博物馆，CC0。',
    'home.k.sites': '遗址与收藏',
    'home.k.finds': '目录中的器物',
    'home.k.images': '自由图片',
    'home.k.countries': '个国家',
    'home.k.cultures': '种文化',
    'home.what_h': '什么是温查文化？',
    'home.what_p1': '温查文化（约公元前5400–4500年）是欧洲最大的新石器时代文化之一，得名于贝尔格莱德附近多瑙河畔温查的贝洛布尔多聚落，米洛耶·瓦西奇自1908年起在此发掘。其分布范围从特兰西瓦尼亚和巴纳特延伸到科索沃和北马其顿北部。',
    'home.what_p2': '它以面具状面孔的小雕像、装饰丰富的陶器、贝洛沃德和普洛奇尼克的早期铜冶金以及含义至今仍有争议的刻划符号而闻名。',
    'home.explore_h': '在这里可以探索什么',
    'home.card.map': '每个遗址是一个标记：颜色表示文化，形状表示类型，大小表示收藏规模。',
    'home.card.gallery': '自由许可的器物照片，注明作者、博物馆与来源。',
    'home.card.tables': '按文化和国家分列的遗址，含分期、坐标与文献。',
    'home.card.statistics': '与筛选同步的图表：文化、国家、年代与图片覆盖率。',
    'home.card.methodology': '记录如何选取、坐标从何而来、数据的边界在哪里。',
    'home.cultures_h': '八种文化，一张地图',
    'home.cultures_p': '温查是核心；周边文化用于比较，因为温查雕塑的独特之处只有与其他文化并列时才能看出。选择一种文化即可在地图上查看。',
    'home.culture_n': '{n} 处遗址',
    'home.signs_h': '温查符号',
    'home.signs_p': '刻在小雕像、陶器和泥板上的符号在不同遗址反复出现。它们是文字、标记还是宗教符号，学界尚无定论。',
    'home.signs_note': '所示符号为风格化图示，并非铭文摹本。',
    'home.stories_h': '欧洲从这里开始',
    'home.stories_p': '七千年前，在多瑙河沿岸和巴尔干半岛，发生了许多今天被视为欧洲历史开端的事情。地图上的四个故事：',
    'home.s1.k': '约公元前5000年 · 贝洛沃德与普洛奇尼克',
    'home.s1.h': '欧洲最早的铜',
    'home.s1.p': '在姆拉瓦河畔彼得罗瓦茨附近的贝洛沃德，考古学家发现了约7000年前熔炼孔雀石留下的炉渣，这是世界上年代最可靠的炼铜遗迹之一。在普罗库普列附近的普洛奇尼克，温查工匠留下了铜制工具和一小片约公元前4650年的锡青铜，比青铜时代的开始早了一千多年。',
    'home.s2.k': '温查符号 · 塔尔塔里亚',
    'home.s2.h': '等待读者的符号',
    'home.s2.p': '同样的刻画符号反复出现在陶器、小雕像和泥板上；1981年，单·温（Shan Winn）整理出两百多个。玛丽亚·金布塔斯称之为“古欧洲文字”，哈拉尔德·哈尔曼称之为“多瑙河文字”。多数语言学家则更为谨慎：由于缺少长序列，也无法与任何语言对应，他们称之为符号系统或原始文字。争论仍在继续，这正是它的魅力所在。',
    'home.s3.k': '公元前9500–5500年 · 铁门峡',
    'home.s3.h': '莱彭斯基维尔：欧洲第一座城镇？',
    'home.s3.p': '在多瑙河铁门峡的岸边，狩猎者和渔民建起了一座村落：梯形平面的房屋成排面向河流，设有石砌火塘，还有鱼形面孔的雕塑。德拉戈斯拉夫·斯雷约维奇自1965年起在此发掘；在水库淹没峡谷之前，遗址被整体迁到了更高处。它算不上大都市，却是欧洲最古老的规划聚落之一。',
    'home.s4.k': '公元前5400–4500年 · 温查–贝洛布尔多',
    'home.s4.h': '十米深的历史',
    'home.s4.p': '温查的贝洛布尔多是一座土丘，一代代人在近千年间屋上建屋，直到文化层厚达约十米。它是新石器时代欧洲最大的聚落之一，有枝条抹泥的房屋、作坊和成千上万的小雕像。整个文化便以它命名。',
    'home.s_map': '在地图上查看',
    'home.s_gallery': '在图库中查看',
    'home.faq_h': '问与答',
    'home.faq_p': '关于温查与巴尔干新石器时代最常见问题的简短回答。',
    'home.q1': '什么是温查文化？它有多古老？',
    'home.a1': '温查文化是东南欧的一种新石器时代文化，年代约为公元前5400–4500年，距今约7000年。它得名于贝尔格莱德附近温查的贝洛布尔多遗址，分布范围包括今天的塞尔维亚、罗马尼亚西部（巴纳特和特兰西瓦尼亚）、波斯尼亚东部、科索沃和北马其顿北部。',
    'home.q2': '温查在哪里？',
    'home.a2': '温查–贝洛布尔多考古遗址位于多瑙河右岸，在贝尔格莱德市中心下游约14公里处。米洛耶·瓦西奇于1908年开始发掘；出土文物现藏于塞尔维亚国家博物馆、贝尔格莱德市博物馆等机构。',
    'home.q3': '温查符号是文字吗？',
    'home.a3': '这仍是一个悬而未决的问题。玛丽亚·金布塔斯和哈拉尔德·哈尔曼等支持者认为它们是欧洲最古老的文字。怀疑者指出，这些符号大多单独出现，没有长序列，也没有被证实与某种语言相关，因此把它们视为原始文字或符号系统。这些铭文至今未被破译。',
    'home.q4': '欧洲最早的铜冶金在哪里发现？',
    'home.a4': '在塞尔维亚姆拉瓦河畔彼得罗瓦茨附近的贝洛沃德，发现了约公元前5000年熔炼铜矿石的炉渣，这是世界上年代最可靠的炼铜证据之一。在普罗库普列附近的普洛奇尼克，出土了铜制工具以及已知最古老的锡青铜器物之一，年代约为公元前4650年。',
    'home.q5': '莱彭斯基维尔是欧洲第一座城镇吗？',
    'home.a5': '不是今天意义上的城镇。莱彭斯基维尔（约公元前9500–5500年）是狩猎者、渔民和采集者的聚落，梯形房屋按规划排列，因此跻身欧洲最古老的永久性规划聚落之列。类似城镇的大型聚落出现得更晚，见于温查文化和库库特尼–特里波利耶文化。',
    'home.q6': '温查小雕像表现的是什么？',
    'home.a6': '已发现数以千计的陶土小雕像，多为面部呈面具状的人像，也有动物像。它们被解读为祭祀用品、祖先形象、护身符或玩具；玛丽亚·金布塔斯将其与女神崇拜联系在一起。目前没有统一的答案。许多小雕像出土时已经破碎，一些研究者认为这是有意为之。',
    'home.q7': '塔尔塔里亚泥板是什么？',
    'home.a7': '1961年，在罗马尼亚塔尔塔里亚的一处温查文化遗址出土了三块刻有符号的小泥板。其符号与温查符号相似，年代存在争议：如果像一些学者主张的那样属于约公元前5300年，它们就早于最古老的美索不达米亚文字记录。',
    'home.q8': '温查文化为什么消失了？',
    'home.a8': '约公元前4500年，温查聚落被废弃，许多毁于火灾。原因仍有争论：气候变化、土壤枯竭、社会变迁以及新族群的到来都被提出过。最可能是多种因素共同作用的结果。',
    'home.q9': 'vinca.do.rs 提供什么？',
    'home.a9': '一张免费的交互式地图，收录巴尔干700多处新石器时代遗址和博物馆；一份附有自由许可图片的器物目录；以及表格和统计。每条记录都注明来源和参考文献，数据可按 CC BY 4.0 许可下载。',
    'home.faq_src': '来源：Radivojević 等 2010 与 2013；Winn 1981；Gimbutas 1991；Srejović 1969；Haarmann 1996。',
    'home.foot': '数据：CC BY 4.0 · 图片：各附许可 · 底图：OpenFreeMap，© OpenStreetMap',
    'ds.title': '巴尔干新石器时代遗址与塑像',
    'ds.desc': '巴尔干新石器时代遗址目录，收录人形与动物形塑像：温查文化、斯塔切沃、莱彭斯基维尔、布特米尔、哈曼吉亚、库库特尼、卡拉诺沃–古梅尔尼察和武切多尔。共收录{sites}处遗址与藏品、{finds}件目录器物，附坐标、年代、图片和出处。'
  };

  function dictKey(locale) {
    return (locale === 'sr-cyr' || locale === 'sr-lat' || locale === 'sr') ? 'sr' : locale;
  }

  /* Tekst za dati locale; srpski ćirilicom kad je locale sr-cyr i kad je
     prosleđen preslovljivač (u pregledaču VINCA_PISMO.uĆirilicu). */
  function text(locale, key, vars, toCyr) {
    var d = STR[dictKey(locale)] || STR.en;
    var s = d[key] !== undefined ? d[key] : (STR.en[key] !== undefined ? STR.en[key] : key);
    if (vars) s = String(s).replace(/\{(\w+)\}/g, function (_, k) { return vars[k] !== undefined ? vars[k] : ''; });
    if (locale === 'sr-cyr' && toCyr) s = toCyr(s);
    return s;
  }

  /* Srpska ćirilica je koren sajta bez prefiksa: /, /map; ostali /en/, /en/map. */
  function pagePath(locale, page) {
    var tail = page === 'home' ? '' : page;
    return locale === 'sr-cyr' ? '/' + tail : '/' + locale + '/' + tail;
  }

  function pageUrl(locale, page) {
    return ORIGIN + pagePath(locale, page);
  }

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function signSvg(d, cls) {
    return '<svg class="' + (cls || 'sign') + '" viewBox="0 0 40 40" aria-hidden="true" focusable="false">' +
      '<path d="' + d + '"/></svg>';
  }

  var STORIES = [
    { culture: 'vin' }, { page: 'gallery' }, { culture: 'lep' }, { culture: 'vin' }
  ];
  var FAQ_N = 9;

  /* Pitanja i odgovori kao parovi [pitanje, odgovor]; isti niz puni i
   * stranu i FAQPage JSON-LD u tools/build-pages.js. */
  function faqItems(t) {
    var out = [];
    for (var i = 1; i <= FAQ_N; i++) out.push([t('home.q' + i), t('home.a' + i)]);
    return out;
  }

  /* HTML početne stranice. `o` = { locale, stats, cultures: [{key,label,span,color,n}], t(key,vars) } */
  function homeHtml(o) {
    var t = o.t;
    var st = o.stats || {};
    var fmt = o.fmt || function (n) { return String(n); };
    var L = o.locale;
    var heroSigns = [0, 10, 7, 2, 9, 11].map(function (i, n) {
      return '<span class="hero-sign hs' + n + '">' + signSvg(SIGNS[i]) + '</span>';
    }).join('');
    var kpis = [
      ['sites', st.sites], ['finds', st.finds], ['images', st.images],
      ['countries', st.countries], ['cultures', st.cultures]
    ].filter(function (k) { return k[1]; }).map(function (k) {
      return '<div class="home-kpi"><b>' + esc(fmt(k[1])) + '</b><span>' + esc(t('home.k.' + k[0])) + '</span></div>';
    }).join('');
    var cards = [
      ['map', 'tab.map', 'M4 7l6-3 6 3 6-3v15l-6 3-6-3-6 3zM10 4v15M16 7v15'],
      ['gallery', 'tab.gallery', 'M4 5h18v14H4zM4 15l5-5 5 5 3-3 5 5M16 9.5a1.5 1.5 0 1 0 0 .01'],
      ['tables', 'tab.table', 'M4 5h18v14H4zM4 10h18M4 14.5h18M10 5v14'],
      ['statistics', 'tab.stats', 'M5 20V11M11 20V5M17 20v-6M3 20h20'],
      ['methodology', 'tab.about', 'M6 4h11l3 3v13H6zM9 10h8M9 14h8M9 18h5']
    ].map(function (c) {
      return '<a class="home-card" href="' + pagePath(L, c[0]) + '" data-page="' + c[0] + '">' +
        '<svg viewBox="0 0 26 24" aria-hidden="true"><path d="' + c[2] + '"/></svg>' +
        '<strong>' + esc(o.tab(c[1])) + '</strong>' +
        '<span>' + esc(t('home.card.' + c[0])) + '</span></a>';
    }).join('');
    var cultures = (o.cultures || []).map(function (c) {
      return '<button type="button" class="home-culture" data-culture="' + esc(c.key) + '" style="--c:' + esc(c.color) + '">' +
        '<i aria-hidden="true"></i><span class="hc-name">' + esc(c.label) + '</span>' +
        '<span class="hc-meta">' + esc(c.span) + (c.n ? ' · ' + esc(t('home.culture_n', { n: fmt(c.n) })) : '') + '</span>' +
        '</button>';
    }).join('');
    var signs = SIGNS.map(function (d) { return '<li>' + signSvg(d) + '</li>'; }).join('');
    /* Priče: svaka vodi na kartu filtriranu po kulturi ili u galeriju. */
    var stories = STORIES.map(function (st, i) {
      var n = i + 1;
      var cta = st.culture
        ? '<a class="story-cta" href="' + pagePath(L, 'map') + '" data-culture="' + st.culture + '">' + esc(t('home.s_map')) + ' <span aria-hidden="true">→</span></a>'
        : '<a class="story-cta" href="' + pagePath(L, st.page) + '" data-page="' + st.page + '">' + esc(t('home.s_gallery')) + ' <span aria-hidden="true">→</span></a>';
      return '<article class="story">' +
        '<p class="story-k">' + esc(t('home.s' + n + '.k')) + '</p>' +
        '<h3>' + esc(t('home.s' + n + '.h')) + '</h3>' +
        '<p>' + esc(t('home.s' + n + '.p')) + '</p>' + cta +
        '</article>';
    }).join('');
    var faq = faqItems(t).map(function (qa, i) {
      return '<details class="faq-item"' + (i === 0 ? ' open' : '') + '>' +
        '<summary><h3>' + esc(qa[0]) + '</h3></summary>' +
        '<p>' + esc(qa[1]) + '</p></details>';
    }).join('');

    return '' +
      '<section class="hero">' +
        '<div class="hero-bg" aria-hidden="true"></div>' +
        '<div class="hero-text">' +
          '<p class="eyebrow">' + esc(t('home.eyebrow')) + '</p>' +
          '<h1>' + esc(t('home.h1')) + '</h1>' +
          '<p class="lead">' + esc(t('home.lead')) + '</p>' +
          '<div class="hero-cta">' +
            '<a class="btn btn-primary" href="' + pagePath(L, 'map') + '" data-page="map">' + esc(t('home.cta_map')) + ' <span aria-hidden="true">→</span></a>' +
            '<a class="btn btn-ghost" href="' + pagePath(L, 'gallery') + '" data-page="gallery">' + esc(t('home.cta_gallery')) + '</a>' +
          '</div>' +
        '</div>' +
        '<figure class="hero-figure">' +
          '<div class="hero-arch">' +
            '<picture><source srcset="' + HERO.src + '" type="image/webp">' +
            '<img src="' + HERO.fallback + '" width="' + HERO.w + '" height="' + HERO.h + '" alt="' + esc(t('home.caption')) + '" fetchpriority="high" decoding="async"></picture>' +
          '</div>' +
          heroSigns +
          '<figcaption><a href="' + HERO.srcUrl + '" target="_blank" rel="noopener">' + esc(t('home.caption')) + '</a></figcaption>' +
        '</figure>' +
      '</section>' +
      (kpis ? '<section class="home-kpis" aria-label="' + esc(t('home.k.sites')) + '">' + kpis + '</section>' : '') +
      '<section class="home-sec home-what">' +
        '<h2>' + esc(t('home.what_h')) + '</h2>' +
        '<p>' + esc(t('home.what_p1')) + '</p>' +
        '<p>' + esc(t('home.what_p2')) + '</p>' +
      '</section>' +
      '<section class="home-sec home-stories">' +
        '<h2>' + esc(t('home.stories_h')) + '</h2>' +
        '<p class="home-sub">' + esc(t('home.stories_p')) + '</p>' +
        '<div class="story-grid">' + stories + '</div>' +
      '</section>' +
      '<section class="home-sec">' +
        '<h2>' + esc(t('home.explore_h')) + '</h2>' +
        '<div class="home-cards">' + cards + '</div>' +
      '</section>' +
      (cultures ? '<section class="home-sec">' +
        '<h2>' + esc(t('home.cultures_h')) + '</h2>' +
        '<p class="home-sub">' + esc(t('home.cultures_p')) + '</p>' +
        '<div class="home-cultures">' + cultures + '</div>' +
      '</section>' : '') +
      '<section class="home-sec home-signs">' +
        '<h2>' + esc(t('home.signs_h')) + '</h2>' +
        '<p class="home-sub">' + esc(t('home.signs_p')) + '</p>' +
        '<ul class="sign-row">' + signs + '</ul>' +
        '<p class="home-note">' + esc(t('home.signs_note')) + '</p>' +
      '</section>' +
      '<section class="home-sec home-faq" id="faq">' +
        '<h2>' + esc(t('home.faq_h')) + '</h2>' +
        '<p class="home-sub">' + esc(t('home.faq_p')) + '</p>' +
        '<div class="faq-list">' + faq + '</div>' +
        '<p class="home-note">' + esc(t('home.faq_src')) + '</p>' +
      '</section>' +
      '<footer class="home-foot">' + esc(t('home.foot')) + '</footer>';
  }

  var API = {
    ORIGIN: ORIGIN, LOCALES: LOCALES, PAGES: PAGES, HREFLANG: HREFLANG,
    OG_LOCALE: OG_LOCALE, HERO: HERO, SIGNS: SIGNS, STR: STR,
    text: text, pagePath: pagePath, pageUrl: pageUrl, homeHtml: homeHtml, faqItems: faqItems, esc: esc
  };

  if (typeof module === 'object' && module.exports) {
    module.exports = API;
    return;
  }
  root.VINCA_SITE = API;

  /* ============================ PREGLEDAČ ============================ */

  var doc = root.document;
  var html = doc.documentElement;
  var THEME_KEY = 'vinca.theme';
  var THEME_COLOR = { dark: '#131924', light: '#fffdf9' };

  function currentLocale() {
    var I = root.VINCA_I18N;
    return (I && I.localeCode && I.localeCode()) || 'sr-cyr';
  }
  function toCyr(s) {
    var P = root.VINCA_PISMO;
    return P && P.uĆirilicu ? P.uĆirilicu(s) : s;
  }
  function tx(key, vars) { return text(currentLocale(), key, vars, toCyr); }
  function currentPage() {
    var R = root.VINCA_ROUTER;
    return (R && R.current().page) || 'home';
  }

  /* ---------------- Tema ---------------- */

  function theme() { return html.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }

  function syncThemeUi() {
    var th = theme();
    var meta = doc.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLOR[th]);
    var btn = doc.getElementById('theme-toggle');
    if (btn) {
      var label = tx(th === 'light' ? 'theme.dark' : 'theme.light');
      btn.setAttribute('aria-label', label);
      btn.setAttribute('title', label);
      btn.setAttribute('aria-pressed', th === 'light' ? 'true' : 'false');
    }
  }

  function setTheme(th, persist) {
    th = th === 'light' ? 'light' : 'dark';
    var changed = th !== theme();
    html.setAttribute('data-theme', th);
    if (persist) { try { localStorage.setItem(THEME_KEY, th); } catch (e) { /* private */ } }
    syncThemeUi();
    if (changed) {
      try { doc.dispatchEvent(new CustomEvent('vinca:theme', { detail: { theme: th } })); } catch (e) { /* old */ }
    }
  }

  var btn = doc.getElementById('theme-toggle');
  if (btn) btn.addEventListener('click', function () { setTheme(theme() === 'light' ? 'dark' : 'light', true); });

  /* Bez sačuvanog izbora tema prati sistem i kad se sistem promeni. */
  if (root.matchMedia) {
    var mq = root.matchMedia('(prefers-color-scheme: light)');
    var onSys = function () {
      var saved = null;
      try { saved = localStorage.getItem(THEME_KEY); } catch (e) { /* private */ }
      if (saved !== 'light' && saved !== 'dark') setTheme(mq.matches ? 'light' : 'dark', false);
    };
    if (mq.addEventListener) mq.addEventListener('change', onSys);
    else if (mq.addListener) mq.addListener(onSys);
  }

  /* ---------------- SEO zaglavlje ---------------- */

  function headEl(sel, make) {
    var el = doc.head.querySelector(sel);
    if (!el) { el = make(); doc.head.appendChild(el); }
    return el;
  }
  function meta(attr, name, content) {
    headEl('meta[' + attr + '="' + name + '"]', function () {
      var m = doc.createElement('meta'); m.setAttribute(attr, name); return m;
    }).setAttribute('content', content);
  }

  function updateHead() {
    var L = currentLocale();
    var page = currentPage();
    var titleLat = text(L === 'sr-cyr' ? 'sr-lat' : L, 'seo.' + page + '.title');
    var title = L === 'sr-cyr' ? toCyr(titleLat) : titleLat;
    var desc = text(L, 'seo.' + page + '.desc', null, toCyr);
    var url = pageUrl(L, page);

    doc.__latTitle = titleLat;   // translit.js vraća naslov iz ovoga pri promeni pisma
    doc.title = title;
    meta('name', 'description', desc);
    meta('property', 'og:title', title);
    meta('property', 'og:description', desc);
    meta('property', 'og:url', url);
    meta('property', 'og:locale', OG_LOCALE[L] || 'sr_RS');
    meta('name', 'twitter:title', title);
    meta('name', 'twitter:description', desc);
    headEl('link[rel="canonical"]', function () {
      var l = doc.createElement('link'); l.rel = 'canonical'; return l;
    }).setAttribute('href', url);
    LOCALES.forEach(function (loc) {
      headEl('link[rel="alternate"][hreflang="' + HREFLANG[loc] + '"]', function () {
        var l = doc.createElement('link'); l.rel = 'alternate'; l.setAttribute('hreflang', HREFLANG[loc]); return l;
      }).setAttribute('href', pageUrl(loc, page));
    });
    headEl('link[rel="alternate"][hreflang="x-default"]', function () {
      var l = doc.createElement('link'); l.rel = 'alternate'; l.setAttribute('hreflang', 'x-default'); return l;
    }).setAttribute('href', pageUrl('sr-cyr', page));
  }

  /* ---------------- Početna ---------------- */

  function homeStats() {
    var V = root.VINCA || {};
    var sites = V.sites || [];
    var S = root.VINCA_STATS;
    var k = S && S.kpi ? S.kpi(sites) : { sites: sites.length };
    var cul = V.meta && V.meta.cultures ? Object.keys(V.meta.cultures).length : 0;
    return { sites: k.sites, finds: k.finds, images: k.images, countries: k.countries, cultures: cul };
  }

  function homeCultures() {
    var V = root.VINCA || {};
    var I = root.VINCA_I18N;
    if (!V.meta || !V.meta.cultures) return [];
    var counts = {};
    (V.sites || []).forEach(function (s) { counts[s.culture] = (counts[s.culture] || 0) + 1; });
    return Object.keys(V.meta.cultures).sort(function (a, b) {
      return (V.meta.cultures[a].order || 0) - (V.meta.cultures[b].order || 0);
    }).map(function (k) {
      var cu = V.meta.cultures[k];
      return {
        key: k,
        label: I && I.cultureField ? I.cultureField(k, 'label') : cu.label,
        span: I && I.cultureField ? I.cultureField(k, 'span') : cu.span,
        color: cu.color,
        n: counts[k] || 0
      };
    });
  }

  function renderHome() {
    var wrap = doc.getElementById('homewrap');
    if (!wrap) return;
    var I = root.VINCA_I18N;
    var nf;
    try { nf = new Intl.NumberFormat(I && I.numberLocale ? I.numberLocale() : 'sr-RS'); } catch (e) { nf = null; }
    wrap.innerHTML = homeHtml({
      locale: currentLocale(),
      stats: homeStats(),
      cultures: homeCultures(),
      t: tx,
      tab: function (k) { return I && I.t ? I.t(k) : k; },
      fmt: function (n) { return nf ? nf.format(n) : String(n); }
    });
  }

  function spaGo(e, page) {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || (e.button != null && e.button !== 0)) return;
    var R = root.VINCA_ROUTER;
    if (!R) return;
    e.preventDefault();
    R.setPage(page);
    var stage = doc.getElementById('stage');
    if (stage) stage.scrollTop = 0;
  }

  doc.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('#homewrap [data-page]');
    if (a) { spaGo(e, a.getAttribute('data-page')); return; }
    var c = e.target.closest && e.target.closest('#homewrap [data-culture]');
    if (c && root.VINCA_APP && root.VINCA_APP.showCulture) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      root.VINCA_APP.showCulture(c.getAttribute('data-culture'));
      var stage = doc.getElementById('stage');
      if (stage) stage.scrollTop = 0;
    }
  });

  function onPage(page) {
    doc.body.classList.toggle('page-home', page === 'home');
    doc.body.classList.toggle('page-methodology', page === 'methodology');
    /* Početna i metodologija nemaju filtere: bez bočne trake. */
    doc.body.classList.toggle('no-filters', page === 'home' || page === 'methodology');
    setTimeout(updateHead, 0);
  }

  if (root.VINCA_ROUTER) root.VINCA_ROUTER.onPage(onPage);
  doc.addEventListener('vinca:lang', function () {
    renderHome();
    syncThemeUi();
    setTimeout(updateHead, 0);
  });
  doc.addEventListener('vinca:pismo', function () {
    renderHome();
    syncThemeUi();
    setTimeout(updateHead, 0);
  });

  renderHome();
  syncThemeUi();
  onPage(currentPage());
  /* translit.js se učitava posle ovog fajla, pa prvi prolaz ne može da
   * preslovi atribute (alt, aria-label). Ponovi kad se sve učita. */
  setTimeout(function () { renderHome(); syncThemeUi(); }, 0);
})(typeof window !== 'undefined' ? window : this);
