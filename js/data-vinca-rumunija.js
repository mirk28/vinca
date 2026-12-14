/* VIN · Vinčanska kultura — Rumunija (Banat, Erdelj, Oltenija)
 * U rumunskoj literaturi ista kultura ide pod imenom Vinča–Turdaș, po
 * nalazištu Turdaș (mađ. Tordos) na Mureșu.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-101',
  name: 'Turdaș — Luncă',
  local: 'Turdaș (mađ. Tordos)',
  culture: 'vin',
  phase: 'Vinča B–C (Turdaș)',
  from: -5200, to: -4600,
  country: 'Rumunija',
  region: 'Județ Hunedoara, dolina Mureșa',
  lat: 45.9000, lon: 23.0500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zsófia Torma 1875–1899; Marton Roska 1910-ih; Sabin Adrian Luca 1992–1998.',
  museum: ['Muzeul Național de Istorie a Transilvaniei, Cluj', 'Muzeul Civilizației Dacice și Romane, Deva'],
  nfig: 300,
  desc: 'Nalazište koje je dalo drugu polovinu imena kulture i najveću zbirku predmeta sa urezanim znacima u celom kompleksu. Sofija Torma je od 1875. sakupila više hiljada predmeta i prva ukazala na sličnost tih znakova sa mesopotamskim — teza koja je od tada bez prestanka u obrtu, i koja je i osnov kasnije rasprave o „vinčanskom pismu". Znaci postoje i zabeleženi su; ono što ne postoji jeste dokaz da su pismo, jer nema ponovljenih nizova dovoljne dužine ni dvojezičnih tekstova.',
  descEn: 'The site that supplied the second half of the culture\'s name and the largest collection of objects with incised signs in the entire complex. From 1875 Zsófia Torma gathered several thousand objects and was the first to note the similarity of those signs to Mesopotamian ones — a thesis in continuous circulation ever since, and the basis of the later debate on the “Vinča script”. The signs exist and are recorded; what does not exist is proof that they are writing, for there are neither repeated sequences of sufficient length nor bilingual texts.',
  finds: [
    {
      fid: 'vin-101-a', title: 'Pločica sa urezanim znacima iz Turdaša', type: 'plocica',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Muzeul Național de Istorie a Transilvaniei, Cluj',
      img: 'img/vin-101/vin-101-plocica-sa-urezanim-znacima-iz-turdasa.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Tordosi_napt%C3%A1rk%C5%91.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-101-b', title: 'Predmet sa urezanim znacima, Turdaș — snimak I', type: 'plocica',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Muzeul Național de Istorie a Transilvaniei, Cluj',
      img: 'img/vin-101/vin-101-predmet-sa-urezanim-znacima-turdas-snimak.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Tordosi_napt%C3%A1r-csillagt%C3%A9rk%C3%A9p_01.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-101-c', title: 'Predmet sa urezanim znacima, Turdaș — snimak II', type: 'plocica',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Muzeul Național de Istorie a Transilvaniei, Cluj',
      img: 'img/vin-101/vin-101-predmet-sa-urezanim-znacima-turdas-snimak-2.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Tordosi_napt%C3%A1r-csillagt%C3%A9rk%C3%A9p_02.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-101-d', title: 'Predmeti pozne turdaške kulture, zbirka u Aiudu', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'pozni Turdaș',
      museum: 'Muzeul de Istorie Aiud',
      img: 'img/vin-101/vin-101-predmeti-pozne-turdaske-kulture-zbirka-u-a.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Aiud_History_Museum_2011_-_Late_Turdas_Culture_and_Decea_Muresului_Culture_Items.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Torma, Zs. 1879. Neolith kőkorszakbeli telepek Hunyadmegyében. Erdélyi Múzeum',
    'Roska, M. 1941. A Torma Zsófia-gyűjtemény. Cluj',
    'Luca, S. A. 2001. Așezări neolitice pe valea Mureșului II: Turdaș-Luncă. Alba Iulia',
    'Winn, S. M. M. 1981. Pre-writing in Southeastern Europe: The Sign System of the Vinča Culture. Calgary'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Vin%C4%8Da_symbols'
},

{
  id: 'vin-102',
  name: 'Tărtăria',
  local: 'Tărtăria (mađ. Alsótatárlaka)',
  culture: 'vin',
  phase: 'Vinča A–B, sa spornom stratigrafijom nalaza pločica',
  from: -5300, to: -4700,
  country: 'Rumunija',
  region: 'Județ Alba, dolina Mureșa',
  lat: 45.9500, lon: 23.3167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nicolae Vlassa 1961; Sabin Adrian Luca i Marius Ciută od 2007.',
  museum: ['Muzeul Național de Istorie a Transilvaniei, Cluj'],
  nfig: 20,
  desc: 'Najcitiranije i istovremeno najproblematičnije nalazište celog kruga. Vlassa je 1961. objavio tri glinene pločice sa urezanim znacima, nađene u jami zajedno sa ljudskim kostima i sa predmetima različitog datovanja — ali položaj nalaza nije dokumentovan ni fotografijom ni planom, a beleške su nepotpune. Zbog toga se pločice ne mogu sigurno pripisati nijednom sloju, iako se u popularnoj literaturi redovno navode kao „najstarije pismo na svetu". Nalazište je u bazi upravo zato: izostavljanje ga ne bi učinilo manje citiranim.',
  descEn: 'The most cited and at the same time the most problematic site of the entire circle. In 1961 Vlassa published three clay tablets with incised signs, found in a pit together with human bones and with objects of different dating — but the find position was documented neither by photograph nor by plan, and the notes are incomplete. For that reason the tablets cannot be securely ascribed to any layer, although popular literature regularly cites them as the “oldest writing in the world”. The site is in the database precisely for that reason: omitting it would not make it less cited.',
  finds: [
    {
      fid: 'vin-102-a', title: 'Tărtărijska pločica — prva', type: 'plocica',
      material: 'pečena zemlja', h: 6, dating: 'sporno, po objavi Vinča A–B',
      museum: 'Muzeul Național de Istorie a Transilvaniei, Cluj',
      img: 'img/vin-102/vin-102-tartarijska-plocica-prva.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Tartaria_1_sml.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-102-b', title: 'Tărtărijska pločica — druga', type: 'plocica',
      material: 'pečena zemlja', dating: 'sporno, po objavi Vinča A–B',
      museum: 'Muzeul Național de Istorie a Transilvaniei, Cluj',
      img: 'img/vin-102/vin-102-tartarijska-plocica-druga.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Tartaria2.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Vlassa, N. 1963. Chronology of the Neolithic in Transylvania. Dacia 7',
    'Merlini, M. i Lazarovici, Gh. 2008. Settling discovery circumstances, dating and utilization of the Tărtăria tablets. Acta Terrae Septemcastrensis 7',
    'Makkay, J. 1990. A tartariai leletek. Budapest'
  ],
  wiki: 'https://en.wikipedia.org/wiki/T%C4%83rt%C4%83ria_tablets'
},

{
  id: 'vin-103',
  name: 'Parța — svetilište',
  local: 'Parța',
  culture: 'vin',
  phase: 'Vinča B2–C (Banatska kultura, faza Parța)',
  from: -5200, to: -4700,
  country: 'Rumunija',
  region: 'Județ Timiș, Banat, dolina Timiša',
  lat: 45.6500, lon: 21.1667,
  conf: 'srednja',
  sitetype: 'svetiliste',
  digs: 'Gheorghe Lazarovici i Florin Drașovean 1979–1988',
  museum: ['Muzeul Banatului, Timișoara'],
  nfig: 80,
  desc: 'Jedino nalazište celog vinčanskog kruga na kome je iskopana građevina koju struka bez većeg spora naziva svetilištem: prostorija sa monumentalnim glinenim oltarom i dvoglavom figurom u prirodnoj veličini, sa bikovskom glavom na jednoj i ljudskom na drugoj strani. Oltar je rekonstruisan i izložen u Temišvaru. Za katalog je važan zato što pokazuje da vinčanska kultura ima i monumentalnu plastiku, a ne samo sitnu — samo je izuzetno retka.',
  descEn: 'The only site in the entire Vinča circle where a building that the profession without serious dispute calls a sanctuary has been excavated: a room with a monumental clay altar and a life-size two-headed figure, with a bull\'s head on one side and a human head on the other. The altar has been reconstructed and is exhibited in Timișoara. For the catalogue it matters because it shows that the Vinča culture also has monumental plastic art, not only small — it is simply exceptionally rare.',
  finds: [
    {
      fid: 'vin-103-a', title: 'Replika oltara iz svetilišta u Parți', type: 'zrtvenik',
      material: 'glina, rekonstrukcija', dating: 'Vinča B2–C',
      museum: 'Muzeul Banatului, Timișoara',
      img: 'img/vin-103/vin-103-replika-oltara-iz-svetilista-u-parti.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Replica_of_the_Altar_from_the_Sanctuary_at_Parta.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-103-b', title: 'Dvoglava monumentalna figura (bik i čovek)', type: 'hibridna',
      material: 'glina na drvenoj konstrukciji', h: 200, dating: 'Vinča B2–C',
      museum: 'Muzeul Banatului, Timișoara',
      credit: 'Muzeul Banatului', license: 'zaštićeno',
      srcUrl: 'https://muzeulbanatului.ro/'
    }
  ],
  src: [
    'Lazarovici, Gh., Drașovean, F. i Maxim, Z. 2001. Parța — monografie arheologică. Timișoara: Waldpress',
    'Lazarovici, Gh. 1979. Neoliticul Banatului. Cluj-Napoca'
  ]
},

{
  id: 'vin-104',
  name: 'Uivar',
  local: 'Uivar (nem. Neuhof)',
  culture: 'vin',
  phase: 'Vinča C–D (Banatska kultura III)',
  from: -5000, to: -4500,
  country: 'Rumunija',
  region: 'Județ Timiš, Banat, dolina Bege',
  lat: 45.6167, lon: 20.9667,
  conf: 'visoka',
  sitetype: 'tel',
  digs: 'Wolfram Schier i Florin Drașovean 1998–2009 (nemačko-rumunski projekat)',
  museum: ['Muzeul Banatului, Timișoara', 'Freie Universität Berlin, studijska zbirka'],
  nfig: 120,
  desc: 'Tel opkopan rovovima, istražen kombinacijom geomagnetnog snimanja i ciljanih iskopa — metodološki najsavremenije istraženo vinčansko nalazište uopšte. Objavljena je i najbolja serija radiokarbonskih datuma za poznu fazu kulture, kojom je razjašnjen kraj vinčanskog perioda u Banatu. Plastika je obrađena zajedno sa kontekstom, po objektima, i pokazuje jasnu koncentraciju u pojedinim kućama — što je jedan od retkih stvarnih argumenata u sporu o kućnim kultnim mestima.',
  descEn: 'A tell enclosed by ditches, investigated by a combination of geomagnetic survey and targeted excavation — methodologically the most modernly researched Vinča site of all. The best radiocarbon series for the late phase of the culture has also been published, clarifying the end of the Vinča period in the Banat. Plastic art was treated together with context, by feature, and shows a clear concentration in certain houses — one of the few real arguments in the debate on household cult places.',
  src: [
    'Schier, W. i Draşovean, F. 2004. Vorbericht über die rumänisch-deutschen Ausgrabungen in Uivar. Prähistorische Zeitschrift 79',
    'Draşovean, F. i Schier, W. 2010. The Neolithic tell of Uivar. U: Beginnings — New Research in the Appearance of the Neolithic'
  ]
},

{
  id: 'vin-105',
  name: 'Zorlențu Mare',
  local: 'Zorlențu Mare',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4650,
  country: 'Rumunija',
  region: 'Județ Caraș-Severin, Banat',
  lat: 45.4167, lon: 21.8667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Ion Miloia 1930-ih; Gheorghe Lazarovici 1960-ih i 1970-ih',
  museum: ['Muzeul Banatului, Timișoara', 'Muzeul Banatului Montan, Reșița'],
  nfig: 70,
  desc: 'Jedno od nalazišta na kojima je Lazarovici izgradio periodizaciju banatskog neolita, sa dobro definisanim horizontima i brojnom plastikom. Zbirka sadrži veliki broj glava sa maskom i nekoliko prozopomorfnih poklopaca, oblika koji vezuje banatska nalazišta sa srpskim Podunavljem.',
  descEn: 'One of the sites on which Lazarovici built the periodisation of the Banat Neolithic, with well-defined horizons and numerous plastic art. The collection includes a large number of masked heads and several prosopomorphic lids, forms that link Banat sites with the Serbian Danube region.',
  src: [
    'Lazarovici, Gh. 1979. Neoliticul Banatului. Cluj-Napoca',
    'Lazarovici, Gh. 1975. Așezarea neolitică de la Zorlențu Mare. Banatica 3'
  ]
},

{
  id: 'vin-106',
  name: 'Liubcova — Orniţa',
  local: 'Liubcova — Orniţa',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4650,
  country: 'Rumunija',
  region: 'Județ Caraș-Severin, leva obala Dunava, Đerdap',
  lat: 44.7500, lon: 21.7500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Silvia Marinescu-Bîlcu i Eugen Comșa 1970-ih i 1980-ih',
  museum: ['Muzeul Banatului Montan, Reșița', 'Institutul de Arheologie „Vasile Pârvan", Bucureşti'],
  nfig: 130,
  desc: 'Naselje na rumunskoj obali Dunava naspram srpskog Đerdapa, sa jednom od najbogatijih zbirki vinčanske plastike u Rumuniji. Nalazište je važno i geografski: leži tačno na prostoru gde se vinčanska kultura naslanja na stariji đerdapski krug, pa daje uporednu građu za pitanje šta se dogodilo sa lepenskim naseljima posle dolaska poljodelstva.',
  descEn: 'A settlement on the Romanian bank of the Danube opposite the Serbian Iron Gates, with one of the richest Vinča plastic-art collections in Romania. The site also matters geographically: it lies exactly where the Vinča culture abuts the older Iron Gates circle, and so supplies comparative material for what happened to Lepenski settlements after the arrival of farming.',
  src: [
    'Luca, S. A. 1998. Liubcova-Orniţa: monografie arheologică. Târgoviște',
    'Comșa, E. 1969. Considerații cu privire la cultura Vinča în Banat. Banatica 1'
  ]
},

{
  id: 'vin-107',
  name: 'Rast',
  local: 'Rast',
  culture: 'vin',
  phase: 'Vinča C',
  from: -5000, to: -4650,
  country: 'Rumunija',
  region: 'Județ Dolj, Oltenija, leva obala Dunava',
  lat: 43.8833, lon: 23.2833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Vladimir Dumitrescu 1960–1961',
  museum: ['Muzeul Național de Istorie a României, Bucureşti', 'Muzeul Olteniei, Craiova'],
  nfig: 100,
  desc: 'Nalazište sa jednom od najpoznatijih grupa vinčanskih figurina u Rumuniji: u kući je nađen skup od više figurina zajedno, sa modelima nameštaja i minijaturnim posudama. Dumitrescuova objava iz 1980. je za taj period bila neobično podrobna u opisu položaja svakog predmeta, pa je Rast jedan od retkih ranijih nalaza koji se i danas može koristiti za pitanje konteksta.',
  descEn: 'A site with one of the best-known groups of Vinča figurines in Romania: in a house a set of several figurines was found together, with furniture models and miniature vessels. Dumitrescu\'s 1980 publication was for that period unusually thorough in describing the position of each object, so Rast is one of the rare earlier finds that can still be used for questions of context.',
  finds: [
    {
      fid: 'vin-107-a', title: 'Grupa figurina iz kuće u Rastu', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča C',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      credit: 'Muzeul Național de Istorie a României', license: 'zaštićeno',
      srcUrl: 'https://www.mnir.ro/'
    }
  ],
  src: [
    'Dumitrescu, V. 1980. The Neolithic Settlement at Rast. Oxford: BAR International Series 72',
    'Dumitrescu, V. 1968. Arta neolitică în România. Bucureşti'
  ]
},

{
  id: 'vin-108',
  name: 'Hodoni — Pocioroane',
  local: 'Hodoni',
  culture: 'vin',
  phase: 'Vinča C–D (Banatska kultura III)',
  from: -4900, to: -4550,
  country: 'Rumunija',
  region: 'Județ Timiș, Banat',
  lat: 45.9333, lon: 20.9167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Florin Draşovean i saradnici, 1980-e i 1990-e',
  museum: ['Muzeul Banatului, Timișoara'],
  nfig: 45,
  desc: 'Poznovinčansko naselje u banatskoj ravnici, iskopavano u okviru programa istraživanja banatske kulture. Zbirka plastike je karakteristična za završnu fazu: pločasta tela, malo urezanog ornamenta i porast broja zoomorfnih primeraka. Uz naselje su nađeni i grobovi, što je za ovu kulturu neobično i navodi se u sporu o pogrebnim običajima.',
  descEn: 'A Late Vinča settlement in the Banat plain, excavated within a research programme on Banat culture. The plastic-art collection is characteristic of the final phase: tablet-like bodies, little incised ornament and a rise in the number of zoomorphic examples. Burials were also found with the settlement, which is unusual for this culture and is cited in the debate on funerary customs.',
  src: [
    'Draşovean, F. i Mariş, A. 1998. Hodoni — locuirile neolitice târzii. Reşiţa',
    'Draşovean, F. 1996. Cultura Vinča târzie în Banat. Timișoara'
  ]
},

{
  id: 'vin-109',
  name: 'Foeni — Sălaș',
  local: 'Foeni — Sălaș',
  culture: 'vin',
  phase: 'Vinča A (Foeni grupa)',
  from: -5400, to: -5000,
  country: 'Rumunija',
  region: 'Județ Timiș, Banat, uz granicu sa Srbijom',
  lat: 45.5833, lon: 20.8667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Florin Draşovean 1990-ih',
  museum: ['Muzeul Banatului, Timișoara'],
  nfig: 30,
  desc: 'Nalazište po kome je nazvana Foeni grupa, najranija faza vinčanskog kruga u Banatu, koja se u literaturi navodi kao dokaz da vinčanska kultura ne nastaje na mestu iz starčevačke nego dolazi kao nova celina. Plastika je malobrojna ali tipološki jasno vinčanska od prvog horizonta, bez prelaznih oblika — što je jedan od glavnih argumenata te teze.',
  descEn: 'The site after which the Foeni group is named, the earliest phase of the Vinča circle in the Banat, cited in the literature as evidence that the Vinča culture does not arise in place from Starčevo but arrives as a new whole. Plastic art is sparse but typologically clearly Vinča from the first horizon, without transitional forms — one of the main arguments for that thesis.',
  src: [
    'Draşovean, F. 1997. Die Stufe Vinča A im Banat. U: Zwischen Karpaten und Ägäis',
    'Draşovean, F. 1996. Cultura Vinča târzie în Banat. Timișoara'
  ]
},

{
  id: 'vin-110',
  name: 'Gornea — Căunița de Sus',
  local: 'Gornea',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4650,
  country: 'Rumunija',
  region: 'Județ Caraș-Severin, Đerdap, leva obala Dunava',
  lat: 44.6833, lon: 21.8500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Gheorghe Lazarovici 1968–1972, u okviru zaštitnih radova pred izgradnju Đerdapa',
  museum: ['Muzeul Banatului Montan, Reșița'],
  nfig: 60,
  desc: 'Đerdapsko naselje iskopano u velikoj zaštitnoj kampanji pred podizanje nivoa Dunava, kao i srpska nalazišta na drugoj obali. Deo lokaliteta je pod vodom. Zbirka plastike je objavljena zajedno sa građom drugih klisurskih nalazišta i sadrži i vinčanske figurine i starije, đerdapske oblike u nižim slojevima.',
  descEn: 'An Iron Gates settlement excavated in a large rescue campaign before the raising of the Danube level, like the Serbian sites on the other bank. Part of the locality is under water. The plastic-art collection was published together with material from other gorge sites and includes both Vinča figurines and older Iron Gates forms in the lower layers.',
  src: [
    'Lazarovici, Gh. 1977. Gornea — preistorie. Reşiţa',
    'Lazarovici, Gh. 1979. Neoliticul Banatului. Cluj-Napoca'
  ]
},

{
  id: 'vin-111',
  name: 'Balta Sărată',
  local: 'Balta Sărată (Caransebeș)',
  culture: 'vin',
  phase: 'Vinča B–C (Banatska kultura II)',
  from: -5200, to: -4650,
  country: 'Rumunija',
  region: 'Județ Caraș-Severin, Banat, dolina Timiša',
  lat: 45.4000, lon: 22.2167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Gheorghe Lazarovici i saradnici, 1960-e i 1970-e; kasnija revizijska istraživanja',
  museum: ['Muzeul Județean de Etnografie și al Regimentului de Graniță, Caransebeș'],
  nfig: 50,
  desc: 'Naselje u gornjem toku Timiša, jedno od nalazišta koja definišu banatsku varijantu vinčanske kulture u brdskom pojasu. Zbirka sadrži veći broj figurina i žrtvenika, i objavljena je u okviru sinteze o banatskom neolitu.',
  descEn: 'A settlement on the upper Timiș, one of the sites that define the Banat variant of the Vinča culture in the hill belt. The collection includes a larger number of figurines and altars, and was published within a synthesis on the Banat Neolithic.',
  src: [
    'Lazarovici, Gh. 1979. Neoliticul Banatului. Cluj-Napoca',
    'Lazarovici, Gh. i Săcărin, C. 1979. Așezarea de la Balta Sărată. Banatica 5'
  ]
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */

