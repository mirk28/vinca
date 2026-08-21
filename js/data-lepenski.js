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
  src: [
    'Srejović, D. i Babović, Lj. 1983. Umetnost Lepenskog Vira. Beograd: Jugoslavija',
    'Radovanović, I. 1996. The Iron Gates Mesolithic. Ann Arbor: International Monographs in Prehistory',
    'Postavka Muzeja Lepenski Vir, Donji Milanovac — legenda uz skulpturu „Gospa od Boljetinske reke"'
  ]
}

);
