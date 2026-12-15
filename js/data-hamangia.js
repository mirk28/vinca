/* HAM · Kultura Hamangia
 * Dobrudža, između Dunava i Crnog mora. Jedina kultura ovog kruga u kojoj su
 * figurine redovan grobni inventar, i jedina koja pravi sedeće muške figure.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'ham-001',
  name: 'Cernavodă — Columbia D',
  local: 'Cernavodă',
  culture: 'ham',
  phase: 'Hamangia III',
  from: -5000, to: -4600,
  country: 'Rumunija',
  region: 'Județ Constanța, Dobrudža, kod ušća kanala u Dunav',
  lat: 44.3400, lon: 28.0300,
  conf: 'srednja',
  sitetype: 'nekropola',
  digs: 'Dumitru Berciu i Sebastian Morintz 1954–1961, zaštitna iskopavanja pred izgradnju kanala',
  museum: ['Muzeul Național de Istorie a României, Bucureşti', 'Muzeul de Istorie Națională și Arheologie Constanța'],
  nfig: 30,
  desc: 'Nekropola sa oko četiri stotine grobova, iz koje potiče najpoznatiji pojedinačni predmet evropskog neolita: par figurina poznat kao „Mislilac" i „Sedeća žena", nađen zajedno u jednom grobu 1956. godine. Mislilac sedi na niskom stolčiću sa laktovima na kolenima i licem u rukama; žena sedi na zemlji sa rukom na kolenu. Par je jedini nalaz te vrste u celom neolitskom Balkanu i postao je vizuelni simbol epohe — u Rumuniji je bio i na novčanici od dvesta leja. Za razliku od vinčanske plastike, hamangijska je grobni inventar, statična, bez ornamenta i sa telom svedenim na geometrijske mase.',
  descEn: 'A necropolis with about four hundred graves, from which comes the best-known single object of the European Neolithic: a pair of figurines known as "The Thinker" and "The Sitting Woman," found together in one grave in 1956. The Thinker sits on a low stool with elbows on the knees and face in the hands; the woman sits on the ground with a hand on the knee. The pair is the only find of its kind in the entire Neolithic Balkans and became a visual symbol of the epoch — in Romania it also appeared on the two-hundred-leu banknote. Unlike Vinča plastic art, Hamangia plastic art is grave inventory, static, without ornament, and with the body reduced to geometric masses.',
  finds: [
    {
      fid: 'ham-001-a', title: '„Mislilac" i „Sedeća žena" iz Černavode', type: 'antropomorfna',
      material: 'pečena zemlja', h: 11.5, dating: 'Hamangia III, oko 5000–4600. p.n.e.',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/ham-001/ham-001-mislilac-i-sedeca-zena-iz-cernavode.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_%26_The_Sitting_Woman_of_Cernavoda_img_01.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'ham-001-b', title: '„Mislilac" iz Černavode, pojedinačan snimak', type: 'antropomorfna',
      material: 'pečena zemlja', h: 11.5, dating: 'Hamangia III',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/ham-001/ham-001-mislilac-iz-cernavode-pojedinacan-snimak.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Bucharest_-_The_Thinker_of_Cernavoda_-_img.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'ham-001-c', title: '„Mislilac iz Hamangije", muzejska postavka', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Hamangia III',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/ham-001/ham-001-mislilac-iz-hamangije-muzejska-postavka.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Ganditorul_de_la_Hamangia.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'ham-001-d', title: 'Par figurina, drugi ugao', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Hamangia III',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/ham-001/ham-001-par-figurina-drugi-ugao.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:The_Thinker_%26_The_Sitting_Woman_of_Cernavoda.png',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Berciu, D. 1966. Cultura Hamangia I. Bucureşti: Editura Academiei',
    'Morintz, S. i Berciu, D. 1956. Săpăturile de la Cernavodă. Materiale și Cercetări Arheologice 2',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ],
  wiki: 'https://en.wikipedia.org/wiki/The_Thinker_of_Hamangia'
},

{
  id: 'ham-002',
  name: 'Baia — Hamangia',
  local: 'Baia — Hamangia (Golovița)',
  culture: 'ham',
  phase: 'Hamangia I–III (tipsko nalazište)',
  from: -5250, to: -4600,
  country: 'Rumunija',
  region: 'Județ Tulcea, Dobrudža, uz jezero Golovița',
  lat: 44.7333, lon: 28.6667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Dumitru Berciu i Sebastian Morintz 1950-e',
  museum: ['Institutul de Cercetări Eco-Muzeale, Tulcea'],
  nfig: 25,
  desc: 'Tipsko nalazište po kome kultura nosi ime, na obali dobrudžanskih laguna. Naselje je definisalo osnovnu periodizaciju kulture na četiri faze i dalo prve serije keramike sa urezanim i utisnutim ornamentom, koja je i osnovni argument za anadolsko-egejsko poreklo Hamangije, a ne za balkansko.',
  descEn: 'Type site after which the culture is named, on the shore of the Dobruja lagoons. The settlement defined the basic periodisation of the culture into four phases and yielded the first series of pottery with incised and impressed ornament, which is also the main argument for an Anatolian–Aegean origin of Hamangia, rather than a Balkan one.',
  src: [
    'Berciu, D. 1966. Cultura Hamangia I. Bucureşti: Editura Academiei',
    'Haşotti, P. 1997. Epoca neolitică în Dobrogea. Constanța'
  ]
},

{
  id: 'ham-003',
  name: 'Ceamurlia de Jos',
  local: 'Ceamurlia de Jos',
  culture: 'ham',
  phase: 'Hamangia I–II',
  from: -5250, to: -4800,
  country: 'Rumunija',
  region: 'Județ Tulcea, Dobrudža',
  lat: 44.7500, lon: 28.7833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Dumitru Berciu 1950-e',
  museum: ['Institutul de Cercetări Eco-Muzeale, Tulcea', 'Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 20,
  desc: 'Naselje rane faze kulture, u istom lagunskom pojasu kao tipsko nalazište, sa plastikom koja pokazuje početni oblik hamangijskog tipa: stojeća figura sa rukama svedenim na kratke izraštaje i sa glavom bez izrađenih crta lica. Poređenje sa poznim primercima iz Černavode pokazuje da je sedeća figura razvijeni, a ne izvorni oblik.',
  descEn: 'Settlement of the early phase of the culture, in the same lagoon belt as the type site, with plastic art that shows the initial form of the Hamangia type: a standing figure with arms reduced to short projections and a head without worked facial features. Comparison with late specimens from Cernavodă shows that the seated figure is a developed, not an original, form.',
  src: [
    'Berciu, D. 1966. Cultura Hamangia I. Bucureşti: Editura Academiei',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ]
},

{
  id: 'ham-004',
  name: 'Durankulak — Golemija ostrov',
  local: 'Дуранкулак — Големият остров',
  culture: 'ham',
  phase: 'Hamangia I–IV, pa Varna i Kodžadermen u nadslojevima',
  from: -5250, to: -4300,
  country: 'Bugarska',
  region: 'Oblast Dobrič, Durankulaško jezero, crnomorska obala',
  lat: 43.6833, lon: 28.5333,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Henrieta Todorova 1974–1997',
  museum: ['Regionalen istoričeski muzej Dobrič', 'Arheologičeski muzej Varna', 'NAIM, Sofija'],
  nfig: 150,
  desc: 'Najveće i najbolje istraženo hamangijsko nalazište, sa naseljem na ostrvu u jezeru i sa nekropolom od preko hiljadu dvesta grobova — najvećom praistorijskom nekropolom Evrope. Todorova je ovde istražila neprekinut niz od rane Hamangije do eneolitskih kultura, pa je Durankulak hronološki i tipološki repar za celu istočnu obalu. Za katalog je najvažnije to što je plastika nalažena u grobovima sa poznatim polom i uzrastom pokojnika, pa je jedino ovde moguće pitanje o vezi figurine i pokojnika postaviti statistički, a ne nagađanjem.',
  descEn: 'The largest and best-investigated Hamangia site, with a settlement on an island in the lake and a necropolis of over one thousand two hundred graves — the largest prehistoric necropolis in Europe. Todorova investigated here an unbroken sequence from early Hamangia to Eneolithic cultures, so Durankulak is a chronological and typological benchmark for the entire eastern coast. For the catalogue the most important point is that plastic art was found in graves with known sex and age of the deceased, so only here can the question of the relationship between figurine and deceased be posed statistically, not by conjecture.',
  finds: [
    {
      fid: 'ham-004-a', title: 'Nekropola u Durankulaku', type: 'antropomorfna',
      material: 'nalazište', dating: 'Hamangia I–IV',
      museum: 'Regionalen istoričeski muzej Dobrič',
      img: 'img/ham-004/ham-004-nekropola-u-durankulaku.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Durankulak-nekropol_%28Hamangia%29.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    },
    {
      fid: 'ham-004-b', title: 'Grobni inventar iz Durankulaka', type: 'nakit',
      material: 'kost, školjka spondilus, keramika', dating: 'Hamangia III–IV',
      museum: 'Regionalen istoričeski muzej Dobrič',
      img: 'img/ham-004/ham-004-grobni-inventar-iz-durankulaka.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Durankulak-pogrebaleninventar.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    },
    {
      fid: 'ham-004-c', title: 'Ženska figurina od pečene zemlje', type: 'antropomorfna',
      material: 'pečena zemlja', dating: '4900–4600. p.n.e.',
      museum: 'Arheologičeski muzej Varna', inv: 'Varm53',
      img: 'img/zbr-015/zbr-015-zenska-figurina-od-pecene-zemlje.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Female_figurine%2C_clay%2C_4900-4600_BC%2C_AM_Varna%2C_Varm53.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'ham-004-d', title: 'Ženske figurine od zemlje, slonovače i kosti', type: 'antropomorfna',
      material: 'pečena zemlja, slonovača, kost', dating: '4900–4600. p.n.e.',
      museum: 'Arheologičeski muzej Varna', inv: 'Varm51',
      img: 'img/zbr-015/zbr-015-zenske-figurine-od-zemlje-slonovace-i-kost.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Female_figurines%2C_clay%2C_ivory%2C_bone%2C_4900-4600_BC%2C_AM_Varna%2C_Varm51.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'ham-004-e', title: 'Kamena građevina na Velikom ostrvu', type: 'model-kuce',
      material: 'kamen', dating: 'oko 5500. p.n.e. po podatku uz snimak',
      museum: 'in situ',
      img: 'img/ham-004/ham-004-kamena-gradjevina-na-velikom-ostrvu.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Stone_building_with_two_floors_from_5500_BC._Neolithic_cult_complex_on_the_Big_Island_in_Bulgaria%27s_Durankulak_Lake.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Todorova, H. (ur.) 2002. Durankulak II: Die prähistorischen Gräberfelder. Sofia–Berlin',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija: Nauka i izkustvo',
    'Avramova, M. 2002. Der Schmuck aus den Gräbern von Durankulak. U: Durankulak II'
  ]
},

{
  id: 'ham-005',
  name: 'Istria — Pod',
  local: 'Istria — Pod (kod Histrije)',
  culture: 'ham',
  phase: 'Hamangia II–III',
  from: -5100, to: -4600,
  country: 'Rumunija',
  region: 'Județ Constanța, Dobrudža, uz jezero Sinoe',
  lat: 44.5500, lon: 28.7667,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranja i manja iskopavanja u okviru istraživanja antičke Histrije',
  museum: ['Muzeul Cetatea Histria', 'Muzeul de Istorie Națională și Arheologie Constanța'],
  nfig: 10,
  desc: 'Neolitsko nalazište u neposrednoj blizini antičke Histrije, poznato pretežno iz manjih iskopavanja vođenih uz rad na grčkom gradu. Zbirka je mala, a položaj se navodi opisno, pa je koordinata pretpostavljena. U bazi je zato što pokazuje da je hamangijska naseljenost lagunskog pojasa bila gusta, a ne svedena na tri poznata nalazišta.',
  descEn: 'Neolithic site in the immediate vicinity of ancient Histria, known mainly from smaller excavations conducted alongside work on the Greek city. The assemblage is small, and the position is given descriptively, so the coordinate is assumed. It is in the database because it shows that Hamangia settlement of the lagoon belt was dense, not limited to three known sites.',
  finds: [
    {
      fid: 'ham-005-a', title: 'Hamangijski predmeti u muzeju Histrije', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Hamangia II–III',
      museum: 'Muzeul Cetatea Histria',
      img: 'img/ham-005/ham-005-hamangijski-predmeti-u-muzeju-histrije.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:2006_0814Hamangia_Histria_Museum20060298.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Haşotti, P. 1997. Epoca neolitică în Dobrogea. Constanța',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ]
},

{
  id: 'ham-006',
  name: 'Medgidia — Cocoașă',
  local: 'Medgidia — Cocoașă',
  culture: 'ham',
  phase: 'Hamangia III–IV',
  from: -5000, to: -4500,
  country: 'Rumunija',
  region: 'Județ Constanța, središnja Dobrudža',
  lat: 44.2500, lon: 28.2667,
  conf: 'srednja',
  sitetype: 'nekropola',
  digs: 'Puiu Haşotti i Muzej u Konstanci, 1980-e',
  museum: ['Muzeul de Istorie Națională și Arheologie Constanța'],
  nfig: 20,
  desc: 'Nekropola pozne faze kulture, sa figurinama u grobovima, u središnjoj Dobrudži gde je Hamangija najgušće naseljena. Nalazište je jedno od retkih iskopanih posle Bercijuove generacije, pa je dokumentacija bolja i podaci o kontekstu upotrebljivi za poređenje sa Durankulakom.',
  descEn: 'Necropolis of the late phase of the culture, with figurines in the graves, in central Dobruja where Hamangia is most densely settled. The site is one of the few excavated after Berciu\'s generation, so the documentation is better and contextual data are usable for comparison with Durankulak.',
  src: [
    'Haşotti, P. 1997. Epoca neolitică în Dobrogea. Constanța',
    'Haşotti, P. 1988. Consideraţii asupra culturii Hamangia. Pontica 21–22'
  ]
},

{
  id: 'ham-007',
  name: 'Techirghiol',
  local: 'Techirghiol',
  culture: 'ham',
  phase: 'Hamangia I–II',
  from: -5250, to: -4800,
  country: 'Rumunija',
  region: 'Județ Constanța, uz jezero Tekirgjol, crnomorska obala',
  lat: 44.0500, lon: 28.6000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Dumitru Berciu i Sebastian Morintz 1950-e; kasnija zaštitna iskopavanja',
  museum: ['Muzeul de Istorie Națională și Arheologie Constanța'],
  nfig: 15,
  desc: 'Rano-hamangijsko naselje na obali slanog jezera, sa keramikom koja je jedan od glavnih argumenata za vezu Hamangije sa anadolskim krugom. Plastike je malo i pripada najstarijem tipu — stojeća figura bez izrađenog lica. Deo nalazišta je odnela erozija obale.',
  descEn: 'Early Hamangia settlement on the shore of a salt lake, with pottery that is one of the main arguments for the link between Hamangia and the Anatolian circle. There is little plastic art and it belongs to the oldest type — a standing figure without a worked face. Part of the site has been lost to shoreline erosion.',
  src: [
    'Berciu, D. 1966. Cultura Hamangia I. Bucureşti: Editura Academiei',
    'Haşotti, P. 1997. Epoca neolitică în Dobrogea. Constanța'
  ]
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */

