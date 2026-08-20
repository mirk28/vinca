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
  finds: [
    {
      fid: 'kar-002-a', title: 'Glinena glava u prirodnoj veličini iz varnenske nekropole', type: 'prosopomorfna',
      material: 'pečena zemlja', dating: 'Varna, oko 4500. p.n.e.',
      museum: 'Arheologičeski muzej Varna',
      commons: 'Human-sized clay head found at Varna necropolis.png',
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
  finds: [
    {
      fid: 'kar-004-a', title: 'Kultna scena sa tela Ovčarovo', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Karanovo V–VI',
      museum: 'NAIM, Sofija',
      commons: 'Cult scene Ovcharovo tell.jpg',
      credit: 'Filipov Ivo / Wikimedia Commons', license: 'CC BY-SA 4.0'
    },
    {
      fid: 'kar-004-b', title: 'Minijaturna kultna scena, drugi snimak', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Karanovo V–VI',
      museum: 'NAIM, Sofija',
      commons: 'Ovcharovo tell, miniature culture scene, Bulgaria, 6th millennium BC.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA 4.0'
    },
    {
      fid: 'kar-004-c', title: 'Kultna scena u postavci muzeja u Sofiji', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Karanovo V–VI',
      museum: 'NAIM, Sofija',
      commons: 'Sofia - Clay Prehistoric Cult Scene.jpg',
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
  finds: [
    {
      fid: 'kar-008-a', title: 'Sedeći idol iz oblasti Pazardžika', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'V milenijum p.n.e.',
      museum: 'Naturhistorisches Museum, Wien',
      commons: 'NHM - Pazardzik Sitzidol.jpg',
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
  finds: [
    {
      fid: 'kar-009-a', title: 'Gradešnička pločica, prednja strana', type: 'plocica',
      material: 'pečena zemlja', dating: 'oko 4800–4500. p.n.e.',
      museum: 'Regionalen istoričeski muzej Vraca',
      commons: 'Gradeshnitsa front.jpg',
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
  finds: [
    {
      fid: 'kar-012-a', title: 'Figurina koja drži posudu, Olteniţa', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița, 4600–3900. p.n.e.',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      commons: 'Oltenita deity holding pot gurnelnita 4600-3900 mnir.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-012-b', title: 'Zlatni privesak u obliku idola', type: 'nakit',
      material: 'zlato', dating: 'Gumelnița',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      commons: 'Pandativ de aur din neolitic (idol) (Gumelnita).jpg',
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
  finds: [
    {
      fid: 'kar-013-a', title: 'Ženska antropomorfna figurina iz Vidre', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      commons: 'Anthropomorphic female clay figurine, by Gumelnița Culture, Vidra (BMM).jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-013-b', title: 'Antropomorfne glinene figurine iz Vidre', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      commons: 'Anthropomorphic clay figurines, by Gumelnița Culture, Vidra (BMM).jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-013-c', title: 'Kostani idol tipa „en violon"', type: 'nakit',
      material: 'kost', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      commons: '"En violon" - type bone figurine, by Gumelnița Culture, Vidra (BMM).jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-013-d', title: 'Pločasta figurina od kosti velikog sisara', type: 'nakit',
      material: 'kost', dating: 'Gumelnița',
      museum: 'Muzeul Municipiului Bucureşti',
      commons: 'Anthropomorphic flat figurine made from the leg bone of a large mammal, by Gumelnița Culture, BMM.jpg',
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
  finds: [
    {
      fid: 'kar-014-a', title: 'Pločaste kostane figurine iz Sultane i Vidre', type: 'nakit',
      material: 'kost', dating: 'Gumelnița',
      museum: 'Muzeul Dunării de Jos, Călărași',
      commons: 'Flat anthropomorphic bone figurines, by Gumelnița Culture, Vidra (BMM), Sultana - Malu Roșu, Sărulești - Măgureni Movilă (MGCO).jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'kar-014-b', title: 'Figurine od pečene zemlje, Gumelnița B i Sultana', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Gumelnița B',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      commons: 'Gumelnita - Figurine din teracotă Sultana.jpg',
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
  src: [
    'Popovici, D. i dr. 2000. Les recherches archéologiques du tell de Hârșova. Bucureşti–Tulcea',
    'Randoin, B., Popovici, D. i Rialland, Y. 2000. Metoda de săpătură și înregistrarea datelor stratigrafice. Cercetări Arheologice 11'
  ]
}

);
