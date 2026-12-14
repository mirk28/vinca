/* VIN · Vinčanska kultura — južni i zapadni domet
 * Kosovo, Severna Makedonija i istočna Bosna. Kosovska nalazišta čine
 * kosovsku varijantu vinčanske kulture, sa najkrupnijom plastikom celog
 * kruga; u Makedoniji kultura stiže do Skopske kotline, u Bosni do Spreče.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-201',
  name: 'Predionica',
  local: 'Predionica / Tjerrtorja, Приштина',
  culture: 'vin',
  phase: 'Vinča B–C (kosovska varijanta)',
  from: -5200, to: -4600,
  country: 'Kosovo',
  region: 'Priština, Kosovo polje',
  lat: 42.6650, lon: 21.1550,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Radoslav Galović 1955–1957; zaštitna istraživanja u gradskom tkivu kasnije',
  museum: ['Muzej Kosova, Priština'],
  nfig: 150,
  desc: 'Nalazište sa najkrupnijom antropomorfnom plastikom celog vinčanskog kruga: monumentalne glave visoke do trideset centimetara, sa naglašenom maskom i urezanim ornamentom, i sedeća figura poznata kao „Boginja na tronu", koja je danas simbol grada Prištine. Kosovska varijanta se od podunavske razlikuje upravo veličinom i time što figurine češće imaju izrađen tron ili postolje. Nalazište je danas pod gradskom izgradnjom.',
  descEn: 'The site with the largest anthropomorphic plastic art of the entire Vinča circle: monumental heads up to thirty centimetres high, with a pronounced mask and incised ornament, and a seated figure known as the “Goddess on the Throne”, today a symbol of the city of Priština. The Kosovo variant differs from the Danubian precisely in size and in that figurines more often have a modelled throne or base. The site is today under urban construction.',
  finds: [
    {
      fid: 'vin-201-a', title: '„Boginja na tronu" — sedeća antropomorfna figurina', type: 'antropomorfna',
      material: 'pečena zemlja', h: 18.5, dating: 'vinčanska kultura, oko 4600–4500. p.n.e.',
      museum: 'Muzej Kosova, Priština',
      img: 'img/vin-201/vin-201-boginja-na-tronu-sedeca-antropomorfna-figu.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Hyjnesha_n%C3%AB_Fron1.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-201-b', title: 'Monumentalna glava figurine sa Predionice', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Muzej Kosova, Priština',
      img: 'img/vin-201/vin-201-monumentalna-glava-figurine-sa-predionice.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Goddess%27_head.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-201-c', title: 'Antropomorfne figurine iz zbirke Muzeja Kosova', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Muzej Kosova, Priština',
      img: 'img/vin-201/vin-201-antropomorfne-figurine-iz-zbirke-muzeja-ko.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Figure_antropomorfe.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-201-d', title: 'Glave antropomorfnih figurina', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Muzej Kosova, Priština',
      img: 'img/vin-201/vin-201-glave-antropomorfnih-figurina.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Figure_antropomorfe-koke_e_hyjneshes.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-201-e', title: 'Prozopomorfni poklopac', type: 'prosopomorfna',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Muzej Kosova, Priština',
      img: 'img/vin-201/vin-201-prozopomorfni-poklopac.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Kapak_prozopomorf.JPG',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-201-f', title: 'Keramička figurina, zbirka BA 2', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'vinčanska kultura',
      museum: 'Muzej Kosova, Priština', inv: 'BA 2',
      img: 'img/vin-201/vin-201-keramicka-figurina-zbirka-ba-2.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_figurine_-_National_Museum_of_Kosovo_BA_2_02.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-201-g', title: 'Keramička figurina, zbirka BA 6', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'vinčanska kultura',
      museum: 'Muzej Kosova, Priština', inv: 'BA 6',
      img: 'img/vin-201/vin-201-keramicka-figurina-zbirka-ba-6.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Ceramic_figurine_-_National_Museum_of_Kosovo_BA_6_02.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Galović, R. 1959. Predionica — neolitsko naselje kod Prištine. Priština: Muzej Kosova i Metohije',
    'Tasić, N. 1957. Praistorijska nalazišta na Kosovu. Glasnik Muzeja Kosova i Metohije 2',
    'Gimbutas, M. 1974. The Goddesses and Gods of Old Europe. London (za tumačenje, ne za građu)'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Goddess_on_the_Throne'
},

{
  id: 'vin-202',
  name: 'Valač',
  local: 'Valač / Vallaç',
  culture: 'vin',
  phase: 'Vinča B–C (kosovska varijanta)',
  from: -5200, to: -4650,
  country: 'Kosovo',
  region: 'Zvečan, severno Kosovo, dolina Ibra',
  lat: 42.9167, lon: 20.8167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nikola Tasić 1955–1958',
  museum: ['Muzej Kosova, Priština', 'Narodni muzej u Beogradu'],
  nfig: 70,
  desc: 'Naselje u dolini Ibra, sa plastikom istog kosovskog tipa kao Predionica: krupne glave sa maskom i figurine sa izrađenim postoljem. Objavljeno je u okviru istraživanja kosovskih nalazišta pedesetih godina, kada je i definisana kosovska varijanta vinčanske kulture kao posebna celina.',
  descEn: 'A settlement in the Ibar valley, with plastic art of the same Kosovo type as Predionica: large masked heads and figurines with a modelled base. It was published within research on Kosovo sites in the 1950s, when the Kosovo variant of the Vinča culture was also defined as a distinct unit.',
  src: [
    'Tasić, N. 1957. Praistorijska nalazišta na Kosovu. Glasnik Muzeja Kosova i Metohije 2',
    'Tasić, N. 1959. Valač — neolitsko naselje. Glasnik Muzeja Kosova i Metohije 4'
  ]
},

{
  id: 'vin-203',
  name: 'Fafos I i II',
  local: 'Fafos, Косовска Митровица',
  culture: 'vin',
  phase: 'Vinča B–C (kosovska varijanta)',
  from: -5200, to: -4650,
  country: 'Kosovo',
  region: 'Kosovska Mitrovica, dolina Ibra',
  lat: 42.8833, lon: 20.8667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nikola Tasić i saradnici 1959–1963, zaštitna iskopavanja pred izgradnju fabrike',
  museum: ['Muzej Kosova, Priština'],
  nfig: 90,
  desc: 'Dva naselja na istom potesu, iskopana kao zaštitna istraživanja pred izgradnju industrijskog kompleksa, po kome je nalazište i dobilo ime. Zbirka je jedna od većih na Kosovu i sadrži brojne figurine i prozopomorfne poklopce. Nalazište je posle iskopavanja uništeno gradnjom, pa je objavljena građa jedini preostali izvor.',
  descEn: 'Two settlements on the same toponym, excavated as rescue investigations before construction of the industrial complex after which the site is named. The collection is one of the larger ones in Kosovo and includes numerous figurines and prosopomorphic lids. After excavation the site was destroyed by building, so the published material is the only remaining source.',
  src: [
    'Tasić, N. 1962. Fafos — naselje vinčanske grupe. Glasnik Muzeja Kosova i Metohije 6–7',
    'Garašanin, M. 1979. Centralnobalkanska zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo'
  ]
},

{
  id: 'vin-204',
  name: 'Rudnik Kosovski',
  local: 'Rudnik / Runik',
  culture: 'vin',
  phase: 'Starčevo, pa Vinča A–B',
  from: -5400, to: -4800,
  country: 'Kosovo',
  region: 'Srbica (Skenderaj), Drenica',
  lat: 42.7333, lon: 20.7500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Jovan Glišić 1966–1968; kosovsko-albanski i međunarodni projekti od 2010-ih',
  museum: ['Muzej Kosova, Priština'],
  nfig: 40,
  desc: 'Jedno od najstarijih neolitskih nalazišta na Kosovu, sa starčevačkim slojem u podini i ranovinčanskim iznad njega. Poznato je i po nalazu koštane okarine, jednog od najstarijih muzičkih instrumenata u regionu. Plastika je zastupljena u oba horizonta, pa nalazište služi kao uporedni presek između starijeg i mlađeg neolita na jugu.',
  descEn: 'One of the earliest Neolithic sites in Kosovo, with a Starčevo layer at the base and Early Vinča above it. It is also known for the find of a bone ocarina, one of the oldest musical instruments in the region. Plastic art is present in both horizons, so the site serves as a comparative section between the Early and Late Neolithic in the south.',
  src: [
    'Glišić, J. 1968. Rudnik kod Srbice — neolitsko naselje. Glasnik Muzeja Kosova 10',
    'Fidanoski, Lj. i dr. 2019. New research at Runik. Praehistorische Zeitschrift'
  ]
},

{
  id: 'vin-205',
  name: 'Hisar',
  local: 'Hisar, Сува Река / Suharekë',
  culture: 'vin',
  phase: 'Vinča C–D, pa eneolitski slojevi',
  from: -4900, to: -4500,
  country: 'Kosovo',
  region: 'Suva Reka, Metohija',
  lat: 42.3611, lon: 20.8250,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zaštitna i sistematska istraživanja od 1980-ih, sa prekidima',
  museum: ['Muzej Kosova, Priština'],
  nfig: 25,
  desc: 'Višeslojno nalazište u Metohiji sa poznovinčanskim horizontom i eneolitskim slojevima nad njim. Za katalog je važno kao južna granica: ovde vinčanski tip plastike prelazi u oblike bliže egejskom i makedonskom krugu, pa se granica kulture ne vidi kao linija nego kao pojas mešanja.',
  descEn: 'A multi-layered site in Metohija with a Late Vinča horizon and Eneolithic layers above it. For the catalogue it matters as a southern boundary: here the Vinča type of plastic art passes into forms closer to the Aegean and Macedonian circles, so the culture\'s boundary appears not as a line but as a zone of mixing.',
  src: [
    'Bulatović, A. 2007. Vranje — kulturna stratigrafija praistorijskih lokaliteta. Beograd',
    'Berisha, M. 2012. Arkeologjia e Kosovës. Prishtinë'
  ]
},

{
  id: 'vin-206',
  name: 'Zelenikovo',
  local: 'Зелениково',
  culture: 'vin',
  phase: 'Vinča B–C (skopska varijanta)',
  from: -5200, to: -4600,
  country: 'Severna Makedonija',
  region: 'Skopska kotlina, dolina Vardara',
  lat: 41.8833, lon: 21.5667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Milutin Garašanin i Dragoslav Srejović 1960-ih; Makedonski arheološki muzej kasnije',
  museum: ['Arheološki muzej na Makedonija, Skopje'],
  nfig: 45,
  desc: 'Najjužnije dobro istraženo naselje vinčanske kulture, u Skopskoj kotlini, sa slojem koji leži nad ranoneolitskim horizontom Anzabegovo–Vršnik grupe. Zbirka plastike pokazuje mešanje vinčanskih i egejskih odlika, pa se u literaturi navodi kao dokaz da je vinčanski uticaj do Vardara stigao kao pojas, a ne kao naseljavanje.',
  descEn: 'The southernmost well-investigated settlement of the Vinča culture, in the Skopje basin, with a layer lying above the Early Neolithic Anzabegovo–Vršnik horizon. The plastic-art collection shows a mixing of Vinča and Aegean traits, and is cited in the literature as evidence that Vinča influence reached the Vardar as a zone, not as colonisation.',
  src: [
    'Garašanin, M. i Bilbija, N. 1988. Zelenikovo — neolitsko naselje. Macedoniae Acta Archaeologica 9',
    'Sanev, V. 1988. Neolitot vo Makedonija. Skopje'
  ]
},

{
  id: 'vin-207',
  name: 'Gornja Tuzla',
  local: 'Горња Тузла',
  culture: 'vin',
  phase: 'Vinča B–C (sloj IV–III)',
  from: -5200, to: -4600,
  country: 'Bosna i Hercegovina',
  region: 'Tuzlanski kanton, dolina Spreče',
  lat: 44.5333, lon: 18.7500,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Borivoj Čović 1955–1958',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo', 'Muzej istočne Bosne, Tuzla'],
  nfig: 35,
  desc: 'Višeslojno naselje sa neprekinutim nizom od ranog neolita do bronzanog doba, i najzapadnije nalazište sa nesumnjivim vinčanskim horizontom. Značaj je u tome što pokazuje granicu prema butmirskoj kulturi u centralnoj Bosni: dve savremene kulture sa jasno različitom plastikom, na sto pedeset kilometara razdaljine. Naselje je bilo vezano za izvore soli u Spreči, što je verovatno i razlog njegove dugovečnosti.',
  descEn: 'A multi-layered settlement with an unbroken sequence from the Early Neolithic to the Bronze Age, and the westernmost site with an unambiguous Vinča horizon. Its importance is that it shows the boundary toward the Butmir culture in central Bosnia: two contemporary cultures with clearly different plastic art, a hundred and fifty kilometres apart. The settlement was tied to salt sources in the Spreča, which is probably also the reason for its longevity.',
  src: [
    'Čović, B. 1961. Rezultati sondiranja na praistorijskom naselju u Gornjoj Tuzli. Glasnik Zemaljskog muzeja 15–16',
    'Benac, A. 1979. Prelazna zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo'
  ]
},

{
  id: 'vin-208',
  name: 'Varoš — Koraj',
  local: 'Варош — Корај',
  culture: 'vin',
  phase: 'Vinča C',
  from: -5000, to: -4650,
  country: 'Bosna i Hercegovina',
  region: 'Lopare, severoistočna Bosna, Semberija',
  lat: 44.6167, lon: 18.9333,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranja i manja sondiranja, Zemaljski muzej i Muzej istočne Bosne',
  museum: ['Muzej istočne Bosne, Tuzla'],
  nfig: 10,
  desc: 'Naselje u severoistočnoj Bosni sa vinčanskom keramikom i malobrojnom plastikom, poznato pretežno iz rekognosciranja. U bazi je sa izričitom napomenom o slabijoj dokumentaciji: pripadnost vinčanskoj kulturi je verovatna po keramici, ali stratigrafija nije objavljena, a položaj se navodi opisno pa je koordinata približna.',
  descEn: 'A settlement in north-eastern Bosnia with Vinča pottery and sparse plastic art, known mainly from survey. It is in the database with an explicit note of weaker documentation: attribution to the Vinča culture is probable on ceramic grounds, but the stratigraphy is unpublished, and the position is given descriptively so the coordinate is approximate.',
  src: [
    'Benac, A. 1979. Prelazna zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo',
    'Čović, B. (ur.) 1988. Arheološki leksikon Bosne i Hercegovine. Sarajevo: Zemaljski muzej'
  ]
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */

{
  id: 'vin-209',
  name: 'Szederkény — Kukorica-dűlő',
  local: 'Szederkény-Kukorica-dűlő',
  culture: 'vin',
  phase: 'Vinča A, uz Ražište i ranu linearnotrakastu keramiku',
  from: -5350, to: -5200,
  country: 'Mađarska',
  region: 'Županija Baranya, pobrđe južne Baranje',
  lat: 45.9995, lon: 18.4536,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja na trasi puta, približno 2005–2008; obrada: János Jakucs i Vanda Voicsek.',
  digsEn: 'Rescue excavations along a road route, roughly 2005–2008; analysis: János Jakucs and Vanda Voicsek.',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Najsevernija tačka rane vinčanske kulture u dolini Dunava: veliko naselje sa keramikom Vinče A na tlu Mađarske. Ranovinčanska keramika grupiše se u istočnom i središnjem delu naselja, keramika tipa Ražište u zapadnom, a kuće su dugačke, kakve inače gradi linearnotrakasta kultura. Zato istraživači ne govore o „hibridu", nego o spajanju dve tradicije u jednoj zajednici; naselje je datovano u 54–53. vek p.n.e. Koordinata je središte naselja, ne tačka samog nalazišta.',
  descEn: 'The northernmost point of the early Vinča culture in the Danube valley: a large settlement with Vinča A pottery on Hungarian soil. The early Vinča pottery clusters in the eastern and central parts of the settlement, Ražište-type pottery in the western part, and the houses are longhouses of the kind otherwise built by the Linear Pottery culture. The researchers therefore speak not of a “hybrid” but of two traditions combined in one community; the settlement is dated to the 54th–53rd centuries BC. The coordinate is the centre of the settlement, not the point of the site itself.',
  src: [
    'Jakucs, J. i Voicsek, V. 2015. The northernmost distribution of the early Vinča culture in the Danube valley: a preliminary study from Szederkény-Kukorica-dűlő (Baranya County, southern Hungary). Antaeus 33',
    'Jakucs, J. et al. 2016. Between the Vinča and Linearbandkeramik worlds: the diversity of practices and identities in the 54th–53rd centuries cal BC in southwest Hungary and beyond. Journal of World Prehistory 29'
  ]
},

