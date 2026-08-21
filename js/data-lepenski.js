/* LEP · Lepenski Vir i đerdapski krug
 * Jedini sloj u ovom katalogu koji nije od pečene zemlje. Skulptura je od
 * oblutaka rečnog peščara, ugrađena u pod trapezoidnih kuća, i starija je od
 * keramike na ovom prostoru za nekoliko vekova. Zbog toga se ovde `nfig` odnosi
 * na kamene skulpture i na gravirane oblutke, ne na figurine od zemlje.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'lep-001',
  name: 'Lepenski Vir',
  local: 'Лепенски Вир',
  culture: 'lep',
  phase: 'Proto-Lepenski Vir, Lepenski Vir I–III',
  from: -9500, to: -5500,
  country: 'Srbija',
  region: 'Borski okrug, Donji Milanovac, Đerdapska klisura',
  lat: 44.5606, lon: 22.0273,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dragoslav Srejović 1965–1971; revizije i nova datovanja od 2000-ih (Borić, Bonsall)',
  museum: ['Narodni muzej u Beogradu', 'Muzej Lepenski Vir, Donji Milanovac'],
  nfig: 60,
  desc: 'Najvažnije mezolitsko-ranoneolitsko nalazište u Evropi i jedini slučaj da lovačko-sakupljačka i ribarska zajednica proizvodi monumentalnu kamenu skulpturu, u nizu naselja i tokom više vekova. Skulpture su od oblutaka rečnog peščara, veličine glave, i stoje ugrađene u pod trapezoidnih kuća, uz pravougaono ognjište obloženo kamenim pločama. Motiv je hibridan: ljudsko lice sa ustima i očima ribe, što se tumači kao veza sa Dunavom kao izvorom hrane. Naselje je 1970. premešteno dvadeset devet metara uzbrdo zbog podizanja nivoa Dunava posle izgradnje hidroelektrane Đerdap, pa je današnja pozicija rekonstrukcija a ne izvorno mesto.',
  descEn: 'The most important Mesolithic–Early Neolithic site in Europe and the only case in which a hunter-gatherer and fishing community produces monumental stone sculpture, across a series of settlements and over several centuries. The sculptures are of river sandstone pebbles, the size of a head, and stand built into the floor of trapezoidal houses, beside a rectangular hearth lined with stone slabs. The motif is hybrid: a human face with the mouth and eyes of a fish, which is interpreted as a link with the Danube as a food source. In 1970 the settlement was moved twenty-nine metres uphill because of the rise in the Danube level after the construction of the Đerdap hydroelectric plant, so today’s position is a reconstruction and not the original site.',
  finds: [
    {
      fid: 'lep-001-a', title: '„Praroditeljka" — kamena skulptura', type: 'hibridna',
      material: 'rečni peščar', dating: 'Lepenski Vir I–II, oko 6300. p.n.e.',
      museum: 'Narodni muzej u Beogradu',
      img: 'img/lep-001/lep-001-praroditeljka-kamena-skulptura.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Foremother_%28Lepenski_Vir%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'lep-001-b', title: '„Praroditeljka", drugi snimak', type: 'hibridna',
      material: 'rečni peščar', dating: 'oko 7000. p.n.e. po podatku uz snimak',
      museum: 'Narodni muzej u Beogradu',
      img: 'img/lep-001/lep-001-praroditeljka-drugi-snimak.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_vir_Praroditeljka_%28Foremother%2C_cca_7000_BCE%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'lep-001-c', title: 'Glava skulpture sa ribljim ustima', type: 'hibridna',
      material: 'rečni peščar', dating: 'Lepenski Vir I–II',
      museum: 'Muzej Lepenski Vir, Donji Milanovac',
      img: 'img/lep-001/lep-001-glava-skulpture-sa-ribljim-ustima.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_Vir_Head.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'lep-001-d', title: 'Skulpture Lepenskog Vira, grupni snimak', type: 'hibridna',
      material: 'rečni peščar', dating: 'Lepenski Vir I–II',
      museum: 'Muzej Lepenski Vir, Donji Milanovac',
      img: 'img/lep-001/lep-001-skulpture-lepenskog-vira-grupni-snimak.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:The_Lepenski_Vir_sculptures.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'lep-001-e', title: 'Kamena skulptura, postavka muzeja I', type: 'hibridna',
      material: 'rečni peščar', dating: 'Lepenski Vir I–II',
      museum: 'Muzej Lepenski Vir, Donji Milanovac',
      img: 'img/lep-001/lep-001-kamena-skulptura-postavka-muzeja-i.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_Vir_sculpture_1.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'lep-001-f', title: 'Kamena skulptura, postavka muzeja II', type: 'hibridna',
      material: 'rečni peščar', dating: 'Lepenski Vir I–II',
      museum: 'Muzej Lepenski Vir, Donji Milanovac',
      img: 'img/lep-001/lep-001-kamena-skulptura-postavka-muzeja-ii.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Lepenski_Vir_sculpture_2.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'lep-001-g', title: 'Žrtvenik „Svevideće oko" iz postavke nalazišta', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'neolitski sloj Lepenskog Vira',
      museum: 'Muzej Lepenski Vir, Donji Milanovac',
      img: 'img/lep-001/lep-001-zrtvenik-svevidece-oko-iz-postavke-nalazis.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B5%D0%BF%D0%B5%D0%BD%D1%81%D0%BA%D0%B8_%D0%92%D0%B8%D1%80_-_%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%BA%D0%B0_%D1%81%D0%B0_%D0%BD%D0%B0%D0%BB%D0%B0%D0%B7%D0%B8%D1%88%D1%82%D0%B0%2C_%D0%B6%D1%80%D1%82%D0%B2%D0%B5%D0%BD%D0%B8%D0%BA_%D0%A1%D0%B2%D0%B5%D0%B2%D0%B8%D0%B4%D0%B5%D1%9B%D0%B5_%D0%BE%D0%BA%D0%BE.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'lep-001-h', title: 'Amuleti i nakit od kosti', type: 'nakit',
      material: 'kost', dating: 'Lepenski Vir I–III',
      museum: 'Muzej Lepenski Vir, Donji Milanovac',
      img: 'img/lep-001/lep-001-amuleti-i-nakit-od-kosti.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:%D0%9B%D0%B5%D0%BF%D0%B5%D0%BD%D1%81%D0%BA%D0%B8_%D0%92%D0%B8%D1%80_-_%D0%BF%D0%BE%D1%81%D1%82%D0%B0%D0%B2%D0%BA%D0%B0_%D1%81%D0%B0_%D0%BD%D0%B0%D0%BB%D0%B0%D0%B7%D0%B8%D1%88%D1%82%D0%B0%2C_%D0%B0%D0%BC%D1%83%D0%BB%D0%B5%D1%82%D0%B8_%D0%B8_%D0%BD%D0%B0%D0%BA%D0%B8%D1%82.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Srejović, D. 1969. Lepenski Vir — nova praistorijska kultura u Podunavlju. Beograd: Srpska književna zadruga',
    'Srejović, D. i Babović, Lj. 1983. Umetnost Lepenskog Vira. Beograd: Jugoslavija',
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor: International Monographs in Prehistory',
    'Borić, D. 2016. Deathways at Lepenski Vir. Beograd: Serbian Archaeological Society',
    'Bonsall, C. i dr. 2015. Chronology of the Mesolithic-Neolithic transition in the Iron Gates. Radiocarbon 57'
  ],
  wiki: 'https://sr.wikipedia.org/wiki/Лепенски_Вир'
},

{
  id: 'lep-002',
  name: 'Padina',
  local: 'Падина',
  culture: 'lep',
  phase: 'Padina A–B, uporedivo sa Lepenski Vir I–II',
  from: -9000, to: -5500,
  country: 'Srbija',
  region: 'Borski okrug, Golubac, Đerdapska klisura',
  lat: 44.6167, lon: 22.1333,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Borislav Jovanović 1968–1970, u okviru đerdapske zaštitne kampanje',
  museum: ['Narodni muzej u Beogradu', 'Arheološki institut, Beograd'],
  nfig: 12,
  desc: 'Naselje sa trapezoidnim objektima istog tipa kao na Lepenskom Viru i sa graviranim oblucima, ali bez monumentalnih glava. Jovanović je na Padini prvi jasno pokazao da su trapezoidne kuće đerdapskog tipa deo šireg obrasca, a ne posebnost jednog nalazišta. Nalazište je delimično potopljeno posle izgradnje hidroelektrane.',
  descEn: 'A settlement with trapezoidal structures of the same type as at Lepenski Vir and with engraved pebbles, but without monumental heads. At Padina, Jovanović first clearly showed that Iron Gates–type trapezoidal houses are part of a wider pattern, not a peculiarity of a single site. The site was partially submerged after the construction of the hydroelectric plant.',
  src: [
    'Jovanović, B. 1969. Chronological frames of the Iron Gate group of the Early Neolithic period. Archaeologia Iugoslavica 10',
    'Jovanović, B. 1987. Padina. U: Praistorija jugoslavenskih zemalja. Sarajevo',
    'Borić, D. 2002. The Lepenski Vir conundrum. Antiquity 76'
  ]
},

{
  id: 'lep-003',
  name: 'Vlasac',
  local: 'Власац',
  culture: 'lep',
  phase: 'srednji i pozni mezolit Đerdapa',
  from: -8000, to: -6300,
  country: 'Srbija',
  region: 'Borski okrug, Donji Milanovac, Đerdapska klisura',
  lat: 44.5667, lon: 22.0500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Dragoslav Srejović i Zagorka Letica 1970–1971; Dušan Borić od 2006.',
  museum: ['Narodni muzej u Beogradu'],
  nfig: 15,
  desc: 'Naselje sa najvećim brojem mezolitskih grobova u Đerdapu, sa graviranim oblucima i ornamentisanim predmetima od kosti, ali bez figuralnih glava. Za katalog je važno kao kontrolna tačka: pokazuje da đerdapska zajednica ima razvijenu simboličku produkciju i pre pojave skulpture sa licem, i da lice nije početak nego jedna faza tog niza.',
  descEn: 'A settlement with the largest number of Mesolithic burials in the Iron Gates, with engraved pebbles and ornamented bone objects, but without figural heads. For the catalogue it is important as a control point: it shows that the Iron Gates community had developed symbolic production even before the appearance of sculpture with a face, and that the face is not the beginning but one phase of that sequence.',
  src: [
    'Srejović, D. i Letica, Z. 1978. Vlasac — mezolitsko naselje u Đerdapu I–II. Beograd: SANU',
    'Borić, D. i dr. 2014. Late Mesolithic lifeways and deathways at Vlasac. Journal of Field Archaeology 39'
  ]
},

{
  id: 'lep-004',
  name: 'Hajdučka Vodenica',
  local: 'Хајдучка Воденица',
  culture: 'lep',
  phase: 'pozni mezolit i rani neolit',
  from: -8000, to: -5600,
  country: 'Srbija',
  region: 'Borski okrug, Đerdapska klisura, Veliki kazan',
  lat: 44.6333, lon: 22.3167,
  conf: 'srednja',
  sitetype: 'nekropola',
  digs: 'Borislav Jovanović 1966–1969',
  museum: ['Narodni muzej u Beogradu', 'Arheološki institut, Beograd'],
  nfig: 6,
  desc: 'Nalazište sa jasno izdvojenim prostorom za sahranjivanje, uz naselje istog tipa kao na Lepenskom Viru i Padini. Zbirka simboličkih predmeta je mala, ali sadrži gravirane oblutke. Nalazište je posle izgradnje hidroelektrane potopljeno.',
  descEn: 'A site with a clearly separated burial space, beside a settlement of the same type as at Lepenski Vir and Padina. The assemblage of symbolic objects is small, but it includes engraved pebbles. The site was submerged after the construction of the hydroelectric plant.',
  src: [
    'Jovanović, B. 1969. Hajdučka Vodenica, praistorijsko naselje. Arheološki pregled 11',
    'Borić, D. 2011. Adaptations and transformations of the Danube Gorges foragers. U: Beginnings — New Research in the Appearance of the Neolithic. Rahden'
  ]
},

{
  id: 'lep-005',
  name: 'Cuina Turcului',
  local: 'Cuina Turcului',
  culture: 'lep',
  phase: 'epipaleolit i mezolit Đerdapa (Cuina Turcului I–II)',
  from: -9500, to: -6000,
  country: 'Rumunija',
  region: 'Județ Mehedinți, Đerdap, potkapina pod Ciucaru Mare',
  lat: 44.6333, lon: 22.2833,
  conf: 'srednja',
  sitetype: 'pecina',
  digs: 'Alexandru Păunescu i Florea Mogoșanu 1964–1969',
  museum: ['Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 10,
  desc: 'Potkapina sa najstarijim slojevima u celom đerdapskom nizu, koji sežu u epipaleolit. Odavde potiču gravirani obluci i ukrašeni predmeti od kosti — najstarija simbolička produkcija u ovom katalogu, starija od svake figurine od pečene zemlje za nekoliko hiljada godina. Nalazište je potopljeno posle podizanja nivoa Dunava.',
  descEn: 'A rock shelter with the oldest layers in the entire Iron Gates sequence, which reach into the Epipalaeolithic. From here come engraved pebbles and decorated bone objects — the oldest symbolic production in this catalogue, older than any baked-clay figurine by several thousand years. The site was submerged after the rise in the Danube level.',
  src: [
    'Păunescu, A. 1970. Epipaleoliticul de la Cuina Turcului–Dubova. Studii și Cercetări de Istorie Veche 21',
    'Boroneanț, V. 2000. Paleoliticul superior final și epipaleoliticul în zona Porților de Fier. Bucureşti'
  ]
},

{
  id: 'lep-006',
  name: 'Icoana',
  local: 'Icoana',
  culture: 'lep',
  phase: 'srednji i pozni mezolit',
  from: -7300, to: -6300,
  country: 'Rumunija',
  region: 'Județ Mehedinți, leva obala Dunava u Đerdapu',
  lat: 44.6167, lon: 22.4167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Vasile Boroneanț 1967–1969, zaštitna iskopavanja pred potapanje',
  museum: ['Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin'],
  nfig: 8,
  desc: 'Rumunski pandan Vlascu, sa graviranim oblucima i sa sahranama u naselju. Nalazište je iskopano u žurbi pred potapanje i dokumentacija je nejednaka, pa je i koordinata približna. U bazi stoji zato što bez rumunske obale đerdapski krug izgleda kao srpska pojava, a on je rečni i dvoobalni.',
  descEn: 'The Romanian counterpart of Vlasac, with engraved pebbles and with burials in the settlement. The site was excavated in haste before flooding and the documentation is uneven, so the coordinate is also approximate. It stands in the database because without the Romanian bank the Iron Gates circle looks like a Serbian phenomenon, whereas it is a riverine and two-bank one.',
  src: [
    'Boroneanț, V. 1973. Recherches archéologiques sur la culture Schela Cladovei de la zone des Portes de Fer. Dacia 17',
    'Bonsall, C. 2008. The Mesolithic of the Iron Gates. U: Mesolithic Europe. Cambridge'
  ]
},

{
  id: 'lep-007',
  name: 'Razvrata',
  local: 'Răzvrata',
  culture: 'lep',
  phase: 'pozni mezolit',
  from: -7000, to: -6300,
  country: 'Rumunija',
  region: 'Județ Mehedinți, Đerdap',
  lat: 44.6000, lon: 22.3000,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Vasile Boroneanț 1960-e, zaštitna iskopavanja',
  museum: ['Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin'],
  nfig: 4,
  desc: 'Manje naselje u istom nizu, poznato iz zaštitnih iskopavanja pred potapanje. Zbirka je mala i sastoji se pretežno od graviranih oblutaka i koštanih predmeta. U bazi je da niz đerdapskih tačaka bude potpun, uz izričitu napomenu o slaboj dokumentaciji.',
  descEn: 'A smaller settlement in the same sequence, known from rescue excavations before flooding. The assemblage is small and consists mainly of engraved pebbles and bone objects. It is in the database so that the series of Iron Gates points is complete, with an explicit note on the weak documentation.',
  src: [
    'Boroneanț, V. 1973. Recherches archéologiques sur la culture Schela Cladovei. Dacia 17',
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor'
  ]
},

{
  id: 'lep-008',
  name: 'Schela Cladovei',
  local: 'Schela Cladovei',
  culture: 'lep',
  phase: 'pozni mezolit i prelaz u neolit',
  from: -7600, to: -6000,
  country: 'Rumunija',
  region: 'Județ Mehedinți, kod Drobeta-Turnu Severina, ispod Đerdapa',
  lat: 44.6333, lon: 22.6167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Vasile Boroneanț od 1965; rumunsko-britanski projekat (Clive Bonsall) od 1992.',
  museum: ['Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin'],
  nfig: 10,
  desc: 'Tipsko nalazište kulture Schela Cladovei, poznog mezolita Đerdapa, sa dugim nizom radiokarbonskih datuma i sa dobro dokumentovanim sahranama, uključujući i nalaze povreda od strela — jedan od najranijih dokaza nasilja u Evropi. Simbolički predmeti su gravirani obluci i ukrašena kost, bez skulpture sa licem, pa nalazište pokazuje da lepenska skulptura nije opšta đerdapska pojava nego lokalna.',
  descEn: 'The type site of the Schela Cladovei culture, of the Late Mesolithic of the Iron Gates, with a long series of radiocarbon dates and with well-documented burials, including finds of arrow wounds — one of the earliest pieces of evidence for violence in Europe. The symbolic objects are engraved pebbles and decorated bone, without sculpture with a face, so the site shows that Lepenski Vir sculpture is not a general Iron Gates phenomenon but a local one.',
  src: [
    'Boroneanț, V. 2000. Paleoliticul superior final și epipaleoliticul în zona Porților de Fier. Bucureşti',
    'Bonsall, C. i dr. 1997. Mesolithic and Early Neolithic in the Iron Gates: a palaeodietary perspective. Journal of European Archaeology 5'
  ]
},

{
  id: 'lep-009',
  name: 'Ostrovul Corbului',
  local: 'Ostrovul Corbului',
  culture: 'lep',
  phase: 'mezolit, pa Criș i Sălcuța u nadslojevima',
  from: -8000, to: -5300,
  country: 'Rumunija',
  region: 'Județ Mehedinți, dunavska ada ispod Đerdapa',
  lat: 44.5667, lon: 22.8000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Petre Roman i Vasile Boroneanț 1970-e i 1980-e',
  museum: ['Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin', 'Institutul de Arheologie „Vasile Pârvan", Bucureşti'],
  nfig: 12,
  desc: 'Naselje na dunavskoj adi sa mezolitskim slojem u podini i ranoneolitskim criș slojem nad njim, dakle sa direktno posmatranim prelazom između dva sveta koji su u ovom katalogu vođeni kao dve kulture. Ada je posle regulacije Dunava delimično potopljena.',
  descEn: 'A settlement on a Danube island with a Mesolithic layer at the base and an Early Neolithic Criș layer above it, thus with a directly observed transition between two worlds that in this catalogue are treated as two cultures. After regulation of the Danube the island was partially submerged.',
  src: [
    'Roman, P. i Dodd-Opriţescu, A. 2008. Ostrovul Corbului I. Bucureşti',
    'Boroneanț, V. 2000. Paleoliticul superior final și epipaleoliticul în zona Porților de Fier. Bucureşti'
  ]
},

{
  id: 'lep-010',
  name: 'Velesnica',
  local: 'Велесница',
  culture: 'lep',
  phase: 'pozni mezolit i rani neolit',
  from: -6500, to: -5500,
  country: 'Srbija',
  region: 'Borski okrug, Kladovo, dunavska obala ispod Đerdapa',
  lat: 44.4833, lon: 22.4667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Aleksandar Vasiljević i Muzej Krajine, 1980-e, zaštitna iskopavanja',
  museum: ['Muzej Krajine, Negotin', 'Narodni muzej u Beogradu'],
  nfig: 5,
  desc: 'Nalazište sa mezolitskim i ranoneolitskim slojem na izlazu iz klisure, sa sahranama i sa malobrojnim simboličkim predmetima. Za katalog je važno zato što obeležava mesto gde đerdapski obrazac prestaje i počinje starčevački, dakle geografsku granicu dva sistema koji se u ovoj bazi vode odvojeno.',
  descEn: 'A site with Mesolithic and Early Neolithic layers at the exit from the gorge, with burials and with few symbolic objects. For the catalogue it is important because it marks the place where the Iron Gates pattern ends and the Starčevo one begins, thus the geographic boundary of two systems that in this database are kept separate.',
  src: [
    'Vasić, R. 1986. Velesnica — praistorijsko nalazište. Starinar 37',
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor'
  ]
},

{
  id: 'lep-011',
  name: 'Boljetin',
  local: 'Бољетин',
  culture: 'lep',
  phase: 'pozni mezolit i rani neolit, uporedivo sa Lepenski Vir I–III',
  from: -7500, to: -5500,
  country: 'Srbija',
  region: 'Borski okrug, Majdanpek, ušće Boljetinske reke u Dunav',
  lat: 44.5872, lon: 21.9203,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'zaštitna iskopavanja u okviru đerdapske kampanje, druga polovina 1960-ih',
  museum: ['Muzej Lepenski Vir, Donji Milanovac'],
  nfig: 1,
  desc: 'Nalazište u nizu đerdapskih naselja između Lepenskog Vira i Velesnice, sa slojem lepenskovirskog tipa na obali kod ušća Boljetinske reke. U katalog ulazi zbog jedne skulpture: „Gospa od Boljetinske reke" stoji u postavci Muzeja Lepenski Vir kao nalaz iz Boljetina, pa je ovde zaseban zapis, a ne predmet pripisan Lepenskom Viru. Razlika je bitna, jer đerdapska skulptura nije nalažena samo na jednom nalazištu — to je obrazac celog niza naselja u klisuri. Podaci o obimu iskopavanja su škrti, pa je ubikacija označena kao srednja.',
  descEn: 'A site in the series of Iron Gates settlements between Lepenski Vir and Velesnica, with a Lepenski Vir–type layer on the bank at the mouth of the Boljetinska River. It enters the catalogue because of one sculpture: “The Lady of the Boljetinska River” stands in the display of the Lepenski Vir Museum as a find from Boljetin, so it is here a separate record, not an object attributed to Lepenski Vir. The distinction matters, because Iron Gates sculpture was not found only at a single site — it is a pattern of the entire series of settlements in the gorge. Data on the extent of excavation are sparse, so the location is marked as medium confidence.',
  src: [
    'Srejović, D. i Babović, Lj. 1983. Umetnost Lepenskog Vira. Beograd: Jugoslavija',
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor: International Monographs in Prehistory',
    'Postavka Muzeja Lepenski Vir, Donji Milanovac — legenda uz skulpturu „Gospa od Boljetinske reke"'
  ]
},

{
  id: 'lep-012',
  name: 'Ajmana',
  local: 'Ајмана',
  culture: 'lep',
  phase: 'rani neolit (Starčevo / proto-starčevački horizont Đerdapa)',
  from: -6200, to: -5600,
  country: 'Srbija',
  region: 'Borski okrug, Kladovo, Mala Vrbica — dunavska terasa ispod Đerdapa',
  lat: 44.6015, lon: 22.6868,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'B. Stalio 1980-e (zaštitna iskopavanja pred Đerdap II)',
  museum: ['Narodni muzej u Beogradu', 'Muzej Krajine, Negotin'],
  nfig: 0,
  desc: 'Ranoneolitsko naselje / nekropola na dunavskoj terasi kod Male Vrbice, jedno od prvih zemljoradničkih naselja u donjem delu Đerdapa. U jami je nađeno sedamnaest skeleta u zgrčenom položaju — sahrane starčevačkog tipa, uz dokaze o mešanju sa lokalnim mezolitskim stanovništvom (aDNA i izotopi). Za katalog je važno kao proto-starčevački / rani neolit Đerdapa, ne kao nalazište kamene skulpture. Koordinata je centar sela Mala Vrbica; sam položaj Ajmane je delimično pod vodom Đerdapa II.',
  descEn: 'An Early Neolithic settlement / necropolis on the Danube terrace near Mala Vrbica, one of the first farming settlements in the lower part of the Iron Gates. In a pit seventeen skeletons were found in a crouched position — Starčevo-type burials, with evidence of mixing with the local Mesolithic population (aDNA and isotopes). For the catalogue it is important as proto-Starčevo / Early Neolithic of the Iron Gates, not as a site of stone sculpture. The coordinate is the centre of the village of Mala Vrbica; the Ajmana position itself is partly under the water of Đerdap II.',
  src: [
    'Stalio, B. 1986. Le site préhistorique Ajmana à Mala Vrbica. Cahiers des Portes de Fer 3',
    'Borić, D. i Price, T. D. 2013. Strontium isotopes document earlier Neolithic farmers. PNAS',
    'Bonsall, C. i Boroneanț, A. 2018. The Iron Gates Mesolithic — a brief review. L\'Anthropologie 122'
  ]
},

{
  id: 'lep-013',
  name: 'Knjepište',
  local: 'Књепиште',
  culture: 'lep',
  phase: 'rani neolit (Đerdap, Starčevo-horizont)',
  from: -6200, to: -5600,
  country: 'Srbija',
  region: 'Borski okrug, Kladovo, Mala Vrbica / Konopište',
  lat: 44.595, lon: 22.67,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja pred Đerdap II; v. Radovanović 1996',
  museum: ['Narodni muzej u Beogradu'],
  nfig: 0,
  desc: 'Ranoneolitsko nalazište u donjem Đerdapu, u nizu sa Ajmanom i Velesnicom (v. lep-010). Pripada horizontu u kojem se na dunavskim terasama javljaju starčevačka keramika i zgrčene sahrane, uz mezolitsko nasleđe klisure. Koordinata je približna — položaj je u ataru Male Vrbice / Konopišta, a tačan iskop je delimično potopljen.',
  descEn: 'An Early Neolithic site in the lower Iron Gates, in the series with Ajmana and Velesnica (see lep-010). It belongs to the horizon in which Starčevo pottery and crouched burials appear on the Danube terraces, alongside the Mesolithic heritage of the gorge. The coordinate is approximate — the position is in the cadastral area of Mala Vrbica / Konopište, and the exact excavation is partly submerged.',
  src: [
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor: International Monographs in Prehistory',
    'Radovanović, I. 2006. Further notes on Mesolithic-Neolithic contacts in the Iron Gates. Documenta Praehistorica 33'
  ]
},

{
  id: 'lep-014',
  name: 'Aria Babi',
  local: 'Ариа Баби',
  culture: 'lep',
  phase: 'rani neolit (zaleđe Đerdapa)',
  from: -6200, to: -5500,
  country: 'Srbija',
  region: 'Borski okrug, Donji Milanovac / Boljetin, zaleđe Đerdapske klisure',
  lat: 44.5294, lon: 22.0353,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Dušan Borić i saradnici, nova iskopavanja posle 2000.',
  museum: ['Narodni muzej u Beogradu'],
  nfig: 0,
  desc: 'Jedino novo ranoneolitsko nalazište identifikovano i iskopavano u zaleđu Đerdapa posle brane — van neposredne obale Dunava. Za hronologiju prelaza mezolit–neolit važno je što pokazuje da se rani neolit širio i van potopljenih terasa. Koordinata je centar Boljetina (najbliže dokumentovano naselje u istom zaleđu); tačan položaj Aria Babi nije javno objavljen kao GPS u izvorima korišćenim ovde.',
  descEn: 'The only new Early Neolithic site identified and excavated in the hinterland of the Iron Gates after the dam — away from the immediate Danube bank. For the chronology of the Mesolithic–Neolithic transition it is important that it shows Early Neolithic also spreading beyond the flooded terraces. The coordinate is the centre of Boljetin (the nearest documented settlement in the same hinterland); the exact position of Aria Babi has not been published as GPS in the sources used here.',
  src: [
    'Bonsall, C. i Boroneanț, A. 2018. The Iron Gates Mesolithic — a brief review. L\'Anthropologie 122',
    'Starović, A. — Neolitski lokalitet Aria Babi u zaleđu Đerdapa. Arheološki pregled'
  ]
},

{
  id: 'lep-015',
  name: 'Alibeg',
  local: 'Алибег',
  culture: 'lep',
  phase: 'mezolit (ulaz u gornju klisuru)',
  from: -9000, to: -6000,
  country: 'Srbija',
  region: 'Borski okrug, ulaz u gornji Đerdap (Pescari–Alibeg)',
  lat: 44.65, lon: 21.9833,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranja i zaštitna istraživanja 1960-ih pred Đerdap I',
  museum: ['Narodni muzej u Beogradu'],
  nfig: 0,
  desc: 'Mezolitsko nalazište na ulazu u gornju đerdapsku klisuru, u nizu sa Padinom i Vlascem uzvodno. Deo je originalnog inventara Đerdapa I; položaj je danas pod vodom ili na ivici akumulacije. Koordinata je približna, po opisu ulaza u klisuru.',
  descEn: 'A Mesolithic site at the entrance to the Upper Iron Gates gorge, in the series with Padina and Vlasac upstream. It is part of the original inventory of Đerdap I; the position is today under water or on the edge of the reservoir. The coordinate is approximate, after the description of the entrance to the gorge.',
  src: [
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor',
    'Bonsall, C. 2008. The Mesolithic of the Iron Gates. U: Mesolithic Europe. Cambridge'
  ]
},

{
  id: 'lep-016',
  name: 'Kula',
  local: 'Кула',
  culture: 'lep',
  phase: 'mezolit (donji Đerdap)',
  from: -8500, to: -6000,
  country: 'Srbija',
  region: 'Borski okrug, Mihajlovac kod Negotina, donji tok Dunava',
  lat: 44.3702, lon: 22.4942,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja pred Đerdap II; obrada koštane industrije (Vitezović)',
  museum: ['Muzej Krajine, Negotin', 'Narodni muzej u Beogradu'],
  nfig: 0,
  desc: 'Mezolitsko naselje u donjem Đerdapu, nizvodno od klisure, sa dokumentovanom koštanom i rogovnom industrijom. Pripada istoj mreži nalazišta kao Schela Cladovei i Ostrovul Corbului na levoj obali. Koordinata je centar Mihajlovca; sam lokalitet Kula je na dunavskoj terasi u ataru, delimično pogođen akumulacijom.',
  descEn: 'A Mesolithic settlement in the lower Iron Gates, downstream of the gorge, with a documented bone and antler industry. It belongs to the same site network as Schela Cladovei and Ostrovul Corbului on the left bank. The coordinate is the centre of Mihajlovac; the Kula locality itself is on the Danube terrace in the cadastral area, partly affected by the reservoir.',
  src: [
    'Vitezović, S. 2011. The Mesolithic bone industry from Kula, eastern Serbia. Before Farming 2011/3',
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor',
    'Bonsall, C. i Boroneanț, A. 2018. The Iron Gates Mesolithic — a brief review. L\'Anthropologie 122'
  ]
},

{
  id: 'lep-017',
  name: 'Ostrovul Banului',
  local: 'Ostrovul Banului',
  culture: 'lep',
  phase: 'mezolit',
  from: -8500, to: -6000,
  country: 'Rumunija',
  region: 'Județ Mehedinți, dunavska ada ispod Đerdapa',
  lat: 44.5167, lon: 22.7167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rumunska zaštitna iskopavanja 1960-ih–1980-ih',
  museum: ['Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin'],
  nfig: 0,
  desc: 'Mezolitsko nalazište na dunavskoj adi u donjem Đerdapu, u istom nizu kao Ostrovul Corbului (v. lep-009) i Schela Cladovei (v. lep-008). Ada je delimično potopljena akumulacijom. Koordinata je približna.',
  descEn: 'A Mesolithic site on a Danube island in the lower Iron Gates, in the same series as Ostrovul Corbului (see lep-009) and Schela Cladovei (see lep-008). The island was partially submerged by the reservoir. The coordinate is approximate.',
  src: [
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor',
    'Boroneanț, V. 2000. Paleoliticul superior final și epipaleoliticul în zona Porților de Fier. Bucureşti'
  ]
},

{
  id: 'lep-018',
  name: 'Climente I i II',
  local: 'Peșterile Climente',
  culture: 'lep',
  phase: 'epipaleolit / rani mezolit',
  from: -9500, to: -7000,
  country: 'Rumunija',
  region: 'Județ Mehedinți, Veliki Kazan, pećine u krečnjaku',
  lat: 44.6417, lon: 22.2667,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Vasile Boroneanț, pećinska iskopavanja Đerdapa',
  museum: ['Muzeul Regiunii Porților de Fier, Drobeta-Turnu Severin'],
  nfig: 0,
  desc: 'Dve pećine u Velikom Kazanu sa epipaleolitskim i mezolitskim horizontima, deo pećinskog inventara leve obale uz Cuina Turcului (v. lep-005). Plastika tipa Lepenskog Vira ovde nije dokumentovana; značaj je hronološki i za pećinski način života pre trapezoidnih kuća na obali.',
  descEn: 'Two caves in the Great Kazan with Epipalaeolithic and Mesolithic horizons, part of the cave inventory of the left bank alongside Cuina Turcului (see lep-005). Plastic art of the Lepenski Vir type is not documented here; the significance is chronological and for the cave way of life before the trapezoidal houses on the bank.',
  src: [
    'Boroneanț, V. 2000. Paleoliticul superior final și epipaleoliticul în zona Porților de Fier. Bucureşti',
    'Bonsall, C. 2008. The Mesolithic of the Iron Gates. U: Mesolithic Europe. Cambridge'
  ]
},
);
