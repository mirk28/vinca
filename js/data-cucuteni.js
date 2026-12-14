/* CUC · Cucuteni–Tripolje
 * Najveća i najdugovečnija kultura ovog kruga, između Karpata i Dnjepra.
 * U Rumuniji i Moldaviji Cucuteni, u Ukrajini Tripolje. Posebnost su grupni
 * nalazi figurina — po dvadeset i više komada zajedno, sa tronovima.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'cuc-001',
  name: 'Cucuteni — Cetățuia',
  local: 'Cucuteni — Cetățuia, Băiceni',
  culture: 'cuc',
  phase: 'Cucuteni A–B (tipsko nalazište)',
  from: -4600, to: -3700,
  country: 'Rumunija',
  region: 'Județ Iași, Băiceni, moldavsko pobrđe',
  lat: 47.2894, lon: 26.9319,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Teodor Burada 1884; Hubert Schmidt 1909–1910; Mircea Petrescu-Dîmbovița i Marin Dinu 1961–1966',
  museum: ['Complexul Muzeal Național Moldova, Iași', 'Muzeul Cucuteni, Băiceni'],
  nfig: 200,
  desc: 'Tipsko nalazište kulture, na uzvišenju iznad doline, prvo prijavljeno 1884. a prvi put savremeno objavljeno u Šmitovoj monografiji iz 1932. koja je kulturu uvela u evropsku nauku. Odavde potiče periodizacija Cucuteni A–A/B–B, koja se i danas koristi za celu zapadnu polovinu kompleksa. Plastika je izrazito stilizovana: telo se svodi na romb i konus, ornament je urezan u pravilne pojaseve po bedrima i grudima, a lice se često svodi na uštinut nos bez očiju i usta.',
  descEn: 'Type site of the culture, on a rise above the valley, first reported in 1884 and first published in modern form in Schmidt’s 1932 monograph, which introduced the culture into European scholarship. From here comes the Cucuteni A–A/B–B periodisation, still used today for the entire western half of the complex. The plastic art is markedly stylised: the body is reduced to a rhombus and a cone, ornament is incised in regular bands on the thighs and chest, and the face is often reduced to a pinched nose without eyes or mouth.',
  finds: [
    {
      fid: 'cuc-001-a', title: 'Žrtvenik iz zbirke Cucutenija', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Cucuteni A–B',
      museum: 'Muzeul Cucuteni, Băiceni',
      img: 'img/cuc-001/cuc-001-zrtvenik-iz-zbirke-cucutenija.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_altar_IMG_3686.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'cuc-001-b', title: 'Maska iz zbirke Cucutenija', type: 'prosopomorfna',
      material: 'pečena zemlja', dating: 'Cucuteni A–B',
      museum: 'Muzeul Cucuteni, Băiceni',
      img: 'img/cuc-001/cuc-001-maska-iz-zbirke-cucutenija.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniMask2.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'cuc-001-c', title: 'Pintadera iz zbirke Cucutenija', type: 'pintadera',
      material: 'pečena zemlja', dating: 'Cucuteni A–B',
      museum: 'Muzeul Cucuteni, Băiceni',
      img: 'img/cuc-001/cuc-001-pintadera-iz-zbirke-cucutenija.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:PintanderaCucuteni2.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'cuc-001-d', title: 'Predmeti iz muzejske postavke u Cucuteniju', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Cucuteni A–B',
      museum: 'Muzeul Cucuteni, Băiceni',
      img: 'img/cuc-001/cuc-001-predmeti-iz-muzejske-postavke-u-cucuteniju.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_IMG_3664.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Schmidt, H. 1932. Cucuteni in der oberen Moldau, Rumänien. Berlin–Leipzig',
    'Petrescu-Dîmbovița, M. i dr. 1999. Trușești — monografie arheologică. Bucureşti–Iași',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Cucuteni%E2%80%93Trypillia_culture'
},

{
  id: 'cuc-002',
  name: 'Poduri — Dealul Ghindaru',
  local: 'Poduri — Dealul Ghindaru',
  culture: 'cuc',
  phase: 'Precucuteni III i Cucuteni A',
  from: -4900, to: -4300,
  country: 'Rumunija',
  region: 'Județ Bacău, dolina Trotuša, Moldavija',
  lat: 46.3333, lon: 26.6167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Dan Monah i Ștefan Cucoș 1979–2000',
  museum: ['Complexul Muzeal „Iulian Antonescu", Bacău'],
  nfig: 300,
  desc: 'Nalazište sa najvećom zbirkom precucutenijske i rane cucutenijske plastike i sa najpoznatijim grupnim nalazom celog kruga: skupom od dvadeset jedne figurine i trinaest malih tronova, nađenim zajedno u posudi i u literaturi poznatim kao „Savet boginja". Grupni nalazi ovog tipa su glavni argument protiv tumačenja figurine kao slike jednog božanstva: dvadeset jedna figura različite veličine, sa tronovima, upućuje na scenu ili na skup, a ne na kult jedne prilike. Monahova monografija o plastici Cucutenija, objavljena 1997, i danas je osnovni katalog za celu kulturu.',
  descEn: 'Site with the largest collection of Precucuteni and early Cucuteni plastic art and with the best-known group find of the whole circle: an assemblage of twenty-one figurines and thirteen small thrones, found together in a vessel and known in the literature as the “Council of Goddesses”. Group finds of this type are the main argument against reading the figurine as the image of a single deity: twenty-one figures of different sizes, with thrones, point to a scene or an assembly, not to the cult of a single instance. Monah’s monograph on Cucuteni plastic art, published in 1997, remains the basic catalogue for the entire culture.',
  src: [
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț',
    'Monah, D. i dr. 2003. Poduri-Dealul Ghindaru: o Troie în Subcarpații Moldovei. Piatra Neamț',
    'Cucoș, Ș. 1993. Complexe rituale cucuteniene de la Ghelăiești. Studii și Cercetări de Istorie Veche 44'
  ]
},

{
  id: 'cuc-003',
  name: 'Scânteia — Dealul Bodești',
  local: 'Scânteia',
  culture: 'cuc',
  phase: 'Cucuteni A3',
  from: -4300, to: -4000,
  country: 'Rumunija',
  region: 'Județ Iași, moldavsko pobrđe',
  lat: 46.8333, lon: 27.4500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Cornelia-Magda Lazarovici i Senica Țurcanu, od 1985.',
  museum: ['Complexul Muzeal Național Moldova, Iași'],
  nfig: 120,
  desc: 'Jedno od najbolje istraženih naselja faze Cucuteni A, sa velikom zbirkom slikane keramike i plastike i sa dobro dokumentovanim kontekstima. Odavde potiču i nosači posuda sa antropomorfnim predstavama — oblik na granici između posude i figurine, koji pokazuje da se u ovoj kulturi ljudska predstava seli i na upotrebne predmete.',
  descEn: 'One of the best-investigated settlements of the Cucuteni A phase, with a large collection of painted pottery and plastic art and with well-documented contexts. From here also come vessel supports with anthropomorphic representations — a form on the boundary between vessel and figurine, which shows that in this culture the human image also moves onto utilitarian objects.',
  finds: [
    {
      fid: 'cuc-003-a', title: 'Nosač posude iz Skantejе, faza Cucuteni A', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Cucuteni A, 4300–4000. p.n.e.',
      museum: 'Muzeul Național de Istorie a României, Bucureşti',
      img: 'img/cuc-003/cuc-003-nosac-posude-iz-skantej-faza-cucuteni-a.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Scanteia_bowl_support_cucuteni_a_4300-4000_mnir.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Lazarovici, C.-M. i dr. 2009. Cucuteni — Scânteia. Iași',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-004',
  name: 'Isaiia — Balta Popii',
  local: 'Isaiia — Balta Popii',
  culture: 'cuc',
  phase: 'Precucuteni III',
  from: -4900, to: -4600,
  country: 'Rumunija',
  region: 'Județ Iași, dolina Pruta',
  lat: 47.1000, lon: 27.8500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nicolae Ursulescu i Vasile Cotiugă, od 1996.',
  museum: ['Complexul Muzeal Național Moldova, Iași'],
  nfig: 80,
  desc: 'Nalazište iz koga potiče drugi veliki grupni nalaz kulture: skup od dvadeset jedne figurine, dvadeset jednog malog trona i četrdeset dve glinene kuglice, nađen zajedno u posudi u kući. Poklapanje broja sa nalazom iz Podura nije slučajno i navodi na to da je grupa imala određen, ponovljiv sastav — što je jedan od retkih čvrstih tragova o načinu upotrebe figurina u celom evropskom neolitu.',
  descEn: 'Site from which comes the culture’s second large group find: an assemblage of twenty-one figurines, twenty-one small thrones and forty-two clay balls, found together in a vessel in a house. The match in number with the Poduri find is not accidental and suggests that the group had a defined, repeatable composition — one of the rare firm traces of how figurines were used in the entire European Neolithic.',
  src: [
    'Ursulescu, N. i Tencariu, F. A. 2006. Religie și magie la est de Carpați acum 7000 de ani. Iași',
    'Ursulescu, N. i Cotiugă, V. 2005. Isaiia — Balta Popii. Cercetări arheologice. Iași'
  ]
},

{
  id: 'cuc-005',
  name: 'Ruginoasa — Dealul Drăghici',
  local: 'Ruginoasa',
  culture: 'cuc',
  phase: 'Cucuteni A3',
  from: -4300, to: -4000,
  country: 'Rumunija',
  region: 'Județ Iași, moldavsko pobrđe',
  lat: 47.2833, lon: 26.6333,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Hortensia Dumitrescu 1920-e; Dumitru Boghian i saradnici kasnije',
  museum: ['Complexul Muzeal Național Moldova, Iași', 'Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 60,
  desc: 'Naselje faze Cucuteni A sa spaljenim kućama i sa plastikom nađenom u zapunama gorevine. Za razumevanje kulture je važno zbog toga što spada u tzv. horizont spaljenih kuća — pojavu da se naselja periodično do temelja spaljuju, verovatno namerno, i podižu ponovo. Plastika u tim zapunama zato često nije odbačena nego zatečena u upotrebi.',
  descEn: 'Settlement of the Cucuteni A phase with burnt houses and with plastic art found in the fill of the burnt debris. It is important for understanding the culture because it belongs to the so-called burnt-house horizon — the phenomenon that settlements are periodically burned to the ground, probably deliberately, and rebuilt. Plastic art in those fills is therefore often not discarded but caught in use.',
  src: [
    'Dumitrescu, H. 1933. La station préhistorique de Ruginoasa. Dacia 3–4',
    'Boghian, D. 2004. Comunităţile cucuteniene din bazinul Bahluiului. Suceava'
  ]
},

{
  id: 'cuc-006',
  name: 'Hăbășești — Holm',
  local: 'Hăbășești',
  culture: 'cuc',
  phase: 'Cucuteni A3',
  from: -4300, to: -4000,
  country: 'Rumunija',
  region: 'Județ Iași, dolina Sireta',
  lat: 47.1833, lon: 26.9000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Vladimir Dumitrescu i saradnici 1949–1951',
  museum: ['Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 100,
  desc: 'Prvo cucutenijsko naselje iskopano u celini, sa planom svih objekata i sa odbrambenim jarkom, i prva rumunska monografska objava neolitskog naselja tog obima. Monografija iz 1954. je decenijama bila obrazac za objavu praistorijskog naselja u jugoistočnoj Evropi, i sadrži katalog cele zbirke plastike po objektima.',
  descEn: 'The first Cucuteni settlement excavated in its entirety, with a plan of all structures and with a defensive ditch, and the first Romanian monograph publication of a Neolithic settlement of that scale. The 1954 monograph was for decades the model for publishing a prehistoric settlement in southeastern Europe, and it contains a catalogue of the entire plastic-art collection by structure.',
  src: [
    'Dumitrescu, V. i dr. 1954. Hăbășești — monografie arheologică. Bucureşti: Editura Academiei',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-007',
  name: 'Trușești — Țuguieta',
  local: 'Trușești',
  culture: 'cuc',
  phase: 'Cucuteni A2–A3',
  from: -4400, to: -4000,
  country: 'Rumunija',
  region: 'Județ Botoșani, dolina Jijije',
  lat: 47.5500, lon: 26.9833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Mircea Petrescu-Dîmbovița i saradnici 1951–1961',
  museum: ['Complexul Muzeal Național Moldova, Iași'],
  nfig: 250,
  desc: 'Najveće u celini iskopano cucutenijsko naselje u Rumuniji, sa devedeset osam objekata i sa jednom od najvećih zbirki plastike u kulturi. Monografija iz 1999. objavljuje ceo materijal, pa je Trušešti najbolji pojedinačni izvor za statistiku tipova figurina u fazi Cucuteni A. Odavde potiče i niz zoomorfnih figurina i modela kuća.',
  descEn: 'The largest Cucuteni settlement excavated in its entirety in Romania, with ninety-eight structures and with one of the largest plastic-art collections in the culture. The 1999 monograph publishes the whole material, so Trușești is the best single source for statistics on figurine types in the Cucuteni A phase. From here also comes a series of zoomorphic figurines and house models.',
  src: [
    'Petrescu-Dîmbovița, M., Florescu, M. i Florescu, A. 1999. Trușești — monografie arheologică. Bucureşti–Iași',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-008',
  name: 'Drăgușeni — Ostrov',
  local: 'Drăgușeni',
  culture: 'cuc',
  phase: 'Cucuteni A4',
  from: -4200, to: -3900,
  country: 'Rumunija',
  region: 'Județ Botoșani, dolina Jijije',
  lat: 47.6000, lon: 26.7000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Anton Crâșmaru 1960-e; Silvia Marinescu-Bîlcu i Alexandra Bolomey 1970-e i 1980-e',
  museum: ['Muzeul Județean Botoșani', 'Institutul de Arheologie „Vasile Pârvan", Bucureşti'],
  nfig: 150,
  desc: 'Naselje pozne faze Cucuteni A sa monografski objavljenom zbirkom, uključujući i arheozoološku analizu — retkost za rumunski neolit tog vremena. Plastika je brojna i pokazuje prelaz ka stilizovanijim oblicima faze A/B, sa telom svedenim na dva spojena konusa i sa ornamentom u vidu pojaseva urezanih linija.',
  descEn: 'Settlement of the late Cucuteni A phase with a monographically published collection, including an archaeozoological analysis — a rarity for the Romanian Neolithic of that time. The plastic art is numerous and shows the transition toward more stylised forms of the A/B phase, with the body reduced to two joined cones and with ornament in the form of bands of incised lines.',
  src: [
    'Marinescu-Bîlcu, S. i Bolomey, A. 2000. Drăgușeni: a Cucutenian Community. Bucureşti–Tübingen',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-009',
  name: 'Ghelăiești — Nedeia',
  local: 'Ghelăiești',
  culture: 'cuc',
  phase: 'Cucuteni B',
  from: -3900, to: -3600,
  country: 'Rumunija',
  region: 'Județ Neamț, dolina Bistrice',
  lat: 46.9333, lon: 26.6000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Ștefan Cucoș 1969–1979',
  museum: ['Complexul Muzeal Național Neamț, Piatra Neamț'],
  nfig: 90,
  desc: 'Naselje pozne faze sa nekoliko grupnih nalaza figurina u kućama, koje je Cucoș objavio kao „ritualne komplekse": po četiri figurine postavljene u uglove i posuda u sredini. To je jedan od najjasnijih zabeleženih rasporeda figurina u prostoru u celom kompleksu, i osnovni argument da su služile u kućnim obredima a ne kao igračke ili ukras.',
  descEn: 'Late-phase settlement with several group finds of figurines in houses, which Cucoș published as “ritual complexes”: four figurines each placed in the corners and a vessel in the centre. This is one of the clearest recorded spatial arrangements of figurines in the entire complex, and the basic argument that they served in household rites rather than as toys or decoration.',
  finds: [
    {
      fid: 'cuc-009-a', title: 'Grupa keramičkih figura, deo sa sedištima', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Cucuteni B',
      museum: 'Complexul Muzeal Național Neamț, Piatra Neamț',
      img: 'img/cuc-009/cuc-009-grupa-keramickih-figura-deo-sa-sedistima.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Group_of_ceramic_figure%2C_some_seated_-_Neam%C8%9B_County_Museum_Complex_10691%2C_10703%2C_10095-10113%2C_10115-10128.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'cuc-009-b', title: 'Figurine iz Gelaještija, crtež', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Cucuteni B',
      museum: 'Complexul Muzeal Național Neamț, Piatra Neamț',
      img: 'img/cuc-009/cuc-009-figurine-iz-gelajestija-crtez.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:CucuteniGhelaiestifigurines.svg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Cucoș, Ș. 1993. Complexe rituale cucuteniene de la Ghelăiești. Studii și Cercetări de Istorie Veche 44',
    'Cucoș, Ș. 1999. Faza Cucuteni B în zona subcarpatică a Moldovei. Piatra Neamț'
  ]
},

{
  id: 'cuc-010',
  name: 'Ariușd — Dealul Tyiszk',
  local: 'Ariușd (mađ. Erősd)',
  culture: 'cuc',
  phase: 'Ariușd, uporedivo sa Cucuteni A',
  from: -4300, to: -3900,
  country: 'Rumunija',
  region: 'Județ Covasna, jugoistočni Erdelj, dolina Olta',
  lat: 45.9000, lon: 25.6667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Ferenc László 1907–1913; obnovljena istraživanja od 1968. i posle 2000.',
  museum: ['Muzeul Național Secuiesc, Sfântu Gheorghe', 'Magyar Nemzeti Múzeum, Budapest'],
  nfig: 70,
  desc: 'Zapadni ogranak kompleksa, u Erdelju, sa najboljom slikanom keramikom u celoj kulturi i sa sopstvenim nazivom u literaturi — Ariușd ili Erősd. Lászlóva iskopavanja pre Prvog svetskog rata bila su za svoje vreme uzorna, sa dokumentovanim slojevima. Plastika je nešto realističnija od moldavske, što se tumači kao uticaj susednog vinčansko-turdaškog kruga.',
  descEn: 'Western branch of the complex, in Transylvania, with the best painted pottery in the entire culture and with its own name in the literature — Ariușd or Erősd. László’s excavations before the First World War were exemplary for their time, with documented layers. The plastic art is somewhat more realistic than the Moldavian, which is read as influence from the neighbouring Vinča–Turdaş circle.',
  finds: [
    {
      fid: 'cuc-010-a', title: 'Predmeti kulture Cucuteni–Ariușd–Tripolje', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Ariușd / Cucuteni A',
      museum: 'Muzeul Național Secuiesc, Sfântu Gheorghe',
      img: 'img/cuc-010/cuc-010-predmeti-kulture-cucuteni-ariusd-tripolje.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:2007_Artefacts_of_the_Cucuteni-Ariu%C8%99d-Tripolie_culture.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'László, F. 1911. Háromszék vármegyei praemykenaei jellegű telepek. Dolgozatok 2',
    'Sztáncsuj, S. J. 2015. Grupul cultural Ariușd pe teritoriul Transilvaniei. Cluj-Napoca'
  ]
},

{
  id: 'cuc-011',
  name: 'Brad — Zănoaga',
  local: 'Brad, Negri',
  culture: 'cuc',
  phase: 'Cucuteni A–B',
  from: -4300, to: -3600,
  country: 'Rumunija',
  region: 'Județ Bacău, dolina Sireta',
  lat: 46.4667, lon: 26.9333,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Marius Alexianu, Vasile Chirica i saradnici, 1970-e i kasnije',
  museum: ['Complexul Muzeal „Iulian Antonescu", Bacău'],
  nfig: 40,
  desc: 'Naselje sa poznatom ostavom zlatnih i bakarnih predmeta, koja pokazuje da je u poznom Cucuteniju metal već u sistemskoj upotrebi. Za katalog plastike je važno zato što se u istoj kulturi paralelno javljaju glinena figurina i zlatni pločasti privesak — dakle dva materijala i dva reda vrednosti za sličnu vrstu predmeta.',
  descEn: 'Settlement with a well-known hoard of gold and copper objects, which shows that in late Cucuteni metal was already in systemic use. For the plastic-art catalogue it matters because in the same culture clay figurines and gold sheet pendants appear in parallel — thus two materials and two orders of value for a similar kind of object.',
  finds: [
    {
      fid: 'cuc-011-a', title: 'Ostava iz Brada, kultura Cucuteni', type: 'nakit',
      material: 'zlato i bakar', dating: 'Cucuteni B',
      museum: 'Complexul Muzeal „Iulian Antonescu", Bacău',
      img: 'img/cuc-011/cuc-011-ostava-iz-brada-kultura-cucuteni.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Tezaurul_de_la_Brad_%28cultura_Cucuteni%29.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Ursachi, V. 1991. Tezaurul eneolitic de la Brad. Carpica 22',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-012',
  name: 'Petreni',
  local: 'Петрень / Petreni',
  culture: 'cuc',
  phase: 'Tripolje CI (Cucuteni B)',
  from: -4000, to: -3600,
  country: 'Moldavija',
  region: 'Rajon Drochia, severna Moldavija',
  lat: 47.9167, lon: 27.6167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Ernst von Stern 1902–1903; savremene geofizičke prospekcije posle 2000.',
  museum: ['Muzeul Național de Istorie a Moldovei, Chișinău', 'Odeski arheološki muzej'],
  nfig: 50,
  desc: 'Veliko naselje severne Moldavije, jedno od prvih u kompleksu koje je iskopano i objavljeno, još 1902. Savremene geofizičke prospekcije pokazale su da je naselje imalo koncentričan raspored kuća na oko trideset hektara — dakle isti obrazac kao ukrajinska meganaselja, samo manjih razmera. Zbirka plastike je razneta po muzejima dveju država, pa je celina poznata pretežno iz starih objava.',
  descEn: 'Large settlement of northern Moldova, one of the first in the complex to be excavated and published, as early as 1902. Modern geophysical surveys have shown that the settlement had a concentric arrangement of houses over about thirty hectares — thus the same pattern as the Ukrainian mega-sites, only on a smaller scale. The plastic-art collection is dispersed among museums of two states, so the whole is known mainly from older publications.',
  finds: [
    {
      fid: 'cuc-012-a', title: 'Naselje Petreni, rekonstrukcija plana', type: 'model-kuce',
      material: 'prikaz naselja', dating: '4000–3600. p.n.e.',
      museum: 'Muzeul Național de Istorie a Moldovei, Chișinău',
      img: 'img/cuc-012/cuc-012-naselje-petreni-rekonstrukcija-plana.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_-_Trypillian_settlement_Petreny_%284000-3600_BC%29.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Stern, E. von 1906. Die prämykenische Kultur in Süd-Russland. Moskau',
    'Uhl, R. i dr. 2017. Petreni: geophysical prospection of a Late Neolithic mega-site. Journal of Neolithic Archaeology'
  ]
},

{
  id: 'cuc-013',
  name: 'Tripolje',
  local: 'Трипілля / Trypillia',
  culture: 'cuc',
  phase: 'Tripolje BII–CI (tipsko nalazište)',
  from: -4200, to: -3600,
  country: 'Ukrajina',
  region: 'Kijevska oblast, desna obala Dnjepra',
  lat: 50.1333, lon: 30.7667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Vikentij Hvojka 1896–1899',
  museum: ['Nacionalni muzej istorije Ukrajine, Kijev', 'Muzej tripoljske kulture, Perejaslav'],
  nfig: 80,
  desc: 'Tipsko nalazište istočne polovine kompleksa, po kome kultura u Ukrajini i Rusiji nosi ime Tripolje. Hvojkina iskopavanja krajem devetnaestog veka su tekla nezavisno od rumunskih na Cucuteniju, pa je ista kultura dobila dva imena i tek se posle Drugog svetskog rata prepoznala kao jedna celina. Zbog toga se u literaturi i dalje sreću dve paralelne periodizacije.',
  descEn: 'Type site of the eastern half of the complex, after which the culture in Ukraine and Russia bears the name Tripolye. Khvoika’s excavations at the end of the nineteenth century ran independently of the Romanian ones at Cucuteni, so the same culture received two names and was recognised as one whole only after the Second World War. For that reason two parallel periodisations are still encountered in the literature.',
  finds: [
    {
      fid: 'cuc-013-a', title: 'Tripoljski torzo figurine', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Tripolje BII–CI',
      museum: 'Nacionalni muzej istorije Ukrajine, Kijev',
      img: 'img/cuc-013/cuc-013-tripoljski-torzo-figurine.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:%D0%A2%D1%80%D0%B8%D0%BF%D1%96%D0%BB%D1%8C%D1%81%D1%8C%D0%BA%D0%B8%D0%B9_%D1%82%D0%BE%D1%80%D1%81.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Hvojka, V. V. 1901. Kamennyj vek Srednego Pridneprovja. Trudy XI arheologičeskogo sjezda. Kijev',
    'Videiko, M. Ju. (ur.) 2004. Enciklopedija tripiljskoj civilizaciji I–II. Kijev'
  ]
},

{
  id: 'cuc-014',
  name: 'Taljanki',
  local: 'Тальянки / Talianki',
  culture: 'cuc',
  phase: 'Tripolje CI',
  from: -3900, to: -3600,
  country: 'Ukrajina',
  region: 'Čerkaska oblast, međurečje Buga i Dnjepra',
  lat: 48.7167, lon: 30.5833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Mihail Šmaglij i Mihail Videjko od 1981; ukrajinsko-nemački projekti posle 2010.',
  museum: ['Institut arheologije NANU, Kijev', 'Muzej u Talnom'],
  nfig: 120,
  desc: 'Najveće poznato naselje evropske praistorije: oko 320 hektara i procenjeno između hiljadu i dve hiljade kuća, raspoređenih u koncentričnim prstenovima oko praznog središta. Za katalog figurina je važno pitanje razmere: naselje te veličine podrazumeva zajednicu od nekoliko hiljada ljudi, a plastika je i tu kućni predmet, u pojedinačnim domovima — dakle obred ostaje na nivou kuće i pri veličini koja bi drugde već zahtevala hram.',
  descEn: 'The largest known settlement of European prehistory: about 320 hectares and an estimated one to two thousand houses, arranged in concentric rings around an empty centre. For the figurine catalogue the question of scale matters: a settlement of that size implies a community of several thousand people, yet the plastic art is still a household object, in individual dwellings — so ritual remains at the house level even at a size that elsewhere would already have required a temple.',
  finds: [
    {
      fid: 'cuc-014-a', title: 'Meganaselje Taljanki, rekonstrukcija', type: 'model-kuce',
      material: 'prikaz naselja', dating: 'oko 3700. p.n.e.',
      museum: 'Institut arheologije NANU, Kijev',
      img: 'img/cuc-014/cuc-014-meganaselje-taljanki-rekonstrukcija.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Cucuteni_-_Trypillian_Mega_settlement_Talianki_3700_BC.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    },
    {
      fid: 'cuc-014-b', title: 'Taljanki, prikaz naselja', type: 'model-kuce',
      material: 'prikaz naselja', dating: 'Tripolje CI',
      museum: 'Institut arheologije NANU, Kijev',
      img: 'img/cuc-014/cuc-014-taljanki-prikaz-naselja.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Talianki.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Šmaglij, M. M. i Videjko, M. Ju. 2001–2002. Majdanecke — tripiljske protomisto. Kijev',
    'Chapman, J. i dr. 2014. The second phase of the Trypillia mega-site methodological revolution. U: The Neolithic and Eneolithic in Southeast Europe'
  ]
},

{
  id: 'cuc-015',
  name: 'Majdanecko',
  local: 'Майданецьке / Maidanetske',
  culture: 'cuc',
  phase: 'Tripolje CI',
  from: -3900, to: -3600,
  country: 'Ukrajina',
  region: 'Čerkaska oblast, dolina Talnjanke',
  lat: 48.8000, lon: 30.9667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Mihail Šmaglij i Mihail Videjko 1971–1991; Kilski univerzitet (Johannes Müller, René Ohlrau) posle 2011.',
  museum: ['Institut arheologije NANU, Kijev', 'Univerzitet u Kilu, studijska zbirka'],
  nfig: 100,
  desc: 'Drugo po veličini megasaselje kulture i najbolje geofizički istraženo: magnetni plan pokazuje oko tri hiljade objekata u koncentričnim prstenovima. Nova nemačko-ukrajinska istraživanja dala su seriju datuma koja pokazuje da naselje nije trajalo vekovima nego jedan do dva veka, i da je broj istovremeno naseljenih kuća bio znatno manji od ukupnog broja objekata. To menja i procenu broja figurina u upotrebi u datom trenutku.',
  descEn: 'The second-largest mega-settlement of the culture and the best investigated geophysically: the magnetic plan shows about three thousand structures in concentric rings. New German–Ukrainian research has yielded a series of dates showing that the settlement did not last for centuries but one to two centuries, and that the number of houses occupied at once was substantially smaller than the total number of structures. That also changes the estimate of how many figurines were in use at a given moment.',
  finds: [
    {
      fid: 'cuc-015-a', title: 'Majdanecko, magnetni plan naselja', type: 'model-kuce',
      material: 'prikaz naselja', dating: 'Tripolje CI',
      museum: 'Univerzitet u Kilu, studijska zbirka',
      img: 'img/cuc-015/cuc-015-majdanecko-magnetni-plan-naselja.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Maidanetske_ground_plan.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    },
    {
      fid: 'cuc-015-b', title: 'Meganaselje Majdanecko, rekonstrukcija', type: 'model-kuce',
      material: 'prikaz naselja', dating: 'oko 3700. p.n.e.',
      museum: 'Institut arheologije NANU, Kijev',
      img: 'img/cuc-015/cuc-015-meganaselje-majdanecko-rekonstrukcija.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Mega_settlement_Maidanetske_Cucuteni_-_Trypillian_culture_3700_BC.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Ohlrau, R. 2020. Maidanets’ke: Development and Decline of a Trypillia Mega-Site in Central Ukraine. Leiden: Sidestone',
    'Šmaglij, M. M. i Videjko, M. Ju. 2001–2002. Majdanecke — tripiljske protomisto. Kijev'
  ]
},

{
  id: 'cuc-016',
  name: 'Nebelivka',
  local: 'Небелівка / Nebelivka',
  culture: 'cuc',
  phase: 'Tripolje BII',
  from: -4000, to: -3700,
  country: 'Ukrajina',
  region: 'Kirovogradska oblast, međurečje Buga i Dnjepra',
  lat: 48.8500, lon: 30.6500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Ukrajinsko-britanski projekat (John Chapman, Bisserka Gaydarska, Mihail Videjko) 2009–2018.',
  museum: ['Institut arheologije NANU, Kijev'],
  nfig: 60,
  desc: 'Megasaselje na oko 238 hektara, u kome je istražena i velika građevina od preko hiljadu kvadratnih metara koju su istraživači nazvali „hram" — jedini objekat te vrste u kulturi. U njemu su nađene figurine i posude, ali ne u broju koji bi jasno odvojio zgradu od stambenih objekata, pa je i njena namena ostala otvorena. Nalazište je važno i zbog eksperimenta u kome je jedna rekonstruisana kuća namerno spaljena, radi provere kako nastaje horizont spaljenih kuća.',
  descEn: 'Mega-settlement of about 238 hectares, in which a large building of over a thousand square metres was also investigated, which the researchers called a “temple” — the only structure of that kind in the culture. Figurines and vessels were found in it, but not in numbers that would clearly separate the building from dwellings, so its function remains open. The site is also important for an experiment in which a reconstructed house was deliberately burned, to test how the burnt-house horizon forms.',
  src: [
    'Chapman, J., Gaydarska, B. i Nebbia, M. 2019. The origins of Trypillia megasites. Frontiers in Digital Humanities 6',
    'Gaydarska, B. (ur.) 2020. Early Urbanism in Europe: The Trypillia Megasites of the Ukrainian Forest-Steppe. Berlin: De Gruyter'
  ]
},

{
  id: 'cuc-017',
  name: 'Verteba',
  local: 'Вертеба / Verteba, Bilče-Zolote',
  culture: 'cuc',
  phase: 'Tripolje CII',
  from: -3700, to: -3300,
  country: 'Ukrajina',
  region: 'Ternopoljska oblast, Podolje, gipsana pećina',
  lat: 48.9833, lon: 25.8167,
  conf: 'srednja',
  sitetype: 'pecina',
  digs: 'Gotfrid Osovski 1890-e; Vladimir Demetrikevič početkom XX veka; međunarodni projekti posle 2008.',
  museum: ['Muzej Borščiv', 'Arheološki muzej Krakov'],
  nfig: 40,
  desc: 'Gipsana pećina sa tripoljskim slojem, sa nalazima ljudskih ostataka, keramike i plastike, i jedno od retkih pećinskih nalazišta u celom ovom katalogu. Iz Vertebe potiču i najbolje sačuvani uzorci drevne DNK za tripoljsku populaciju, pa je nalazište danas poznato više po genetici nego po plastici. Namena pećine nije razjašnjena — tumači se i kao pribežište i kao mesto sahranjivanja.',
  descEn: 'Gypsum cave with a Tripolye layer, with finds of human remains, pottery and plastic art, and one of the few cave sites in this entire catalogue. From Verteba also come the best-preserved ancient DNA samples for the Tripolye population, so the site is today better known for genetics than for plastic art. The function of the cave is unresolved — it is interpreted both as a refuge and as a burial place.',
  src: [
    'Kadrow, S. i Pokutta, D. 2016. The Verteba Cave: a subterranean sanctuary of the Trypillia culture. Baltic-Pontic Studies 21',
    'Nikitin, A. G. i dr. 2010. Comprehensive site chronology and ancient mitochondrial DNA from Verteba Cave. Interdisciplinaria Archaeologica 1'
  ]
},

{
  id: 'cuc-018',
  name: 'Šipenci',
  local: 'Шипинці / Șipenițʹ (nem. Sipinci)',
  culture: 'cuc',
  phase: 'Tripolje BII–CI',
  from: -4100, to: -3600,
  country: 'Ukrajina',
  region: 'Černovačka oblast, severna Bukovina',
  lat: 48.4167, lon: 25.7500,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Iskopavanja od 1890-ih, u vreme austrougarske uprave; zbirka odneta u Beč',
  museum: ['Naturhistorisches Museum, Wien', 'Černovački muzej'],
  nfig: 70,
  desc: 'Naselje severne Bukovine, iskopano u austrougarsko vreme i sa zbirkom koja je završila u Beču, gde je i danas. Šipenačke figurine su među prvim tripoljskim predmetima koji su dospeli u zapadne muzeje i po njima je kultura postala poznata u srednjoj Evropi pre nego po ukrajinskim iskopavanjima. Podaci o kontekstu nalaza su izgubljeni, pa je i koordinata približna.',
  descEn: 'Settlement of northern Bukovina, excavated in the Austro-Hungarian period and with a collection that ended up in Vienna, where it remains. The Șipeniț figurines are among the first Tripolye objects to reach western museums, and through them the culture became known in Central Europe before the Ukrainian excavations. Data on find context are lost, so the coordinate is approximate.',
  finds: [
    {
      fid: 'cuc-018-a', title: 'Ljudske figure iz Šipenaca, iskopane 1890.', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Tripolje BII–CI',
      museum: 'Naturhistorisches Museum, Wien',
      img: 'img/cuc-018/cuc-018-ljudske-figure-iz-sipenaca-iskopane-1890.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:NHM_-_Menschenfiguren_aus_Sipinci%2C_1890_ausgegraben_%2801%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Kandyba, O. 1937. Schipenitz: Kunst und Geräte eines neolithischen Dorfes. Wien–Leipzig',
    'Videiko, M. Ju. (ur.) 2004. Enciklopedija tripiljskoj civilizaciji I–II. Kijev'
  ]
},

{
  id: 'cuc-019',
  name: 'Târpești',
  culture: 'cuc',
  phase: 'Precucuteni I–III i Cucuteni A',
  from: -5050, to: -4000,
  country: 'Rumunija',
  region: 'Županija Neamț, opština Petricani, Subkarpati Moldavije',
  lat: 47.1500, lon: 26.4667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Silvia Marinescu-Bîlcu, 1959–1968',
  museum: ['Muzej cucutenske eneolitske umetnosti, Piatra Neamț'],
  nfig: 40,
  desc: 'Naselje sa punom precucutenskom sekvencom, ključno za pitanje odakle cucutenska kultura dolazi: Marinescu-Bîlcu je na Târpeștiju pokazala neprekinut razvoj od Precucutenija I do Cucutenija A, čime je kultura prestala da izgleda kao dolazak sa strane. Odatle je i „Mislilac iz Târpeștija", sedeća muška figura koja je rumunski pandan černavodskom Misliocu, i najstariji poznati komad neolitskog nameštaja u ovom krugu — glineni stočić iz 4750–4700. p.n.e.',
  descEn: 'Settlement with a full Precucuteni sequence, key to the question of where the Cucuteni culture comes from: at Târpești, Marinescu-Bîlcu demonstrated uninterrupted development from Precucuteni I to Cucuteni A, so the culture ceased to look like an arrival from outside. From there also comes the “Thinker of Târpești”, a seated male figure that is the Romanian counterpart of the Cernavodă Thinker, and the earliest known piece of Neolithic furniture in this circle — a clay stool from 4750–4700 BCE.',
  src: [
    'Marinescu-Bîlcu, S. 1981. Tîrpești. From Prehistory to History in Eastern Romania. Oxford: BAR International Series 107',
    'Monah, D. i Cucoș, Ș. 1985. Așezările culturii Cucuteni din România. Iași: Junimea'
  ]
},

{
  id: 'cuc-020',
  name: 'Bodești — Frumușica',
  culture: 'cuc',
  phase: 'Cucuteni A2–B',
  from: -4600, to: -3700,
  country: 'Rumunija',
  region: 'Županija Neamț, opština Bodești, dolina Kračaua',
  lat: 47.0333, lon: 26.4667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Constantin Matasă, 1930-e',
  museum: ['Muzej cucutenske eneolitske umetnosti, Piatra Neamț'],
  nfig: 30,
  desc: 'Naselje koje je iskopao sveštenik i arheolog Constantin Matasă, osnivač muzeja u Piatra Neamțu, i po kome je nazvan jedan od najpoznatijih predmeta cele kulture — „Frumušičko kolo", visoki nosač posude čiju nogu čini šest stilizovanih ljudskih figura uhvaćenih u krug. Predmet je slikan crveno i belo, visok trideset šest i po centimetara, i pripada fazi Cucuteni A2. Frumušica je i primer kako je lokalni muzej u međuratnoj Rumuniji radio ozbiljno iskopavanje bez ikakve institucionalne podrške.',
  descEn: 'Settlement excavated by the priest and archaeologist Constantin Matasă, founder of the museum in Piatra Neamț, and after which one of the best-known objects of the entire culture is named — the “Frumușica dance”, a tall vessel support whose leg is formed by six stylised human figures linked in a circle. The object is painted red and white, thirty-six and a half centimetres high, and belongs to the Cucuteni A2 phase. Frumușica is also an example of how a local museum in interwar Romania carried out serious excavation without any institutional support.',
  src: [
    'Matasă, C. 1946. Frumușica. Village préhistorique à céramique peinte dans la Moldavie du Nord. Bucureşti',
    'Monah, D. i Cucoș, Ș. 1985. Așezările culturii Cucuteni din România. Iași: Junimea'
  ]
},

{
  id: 'cuc-021',
  name: 'Bilče-Zolote',
  local: 'Більче-Золоте',
  culture: 'cuc',
  phase: 'Tripolje B II–C I',
  from: -4200, to: -3600,
  country: 'Ukrajina',
  region: 'Ternopiljska oblast, Borščivski rajon, dolina Seret',
  lat: 48.7833, lon: 25.8833,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Gotfrid Osovski 1890–1892; Vladimir Demetrikijevič 1904–1907; nova iskopavanja Mihajla Sohackog od 1996',
  museum: ['Muzej tripoljske kulture, Bilče-Zolote', 'Naturhistorisches Museum, Beč', 'Arheološki muzej, Krakov'],
  nfig: 50,
  desc: 'Naselje uz pećinu Vertebu, iskopavano od 1890-ih, jedno od prvih tripoljskih nalazišta uopšte poznatih nauci. Zbog rane godine iskopavanja materijal je rasut po muzejima Beča, Krakova i Lvova, a znatan deo nosi samo oznaku „Bilcze Złote" bez sloja i konteksta — što je tipično za praistorijsku arheologiju pre dvadesetog veka. Naselje se vodi odvojeno od pećine Vertebe, jer su to dva različita konteksta: otvoreno naselje i podzemni prostor koji se koristio i za stanovanje i za obredne radnje.',
  descEn: 'Settlement beside the Verteba cave, excavated from the 1890s, one of the first Tripolye sites known to scholarship at all. Because of the early date of excavation the material is scattered among museums in Vienna, Kraków and Lviv, and a substantial part carries only the label “Bilcze Złote” without layer or context — typical of prehistoric archaeology before the twentieth century. The settlement is treated separately from the Verteba cave, because these are two different contexts: an open settlement and an underground space used both for dwelling and for ritual acts.',
  src: [
    'Kadrow, S. i dr. 2013. Bilcze Złote. Materials of the Tripolye Culture from the Werteba and the Ogród Sites. Kraków: Muzeum Archeologiczne',
    'Sohacki, M. 2003. Doslidžennja pečery Verteba. Ternopil'
  ]
},

{
  id: 'cuc-022',
  name: 'Suškivka',
  local: 'Сушківка',
  culture: 'cuc',
  phase: 'Tripolje B I–B II',
  from: -4500, to: -3900,
  country: 'Ukrajina',
  region: 'Čerkaska oblast, Umanjski rajon, basen Južnog Buga',
  lat: 48.7167, lon: 30.1333,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Kurt Šmit i Mihajlo Boljtenko, 1916. i 1920-e',
  museum: ['Nacionalni muzej istorije Ukrajine, Kijev'],
  nfig: 12,
  desc: 'Tripoljsko naselje u okolini Umanja, poznato po jednom predmetu: glinenoj figuri žene sa detetom u naručju, koja se u ukrajinskoj literaturi vodi kao „Madona iz Suškivke". Motiv majke sa detetom je u celom cucutensko-tripoljskom krugu izuzetno redak, i zato ovaj komad ulazi u svaki pregled tripoljske plastike, iako je samo naselje malo istraženo.',
  descEn: 'Tripolye settlement in the Uman area, known for one object: a clay figure of a woman with a child in her arms, listed in Ukrainian literature as the “Madonna of Suškivka”. The mother-and-child motif is extremely rare in the entire Cucuteni–Tripolye circle, and for that reason this piece enters every survey of Tripolye plastic art, even though the settlement itself has been little investigated.',
  src: [
    'Bibikov, S. N. 1953. Rannetripolskoe selišče Luka-Vrublevecka. Moskva–Leningrad',
    'Videiko, M. Ju. (ur.) 2004. Enciklopedija tripiljskoj civilizaciji I–II. Kijev'
  ]
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */

