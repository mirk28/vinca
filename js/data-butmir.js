/* BUT · Butmirska kultura
 * Zapadni ogranak balkanskog neolita, u centralnoj Bosni, savremen razvijenoj
 * vinčanskoj. Plastika ima sopstveni tip: glava sa naglašenim nosom i bez usta,
 * telo bez urezanog ornamenta, površina glačana do sjaja.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'but-001',
  name: 'Butmir',
  local: 'Бутмир, Илиџа',
  culture: 'but',
  phase: 'Butmir I–III (tipsko nalazište)',
  from: -5100, to: -4500,
  country: 'Bosna i Hercegovina',
  region: 'Kanton Sarajevo, Ilidža, Sarajevsko polje',
  lat: 43.8244, lon: 18.3286,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Vaclav Radimský i Franjo Fiala 1893–1896; Alojz Benac revizije posle 1945.',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo', 'Naturhistorisches Museum, Wien'],
  nfig: 80,
  desc: 'Tipsko nalazište butmirske kulture i jedno od prvih neolitskih nalazišta Balkana koje je postalo poznato u evropskoj nauci: otkriveno je slučajno 1893. pri kopanju temelja, a već u avgustu 1894. su ga učesnici međunarodnog kongresa arheologa i antropologa u Sarajevu obišli na terenu. Objava Fiale i Hörnesa u dva toma dala je butmirskoj plastici mesto u svakom pregledu evropskog neolita. Figurine su realistične u licu — naglašen nos, udubljenja za oči, usta često nema — a telo je glatko i bez ornamenta, što je jasna razlika prema vinčanskim primercima istog vremena. Nalazište je danas pod naseljem i aerodromskim kompleksom.',
  descEn: 'Type site of the Butmir culture and one of the first Neolithic sites of the Balkans to become known in European scholarship: discovered by chance in 1893 during foundation digging, and already in August 1894 visited in the field by participants of the international congress of archaeologists and anthropologists in Sarajevo. The publication by Fiala and Hörnes in two volumes gave Butmir plastic art a place in every survey of the European Neolithic. The figurines are realistic in the face — an emphasised nose, hollows for the eyes, often without a mouth — while the body is smooth and without ornament, a clear difference from Vinča examples of the same period. The site today lies beneath the settlement and the airport complex.',
  finds: [
    {
      fid: 'but-001-a', title: 'Idoli iz Butmira, tabla iz Munroa 1912', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Butmir II–III',
      museum: 'Zemaljski muzej Bosne i Hercegovine, Sarajevo',
      img: 'img/but-001/but-001-idoli-iz-butmira-tabla-iz-munroa-1912.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Plate_LXVII.jpg',
      credit: 'Robert Munro, Palæolithic Man and Terramara Settlements in Europe (1912)',
      license: 'javno dobro'
    },
    {
      fid: 'but-001-b', title: 'Butmirski predmeti, tabla 170 iz Munroa 1912', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Butmir II–III',
      museum: 'Zemaljski muzej Bosne i Hercegovine, Sarajevo',
      img: 'img/but-001/but-001-butmirski-predmeti-tabla-170-iz-munroa-191.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:P.461-fig.170-Pal%C3%A6olithic_Man_and_Terramara_Settlements_in_Europe.jpg',
      credit: 'Robert Munro, Palæolithic Man and Terramara Settlements in Europe (1912)',
      license: 'javno dobro'
    },
    {
      fid: 'but-001-c', title: 'Iskopavanja u Butmiru 1894. i nalazi od kamena', type: 'antropomorfna',
      material: 'kamen i pečena zemlja', dating: 'Butmir I–III',
      museum: 'Zemaljski muzej Bosne i Hercegovine, Sarajevo',
      img: 'img/but-001/but-001-iskopavanja-u-butmiru-1894-i-nalazi-od-kam.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Plate_LXV.jpg',
      credit: 'Robert Munro, Palæolithic Man and Terramara Settlements in Europe (1912)',
      license: 'javno dobro'
    },
    {
      fid: 'but-001-d', title: 'Iskopavanja u Butmiru, glineni ukopi', type: 'antropomorfna',
      material: 'nalazište', dating: 'Butmir I–III',
      museum: 'Zemaljski muzej Bosne i Hercegovine, Sarajevo',
      img: 'img/but-001/but-001-iskopavanja-u-butmiru-glineni-ukopi.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Plate_LXVI.jpg',
      credit: 'Robert Munro, Palæolithic Man and Terramara Settlements in Europe (1912)',
      license: 'javno dobro'
    }
  ],
  src: [
    'Radimský, V. i Hoernes, M. 1895. Die neolithische Station von Butmir bei Sarajevo I. Wien',
    'Fiala, F. i Hoernes, M. 1898. Die neolithische Station von Butmir bei Sarajevo II. Wien',
    'Benac, A. 1961. Studien zur Stein- und Kupferzeit im nordwestlichen Balkan. Bericht der RGK 42',
    'Munro, R. 1895. Rambles and Studies in Bosnia-Herzegovina and Dalmatia. Edinburgh'
  ],
  wiki: 'https://sr.wikipedia.org/wiki/Бутмирска_култура'
},

{
  id: 'but-002',
  name: 'Obre II — Gornje Polje',
  local: 'Обре II — Горње Поље',
  culture: 'but',
  phase: 'Butmir I–III',
  from: -5100, to: -4500,
  country: 'Bosna i Hercegovina',
  region: 'Kakanj, dolina Bosne, centralna Bosna',
  lat: 43.9489, lon: 18.0356,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Alojz Benac i Marija Gimbutas 1963–1968 (jugoslovensko-američki projekat)',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 120,
  desc: 'Najbolje stratifikovano butmirsko naselje i mesto na kome je dobijena prva pouzdana periodizacija kulture na tri faze. Zbirka plastike je najveća u butmirskom krugu i objavljena je u kontekstu, po slojevima, što je za tumačenje razvoja tipa važnije od pojedinačnih lepih primeraka. U istom mikroregionu je i rano-neolitsko Obre I (v. sta-014), pa se na jednom mestu vidi ceo neolitski niz centralne Bosne.',
  descEn: 'The best-stratified Butmir settlement and the place where the first reliable periodisation of the culture into three phases was obtained. The assemblage of plastic art is the largest in the Butmir circle and was published in context, by layers, which for interpreting the development of the type is more important than individual fine specimens. In the same microregion there is also Early Neolithic Obre I (see sta-014), so that the entire Neolithic sequence of central Bosnia can be seen in one place.',
  src: [
    'Benac, A. 1973. Obre I i Obre II. Glasnik Zemaljskog muzeja 26–27',
    'Gimbutas, M. 1974. Obre, Yugoslavia: two Neolithic sites. Archaeology 27',
    'Sterud, E. i Sterud, A. 1974. A quantitative analysis of the material culture of Obre. Wissenschaftliche Mitteilungen des Bosnisch-Herzegowinischen Landesmuseums 4'
  ]
},

{
  id: 'but-003',
  name: 'Okolište',
  local: 'Околиште',
  culture: 'but',
  phase: 'Butmir I–II',
  from: -5200, to: -4700,
  country: 'Bosna i Hercegovina',
  region: 'Visoko, dolina Bosne, centralna Bosna',
  lat: 43.9930, lon: 18.1450,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Johannes Müller (Univerzitet u Kilu) i Zilka Kujundžić-Vejzagić (Zemaljski muzej) 2002–2008',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo', 'Univerzitet u Kilu, studijska zbirka'],
  nfig: 70,
  desc: 'Najbolje istraženo butmirsko naselje po savremenoj metodologiji: geomagnetna prospekcija je dala plan celog naselja sa oko sto pedeset kuća i sa odbrambenim jarcima, a iskopavanja seriju radiokarbonskih datuma. Zbog toga je Okolište danas hronološki repar butmirske kulture, a Butmir i Obre se datuju u odnosu na njega. Objavljena je i plastika, sa kontekstom nalaza po kućama.',
  descEn: 'The best-investigated Butmir settlement by modern methodology: geomagnetic survey yielded a plan of the entire settlement with about one hundred and fifty houses and with defensive ditches, and the excavations a series of radiocarbon dates. For that reason Okolište is today the chronological benchmark of the Butmir culture, and Butmir and Obre are dated in relation to it. Plastic art has also been published, with find context by houses.',
  finds: [
    {
      fid: 'but-003-a', title: 'Neolitsko naselje Okolište, rekonstrukcija', type: 'model-kuce',
      material: 'prikaz naselja', dating: 'oko 5200. p.n.e.',
      museum: 'Zemaljski muzej Bosne i Hercegovine, Sarajevo',
      img: 'img/but-003/but-003-neolitsko-naselje-okoliste-rekonstrukcija.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Okoliste._Neolithic_settlement_5200_BC._Bosnia_and_Herzegovina_%28cropped%29.jpg',
      credit: 'Wikimedia Commons', license: 'slobodna'
    }
  ],
  src: [
    'Müller, J., Rassmann, K. i Hofmann, R. (ur.) 2013. Okolište 1 — Untersuchungen einer spätneolithischen Siedlungskammer in Zentralbosnien. Bonn: Habelt',
    'Kujundžić-Vejzagić, Z. i dr. 2004. Okolište — Grabung und Geomagnetik eines zentralbosnischen Tells. Bericht der RGK 85'
  ]
},

{
  id: 'but-004',
  name: 'Nebo',
  local: 'Небо, Пављац код Травника',
  culture: 'but',
  phase: 'Butmir III',
  from: -4800, to: -4500,
  country: 'Bosna i Hercegovina',
  region: 'Travnik, dolina Lašve, centralna Bosna',
  lat: 44.1667, lon: 17.7833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Alojz Benac 1947–1949',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 45,
  desc: 'Naselje pozne butmirske faze, sa zbirkom plastike i sa najboljom butmirskom spiralnom keramikom. Benac je na Nebu prvi izdvojio treću fazu kulture, pa je nalazište ključno za njenu unutrašnju hronologiju. Figurine sa Neba pokazuju najizraženiji butmirski tip lica: dugačak i uzdignut nos, bez usta, sa udubljenjima za oči.',
  descEn: 'Settlement of the late Butmir phase, with an assemblage of plastic art and with the finest Butmir spiral pottery. At Nebo Benac first distinguished the third phase of the culture, so the site is key to its internal chronology. Figurines from Nebo show the most pronounced Butmir facial type: a long and raised nose, without a mouth, with hollows for the eyes.',
  src: [
    'Benac, A. 1952. Prehistorijsko naselje Nebo i problem butmirske kulture. Ljubljana',
    'Benac, A. 1979. Prelazna zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo'
  ]
},

{
  id: 'but-005',
  name: 'Kraljevine — Novi Šeher',
  local: 'Краљевине — Нови Шехер',
  culture: 'but',
  phase: 'Butmir II–III',
  from: -4900, to: -4500,
  country: 'Bosna i Hercegovina',
  region: 'Maglaj, dolina Bosne, severna centralna Bosna',
  lat: 44.3833, lon: 18.1667,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Alojz Benac i Zemaljski muzej, manja iskopavanja i rekognosciranja',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 15,
  desc: 'Nalazište na severnoj granici butmirskog prostora, gde se kultura sreće sa vinčanskim uticajima iz Posavine. Zbirka je mala i dokumentacija nejednaka, pa je koordinata približna. U bazi je zato što obeležava granični pojas dve kulture, a ne zato što je bogato.',
  descEn: 'Site on the northern border of the Butmir territory, where the culture meets Vinča influences from the Posavina. The assemblage is small and the documentation uneven, so the coordinate is approximate. It is in the database because it marks the border zone of the two cultures, not because it is rich.',
  src: [
    'Benac, A. 1961. Studien zur Stein- und Kupferzeit im nordwestlichen Balkan. Bericht der RGK 42',
    'Čović, B. (ur.) 1988. Arheološki leksikon Bosne i Hercegovine. Sarajevo: Zemaljski muzej'
  ]
},

{
  id: 'but-006',
  name: 'Donje Moštre',
  local: 'Доње Моштре',
  culture: 'but',
  phase: 'Butmir I–II',
  from: -5200, to: -4700,
  country: 'Bosna i Hercegovina',
  region: 'Visoko, dolina Bosne, centralna Bosna',
  lat: 43.9700, lon: 18.1300,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zemaljski muzej i Univerzitet u Kilu, u okviru projekta o naseljskoj strukturi centralne Bosne, 2000-e',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 20,
  desc: 'Naselje u istoj visočkoj kotlini kao Okolište, istraživano u okviru istog projekta radi poređenja naseljske strukture na malom prostoru. Za katalog je važno kao dokaz da su butmirska naselja stajala u gustoj mreži, na po nekoliko kilometara razdaljine, a ne kao izolovana mesta.',
  descEn: 'Settlement in the same Visoko basin as Okolište, investigated within the same project in order to compare settlement structure over a small area. For the catalogue it is important as evidence that Butmir settlements stood in a dense network, a few kilometres apart, and not as isolated places.',
  src: [
    'Hofmann, R. i dr. 2006. Prospektionen und Ausgrabungen in Okolište und Donje Moštre. Bericht der RGK 87',
    'Müller, J. i dr. (ur.) 2013. Okolište 1. Bonn: Habelt'
  ]
},

{
  id: 'but-007',
  name: 'Lisičići',
  local: 'Лисичићи',
  culture: 'but',
  phase: 'pozni neolit Neretve, butmirski uticaji i hvarski elementi',
  from: -4900, to: -4400,
  country: 'Bosna i Hercegovina',
  region: 'Konjic, dolina Neretve, Hercegovina',
  lat: 43.6333, lon: 17.9333,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Alojz Benac 1950-e',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 10,
  desc: 'Naselje u dolini Neretve, na putu između centralne Bosne i Adrijatika, sa keramikom u kojoj se mešaju butmirski i jadranski hvarski elementi. Plastike je malo. U bazi je kao granična tačka: pokazuje dokle butmirski obrazac ide prema jugu i gde ga zamenjuje jadranski neolit koji plastiku skoro ne poznaje.',
  descEn: 'Settlement in the Neretva valley, on the route between central Bosnia and the Adriatic, with pottery in which Butmir and Adriatic Hvar elements are mixed. There is little plastic art. It is in the database as a border point: it shows how far the Butmir pattern extends southwards and where it is replaced by the Adriatic Neolithic, which scarcely knows plastic art.',
  src: [
    'Benac, A. 1958. Neolitsko naselje u Lisičićima kod Konjica. Sarajevo: Naučno društvo BiH',
    'Benac, A. 1979. Prelazna zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo'
  ]
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */

{
  id: 'but-008',
  name: 'Zagrebnice — Donja Papratnica',
  local: 'Zagrebnice, Donja Papratnica',
  culture: 'but',
  phase: 'Butmir (iznad sloja kakanjske kulture)',
  from: -5100, to: -4500,
  country: 'Bosna i Hercegovina',
  region: 'Kakanj, leva obala Bosne, centralna Bosna',
  lat: 44.0797, lon: 18.1044,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Otkriveno 1972. pri gradnji puta Sarajevo–Zenica; geomagnetna prospekcija i iskopavanje Zemaljskog muzeja i Univerziteta u Kilu (Z. Kujundžić-Vejzagić, N. Müller-Scheeßel, R. Hofmann) u kampanji 2008.',
  digsEn: 'Discovered in 1972 during construction of the Sarajevo–Zenica road; geomagnetic survey and excavation by the National Museum and Kiel University (Z. Kujundžić-Vejzagić, N. Müller-Scheeßel, R. Hofmann) in the 2008 campaign.',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 0,
  desc: 'Naselje od oko jednog hektara u uskoj probojnici Bosne nizvodno od Okolišta (v. but-003), na terasi iznad leve obale, sa slojem kakanjske i butmirske kulture. Izabrano je za iskopavanje u okviru projekta o naseljskoj mreži visočke kotline zato što leži na prometnom mestu, a ima malo obradive zemlje. Iznad bogatog butmirskog sloja sa dobro očuvanim ostacima kuća otkrivena su četiri spaljena groba, od kojih je jedan u loncu badenskog tipa ukopanom u ruševine butmirske kuće. Veći deo naselja uništen je gradnjom puta, a broj figurina u proverenim izvorima nije izdvojen, pa se ovde ne navodi. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Settlement of about one hectare in the narrow Bosna gorge downstream from Okolište (see but-003), on a terrace above the left bank, with a Kakanj and a Butmir layer. It was chosen for excavation within the project on the settlement network of the Visoko basin because it lies on a traffic route but has little arable land. Above the rich Butmir layer with well-preserved house remains four cremation graves were found, one of them in a Baden-type pot dug into the ruins of a Butmir house. Most of the settlement was destroyed by road building, and the number of figurines is not given separately in the sources checked, so none is stated here. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Müller-Scheeßel, N. i Hofmann, R. 2013. Der Fundplatz Zagrebnice bei Papratnica. U: Müller, J. i dr. (ur.), Okolište 1. Bonn: Habelt',
    'Hofmann, R. 2013. Okolište — Spätneolithische Keramik und Siedlungsentwicklung in Zentralbosnien: Ergebnisse und Interpretationen. Godišnjak CBI ANUBiH 42',
    'Kujundžić-Vejzagić, Z. Prilog proučavanju rane metalurgije u centralnoj Bosni. Godišnjak CBI ANUBiH (svezak i godinu proveriti; oko 2010–2011)'
  ],
  wiki: 'https://bs.wikipedia.org/wiki/Donja_Papratnica'
},