{
  id: 'ham-008',
  name: 'Cheia — Vatra satului',
  local: 'Cheia, Vatra satului',
  culture: 'ham',
  phase: 'Hamangia III',
  from: -5200, to: -4800,
  country: 'Rumunija',
  region: 'Județ Constanța, opština Grădina, klisure Cheile Dobrogei, središnja Dobrudža',
  lat: 44.5125, lon: 28.4328,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Valentina Voinea (Muzeul de Istorie Națională și Arheologie Constanța) sa Georgeom Neaguom, sistematski od 2001; izveštaji i za 2016. i 2022.',
  digsEn: 'Valentina Voinea (Museum of National History and Archaeology, Constanța) with George Neagu, systematically since 2001; reports also for 2016 and 2022.',
  museum: ['Muzeul de Istorie Națională și Arheologie Constanța'],
  nfig: 0,
  desc: 'Hamangijsko naselje u samom selu Cheia, u krečnjačkim klisurama središnje Dobrudže, danas najbolje dokumentovano naselje ove kulture u Rumuniji. Iskopano je oko 750 kvadratnih metara, sa kućama i jamama u četiri uzastopna naseljavanja, sva iz faze Hamangia III; rasprostiranje nalaza ukazuje na površinu od oko sedam hektara. Radiokarbonski datumi stavljaju početak u 53–51. vek, a mlađu etapu u 50–48. vek p.n.e., što je i oslonac za novo datovanje Berciuovih naselja kod Baje (v. ham-002, ham-003). Odavde je najveći arheozoološki uzorak kulture i uvezena keramika Boian. Broj figurina u proverenim izveštajima nije naveden. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Hamangia settlement within the village of Cheia itself, in the limestone gorges of central Dobruja, today the best-documented settlement of this culture in Romania. About 750 square metres have been excavated, with houses and pits in four successive occupations, all of the Hamangia III phase; the spread of finds indicates an area of about seven hectares. Radiocarbon dates put the start in the 53rd–51st centuries and the younger stage in the 50th–48th centuries BCE, which also underpins the new dating of Berciu\'s settlements near Baia (see ham-002, ham-003). The largest archaeozoological sample of the culture and imported Boian pottery come from here. The number of figurines is not given in the reports checked. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Voinea, V. i Neagu, G. 2008. Izveštaj o istraživanjima hamangijskog naselja u Cheii, kampanje 2004–2008. Pontica 41 (naslov naveden opisno)',
    'Cronica Cercetărilor Arheologice din România — izveštaji za Cheia, punct Vatra satului (kampanje 2007, 2016, 2022). cIMeC, București',
    'Carozza, L., Micu, C. i dr. 2020. Pour une relecture des collections archéologiques néolithiques et chalcolithiques dans la zone de Hamangia-Baia: nouvelles données chronologiques relatives aux recherches conduites par Dumitru Berciu. Cercetări Arheologice XXVII',
    'Haşotti, P. 1997. Epoca neolitică în Dobrogea. Constanța'
  ]
},