{
  id: 'cuc-023',
  name: 'Traian — Dealul Fântânilor',
  local: 'Traian — Dealul Fântânilor',
  culture: 'cuc',
  phase: 'Cucuteni A-B',
  from: -4100, to: -3800,
  country: 'Rumunija',
  region: 'Județ Neamț, opština Zănești, dolina Bistrice',
  lat: 46.8333, lon: 26.5762,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Vladimir Dumitrescu 1936, 1938. i 1940; Hortensia i Vladimir Dumitrescu 1951–1961 (raspon posleratnih kampanja nije proveren na izvoru).',
  digsEn: 'Vladimir Dumitrescu 1936, 1938 and 1940; Hortensia and Vladimir Dumitrescu 1951–1961 (range of the post-war campaigns not checked against the source).',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Najveće sistematski kopano naselje faze Cucuteni A-B u Rumuniji i mesto na kome je ta prelazna faza najpotpunije dokumentovana. Vladimir Dumitrescu je, pošto je ovde vodio prva sistematska iskopavanja, razradio stilske grupe slikane keramike faze A-B, kojima se i danas datuju naselja između Karpata i Pruta. Monografska obrada starih iskopavanja izašla je tek u knjizi Cătălina Bema. Plastika iz Trajana ulazi u opštu literaturu o cucutenijskim figurinama, ali zbirni broj nije nađen u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'The largest systematically excavated settlement of the Cucuteni A-B phase in Romania and the place where this transitional phase is most fully documented. Vladimir Dumitrescu, having directed the first systematic excavations here, worked out the stylistic groups of A-B painted pottery, still used to date settlements between the Carpathians and the Prut. A monographic treatment of the old excavations appeared only in Cătălin Bem’s book. The plastic art from Traian enters the general literature on Cucuteni figurines, but no total was found in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Dumitrescu, Vl. 1945. La station préhistorique de Traian (dép. de Neamț, Moldavie): fouilles de 1936, 1938 et 1940. Dacia 9–10 (1941–1944)',
    'Bem, C. 2007. Traian–Dealul Fântânilor. Fenomenul Cucuteni A-B. Muzeul Național de Istorie a României',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-024',
  name: 'Izvoare',
  local: 'Izvoare — Piatra Neamț',
  culture: 'cuc',
  phase: 'Precucuteni II–III i Cucuteni A',
  from: -4900, to: -4300,
  country: 'Rumunija',
  region: 'Județ Neamț, opština Dumbrava Roșie, dolina Bistrice kod Piatra Neamța',
  lat: 46.9144, lon: 26.4662,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Radu Vulpe, uz Constantina Mătasu, 1936–1948 (probni rov 1931).',
  digsEn: 'Radu Vulpe, assisted by Constantin Mătasă, 1936–1948 (test trench 1931).',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Nalazište na kome je 1936. prvi put izdvojen sloj stariji od Cucutenija A, po kome je cela prethodna kultura dobila ime Precucuteni. Vulpeova monografija iz 1957, prva sveska serije Biblioteca de arheologie, objavljuje građu oba sloja, pa je Izvoare mesto na kome se prati prelaz od precucutenijske plastike sa urezanim ornamentom ka slikanoj cucutenijskoj. Naselje leži u dolini Bistrice, nedaleko od Piatra Neamța. Broj figurina nije naveden u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'The site where, in 1936, a layer older than Cucuteni A was first isolated, after which the whole preceding culture was named Precucuteni. Vulpe’s 1957 monograph, the first volume of the Biblioteca de arheologie series, publishes the material of both layers, so Izvoare is where one follows the passage from Precucuteni plastic art with incised ornament to painted Cucuteni work. The settlement lies in the Bistrița valley, not far from Piatra Neamț. The number of figurines is not given in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Vulpe, R. 1957. Izvoare. Săpăturile din 1936–1948. Biblioteca de arheologie I. București',
    'Marinescu-Bîlcu, S. 1974. Cultura Precucuteni pe teritoriul României. București',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-025',
  name: 'Târgu Frumos — Baza Pătule',
  local: 'Târgu Frumos — Baza Pătule',
  culture: 'cuc',
  phase: 'Precucuteni III',
  from: -4750, to: -4500,
  country: 'Rumunija',
  region: 'Județ Iași, grad Târgu Frumos, moldavsko pobrđe',
  lat: 47.2097, lon: 27.0131,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nicolae Ursulescu, Dumitru Boghian i Vasile Cotiugă, 1990–2005.',
  digsEn: 'Nicolae Ursulescu, Dumitru Boghian and Vasile Cotiugă, 1990–2005.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Veliko naselje faze Precucuteni III, sistematski kopano šesnaest godina, do kampanje 2005. kojom je završeno istraživanje središnjeg dela. Najvažniji nalaz za ovaj katalog je kuća 11, građevina sa platformom od drveta i gline koju istraživači tumače kao svetilište i kao prvu veću kultnu građevinu sa monumentalnom arhitekturom u kompleksu Cucuteni–Tripolje. Iz naselja potiču ženske antropomorfne figurine i stočići-žrtvenici; samo za kampanju 2005. izveštaj navodi šest fragmenata ženskih figurina i nogu stočića-žrtvenika. Zbirni broj plastike nije nađen u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A large Precucuteni III settlement, systematically excavated for sixteen years, up to the 2005 campaign that concluded work in the central sector. The key find for this catalogue is House 11, a building with a platform of wood and clay which the excavators read as a sanctuary and as the first larger cult building with monumental architecture in the Cucuteni–Trypillia complex. The settlement yielded female anthropomorphic figurines and altar-tables; for the 2005 campaign alone the report lists six fragments of female figurines and the leg of an altar-table. No total for the plastic art was found in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Ursulescu, N., Boghian, D. i Cotiugă, V. — izveštaji „Târgu Frumos, punct Baza Pătule". Cronica cercetărilor arheologice din România (kampanje 1990–2005), cIMeC',
    'Ursulescu, N., Boghian, D. i Cotiugă, V. 2005. Problèmes de la culture Précucuteni à la lumière des recherches de Târgu Frumos. U: Scripta praehistorica. Iași (navod neproveren)',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-026',
  name: 'Dumești — Între Pâraie',
  local: 'Dumești — Între Pâraie',
  culture: 'cuc',
  phase: 'Cucuteni A3',
  from: -4400, to: -4200,
  country: 'Rumunija',
  region: 'Județ Vaslui, opština Dumești, Brladska visoravan',
  lat: 46.8475, lon: 27.2978,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Ruxandra Maxim-Alaiba, 1982–1990 (po drugom navodu do 1991).',
  digsEn: 'Ruxandra Maxim-Alaiba, 1982–1990 (1991 according to another reference).',
  museum: ['nije objavljeno'],
  nfig: 12,
  desc: 'Naselje faze Cucuteni A3 na Brladskoj visoravni, sa dvanaest celih ili delimično istraženih kuća. Poznato je po grupnom nalazu od dvanaest figurina iz jedne građevine, na koju je prvo naišao meštanin, a koju je potom iskopala Ruxandra Maxim-Alaiba. Skup iz Dumeștija se u literaturi navodi uz „Savet boginja" iz Podurija (v. cuc-002) i komplekse iz Ghelăieștija (v. cuc-009) kao dokaz da su figurine korišćene u grupama; Bejli mu je posvetio poglavlje svoje knjige o praistorijskim figurinama. Broj 12 odnosi se samo na taj skup, ne na svu plastiku naselja. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A Cucuteni A3 settlement on the Bârlad Plateau, with twelve houses excavated wholly or in part. It is known for a group find of twelve figurines from a single building, first come upon by a local resident and then excavated by Ruxandra Maxim-Alaiba. The Dumești set is cited alongside the “Council of Goddesses” from Poduri (see cuc-002) and the Ghelăiești complexes (see cuc-009) as evidence that figurines were used in groups; Bailey devoted a chapter of his book on prehistoric figurines to it. The number 12 refers to that set alone, not to all the plastic art of the settlement. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Maxim-Alaiba, R. 1987. Le complexe de culte de la phase Cucuteni A3 de Dumești (Vaslui). U: La civilisation de Cucuteni en contexte européen. Iași',
    'Bailey, D. W. 2005. Prehistoric Figurines: Representation and Corporeality in the Neolithic. London–New York',
    'Monah, D. 1997. Plastica antropomorfă a culturii Cucuteni–Tripolie. Piatra Neamț'
  ]
},

