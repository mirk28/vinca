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
  src: [
    'Todorova, H. 2002. Durankulak II. Die prähistorischen Gräberfelder. Sofia',
    'Postavka Regionalnog arheološkog muzeja u Varni'
  ],
  wiki: 'https://en.wikipedia.org/wiki/Varna_Archaeological_Museum'
}

);
