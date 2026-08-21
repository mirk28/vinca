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
}

);
