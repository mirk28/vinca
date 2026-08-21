/* VIN · Vinčanska kultura — Srbija, dopunski popis: Banat, Bačka i Srem.
 * Blok vin-700..vin-799.
 * Šema identifikatora i pravila unosa: js/data-vinca-srbija-podunavlje.js
 *
 * Vojvodina je u ovom bloku namerno tanka. Severno od Dunava vinčanski
 * horizont je po pravilu donji sloj višeslojnog nalazišta čiji je gornji deo
 * potiski ili kasniji, pa se u literaturi navodi kao pripadnost sloja a ne
 * kao „vinčansko naselje". Uneta su samo nalazišta za koja izvor izričito
 * kaže da imaju vinčanski horizont.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-701',
  name: 'Matejski brod',
  local: 'Матејски брод',
  culture: 'vin',
  phase: 'rana vinčanska faza i Vinča–Pločnik',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Srednjobanatski okrug, Novi Bečej, staro korito Malog Begeja',
  lat: 45.6504, lon: 20.1775,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Šandor Nađ 1949–1952; Radoslav Radišić 1962–1965 (Narodni muzej Zrenjanin)',
  museum: ['Narodni muzej Zrenjanin'],
  nfig: 0,
  desc: 'Višeslojno nalazište na obali nekadašnjeg korita Malog Begeja, upisano u centralni registar kao spomenik od velikog značaja. Na njemu se prati neprekinut razvoj naselja od starčevačke, preko ranovinčanske, do pozne protopotiske i potiske kulture — otuda mu i mesto u ovom katalogu: pokazuje kako se vinčanski horizont u Banatu javlja kao deo dužeg niza, a ne kao zasebno naselje. Broj objavljenih figurina nije naveden. Koordinata je preuzeta iz registra nepokretnih kulturnih dobara.',
  src: [
    'Нађ, Ш. 1954. Матејски брод — праисторијско насеље. Рад војвођанских музеја 3',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad',
    'Покрајински завод за заштиту споменика културе, централни регистар — Матејски брод'
  ]
},

{
  id: 'vin-702',
  name: 'Aradac',
  local: 'Арадац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Srednjobanatski okrug, grad Zrenjanin, dolina Begeja',
  lat: 45.3767, lon: 20.3008,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Dušan Karapandžić, iskopavanja i objava u Starinaru 1923; dokumentacija starih iskopavanja delom izgubljena',
  museum: ['Narodni muzej Zrenjanin'],
  nfig: 0,
  desc: 'Jedno od prvih banatskih nalazišta pouzdano datovanih u vinčansku kulturu — Karapandžić je 1923. objavio nalaze koji su omogućili to opredeljenje. Dokumentacija starih iskopavanja je delom izgubljena, pa se ni obim naselja ni broj figurina ne mogu utvrditi, a faza nije određena. Koordinata je centar naselja Aradca, ne položaj nalazišta.',
  src: [
    'Карапанџић, Д. 1923. Праисторијско налазиште у Арадцу. Старинар, нова серија 1',
    'Marinković, S. 2010. Neolitska naselja u srednjem Banatu. Zrenjanin: Narodni muzej Zrenjanin'
  ]
},

{
  id: 'vin-703',
  name: 'Jarkovac',
  local: 'Јарковац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Srednjobanatski okrug, Sečanj, južni Banat',
  lat: 45.2682, lon: 20.7643,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje i geofizičko snimanje; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Zrenjanin'],
  nfig: 0,
  desc: 'Naselje opasano sa četiri do šest koncentričnih rovova, konstatovanih geofizičkim snimanjem. U literaturi se opredeljuje u vinčansku kulturu sa jakim uticajem regionalne banatske grupe — kombinacija koja je za severni obod vinčanskog prostora pravilo, a ne izuzetak. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar naselja, ne položaj nalazišta.',
  src: [
    'Marinković, S. 2010. Neolitska naselja u srednjem Banatu. Zrenjanin: Narodni muzej Zrenjanin',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'vin-704',
  name: 'Vranin salaš — Pančevo',
  local: 'Вранин салаш — Панчево',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Pančevo, leva obala Tamiša',
  lat: 44.8718, lon: 20.6417,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje i sondiranje Narodnog muzeja Pančevo',
  museum: ['Narodni muzej Pančevo'],
  nfig: 0,
  desc: 'Vinčansko naselje kod Pančeva, objavljeno u Glasniku muzeja Banata kao zasebna celina. Zbirka je u pančevačkom muzeju, ali broj figurina nije objavljen i faza nije utvrđena. Koordinata je centar Pančeva, a nalazište leži na salašarskom potesu izvan grada.',
  src: [
    'Јовић, С. Врањин салаш — насеље винчанске културе код Панчева. Гласник Музеја Баната',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'vin-705',
  name: 'Preko Slatine — Omoljica',
  local: 'Преко Слатине — Омољица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Pančevo, alluvijalna ravan Slatine',
  lat: 44.7589, lon: 20.7341,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Sistematska istraživanja Narodnog muzeja Pančevo i Filozofskog fakulteta u Beogradu, 2004–2006.',
  museum: ['Narodni muzej Pančevo'],
  nfig: 0,
  desc: 'Naselje na izduženoj lesnoj gredi uz nekadašnji vodotok Slatine, na 81 m nadmorske visine. U najstarijem kulturnom sloju nađeni su ulomci starčevačke i vinčanske grnčarije; iznad njih leže kasnoantički i mlađi horizonti. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar Omoljice, a nalazište leži oko pet kilometara severoistočno od sela.',
  src: [
    'Народни музеј Панчево, извештаји о истраживањима локалитета Преко Слатине 2004–2006.',
    'Marinković, S. 2010. Neolitska naselja u srednjem Banatu. Zrenjanin: Narodni muzej Zrenjanin'
  ]
},

{
  id: 'vin-706',
  name: 'Jabuka',
  local: 'Јабука',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Pančevo, dolina Tamiša',
  lat: 44.9470, lon: 20.5950,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Pančevo'],
  nfig: 0,
  desc: 'U ataru Jabuke evidentirani su tragovi privremenog naseljavanja starčevačke i vinčanske kulture, uz mlađe badenske i halštatske horizonte. Izvor govori o privremenom a ne o stalnom naselju, pa je i tip nalazišta upisan po najbližoj raspoloživoj odrednici. Plastika nije poznata i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Marinković, S. 2010. Neolitska naselja u srednjem Banatu. Zrenjanin: Narodni muzej Zrenjanin',
    'Народни музеј Панчево, археолошка топографија јужног Баната'
  ]
},

{
  id: 'vin-707',
  name: 'Gradište — Iđoš',
  local: 'Градиште — Иђош',
  culture: 'vin',
  phase: 'rana vinčanska faza i mlađi vinčanski horizont',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Severnobanatski okrug, grad Kikinda, Iđoš u severnom Banatu',
  lat: 45.8541, lon: 20.3909,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Sistematska iskopavanja 1947–1949.',
  museum: ['Narodni muzej Kikinda'],
  nfig: 0,
  desc: 'Višeslojno nalazište sedam kilometara severozapadno od Kikinde, poznato pre svega po utvrđenju s kraja bronzanog i početka gvozdenog doba. Ostaci neolitskog naselja konstatovani su na najvišoj tački: stariji sloj daje starčevačku i ranovinčansku keramiku, mlađi vinčansku. Plastika nije objavljena i broj primeraka nije poznat. Koordinata je iz registra nepokretnih kulturnih dobara, gde je nalazište upisano kao dobro od velikog značaja.',
  src: [
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Археолошки локалитет „Градиште", Иђош (запис 116788)',
    'Благојевић, М. 1998. Градиште — Иђош. У: Споменичко наслеђе Србије, непокретна културна добра од изузетног и великог значаја. Београд, 25',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'vin-708',
  name: 'Klisa',
  local: 'Клиса',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobački okrug, grad Novi Sad, leva obala Dunava',
  lat: 45.2903, lon: 19.8353,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Zaštitna istraživanja pri gradnji; neolitski horizont nije zasebno objavljen',
  museum: ['Muzej Vojvodine, Novi Sad'],
  nfig: 0,
  desc: 'Neolitski horizont u novosadskoj Klisi, u literaturi opredeljen u vinčansku kulturu. Nalazište je danas pod gradskom izgradnjom i nije zasebno objavljeno; plastika nije poznata i faza nije utvrđena. Koordinata je centar gradske četvrti, ne položaj nalazišta.',
  src: [
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad',
    'Покрајински завод за заштиту споменика културе Нови Сад, локални регистар'
  ]
},

{
  id: 'vin-709',
  name: 'Boljevci',
  local: 'Бољевци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Surčin, Srem, leva obala Save',
  lat: 44.7220, lon: 20.2202,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; predmeti prikupljeni u ataru sela',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'U ataru Boljevaca prikupljeni su predmeti po kojima se najstarije naseljavanje vezuje za vinčansku kulturu. Reč je o površinskim nalazima, ne o istraženom naselju: obim i faza nisu utvrđeni, plastika nije poznata. Koordinata je centar sela.',
  src: [
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet',
    'Todorović, J. 1981. Praistorijska nalazišta na teritoriji Beograda. Godišnjak grada Beograda 28'
  ]
},

{
  id: 'vin-710',
  name: 'Gardoš — Zemun',
  local: 'Гардош — Земун',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Zemun, lesna uzvišica nad Dunavom',
  lat: 44.8458, lon: 20.4052,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zaštitna istraživanja Muzeja grada Beograda na zemunskim uzvišicama; neolitski sloj nije zasebno objavljen',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Na zemunskim lesnim uzvišicama utvrđeno je naseljavanje već u vreme starčevačke i vinčanske kulture. Neolitski sloj je poznat iz zaštitnih istraživanja pod kasnijom gradskom izgradnjom i nije zasebno objavljen; plastika nije poznata i faza nije utvrđena. Koordinata je sama uzvišica Gardoš.',
  src: [
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet',
    'Todorović, J. 1981. Praistorijska nalazišta na teritoriji Beograda. Godišnjak grada Beograda 28'
  ]
},

{
  id: 'vin-711',
  name: 'Abraševićeva ulica br. 30',
  local: 'Абрашевићева улица бр. 30',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.121192, lon: 21.306082,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Abraševićeva ulica br. 30, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.3, p. 209'
  ]
},

{
  id: 'vin-712',
  name: 'Cerovica',
  local: 'Церовица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 44.950948, lon: 21.361664,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Cerovica, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.2, p. 124'
  ]
},

{
  id: 'vin-713',
  name: 'Đakov vrh',
  local: 'Ђаков врх',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.135674, lon: 21.335665,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Đakov vrh, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.5, p. 146'
  ]
},

{
  id: 'vin-714',
  name: 'Galgenklinge',
  local: 'Галгенклинге',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.100185, lon: 21.349095,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Galgenklinge, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.8, p. 214'
  ]
},

{
  id: 'vin-715',
  name: 'Kanal Mesić / Vašarište',
  local: 'Канал Месић / Вашариште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.128673, lon: 21.284949,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Kanal Mesić / Vašarište, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.7, p. 151'
  ]
},

{
  id: 'vin-716',
  name: 'Kozluk',
  local: 'Козлук',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.139407, lon: 21.339515,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Kozluk, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.8, p. 161'
  ]
},

{
  id: 'vin-717',
  name: 'Lokalitet At (1 i 2)',
  local: 'Локалитет Ат (1 и 2)',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.134802, lon: 21.281825,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Lokalitet At (1 i 2), sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.1, p. 109',
    'Булатовић, А., Капуран, А. и Јањић, Г., Неготин: културна стратиграфија праисторијских локалитета Неготинске Крајине, Археолошка грађа Србије'
  ]
},

{
  id: 'vin-718',
  name: 'Magarčevo brdo',
  local: 'Магарчево брдо',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.109482, lon: 21.343647,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Magarčevo brdo, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.7, p. 213'
  ]
},

{
  id: 'vin-719',
  name: 'Majdan',
  local: 'Мајдан',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.157818, lon: 21.376088,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Majdan, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.2, p. 208'
  ]
},

{
  id: 'vin-720',
  name: 'Maršala Tita 44',
  local: 'Маршала Тита 44',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.106656, lon: 21.241658,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Maršala Tita 44, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.10, p. 168'
  ]
},

{
  id: 'vin-721',
  name: 'Mršave livade',
  local: 'Мршаве ливаде',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.069696, lon: 21.283779,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Mršave livade, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.11, p. 218'
  ]
},

{
  id: 'vin-722',
  name: 'Nemački senjak',
  local: 'Немачки сењак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.101774, lon: 21.289403,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Nemački senjak, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.6, p. 212'
  ]
},

{
  id: 'vin-723',
  name: 'Pavliš Beluca',
  local: 'Павлиш Белуца',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.110361, lon: 21.247191,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Pavliš Beluca, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.10, p. 168'
  ]
},

{
  id: 'vin-724',
  name: 'Potporanjska granica',
  local: 'Потпорањска граница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.017185, lon: 21.285258,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Potporanjska granica, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.13, p. 185'
  ]
},

{
  id: 'vin-725',
  name: 'Ritine',
  local: 'Ритине',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.116902, lon: 21.235993,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Ritine, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.5, p. 211'
  ]
},

{
  id: 'vin-726',
  name: 'Slatina',
  local: 'Слатина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.135976, lon: 21.244936,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Slatina, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.4, p. 210',
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'vin-727',
  name: 'Stari Ludoš',
  local: 'Стари Лудош',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.176575, lon: 21.354372,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Stari Ludoš, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.15, p. 194'
  ]
},

{
  id: 'vin-728',
  name: 'Utrine',
  local: 'Утрине',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.207163, lon: 21.300952,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Utrine, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture. Izvor navodi fazu: Vinča C.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.17, p. 199'
  ]
},

{
  id: 'vin-729',
  name: 'Vršački put',
  local: 'Вршачки пут',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac',
  lat: 45.036371, lon: 21.203897,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod Vršački put, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.12, p. 220'
  ]
},

{
  id: 'vin-730',
  name: 'Selište — Banatska Subotica',
  local: 'Селиште — Банатска Суботица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Banatska Subotica',
  lat: 44.974659, lon: 21.338351,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Selište, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.19, p. 204'
  ]
},

{
  id: 'vin-731',
  name: 'Vinogradi — Banatska Subotica',
  local: 'Виногради — Банатска Суботица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Banatska Subotica',
  lat: 44.933001, lon: 21.34035,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Vinogradi, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.20, p. 206'
  ]
},

{
  id: 'vin-732',
  name: 'Carina — Crvena Crkva',
  local: 'Царина — Црвена Црква',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Crvena Crkva',
  lat: 44.891918, lon: 21.356963,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Carina, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.3, p. 133'
  ]
},

{
  id: 'vin-733',
  name: 'Dolić — Crvena Crkva',
  local: 'Долић — Црвена Црква',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Crvena Crkva',
  lat: 44.916233, lon: 21.362726,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Dolić, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.4, p. 143'
  ]
},

{
  id: 'vin-734',
  name: 'Kudeljište — Dobričevo',
  local: 'Кудељиште — Добричево',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Dobričevo',
  lat: 44.993127, lon: 21.351451,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Kudeljište, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.6, p. 148'
  ]
},

{
  id: 'vin-735',
  name: 'Livade — Jasenovo',
  local: 'Ливаде — Јасеново',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Jasenovo',
  lat: 44.945407, lon: 21.311256,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Livade, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.13, p. 221'
  ]
},

{
  id: 'vin-736',
  name: 'Überland (Široka Bara) — Jasenovo',
  local: 'Überland (Широка Бара) — Јасеново',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Jasenovo',
  lat: 44.948731, lon: 21.317004,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Überland (Široka Bara), sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.14, p. 222'
  ]
},

{
  id: 'vin-737',
  name: 'Poštanske zemlje — Markovac',
  local: 'Поштанске земље — Марковац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Markovac',
  lat: 45.154688, lon: 21.461306,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Poštanske zemlje, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.9, p. 166'
  ]
},

{
  id: 'vin-738',
  name: 'ul. Maršala Tita — Plandište',
  local: 'ул. Маршала Тита — Пландиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Plandište',
  lat: 45.229718, lon: 21.122599,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu ul. Maršala Tita, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.11, p. 171'
  ]
},

{
  id: 'vin-739',
  name: 'Crveni bunar — Selište',
  local: 'Црвени бунар — Селиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Selište',
  lat: 45.18032, lon: 21.293785,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Crveni bunar, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.14, p. 191'
  ]
},

{
  id: 'vin-740',
  name: 'Vinogradi — Vatin',
  local: 'Виногради — Ватин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Vatin',
  lat: 45.23384, lon: 21.21924,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Vinogradi, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.2.1, p. 207'
  ]
},

{
  id: 'vin-741',
  name: 'Kruščica — Veliko Središte',
  local: 'Крушчица — Велико Средиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Veliko Središte',
  lat: 45.193424, lon: 21.374731,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Kruščica, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Marić, M. 2016, Geografski informacioni sistemi u istraživanju naselja vinčanske kulture: modelovanje predvidljivosti, PhD thesis, University of Belgrade, Faculty of Philosophy, ch. 5.4, entry 5.4.1.18, p. 201'
  ]
},

{
  id: 'vin-742',
  name: 'Trnovača — Baranda',
  local: 'Трновача — Баранда',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Vršac, Baranda',
  lat: 45.08459, lon: 20.44264,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Baranda, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Baranda, ne položaj samog nalazišta.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'vin-743',
  name: 'Mala Strana — Laćarak',
  local: 'Мала Страна — Лаћарак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Sremski okrug, grad Sremska Mitrovica, Laćarak',
  lat: 44.99703, lon: 19.56987,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Laćarak, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Laćarak, ne položaj samog nalazišta.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},
);