{
  id: 'cuc-027',
  name: 'Vorniceni — Pod Ibăneasa',
  local: 'Vorniceni — Pod Ibăneasa',
  culture: 'cuc',
  phase: 'Cucuteni A-B1',
  from: -4100, to: -3800,
  country: 'Rumunija',
  region: 'Județ Botoșani, opština Vorniceni, sever rumunske Moldavije',
  lat: 47.9761, lon: 26.6731,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Paul Șadurschi i Maria Diaconescu sa saradnicima, početkom 2000-ih; objavljeni izveštaji za kampanje 2002–2004.',
  digsEn: 'Paul Șadurschi and Maria Diaconescu with colleagues, early 2000s; reports published for the 2002–2004 campaigns.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje faze Cucuteni A-B1 na severu rumunske Moldavije, kopano početkom 2000-ih godina. Antropomorfnu plastiku iz Vornicenija posebno je objavila Maria Diaconescu, koja je ranije obradila i cucutenijske figurine u muzejima županije Botoșani. Sa nalazišta potiču i novi radiokarbonski datumi za fazu A-B. Broj figurina nije naveden u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A Cucuteni A-B1 settlement in the north of Romanian Moldavia, excavated in the early 2000s. The anthropomorphic plastic art from Vorniceni was published separately by Maria Diaconescu, who had earlier treated the Cucuteni figurines in the museums of Botoșani County. The site has also provided new radiocarbon dates for the A-B phase. The number of figurines is not given in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Diaconescu, M. 2005. Elemente noi în plastica antropomorfă de la Vorniceni–Pod Ibăneasa, jud. Botoșani, str. 353–368 (naziv zbornika proveriti)',
    'Șadurschi, P., Diaconescu, M. i dr. 2004. Vorniceni, com. Vorniceni, jud. Botoșani, punct: Pod Ibăneasa. Cronica cercetărilor arheologice din România, campania 2003. București, 373',
    'Diaconescu, M. 2001. Plastica antropomorfă cucuteniană din colecțiile muzeelor din județul Botoșani'
  ]
},