{
  id: 'ham-009',
  name: 'Mangalia — naselje i nekropola',
  local: 'Mangalia',
  culture: 'ham',
  phase: 'pozna Hamangia (III–IV)',
  from: -4900, to: -4500,
  country: 'Rumunija',
  region: 'Județ Constanța, južna Dobrudža, uz Mangalijsko jezero, crnomorska obala',
  lat: 43.817, lon: 28.583,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Nekropola poznata od 1960-ih (Berciu je navodi 1967); naselje u četvrti „Dobrogea I“ jugozapadno od grada istraživali Ion Pâslaru i Sorin Colesniuc 2006–2007.',
  digsEn: 'Cemetery known since the 1960s (cited by Berciu in 1967); the settlement in the "Dobrogea I" quarter south-west of the town was investigated by Ion Pâslaru and Sorin Colesniuc in 2006–2007.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Hamangijski nalazi na području antičkog Kalatisa: nekropola koju Berciu navodi uz Cernavodu (v. ham-001) i Limanu kao jedno od tri tada poznata groblja kulture, sa masivnim narukvicama kakve su nađene i u Cernavodi, i naselje otkriveno 2006. pri gradnji stambene četvrti kod jezera. U naselju su istražena staništa i poluzemunice, sa keramikom, kremenom industrijom i figurinama najmlađe etape kulture. Drugo naselje zabeleženo je 2007. kod manastira na levoj obali jezera Tatlageac, pa autori računaju sa najmanje tri neolitska nalazišta oko Mangalije. Broj figurina nije objavljen u proverenom sažetku. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Hamangia finds in the area of ancient Callatis: a cemetery which Berciu cites with Cernavodă (see ham-001) and Limanu as one of the three cemeteries of the culture then known, with massive bracelets like those found at Cernavodă, and a settlement discovered in 2006 during construction of a residential quarter by the lake. Dwellings and sunken huts were investigated in the settlement, with pottery, a flint industry and figurines of the latest stage of the culture. A second settlement was recorded in 2007 near the monastery on the left bank of Lake Tatlageac, so the authors reckon with at least three Neolithic sites around Mangalia. The number of figurines is not published in the abstract checked. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Pâslaru, I. i Colesniuc, S. 2007. Noi date despre aşezarea culturii Hamangia din zona Mangaliei. Materiale şi Cercetări Arheologice s.n. 3',
    'Berciu, D. 1967. La civilisation néolithique de Hamangia dans le cadre de l\'horizon «cardial» oriental et méditerranéen. Bulletin de la Société Royale Belge d\'Anthropologie et de Préhistoire 78',
    'Haşotti, P. 1997. Epoca neolitică în Dobrogea. Constanța'
  ]
},

