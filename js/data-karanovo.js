/* KAR · Karanovo–Gumelnița–Kodžadermen
 * Eneolitski kompleks istočnog Balkana: Karanovo V–VI u Bugarskoj, Gumelnița u
 * južnoj Rumuniji, Kodžadermen u Dobrudži. Naselja su telovi. Ovde figurina
 * prestaje da bude samo kućni predmet i ulazi u grob i u ostavu, a repertoar se
 * širi na zlato, kost i mermer.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'kar-001',
  name: 'Karanovo — tel',
  local: 'Караново',
  culture: 'kar',
  phase: 'Karanovo V–VI (nad slojevima Karanovo I–IV)',
  from: -4900, to: -4000,
  country: 'Bugarska',
  region: 'Oblast Sliven, Nova Zagora, Gornotrakijska nizija',
  lat: 42.5083, lon: 26.0139,
  conf: 'visoka',
  sitetype: 'tel',
  digs: 'Vasil Mikov i Georgi Georgiev 1936–1957; bugarsko-austrijski projekat (Stefan Hiller, Vassil Nikolov) 1984–1992.',
  museum: ['NAIM, Sofija', 'Istoričeski muzej Nova Zagora'],
  nfig: 250,
  desc: 'Tel visok trinaest metara i najvažniji stratigrafski repar celog istočnog Balkana: iz njegovog profila izvedena je periodizacija Karanovo I–VII, koja se za bugarski neolit i eneolit koristi kao što se Vinča A–D koristi za centralni Balkan. Sedam glavnih slojeva pokriva više od dva milenijuma neprekidnog života na istom mestu, što je pojava koju centralnobalkanska naselja ne poznaju. Plastika je brojna u svim slojevima i menja se zajedno sa keramikom, pa je Karanovo i tipološki niz, ne samo hronološki.',
  descEn: 'A tell thirteen metres high and the most important stratigraphic benchmark of the entire eastern Balkans: from its profile the Karanovo I–VII periodisation was derived, which for the Bulgarian Neolithic and Eneolithic is used as Vinča A–D is for the central Balkans. Seven main layers cover more than two millennia of continuous life on the same spot, a phenomenon that central Balkan settlements do not know. Plastic art is abundant in all layers and changes together with the pottery, so Karanovo is also a typological sequence, not only a chronological one.',
  src: [
    'Georgiev, G. I. 1961. Kulturgruppen der Jungstein- und der Kupferzeit in der Ebene von Thrazien. U: L\'Europe à la fin de l\'âge de la pierre. Praha',
    'Hiller, S. i Nikolov, V. (ur.) 1997–2005. Karanovo I–IV. Wien–Salzburg',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Karanovo_culture'
},

{
  id: 'kar-002',
  name: 'Varna — nekropola',
  local: 'Варненски халколитен некропол',
  culture: 'kar',
  phase: 'Varna, uporedivo sa Karanovo VI',
  from: -4600, to: -4200,
  country: 'Bugarska',
  region: 'Oblast Varna, zapadna industrijska zona kod Varnenskog jezera',
  lat: 43.2117, lon: 27.8500,
  conf: 'srednja',
  sitetype: 'nekropola',
  digs: 'Ivan Ivanov od 1972; Vladimir Slavčev i Regionalni muzej kasnije',
  museum: ['Arheologičeski muzej Varna'],
  nfig: 60,
  desc: 'Nekropola sa najstarijim obrađenim zlatom na svetu: u tri stotine grobova nađeno je oko šest kilograma zlatnih predmeta, i to raspoređeno krajnje neravnomerno — grob 43 sam sadrži više zlata nego svi ostali poznati nalazi tog vremena zajedno. Za katalog plastike su najvažniji simbolički grobovi bez pokojnika, tzv. kenotafi, u kojima su nađene glinene maske sa zlatnim aplikacijama na mestu očiju i usta, i pločasti zlatni idoli. Varna je mesto na kome se vidi da eneolitska figurina više nije samo kućni predmet nego i oznaka položaja u zajednici.',
  descEn: 'A necropolis with the oldest worked gold in the world: in three hundred graves about six kilograms of gold objects were found, distributed extremely unevenly — Grave 43 alone contains more gold than all other known finds of that time combined. For the catalogue of plastic art the most important are the symbolic graves without the deceased, so-called cenotaphs, in which clay masks with gold applications at the place of the eyes and mouth were found, and flat gold idols. Varna is the place where one sees that the Eneolithic figurine is no longer only a household object but also a marker of position in the community.',
  finds: [
    {
      fid: 'kar-002-a', title: 'Glinena glava u prirodnoj veličini iz varnenske nekropole', type: 'prosopomorfna',
      material: 'pečena zemlja', dating: 'Varna, oko 4500. p.n.e.',
      museum: 'Arheologičeski muzej Varna',
      img: 'img/kar-002/kar-002-glinena-glava-u-prirodnoj-velicini-iz-varn.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Human-sized_clay_head_found_at_Varna_necropolis.png',
      credit: 'Wikimedia Commons', license: 'slobodna'
    },
    {
      fid: 'kar-002-b', title: 'Zlatni predmeti iz groba 43', type: 'nakit',
      material: 'zlato', dating: 'Varna, oko 4500. p.n.e.',
      museum: 'Arheologičeski muzej Varna', inv: 'grob 43',
      credit: 'Arheologičeski muzej Varna', license: 'zaštićeno',
      srcUrl: 'https://www.archaeo.museumvarna.com/'
    }
  ],
  src: [
    'Ivanov, I. 1978. Săkroviščata na Varnenskija halkoliten nekropol. Sofija',
    'Slavčev, V. 2010. The Varna Eneolithic Necropolis. U: The Lost World of Old Europe. Princeton',
    'Higham, T. i dr. 2007. New perspectives on the Varna cemetery. Antiquity 81'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Varna_Necropolis'
},

{
  id: 'kar-003',
  name: 'Hotnica',
  local: 'Хотница',
  culture: 'kar',
  phase: 'Karanovo VI (Kodžadermen–Gumelnița–Karanovo VI)',
  from: -4600, to: -4000,
  country: 'Bugarska',
  region: 'Oblast Veliko Tarnovo, dolina Bohota',
  lat: 43.2167, lon: 25.5333,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Nikola Angelov 1950-e i 1960-e',
  museum: ['Regionalen istoričeski muzej Veliko Tarnovo', 'NAIM, Sofija'],
  nfig: 90,
  desc: 'Tel poznat po dvema stvarima: po ostavi od četrdeset četiri zlatna predmeta, među najstarijim zlatnim nalazima uopšte, i po grupnom nalazu glinenih figurina koji se u literaturi navodi kao „Porodica" — više figura nađenih zajedno u jednoj kući. Kombinacija je za ovaj katalog ključna, jer pokazuje da u eneolitu paralelno postoje dva reda predstava: masovna glinena i retka zlatna, i da se ne isključuju.',
  descEn: 'A tell known for two things: for a hoard of forty-four gold objects, among the oldest gold finds altogether, and for a group find of clay figurines cited in the literature as the “Family” — several figures found together in one house. The combination is key for this catalogue, because it shows that in the Eneolithic two orders of representation exist in parallel: mass clay and rare gold, and that they do not exclude each other.',
  finds: [
    {
      fid: 'kar-003-a', title: 'Zlatna ostava iz Hotnice', type: 'nakit',
      material: 'zlato', dating: 'Karanovo VI, oko 4300. p.n.e.',
      museum: 'Regionalen istoričeski muzej Veliko Tarnovo',
      credit: 'Regionalen istoričeski muzej Veliko Tarnovo', license: 'zaštićeno',
      srcUrl: 'https://en.wikipedia.org/wiki/Hotnitsa'
    }
  ],
  src: [
    'Angelov, N. 1959. Zlatnoto săkrovišče ot Hotnica. Arheologija 1',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-004',
  name: 'Ovčarovo',
  local: 'Овчарово',
  culture: 'kar',
  phase: 'Poljanica i Karanovo V–VI',
  from: -4700, to: -4200,
  country: 'Bugarska',
  region: 'Oblast Targovište, severoistočna Bugarska',
  lat: 43.2833, lon: 26.5167,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Henrieta Todorova 1971–1974',
  museum: ['NAIM, Sofija', 'Regionalen istoričeski muzej Targovište'],
  nfig: 110,
  desc: 'Tel iz koga potiče najpoznatiji „kultni skup" evropskog eneolita: dvadeset šest sitnih glinenih predmeta nađenih zajedno — četiri figurine, tri stočića, tri posude, devet stolica i tri bubnja — u literaturi poznatih kao minijaturna kultna scena. Nalaz je važan zato što je celina, sa poznatim brojem i sastavom komada, a ne pojedinačan predmet iz zapune. Todorova ga je objavila kao dokaz da su figurine deo scenskog kompleta, a ne samostalne slike božanstava.',
  descEn: 'A tell from which comes the best-known “cult assemblage” of the European Eneolithic: twenty-six small clay objects found together — four figurines, three little tables, three vessels, nine chairs and three drums — known in the literature as a miniature cult scene. The find matters because it is a whole, with a known number and composition of pieces, not a single object from fill. Todorova published it as evidence that figurines are part of a scenic set, not standalone images of deities.',
  finds: [
    {
      fid: 'kar-004-a', title: 'Kultna scena sa tela Ovčarovo', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Karanovo V–VI',
      museum: 'NAIM, Sofija',
      img: 'img/kar-004/kar-004-kultna-scena-sa-tela-ovcarovo.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Cult_scene_Ovcharovo_tell.jpg',
      credit: 'Filipov Ivo / Wikimedia Commons', license: 'CC BY-SA 4.0'
    },
    {
      fid: 'kar-004-b', title: 'Minijaturna kultna scena, drugi snimak', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Karanovo V–VI',
      museum: 'NAIM, Sofija',
      img: 'img/kar-004/kar-004-minijaturna-kultna-scena-drugi-snimak.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Ovcharovo_tell%2C_miniature_culture_scene%2C_Bulgaria%2C_6th_millennium_BC.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA 4.0'
    },
    {
      fid: 'kar-004-c', title: 'Kultna scena u postavci muzeja u Sofiji', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Karanovo V–VI',
      museum: 'NAIM, Sofija',
      img: 'img/kar-004/kar-004-kultna-scena-u-postavci-muzeja-u-sofiji.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Sofia_-_Clay_Prehistoric_Cult_Scene.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Todorova, H. i dr. 1983. Ovčarovo. Sofija: Izdatelstvo na BAN',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-005',
  name: 'Goljamo Delčevo',
  local: 'Голямо Делчево',
  culture: 'kar',
  phase: 'Karanovo V–VI (Varna i Kodžadermen)',
  from: -4700, to: -4100,
  country: 'Bugarska',
  region: 'Oblast Varna, dolina Provadijske reke',
  lat: 43.1500, lon: 27.3167,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Henrieta Todorova 1968–1971',
  museum: ['Arheologičeski muzej Varna', 'NAIM, Sofija'],
  nfig: 80,
  desc: 'Tel sa nekropolom pored njega, oboje iskopano u celini — retka prilika da se plastika iz naselja i grobni inventar sa istog mesta uporede. Todorova je na osnovu Goljamog Delčeva i Ovčarova postavila periodizaciju eneolita severoistočne Bugarske koja se i danas koristi.',
  descEn: 'A tell with a necropolis beside it, both excavated in full — a rare chance to compare plastic art from the settlement and the grave inventory from the same place. On the basis of Goljamo Delčevo and Ovčarovo, Todorova established the periodisation of the Eneolithic of north-eastern Bulgaria that is still used today.',
  src: [
    'Todorova, H. i dr. 1975. Selištnata mogila pri Goljamo Delčevo. Sofija',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-006',
  name: 'Ruse — tel',
  local: 'Русенска селищна могила',
  culture: 'kar',
  phase: 'Karanovo V–VI',
  from: -4600, to: -4000,
  country: 'Bugarska',
  region: 'Oblast Ruse, desna obala Dunava',
  lat: 43.8500, lon: 25.9667,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Vasil Mikov i Nikola Džambazov 1948–1953',
  museum: ['Regionalen istoričeski muzej Ruse', 'NAIM, Sofija'],
  nfig: 70,
  desc: 'Dunavski tel nasuprot rumunskoj obali, sa slojevima poznog eneolita i sa zbirkom plastike u kojoj se jasno vidi da su bugarska i rumunska strana Dunava jedna kulturna celina — Kodžadermen na jugu i Gumelnița na severu su ista pojava pod dva imena. Nalazište je delimično uništeno gradskom izgradnjom.',
  descEn: 'A Danube tell opposite the Romanian bank, with Late Eneolithic layers and with an assemblage of plastic art in which one clearly sees that the Bulgarian and Romanian sides of the Danube are one cultural whole — Kodžadermen in the south and Gumelnița in the north are the same phenomenon under two names. The site was partly destroyed by urban construction.',
  src: [
    'Georgiev, G. I. i Angelov, N. 1952–1957. Razkopki na selištnata mogila do Ruse. Izvestija na Arheologičeskija institut 18, 21',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-007',
  name: 'Azmaška mogila',
  local: 'Азмашка селищна могила',
  culture: 'kar',
  phase: 'Karanovo I–VI',
  from: -4700, to: -4000,
  country: 'Bugarska',
  region: 'Oblast Stara Zagora, Gornotrakijska nizija',
  lat: 42.4333, lon: 25.6333,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Georgi Georgiev 1960–1963',
  museum: ['Regionalen istoričeski muzej Stara Zagora', 'NAIM, Sofija'],
  nfig: 60,
  desc: 'Tel u trakijskoj niziji sa dugim nizom slojeva i sa plastikom koja pokriva ceo raspon od ranog neolita do poznog eneolita. Za katalog je koristan kao kontrolni niz uz Karanovo: dva tela na trideset kilometara razdaljine, sa istim slojevima, omogućavaju da se proveri da li je tipološki razvoj plastike lokalna ili regionalna pojava.',
  descEn: 'A tell in the Thracian Plain with a long sequence of layers and with plastic art covering the full range from the Early Neolithic to the Late Eneolithic. For the catalogue it is useful as a control sequence alongside Karanovo: two tells thirty kilometres apart, with the same layers, make it possible to check whether the typological development of plastic art is a local or a regional phenomenon.',
  src: [
    'Georgiev, G. I. 1965. Azmaška selištna mogila kraj Stara Zagora. Arheologija 7',
    'Nikolov, V. 2007. Neolitni kulturi v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-008',
  name: 'Junacite',
  local: 'Юнаците',
  culture: 'kar',
  phase: 'Karanovo VI i prelaz u bronzano doba',
  from: -4700, to: -3900,
  country: 'Bugarska',
  region: 'Oblast Pazardžik, Gornotrakijska nizija',
  lat: 42.1667, lon: 24.2833,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Vasil Mikov 1939; bugarsko-ruski i bugarsko-grčki projekti od 1976.',
  museum: ['Regionalen istoričeski muzej Pazardžik', 'NAIM, Sofija'],
  nfig: 100,
  desc: 'Jedan od najvećih telova u Bugarskoj, sa slojem poznog eneolita koji se završava nasilnim uništenjem — u sloju gorevine nađeni su i skeleti ljudi koji nisu sahranjeni. Nalazište je zato jedan od glavnih argumenata u raspravi o kraju balkanskog eneolita, o kome se u literaturi decenijama spori da li je posledica upada sa istoka, klimatske promene ili unutrašnjeg raspada.',
  descEn: 'One of the largest tells in Bulgaria, with a Late Eneolithic layer that ends in violent destruction — in the burnt layer skeletons of people who were not buried were also found. The site is therefore one of the main arguments in the debate on the end of the Balkan Eneolithic, about which the literature has for decades disputed whether it is the result of an incursion from the east, climatic change, or internal collapse.',
  finds: [
    {
      fid: 'kar-008-a', title: 'Sedeći idol iz oblasti Pazardžika', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'V milenijum p.n.e.',
      museum: 'Naturhistorisches Museum, Wien',
      img: 'img/kar-008/kar-008-sedeci-idol-iz-oblasti-pazardzika.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:NHM_-_Pazardzik_Sitzidol.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Katinčarov, R. i Matsanova, V. 1993. Junacite — selištna mogila. Sofija',
    'Merkyte, I. 2005. Lîga: Copper Age Strategies in Bulgaria. Acta Archaeologica 76'
  ]
},

{
  id: 'kar-009',
  name: 'Gradešnica',
  local: 'Градешница',
  culture: 'kar',
  phase: 'Gradešnica, neposredno pre Karanova V–VI',
  from: -5000, to: -4500,
  country: 'Bugarska',
  region: 'Oblast Vraca, severozapadna Bugarska',
  lat: 43.4667, lon: 23.1000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bogdan Nikolov 1969–1974',
  museum: ['Regionalen istoričeski muzej Vraca'],
  nfig: 45,
  desc: 'Nalazište iz koga potiče glinena pločica sa urezanim znacima, u literaturi poznata kao gradešnička pločica, jedan od najčešće navođenih primeraka u raspravi o „balkanskom pismu". Kao i sa turdaškim i tartarijskim pločicama (v. vin-101 i vin-102), znaci postoje i nesporni su; ono što ne postoji jeste dokaz da čine pismo. Naselje je i inače bogato plastikom pozne neolitske faze.',
  descEn: 'A site from which comes a clay plaque with incised signs, known in the literature as the Gradešnica plaque, one of the most frequently cited examples in the debate on “Balkan writing”. As with the Turdaş and Tărtăria plaques (see vin-101 and vin-102), the signs exist and are undisputed; what does not exist is proof that they constitute writing. The settlement is otherwise also rich in plastic art of the Late Neolithic phase.',
  finds: [
    {
      fid: 'kar-009-a', title: 'Gradešnička pločica, prednja strana', type: 'plocica',
      material: 'pečena zemlja', dating: 'oko 4800–4500. p.n.e.',
      museum: 'Regionalen istoričeski muzej Vraca',
      img: 'img/kar-009/kar-009-gradesnicka-plocica-prednja-strana.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Gradeshnitsa_front.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Nikolov, B. 1974. Gradešnica. Sofija: Nauka i izkustvo',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-010',
  name: 'Slatino — Čardako',
  local: 'Слатино',
  culture: 'kar',
  phase: 'pozni neolit i rani eneolit jugozapadne Bugarske',
  from: -4900, to: -4300,
  country: 'Bugarska',
  region: 'Oblast Kjustendil, dolina Strume',
  lat: 42.2833, lon: 22.9000,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Jordan Čohadžiev 1980-e i 1990-e',
  museum: ['Regionalen istoričeski muzej Kjustendil'],
  nfig: 40,
  desc: 'Nalazište u dolini Strume, poznato po velikoj zbirci modela kuća — glinenih maketa sa krovom, vratima i ognjištem, koje su najbolji izvor o izgledu eneolitske kuće u ovom delu Balkana. Za katalog je važno zato što pokazuje da model kuće u ovom krugu nije retkost nego zaseban i razvijen tip predmeta, uporediv sa figurinom po broju.',
  descEn: 'A site in the Struma valley, known for a large assemblage of house models — clay miniatures with roof, door and hearth, which are the best source on the appearance of the Eneolithic house in this part of the Balkans. For the catalogue it is important because it shows that the house model in this circle is not a rarity but a separate and developed object type, comparable to the figurine in number.',
  src: [
    'Čohadžiev, S. 2006. Slatino — praistoričeski selišta. Veliko Tarnovo',
    'Nikolov, V. 2007. Neolitni kulturi v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-011',
  name: 'Vinica',
  local: 'Виница',
  culture: 'kar',
  phase: 'Karanovo V–VI (Kodžadermen)',
  from: -4600, to: -4100,
  country: 'Bugarska',
  region: 'Oblast Šumen, severoistočna Bugarska',
  lat: 43.4833, lon: 27.0000,
  conf: 'niska',
  sitetype: 'tel',
  digs: 'Todor Ivanov i saradnici, 1970-e',
  museum: ['Regionalen istoričeski muzej Šumen'],
  nfig: 35,
  desc: 'Manji tel severoistočne Bugarske, u istom krugu kao Ovčarovo i Goljamo Delčevo, sa zbirkom eneolitske plastike i sa dobro sačuvanim planom naselja. U bazi je da mreža telova u ovom delu Bugarske ne izgleda kao tri izolovane tačke — telovi su tu stajali na po deset do dvadeset kilometara razdaljine.',
  descEn: 'A smaller tell of north-eastern Bulgaria, in the same circle as Ovčarovo and Goljamo Delčevo, with an assemblage of Eneolithic plastic art and with a well-preserved settlement plan. It is in the database so that the network of tells in this part of Bulgaria does not look like three isolated points — the tells here stood at intervals of ten to twenty kilometres.',
  src: [
    'Ivanov, T. 1978. Selištnata mogila pri Vinica. Izvestija na Narodnija muzej Šumen',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-012',
  name: 'Gumelnița — Olteniţa',
  local: 'Gumelnița',
  culture: 'kar',
  phase: 'Gumelnița A1–B1 (tipsko nalazište)',
  from: -4600, to: -3900,
  country: 'Rumunija',
  region: 'Județ Călărași, Olteniţa, leva obala Dunava',
  lat: 44.0833, lon: 26.6333,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Vladimir Dumitrescu 1925–1960; savremena istraživanja od 1990-ih',
  museum: ['Muzeul Civilizaţiei Gumelniţa, Olteniţa', 'Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 200,
  desc: 'Tipsko nalazište gumelnicke kulture, dunavskog pandana bugarskom Kodžadermenu i Karanovu VI. Dumitrescuova iskopavanja su dala periodizaciju Gumelnița A1–B1 i veliku zbirku plastike, uključujući i figurine koje drže posudu — oblik koji povezuje ljudsku predstavu sa obredom u kome se nešto nudi ili prinosi.',
  descEn: 'The type site of the Gumelnița culture, the Danube counterpart of Bulgarian Kodžadermen and Karanovo VI. Dumitrescu’s excavations produced the Gumelnița A1–B1 periodisation and a large assemblage of plastic art, including figurines that hold a vessel — a form that links the human representation with a rite in which something is offered or presented.',
  finds: [
    {
      fid: 'kar-012-a', title: 'Figurina koja drži posudu, Olteniţa', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița, 4600–3900. p.n.e.',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/kar-012/kar-012-figurina-koja-drzi-posudu-oltenita.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Oltenita_deity_holding_pot_gurnelnita_4600-3900_mnir.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-012-b', title: 'Zlatni privesak u obliku idola', type: 'nakit',
      material: 'zlato', dating: 'Gumelnița',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/kar-012/kar-012-zlatni-privesak-u-obliku-idola.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Pandativ_de_aur_din_neolitic_%28idol%29_%28Gumelnita%29.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Dumitrescu, V. 1925. Fouilles de Gumelniţa. Dacia 2',
    'Dumitrescu, V. 1966. Gumelniţa — sondajul stratigrafic din 1960. Studii și Cercetări de Istorie Veche 17',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Gumelni%C8%9Ba%E2%80%93Karanovo_culture'
},

{
  id: 'kar-013',
  name: 'Vidra',
  local: 'Vidra — Măgura Fetelor',
  culture: 'kar',
  phase: 'Boian i Gumelnița A1–A2',
  from: -4700, to: -3900,
  country: 'Rumunija',
  region: 'Județ Giurgiu, dolina Sabara, blizu Bukurešta',
  lat: 44.2833, lon: 26.1333,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Dinu Rosetti 1931–1934',
  museum: ['Muzeul Municipiului Bucureşti', 'Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 150,
  desc: 'Tel u okolini Bukurešta, sa jednom od najvećih i najranije objavljenih zbirki gumelnicke plastike. Rosetijeva iskopavanja tridesetih godina dala su materijal koji je i danas osnovni uzorak za tipologiju: uz glinene figurine, tu su i kostani pločasti idoli tipa „en violon", oblik koji balkanski eneolit deli sa egejskim i anadolskim svetom.',
  descEn: 'A tell in the vicinity of Bucharest, with one of the largest and earliest published assemblages of Gumelnița plastic art. Rosetti’s excavations of the 1930s produced material that is still the basic sample for typology: besides clay figurines, there are also bone flat idols of the “en violon” type, a form that the Balkan Eneolithic shares with the Aegean and Anatolian world.',
  finds: [
    {
      fid: 'kar-013-a', title: 'Ženska antropomorfna figurina iz Vidre', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      img: 'img/kar-013/kar-013-zenska-antropomorfna-figurina-iz-vidre.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Anthropomorphic_female_clay_figurine%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_%28BMM%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-013-b', title: 'Antropomorfne glinene figurine iz Vidre', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      img: 'img/kar-013/kar-013-antropomorfne-glinene-figurine-iz-vidre.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Anthropomorphic_clay_figurines%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_%28BMM%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-013-c', title: 'Kostani idol tipa „en violon"', type: 'nakit',
      material: 'kost', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      img: 'img/kar-013/kar-013-kostani-idol-tipa-en-violon.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:%22En_violon%22_-_type_bone_figurine%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_%28BMM%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-013-d', title: 'Pločasta figurina od kosti velikog sisara', type: 'nakit',
      material: 'kost', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      img: 'img/kar-013/kar-013-plocasta-figurina-od-kosti-velikog-sisara.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Anthropomorphic_flat_figurine_made_from_the_leg_bone_of_a_large_mammal%2C_by_Gumelni%C8%9Ba_Culture%2C_BMM.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Rosetti, D. V. 1934. Săpăturile de la Vidra. Bucureşti',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ]
},

{
  id: 'kar-014',
  name: 'Sultana — Malu Roșu',
  local: 'Sultana — Malu Roșu',
  culture: 'kar',
  phase: 'Gumelnița A2–B1',
  from: -4600, to: -3900,
  country: 'Rumunija',
  region: 'Județ Călărași, uz jezero Mostištea',
  lat: 44.2500, lon: 26.6833,
  conf: 'visoka',
  sitetype: 'tel',
  digs: 'Ioan Andrieșescu 1920-e; Done Șerbănescu od 1974; Cătălin Lazăr i saradnici od 2000-ih',
  museum: ['Muzeul Dunării de Jos, Călărași', 'Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 130,
  desc: 'Jedno od najbolje istraženih gumelnickih nalazišta danas, sa naseljem i nekropolom i sa savremenom dokumentacijom nalaza. Odavde potiče i poznata figurina sa dvema licima i niz pločastih koštanih idola. Nalazište se stalno gubi zbog erozije obale jezera, pa se iskopavanja delom vode kao spasavanje.',
  descEn: 'One of the best-researched Gumelnița sites today, with settlement and necropolis and with modern find documentation. From here also comes the well-known figurine with two faces and a series of flat bone idols. The site is continually lost to erosion of the lake shore, so excavations are partly conducted as rescue work.',
  finds: [
    {
      fid: 'kar-014-a', title: 'Pločaste kostane figurine iz Sultane i Vidre', type: 'nakit',
      material: 'kost', dating: 'Gumelnița',
      museum: 'Muzeul Dunării de Jos, Călărași',
      img: 'img/kar-014/kar-014-plocaste-kostane-figurine-iz-sultane-i-vid.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Flat_anthropomorphic_bone_figurines%2C_by_Gumelni%C8%9Ba_Culture%2C_Vidra_%28BMM%29%2C_Sultana_-_Malu_Ro%C8%99u%2C_S%C4%83rule%C8%99ti_-_M%C4%83gureni_Movil%C4%83_%28MGCO%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-014-b', title: 'Figurine od pečene zemlje, Gumelnița B i Sultana', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița B',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/kar-014/kar-014-figurine-od-pecene-zemlje-gumelnita-b-i-su.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Gumelnita_-_Figurine_din_teracot%C4%83_Sultana.jpg',
      credit: 'Vladimir Dumitrescu, objava iz 1937.', license: 'javno dobro'
    }
  ],
  src: [
    'Lazăr, C. i dr. 2012. The Eneolithic cemetery from Sultana-Malu Roșu. Studii de Preistorie 9',
    'Șerbănescu, D. 2002. Sultana-Malu Roșu — considerații preliminare. Cultură și Civilizație la Dunărea de Jos 19'
  ]
},

{
  id: 'kar-015',
  name: 'Căscioarele — Ostrovel',
  local: 'Căscioarele — Ostrovel',
  culture: 'kar',
  phase: 'Boian, Gumelnița A1–A2',
  from: -4700, to: -3900,
  country: 'Rumunija',
  region: 'Județ Călărași, ada u jezeru Cătălui uz Dunav',
  lat: 44.1667, lon: 26.3333,
  conf: 'srednja',
  sitetype: 'svetiliste',
  digs: 'Vladimir Dumitrescu 1962–1970',
  museum: ['Muzeul Național de Istorie a României, Bucureşti', 'Muzeul Dunării de Jos, Călărași'],
  nfig: 90,
  desc: 'Nalazište sa objektom koji se u literaturi navodi kao jedini nesporni neolitski hram u južnoj Rumuniji: prostorija sa dva oslikana stupca i sa slikanim geometrijskim ornamentom po zidovima. Odavde potiče i najpoznatiji model svetilišta u celom balkanskom eneolitu — glinena maketa na četiri noge sa četiri kućice na platformi. Zato je nalazište u bazi vođeno kao svetilište, a ne kao naselje, iako je i naselje postojalo.',
  descEn: 'A site with a structure cited in the literature as the only undisputed Neolithic temple in southern Romania: a room with two painted pillars and with painted geometric ornament on the walls. From here also comes the best-known sanctuary model in the entire Balkan Eneolithic — a clay miniature on four legs with four little houses on a platform. For that reason the site is entered in the database as a sanctuary, not as a settlement, although a settlement also existed.',
  finds: [
    {
      fid: 'kar-015-a', title: 'Model svetilišta sa četiri kućice', type: 'model-kuce',
      material: 'pečena zemlja', dating: 'Gumelnița A2',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      credit: 'Muzeul Național de Istorie a României', license: 'zaštićeno',
      srcUrl: 'https://en.wikipedia.org/wiki/C%C4%83scioarele'
    }
  ],
  src: [
    'Dumitrescu, V. 1965. Principalele rezultate ale primelor două campanii de săpături din așezarea neolitică de la Căscioarele. Studii și Cercetări de Istorie Veche 16',
    'Dumitrescu, V. 1970. Édifice destiné au culte découvert dans la couche Boian-Spanţov de la station de Căscioarele. Dacia 14'
  ]
},

{
  id: 'kar-016',
  name: 'Pietrele — Măgura Gorgana',
  local: 'Pietrele',
  culture: 'kar',
  phase: 'Gumelnița A2',
  from: -4550, to: -4250,
  country: 'Rumunija',
  region: 'Județ Giurgiu, dunavska ravnica',
  lat: 44.0500, lon: 25.9500,
  conf: 'visoka',
  sitetype: 'tel',
  digs: 'Dumitru Berciu 1943–1948; nemačko-rumunski projekat (Svend Hansen, Deutsches Archäologisches Institut) od 2002.',
  museum: ['Muzeul Județean Teohari Antonescu, Giurgiu', 'Deutsches Archäologisches Institut, studijska zbirka'],
  nfig: 120,
  desc: 'Najbolje istraženo gumelnicko nalazište po savremenoj metodologiji, sa godišnjim izveštajima od 2002. i sa velikom serijom datuma. Hansenov projekat je ovde po prvi put u ovoj kulturi sistematski dokumentovao mesto nalaza svake figurine unutar kuće, pa je Pietrele danas glavni izvor za pitanje gde su figurine stajale i šta je sa njima rađeno. Zbirka sadrži i glinene figurine i pločaste idole i modele.',
  descEn: 'The best-researched Gumelnița site by modern methodology, with annual reports since 2002 and with a large series of dates. Hansen’s project here for the first time in this culture systematically documented the find-spot of every figurine within the house, so Pietrele is today the main source for the question where figurines stood and what was done with them. The assemblage contains clay figurines as well as flat idols and models.',
  src: [
    'Hansen, S. i dr. 2004–2019. Pietrele — Ausgrabungen und Forschungen in einer Kupferzeitlichen Siedlung. Eurasia Antiqua / Archäologischer Anzeiger',
    'Berciu, D. 1956. Cercetări și descoperiri arheologice în regiunea Bucureşti. Materiale și Cercetări Arheologice 2'
  ]
},

{
  id: 'kar-017',
  name: 'Hârșova — tel',
  local: 'Hârșova',
  culture: 'kar',
  phase: 'Hamangia IV, Boian i Gumelnița A1–A2',
  from: -4700, to: -4000,
  country: 'Rumunija',
  region: 'Județ Constanța, desna obala Dunava, zapadna Dobrudža',
  lat: 44.6833, lon: 27.9500,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Dumitru Berciu 1950-e; francusko-rumunski projekat (Dragomir Popovici, Bernard Randoin) od 1993.',
  museum: ['Muzeul Național de Istorie a României, Bucureşti', 'Muzeul de Istorie Națională și Arheologie Constanța'],
  nfig: 110,
  desc: 'Dunavski tel na granici Dobrudže i Muntenije, sa slojevima koji pokrivaju prelaz od Hamangije preko Bojana do Gumelnice — dakle na jednom mestu susret dva kruga koji su u ovom katalogu vođeni kao dve kulture. Francusko-rumunski projekat je uveo mikrostratigrafsko iskopavanje po tankim slojevima, pa je Hârșova jedno od retkih mesta gde se vidi šta se u kući dešava iz godine u godinu.',
  descEn: 'A Danube tell on the border of Dobrudja and Muntenia, with layers covering the transition from Hamangia through Boian to Gumelnița — thus at one place the meeting of two circles that in this catalogue are treated as two cultures. The Franco-Romanian project introduced microstratigraphic excavation by thin layers, so Hârșova is one of the few places where one sees what happens in the house from year to year.',
  src: [
    'Popovici, D. i dr. 2000. Les recherches archéologiques du tell de Hârșova. Bucureşti–Tulcea',
    'Randoin, B., Popovici, D. i Rialland, Y. 2000. Metoda de săpătură și înregistrarea datelor stratigrafice. Cercetări Arheologice 11'
  ]
},

{
  id: 'kar-018',
  name: 'Muldava',
  local: 'Мулдава',
  culture: 'kar',
  phase: 'Karanovo I — rani neolit, ispod eneolitskog kompleksa',
  from: -6100, to: -5600,
  country: 'Bugarska',
  region: 'Oblast Plovdiv, opština Asenovgrad, podnožje Rodopa',
  lat: 42.0333, lon: 24.8667,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Petar Detev, 1960-e; materijal u plovdivskom muzeju',
  museum: ['Regionalen arheologičeski muzej Plovdiv'],
  nfig: 25,
  desc: 'Ranoneolitsko naselje trakijske nizije, iz koga potiče zoomorfni sud u obliku jelena — jedan od najranijih figuralnih sudova celog Balkana. Zapis je hronološki najstariji u ovoj kulturnoj grupi i zato je u njoj poseban: Karanovo I je rani neolit, savremen starčevačkom, a ne eneolitski kompleks po kome je grupa nazvana. Stoji ovde jer je ceo bugarski niz Karanovo I–VII izveden iz jednog profila, pa razdvajanje ranog sloja u zasebnu kulturu ne bi odgovaralo ni literaturi ni stratigrafiji. Ubikacija je pretpostavljena po selu, jer položaj nalazišta u objavama nije dat koordinatom.',
  descEn: 'An Early Neolithic settlement of the Thracian Plain, from which comes a zoomorphic vessel in the shape of a deer — one of the earliest figural vessels of the entire Balkans. The record is chronologically the oldest in this cultural group and is therefore special within it: Karanovo I is Early Neolithic, contemporary with Starčevo, not the Eneolithic complex after which the group is named. It stands here because the entire Bulgarian Karanovo I–VII sequence is derived from a single profile, so separating the early layer into a distinct culture would match neither the literature nor the stratigraphy. The location is assumed from the village, because the site position in the publications is not given with a coordinate.',
  src: [
    'Detev, P. 1968. Praistoričeskoto selište pri selo Muldava. Godišnik na Narodnija arheologičeski muzej Plovdiv 6',
    'Nikolov, V. 2007. Neolitni kulturi v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-019',
  name: 'Gălăbnik',
  local: 'Гълъбник',
  culture: 'kar',
  phase: 'rani neolit i rani eneolit doline Strume',
  from: -5900, to: -4400,
  country: 'Bugarska',
  region: 'Oblast Pernik, opština Radomir, dolina Strume',
  lat: 42.5200, lon: 22.9800,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Jordan Pavlov i Malgožata Grebska-Kulova, bugarsko-poljski projekat od 1980-ih',
  museum: ['Regionalen istoričeski muzej Pernik'],
  nfig: 30,
  desc: 'Višeslojno naselje u dolini Strume, na putu kojim je neolit ulazio sa juga u središnji Balkan. Odavde potiče ogrlica od nekoliko hiljada perli — nalaz koji pokazuje da je proizvodnja nakita u ovom krugu bila serijska, a ne pojedinačna. Ubikacija je pretpostavljena po selu Gălăbniku.',
  descEn: 'A multi-layered settlement in the Struma valley, on the route by which the Neolithic entered the central Balkans from the south. From here comes a necklace of several thousand beads — a find that shows that jewellery production in this circle was serial, not individual. The location is assumed from the village of Gălăbnik.',
  src: [
    'Pavlúk, J. i Bakămska, A. 1993. Die Ausgrabungen in Gălăbnik. U: Actes du XIIe Congrès International des Sciences Préhistoriques. Bratislava',
    'Grebska-Kulova, M. 2005. Struma valley in the Neolithic. Sofija'
  ]
},

{
  id: 'kar-020',
  name: 'Djakovo',
  local: 'Дяково',
  culture: 'kar',
  phase: 'pozni eneolit jugozapadne Bugarske',
  from: -4500, to: -4000,
  country: 'Bugarska',
  region: 'Oblast Kjustendil, opština Dupnica, dolina Džermana',
  lat: 42.2200, lon: 23.0200,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Istoričeski muzej Dupnica, terenska istraživanja i spasavanja',
  museum: ['Istoričeski muzej Dupnica'],
  nfig: 10,
  desc: 'Naselje poznog eneolita u okolini Dupnice, poznato po keramici koju dupnički muzej vodi kao zasebnu grupu uz stariji materijal iz Slatina (v. kar-010). U bazi je zato što ova dva nalazišta zajedno pokrivaju ceo eneolitski niz jugozapadne Bugarske, a njihova zbirka je jedina koja je za taj deo zemlje objavljena sa fotografijama pod slobodnom licencom. Ubikacija je pretpostavljena po selu.',
  descEn: 'A Late Eneolithic settlement in the vicinity of Dupnitsa, known for pottery that the Dupnitsa museum treats as a separate group alongside older material from Slatina (see kar-010). It is in the database because these two sites together cover the entire Eneolithic sequence of south-western Bulgaria, and their assemblage is the only one for that part of the country published with photographs under a free licence. The location is assumed from the village.',
  src: [
    'Čohadžiev, S. 2006. Slatino — praistoričeski selišta. Veliko Tarnovo',
    'Zbornik „Dupnica prez vekovete". Istoričeski muzej Dupnica'
  ]
},

{
  id: 'kar-021',
  name: 'Stara Zagora — Neolitska stanovanja',
  local: 'Стара Загора — Неолитни жилища',
  culture: 'kar',
  phase: 'Karanovo I–II — rani neolit, na istom mestu i eneolitski sloj',
  from: -6100, to: -5500,
  country: 'Bugarska',
  region: 'Oblast Stara Zagora, Gornotrakijska nizija, Okražna bolnica',
  lat: 42.4275, lon: 25.6086,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Georgi Kitov i Dimitar Nikolov 1969–1979; muzej podignut nad iskopom 1979.',
  museum: ['Muzej „Neolitni žilišta", Stara Zagora', 'Regionalen istoričeski muzej Stara Zagora'],
  nfig: 20,
  desc: 'Dve ranoneolitske kuće sačuvane do visine od dva metra, izgorele i time konzervirane, sa celim posuđem na mestu na kome je stajalo — u Evropi ne postoji bolji sačuvan ranoneolitski stambeni sklop. Nad iskopom je 1979. podignuta zgrada muzeja, pa je ubikacija sigurna do metra. Za katalog je važno što pokazuje kontekst: keramika i sitna plastika ovde nisu iz zapune nego iz prostorije u kojoj su bile u upotrebi. Kao i Muldava (v. kar-018), sloj je rani neolit, dakle stariji od eneolitskog kompleksa po kome je grupa nazvana.',
  descEn: 'Two Early Neolithic houses preserved to a height of two metres, burnt and thereby conserved, with the entire pottery still in the place where it stood — in Europe there is no better-preserved Early Neolithic domestic complex. Over the excavation a museum building was raised in 1979, so the location is certain to the metre. For the catalogue it matters that it shows context: pottery and small plastic art here are not from fill but from the room in which they were in use. As with Muldava (see kar-018), the layer is Early Neolithic, thus older than the Eneolithic complex after which the group is named.',
  src: [
    'Nikolov, D. i Kitov, G. 1979. Neolitni žilišta v Stara Zagora. Sofija',
    'Nikolov, V. 2007. Neolitni kulturi v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-022',
  name: 'Măgura Jilavei',
  local: 'Măgura Jilavei',
  culture: 'kar',
  phase: 'Gumelnița',
  from: -4600, to: -3900,
  country: 'Rumunija',
  region: 'Județ Ilfov, Jilava, južno od Bukurešta',
  lat: 44.3417, lon: 26.0917,
  conf: 'niska',
  sitetype: 'tel',
  digs: 'Dinu Rosetti i Muzej grada Bukurešta, 1930-e',
  museum: ['Muzeul Municipiului Bucureşti — palata Șuțu'],
  nfig: 15,
  desc: 'Manji tel u nizu gumelnickih nalazišta oko Bukurešta, iskopavan u istom pohodu u kome i Vidra (v. kar-013). U postavci palate Șuțu njegovi sudovi stoje sa legendom koja navodi nalazište, među njima i sud u obliku obuće — oblik koji u ovoj kulturi nije redak i koji se tumači kao prilog, ne kao posuda za upotrebu. Ubikacija je pretpostavljena, jer se položaj tela u objavama navodi samo opisno.',
  descEn: 'A smaller tell in the series of Gumelnița sites around Bucharest, excavated in the same campaign as Vidra (see kar-013). In the display of the Șuțu Palace its vessels stand with a label naming the site, among them a vessel in the shape of a shoe — a form that in this culture is not rare and that is interpreted as an offering, not as a vessel for use. The location is assumed, because the position of the tell in the publications is given only descriptively.',
  src: [
    'Rosetti, D. V. 1932. Săpăturile de la Vidra și împrejurimi. Bucureşti',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ]
},

{
  id: 'kar-023',
  name: 'Mânăstirea',
  local: 'Mânăstirea, Călărași',
  culture: 'kar',
  phase: 'Gumelnița A2–B1',
  from: -4500, to: -4100,
  country: 'Rumunija',
  region: 'Județ Călărași, leva obala Dunava istočno od Olteniţe',
  lat: 44.2333, lon: 26.8667,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'terenska istraživanja Muzeja Dunării de Jos i Muzeja Teohari Antonescu',
  museum: ['Muzeul Județean Teohari Antonescu, Giurgiu'],
  nfig: 10,
  desc: 'Nalazište sa koga potiče posuda sa dvema zagrljenim figurama na obodu, u literaturi i muzejskim legendama poznata kao „dvoje ljubavnika". Predmet je u ovoj kulturi izuzetak: gumelnicka plastika je gotovo bez izuzetka pojedinačna figura, a ne prizor sa dvema osobama u odnosu. Nalazište je poznato uglavnom po tom nalazu, pa je ubikacija data po komuni.',
  descEn: 'A site from which comes a vessel with two embracing figures on the rim, known in the literature and museum labels as the “two lovers”. The object is an exception in this culture: Gumelnița plastic art is almost without exception a single figure, not a scene with two persons in a relationship. The site is known mainly for that find, so the location is given by the commune.',
  src: [
    'Șerbănescu, D. i Comșa, A. 2004. Descoperiri arheologice în județul Călărași. Cultură și Civilizație la Dunărea de Jos 21',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ]
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */

{
  id: 'kar-024',
  name: 'Kodžadermen',
  local: 'Коджадерменска могила',
  culture: 'kar',
  phase: 'pozni eneolit, Kodžadermen–Gumelnița–Karanovo VI (eponimno nalazište)',
  from: -4500, to: -4000,
  country: 'Bugarska',
  region: 'Oblast Šumen, potes Kodžadermen, oko 6,5 km od Šumena na putu ka Razgradu i Silistri',
  lat: 43.33, lon: 26.93,
  conf: 'niska',
  sitetype: 'tel',
  digs: 'Rafail Popov, 1914, sredstvima Narodnog muzeja u Sofiji.',
  digsEn: 'Rafail Popov, 1914, funded by the National Museum in Sofia.',
  museum: ['NAIM, Sofija'],
  nfig: 0,
  desc: 'Tel po kome nosi ime severni deo kompleksa Kodžadermen–Gumelnița–Karanovo VI, kopan još 1914. godine. Najpoznatiji nalaz je glineni model kuće, jedan od najvećih i najbolje očuvanih na Balkanu: zgrada sa vertikalnim zidovima i dvoslivnim krovom, sa okruglim otvorima koji verovatno predstavljaju prozore i vrata. Zidovi su bogato ukrašeni urezanim spiralama i crvenom bojom, a paralelni urezi na krovu verovatno prikazuju njegovu konstrukciju. Model se tumači ili kao predmet kućnog obreda ili kao prikaz građevine posebne namene; plastika sa tela objavljena je u Popovljevom izveštaju iz 1919, ali broj figurina ovde nije proveren. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'The tell that gives its name to the northern part of the Kodzhadermen–Gumelnița–Karanovo VI complex, excavated as early as 1914. Its best-known find is a clay house model, one of the largest and best preserved in the Balkans: a building with vertical walls and a gabled roof, with round openings probably standing for windows and a door. The walls are richly decorated with incised spirals and red paint, and parallel incisions on the roof probably show its construction. The model is read either as an object of household ritual or as the image of a building with a special purpose; the plastic art from the tell was published in Popov’s 1919 report, but the number of figurines was not checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Popov, R. 1919. Kodža-Dermenskata mogila pri gr. Šumen. Izvestija na Bălgarskoto arheologičesko družestvo VI (1916–1918)',
    'Radunčeva, A. 1973. Doistoričeskoe iskusstvo v Bolgarii (pjatoe–vtoroe tysjačeletie do n. e.). Sofija',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-025',
  name: 'Drama — Merdžumekja',
  local: 'Драма — Мерджумекя',
  culture: 'kar',
  phase: 'Karanovo V (Marica) i Karanovo VI',
  from: -4700, to: -4200,
  country: 'Bugarska',
  region: 'Oblast Jambol, opština Tundža, dolina Kalnice (pritoka Tundže)',
  lat: 42.2432, lon: 26.4354,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Bugarsko-nemački projekat univerziteta u Sofiji i Sarbrikenu, 1983–1999 (nastavljen do 2003): Aleksandar Fol, Rumen Katinčarov, Ilja Iliev; Rolf Hachmann 1983–1985, Jan Lichardus od 1986.',
  digsEn: 'Bulgarian–German project of the universities of Sofia and Saarbrücken, 1983–1999 (continued to 2003): Alexander Fol, Rumen Katinčarov, Ilja Iliev; Rolf Hachmann 1983–1985, Jan Lichardus from 1986.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naseobinska humka površine veće od 13.000 kvadratnih metara, jedno od retkih eneolitskih naselja Trakije otkopanih gotovo u celini. Sloj Karanovo V dao je oko 65 osnova kuća u više građevinskih faza, opasanih rovom, sa keramikom klasične faze kulture Marica; iznad njega je u celini istraženo rano naselje Karanovo VI sa 25 kuća. Stratigrafski najmlađi je kultni objekat poznog Karanova VI, sa građevinama, instalacijama i depozitima — retko dokumentovan primer prostora izdvojenog za obred u ovom kompleksu. Figurine i kultni predmeti objavljeni su u izveštajima Rimsko-germanske komisije; broj nije nađen u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A settlement mound of more than 13,000 square metres, one of the few Chalcolithic settlements of Thrace excavated almost in full. The Karanovo V layer gave about 65 house plans in several building phases, enclosed by a ditch, with pottery of the classic phase of the Maritsa culture; above it an early Karanovo VI settlement with 25 houses was excavated completely. Stratigraphically latest is a cult installation of later Karanovo VI, with buildings, installations and deposits — a rarely documented example of a space set apart for ritual in this complex. Figurines and cult objects are published in the reports of the Römisch-Germanische Kommission; no count was found in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Fol, A., Katinčarov, R., Lichardus, J., Bertemes, F. i Iliev, I. K. 1989. Bericht über die bulgarisch-deutschen Ausgrabungen in Drama (1983–1988). Bericht der Römisch-Germanischen Kommission 70',
    'Lichardus, J., Fol, A. i dr. 1996. Bericht über die bulgarisch-deutschen Ausgrabungen in Drama (1989–1995). Bericht der Römisch-Germanischen Kommission 77',
    'Lichardus, J., Fol, A., Getov, L., Bertemes, F., Echt, R., Katinčarov, R. i Iliev, I. K. 2001. Izsledvanija v mikroregiona na s. Drama (Jugoiztočna Bălgarija). Obobštenie na osnovnite rezultati na bălgaro-germanskite razkopki ot 1983 do 1999 g. Sofija'
  ]
},

