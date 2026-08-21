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
}

);