{
  id: 'cuc-028',
  name: 'Păuleni-Ciuc — Dâmbul Cetății',
  local: 'Păuleni-Ciuc / Ciomortan — Dâmbul Cetății (Várdomb)',
  culture: 'cuc',
  phase: 'Cucuteni–Ariușd (Cucuteni A2)',
  from: -4500, to: -4000,
  country: 'Rumunija',
  region: 'Județ Harghita, selo Șoimeni, Čukska kotlina, istočni Erdelj',
  lat: 46.3944, lon: 25.8528,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Starija iskopavanja Zoltána Székelyja (sredina 20. veka, godine neproverene); novi sistematski radovi: Valerii Kavruk, Dan-Lucian Buzea i saradnici (preliminarni izveštaj za 2003–2005, kampanja i 2022).',
  digsEn: 'Older excavations by Zoltán Székely (mid-20th century, years unchecked); new systematic work by Valerii Kavruk, Dan-Lucian Buzea and colleagues (preliminary report for 2003–2005, a campaign also in 2022).',
  museum: ['Muzeul Național al Carpaților Răsăriteni, Sfântu Gheorghe'],
  nfig: 0,
  desc: 'Naselje na malom prirodnom rtu u sedlu Čukskih planina, oko osam kilometara severoistočno od Miercurea-Ciuca i kilometar od sela Șoimeni; u literaturi se javlja i pod imenima Ciomortan i Várdomb. Najstariji sloj pripada erdeljskoj varijanti Cucutenija, grupi Ariușd (v. cuc-010), a njen pozni horizont datovan je radiokarbonski u 4210–4050. p.n.e. Posebno su objavljeni glineni žrtvenici i minijaturni stočići, kao i velike antropomorfne statuete. Nalazište je ponovo naseljeno u ranom i srednjem bronzanom dobu. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A settlement on a small natural promontory in a saddle of the Ciuc Mountains, about eight kilometres north-east of Miercurea-Ciuc and one kilometre from the village of Șoimeni; in the literature it also appears as Ciomortan and Várdomb. The earliest layer belongs to the Transylvanian variant of Cucuteni, the Ariușd group (see cuc-010), whose late horizon is radiocarbon-dated to 4210–4050 BC. Clay altars and miniature tables have been published separately, as have large anthropomorphic statuettes. The site was reoccupied in the Early and Middle Bronze Age. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Whitlow, R., Kavruk, V., Buzea, D.-L. i Briewig, B. 2013. Radiocarbon data from the Cucuteni–Ariușd levels at Păuleni-Ciuc (Ciomortan) „Dâmbul Cetății", Harghita County. Acta Terrae Septemcastrensis 12',
    'Buzea, D. i Lazarovici, Gh. 2005. Descoperirile Cucuteni–Ariușd de la Păuleni Ciuc–Ciomortan „Dâmbul Cetății". Campaniile 2003–2005. Raport preliminar. Angustia 9',
    'Cronica cercetărilor arheologice din România — izveštaji Păuleni-Ciuc (Șoimeni), cIMeC'
  ]
},