{
  id: 'kar-026',
  name: 'Dolnoslav',
  local: 'Долнослав — Лопките',
  culture: 'kar',
  phase: 'pozni eneolit, Karanovo VI',
  from: -4500, to: -4100,
  country: 'Bugarska',
  region: 'Oblast Plovdiv, opština Asenovgrad, podnožje Rodopa',
  lat: 41.9322, lon: 24.9825,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Ana Radunčeva i Bistra Koleva, devet kampanja 1983–1991.',
  digsEn: 'Ana Raduncheva and Bistra Koleva, nine seasons 1983–1991.',
  museum: ['nije objavljeno'],
  nfig: 500,
  desc: 'Tel u podnožju Rodopa, četrdesetak kilometara južno od Plovdiva, sa više od 500 glinenih antropomorfnih figurina — jednom od najvećih zbirki plastike poznog eneolita na Balkanu. Radunčeva i Koleva tumače pozni sloj kao hramski kompleks, pozivajući se na izostanak uobičajenog alata; to tumačenje nije opšte prihvaćeno, a potpun izveštaj o iskopavanjima nije objavljen. Čepmen i Gajdarska su na ovoj zbirci razradili studiju namernog lomljenja: figurine su treća najbrojnija vrsta nalaza na telu, a delovi većine nedostaju, što znači da su komadi odnošeni sa naselja ili su na njega stizali već polomljeni. Dolnoslav je zato ključno nalazište za pitanje šta se sa figurinom dešavalo posle izrade. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A tell at the foot of the Rhodopes, some forty kilometres south of Plovdiv, with more than 500 clay anthropomorphic figurines — one of the largest collections of Late Chalcolithic plastic art in the Balkans. Raduncheva and Koleva read the late layer as a temple complex, pointing to the absence of ordinary tools; that reading is not generally accepted, and a full excavation report has not been published. On this assemblage Chapman and Gaydarska worked out their study of deliberate fragmentation: figurines are the third most numerous class of find on the tell and parts of most are missing, meaning that pieces were taken off site or arrived already broken. Dolnoslav is therefore the key site for the question of what happened to a figurine after it was made. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Chapman, J. i Gaydarska, B. 2007. Parts and Wholes: Fragmentation in Prehistoric Context. Oxford',
    'Gaydarska, B., Chapman, J., Raduncheva, A. i Koleva, B. 2007. The châine opératoire approach to prehistoric figurines: an example from Dolnoslav, Bulgaria. U: Renfrew, C. i Morley, I. (ur.), Image and Imagination. Cambridge',
    'Radunčeva, A. 2003. Kăsnoeneolitnoto obštestvo v bălgarskite zemi. Razkopki i proučvanija 32. Sofija'
  ],
  wiki: 'https://bg.wikipedia.org/wiki/%D0%95%D0%BD%D0%B5%D0%BE%D0%BB%D0%B8%D1%82%D0%B5%D0%BD_%D1%85%D1%80%D0%B0%D0%BC%D0%BE%D0%B2_%D0%BA%D0%BE%D0%BC%D0%BF%D0%BB%D0%B5%D0%BA%D1%81_%D0%94%D0%BE%D0%BB%D0%BD%D0%BE%D1%81%D0%BB%D0%B0%D0%B2'
},

