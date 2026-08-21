/* VIN · Vinčanska kultura — Srbija
 * Jezgro kataloga: Podunavlje, Pomoravlje, Šumadija, Banat, Srem i Toplica.
 * Shema u js/core.js.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-001',
  name: 'Vinča — Belo Brdo',
  local: 'Винча — Бело брдо',
  culture: 'vin',
  phase: 'Vinča A–D (i starčevački sloj u podini)',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, desna obala Dunava',
  lat: 44.7561, lon: 20.6156,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Miloje Vasić 1908–1934; Nikola Tasić, Dragoslav Srejović i Borislav Jovanović 1978–1986; Nenad Tasić od 1998.',
  museum: ['Narodni muzej u Beogradu', 'Arheološka zbirka Filozofskog fakulteta u Beogradu', 'Muzej grada Beograda'],
  nfig: 1200,
  desc: 'Najveće i najbolje istraženo nalazište vinčanske kulture i njeno tipsko mesto: devet metara kulturnog sloja koji je Vasić kopao dvadeset šest godina i objavio u četiri toma. Plastika je nađena u kućama, u zapunama i u smeću, a ne u grobovima ni na oltarima, i gotovo bez izuzetka polomljena. Belo Brdo je i danas glavni stratigrafski repar celog jugoistočnoevropskog neolita — periodizacija Vinča A–D, koju je Garašanin postavio 1951, izvedena je iz ovog profila. Nalazište je ugroženo klizištem obale i deo padine je propao u Dunav.',
  finds: [
    {
      fid: 'vin-001-a', title: 'Antropomorfna figurina sa maskom, Vinča', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'razvijena vinčanska faza',
      museum: 'Narodni muzej u Beogradu',
      img: 'img/vin-001/vin-001-antropomorfna-figurina-sa-maskom-vinca.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Vinca_figurine_1.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-001-b', title: 'Figurine i posude iz vinčanske zbirke — izložbena postavka', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Arheološko nalazište Vinča, izložbeni prostor',
      img: 'img/vin-001/vin-001-figurine-i-posude-iz-vincanske-zbirke-izlo.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Vin%C4%8Da_exponents_2.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-001-c', title: 'Vinčanska plastika u izložbenoj vitrini', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča B–C',
      museum: 'Arheološko nalazište Vinča, izložbeni prostor',
      img: 'img/vin-001/vin-001-vincanska-plastika-u-izlozbenoj-vitrini.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Vin%C4%8Da_exponents_10.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-001-d', title: 'Sitna plastika i keramika sa Belog Brda', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča B–D',
      museum: 'Arheološko nalazište Vinča, izložbeni prostor',
      img: 'img/vin-001/vin-001-sitna-plastika-i-keramika-sa-belog-brda.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Vin%C4%8Da_exponents_13.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-001-e', title: '„Vidovdanka" — antropomorfna figurina', type: 'antropomorfna',
      material: 'pečena zemlja', h: 15.5, dating: 'Vinča B2, oko 4800. p.n.e.',
      museum: 'Narodni muzej u Beogradu', inv: 'stalna postavka praistorije',
      credit: 'Narodni muzej u Beogradu', license: 'zaštićeno',
      srcUrl: 'https://www.narodnimuzej.rs/'
    },
    {
      fid: 'vin-001-f', title: '„Hyde vaza" — antropomorfna posuda sa licem', type: 'prosopomorfna',
      material: 'pečena zemlja', dating: 'Vinča C',
      museum: 'Narodni muzej u Beogradu',
      credit: 'Narodni muzej u Beogradu', license: 'zaštićeno',
      srcUrl: 'https://www.narodnimuzej.rs/'
    },
    {
      fid: 'vin-001-g', title: 'Prozopomorfni poklopac sa Belog Brda', type: 'prosopomorfna',
      material: 'pečena zemlja', dating: 'Vinča B',
      museum: 'Arheološka zbirka Filozofskog fakulteta u Beogradu',
      credit: 'Arheološka zbirka Filozofskog fakulteta', license: 'zaštićeno',
      srcUrl: 'https://www.f.bg.ac.rs/'
    }
  ],
  src: [
    'Vasić, M. 1932–1936. Preistoriska Vinča I–IV. Beograd: Državna štamparija',
    'Garašanin, M. 1951. Hronologija vinčanske grupe. Ljubljana',
    'Tasić, N. (ur.) 2008. Vinča — praistorijska metropola. Beograd: Filozofski fakultet',
    'Tasić, N. N. i dr. 2015. Vinča-Belo Brdo, the Absolute Chronology. Starinar 65'
  ],
  wiki: 'https://sr.wikipedia.org/wiki/Винча_(археолошко_налазиште)'
},

{
  id: 'vin-002',
  name: 'Pločnik',
  local: 'Плочник',
  culture: 'vin',
  phase: 'Vinča B2–C',
  from: -5300, to: -4600,
  country: 'Srbija',
  region: 'Toplički okrug, Prokuplje, Pločnik u dolini Toplice',
  lat: 43.2106, lon: 21.3645,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Miodrag Grbić 1927; Blagoje Stalio 1960-ih; Julka Kuzmanović-Cvetković od 1996.',
  museum: ['Narodni muzej Toplice, Prokuplje', 'Narodni muzej u Beogradu'],
  nfig: 90,
  desc: 'Naselje na oko 120 hektara, jedno od najvećih vinčanskih, i najvažnije nalazište za pitanje najranije metalurgije bakra: ostave bakarnih alatki i tragovi topljenja stavljaju Pločnik u isti krug sa Belovodama. Plastika je brojna i tipološki bogata, sa nizom figurina sa detaljno urezanom odećom i nakitom, i sa nekoliko prozopomorfnih poklopaca. Nalazište je otkriveno slučajno, pri izgradnji železničke pruge 1927. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor nalazišta u ataru Pločnika.',
  finds: [
    {
      fid: 'vin-002-a', title: 'Bakarne sekire sa savremenim replikama', type: 'nakit',
      material: 'bakar', dating: 'Vinča C, oko 4650. p.n.e.',
      museum: 'Narodni muzej u Beogradu', inv: '2413–2423',
      img: 'img/vin-002/vin-002-bakarne-sekire-sa-savremenim-replikama.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Copper_axes_with_modern_replicas%2C_National_Museum_of_Serbia_04_2413-2423_%2809%29.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-002-b', title: 'Antropomorfna figurina sa urezanim ornamentom odeće', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča C',
      museum: 'Narodni muzej Toplice, Prokuplje',
      credit: 'Narodni muzej Toplice', license: 'zaštićeno',
      srcUrl: 'https://commons.wikimedia.org/wiki/Category:Plo%C4%8Dnik'
    }
  ],
  src: [
    'Grbić, M. 1929. Pločnik, aeneolithische Ansiedlung. Beograd',
    'Kuzmanović-Cvetković, J. 1998. Pločnik — naselje vinčanske kulture. Prokuplje',
    'Radivojević, M. i dr. 2010. On the origins of extractive metallurgy: new evidence from Europe. Journal of Archaeological Science 37',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Локалитет Плочник код Прокупља (запис 117177)'
  ]
},

{
  id: 'vin-003',
  name: 'Selevac — Staro Selo',
  local: 'Селевац — Старо село',
  culture: 'vin',
  phase: 'Vinča B1–C',
  from: -5200, to: -4600,
  country: 'Srbija',
  region: 'Podunavski okrug, Smederevska Palanka',
  lat: 44.4181, lon: 20.9569,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Ruth Tringham i Dušan Krstić 1976–1979 (jugoslovensko-američki projekat)',
  museum: ['Narodni muzej u Beogradu', 'Muzej u Smederevskoj Palanci'],
  nfig: 120,
  desc: 'Jedno od dva nalazišta (uz Divostin) na kojima je vinčanska kultura prvi put istraživana savremenom metodologijom, sa sistematskim uzorkovanjem, flotacijom i statistikom nalaza. Naselje se prostiralo na oko 50 hektara i pokazalo je da su vinčanska naselja bila mnogo veća i pokretljivija nego što se pretpostavljalo. Objava iz 1990. je i danas metodološki uzor: plastika je obrađena zajedno sa kontekstom nalaza, po kućama i zapunama, a ne kao izdvojena zbirka lepih predmeta.',
  src: [
    'Tringham, R. i Krstić, D. (ur.) 1990. Selevac: A Neolithic Village in Yugoslavia. Los Angeles: UCLA',
    'Tringham, R. i dr. 1985. The Selevac Archaeological Project. Journal of Field Archaeology 12'
  ]
},

{
  id: 'vin-004',
  name: 'Divostin',
  local: 'Дивостин',
  culture: 'vin',
  phase: 'Starčevo (Divostin I) i Vinča B–C (Divostin II)',
  from: -5300, to: -4600,
  country: 'Srbija',
  region: 'Šumadijski okrug, grad Kragujevac, Divostin',
  lat: 44.0314, lon: 20.8307,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Alan McPherron i Dragoslav Srejović 1968–1970 (jugoslovensko-američki projekat)',
  museum: ['Narodni muzej Kragujevac', 'Narodni muzej u Beogradu'],
  nfig: 180,
  desc: 'Naselje sa dva jasno razdvojena horizonta — starčevačkim i vinčanskim — što ga čini ključnim za pitanje odnosa dve kulture. Objavljena je i velika serija radiokarbonskih datuma, jedna od prvih za centralni Balkan. Plastika vinčanskog horizonta je brojna i uključuje veliki broj glava sa maskom, kao i zoomorfne figurine goveda i ovaca; kroz njih se najbolje vidi razlika prema starčevačkom sloju, gde plastike gotovo nema. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor nalazišta severno od sela.',
  src: [
    'McPherron, A. i Srejović, D. (ur.) 1988. Divostin and the Neolithic of Central Serbia. Pittsburgh: University of Pittsburgh',
    'Bogdanović, M. 1988. Architecture and structural features at Divostin. U: Divostin and the Neolithic of Central Serbia',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Праисторијско насеље у Дивостину (запис 117306)'
  ]
},

{
  id: 'vin-005',
  name: 'Gomolava',
  local: 'Гомолава',
  culture: 'vin',
  phase: 'Vinča C–D (Gomolava I) i mlađi slojevi do gvozdenog doba',
  from: -5000, to: -4500,
  country: 'Srbija',
  region: 'Sremski okrug, Ruma, Hrtkovci na levoj obali Save',
  lat: 44.8885, lon: 19.7482,
  conf: 'visoka',
  sitetype: 'tel',
  digs: 'Rastko Rašajski 1953–1957; Bogdan Brukner i Borislav Jovanović 1965–1985',
  museum: ['Muzej Vojvodine, Novi Sad', 'Zavičajni muzej Ruma'],
  nfig: 150,
  desc: 'Najpoznatiji višeslojni tel u Vojvodini, sa neprekinutim nizom od pozne vinčanske kulture do sarmatskog perioda — otuda i njegova posebna vrednost za hronologiju. U poznovinčanskom horizontu nađeni su ostaci spaljenih kuća sa celim inventarima, a uz njih i grobovi unutar naselja, što je za vinčansku kulturu neobično. Plastika je uglavnom poznovinčanska, sa jako shematizovanim telom i ravnom, pločastom glavom. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje sam tel na savskoj terasi kod Hrtkovaca.',
  finds: [
    {
      fid: 'vin-005-a', title: 'Eksponati vinčanske kulture u Muzeju Vojvodine', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča C–D',
      museum: 'Muzej Vojvodine, Novi Sad',
      img: 'img/vin-005/vin-005-eksponati-vincanske-kulture-u-muzeju-vojvo.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Muzej_Vojvodine%2C_eksponati_iz_vin%C4%8Danske_kulture.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Brukner, B. 1980. Naselje vinčanske grupe na Gomolavi. Rad vojvođanskih muzeja 26',
    'Petrović, J. i Jovanović, B. 2002. Gomolava — naselja poznog eneolita. Novi Sad: Muzej Vojvodine',
    'Borić, D. 2009. Absolute dating of metallurgical innovations in the Vinča culture. U: Metals and Societies',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Гомолава, Хртковци (запис 116189)'
  ]
},

{
  id: 'vin-006',
  name: 'Crnokalačka Bara',
  local: 'Црнокалачка бара',
  culture: 'vin',
  phase: 'Vinča C–D',
  from: -5000, to: -4550,
  country: 'Srbija',
  region: 'Nišavski okrug, Rujište kod Ražnja, dolina Južne Morave',
  lat: 43.6486, lon: 21.5556,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Milutin i Draga Garašanin 1951 i 1959–1960',
  museum: ['Narodni muzej u Beogradu', 'Narodni muzej Niš'],
  nfig: 60,
  desc: 'Poznovinčansko naselje u Južnom Pomoravlju, važno zato što leži na granici prostora vinčanske kulture prema bubanjsko-hum grupi na jugu. Objavljena plastika pokazuje odlike koje Garašanini vezuju za završnu fazu: tela svedena na pločastu formu, jednostavniji ornament i češći zoomorfni motivi. Nalazište je delom uništeno poljoprivrednim radovima.',
  src: [
    'Garašanin, M. i Garašanin, D. 1951. Arheološka nalazišta u Srbiji. Beograd',
    'Garašanin, M. 1979. Centralnobalkanska zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo'
  ]
},

{
  id: 'vin-007',
  name: 'Banjica',
  local: 'Бањица',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4600,
  country: 'Srbija',
  region: 'Grad Beograd, Voždovac',
  lat: 44.7614, lon: 20.4681,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Jovan Todorović i Aleksandrina Cermanović 1955–1957',
  museum: ['Muzej grada Beograda'],
  nfig: 70,
  desc: 'Naselje na beogradskoj terasi, danas gotovo potpuno pod gradskom izgradnjom, ali istraženo pre nje i objavljeno u monografiji 1961. Zbirka figurina je značajna zbog nalaza više celih primeraka, retkih u vinčanskoj kulturi gde je plastika po pravilu polomljena. Uz plastiku je nađen i niz žrtvenika na četiri noge, oblika koji povezuje vinčanski sa starijim starčevačkim repertoarom.',
  src: [
    'Todorović, J. i Cermanović, A. 1961. Banjica — naselje vinčanske kulture. Beograd: Muzej grada Beograda',
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd'
  ]
},

{
  id: 'vin-008',
  name: 'Grivac',
  local: 'Гривац',
  culture: 'vin',
  phase: 'Starčevo i Vinča A–C',
  from: -5400, to: -4650,
  country: 'Srbija',
  region: 'Šumadijski okrug, Knić, dolina Gruže',
  lat: 43.9333, lon: 20.7167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Milenko Bogdanović 1960-ih i 1980-ih',
  museum: ['Narodni muzej Kragujevac'],
  nfig: 110,
  desc: 'Veliko naselje u Gruži sa oba neolitska horizonta, objavljeno u monografiji koja je za centralnu Srbiju uradila ono što je Divostin uradio za Šumadiju: dala kompletan uvid u arhitekturu, keramiku i plastiku jednog nalazišta. Plastika je brojna, sa neobično velikim udelom zoomorfnih figurina i modela nameštaja.',
  src: [
    'Bogdanović, M. 2004. Grivac — naselja protostarčevačke i vinčanske kulture. Kragujevac: Centar za naučna istraživanja SANU'
  ]
},

{
  id: 'vin-009',
  name: 'Drenovac — Turska česma',
  local: 'Дреновац — Турска чесма',
  culture: 'vin',
  phase: 'Starčevo i Vinča A–C',
  from: -5400, to: -4650,
  country: 'Srbija',
  region: 'Pomoravski okrug, Paraćin, Drenovac u dolini Velike Morave',
  lat: 43.7818, lon: 21.4392,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dragoslav Srejović 1968–1971; Slaviša Perić od 2004 (Institut za arheologiju)',
  museum: ['Institut za arheologiju, Beograd', 'Zavičajni muzej Paraćin'],
  nfig: 130,
  desc: 'Jedno od retkih vinčanskih naselja koje se i danas sistematski kopa, uz primenu geofizike i celovitog uzorkovanja. Kulturni sloj je debeo do šest metara, sa nizom spaljenih kuća čiji su inventari ostali na mestu — što je izuzetno pogodno za proučavanje položaja figurina unutar kuće. Nalazi pokazuju da plastika nije koncentrisana u posebnim prostorijama, čime se dodatno slabi tumačenje kuće kao svetilišta. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje nalazište na moravskoj terasi severoistočno od Drenovca.',
  src: [
    'Perić, S. (ur.) 2009. Slatina-Turska česma, Drenovac. Beograd: Institut za arheologiju',
    'Perić, S. i Obradović, Đ. 2019. Drenovac — a Neolithic settlement in the Middle Morava Valley. Beograd',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Локалитет Слатина-Турска чесма у Дреновцу (запис 116482)'
  ]
},

{
  id: 'vin-010',
  name: 'Motel — Slatina',
  local: 'Мотел — Слатина',
  culture: 'vin',
  phase: 'Starčevo i Vinča A–B',
  from: -5400, to: -4800,
  country: 'Srbija',
  region: 'Pomoravski okrug, Paraćin, Glavica u dolini Velike Morave',
  lat: 43.8623, lon: 21.4457,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Slaviša Perić i saradnici, od 2004.',
  museum: ['Institut za arheologiju, Beograd'],
  nfig: 45,
  desc: 'Naselje u istom mikroregionu Velike Morave kao Drenovac (v. vin-009), devet kilometara severno od njega, koje sa njim čini par pogodan za poređenje: dva savremena naselja sa različitim odnosom starčevačkog i vinčanskog sloja, istraživana istom metodologijom i od istog tima. Plastika je manje brojna, ali dobro kontekstualizovana, jer je nalazište kopano po savremenoj metodologiji od početka. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor nalazišta u ataru Glavice.',
  src: [
    'Perić, S. (ur.) 2009. Slatina-Turska česma, Drenovac. Beograd: Institut za arheologiju',
    'Perić, S. 2017. The Neolithic settlement at Motel Slatina. Starinar 67',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Локалитет Мотел Слатина код Параћина (запис 114989)'
  ]
},

{
  id: 'vin-011',
  name: 'Belovode',
  local: 'Беловоде',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5300, to: -4650,
  country: 'Srbija',
  region: 'Braničevski okrug, Petrovac na Mlavi, Veliko Laole',
  lat: 44.311585, lon: 21.401431,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Dušan Šljivar i Dragan Jacanović 1994–2011; Miljana Radivojević i Thilo Rehren, projekat metalurgije, od 2012.',
  museum: ['Narodni muzej u Beogradu', 'Narodni muzej Požarevac'],
  nfig: 55,
  desc: 'Nalazište sa najstarijim nesumnjivim dokazom topljenja bakarne rude u Evropi — troska i tragovi visoke temperature datovani oko 5000. p.n.e., objavljeni 2010. i time pomereni pola milenijuma pre dotad prihvaćene granice. Za ovaj katalog je važno i po tome što se plastika ovde nalazi u istim kućama kao i metalurški otpad, pa nema osnova za pretpostavku o odvojenim „radnim" i „kultnim" prostorima. Koordinata je iz registra nepokretnih kulturnih dobara (zapis 117213) i pokazuje potes Belovode u ataru Velikog Laola; Milanovićev registar naselja daje istu tačku.',
  src: [
    'Radivojević, M. i dr. 2010. On the origins of extractive metallurgy: new evidence from Europe. Journal of Archaeological Science 37',
    'Šljivar, D. i Jacanović, D. 1996. Veliko Laole, Belovode — naselje vinčanske kulture. Starinar 47',
    'Radivojević, M. i dr. (ur.) 2021. The Rise of Metallurgy in Eurasia. Oxford: Archaeopress',
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117213',
    'Milanovic, D. 2019. Insight into the regional distribution and geographic setting of the Vinca and Bubanj-Salcuta-Krivodol settlements in the Central Balkans. Starinar 69, prilog, unos LN 24'
  ]
},

{
  id: 'vin-012',
  name: 'Rudna Glava',
  local: 'Рудна Глава',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4650,
  country: 'Srbija',
  region: 'Borski okrug, Majdanpek, Rudna Glava u istočnoj Srbiji',
  lat: 44.3395, lon: 22.0876,
  conf: 'visoka',
  sitetype: 'ostava',
  digs: 'Borislav Jovanović 1968–1986',
  museum: ['Narodni muzej u Beogradu', 'Muzej u Majdanpeku'],
  nfig: 0,
  desc: 'Najstariji poznati rudnik bakra u Evropi: preko četrdeset vertikalnih rudarskih okana ukopanih duž žica malahita, sa vinčanskom keramikom na dnu. Figurina nema — i to je nalaz, ne praznina. Ono što je nađeno jesu ostave keramičkih posuda i rudarskih alatki od jelenskog roga ostavljene na dnu okna, po tumačenju kao prinos pri zatvaranju rudarskog mesta. Rudna Glava je zato u bazi kao kontrolni primer: kultno postupanje u vinčanskoj kulturi ne mora imati nikakvu vezu sa plastikom. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor rudnika severno od sela.',
  src: [
    'Jovanović, B. 1982. Rudna Glava — najstarije rudarstvo bakra na centralnom Balkanu. Bor–Beograd',
    'Radivojević, M. i Rehren, T. 2016. Paint it black: the rise of metallurgy in the Balkans. Journal of Archaeological Method and Theory 23',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Рудна Глава (запис 116292)'
  ]
},

{
  id: 'vin-013',
  name: 'Crkvine — Stubline',
  local: 'Црквине — Стублине',
  culture: 'vin',
  phase: 'Vinča C–D',
  from: -4700, to: -4550,
  country: 'Srbija',
  region: 'Grad Beograd, Obrenovac, Stubline u Posavini',
  lat: 44.5638, lon: 20.1258,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Muzej grada Beograda, Adam Crnobrnja i saradnici, od 2006.',
  museum: ['Muzej grada Beograda'],
  nfig: 60,
  desc: 'Nalazište jedne od najvažnijih grupa figurina evropskog neolita: 2008. je u zapuni spaljene kuće nađeno četrdeset tri antropomorfne figurine sa jedanaest minijaturnih alatki, poređane u grupu. Nalaz je važan zato što je in situ i zato što je celovit — po prvi put se ne tumači pojedinačna figurina nego odnos među njima, njihova različita veličina i položaj. Geomagnetno snimanje pokazalo je da je naselje imalo preko dvesta kuća u pravilnim redovima. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor nalazišta u ataru Stublina.',
  finds: [
    {
      fid: 'vin-013-a', title: 'Grupa od 43 figurine sa minijaturnim alatkama', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'Vinča D, oko 4600. p.n.e.',
      museum: 'Muzej grada Beograda',
      credit: 'Muzej grada Beograda', license: 'zaštićeno',
      srcUrl: 'https://mgb.org.rs/'
    }
  ],
  src: [
    'Crnobrnja, A., Simić, Z. i Janković, M. 2009. Late Vinča culture settlement at Crkvine in Stubline. Starinar 59',
    'Crnobrnja, A. 2011. Arrangement of Vinča culture figurines: a study of social structure and organisation. Documenta Praehistorica 38',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Локалитет Црквине у Стублинама (запис 117384)'
  ]
},

{
  id: 'vin-014',
  name: 'Jakovo — Kormadin',
  local: 'Јаково — Кормадин',
  culture: 'vin',
  phase: 'Vinča C–D',
  from: -4900, to: -4550,
  country: 'Srbija',
  region: 'Grad Beograd, Surčin, Srem',
  lat: 44.7856, lon: 20.2439,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Jovan Todorović i Aleksandrina Cermanović 1956–1957; Muzej grada Beograda kasnije',
  museum: ['Muzej grada Beograda'],
  nfig: 40,
  desc: 'Poznovinčansko naselje poznato po dobro sačuvanim ostacima spaljenih kuća sa unutrašnjim inventarom, među njima i po velikom bukranionu — glinenoj bikovskoj glavi na zidu kuće. Bukranion je jedan od retkih primera vinčanske plastike koja je nesporno bila deo arhitekture, a ne pokretni predmet, i zato se u literaturi stalno navodi u sporu o „kućnim svetilištima".',
  finds: [
    {
      fid: 'vin-014-a', title: 'Bukranion — glinena bikovska glava sa zida kuće', type: 'zoomorfna',
      material: 'pečena zemlja', dating: 'Vinča D',
      museum: 'Muzej grada Beograda',
      credit: 'Muzej grada Beograda', license: 'zaštićeno',
      srcUrl: 'https://mgb.org.rs/'
    }
  ],
  src: [
    'Todorović, J. i Cermanović, A. 1961. Jakovo — Kormadin. Starinar 12',
    'Jovanović, B. i Glišić, J. 1961. Eneolitsko naselje na Kormadinu kod Jakova. Starinar 11'
  ]
},

{
  id: 'vin-015',
  name: 'Opovo — Ugar Bajbuk',
  local: 'Опово — Угар Бајбук',
  culture: 'vin',
  phase: 'Vinča C–D',
  from: -4700, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, Opovo, južni Banat',
  lat: 45.0533, lon: 20.4292,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Ruth Tringham i Bogdan Brukner 1983–1989',
  museum: ['Muzej Vojvodine, Novi Sad', 'Narodni muzej Pančevo'],
  nfig: 35,
  desc: 'Malo, kratkotrajno naselje na periferiji vinčanskog prostora, iskopano sa izričitim ciljem da se proveri da li su svi vinčanski lokaliteti isti tip mesta. Odgovor je bio da nisu: Opovo je zavisilo od lova mnogo više od naselja u Podunavlju, a namerno lomljenje i spaljivanje kuća pri napuštanju ovde je najbolje dokumentovano. Plastike je malo i pretežno je fragmentovana, što se u objavi dovodi u vezu sa istim obrascem namernog uništavanja.',
  src: [
    'Tringham, R. i dr. 1992. Excavations at Opovo 1985–1987. Journal of Field Archaeology 19',
    'Russell, N. 1993. Hunting, Herding and Feasting on Domestic Animals at Opovo. Berkeley'
  ]
},

{
  id: 'vin-016',
  name: 'Botoš — Živanićeva dolja',
  local: 'Ботош — Живанићева доља',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4650,
  country: 'Srbija',
  region: 'Srednjobanatski okrug, Zrenjanin, srednji Banat',
  lat: 45.3050, lon: 20.6500,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rastko Rašajski i Narodni muzej Vršac, 1950-e i 1960-e; kasnija rekognosciranja',
  museum: ['Narodni muzej Vršac', 'Narodni muzej Zrenjanin'],
  nfig: 25,
  desc: 'Banatsko naselje poznato pretežno iz starijih iskopavanja i rekognosciranja, sa zbirkom plastike u vršačkom i zrenjaninskom muzeju. Kao i za većinu banatskih vinčanskih nalazišta, tačan položaj se u literaturi navodi opisno, po katastarskom potesu, pa je koordinata približna. Zbirka je važna jer pokazuje severni domet vinčanskog tipa plastike u Panonskoj niziji.',
  src: [
    'Rašajski, R. 1958. Arheološka nalazišta u Banatu. Rad vojvođanskih muzeja 7',
    'Marinković, S. 2010. Neolitska naselja u srednjem Banatu. Zrenjanin'
  ]
},

{
  id: 'vin-017',
  name: 'Potporanj — Kremenjak',
  local: 'Потпорањ — Кременјак',
  culture: 'vin',
  phase: 'Starčevo i Vinča A–B',
  from: -5400, to: -4800,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Potporanj u podnožju Vršačkih planina',
  lat: 45.0218, lon: 21.2469,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Feliks Milleker početkom XX veka; Rastko Rašajski 1950-ih',
  museum: ['Narodni muzej Vršac'],
  nfig: 30,
  desc: 'Jedno od nalazišta koja je vršački muzej istraživao još u vreme Millekera, sa građom prikupljanom decenijama i zato nejednake dokumentacije. Zbirka sadrži i starčevačku i ranovinčansku plastiku, pa je pogodna za poređenje dva tipa na istom mestu. Plan iskopa nije objavljen, ali je Marićev katalog vršačkog kraja dao mrežnu koordinatu potesa Kremenjak u metarskoj tačnosti, i ona je ovde uzeta.',
  src: [
    'Milleker, F. 1938. Vorgeschichte des Banats. Starinar 13',
    'Rašajski, R. 1958. Arheološka nalazišta u Banatu. Rad vojvođanskih muzeja 7',
    'Marić, M. 2016. Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti. Doktorska disertacija, Filozofski fakultet u Beogradu, 173'
  ]
},

{
  id: 'vin-018',
  name: 'Vršac — At',
  local: 'Вршац — Ат',
  culture: 'vin',
  phase: 'Vinča C–D',
  from: -4900, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, Vršac',
  lat: 45.1097, lon: 21.3247,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Narodni muzej Vršac, više kampanja od 1980-ih (Bogdan Brukner, Dragica Grujić-Ranković)',
  museum: ['Narodni muzej Vršac'],
  nfig: 40,
  desc: 'Veliko poznovinčansko naselje na peščanoj gredi kod Vršca, sa dobro očuvanim ostacima kuća i bogatom keramikom. Zbirka plastike je karakteristična za završnu fazu kulture: figurine su veće, tela pločasta, a ornament se svodi na nekoliko urezanih linija. Nalazište je i najseverniji dobro istražen vinčanski lokalitet u Banatu.',
  src: [
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad',
    'Grujić-Ranković, D. 2004. Naselje vinčanske kulture na lokalitetu At kod Vršca. Vršac'
  ]
},

{
  id: 'vin-019',
  name: 'Divlje polje — Ratina',
  local: 'Дивље поље — Ратина',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4600,
  country: 'Srbija',
  region: 'Raški okrug, Ratina kod Kraljeva, dolina Ibra',
  lat: 43.6906, lon: 20.7136,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Narodni muzej Kraljevo, zaštitna i sistematska iskopavanja od 1980-ih',
  museum: ['Narodni muzej Kraljevo'],
  nfig: 35,
  desc: 'Naselje u Ibarskoj dolini koje pokriva zapadni deo vinčanskog prostora, područje inače slabo istraženo. Zbirka kraljevačkog muzeja sadrži nekoliko dobro sačuvanih antropomorfnih figurina od pečene zemlje, koje su i objavljene pod slobodnom licencom, pa se ovde mogu i videti. Nalazište je delimično oštećeno savremenom izgradnjom.',
  finds: [
    {
      fid: 'vin-019-a', title: 'Antropomorfna figurina sa Divljeg polja', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'mlađi neolit, vinčanska kultura',
      museum: 'Narodni muzej Kraljevo', inv: 'A 149',
      img: 'img/vin-019/vin-019-antropomorfna-figurina-sa-divljeg-polja.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Antropomorfna-figurina-mladji-neolit-vincanska-kultura-Divlje-polje-u-Ratini-kod-Kraljeva-Arheoloska-zbirka-Narodnog-muzeja-Kraljevo-A-149-1-300x200.jpg',
      credit: 'Narodni muzej Kraljevo / Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-019-b', title: 'Antropomorfna figurina sa Divljeg polja, drugi ugao', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'mlađi neolit, vinčanska kultura',
      museum: 'Narodni muzej Kraljevo', inv: 'A 149',
      img: 'img/vin-019/vin-019-antropomorfna-figurina-sa-divljeg-polja-dr.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Antropomorfna-figurina-mladji-neolit-vincanska-kultura-Divlje-polje-u-Ratini-kod-Kraljeva-Arheoloska-zbirka-Narodnog-muzeja-Kraljevo-A-149-2-300x200.jpg',
      credit: 'Narodni muzej Kraljevo / Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'vin-019-c', title: 'Figurine sa Divljeg polja', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'vinčanska kultura',
      museum: 'Narodni muzej Kraljevo',
      img: 'img/vin-019/vin-019-figurine-sa-divljeg-polja.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Figurine_Divlje_Polje.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Bogosavljević-Petrović, V. 1992. Neolitska naselja na području Kraljeva. Novopazarski zbornik 16',
    'Arheološka zbirka Narodnog muzeja Kraljevo, katalog stalne postavke'
  ]
},

{
  id: 'vin-020',
  name: 'Gradac — Zlokućane',
  local: 'Градац — Злокућане',
  culture: 'vin',
  phase: 'Vinča C (tipsko nalazište gradačke faze)',
  from: -5000, to: -4700,
  country: 'Srbija',
  region: 'Jablanički okrug, Zlokućane kod Leskovca, ušće Jašunjske reke u Južnu Moravu',
  lat: 43.0615, lon: 21.9793,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Miloje Vasić 1909; kasnija revizijska istraživanja',
  museum: ['Narodni muzej u Beogradu', 'Narodni muzej Leskovac'],
  nfig: 30,
  desc: 'Nalazište po kome je nazvana gradačka faza vinčanske kulture, dakle jedan od pojmova bez kojih se literatura o ovom materijalu ne može čitati. Vasić ga je kopao godinu posle početka rada u Vinči, a građa je i danas osnov za definiciju faze Vinča C. Naselje je zbijenog tipa, na uzvišenju od 264 m ograničenom stenama, sa suhozidom i palisadom sa južne strane i zgradama poređanim po terasama; gornji slojevi pripadaju bubanjsko-humskoj grupi. Zbirka plastike je manja, ali tipološki karakteristična, sa fragmentovanom terakotom koja spaja ljudske crte lica i jelenske rogove. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje samo uzvišenje.',
  src: [
    'Vasić, M. 1911. Gradac — praistorijsko nalazište. Starinar 6',
    'Garašanin, M. 1951. Hronologija vinčanske grupe. Ljubljana',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Градац, Злокућане (запис 111910)'
  ]
},

{
  id: 'vin-021',
  name: 'Bubanj — Hum',
  local: 'Бубањ — Хум',
  culture: 'vin',
  phase: 'Vinča C–D, pa bubanjsko-humska grupa',
  from: -4900, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Niš, dolina Nišave',
  lat: 43.3081, lon: 21.8636,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Adam Oršić-Slavetić 1930-ih; Milutin Garašanin 1950-ih; Aleksandar Bulatović i Institut za arheologiju od 2008.',
  museum: ['Narodni muzej Niš', 'Institut za arheologiju, Beograd'],
  nfig: 30,
  desc: 'Nalazište po kome je nazvana bubanjsko-humska grupa, dakle mesto na kome se vidi šta dolazi posle vinčanske kulture na jugu Srbije. Poznovinčanski horizont je dobro zastupljen, a nad njim leže slojevi eneolitske grupe sa sasvim drugačijom keramikom. Za katalog je važan kao granica: južno od Niša vinčanska plastika prestaje da bude vodeći oblik.',
  src: [
    'Garašanin, M. 1958. Neolithikum und Bronzezeit in Serbien und Makedonien. Bericht der RGK 39',
    'Bulatović, A. i Milanović, D. 2020. Bubanj — the Eneolithic and Early Bronze Age site. Wien: OREA'
  ]
},

{
  id: 'vin-022',
  name: 'Supska — Stublina',
  local: 'Супска — Стублина',
  culture: 'vin',
  phase: 'Vinča B2–C',
  from: -5100, to: -4650,
  country: 'Srbija',
  region: 'Pomoravski okrug, Ćuprija, dolina Velike Morave',
  lat: 43.9236, lon: 21.3564,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Draga Garašanin 1954–1957',
  museum: ['Narodni muzej u Beogradu', 'Zavičajni muzej Ćuprija'],
  nfig: 50,
  desc: 'Naselje u Velikom Pomoravlju sa dobro dokumentovanim ostacima kuća, objavljeno u monografiji koja je za pedesete godine bila neobično podrobna u pogledu plastike: figurine su objavljene sa kontekstom, po objektima. Zbirka sadrži i nekoliko modela nameštaja i posuda sa antropomorfnim odlikama.',
  src: [
    'Garašanin, D. 1979. Supska — „Stublina": praistorijsko naselje vinčanske grupe. Beograd: Narodni muzej',
    'Garašanin, M. 1979. Centralnobalkanska zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo'
  ]
},

{
  id: 'vin-023',
  name: 'Medvednjak',
  local: 'Медведњак',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4650,
  country: 'Srbija',
  region: 'Podunavski okrug, Smederevska Palanka, Grčac, Medvednjak',
  lat: 44.39760, lon: 20.96142,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Radoslav Galović 1960-ih; zaštitna iskopavanja kasnije',
  museum: ['Narodni muzej u Beogradu', 'Muzej u Smederevskoj Palanci'],
  nfig: 65,
  desc: 'Naselje u istom mikroregionu kao Selevac (v. vin-003), poznato po velikoj zbirci figurina i po nalazima prozopomorfnih poklopaca. Objava je nepotpuna i deo građe je poznat samo iz preliminarnih izveštaja, pa je i broj figurina okvir a ne prebrojan podatak. Milanovićev registar naselja iz 2019. nalazište vodi na potesu Medvednjak u ataru Grčca, pa je marker prenet na taj toponim iz gazetira; položaj naselja unutar potesa nije objavljen, zato je pouzdanost srednja.',
  src: [
    'Galović, R. 1968. Medvednjak — vinčansko naselje. Starinar 19',
    'Nikolić, D. 2004. Vinčanska kultura u Podunavlju. Beograd',
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications. Starinar LXIX, 61–84, прилог LN 9',
    'GeoNames, gazetir Republike Srbije — потес Медведњак код Грчца (GeoNames 834609)'
  ]
},

{
  id: 'vin-024',
  name: 'Petnica',
  local: 'Петница',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4650,
  country: 'Srbija',
  region: 'Kolubarski okrug, grad Valjevo, Petnica',
  lat: 44.24552, lon: 19.93570,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Istraživačka stanica Petnica i Narodni muzej Valjevo, od 1980-ih',
  museum: ['Narodni muzej Valjevo'],
  nfig: 20,
  desc: 'Nalazište u zapadnoj Srbiji, oblasti u kojoj je vinčanskih naselja poznato malo — ne zato što ih nije bilo, nego zato što sistematskog rekognosciranja nije bilo. Petnica je zato u bazi i kao podatak i kao ilustracija: gustina tačaka na karti ovog kataloga u velikoj meri prati istoriju istraživanja, a ne gustinu neolitskog naseljavanja. Koordinata je sa registarskog sloja karte nepokretnih kulturnih dobara, gde je nalazište upisano kao arheološki teren kod sela Petnice.',
  src: [
    'Blagojević, M. 1990. Neolitska naselja u dolini Kolubare. Valjevo',
    'Zbornik Istraživačke stanice Petnica, arheološki radovi',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — археолошки терен код села Петнице (запис 113864)'
  ]
},

{
  id: 'vin-025',
  name: 'Beletinci — Obrež',
  local: 'Белетинци — Обреж',
  culture: 'vin',
  phase: 'Vinča C–D',
  from: -4900, to: -4550,
  country: 'Srbija',
  region: 'Sremski okrug, Pećinci, Obrež u Sremu',
  lat: 44.7271, lon: 19.9216,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bogdan Brukner 1959–1962',
  museum: ['Muzej Vojvodine, Novi Sad'],
  nfig: 25,
  desc: 'Sremsko naselje poznovinčanske faze, iskopavano u okviru šireg programa istraživanja neolita Vojvodine šezdesetih godina. Građa je u Muzeju Vojvodine i objavljena je zbirno, u okviru sinteze o neolitu Vojvodine, pa pojedinačni konteksti nalaza plastike nisu poznati. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor potesa Beletinci.',
  src: [
    'Brukner, B. 1962. Praistorijsko naselje na potesu Beletinci kod Obreža. Rad vojvođanskih muzeja 11',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Археолошки локалитет Белетинци, Обреж (запис 113074)'
  ]
}

);