{
  id: 'cuc-029',
  name: 'Cărbuna — ostava',
  local: 'Cărbuna (Карбуна)',
  culture: 'cuc',
  phase: 'Tripolje A / Precucuteni III',
  from: -4700, to: -4500,
  country: 'Moldavija',
  region: 'Rajon Ialoveni, južna Moldavija',
  lat: 46.7122, lon: 28.9517,
  conf: 'srednja',
  sitetype: 'ostava',
  digs: 'Nalaz iz 1961. na naselju Cărbuna I; objavio G. P. Sergejev 1963; reviziju ostave dao V. A. Dergačev 1998.',
  digsEn: 'Found in 1961 on the Cărbuna I settlement; published by G. P. Sergeev in 1963; revised by V. A. Dergachev in 1998.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Najveća ostava ranog Tripolja i jedan od ključnih nalaza za početke upotrebe bakra istočno od Karpata: 851 predmet, šesnaest tipova od šest različitih sirovina, nađen 1961. na naselju Cărbuna I. Najveći deo čine bakarni predmeti, pretežno nakit. Ostava je u katalogu zato što pokazuje isti obrazac kao Varna (v. kar-002) i Hotnica (v. kar-003): vredni predmeti izlaze iz kuće i sklanjaju se zajedno. Antropomorfni privesci iz ostave navode se u literaturi, ali ovde nisu provereni na izvoru. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'The largest hoard of Early Trypillia and one of the key finds for the beginnings of copper use east of the Carpathians: 851 objects, sixteen types in six different raw materials, found in 1961 on the Cărbuna I settlement. Most are copper objects, chiefly jewellery. The hoard is in the catalogue because it shows the same pattern as Varna (see kar-002) and Hotnitsa (see kar-003): valuables leave the house and are put away together. Anthropomorphic pendants from the hoard are mentioned in the literature but were not checked against the source here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Sergeev, G. P. 1963. Rannetripol\'skij klad u s. Karbuna. Sovetskaja arheologija 1963/1',
    'Dergačev, V. A. 1998. Kărbunskij klad. Kišinev',
    'New finds from the Precucuteni settlements Cărbuna I and Cărbuna XI (Ialoveni district, Republic of Moldova). Tyragetia, Muzeul Național de Istorie a Moldovei (CEEOL id 513110)'
  ],
  wiki: 'https://en.wikipedia.org/wiki/C%C4%83rbuna'
},