{
  id: 'kar-027',
  name: 'Košarna — tel',
  local: 'Кошарна — Кайнак дере',
  culture: 'kar',
  phase: 'pozni eneolit, Gumelnița / KGK VI, faze II–III',
  from: -4600, to: -4000,
  country: 'Bugarska',
  region: 'Oblast Ruse, opština Slivo Pole, potes Kajnak Dere',
  lat: 43.8819, lon: 26.2965,
  conf: 'niska',
  sitetype: 'tel',
  digs: 'Dimitar Černakov (Regionalen istoričeski muzej Ruse), 2006–2010, konsultant Javor Bojadžiev; nekropola kopana i posle 2009.',
  digsEn: 'Dimitar Chernakov (Regional Historical Museum Ruse), 2006–2010, consultant Yavor Boyadzhiev; cemetery excavated after 2009 as well.',
  museum: ['Regionalen istoričeski muzej Ruse'],
  nfig: 0,
  desc: 'Naseobinska humka visoka oko šest metara, tri kilometra zapadno od sela, sa manjom „ćerkom" humkom dvadesetak metara dalje i vanselišnom nekropolom nekoliko stotina metara zapadno. Otkopana su četiri građevinska horizonta poznog eneolita, od kojih su gornja dva stradala u požaru; datumi iz kuće 2 i jame 1 padaju između 4600. i 4000. p.n.e. Od plastike su objavljene koštane figurine — jedna cela iz ruševine najmlađeg horizonta i jedna fragmentovana iz jame — zatim glineni falus i glineni „žrtvenik" iz kuće 2. Pod podom iste kuće nađen je grob odojčeta u velikoj posudi, a u posudi u kući ostava od 23 kremena sečiva. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A settlement mound about six metres high, three kilometres west of the village, with a smaller “daughter” mound some twenty metres away and an extramural cemetery a few hundred metres to the west. Four Late Chalcolithic building levels were excavated, the upper two destroyed by fire; dates from House 2 and Pit 1 fall between 4600 and 4000 BC. The published plastic art consists of bone figurines — one complete, from the debris of the latest level, and one fragmentary, from a pit — together with a clay phallus and a clay “altar” from House 2. Beneath the floor of the same house an infant burial in a large vessel was found, and in a vessel inside the house a cache of 23 flint blades. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Chernakov, D. 2016. Settlement mound near the village of Kosharna. U: Tsirtsoni, Z. (ur.), The Human Face of Radiocarbon. Lyon',
    'Tsirtsoni, Z. (ur.) 2016. The Human Face of Radiocarbon: Reassessing Chronology in Prehistoric Greece and Bulgaria, 5000–3000 cal BC. Travaux de la Maison de l\'Orient 69. Lyon',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-028',
  name: 'Smjadovo — nekropola',
  local: 'Смядово — Горломова кория',
  culture: 'kar',
  phase: 'eneolit, KGK VI (uz grobove prelaznog perioda i ranog bronzanog doba)',
  from: -4700, to: -4300,
  country: 'Bugarska',
  region: 'Oblast Šumen, opština Smjadovo, potes Gorlomova korija',
  lat: 43.0642, lon: 27.0176,
  conf: 'niska',
  sitetype: 'nekropola',
  digs: 'Stefan Čohadžiev i Svetlana Venelinova, 2005–2008 (nekropola); susedni tel kopao Nedelčo Popov 1974–1990.',
  digsEn: 'Stefan Chohadzhiev and Svetlana Venelinova, 2005–2008 (cemetery); the neighbouring tell excavated by Nedelcho Popov 1974–1990.',
  museum: ['Regionalen istoričeski muzej Šumen'],
  nfig: 0,
  desc: 'Nekropola oko 200 metara severozapadno od tela Djado Zlateva (Nazlamova) mogila, čiji slojevi pripadaju fazama II i III kompleksa Kodžadermen–Gumelnița–Karanovo VI. Do 2008. otkopano je oko 3100 kvadratnih metara sa 32 groba i 37 pokojnika; eneolitski grobovi datovani su između približno 4900. i 4330. p.n.e., a deo pripada ranom bronzanom dobu. U grobu 3 nađena je trakasta bakarna narukvica i trinaest perli od spondilusa i kosti. Figurina u objavljenim grobovima nema, i upravo zato je nalazište korisno za katalog: pokazuje da grobna plastika kakvu daju Varna (v. kar-002) i Durankulak (v. ham-004) u unutrašnjosti nije pravilo. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A cemetery about 200 metres north-west of the tell Dyado Zlateva (Nazlamova) mogila, whose layers belong to phases II and III of the Kodzhadermen–Gumelnița–Karanovo VI complex. By 2008 about 3100 square metres had been excavated, with 32 graves and 37 individuals; the Chalcolithic graves date between roughly 4900 and 4330 BC, and some belong to the Early Bronze Age. Grave 3 contained a band-shaped copper bracelet and thirteen beads of Spondylus and bone. There are no figurines in the published graves, and that is precisely why the site is useful for the catalogue: it shows that the funerary plastic art of Varna (see kar-002) and Durankulak (see ham-004) is not the rule inland. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Chohadzhiev, S. 2016. The prehistoric cemetery at Smyadovo, Shumen district. U: Tsirtsoni, Z. (ur.), The Human Face of Radiocarbon. Lyon',
    'Tsirtsoni, Z. (ur.) 2016. The Human Face of Radiocarbon: Reassessing Chronology in Prehistoric Greece and Bulgaria, 5000–3000 cal BC. Travaux de la Maison de l\'Orient 69. Lyon',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'kar-029',
  name: 'Provadija — Solnicata',
  local: 'Провадия-Солницата',
  culture: 'kar',
  phase: 'pozni neolit i eneolit (Karanovo, Hamangija, Varna, KGK VI)',
  from: -4700, to: -4200,
  country: 'Bugarska',
  region: 'Oblast Varna, kod grada Provadije',
  lat: 43.1284, lon: 27.4725,
  conf: 'visoka',
  sitetype: 'tel',
  digs: 'Vasil Nikolov (NAIM–BAN), od 2005. godine, i dalje u toku.',
  digsEn: 'Vassil Nikolov (NAIM–BAS), since 2005, still in progress.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Tel uz ležište kamene soli kod Provadije, najstarije poznato središte proizvodnje soli u kontinentalnoj Evropi (oko 5500–4200. p.n.e.). U poznom eneolitu, između oko 4700. i 4200. p.n.e., naselje je opasano kamenim bedemima, što ga čini jednim od najstarijih utvrđenih naselja Evrope; Nikolov u kontroli soli vidi izvor bogatstva koje se ogleda u varnenskoj nekropoli (v. kar-002). Uz tel je poznoeneolitska nekropola iz koje potiču sitni zlatni predmeti. Od plastike se izdvaja glineni predmet trouglastog oblika sa antropomorfnim licem, nalik maski; broj figurina nije nađen u izvorima koji su ovde provereni.',
  descEn: 'A tell beside the rock-salt deposit near Provadia, the oldest known salt-production centre in continental Europe (c. 5500–4200 BC). In the Late Chalcolithic, between about 4700 and 4200 BC, the settlement was enclosed by stone walls, making it one of the oldest fortified settlements in Europe; Nikolov sees in the control of salt the source of the wealth reflected in the Varna cemetery (see kar-002). Beside the tell lies a Late Chalcolithic cemetery that has yielded small gold objects. Among the plastic art a triangular clay object with an anthropomorphic face, resembling a mask, stands out; no figurine count was found in the sources checked here.',
  src: [
    'Nikolov, V. 2016. The prehistoric salt-production and urban center of Provadia-Solnitsata, Northeastern Bulgaria. Méditerranée 126',
    'Nikolov, V. (ur.) 2008. Praistoričeski solodobivan centăr Provadija-Solnicata. Razkopki 2005–2007 g. Sofija',
    'Nikolov, V. i Bacvarov, K. (ur.) 2012. Salt and Gold: The Role of Salt in Prehistoric Europe. Provadia–Veliko Tarnovo'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Solnitsata'
},

{
  id: 'kar-030',
  name: 'Bordușani — Popină',
  local: 'Bordușani — Popină (Popina Mare)',
  culture: 'kar',
  phase: 'Gumelnița A2',
  from: -4500, to: -4250,
  country: 'Rumunija',
  region: 'Județ Ialomița, Balta Ialomiței, uz rukavac Borcea',
  lat: 44.4998, lon: 27.9268,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Silvia Marinescu-Bîlcu sa Gh. Trohanijem i Gh. Mateijem (rekognosciranje 1980, sistematski radovi nastavljeni 1986); Dragomir Popovici od 1987; Radian Andreescu, Florin Vlad i saradnici od 1990; rumunsko-francuska saradnja po metodi iz Hârșove od 1993.',
  digsEn: 'Silvia Marinescu-Bîlcu with Gh. Trohani and Gh. Matei (survey 1980, systematic work resumed 1986); Dragomir Popovici from 1987; Radian Andreescu, Florin Vlad and colleagues from 1990; Romanian–French collaboration using the Hârșova method from 1993.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Tel visok oko 15 metara, osnove 150 × 80 metara, u plavnoj zoni Dunava, oko 2,5 kilometra severoistočno od sela; uz njega je i manji drugi tel. Gumelnički slojevi pripadaju fazi A2 i datovani su u 4490–4263. p.n.e. Bordușani su, uz Hârșovu (v. kar-017), mesto na kome je razvijena mikrostratigrafska metoda iskopavanja telova, pa su konteksti nalaza ovde dokumentovani preciznije nego na starijim gumelničkim nalazištima. Plastika se navodi u izveštajima, ali broj figurina nije nađen u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A tell about 15 metres high, with a base of 150 × 80 metres, in the Danube floodplain some 2.5 kilometres north-east of the village; a smaller second tell lies beside it. The Gumelnița layers belong to phase A2 and are dated to 4490–4263 BC. Bordușani, together with Hârșova (see kar-017), is where the microstratigraphic method of tell excavation was developed, so find contexts here are documented more precisely than on older Gumelnița sites. Plastic art is mentioned in the reports, but no figurine count was found in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Marinescu-Bîlcu, S., Popovici, D. i dr. 1997. Archaeological researches at Bordușani-Popină (Ialomița county). Preliminary report 1993–1994. Cercetări Arheologice 10',
    'Popovici, D., Randoin, B., Rialland, Y. i dr. 2003. Archaeological Pluridisciplinary Researches at Bordușani-Popină. Târgoviște',
    'Cronica cercetărilor arheologice din România — izveštaji Bordușani, punct Popină (cod RAN 92998.01), cIMeC'
  ]
},

