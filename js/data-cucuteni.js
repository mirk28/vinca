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
}

);