{
  id: 'cuc-030',
  name: 'Luka-Vrublivecka',
  local: 'Лука-Врублівецька',
  culture: 'cuc',
  phase: 'Tripolje A',
  from: -4800, to: -4500,
  country: 'Ukrajina',
  region: 'Hmeljnicka oblast, Kamjanec-Podiljski rajon, leva obala Dnjestra (potopljeno akumulacijom)',
  lat: 48.6136, lon: 26.7553,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Sergej Bibikov (uz Pavla Boriskovskog za paleolitski sloj), 1946–1950 (po drugom navodu 1945–1950).',
  digsEn: 'Sergei Bibikov (with Pavel Boriskovsky for the Palaeolithic layer), 1946–1950 (1945–1950 according to another reference).',
  museum: ['nije objavljeno'],
  nfig: 250,
  desc: 'Ranotripoljsko naselje na levoj obali Dnjestra, 22 kilometra jugoistočno od Kamjanec-Podiljskog, danas pod vodom akumulacije. Bibikov je otkopao sedam poluukopanih stambenih objekata, od kojih je najveći dug 45 metara i ima jedanaest ognjišta u nizu. Nađeno je oko 250 terakotnih figurina ljudi i životinja, jedna od najvećih zbirki plastike ranog Tripolja. Na građi iz Bibikovljeve monografije iz 1953. zasnovano je tumačenje figurina kao dela kulta plodnosti, koje je dugo vladalo sovjetskom literaturom. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'An Early Trypillia settlement on the left bank of the Dniester, 22 kilometres south-east of Kamianets-Podilskyi, today under the waters of the reservoir. Bibikov uncovered seven semi-subterranean dwellings, the largest of them 45 metres long with eleven hearths in a row. About 250 terracotta figurines of humans and animals were found, one of the largest collections of Early Trypillia plastic art. On the material of Bibikov’s 1953 monograph rests the reading of figurines as part of a fertility cult, long dominant in Soviet literature. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Bibikov, S. N. 1953. Rannetripol\'skoe poselenie Luka-Vrubleveckaja na Dnestre. Materialy i issledovanija po arheologii SSSR 38. Moskva–Leningrad',
    'Burdo, N. B. Luka-Vrublevec\'ka, Luka-Vrublivec\'ka. U: Encyklopedija istoriji Ukrajiny. Kyjiv',
    'Encyclopedia of Ukraine (ur. V. Kubijovyč i D. H. Struk), Toronto 1984–1993, odrednica o nalazištu'
  ],
  wiki: 'https://uk.wikipedia.org/wiki/%D0%9B%D1%83%D0%BA%D0%B0-%D0%92%D1%80%D1%83%D0%B1%D0%BB%D0%B5%D0%B2%D0%B5%D1%86%D1%8C%D0%BA%D0%B0'
},