{
  id: 'kar-031',
  name: 'Vitănești — Măgurice',
  local: 'Vitănești — Măgurice',
  culture: 'kar',
  phase: 'Gumelnița A2–B1',
  from: -4500, to: -4000,
  country: 'Rumunija',
  region: 'Județ Teleorman, dolina Teleormana',
  lat: 44.0115, lon: 25.4179,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Radian Andreescu (MNIR) sa Pavelom Mireom, Ionom Torcicom i saradnicima (Muzeul Județean Teleorman), od 1993.',
  digsEn: 'Radian Andreescu (MNIR) with Pavel Mirea, Ion Torcică and colleagues (Teleorman County Museum), since 1993.',
  museum: ['Muzeul Național de Istorie a României, Bucureşti', 'Muzeul Județean Teleorman, Alexandria'],
  nfig: 0,
  desc: 'Gumelnički tel u dolini Teleormana, kopan neprekidno od 1993. u okviru projekta o neo-eneolitskom naseljavanju te doline. Daje jednu od najraznovrsnijih zbirki gumelničke plastike: antropomorfne figurine od gline i od kosti, zoomorfne glinene figurine, šest ornitomorfnih predstava među kojima je jedinstvena figura pola čoveka, pola ptice, i posudu sa antropomorfnim odlikama. Među novijim nalazima su gornji deo figurine tipa „Mislilac" sa očima od komadića školjke i prizmatična koštana figurina sa bakarnom karikom oko trupa. Zbirni broj figurina nije objavljen u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A Gumelnița tell in the Teleorman valley, excavated continuously since 1993 as part of a project on Neo-Eneolithic settlement in that valley. It provides one of the most varied collections of Gumelnița plastic art: anthropomorphic figurines of clay and of bone, zoomorphic clay figurines, six ornithomorphic representations including a unique half-man, half-bird figure, and a vessel with anthropomorphic features. More recent finds include the upper part of a “Thinker”-type figurine with eyes made of shell pieces and a prismatic bone figurine with a copper link around the torso. No total figurine count is given in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Bîrzu, Moldoveanu, Torcică i Mirea 2023. Noi figurine antropomorfe recent descoperite în așezarea gumelnițeană de tip tell de la Vitănești „Măgurice". Cercetări Arheologice 30/2',
    'Andreescu, R. i dr. 2022. Cercetări arheologice la Vitănești „Măgurice" (2009–2019). Cercetări Arheologice 29/2',
    'Andreescu, R. Reprezentări ornitomorfe descoperite în așezarea de la Vitănești „Măgurice", jud. Teleorman (CEEOL id 255043)',
    'Andreescu, R.-R. 2002. Plastica antropomorfă gumelnițeană. Analiză primară. București'
  ]
},