{
  id: 'vin-210',
  name: 'Versend — Gilencsa',
  local: 'Versend-Gilencsa',
  culture: 'vin',
  phase: 'Vinča A / Ražište, uz ranu linearnotrakastu i starčevačku keramiku',
  from: -5250, to: -5100,
  country: 'Mađarska',
  region: 'Županija Baranya, pobrđe južne Baranje',
  lat: 45.9945, lon: 18.5136,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Janus Pannonius Múzeum (Pečuj), zaštitna iskopavanja na trasi autoputa M6 2006–2007; traka duga 1,2 km, preko 6,5 ha.',
  digsEn: 'Janus Pannonius Múzeum (Pécs), rescue excavations along the M6 motorway route 2006–2007; a strip 1.2 km long, over 6.5 ha.',
  museum: ['Janus Pannonius Múzeum, Pécs'],
  nfig: 0,
  desc: 'Naselje manje od 3 km istočno od Szederkénya, sa jasnim redovima dugih kuća i keramikom četiri stila: vinčanskog, ražištanskog, rano linearnotrakastog i starčevačkog. Radiokarbonsko modelovanje pokazuje da je počelo kasnije od Szederkénya, tek u poslednjoj trećini 53. veka p.n.e., i da su kuće kratko trajale. Sa Szederkényem pokazuje da granica vinčanskog i linearnotrakastog sveta u južnoj Transdanubiji nije bila oštra. Koordinata je središte naselja, ne tačka samog nalazišta.',
  descEn: 'A settlement less than 3 km east of Szederkény, with clear rows of longhouses and pottery of four styles: Vinča, Ražište, early Linear Pottery and Starčevo. Radiocarbon modelling shows it began later than Szederkény, only in the last third of the 53rd century BC, and that the houses were short-lived. With Szederkény it shows that the boundary between the Vinča and Linear Pottery worlds in southern Transdanubia was not a sharp one. The coordinate is the centre of the settlement, not the point of the site itself.',
  src: [
    'Jakucs, J. et al. 2016. Between the Vinča and Linearbandkeramik worlds: the diversity of practices and identities in the 54th–53rd centuries cal BC in southwest Hungary and beyond. Journal of World Prehistory 29',
    'Jakucs, J. et al. 2018. Rows with the neighbours: the short lives of longhouses at the Neolithic site of Versend-Gilencsa. Antiquity 92'
  ]
},