{
  id: 'cuc-031',
  name: 'Bernašivka I',
  local: 'Бернашівка I',
  culture: 'cuc',
  phase: 'Tripolje A (rani horizont)',
  from: -4900, to: -4600,
  country: 'Ukrajina',
  region: 'Vinicka oblast, Mogiliv-Podiljski rajon, ušće Žvana u Dnjestar',
  lat: 48.5685, lon: 27.4712,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Vladimir Zbenovič 1972–1975 (po drugom navodu 1969–1975); Dmitro Čornovol 2009. i 2013–2015.',
  digsEn: 'Volodymyr Zbenovych 1972–1975 (1969–1975 according to another reference); Dmytro Chornovol 2009 and 2013–2015.',
  museum: ['Arheološki muzej Instituta arheologije NAN Ukrajine, Kijev'],
  nfig: 0,
  desc: 'Jedno od najstarijih tripoljskih naselja, na malom uzvišenju kod ušća Žvana u Dnjestar. Zbenovič je otkopao oko 1000 kvadratnih metara sa ostacima sedam kuća, a novija iskopavanja Čornovola dodala su još oko 2000 kvadratnih metara. Za katalog je važno kao početna tačka tripoljske plastike na Dnjestru, pre Luke-Vrublivecke. Broj figurina nije naveden u izvorima koji su ovde provereni.',
  descEn: 'One of the earliest Trypillia settlements, on a small rise at the mouth of the Zhvan on the Dniester. Zbenovych uncovered about 1000 square metres with the remains of seven houses, and Chornovol’s more recent excavations added a further 2000 square metres or so. For the catalogue it matters as the starting point of Trypillia plastic art on the Dniester, before Luka-Vrublivetska. The number of figurines is not given in the sources checked here.',
  src: [
    'Zbenovič, V. G. 1980. Poselenie Bernaševka na Dnestre (k proishoždeniju tripol\'skoj kul\'tury). Kiev',
    'Burdo, N. Interpretation of the cultural layer of the early Trypillian site of Bernashevka I (CEEOL id 590325)',
    'Čornovol, D. Poselenie tripol\'skoj kul\'tury Bernaševka I (CEEOL id 481225)'
  ]
},