{
  id: 'kar-032',
  name: 'Luncavița — Cetățuia',
  local: 'Luncavița — Cetățuia',
  culture: 'kar',
  phase: 'Gumelnița A2',
  from: -4500, to: -4200,
  country: 'Rumunija',
  region: 'Județ Tulcea, severna Dobrudža, dolina Cetățuia',
  lat: 45.2869, lon: 28.277,
  conf: 'niska',
  sitetype: 'tel',
  digs: 'Eugen Comșa 1951. i 1959 (sonda B, novembar 1959, uz Gh. Cantacuzina i G. Simiona); novi program od 1998: Cristian Micu (ICEM Tulcea) sa francuskim saradnicima.',
  digsEn: 'Eugen Comșa 1951 and 1959 (Trench B, November 1959, with Gh. Cantacuzino and G. Simion); new programme from 1998: Cristian Micu (ICEM Tulcea) with French colleagues.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Tel-naselje kulture Gumelnița u severnoj Dobrudži, sa šest nivoa stanovanja koji svi pripadaju fazi A2. Stara Comșina iskopavanja dala su ostatke gorelih i negorelih kuća, keramiku, glačani kamen i alatke od kosti i roga; od 1998. nalazište je središte programa koji proučava celu mikrozonu oko tela. Za katalog je važno kao krajnja severoistočna tačka gumelničkog kruga, prema Stoicani–Aldeni aspektu i cucutenijskom svetu. Figurine sa Luncavițe nisu potvrđene u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A tell settlement of the Gumelnița culture in northern Dobruja, with six occupation levels all belonging to phase A2. Comșa’s old excavations produced the remains of burnt and unburnt houses, pottery, polished stone and tools of bone and antler; since 1998 the site has been the centre of a programme studying the whole microzone around the tell. For the catalogue it matters as the far north-eastern point of the Gumelnița circle, towards the Stoicani–Aldeni aspect and the Cucuteni world. Figurines from Luncavița are not confirmed in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Ștefan i Florea 2008. Așezarea eneolitică de la Luncavița – „Cetățuie". Considerații preliminare asupra vechilor săpături. Materiale și Cercetări Arheologice',
    'Mihail, F. i Micu, C. 2018. Materialul litic atribuit culturii Gumelnița descoperit în așezarea-tell de la Luncavița, punctul Cetățuia, în anul 1959. Peuce',
    'Micu, C. i Maille, M. 2021. Le tell de Luncavița dans la Vallée de Cetățuia: premières données chrono-stratigraphiques. Peuce'
  ]
}
);