{
  id: 'vin-112',
  name: 'Alba Iulia — Lumea Nouă',
  local: 'Alba Iulia — Lumea Nouă',
  culture: 'vin',
  phase: 'Vinča B–C; zatim grupa Foeni i Petrești',
  from: -5200, to: -4500,
  country: 'Rumunija',
  region: 'Județ Alba, grad Alba Iulia, srednji Mureș',
  lat: 46.0669, lon: 23.57,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Otkriveno slučajno 1942; Ion Berciu 1944–1947; Iuliu Paul i Ioan Al. Aldea 1995–1996; Mihai Gligor, zaštitna iskopavanja 2002–2008.',
  digsEn: 'Discovered by chance in 1942; Ion Berciu 1944–1947; Iuliu Paul and Ioan Al. Aldea 1995–1996; Mihai Gligor, rescue excavations 2002–2008.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Prostrano neolitsko i eneolitsko naselje — više od 40 ha — u istoimenoj četvrti Alba Iulije, sa slojevima Vinče B i C, grupe Foeni i petreštske kulture. U literaturi se vezuje i za pojam „kulture slikane keramike". Gligorova iskopavanja otkrila su razglobljene ljudske ostatke više osoba, koji su postali posebna tema pogrebne arheologije Erdelja. Zajednice grupe Foeni ostavile su ovde i antropomorfne i zoomorfne figurine od pečene zemlje. Koordinata je središte naselja, ne tačka samog nalazišta.',
  descEn: 'An extensive Neolithic and Eneolithic settlement — more than 40 ha — in the district of the same name in Alba Iulia, with layers of Vinča B and C, the Foeni group and the Petrești culture. In the literature it is also linked to the notion of a “painted pottery culture”. Gligor\'s excavations uncovered disarticulated human remains of several individuals, which have become a topic of their own in the funerary archaeology of Transylvania. The Foeni group communities also left anthropomorphic and zoomorphic terracotta figurines here. The coordinate is the centre of the settlement, not the point of the site itself.',
  src: [
    'Berciu, D. i Berciu, I. 1949. Săpături și cercetări arheologice în anii 1944–1947. Apulum 3',
    'Gligor, M. 2009. Așezarea neolitică și eneolitică de la Alba Iulia-Lumea Nouă în lumina noilor cercetări. Cluj-Napoca',
    'Kogălniceanu, R., Gligor, M. i Curcă, R.-G. (ur.) 2015. Homines, Funera, Astra 2: Life Beyond Death in Ancient Times (Romanian Case Studies). Oxford: Archaeopress'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Lumea_Nou%C4%83'
},

{
  id: 'vin-113',
  name: 'Orăștie — Dealul Pemilor, punct X2',
  local: 'Orăștie — Dealul Pemilor (punct X2)',
  culture: 'vin',
  phase: 'Turdaș',
  from: -5000, to: -4600,
  country: 'Rumunija',
  region: 'Județ Hunedoara, dolina Mureșa',
  lat: 45.8368, lon: 23.1958,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Sabin Adrian Luca 1992–1997, ponovo 2000.',
  digsEn: 'Sabin Adrian Luca 1992–1997, again in 2000.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Turdaško naselje u istom delu doline Mureșa kao eponimni Turdaș (v. vin-101), istraženo devedesetih godina sa zatvorenim celinama. Radiokarbonski datumi iz zemunica B1 i B2 (kampanja 1994) među najstarijima su za Turdaș i jedan su od oslonaca Lucine hronologije kulture. Luca je objavio i ritualni kompleks sa nalazišta. Koordinata je središte naselja, ne tačka samog nalazišta.',
  descEn: 'A Turdaș settlement in the same stretch of the Mureș valley as the eponymous Turdaș (see vin-101), investigated in the 1990s with closed contexts. Radiocarbon dates from pit houses B1 and B2 (1994 campaign) are among the oldest for Turdaș and are one of the supports of Luca\'s chronology of the culture. Luca also published a ritual complex from the site. The coordinate is the centre of the settlement, not the point of the site itself.',
  src: [
    'Luca, S. A. 1997. Așezări neolitice pe valea Mureșului (I). Habitatul turdășean de la Orăștie-Dealul Pemilor (punct X2). Bibliotheca Musei Apulensis 4. Alba Iulia',
    'Luca, S. A. 2001. Așezări neolitice pe valea Mureșului II: Turdaș-Luncă. Alba Iulia'
  ]
}
);