{
  id: 'vin-211',
  name: 'Beran Krš',
  local: 'Беран крш',
  culture: 'vin',
  phase: 'Vinča-Tordoš I–II (horizonti Ia–Id), Vinča-Pločnik I–II (IIa–IIc)',
  from: -5300, to: -4500,
  country: 'Crna Gora',
  region: 'Opština Berane, severoistočni obod Beranske kotline, gornje Polimlje',
  lat: 42.8571, lon: 19.8628,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Prve sondaže 1966. vodili Lj. Dašić i J. Glišić; iskopavanja u više kampanja do 1976; građu objavio Čedomir Marković.',
  digsEn: 'First soundings in 1966 directed by Lj. Dašić and J. Glišić; excavations in several campaigns until 1976; material published by Čedomir Marković.',
  museum: ['Polimski muzej, Berane'],
  nfig: 0,
  desc: 'Glavno vinčansko naselje u Crnoj Gori, na jugozapadnom obodu vinčanskog kruga: potkovičast plato od 300–350 m², zaštićen stenama, oko 3 km od Berana, sa kulturnim slojem debelim 4,20 m. Stariji stratum (horizonti Ia–Id) odgovara fazama Vinča-Tordoš I i II, sa vezama ka kosovskoj varijanti i danilskoj kulturi; mlađi (IIa–IIc) fazama Vinča-Pločnik, uz jak uticaj jadranske kulture Hvar-Lisičići. Plastika je malobrojna: ulomak prosopomorfnog poklopca i noge stojećih figura (Ib), torzo i noga (Ic), glava figurine (IIa) i žrtvenik (IIc), sa shematskim, ptičjim licem. Koordinata je središte naselja, ne tačka samog nalazišta.',
  descEn: 'The main Vinča settlement in Montenegro, on the south-western rim of the Vinča circle: a horseshoe-shaped plateau of 300–350 m², protected by rocks, about 3 km from Berane, with a cultural layer 4.20 m thick. The older stratum (horizons Ia–Id) corresponds to phases Vinča-Tordoš I and II, with links to the Kosovo variant and the Danilo culture; the younger (IIa–IIc) to the Vinča-Pločnik phases, with strong influence from the Adriatic Hvar-Lisičići culture. Plastic art is scarce: a fragment of a prosopomorphic lid and legs of standing figures (Ib), a torso and leg (Ic), a figurine head (IIa) and an altar (IIc), with a schematic, bird-like face. The coordinate is the centre of the settlement, not the point of the site itself.',
  src: [
    'Marković, Č. 1985. Neolit Crne Gore. Beograd',
    'Marković, Č. 2006. Arheologija Crne Gore. Podgorica'
  ]
},