{
  id: 'but-009',
  name: 'Kundruci — Radovlje',
  local: 'Kundruci, Radovlje',
  culture: 'but',
  phase: 'pozni Butmir (Butmir 3)',
  from: -4850, to: -4500,
  country: 'Bosna i Hercegovina',
  region: 'Visoko, dolina Radovljanke, centralna Bosna',
  lat: 44.0373, lon: 18.1295,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zemaljski muzej i Univerzitet u Kilu (Martin Furholt, Z. Kujundžić-Vejzagić) u okviru projekta 2002–2008; iskopavanje u kampanji 2008.',
  digsEn: 'National Museum and Kiel University (Martin Furholt, Z. Kujundžić-Vejzagić) within the 2002–2008 project; excavation in the 2008 campaign.',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 0,
  desc: 'Malo naselje od svega 0,3 hektara na uzvišenju iznad Radovljanke, pritoke Bosne koja se uliva kod Okolišta (v. but-003). Predstavlja grupu sitnih poznobutmirskih naselja na zaštićenim jezičcima u bočnim dolinama zapadno od visočke kotline, osnovanih kad se veliko Okolište već smanjivalo. U naselju se iz rečnih nanosa vadio gorski kristal, otkrivena je neobično velika kuća, a fina keramika je oskudna i slabo ukrašena, pa je Kujundžić-Vejzagić ovde govorila o „zakasnelom neolitu“. Mali broj žrvnjeva i visok sadržaj fosfora u slojevima upućuju na stočarsku specijalizaciju. Broj figurina u proverenim izvorima nije naveden. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'A small settlement of only 0.3 hectares on a rise above the Radovljanka, a tributary that joins the Bosna at Okolište (see but-003). It represents a group of tiny late Butmir settlements on protected spurs in the side valleys west of the Visoko basin, founded when large Okolište was already shrinking. Rock crystal was extracted from river deposits within the settlement, an unusually large house was uncovered, and fine pottery is scarce and poorly decorated, which led Kujundžić-Vejzagić to speak of a "retarded Neolithic" here. The low number of querns and the high phosphorus content of the layers point to a specialisation in stock-keeping. The number of figurines is not given in the sources checked. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Furholt, M. 2013. Abseits des Weges — Prospektionen und Ausgrabungen in Kundruci. U: Müller, J. i dr. (ur.), Okolište 1. Bonn: Habelt',
    'Furholt, M. 2012. Kundruci: Development of social space in a Late Neolithic tell settlement in Central Bosnia. U: Hofmann, R. i dr. (ur.), UPA 207. Bonn: Habelt',
    'Hofmann, R. 2013. Okolište — Spätneolithische Keramik und Siedlungsentwicklung in Zentralbosnien: Ergebnisse und Interpretationen. Godišnjak CBI ANUBiH 42',
    'Kujundžić-Vejzagić, Z. Prilog proučavanju rane metalurgije u centralnoj Bosni. Godišnjak CBI ANUBiH (svezak i godinu proveriti; oko 2010–2011)'
  ]
}
);