{
  id: 'ham-010',
  name: 'Limanu',
  local: 'Limanu',
  culture: 'ham',
  phase: 'Hamangia III',
  from: -5000, to: -4600,
  country: 'Rumunija',
  region: 'Județ Constanța, južna Dobrudža, uz Mangalijsko jezero',
  lat: 43.7989, lon: 28.5281,
  conf: 'srednja',
  sitetype: 'nekropola',
  digs: 'Iskopavanja 1960-ih; u literaturi se kao objavljivači navode V. Volschi i M. Irimia (1968) i D. Galbenu (1970) — ti podaci nisu provereni u ovom pregledu.',
  digsEn: 'Excavations in the 1960s; the literature names V. Volschi and M. Irimia (1968) and D. Galbenu (1970) as publishers — these data were not verified in this review.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Nekropola i naselje kod sela Limanu, severoistočno od nasipa na Mangalijskom jezeru, jedno od tri hamangijska groblja koja Berciu navodi 1967, uz Cernavodu (v. ham-001) i Mangaliju. Zajedno sa Durankulakom (v. ham-004) to su nalazišta po kojima je poznat pogrebni obred faze Hamangia III. Limanu je i na Berciuovoj karti rasprostiranja kulture jedna od četiri ucrtane tačke, kao njen južni oslonac na rumunskoj obali. Broj figurina u proverenim izvorima nije naveden. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Cemetery and settlement near the village of Limanu, north-east of the dam on Lake Mangalia, one of the three Hamangia cemeteries cited by Berciu in 1967, with Cernavodă (see ham-001) and Mangalia. Together with Durankulak (see ham-004) these are the sites from which the burial rite of the Hamangia III phase is known. On Berciu\'s distribution map of the culture Limanu is one of the four plotted points, its southern anchor on the Romanian coast. The number of figurines is not given in the sources checked. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Berciu, D. 1967. La civilisation néolithique de Hamangia dans le cadre de l\'horizon «cardial» oriental et méditerranéen. Bulletin de la Société Royale Belge d\'Anthropologie et de Préhistoire 78',
    'Berciu, D. 1966. Cultura Hamangia I. Bucureşti: Editura Academiei',
    'Haşotti, P. 1997. Epoca neolitică în Dobrogea. Constanța'
  ]
}
);
