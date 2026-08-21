/* ZBIRKE · muzejske zbirke bez dokumentovanog nalazišta
 *
 * Ovi zapisi nisu nalazišta i zato imaju `sitetype: 'zbirka'` i isprekidan
 * marker. Postoje zbog jedne nelagodne činjenice: za veliki deo najlepših
 * predmeta evropskog neolita zna se samo u kojoj su vitrini, a ne odakle su
 * iskopani. Stara iskopavanja nisu vodila terenske dnevnike, a stariji muzejski
 * inventari upisuju kulturu bez lokaliteta.
 *
 * Takav predmet ima dva puta pred sobom. Može se pripisati „najverovatnijem"
 * nalazištu, i tada karta laže tvrdeći položaj koji nije dokumentovan. Ili
 * stoji na koordinati muzeja koji ga čuva, gde je tvrdnja tačna: ovo je jedino
 * mesto gde se predmet zaista nalazi. Ovaj katalog bira drugo.
 *
 * Koordinata je zgrada muzeja. `nfig` je 0, jer zbirka nema objavljen broj
 * figurina „sa nalazišta" — ona nije nalazište.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'zbr-001',
  name: 'Muzej cucutenske eneolitske umetnosti, Piatra Neamț',
  local: 'Muzeul de Artă Eneolitică Cucuteni',
  culture: 'cuc',
  phase: 'Cucuteni A–B, predmeti bez zabeleženog nalazišta',
  from: -5050, to: -3500,
  country: 'Rumunija',
  region: 'Županija Neamț, Piatra Neamț — zgrada muzeja',
  lat: 46.9278, lon: 26.3703,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — zbirka otvorena 2005. iz fondova Muzeja istorije i arheologije u Piatra Neamțu',
  museum: ['Muzej cucutenske eneolitske umetnosti, Piatra Neamț'],
  nfig: 0,
  desc: 'Jedini muzej u Evropi posvećen samo jednoj neolitskoj kulturi. Postavka drži nekoliko stotina predmeta iz županije Neamț, ali legenda uz veliki deo njih navodi samo kulturu i period, bez lokaliteta — jer su predmeti u fond ulazili tokom celog dvadesetog veka, iz iskopavanja različite dokumentovanosti. Ovde stoje ti predmeti. Oni kojima je nalazište zabeleženo (Târpești, Frumușica, Ghelăiești, Trușești, Isaiia) vode se kod svojih nalazišta, ne ovde.',
  descEn: 'The only museum in Europe devoted to a single Neolithic culture. The display holds several hundred objects from Neamț County, but the label for a large share of them gives only culture and period, without a locality — because objects entered the collection throughout the twentieth century, from excavations of uneven documentation. Those objects stand here. Those for which the site is recorded (Târpești, Frumușica, Ghelăiești, Trușești, Isaiia) are listed with their sites, not here.',
  src: [
    'Monah, D. i dr. 2003. Poduri-Dealul Ghindaru. O Troie în Subcarpații Moldovei. Piatra Neamț',
    'Postavka Muzeja cucutenske eneolitske umetnosti, Piatra Neamț'
  ],
  wiki: 'https://ro.wikipedia.org/wiki/Muzeul_de_Artă_Eneolitică_Cucuteni'
},

{
  id: 'zbr-002',
  name: 'Gumelnițka i bojanska zbirka, Piatra Neamț',
  culture: 'kar',
  phase: 'Gumelnița A–B i Boian, predmeti bez zabeleženog nalazišta',
  from: -4700, to: -3900,
  country: 'Rumunija',
  region: 'Županija Neamț, Piatra Neamț — zgrada muzeja',
  lat: 46.9271, lon: 26.3716,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — komparativni deo postavke u Piatra Neamțu',
  museum: ['Muzej cucutenske eneolitske umetnosti, Piatra Neamț'],
  nfig: 0,
  desc: 'Muzej u Piatra Neamțu drži i komparativni niz iz gumelnițke i bojanske kulture, da bi se cucutenska plastika videla uz onu iz južne Rumunije. Ti predmeti nemaju zabeleženo nalazište i zato ne mogu stajati na telovima Dunava. Zapis je odvojen od cucutenskog jer je kultura druga, pa filter po kulturi ostaje ispravan iako je zgrada ista.',
  descEn: 'The museum in Piatra Neamț also holds a comparative series from the Gumelnița and Boian cultures, so that Cucuteni plastic art can be seen beside that of southern Romania. Those objects have no recorded findspot and therefore cannot stand on the Danube tells. The record is separated from the Cucuteni one because the culture is different, so the culture filter remains correct even though the building is the same.',
  src: [
    'Postavka Muzeja cucutenske eneolitske umetnosti, Piatra Neamț — komparativni niz'
  ]
},

{
  id: 'zbr-003',
  name: 'Nacionalni muzej istorije Moldavije, Kišinjev',
  local: 'Muzeul Național de Istorie a Moldovei',
  culture: 'cuc',
  phase: 'Cucuteni–Tripolje, predmeti bez zabeleženog nalazišta',
  from: -5050, to: -3500,
  country: 'Moldavija',
  region: 'Kišinjev — zgrada muzeja',
  lat: 47.0244, lon: 28.8317,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — muzejski fond',
  museum: ['Nacionalni muzej istorije Moldavije, Kišinjev'],
  nfig: 0,
  desc: 'Središnja zbirka cucutensko-tripoljskog materijala u Moldaviji, u zemlji kroz koju prolazi geografsko središte cele kulture. Snimci iz postavke navode kulturu i period, retko lokalitet, pa predmeti ulaze kao zapisi zbirke. Za katalog je važno što pokazuje moldavski deo kulture, koji je između rumunskog Cucutenija i ukrajinskog Tripolja često nevidljiv.',
  descEn: 'The central collection of Cucuteni–Tripolye material in Moldova, in the country through which the geographical centre of the whole culture runs. Photographs from the display give culture and period, rarely a locality, so the objects enter as collection records. For the catalogue it matters that it shows the Moldovan part of the culture, which between Romanian Cucuteni and Ukrainian Tripolye is often invisible.',
  src: [
    'Dergačev, V. 1980. Pamjatniki pozdnego Tripolja. Kišinjev: Štiinca',
    'Postavka Nacionalnog muzeja istorije Moldavije, Kišinjev'
  ],
  wiki: 'https://ro.wikipedia.org/wiki/Muzeul_Național_de_Istorie_a_Moldovei'
},

{
  id: 'zbr-004',
  name: 'Prirodnjački muzej u Beču — cucutenska zbirka',
  local: 'Naturhistorisches Museum Wien',
  culture: 'cuc',
  phase: 'Cucuteni A–B, predmeti bez zabeleženog nalazišta',
  from: -5050, to: -3500,
  country: 'Austrija',
  region: 'Beč — Prirodnjački muzej, praistorijsko odeljenje',
  lat: 48.2053, lon: 16.3597,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — fond nastao otkupima i razmenama u austrougarskom periodu',
  museum: ['Naturhistorisches Museum, Beč'],
  nfig: 0,
  desc: 'Bečki Prirodnjački muzej je za balkanski neolit posebna adresa: njegovo praistorijsko odeljenje je u austrougarskom periodu primalo materijal sa celog jugoistoka Evrope, uključujući butmirske i cucutenske predmete. Zato deo najstarije objavljene plastike ovog kruga danas stoji u Beču, često bez lokaliteta jer je u fond ulazio otkupom a ne iskopavanjem. Zapis stoji u Beču zato što tvrdnja o mestu tako ostaje istinita.',
  descEn: 'The Natural History Museum in Vienna is a special address for the Balkan Neolithic: in the Austro-Hungarian period its prehistoric department received material from all of south-eastern Europe, including Butmir and Cucuteni objects. Part of the earliest published plastic art of this circle therefore now stands in Vienna, often without a locality because it entered the collection by purchase rather than excavation. The record stands in Vienna because the claim about place thus remains true.',
  src: [
    'Hoernes, M. 1898. Urgeschichte der bildenden Kunst in Europa. Wien',
    'Postavka Naturhistorisches Museum Wien, praistorijsko odeljenje'
  ],
  wiki: 'https://de.wikipedia.org/wiki/Naturhistorisches_Museum_Wien'
},

{
  id: 'zbr-005',
  name: 'Zbirka Platar, Kijev',
  local: 'Колекція Платар',
  culture: 'cuc',
  phase: 'Tripolje B–C, predmeti bez zabeleženog nalazišta',
  from: -5050, to: -3500,
  country: 'Ukrajina',
  region: 'Kijev — privatna zbirka, izlagana u zemlji i inostranstvu',
  lat: 50.4501, lon: 30.5234,
  conf: 'srednja',
  sitetype: 'zbirka',
  digs: 'nije nalazište — privatna zbirka, poreklo predmeta nije objavljeno po nalazištima',
  museum: ['Zbirka Platar, Kijev'],
  nfig: 0,
  desc: 'Velika ukrajinska privatna zbirka tripoljskog materijala, poznata po modelima kuća i po gostovanjima u inostranstvu, među njima izložbi u Narodnom muzeju u Varšavi 2008. Poreklo predmeta nije objavljeno po nalazištima, što je za privatne zbirke pravilo a ne izuzetak, pa zapis stoji u Kijevu i ne pripisuje nijednom naselju. Ubikacija je označena kao približna zato što zbirka nije vezana za jednu zgradu.',
  descEn: 'A large Ukrainian private collection of Tripolye material, known for house models and for exhibitions abroad, among them one at the National Museum in Warsaw in 2008. The provenance of the objects is not published by site, which for private collections is the rule rather than the exception, so the record stands in Kyiv and is ascribed to no settlement. The location is marked as approximate because the collection is not tied to a single building.',
  src: [
    'Videiko, M. 2004. Trypilska civilizacija. Kijev',
    'Katalog izložbe „Ukraine to the world. Treasures of Ukraine from the Platar collection", Narodni muzej u Varšavi, 2008'
  ]
},

{
  id: 'zbr-006',
  name: 'Nacionalni muzej istorije Rumunije, Bukurešt',
  local: 'Muzeul Național de Istorie a României',
  culture: 'kar',
  phase: 'Gumelnița, predmeti bez zabeleženog nalazišta',
  from: -4700, to: -3900,
  country: 'Rumunija',
  region: 'Bukurešt, Kalea Viktorijej — zgrada muzeja, riznica',
  lat: 44.4318, lon: 26.0987,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — središnji muzejski fond Rumunije',
  museum: ['Muzeul Național de Istorie a României, Bucureşti'],
  nfig: 0,
  desc: 'Središnji rumunski muzej drži najveći deo gumelnicke plastike iz starih iskopavanja i izlaže je u riznici, u nizu koji ide od neolita do srednjeg veka. Deo predmeta u postavci nosi samo oznaku kulture, jer je u fond ušao pre nego što je zapisivanje nalazišta postalo obavezno. Predmeti kojima je nalazište zabeleženo — Olteniţa, Sultana, Căscioarele — vode se kod svojih nalazišta, ne ovde.',
  descEn: 'The central Romanian museum holds the largest share of Gumelnița plastic art from older excavations and displays it in the treasury, in a sequence from the Neolithic to the Middle Ages. Part of the objects in the display carry only a culture label, because they entered the collection before recording the findspot became obligatory. Objects for which the site is recorded — Olteniţa, Sultana, Căscioarele — are listed with their sites, not here.',
  src: [
    'Katalog izložbe „Aurul și argintul antic al României", Muzeul Național de Istorie a României',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ],
  wiki: 'https://ro.wikipedia.org/wiki/Muzeul_Național_de_Istorie_a_României'
},

{
  id: 'zbr-007',
  name: 'Muzej grada Bukurešta — palata Șuțu',
  local: 'Muzeul Municipiului Bucureşti — Palatul Șuțu',
  culture: 'kar',
  phase: 'Gumelnița, predmeti bez zabeleženog nalazišta',
  from: -4700, to: -3900,
  country: 'Rumunija',
  region: 'Bukurešt, Univerzitetski trg — palata Șuțu',
  lat: 44.4322, lon: 26.1030,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — fond iz Rosetijevih iskopavanja okoline Bukurešta, 1930-e',
  museum: ['Muzeul Municipiului Bucureşti — palata Șuțu'],
  nfig: 0,
  desc: 'Zbirka koju je stvorio Dinu Rosetti iskopavajući telove oko Bukurešta tridesetih godina. Većina njenih predmeta ima zabeleženo nalazište i zato u ovoj bazi stoji kod Vidre (v. kar-013) ili Măgura Jilavei (v. kar-022). Ovaj zapis nosi ono što je ostalo bez lokaliteta — pre svega glineni oltar iz gumelnicke postavke, koji je u muzejskoj legendi opisan samo kao kultni predmet te kulture.',
  descEn: 'The collection created by Dinu Rosetti while excavating tells around Bucharest in the 1930s. Most of its objects have a recorded findspot and therefore stand in this database with Vidra (see kar-013) or Măgura Jilavei (see kar-022). This record carries what remains without a locality — above all a clay altar from the Gumelnița display, which in the museum label is described only as a cult object of that culture.',
  src: [
    'Rosetti, D. V. 1934. Săpăturile de la Vidra. Bucureşti',
    'Postavka Muzeja grada Bukurešta, palata Șuțu'
  ]
},

{
  id: 'zbr-008',
  name: 'Istorijski muzej Nova Zagora',
  local: 'Исторически музей Нова Загора',
  culture: 'kar',
  phase: 'Karanovo I–VI, predmeti bez zabeleženog nalazišta',
  from: -4700, to: -3900,
  country: 'Bugarska',
  region: 'Oblast Sliven, Nova Zagora — zgrada muzeja',
  lat: 42.4925, lon: 26.0136,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — muzejski fond opštine u kojoj se nalazi tel Karanovo',
  museum: ['Istoričeski muzej Nova Zagora'],
  nfig: 0,
  desc: 'Muzej opštine u kojoj stoji tel Karanovo (v. kar-001) i najbliža adresa na kojoj se materijal tog niza vidi. Postavka drži veliku vitrinu kultne plastike — oltare na četiri noge, stočiće, pločaste i antropomorfne figurine od kamena, kosti i gline — ali legenda navodi samo epohu, ne i nalazište, pa predmeti ne mogu stajati na telu. Zapis je zato u gradu, pet kilometara od tela, i to je jedina tvrdnja o mestu koja je za njih dokumentovana.',
  descEn: 'The museum of the municipality in which the Karanovo tell stands (see kar-001) and the nearest address at which material of that sequence can be seen. The display holds a large case of cult plastic art — four-legged altars, little tables, tablet-like and anthropomorphic figurines of stone, bone and clay — but the label gives only the epoch, not the site, so the objects cannot stand on the tell. The record is therefore in the town, five kilometres from the tell, and that is the only documented claim about place for them.',
  src: [
    'Postavka Istorijskog muzeja u Novoj Zagori',
    'Todorova, H. 1986. Kamenno-mednata epoha v Bălgarija. Sofija'
  ]
},

{
  id: 'zbr-009',
  name: 'Muzej gumelnicke civilizacije, Olteniţa',
  local: 'Muzeul Civilizației Gumelnița',
  culture: 'kar',
  phase: 'Gumelnița A–B, predmeti bez zabeleženog nalazišta',
  from: -4700, to: -3900,
  country: 'Rumunija',
  region: 'Județ Călărași, Olteniţa — zgrada muzeja',
  lat: 44.0869, lon: 26.6383,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — muzej osnovan 1957. uz iskopavanja tipskog nalazišta',
  museum: ['Muzeul Civilizaţiei Gumelniţa, Olteniţa'],
  nfig: 0,
  desc: 'Muzej posvećen gumelnickoj kulturi, u gradu uz koji stoji njeno tipsko nalazište (v. kar-012). Marker mu je namerno na dva kilometra od tela: deo postavke potiče iz otkupa i iz starih terenskih obilazaka Mostištenske doline i nosi samo oznaku kulture. Predmeti sa zabeleženim nalazištem — Sultana, Sărulești — vode se kod svojih nalazišta.',
  descEn: 'A museum devoted to the Gumelnița culture, in the town beside its type site (see kar-012). Its marker is deliberately two kilometres from the tell: part of the display comes from purchases and from older field rounds of the Mostiștea valley and carries only a culture label. Objects with a recorded findspot — Sultana, Sărulești — are listed with their sites.',
  src: [
    'Șerbănescu, D. 2002. Muzeul Civilizației Gumelnița — ghid. Olteniţa',
    'Comșa, E. 1995. Figurinele antropomorfe din epoca neolitică pe teritoriul României. Bucureşti'
  ]
},

{
  id: 'zbr-010',
  name: 'Muzej Kosova, Priština',
  local: 'Muzeu i Kosovës',
  culture: 'vin',
  phase: 'Vinča B–D, predmeti bez zabeleženog nalazišta',
  from: -5400, to: -4500,
  country: 'Kosovo',
  region: 'Priština — zgrada muzeja',
  lat: 42.6640, lon: 21.1638,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — središnji muzejski fond',
  museum: ['Muzej Kosova, Priština'],
  nfig: 0,
  desc: 'Muzej drži materijal sa kosovskih vinčanskih naselja, pre svega sa Predionice i Tjerrtore u samoj Prištini (v. vin-201). Deo postavke, međutim, nosi samo oznaku kulture: fond je razdvajan i seljen 1998–1999. i ponovo popisivan, pa za niz predmeta vezа sa lokalitetom više nije objavljena. Ti predmeti stoje ovde umesto da im se nalazište pogađa.',
  descEn: 'The museum holds material from Kosovo Vinča settlements, above all from Predionica and Tjerrtorja in Priština itself (see vin-201). Part of the display, however, carries only a culture label: the collection was split and moved in 1998–1999 and inventoried again, so for a series of objects the link to a locality is no longer published. Those objects stand here instead of having their site guessed.',
  src: [
    'Galović, R. 1959. Predionica — neolitsko naselje kod Prištine. Priština: Muzej Kosova i Metohije',
    'Postavka Muzeja Kosova, arheološko odeljenje'
  ],
  wiki: 'https://sq.wikipedia.org/wiki/Muzeu_i_Kosovës'
},

{
  id: 'zbr-011',
  name: 'Muzej grada Novog Sada, Petrovaradin',
  culture: 'vin',
  phase: 'Vinča B–D, predmeti bez zabeleženog nalazišta',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Južnobački okrug, Petrovaradinska tvrđava',
  lat: 45.2477, lon: 19.8636,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — muzejski fond',
  museum: ['Muzej grada Novog Sada'],
  nfig: 0,
  desc: 'Postavka u Petrovaradinskoj tvrđavi izlaže vinčanski materijal iz okoline grada — figurine, zdele i jednu zdelu sa školjkama roda Unio, koja pokazuje šta se u tim posudama zaista nalazilo. Legenda navodi kulturu i period, bez lokaliteta, pa predmeti ulaze kao zapisi zbirke.',
  descEn: 'The display in the Petrovaradin Fortress exhibits Vinča material from the city\'s surroundings — figurines, bowls and one bowl with shells of the genus Unio, which shows what was actually in those vessels. The label gives culture and period, without a locality, so the objects enter as collection records.',
  src: [
    'Postavka Muzeja grada Novog Sada, arheološka zbirka',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'zbr-012',
  name: 'Zavičajni muzej u Jagodini',
  culture: 'vin',
  phase: 'Vinča B–D, predmeti bez zabeleženog nalazišta',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pomoravski okrug, Jagodina — zgrada muzeja',
  lat: 43.9772, lon: 21.2612,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — muzejski fond srednjeg Pomoravlja',
  museum: ['Zavičajni muzej u Jagodini'],
  nfig: 0,
  desc: 'Muzej srednjeg Pomoravlja, kraja u kome su Supska, Drenovac i Medvednjak. Neolitski deo postavke drži keramiku i dve ukrašene glinene ploče sa urezanim geometrijskim ornamentom, ali bez navedenog lokaliteta, pa predmeti stoje u zbirci a ne na nalazištima.',
  descEn: 'The museum of the middle Morava region, the area of Supska, Drenovac and Medvednjak. The Neolithic part of the display holds pottery and two decorated clay plaques with incised geometric ornament, but without a stated locality, so the objects stand in the collection rather than at the sites.',
  src: [
    'Postavka Zavičajnog muzeja u Jagodini, arheološko odeljenje',
    'Stalio, B. 1972. Naselje i stan neolitskog perioda. Beograd: Narodni muzej'
  ]
},

{
  id: 'zbr-013',
  name: 'Narodni muzej Toplice, Prokuplje',
  culture: 'vin',
  phase: 'Vinča B2–C, predmeti bez zabeleženog nalazišta',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Toplički okrug, Prokuplje — zgrada muzeja',
  lat: 43.2340, lon: 21.5878,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — muzejski fond doline Toplice',
  museum: ['Narodni muzej Toplice, Prokuplje'],
  nfig: 0,
  desc: 'Muzej koji čuva materijal sa Pločnika (v. vin-002) i sa manjih naselja doline Toplice. Ovde stoje predmeti iz njegove digitalizovane arheološke zbirke koji imaju inventarski broj ali ne i objavljen lokalitet: glave figurina, figurine životinja i sitna plastika. Pločnik je najverovatniji izvor većine, ali „najverovatnije" nije dokumentacija, pa se ne pripisuje. Predmeti kojima muzejski opis navodi Pločnik vode se kod nalazišta.',
  descEn: 'The museum that keeps material from Pločnik (see vin-002) and from smaller settlements of the Toplica valley. Here stand objects from its digitised archaeological collection that have an inventory number but no published locality: figurine heads, animal figurines and small plastic art. Pločnik is the most likely source of most of them, but “most likely” is not documentation, so they are not ascribed. Objects for which the museum description names Pločnik are listed with the site.',
  src: [
    'Kuzmanović-Cvetković, J. 1998. Pločnik — naselje vinčanske kulture. Prokuplje',
    'Digitalizovana arheološka zbirka Narodnog muzeja Toplice'
  ]
},

{
  id: 'zbr-014',
  name: 'Muzej umetnosti u Klivlendu — vinčanske figurine',
  local: 'Cleveland Museum of Art',
  culture: 'vin',
  phase: 'Vinča B–C, predmeti bez zabeleženog nalazišta',
  from: -5400, to: -4500,
  country: 'Sjedinjene Države',
  region: 'Ohajo, Klivlend — zgrada muzeja',
  lat: 41.5085, lon: -81.6120,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — otkup 2000, poreklo po nalazištu nije objavljeno',
  museum: ['Cleveland Museum of Art'],
  nfig: 0,
  desc: 'Dve figurine koje muzejski katalog vodi samo kao „Vinca Idol, Serbia". Zapis je ovde, a ne u Srbiji, zato što je to jedina dokumentovana tvrdnja o njihovom mestu; marker daleko od Balkana je posledica te tačnosti, ne greška. Za katalog su važne jer je muzej svoje snimke objavio u javnom dobru, pa su to dve od najkvalitetnijih fotografija vinčanske plastike koje slobodno postoje.',
  descEn: 'Two figurines that the museum catalogue lists only as “Vinca Idol, Serbia”. The record is here, not in Serbia, because that is the only documented claim about their place; a marker far from the Balkans is a consequence of that accuracy, not an error. For the catalogue they matter because the museum published its photographs in the public domain, so these are two of the highest-quality photographs of Vinča plastic art that freely exist.',
  src: [
    'Cleveland Museum of Art, inv. 2000.201 i 2000.202, otvorena zbirka',
    'Gimbutas, M. 1974. The Gods and Goddesses of Old Europe. London: Thames and Hudson'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Cleveland_Museum_of_Art'
},

{
  id: 'zbr-015',
  name: 'Arheološki muzej u Varni — hamangijska plastika',
  local: 'Regionalen arheologičeski muzej Varna',
  culture: 'ham',
  phase: 'Hamangia III–IV, predmeti bez zabeleženog nalazišta',
  from: -5250, to: -4200,
  country: 'Bugarska',
  region: 'Varnenska oblast, Varna — zgrada muzeja',
  lat: 43.2088, lon: 27.9166,
  conf: 'visoka',
  sitetype: 'zbirka',
  digs: 'nije nalazište — muzejski fond Varnenskog zaliva',
  museum: ['Regionalen arheologičeski muzej Varna'],
  nfig: 0,
  desc: 'Muzej varnenske nekropole čuva i hamangijski materijal starijih iskopavanja i nalaza iz Varnenskog jezera, kome legenda navodi kulturu i period ali ne i naselje. Tu spada i glava u prirodnoj veličini izvučena sa potopljenog dna jezera — jedan od najneobičnijih predmeta celog kruga, jer je hamangijska plastika inače sitna i grobna. Nalazišta na dnu jezera postoje i poznata su, ali koje je od njih dalo ovu glavu nije objavljeno.',
  descEn: 'The museum of the Varna necropolis also holds Hamangia material from older excavations and from finds in Lake Varna, for which the label gives culture and period but not the settlement. That includes a life-size head raised from the flooded lake bed — one of the most unusual objects of the entire circle, because Hamangia plastic art is otherwise small and funerary. Sites on the lake bed exist and are known, but which of them yielded this head has not been published.',
  src: [
    'Todorova, H. 2002. Durankulak II. Die prähistorischen Gräberfelder. Sofia',
    'Postavka Regionalnog arheološkog muzeja u Varni'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Varna_Archaeological_Museum'
}

);