{
  id: 'vin-212',
  name: 'Bapska — Gradac',
  local: 'Bapska — Gradac',
  culture: 'vin',
  phase: 'sopotska kultura sa vinčanskim slojem i uvozom (pozna Vinča)',
  from: -5000, to: -4300,
  country: 'Hrvatska',
  region: 'Vukovarsko-srijemska županija, grad Ilok, zapadni Srem',
  lat: 45.197, lon: 19.262,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Robert Rudolf Schmidt 1938–1939; Filozofski fakultet u Zagrebu (Marcel Burić) od 2006.',
  digsEn: 'Robert Rudolf Schmidt 1938–1939; Faculty of Humanities and Social Sciences, Zagreb (Marcel Burić) from 2006.',
  museum: ['Arheološki muzej u Zagrebu'],
  nfig: 0,
  desc: 'Tel u zapadnom Sremu na kome se neposredno dodiruju sopotska i vinčanska kultura. Sloj je podeljen u dva glavna horizonta — stariji, sa sopotskom građom i vinčanskim uvozom, i mlađi, kasnosopotski. Nova iskopavanja od 2006, pokrenuta zbog ugroženosti slojeva, govore o dve kulture na Gracu, sopotskoj i vinčanskoj, uz moguće starčevačko prisustvo. Zapis stoji pod vinčanskom kulturom jer katalog nema sopotsku. Koordinata je središte naselja, ne tačka samog nalazišta.',
  descEn: 'A tell in western Syrmia where the Sopot and Vinča cultures meet directly. The deposit was divided into two main horizons — an older one with Sopot material and Vinča imports, and a younger, late Sopot one. New excavations since 2006, prompted by the threat to the layers, speak of two cultures at Gradac, Sopot and Vinča, with a possible Starčevo presence. The record stands under the Vinča culture because the catalogue has no Sopot culture. The coordinate is the centre of the settlement, not the point of the site itself.',
  src: [
    'Dimitrijević, S. 1968. Sopotsko-lenđelska kultura. Monographiae Archaeologicae 1. Zagreb',
    'Burić, M. 2009. Crtice o povijesti arheološkog istraživanja Gradca u Bapskoj i njegovih istraživača. Vjesnik Arheološkog muzeja u Zagrebu 42',
    'Burić, M. i Težak-Gregl, T. 2009. Bapska, a Late Neolithic settlement in eastern Croatia – a new project. U: Drașovean, F., Ciobotaru, D. L. i Maddison, M. (ur.), Ten Years After: The Neolithic of the Balkans, as Uncovered by the Last Decade of Research. Timișoara'
  ]
}
);
