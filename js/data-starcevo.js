/* STA · Starčevo–Körös–Criș
 * Prvi neolit centralnog Balkana i Panonije, neposredni prethodnik vinčanske
 * kulture. Plastike je mnogo manje nego u vinčanskoj i tipološki je drugačija —
 * upravo zato je ovaj sloj u katalogu neophodan.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'sta-001',
  name: 'Starčevo — Grad',
  local: 'Старчево — Град',
  culture: 'sta',
  phase: 'Starčevo I–IV (tipsko nalazište)',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Pančevo, Starčevo na levoj obali Dunava',
  lat: 44.8216, lon: 20.6874,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Miodrag Grbić 1928; Vladimir Fewkes, Hetty Goldman i Robert Ehrich 1931–1932 (harvardsko-jugoslovenska ekspedicija)',
  museum: ['Narodni muzej u Beogradu', 'Narodni muzej Pančevo', 'Peabody Museum, Harvard'],
  nfig: 20,
  desc: 'Tipsko nalazište najstarije neolitske kulture centralnog Balkana, iskopano u jednoj od prvih međunarodnih arheoloških ekspedicija u Srbiji. Naselje se sastojalo od zemunica i plitkih objekata, bez nagomilanog kulturnog sloja kakav ima Vinča — što je i osnovna razlika između dve kulture i u načinu života. Plastike je vrlo malo i ona je stubasta, bez izrađenog lica; mnogo su češći žrtvenici na četiri noge, oblik koji je vinčanska kultura nasledila i zadržala. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor nalazišta na dunavskoj terasi, severno od sela.',
  descEn: 'Type site of the earliest Neolithic culture of the central Balkans, excavated in one of the first international archaeological expeditions in Serbia. The settlement consisted of pit-houses and shallow structures, without the accumulated cultural layer that Vinča has — which is also the basic difference between the two cultures in way of life. There is very little plastic art, and it is columnar, without a modelled face; far more common are four-legged altars, a form that the Vinča culture inherited and retained. The coordinate is from the register of immovable cultural property and shows the protected area of the site on the Danube terrace, north of the village.',
  finds: [
    {
      fid: 'sta-001-a', title: 'Arheološko nalazište Starčevo — Grad', type: 'antropomorfna',
      material: 'nalazište', dating: 'Starčevo I–IV',
      museum: 'in situ',
      img: 'img/sta-001/sta-001-arheolosko-nalaziste-starcevo-grad.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Arheolo%C5%A1ko_nalazi%C5%A1te_Star%C4%8Devo_01.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'sta-001-b', title: 'Starčevačka keramika i plastika', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Starčevo II–III',
      museum: 'Narodni muzej Pančevo',
      img: 'img/sta-001/sta-001-starcevacka-keramika-i-plastika.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Star%C4%8Devo1.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Fewkes, V. J., Goldman, H. i Ehrich, R. W. 1933. Excavations at Starčevo. Bulletin of the American School of Prehistoric Research 9',
    'Arandjelović-Garašanin, D. 1954. Starčevačka kultura. Ljubljana',
    'Grbić, M. 1929. Starčevo, praistorijsko naselje. Beograd',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Старчево (запис 116232)'
  ],
  wiki: 'https://sr.wikipedia.org/wiki/Старчевачка_култура'
},

{
  id: 'sta-002',
  name: 'Donja Branjevina',
  local: 'Доња Брањевина',
  culture: 'sta',
  phase: 'Starčevo I–III',
  from: -6100, to: -5500,
  country: 'Srbija',
  region: 'Zapadnobački okrug, Deronje kod Odžaka, Bačka',
  lat: 45.4333, lon: 19.2833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Sergej Karmanski 1965–1998',
  museum: ['Gradski muzej Odžaci', 'Narodni muzej u Beogradu'],
  nfig: 60,
  desc: 'Nalazište sa neobično bogatom ranoneolitskom plastikom za starčevački krug, uključujući i figurinu poznatu kao „Crvenokosa boginja" — jedan od najstarijih primeraka ljudske predstave sa sačuvanim ostacima crvene boje na glavi. Karmanski je nalazište kopao trideset tri godine, uglavnom sam, i objavio ga u nizu kataloga; dokumentacija je zato nejednaka, ali zbirka je izuzetno velika za tu fazu.',
  descEn: 'Site with unusually rich Early Neolithic plastic art for the Starčevo circle, including the figurine known as the “Red-haired Goddess” — one of the earliest examples of a human representation with preserved traces of red paint on the head. Karmanski dug the site for thirty-three years, mostly alone, and published it in a series of catalogues; the documentation is therefore uneven, but the collection is exceptionally large for that phase.',
  finds: [
    {
      fid: 'sta-002-a', title: '„Crvenokosa boginja" — antropomorfna figurina', type: 'antropomorfna',
      material: 'pečena zemlja sa ostacima crvene boje', h: 7, dating: 'Starčevo II, oko 5800. p.n.e.',
      museum: 'Gradski muzej Odžaci',
      credit: 'Gradski muzej Odžaci', license: 'zaštićeno',
      srcUrl: 'https://sr.wikipedia.org/wiki/Доња_Брањевина'
    }
  ],
  src: [
    'Karmanski, S. 2005. Donja Branjevina: a Neolithic Settlement near Deronje. Trieste: Società per la Preistoria',
    'Karmanski, S. 1979. Donja Branjevina. Odžaci'
  ]
},

{
  id: 'sta-003',
  name: 'Golokut — Vizić',
  local: 'Голокут — Визић',
  culture: 'sta',
  phase: 'Starčevo III–IV',
  from: -5700, to: -5300,
  country: 'Srbija',
  region: 'Južnobački okrug, Vizić, Fruška gora',
  lat: 45.2333, lon: 19.4167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Lidija Petrović i Muzej Vojvodine, 1970-e i 1980-e',
  museum: ['Muzej Vojvodine, Novi Sad'],
  nfig: 25,
  desc: 'Naselje na južnim obroncima Fruške gore, jedno od najbolje istraženih pozno-starčevačkih nalazišta u Vojvodini, sa dobro dokumentovanim objektima i zbirkom plastike. Za katalog je važno zato što pripada završnoj fazi starčevačke kulture — dakle vremenu neposredno pre pojave vinčanske — pa daje uporednu građu za pitanje da li između dve plastike postoji prelaz.',
  descEn: 'Settlement on the southern slopes of Fruška Gora, one of the best-investigated Late Starčevo sites in Vojvodina, with well-documented structures and a plastic-art collection. It matters for the catalogue because it belongs to the final phase of the Starčevo culture — that is, the time immediately before the appearance of Vinča — and so provides comparative material for the question of whether there is a transition between the two plastic traditions.',
  src: [
    'Petrović, J. 1984. Naselje starčevačke kulture na Golokutu. Rad vojvođanskih muzeja 28',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'sta-004',
  name: 'Blagotin — Poljna',
  local: 'Благотин — Пољна',
  culture: 'sta',
  phase: 'Starčevo I–II',
  from: -6100, to: -5700,
  country: 'Srbija',
  region: 'Rasinski okrug, Poljna kod Trstenika, Zapadno Pomoravlje',
  lat: 43.7833, lon: 20.9833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Svetozar Stanković i Jasna Vuković 1989–1999',
  museum: ['Arheološka zbirka Filozofskog fakulteta u Beogradu', 'Narodni muzej Kruševac'],
  nfig: 30,
  desc: 'Jedno od najranije datovanih neolitskih naselja u centralnoj Srbiji, sa nizom zemunica i sa zbirkom rane starčevačke plastike. Nalazište je važno zato što je iskopavano savremenom metodologijom u vreme kada je za rani neolit Srbije to bilo retko, pa su konteksti nalaza plastike dokumentovani. Zbirka sadrži i nekoliko zoomorfnih figurina i žrtvenika.',
  descEn: 'One of the earliest-dated Neolithic settlements in central Serbia, with a series of pit-houses and with a collection of early Starčevo plastic art. The site matters because it was excavated with contemporary methodology at a time when that was rare for the Early Neolithic of Serbia, so the contexts of the plastic finds are documented. The collection also includes several zoomorphic figurines and altars.',
  src: [
    'Stanković, S. 1992. Blagotin — rezultati istraživanja. Glasnik Srpskog arheološkog društva 8',
    'Nikolić, D. (ur.) 2004. Neolit centralnog Balkana. Beograd: Narodni muzej'
  ]
},

{
  id: 'sta-005',
  name: 'Svinjarička Čuka',
  local: 'Свињаричка Чука',
  culture: 'sta',
  phase: 'Starčevo I–III (Proto-Starčevo)',
  from: -6200, to: -5500,
  country: 'Srbija',
  region: 'Jablanički okrug, Lebane, dolina Jablanice',
  lat: 42.9167, lon: 21.5667,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Barbara Horejs (Austrijski arheološki institut) i Aleksandar Bulatović, od 2018.',
  museum: ['Narodni muzej Leskovac', 'Institut za arheologiju, Beograd'],
  nfig: 15,
  desc: 'Nalazište koje se trenutno kopa u srpsko-austrijskom projektu, sa ciljem da se razjasni najranija faza neolita na južnom Balkanu i put kojim je poljodelstvo stiglo iz Anatolije. Dobijena je serija radiokarbonskih datuma iz najstarijih slojeva i pronađena rana plastika, uključujući i privesak u obliku žabe. Zbirka je mala ali dobro datovana, što je za rani neolit vrednije od velike a nedatovane.',
  descEn: 'Site currently being excavated in a Serbian–Austrian project, aimed at clarifying the earliest Neolithic phase in the southern Balkans and the route by which farming arrived from Anatolia. A series of radiocarbon dates from the oldest layers has been obtained, and early plastic art found, including a frog-shaped pendant. The collection is small but well dated, which for the Early Neolithic is more valuable than a large but undated one.',
  finds: [
    {
      fid: 'sta-005-a', title: 'Neolitska antropomorfna figurina', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'rani neolit, starčevački krug',
      museum: 'Narodni muzej Leskovac',
      img: 'img/sta-005/sta-005-neolitska-antropomorfna-figurina.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Svinjari%C4%8Dka_%C4%8Cuka_-_Neolithic_Anthropomorphic_Figurine_-_Photo_F._Ostmann.png',
      credit: 'F. Ostmann / Austrijski arheološki institut', license: 'CC BY-SA'
    },
    {
      fid: 'sta-005-b', title: 'Privesak u obliku žabe', type: 'zoomorfna',
      material: 'kamen', dating: 'rani neolit, starčevački krug',
      museum: 'Narodni muzej Leskovac',
      img: 'img/sta-005/sta-005-privesak-u-obliku-zabe.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Svinjari%C4%8Dka_%C4%8Cuka_-_Neolithic_%C5%BDaba_pendant_-_Photo_F._Ostmann.jpg',
      credit: 'F. Ostmann / Austrijski arheološki institut', license: 'CC BY-SA'
    }
  ],
  src: [
    'Horejs, B. i Bulatović, A. 2019. New insights into the Early Neolithic of the Central Balkans: Svinjarička Čuka. Archaeologia Austriaca 103',
    'Bulatović, A. i dr. 2021. The Early Neolithic sequence at Svinjarička Čuka. Documenta Praehistorica'
  ]
},

{
  id: 'sta-006',
  name: 'Konarevo — Crkvine',
  local: 'Конарево — Црквине',
  culture: 'sta',
  phase: 'Starčevo II–III',
  from: -5900, to: -5500,
  country: 'Srbija',
  region: 'Raški okrug, Konarevo kod Kraljeva, dolina Ibra',
  lat: 43.6667, lon: 20.6167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Narodni muzej Kraljevo, zaštitna iskopavanja',
  museum: ['Narodni muzej Kraljevo'],
  nfig: 12,
  desc: 'Rano-neolitsko naselje u Ibarskoj dolini, u istom mikroregionu kao vinčansko Divlje polje (v. vin-019), pa dva nalazišta zajedno pokazuju smenu kultura na istom prostoru. Zbirka je mala, ali sadrži dobro sačuvanu zoomorfnu figurinu, tip predmeta koji je u starčevačkoj kulturi češći od antropomorfnog.',
  descEn: 'Early Neolithic settlement in the Ibar valley, in the same microregion as the Vinča site Divlje polje (see vin-019), so the two sites together show the succession of cultures in the same space. The collection is small, but it includes a well-preserved zoomorphic figurine, a type of object more common in the Starčevo culture than the anthropomorphic.',
  finds: [
    {
      fid: 'sta-006-a', title: 'Zoomorfna figurina iz Konareva', type: 'zoomorfna',
      material: 'pečena zemlja', dating: 'stariji neolit, starčevačka kultura',
      museum: 'Narodni muzej Kraljevo', inv: 'A 912',
      img: 'img/sta-006/sta-006-zoomorfna-figurina-iz-konareva.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Zoomorfna-figurina-stariji-neolit-Starcevacka-kultura-Crkvine-u-Konarevu-kod-Kraljeva-Arheoloska-zbirka-Narodnog-muzeja-Kraljevo-A-912-300x223.jpg',
      credit: 'Narodni muzej Kraljevo / Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Bogosavljević-Petrović, V. 1992. Neolitska naselja na području Kraljeva. Novopazarski zbornik 16',
    'Arheološka zbirka Narodnog muzeja Kraljevo, katalog stalne postavke'
  ]
},

{
  id: 'sta-007',
  name: 'Šabac — Jela',
  local: 'Шабац — Јела',
  culture: 'sta',
  phase: 'Starčevo III–IV',
  from: -5700, to: -5300,
  country: 'Srbija',
  region: 'Mačvanski okrug, Šabac, desna obala Save',
  lat: 44.7500, lon: 19.6833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja, Narodni muzej Šabac i Republički zavod, 1970-e i 1980-e',
  museum: ['Narodni muzej Šabac'],
  nfig: 15,
  desc: 'Naselje u Mačvi, na prostoru gde je neolitskih nalazišta poznato malo. Zbirka sadrži starčevačku keramiku sa slikanim ornamentom i malobrojnu plastiku. Nalazište je delom uništeno savremenom izgradnjom i eksploatacijom peska.',
  descEn: 'Settlement in Mačva, in an area where few Neolithic sites are known. The collection includes Starčevo pottery with painted ornament and sparse plastic art. The site has been partly destroyed by modern construction and sand extraction.',
  src: [
    'Trbuhović, V. i Vasiljević, M. 1983. Najstarije zemljoradničke kulture u Podrinju. Šabac',
    'Arandjelović-Garašanin, D. 1954. Starčevačka kultura. Ljubljana'
  ]
},

{
  id: 'sta-008',
  name: 'Nosa — Biserna obala',
  local: 'Носа — Бисерна обала',
  culture: 'sta',
  phase: 'Körös (istočna varijanta starčevačkog kompleksa)',
  from: -6000, to: -5500,
  country: 'Srbija',
  region: 'Severnobački okrug, Subotica, uz Ludoško jezero',
  lat: 46.0833, lon: 19.6167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Gradski muzej Subotica, 1950-e i 1960-e',
  museum: ['Gradski muzej Subotica'],
  nfig: 8,
  desc: 'Nalazište na severu Bačke koje pripada körös varijanti starčevačkog kompleksa, dakle onom delu koji se nastavlja u Mađarsku. Zbirka je mala, ali položaj je važan: ovde se vidi kako se ista kultura pod drugim imenom nastavlja preko današnje granice, što je i razlog da se u ovom katalogu vodi kao jedna celina Starčevo–Körös–Criș.',
  descEn: 'Site in northern Bačka that belongs to the Körös variant of the Starčevo complex, that is, to the part that continues into Hungary. The collection is small, but the position matters: here one sees how the same culture under another name continues across today’s border, which is also why this catalogue treats Starčevo–Körös–Criș as one whole.',
  src: [
    'Szekeres, L. 1967. Praistorijska nalazišta u okolini Subotice. Subotica',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'sta-009',
  name: 'Méhtelek — Nádas',
  local: 'Méhtelek — Nádas',
  culture: 'sta',
  phase: 'Körös, najranija faza',
  from: -6000, to: -5600,
  country: 'Mađarska',
  region: 'Županija Szabolcs-Szatmár-Bereg, gornje Potisje',
  lat: 47.9000, lon: 22.6667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nándor Kalicz i János Makkay 1970-ih',
  museum: ['Jósa András Múzeum, Nyíregyháza', 'Magyar Nemzeti Múzeum, Budapest'],
  nfig: 40,
  desc: 'Najsevernije nalazište körös kulture i, za rani neolit Karpatskog basena, neobično bogato plastikom: nađeno je više desetina figurina, što je za taj horizont izuzetak. Nalazište je zato ključni argument protiv pretpostavke da rani neolit uopšte ne poznaje razvijenu plastiku — poznaje je, ali retko i neravnomerno.',
  descEn: 'The northernmost site of the Körös culture and, for the Early Neolithic of the Carpathian Basin, unusually rich in plastic art: several dozen figurines were found, which is exceptional for that horizon. The site is therefore a key argument against the assumption that the Early Neolithic does not know developed plastic art at all — it does, but rarely and unevenly.',
  src: [
    'Kalicz, N. i Makkay, J. 1977. Die Linienbandkeramik in der Großen Ungarischen Tiefebene. Budapest',
    'Makkay, J. 2007. The Excavations of the Early Neolithic Sites of the Körös Culture in the Körös Valley. Trieste'
  ]
},

{
  id: 'sta-010',
  name: 'Endrőd 119',
  local: 'Endrőd 119',
  culture: 'sta',
  phase: 'Körös',
  from: -5900, to: -5500,
  country: 'Mađarska',
  region: 'Županija Békés, dolina Körösa',
  lat: 46.9333, lon: 20.7833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Katalin Hegedűs i János Makkay 1970-e i 1980-e',
  museum: ['Munkácsy Mihály Múzeum, Békéscsaba'],
  nfig: 35,
  desc: 'Naselje u dolini Körösa sa značajnom zbirkom rane plastike, obrađenom u okviru šireg programa istraživanja körös kulture. Uz antropomorfne figurine nađeni su i zoomorfni sudovi i žrtvenici, pa nalazište dobro pokazuje da je repertoar ranog neolita drugačiji, a ne samo manji od kasnijeg.',
  descEn: 'Settlement in the Körös valley with a substantial collection of early plastic art, studied within a broader research programme on the Körös culture. Alongside anthropomorphic figurines, zoomorphic vessels and altars were also found, so the site shows well that the Early Neolithic repertoire is different, not merely smaller than the later one.',
  src: [
    'Makkay, J. 2007. The Excavations of the Early Neolithic Sites of the Körös Culture in the Körös Valley. Trieste',
    'Hegedűs, K. 1982–1983. The settlement of the Neolithic Szakálhát group at Csanytelek. A Móra Ferenc Múzeum Évkönyve'
  ]
},

{
  id: 'sta-011',
  name: 'Gura Baciului',
  local: 'Gura Baciului',
  culture: 'sta',
  phase: 'Criș I (Precriș), najstariji neolit Erdelja',
  from: -6100, to: -5600,
  country: 'Rumunija',
  region: 'Județ Cluj, dolina Someșa',
  lat: 46.7833, lon: 23.5000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nicolae Vlassa 1960-ih; Gheorghe Lazarovici i Zoia Maxim 1990-ih',
  museum: ['Muzeul Național de Istorie a Transilvaniei, Cluj'],
  nfig: 25,
  desc: 'Najstarije neolitsko naselje u Erdelju i jedno od najranijih u celoj Rumuniji, sa slojevima koji definišu početnu fazu criș kulture. Nađene su i kamene glave-figurine neobičnog tipa, koje se dovode u vezu sa anadolskim i tesalskim paralelama, pa nalazište stoji u središtu rasprave o putu neolitizacije Karpatskog basena.',
  descEn: 'The earliest Neolithic settlement in Transylvania and one of the earliest in all of Romania, with layers that define the initial phase of the Criș culture. Stone head-figurines of an unusual type were also found, linked with Anatolian and Thessalian parallels, so the site stands at the centre of debate on the route of neolithisation of the Carpathian Basin.',
  src: [
    'Lazarovici, Gh. i Maxim, Z. 1995. Gura Baciului: monografie arheologică. Cluj-Napoca',
    'Vlassa, N. 1972. Cea mai veche fază a complexului cultural Starčevo-Criș. Acta Musei Napocensis 9'
  ]
},

{
  id: 'sta-012',
  name: 'Cârcea — Hanuri',
  local: 'Cârcea — Hanuri',
  culture: 'sta',
  phase: 'Criș I–II',
  from: -6100, to: -5600,
  country: 'Rumunija',
  region: 'Județ Dolj, Oltenija',
  lat: 44.2833, lon: 23.9167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Marin Nica 1970-e i 1980-e',
  museum: ['Muzeul Olteniei, Craiova'],
  nfig: 30,
  desc: 'Rano-neolitsko naselje u Olteniji, jedno od najstarijih u južnoj Rumuniji, sa zbirkom plastike koja pokazuje jasne veze sa tesalskim protosesklo krugom. Nica je nalazište koristio za definisanje najranije faze criș kulture u ovom delu Podunavlja.',
  descEn: 'Early Neolithic settlement in Oltenia, one of the oldest in southern Romania, with a plastic-art collection that shows clear links with the Thessalian Protosesklo circle. Nica used the site to define the earliest Criș phase in this part of the Danube region.',
  src: [
    'Nica, M. 1977. Cârcea, cea mai veche așezare neolitică de la sud de Carpați. Studii și Cercetări de Istorie Veche 28',
    'Ursulescu, N. 1984. Evoluția culturii Starčevo-Criș pe teritoriul Moldovei. Suceava'
  ]
},

{
  id: 'sta-013',
  name: 'Trestiana',
  local: 'Trestiana',
  culture: 'sta',
  phase: 'Criș III–IV',
  from: -5800, to: -5400,
  country: 'Rumunija',
  region: 'Județ Vaslui, Moldavija',
  lat: 46.4667, lon: 27.6000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Eugenia Popușoi 1970-e i 1980-e',
  museum: ['Muzeul „Vasile Pârvan", Bârlad'],
  nfig: 40,
  desc: 'Naselje u rumunskoj Moldaviji sa velikom zbirkom criș plastike, među najbogatijim za tu kulturu, i sa dobro dokumentovanim objektima. Za katalog je važno kao istočna granica starčevačkog kompleksa: odavde dalje na istok neolit ide drugim putem, ka onome što će postati Cucuteni–Tripolje.',
  descEn: 'Settlement in Romanian Moldova with a large collection of Criș plastic art, among the richest for that culture, and with well-documented structures. For the catalogue it matters as the eastern boundary of the Starčevo complex: from here further east the Neolithic takes another path, toward what will become Cucuteni–Tripolye.',
  src: [
    'Popușoi, E. 2005. Trestiana — monografie arheologică. Bârlad',
    'Ursulescu, N. 1984. Evoluția culturii Starčevo-Criș pe teritoriul Moldovei. Suceava'
  ]
},

{
  id: 'sta-014',
  name: 'Obre I — Raskršće',
  local: 'Обре I — Раскршће',
  culture: 'sta',
  phase: 'Starčevo-Impresso i kakanjska faza',
  from: -6000, to: -5300,
  country: 'Bosna i Hercegovina',
  region: 'Kakanj, dolina Bosne, centralna Bosna',
  lat: 43.9500, lon: 18.0333,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Alojz Benac i Marija Gimbutas 1963–1968 (jugoslovensko-američki projekat)',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 20,
  desc: 'Rano-neolitski deo dvojnog nalazišta Obre, na kome je istražen prelaz od starčevačko-impresso horizonta ka kakanjskoj fazi; mlađi deo, Obre II, pripada butmirskoj kulturi (v. but-002). Time je Obre jedno od retkih mesta gde se u istom mikroregionu vidi ceo neolitski niz centralne Bosne. Rana plastika je malobrojna i stubasta, sasvim različita od butmirske koja će doći kasnije.',
  descEn: 'Early Neolithic part of the twin site Obre, where the transition from the Starčevo–Impresso horizon to the Kakanj phase was investigated; the later part, Obre II, belongs to the Butmir culture (see but-002). Obre is thus one of the rare places where the entire Neolithic sequence of central Bosnia is visible in the same microregion. The early plastic art is sparse and columnar, quite different from the Butmir art that would come later.',
  src: [
    'Benac, A. 1973. Obre I i Obre II. Glasnik Zemaljskog muzeja 26–27',
    'Gimbutas, M. 1974. Obre, Yugoslavia: two Neolithic sites. Archaeology 27'
  ]
},

{
  id: 'sta-015',
  name: 'Galovo — Slavonski Brod',
  local: 'Галово — Славонски Брод',
  culture: 'sta',
  phase: 'Starčevo, linearna faza',
  from: -5800, to: -5400,
  country: 'Hrvatska',
  region: 'Brodsko-posavska županija, Slavonija, dolina Save',
  lat: 45.1500, lon: 18.0167,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Kornelija Minichreiter, Institut za arheologiju Zagreb, od 1997.',
  museum: ['Muzej Brodskog Posavlja, Slavonski Brod', 'Institut za arheologiju, Zagreb'],
  nfig: 25,
  desc: 'Najbolje istraženo starčevačko naselje u Hrvatskoj, iskopavano sistematski dve decenije, sa dokumentovanim zemunicama, radnim prostorima i ogradnim jarkom. Objavljena je i plastika, u kontekstu, i time je za slavonski deo starčevačke kulture dobijena uporediva građa. Nalazište pokriva zapadni domet kompleksa.',
  descEn: 'The best-investigated Starčevo settlement in Croatia, excavated systematically for two decades, with documented pit-houses, work areas and an enclosure ditch. The plastic art has also been published, in context, and thus comparable material has been obtained for the Slavonian part of the Starčevo culture. The site covers the western reach of the complex.',
  src: [
    'Minichreiter, K. 2007. Slavonski Brod, Galovo — deset godina arheoloških istraživanja. Zagreb: Institut za arheologiju',
    'Minichreiter, K. 1992. Starčevačka kultura u sjevernoj Hrvatskoj. Zagreb'
  ]
},

{
  id: 'sta-016',
  name: 'Anzabegovo',
  local: 'Анзабегово / Amzabegovo',
  culture: 'sta',
  phase: 'Anzabegovo–Vršnik I–IV',
  from: -6100, to: -5300,
  country: 'Severna Makedonija',
  region: 'Sveti Nikole, Ovče polje, dolina Vardara',
  lat: 41.7833, lon: 21.9167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Milutin Garašanin 1960; Marija Gimbutas i Milutin Garašanin 1969–1970',
  museum: ['Arheološki muzej na Makedonija, Skopje', 'UCLA, studijska zbirka'],
  nfig: 70,
  desc: 'Tipsko nalazište Anzabegovo–Vršnik grupe, ranog neolita Makedonije, i jedno od najranije datovanih neolitskih naselja na Balkanu. Grupa je u ovom katalogu vođena u okviru starčevačkog kompleksa jer sa njim deli osnovni repertoar, ali se od njega razlikuje slikanom keramikom bliskom tesalskoj. Plastika je brojnija nego u severnom Starčevu i stilski bliža egejskoj.',
  descEn: 'Type site of the Anzabegovo–Vršnik group, the Early Neolithic of Macedonia, and one of the earliest-dated Neolithic settlements in the Balkans. The group is treated in this catalogue within the Starčevo complex because it shares the basic repertoire, but it differs in painted pottery close to the Thessalian. The plastic art is more numerous than in northern Starčevo and stylistically closer to the Aegean.',
  src: [
    'Gimbutas, M. (ur.) 1976. Neolithic Macedonia as Reflected by Excavation at Anza. Los Angeles: UCLA',
    'Garašanin, M. 1979. Centralnobalkanska zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo',
    'Sanev, V. 1988. Neolitot vo Makedonija. Skopje'
  ]
},

{
  id: 'sta-017',
  name: 'Abri iznad Vernjikice — Zlot',
  local: 'Абри изнад Верњикице — Злот',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Zlot',
  lat: 44.027154, lon: 21.955923,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Abri iznad Vernjikice — Zlot, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Abri iznad Vernjikice — Zlot, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: културна стратиграфија праисторијских локалитета између Ђердапа и Црног Тимока, Археолошка грађа Србије, kat. br. 29'
  ]
},

{
  id: 'sta-018',
  name: 'Abri iznad Zlotske',
  local: 'Абри изнад Злотске',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 44.027154, lon: 21.955923,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Abri iznad Zlotske, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Abri iznad Zlotske, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B28'
  ]
},

{
  id: 'sta-019',
  name: 'Adžijsko 1 — Donje Zuniće',
  local: 'Аџијско 1 — Доње Зуниће',
  culture: 'sta',
  phase: 'Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Donje Zuniće',
  lat: 43.616655, lon: 22.281206,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Adžijsko 1 — Donje Zuniće, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Adžijsko 1 — Donje Zuniće, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. K14'
  ]
},

{
  id: 'sta-020',
  name: 'Adžijsko 2 — Donje Zuniće',
  local: 'Аџијско 2 — Доње Зуниће',
  culture: 'sta',
  phase: 'Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Donje Zuniće',
  lat: 43.613384, lon: 22.28157,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Adžijsko 2 — Donje Zuniće, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Adžijsko 2 — Donje Zuniće, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. K15'
  ]
},

{
  id: 'sta-021',
  name: 'Arija Babi 2-Košobrdo — Boljetin',
  local: 'Арија Баби 2-Кошобрдо — Бољетин',
  culture: 'sta',
  phase: 'Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Boljetin',
  lat: 44.9169, lon: 22.040219,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Arija Babi 2-Košobrdo — Boljetin, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Arija Babi 2-Košobrdo — Boljetin, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. M13'
  ]
},

{
  id: 'sta-022',
  name: 'Asfaltna baza — Duvanište',
  local: 'Асфалтна база — Дуваниште',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Duvanište, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Asfaltna baza). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Duvanište iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Duvanište, known from the topographic register and archaeological materials (toponym/locality: Asfaltna baza). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Duvanište from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 116'
  ]
},

{
  id: 'sta-023',
  name: 'Banjevac — Turska karaula – Busija',
  local: 'Бањевац — Турска караула – Бусија',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Turska karaula – Busija',
  lat: 44.363183, lon: 19.401367,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Banjevac — Turska karaula – Busija, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Banjevac — Turska karaula – Busija, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 2'
  ]
},

{
  id: 'sta-024',
  name: 'Brest — Jelenča',
  local: 'Брест — Јеленча',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Jelenča',
  lat: 44.727, lon: 19.735,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Jelenča, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Brest). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Jelenča iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Jelenča, known from the topographic register and archaeological materials (toponym/locality: Brest). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Jelenča from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 155'
  ]
},

{
  id: 'sta-025',
  name: 'Buban/Bubanj',
  local: 'Бубан/Бубањ',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.941449, lon: 21.163474,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Buban/Bubanj, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Buban/Bubanj, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 8'
  ]
},

{
  id: 'sta-026',
  name: 'Bubanj — Novo Selo',
  local: 'Бубањ — Ново Село',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Niš, Novo Selo',
  lat: 43.320765, lon: 21.828666,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Bubanj — Novo Selo, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Bubanj — Novo Selo, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117365, preuzeto 2026-08-21'
  ]
},

{
  id: 'sta-027',
  name: 'Bukovačka česma — Bukovče',
  local: 'Буковачка чесма — Буковче',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Jagodina, Bukovče',
  lat: 44.00627, lon: 21.23222,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Bukovče, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Bukovačka česma). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Bukovče iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Bukovče, known from the topographic register and archaeological materials (toponym/locality: Bukovačka česma). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Bukovče from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-028',
  name: 'Bunjište — Žujince',
  local: 'Буњиште — Жујинце',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Žujince',
  lat: 42.31568, lon: 21.70212,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Žujince, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Bunjište). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Žujince iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Žujince, known from the topographic register and archaeological materials (toponym/locality: Bunjište). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Žujince from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 5'
  ]
},

{
  id: 'sta-029',
  name: 'Caričin grad — Štulac',
  local: 'Царичин град — Штулац',
  culture: 'sta',
  phase: 'vinčanska kultura, starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Štulac',
  lat: 42.95917, lon: 21.68222,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje, sondažna ili zaštitna iskopavanja; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Caričin grad — Štulac, poznato iz registara i objavljenih pregleda. Koordinata je preuzeta iz gazetira/registra (retrieved:GeoNames:unique in the country, village not located), pa je ubikacija približna. Broj objavljenih figurina nije naveden.',
  descEn: 'Starčevo site Caričin grad — Štulac, known from registers and published surveys. The coordinate is taken from the gazetteer/register (retrieved:GeoNames:unique in the country, village not located), so the location is approximate. The number of published figurines is not stated.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 89'
  ]
},

{
  id: 'sta-030',
  name: 'Cerova faca — Brestovac',
  local: 'Церова фаца — Брестовац',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Brestovac',
  lat: 44.001734, lon: 22.09185,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Cerova faca — Brestovac, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Cerova faca — Brestovac, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B20'
  ]
},

{
  id: 'sta-031',
  name: 'Colova livada — Batalage',
  local: 'Цолова ливада — Баталаге',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Batalage',
  lat: 44.52266, lon: 19.86402,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Batalage, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Colova livada). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Batalage iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Batalage, known from the topographic register and archaeological materials (toponym/locality: Colova livada). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Batalage from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 16'
  ]
},

{
  id: 'sta-032',
  name: 'Crkvina — Noćaj',
  local: 'Црквина — Ноћај',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Noćaj',
  lat: 44.92677, lon: 19.55041,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Noćaj, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Crkvina). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Noćaj iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Noćaj, known from the topographic register and archaeological materials (toponym/locality: Crkvina). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Noćaj from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 243'
  ]
},

{
  id: 'sta-033',
  name: 'Crkvina — Provo',
  local: 'Црквина — Прово',
  culture: 'sta',
  phase: 'starčevačka kultura, vinčanska kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Provo, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Crkvina). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Provo iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Provo, known from the topographic register and archaeological materials (toponym/locality: Crkvina). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Provo from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 277'
  ]
},

{
  id: 'sta-034',
  name: 'Damjanov kladenac — Svetozarevo',
  local: 'Дамјанов кладенац — Светозарево',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Svetozarevo',
  lat: 43.97713, lon: 21.26121,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Svetozarevo, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Damjanov kladenac). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Svetozarevo iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Svetozarevo, known from the topographic register and archaeological materials (toponym/locality: Damjanov kladenac). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Svetozarevo from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-035',
  name: 'Đurđevo — Bela Bara',
  local: 'Ђурђево — Бела Бара',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Žabalj, Bela Bara',
  lat: 45.32591, lon: 20.06532,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje, sondažna ili zaštitna iskopavanja; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Đurđevo — Bela Bara, poznato iz registara i objavljenih pregleda. Koordinata je preuzeta iz gazetira/registra (retrieved:GeoNames:unique within the municipality), pa je ubikacija približna. Broj objavljenih figurina nije naveden.',
  descEn: 'Starčevo site Đurđevo — Bela Bara, known from registers and published surveys. The coordinate is taken from the gazetteer/register (retrieved:GeoNames:unique within the municipality), so the location is approximate. The number of published figurines is not stated.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-036',
  name: 'Dobanovci',
  local: 'Добановци',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Surčin',
  lat: 44.82631, lon: 20.22487,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje, sondažna ili zaštitna iskopavanja; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Dobanovci, poznato iz registara i objavljenih pregleda. Koordinata je preuzeta iz gazetira/registra (retrieved:GeoNames:unique within the municipality), pa je ubikacija približna. Broj objavljenih figurina nije naveden.',
  descEn: 'Starčevo site Dobanovci, known from registers and published surveys. The coordinate is taken from the gazetteer/register (retrieved:GeoNames:unique within the municipality), so the location is approximate. The number of published figurines is not stated.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-037',
  name: 'Dobanovci — Ciglana',
  local: 'Добановци — Циглана',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Zemun, Ciglana',
  lat: 44.82631, lon: 20.22487,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje, sondažna ili zaštitna iskopavanja; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Dobanovci — Ciglana, poznato iz registara i objavljenih pregleda. Koordinata je preuzeta iz gazetira/registra (retrieved:GeoNames:unique within the municipality), pa je ubikacija približna. Broj objavljenih figurina nije naveden.',
  descEn: 'Starčevo site Dobanovci — Ciglana, known from registers and published surveys. The coordinate is taken from the gazetteer/register (retrieved:GeoNames:unique within the municipality), so the location is approximate. The number of published figurines is not stated.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-038',
  name: 'Donja Branjevina — Deronje',
  local: 'Доња Брањевина — Дероње',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Odžaci, Deronje',
  lat: 45.456167, lon: 19.138459,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Donja Branjevina — Deronje, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Donja Branjevina — Deronje, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117291, preuzeto 2026-08-21'
  ]
},

{
  id: 'sta-039',
  name: 'Donja Stopanja-R. Krcijević — Zlot',
  local: 'Доња Стопања-Р. Крцијевић — Злот',
  culture: 'sta',
  phase: 'vinčanska kultura, Bubanj–Salkuca–Krivodol, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Zlot',
  lat: 43.979543, lon: 22.990487,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Donja Stopanja-R. Krcijević — Zlot, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Donja Stopanja-R. Krcijević — Zlot, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B38'
  ]
},

{
  id: 'sta-040',
  name: 'Dubrava — Brestovac',
  local: 'Дубрава — Брестовац',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Brestovac',
  lat: 44.010139, lon: 22.10964,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Dubrava — Brestovac, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Dubrava — Brestovac, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B18'
  ]
},

{
  id: 'sta-041',
  name: 'Fabrika superfosfata — Prahovo',
  local: 'Фабрика суперфосфата — Прахово',
  culture: 'sta',
  phase: 'Bubanj–Salkuca–Krivodol, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Prahovo',
  lat: 44.486978, lon: 23.016981,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Fabrika superfosfata — Prahovo, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Fabrika superfosfata — Prahovo, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. N16'
  ]
},

{
  id: 'sta-042',
  name: 'Ideće — Prahovo',
  local: 'Идеће — Прахово',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Prahovo',
  lat: 44.29365, lon: 22.58307,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Prahovo, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Ideće). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Prahovo iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Prahovo, known from the topographic register and archaeological materials (toponym/locality: Ideće). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Prahovo from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије, Београд–Неготин, Карта 1, бр. 57'
  ]
},

{
  id: 'sta-043',
  name: 'Igralište',
  local: 'Игралиште',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.936255, lon: 21.135702,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Igralište, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Igralište, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 13'
  ]
},

{
  id: 'sta-044',
  name: 'Imanje R. Krcijević — Donja Stopanja',
  local: 'Имање Р. Крцијевић — Доња Стопања',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Donja Stopanja',
  lat: 43.979543, lon: 22.990487,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Imanje R. Krcijević — Donja Stopanja, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Imanje R. Krcijević — Donja Stopanja, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: културна стратиграфија праисторијских локалитета између Ђердапа и Црног Тимока, Археолошка грађа Србије, kat. br. 28'
  ]
},

{
  id: 'sta-045',
  name: 'Izvor Nestorovog potoka — Smolnica',
  local: 'Извор Несторовог потока — Смолница',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Smolnica',
  lat: 44.995266, lon: 22.04919,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Izvor Nestorovog potoka — Smolnica, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Izvor Nestorovog potoka — Smolnica, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B37'
  ]
},

{
  id: 'sta-046',
  name: 'Jela – Benska bara412 — Šabac',
  local: 'Јела – Бенска бара412 — Шабац',
  culture: 'sta',
  phase: 'badenska kultura, starčevačka kultura, vinčanska kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Šabac, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Jela – Benska bara412). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Šabac iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Šabac, known from the topographic register and archaeological materials (toponym/locality: Jela – Benska bara412). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Šabac from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 360'
  ]
},

{
  id: 'sta-047',
  name: 'Jerman — Kladovo',
  local: 'Јерман — Кладово',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Kladovo',
  lat: 44.61147, lon: 22.60955,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Kladovo, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Jerman). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Kladovo iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Kladovo, known from the topographic register and archaeological materials (toponym/locality: Jerman). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Kladovo from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије, Београд–Неготин, Карта 1, бр. 20'
  ]
},

{
  id: 'sta-048',
  name: 'Kadijski Krst — Knjaževac',
  local: 'Кадијски Крст — Књажевац',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Knjaževac',
  lat: 43.558124, lon: 22.250378,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Kadijski Krst — Knjaževac, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Kadijski Krst — Knjaževac, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. K10'
  ]
},

{
  id: 'sta-049',
  name: 'Kanal - Kasarske livade — Šabac',
  local: 'Канал - Касарске ливаде — Шабац',
  culture: 'sta',
  phase: 'starčevačka kultura, vinčanska kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Šabac, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Kanal - Kasarske livade). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Šabac iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Šabac, known from the topographic register and archaeological materials (toponym/locality: Kanal - Kasarske livade). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Šabac from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 362'
  ]
},

{
  id: 'sta-050',
  name: 'Kobila-Imanje I. Ursulovića — Zlot',
  local: 'Кобила-Имање И. Урсуловића — Злот',
  culture: 'sta',
  phase: 'Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Zlot',
  lat: 44.043562, lon: 22.010278,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Kobila-Imanje I. Ursulovića — Zlot, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Kobila-Imanje I. Ursulovića — Zlot, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B32'
  ]
},

{
  id: 'sta-051',
  name: 'Koševo–Krušar',
  local: 'Кошево–Крушар',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.954456, lon: 21.131318,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Koševo–Krušar, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Koševo–Krušar, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 2'
  ]
},

{
  id: 'sta-052',
  name: 'Kot 1 — Metovnica',
  local: 'Кот 1 — Метовница',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Metovnica',
  lat: 43.923715, lon: 22.144818,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Kot 1 — Metovnica, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Kot 1 — Metovnica, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B21'
  ]
},

{
  id: 'sta-053',
  name: 'Kučajna — Bor',
  local: 'Кучајна — Бор',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Bor',
  lat: 44.049737, lon: 22.101245,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Kučajna — Bor, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Kučajna — Bor, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B1'
  ]
},

{
  id: 'sta-054',
  name: 'La Bunar — Šarbanovac',
  local: 'Ла Бунар — Шарбановац',
  culture: 'sta',
  phase: 'Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Šarbanovac',
  lat: 43.951481, lon: 22.069281,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište La Bunar — Šarbanovac, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site La Bunar — Šarbanovac, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B24'
  ]
},

{
  id: 'sta-055',
  name: 'Livade',
  local: 'Ливаде',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.935856, lon: 21.143094,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Livade, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Livade, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 6'
  ]
},

{
  id: 'sta-056',
  name: 'Lug — Zvečka',
  local: 'Луг — Звечка',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Obrenovac, Zvečka',
  lat: 44.64025, lon: 20.16432,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Zvečka, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Lug). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Zvečka iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Zvečka, known from the topographic register and archaeological materials (toponym/locality: Lug). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Zvečka from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-057',
  name: 'Maričević kod izvora — Kladovo',
  local: 'Маричевић код извора — Кладово',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Kladovo',
  lat: 45.029147, lon: 23.01285,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Maričević kod izvora — Kladovo, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Maričević kod izvora — Kladovo, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. N27'
  ]
},

{
  id: 'sta-058',
  name: 'Mićića njiva — Svileuva',
  local: 'Мићића њива — Свилеува',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Svileuva, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Mićića njiva). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Svileuva iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Svileuva, known from the topographic register and archaeological materials (toponym/locality: Mićića njiva). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Svileuva from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 348'
  ]
},

{
  id: 'sta-059',
  name: 'Mokranjske stene-Kamenolom — Mokranje',
  local: 'Мокрањске стене-Каменолом — Мокрање',
  culture: 'sta',
  phase: 'Bubanj–Salkuca–Krivodol, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Mokranje',
  lat: 44.281106, lon: 22.887811,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Mokranjske stene-Kamenolom — Mokranje, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Mokranjske stene-Kamenolom — Mokranje, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. N6'
  ]
},

{
  id: 'sta-060',
  name: 'Muskol — Metovnica',
  local: 'Мускол — Метовница',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Metovnica',
  lat: 43.918389, lon: 22.131197,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Muskol — Metovnica, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Muskol — Metovnica, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B22'
  ]
},

{
  id: 'sta-061',
  name: 'Obala-donja strana — Velesnica',
  local: 'Обала-доња страна — Велесница',
  culture: 'sta',
  phase: 'starčevačka kultura, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Velesnica',
  lat: 44.51885, lon: 22.55222,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Velesnica, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Obala-donja strana). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Velesnica iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Velesnica, known from the topographic register and archaeological materials (toponym/locality: Obala-donja strana). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Velesnica from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије, Београд–Неготин, Карта 1, бр. 8'
  ]
},

{
  id: 'sta-062',
  name: 'Obala — Grabovica',
  local: 'Обала — Грабовица',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Grabovica',
  lat: 44.77361, lon: 20.53944,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje, sondažna ili zaštitna iskopavanja; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Obala — Grabovica, poznato iz registara i objavljenih pregleda. Koordinata je preuzeta iz gazetira/registra (retrieved:GeoNames:unique in the country, village not located), pa je ubikacija približna. Broj objavljenih figurina nije naveden.',
  descEn: 'Starčevo site Obala — Grabovica, known from registers and published surveys. The coordinate is taken from the gazetteer/register (retrieved:GeoNames:unique in the country, village not located), so the location is approximate. The number of published figurines is not stated.',
  src: [
    'Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије, Београд–Неготин, Карта 1, бр. 11'
  ]
},

{
  id: 'sta-063',
  name: 'Ogrački dol — Kopanjane',
  local: 'Ограчки дол — Копањане',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Kopanjane',
  lat: 42.42862, lon: 21.96188,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Kopanjane, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Ogrački dol). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Kopanjane iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Kopanjane, known from the topographic register and archaeological materials (toponym/locality: Ogrački dol). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Kopanjane from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 9'
  ]
},

{
  id: 'sta-064',
  name: 'Pojate–Pojilo',
  local: 'Појате–Појило',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.939325, lon: 21.137074,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Pojate–Pojilo, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Pojate–Pojilo, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 5'
  ]
},

{
  id: 'sta-065',
  name: 'Polje–Bujmir / Reka–Ključ',
  local: 'Поље–Бујмир / Река–Кључ',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.925221, lon: 21.160665,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Polje–Bujmir / Reka–Ključ, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Polje–Bujmir / Reka–Ključ, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 10'
  ]
},

{
  id: 'sta-066',
  name: 'Popčica',
  local: 'Попчица',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.919107, lon: 21.166512,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Popčica, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Popčica, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 17'
  ]
},

{
  id: 'sta-067',
  name: 'Pored železničke pruge — Prahovo',
  local: 'Поред железничке пруге — Прахово',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Prahovo',
  lat: 44.29365, lon: 22.58307,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Prahovo, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Pored železničke pruge). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Prahovo iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Prahovo, known from the topographic register and archaeological materials (toponym/locality: Pored železničke pruge). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Prahovo from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије, Београд–Неготин, Карта 1, бр. 58'
  ]
},

{
  id: 'sta-068',
  name: 'Praistorijsko naselje Kučajna — Bor',
  local: 'Праисторијско насеље Кучајна — Бор',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Bor',
  lat: 44.059398, lon: 22.090029,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Praistorijsko naselje Kučajna — Bor, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Praistorijsko naselje Kučajna — Bor, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117273, preuzeto 2026-08-21'
  ]
},

{
  id: 'sta-069',
  name: 'Punđilov potok — Šarbanovac',
  local: 'Пунђилов поток — Шарбановац',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Šarbanovac',
  lat: 43.934065, lon: 22.117417,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Punđilov potok — Šarbanovac, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Punđilov potok — Šarbanovac, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. B23'
  ]
},

{
  id: 'sta-070',
  name: 'Reka–Groblje / Iznad groblja',
  local: 'Река–Гробље / Изнад гробља',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.927801, lon: 21.155219,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Reka–Groblje / Iznad groblja, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Reka–Groblje / Iznad groblja, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 9'
  ]
},

{
  id: 'sta-071',
  name: 'Sairi — Mesarci',
  local: 'Саири — Месарци',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Mesarci',
  lat: 44.61735, lon: 19.93168,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Mesarci, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Sairi). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Mesarci iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Mesarci, known from the topographic register and archaeological materials (toponym/locality: Sairi). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Mesarci from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 224'
  ]
},

{
  id: 'sta-072',
  name: 'Šećerovac — Predvorica',
  local: 'Шећеровац — Предворица',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Predvorica',
  lat: 44.7, lon: 19.79111,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje, sondažna ili zaštitna iskopavanja; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Šećerovac — Predvorica, poznato iz registara i objavljenih pregleda. Koordinata je preuzeta iz gazetira/registra (retrieved:GeoNames:unique near the named village), pa je ubikacija približna. Broj objavljenih figurina nije naveden.',
  descEn: 'Starčevo site Šećerovac — Predvorica, known from registers and published surveys. The coordinate is taken from the gazetteer/register (retrieved:GeoNames:unique near the named village), so the location is approximate. The number of published figurines is not stated.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 269'
  ]
},

{
  id: 'sta-073',
  name: 'Selačka',
  local: 'Селачка',
  culture: 'sta',
  phase: 'Bubanj–Salkuca–Krivodol, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.697875, lon: 22.353838,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Selačka, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Selačka, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. Z42'
  ]
},

{
  id: 'sta-074',
  name: 'Selište – Bor- sko jezero — Brestovačka banja',
  local: 'Селиште – Бор- ско језеро — Брестовачка бања',
  culture: 'sta',
  phase: 'starčevačka kultura, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Brestovačka banja',
  lat: 44.097991, lon: 22.01689,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Selište – Bor- sko jezero — Brestovačka banja, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Selište – Bor- sko jezero — Brestovačka banja, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: културна стратиграфија праисторијских локалитета између Ђердапа и Црног Тимока, Археолошка грађа Србије, kat. br. 16'
  ]
},

{
  id: 'sta-075',
  name: 'Selište — Šarbanovac',
  local: 'Селиште — Шарбановац',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Šarbanovac',
  lat: 43.923938, lon: 22.092143,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Selište — Šarbanovac, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Selište — Šarbanovac, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: културна стратиграфија праисторијских локалитета између Ђердапа и Црног Тимока, Археолошка грађа Србије, kat. br. 69'
  ]
},

{
  id: 'sta-076',
  name: 'Semensko drvo — Gradnja',
  local: 'Семенско дрво — Градња',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Gradnja',
  lat: 42.70237, lon: 21.88888,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Gradnja, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Semensko drvo). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Gradnja iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Gradnja, known from the topographic register and archaeological materials (toponym/locality: Semensko drvo). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Gradnja from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 3'
  ]
},

{
  id: 'sta-077',
  name: 'Šetaće — Smolnica',
  local: 'Шетаће — Смолница',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Smolnica',
  lat: 44.029551, lon: 22.035143,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Šetaće — Smolnica, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Šetaće — Smolnica, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: културна стратиграфија праисторијских локалитета између Ђердапа и Црног Тимока, Археолошка грађа Србије, kat. br. 62'
  ]
},

{
  id: 'sta-078',
  name: 'Školska gradina — Korbovo',
  local: 'Школска градина — Корбово',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Korbovo',
  lat: 44.52366, lon: 22.70728,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Korbovo, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Školska gradina). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Korbovo iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Korbovo, known from the topographic register and archaeological materials (toponym/locality: Školska gradina). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Korbovo from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије, Београд–Неготин, Карта 1, бр. 35'
  ]
},

{
  id: 'sta-079',
  name: 'Šljivče — Živkovo',
  local: 'Шљивче — Живково',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Živkovo',
  lat: 43.07448, lon: 21.93539,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Živkovo, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Šljivče). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Živkovo iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Živkovo, known from the topographic register and archaeological materials (toponym/locality: Šljivče). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Živkovo from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 106'
  ]
},

{
  id: 'sta-080',
  name: 'Šljunkara — Dumača',
  local: 'Шљункара — Думача',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Šabac, Dumača',
  lat: 44.73745, lon: 19.73426,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Dumača, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Šljunkara). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Dumača iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Dumača, known from the topographic register and archaeological materials (toponym/locality: Šljunkara). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Dumača from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-081',
  name: 'Sokina mehana — Štitar',
  local: 'Сокина механа — Штитар',
  culture: 'sta',
  phase: 'starčevačka kultura, vinčanska kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Štitar',
  lat: 44.775, lon: 19.6175,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje, sondažna ili zaštitna iskopavanja; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Sokina mehana — Štitar, poznato iz registara i objavljenih pregleda. Koordinata je preuzeta iz gazetira/registra (retrieved:GeoNames:unique near the named village), pa je ubikacija približna. Broj objavljenih figurina nije naveden.',
  descEn: 'Starčevo site Sokina mehana — Štitar, known from registers and published surveys. The coordinate is taken from the gazetteer/register (retrieved:GeoNames:unique near the named village), so the location is approximate. The number of published figurines is not stated.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 394'
  ]
},

{
  id: 'sta-082',
  name: 'Starčevo',
  local: 'Старчево',
  culture: 'sta',
  phase: 'vinčansko-tordoška faza',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Pančevo, Starčevo',
  lat: 44.821633, lon: 20.687365,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Starčevo, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Starčevo, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 116232, preuzeto 2026-08-21'
  ]
},

{
  id: 'sta-083',
  name: 'Starčevo — Hrtkovci',
  local: 'Старчево — Хртковци',
  culture: 'sta',
  phase: 'Starčevo',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Ruma, Hrtkovci',
  lat: 44.88155, lon: 19.76374,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Hrtkovci, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Starčevo). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Hrtkovci iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Hrtkovci, known from the topographic register and archaeological materials (toponym/locality: Starčevo). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Hrtkovci from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-084',
  name: 'Todorčevo – Strna žita — Kragujevac',
  local: 'Тодорчево – Стрна жита — Крагујевац',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Kragujevac',
  lat: 44.026339, lon: 20.930035,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Todorčevo – Strna žita — Kragujevac, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Todorčevo – Strna žita — Kragujevac, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 114664, preuzeto 2026-08-21'
  ]
},

{
  id: 'sta-085',
  name: 'Tranjina bara — Crnče',
  local: 'Трањина бара — Црнче',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Jagodina, Crnče',
  lat: 43.99071, lon: 21.15117,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Crnče, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Tranjina bara). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Crnče iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Crnče, known from the topographic register and archaeological materials (toponym/locality: Tranjina bara). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Crnče from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'sta-086',
  name: 'Velike livade – Bare',
  local: 'Велике ливаде – Баре',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.934319, lon: 21.146362,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Velike livade – Bare, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Velike livade – Bare, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 7'
  ]
},

{
  id: 'sta-087',
  name: 'Vernjikica — Zlot',
  local: 'Верњикица — Злот',
  culture: 'sta',
  phase: 'starčevačka kultura, Kocofeni–Kostolac',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Zlot',
  lat: 44.026479, lon: 21.954829,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Vernjikica — Zlot, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Vernjikica — Zlot, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Капуран, А., Булатовић, А. и Јовановић, И., Бор и Мајданпек: културна стратиграфија праисторијских локалитета између Ђердапа и Црног Тимока, Археолошка грађа Србије, kat. br. 30'
  ]
},

{
  id: 'sta-088',
  name: 'Više groblja',
  local: 'Више гробља',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.94815, lon: 21.130683,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Više groblja, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Više groblja, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 3'
  ]
},

{
  id: 'sta-089',
  name: 'Vrbovac Nalazišta iz srednjeg — Šetonje',
  local: 'Врбовац Налазишта из средњег — Шетоње',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Šetonje',
  lat: 44.27285, lon: 21.47495,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Šetonje, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Vrbovac Nalazišta iz srednjeg). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Šetonje iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Šetonje, known from the topographic register and archaeological materials (toponym/locality: Vrbovac Nalazišta iz srednjeg). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Šetonje from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Стојић, М. и Јацановић, Д. 2008, Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије IV, Београд–Пожаревац, Карта 1, бр. 5'
  ]
},

{
  id: 'sta-090',
  name: 'Železnička stanica — Tamnič',
  local: 'Железничка станица — Тамнич',
  culture: 'sta',
  phase: 'starčevačka kultura, Bubanj–Salkuca–Krivodol',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Tamnič',
  lat: 44.10194, lon: 22.50806,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje ili zaštitna istraživanja; koordinata je centar naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište kod naselja Tamnič, poznato iz topografskog registra i arheološke građe (potes/lokalitet: Železnička stanica). Plastika nije objavljena kao zbirka brojeva, pa je nfig ostavljen na nuli. Koordinata je centar naselja Tamnič iz gazetira, ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti.',
  descEn: 'Starčevo site near the settlement of Tamnič, known from the topographic register and archaeological materials (toponym/locality: Železnička stanica). The plastic art has not been published as a count of pieces, so nfig is left at zero. The coordinate is the centre of settlement Tamnič from the gazetteer, not the position of the site itself — the place name matches uniquely on the map.',
  src: [
    'Булатовић, А., Капуран, А. и Јањић, Г. 2013, Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије, Београд–Неготин, Карта 1, бр. 67'
  ]
},

{
  id: 'sta-091',
  name: 'Zvezdana–Ribnjak',
  local: 'Звездана–Рибњак',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Srbija',
  lat: 43.928248, lon: 21.146585,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dokumentovana iskopavanja ili GPS iz kataloške građe; v. izvore',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište Zvezdana–Ribnjak, sa objavljenom koordinatom u izvoru. Plastika nije prebrojana u izvoru korišćenom za unos, pa je nfig = 0.',
  descEn: 'Starčevo site Zvezdana–Ribnjak, with a published coordinate in the source. The plastic art was not counted in the source used for entry, so nfig = 0.',
  src: [
    'Милојевић, П. и Перић, С., Праисторијска налазишта у горњем току Белице, kat. br. 16'
  ]
},

{
  id: 'sta-092',
  name: 'Čaršija — Beljina',
  local: 'Чаршија — Бељина',
  culture: 'sta',
  phase: 'starčevačka kultura',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Grad Beograd, Barajevo, Beljina',
  lat: 44.50284, lon: 20.395045,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Nije objavljeno; nalazište je pod zaštitom kao nepokretno kulturno dobro',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Starčevačko nalazište na potezu Čaršija u Beljini (Barajevo), upisano u registar nepokretnih kulturnih dobara. Nije isto što i Čaršija Ripanj (v. vin-527). Plastika nije objavljena kao zbirka brojeva. Koordinata je iz registarskog sloja karte.',
  descEn: 'Starčevo site on the Čaršija toponym in Beljina (Barajevo), entered in the register of immovable cultural property. It is not the same as Čaršija Ripanj (see vin-527). The plastic art has not been published as a count of pieces. The coordinate is from the register map layer.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 108777, preuzeto 2026-08-21'
  ]
}
);