{
  id: 'cuc-032',
  name: 'Sabatinivka II',
  local: 'Сабатинівка II',
  culture: 'cuc',
  phase: 'Tripolje A (Precucuteni III)',
  from: -4700, to: -4500,
  country: 'Ukrajina',
  region: 'Kirovogradska oblast, Golovanivski rajon, sliv Južnog Buga',
  lat: 48.1825, lon: 30.1806,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Mihajlo Makarevič i Valentin Danilenko, 1947–1949.',
  digsEn: 'Mykhailo Makarevych and Valentyn Danylenko, 1947–1949.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Ranotripoljsko naselje na trećoj terasi iznad Sinice, pritoke Južnog Buga, sa tri izgorele kuće i jednom jamom. Kuću 3 je Makarevič rekonstruisao kao svetilište sa peći, uzdignutim žrtvenikom i glinenim sedištem, i ta slika je decenijama prenošena iz knjige u knjigu bez provere. Natalija Burdo je 2018. pokazala da za peć, žrtvenik, sedište i „obred pečenja hleba" nema osnova u dokumentaciji: reč je o spratnoj kući, a brojne figurine pripadaju njenom gornjem spratu; ostaje trag obrednog spaljivanja građevine. Nalazište je zato u katalogu i kao zbirka figurina i kao upozorenje o tome kako nastaju „svetilišta".',
  descEn: 'An Early Trypillia settlement on the third terrace above the Synytsia, a tributary of the Southern Bug, with three burnt houses and one pit. House 3 was reconstructed by Makarevych as a sanctuary with an oven, a raised altar and a clay seat, and for decades that picture was passed from book to book unverified. In 2018 Nataliia Burdo showed that the oven, the altar, the seat and the “bread-baking ritual” have no basis in the documentation: this was a two-storey house, and the numerous figurines belong to its upper floor; what remains is the trace of a ritual burning of the building. The site is therefore in the catalogue both as a figurine assemblage and as a warning about how “sanctuaries” come into being.',
  src: [
    'Makarevič, M. L. 1954. Statuetki tripol\'skogo poselenija Sabatinovka II. Kratkie soobščenija Instituta arheologii AN USSR 3',
    'Danylenko, V. M. i Makarevyč, M. L. 1956. Doslidžennja na II Sabatynivs\'komu poselenni v 1949 r.',
    'Burdo, N. B. 2018. Rannetripol\'skoe svjatilišče v Sabatinovke II. Problema interpretacii stroitel\'nyh ostatkov tripol\'ja. Arheologija i davnja istorija Ukrajiny 3 (28)'
  ],
  wiki: 'https://uk.wikipedia.org/wiki/%D0%A1%D0%B0%D0%B1%D0%B0%D1%82%D0%B8%D0%BD%D1%96%D0%B2%D0%BA%D0%B0_II'
},

{
  id: 'cuc-033',
  name: 'Volodimirivka',
  local: 'Володимирівка',
  culture: 'cuc',
  phase: 'Tripolje B II (volodimirivska grupa)',
  from: -4100, to: -3900,
  country: 'Ukrajina',
  region: 'Kirovogradska oblast, nekadašnji Novoarhangelski rajon, desna obala Sinjuhe',
  lat: 48.5706, lon: 30.7481,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'M. K. Jakimovič (Umanjski muzej) 1927–1928; Silvestr Magura 1930-ih; Tatjana Passek 1940. i 1946–1947; zaštitna iskopavanja 1989–1990.',
  digsEn: 'M. K. Yakymovych (Uman Museum) 1927–1928; Sylvestr Magura in the 1930s; Tatiana Passek 1940 and 1946–1947; rescue excavations 1989–1990.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Veliko naselje srednjeg Tripolja na visokoj obali Sinjuhe, eponim volodimirivske grupe i jedno od prvih na kojima je uočen raspored kuća u koncentričnim krugovima. Passekova ekspedicija istražila je 22 građevine i zabeležila ostatke još oko 150; na toj slici je kasnije izgrađeno tumačenje tripoljskih „protogradova" (v. cuc-014, cuc-015). Među nalazima su glinene ženske figurine i modeli kuća, a iz kuće 3 potiču fragmenti glinenog modela građevine. Broj figurina nije naveden u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A large Middle Trypillia settlement on the high bank of the Syniukha, eponym of the Volodymyrivka group and one of the first where houses were seen to be arranged in concentric circles. Passek’s expedition investigated 22 structures and recorded the remains of about 150 more; on that picture the later reading of Trypillia “proto-cities” was built (see cuc-014, cuc-015). The finds include clay female figurines and house models, and fragments of a clay building model come from House 3. The number of figurines is not given in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Passek, T. S. 1949. Periodizacija tripol\'skih poselenij (III–II tysjačeletie do n. e.). Materialy i issledovanija po arheologii SSSR 10. Moskva–Leningrad',
    'Encyclopedia of Ukraine (ur. V. Kubijovyč i D. H. Struk), Toronto 1984–1993, odrednica o nalazištu',
    'Müller, J., Rassmann, K. i Videiko, M. (ur.) 2016. Trypillia Mega-Sites and European Prehistory 4100–3400 BCE. London–New York'
  ],
  wiki: 'https://uk.wikipedia.org/wiki/%D0%92%D0%BE%D0%BB%D0%BE%D0%B4%D0%B8%D0%BC%D0%B8%D1%80%D1%96%D0%B2%D0%BA%D0%B0_(%D0%BF%D1%80%D0%BE%D1%82%D0%BE%D0%BC%D1%96%D1%81%D1%82%D0%BE)'
},

{
  id: 'cuc-034',
  name: 'Kolomijščina I',
  local: 'Коломийщина I',
  culture: 'cuc',
  phase: 'pozno Tripolje (C I); susedna Kolomijščina II — srednje Tripolje',
  from: -4000, to: -3500,
  country: 'Ukrajina',
  region: 'Kijevska oblast, Obuhivski rajon, kod sela Halepja, desna obala Dnjepra',
  lat: 50.1162, lon: 30.8177,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Tatjana Passek, Silvestr Magura i saradnici (Tripoljska ekspedicija), 1934–1939.',
  digsEn: 'Tatiana Passek, Sylvestr Magura and colleagues (Trypillia Expedition), 1934–1939.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Tripoljsko naselje otkopano u celini i zato decenijama udžbenički primer tripoljskog sela: 39 nadzemnih građevina poređanih u dva koncentrična kruga oko središta sa zajedničkim zgradama. Kuće su imale više prostorija i peći, a Passek i Kričevski su 1946. objavili rekonstrukciju celog naselja. Susedna Kolomijščina II, iz srednjeg Tripolja, ima sličan raspored u jednom krugu. Nalazište je u katalogu kao kontekst za plastiku srednjeg Podnjeprovlja (v. cuc-013); figurine sa same Kolomijščine nisu potvrđene u izvorima koji su ovde provereni. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A Trypillia settlement excavated in its entirety and therefore for decades the textbook example of a Trypillia village: 39 above-ground buildings set in two concentric circles around a centre with communal buildings. The houses had several rooms and ovens, and in 1946 Passek and Krichevsky published a reconstruction of the whole settlement. The neighbouring Kolomyishchyna II, of Middle Trypillia date, has a similar layout in a single circle. The site is in the catalogue as context for the plastic art of the Middle Dnieper region (see cuc-013); figurines from Kolomyishchyna itself are not confirmed in the sources checked here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Passek, T. S. i Kričevskij, E. Ju. 1946. Tripol\'skoe poselenie Kolomijščina (opyt rekonstrukcii). Kratkie soobščenija IIMK 12',
    'Passek, T. S. 1949. Periodizacija tripol\'skih poselenij (III–II tysjačeletie do n. e.). Materialy i issledovanija po arheologii SSSR 10. Moskva–Leningrad',
    'Encyclopedia of Ukraine (ur. V. Kubijovyč i D. H. Struk), Toronto 1984–1993, odrednica o nalazištu'
  ]
}
);
