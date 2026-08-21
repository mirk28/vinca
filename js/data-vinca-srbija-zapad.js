/* VIN · Vinčanska kultura — Srbija, dopunski popis: Mačva, Podrinje, Kolubara,
 * Tamnava i Zlatibor. Blok vin-800..vin-899.
 * Šema identifikatora i pravila unosa: js/data-vinca-srbija-podunavlje.js
 *
 * Blok je mali i to je nalaz, ne propust. Zapadna Srbija nema ni sistematsko
 * rekognosciranje ni objavljene regionalne preglede kakve imaju Pomoravlje i
 * Leskovačka kotlina, pa je ono što se ovde zna gotovo isključivo posledica
 * zaštitnih iskopavanja pred rudarske i infrastrukturne radove.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-801',
  name: 'Štitar',
  local: 'Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Mačva',
  lat: 44.7905, lon: 19.5936,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Šabac; bez sistematskih iskopavanja',
  museum: ['Narodni muzej Šabac'],
  nfig: 0,
  desc: 'Na mestu današnjeg Štitara evidentirana su dva naselja vinčanske kulture. Poznata su iz rekognosciranja, bez iskopavanja i bez objavljene plastike; faza nije utvrđena, a razdvojeni položaji dva naselja nisu objavljeni, pa oba stoje iza jednog zapisa. Koordinata je centar sela.',
  src: [
    'Trbuhović, V. i Vasiljević, M. 1983. Najstarije zemljoradničke kulture u Podrinju. Šabac: Narodni muzej Šabac',
    'Народни музеј Шабац, археолошка топографија Мачве'
  ]
},

{
  id: 'vin-802',
  name: 'Grad—Grnčarac — Jalovik',
  local: 'Град—Грнчарац — Јаловик',
  culture: 'vin',
  phase: 'Vinča–Pločnik (Vinča C–D)',
  from: -4900, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Vladimirci, Jalovik u Posavo-tamnavskom kraju',
  lat: 44.6085, lon: 19.7695,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Rekognosciranje i utvrđivanje granica zaštićenog prostora; sistematskih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Terensko nalazište upisano u registar nepokretnih kulturnih dobara; po objavljenom opredeljenju reč je o praistorijskom naselju vinčansko-pločničke faze. Plastika nije objavljena i nije poznato gde se prikupljena građa čuva. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje sam teren.',
  src: [
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Терен „Град-Грнчарац", Јаловик (запис 113933)',
    'Арсић, Р. 2006. Град, Грнчарац. У: Споменичко наслеђе Колубарског и Мачванског округа. Ваљево: Завод за заштиту споменика културе Ваљево, 110',
    'Trbuhović, V. i Vasiljević, M. 1983. Najstarije zemljoradničke kulture u Podrinju. Šabac: Narodni muzej Šabac'
  ]
},

{
  id: 'vin-803',
  name: 'Kik — Svileuva',
  local: 'Кик — Свилеува',
  culture: 'vin',
  phase: 'finalna faza vinčanske kulture',
  from: -4800, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Koceljeva, Svileuva u Tamnavi',
  lat: 44.5392, lon: 19.8570,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Rekognosciranje i prikupljanje površinskog materijala; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Valjevo'],
  nfig: 0,
  desc: 'Naselje na brežuljku Kik, desetak kilometara od Koceljeve. Po odlikama površinskog materijala vezuje se za finalnu fazu vinčanske kulture i stariji eneolit — opredeljenje izvedeno iz keramike sa površine, bez stratigrafske potvrde. Plastika nije objavljena. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje sam brežuljak.',
  src: [
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Брежуљак „Кик" код села Свилеуве (запис 111988)',
    'Арсић, Р. 2006. Кик. У: Споменичко наслеђе Колубарског и Мачванског округа. Ваљево: Завод за заштиту споменика културе Ваљево, 114',
    'Blagojević, M. 1990. Neolitska naselja u dolini Kolubare. Valjevo: Narodni muzej Valjevo'
  ]
},

{
  id: 'vin-804',
  name: 'Crkvine — Kalenić',
  local: 'Црквине — Каленић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Ub, ugljenokop Tamnava',
  lat: 44.4926, lon: 20.2024,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja na ugljenokopu Tamnava 2005–2010. (Zavod za zaštitu spomenika kulture Valjevo i Srpsko arheološko društvo)',
  museum: ['Narodni muzej Valjevo'],
  nfig: 0,
  desc: 'Jedno od tri nalazišta otkrivena zaštitnim iskopavanjima na ugljenokopu Tamnava, uz Masinske njive i Jaričište. Do tih radova se verovalo da u Tamnavi velikih neolitskih naselja nema; iskopavanja su pokazala neprekinuto naseljavanje od srednjeg neolita do bronzanog doba i time bitno izmenila arheološku kartu ovog dela Srbije. Objavljena je industrija glačanog kamena, a plastika nije zasebno objavljena i faza nije utvrđena. Koordinata je centar sela Kalenića, a nalazište je u međuvremenu obuhvaćeno kopom.',
  src: [
    'Антоновић, Д. 2011. Индустрија глачаног камена са локалитета Црквине. Београд',
    'Завод за заштиту споменика културе Ваљево 2013. Заштитна археолошка истраживања на угљенокопу Тамнава. Београд–Ваљево'
  ]
},

{
  id: 'vin-805',
  name: 'Trlić',
  local: 'Трлић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Ub, Tamnava',
  lat: 44.4611, lon: 19.9730,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; nalazi prikupljeni u ataru sela',
  museum: ['Narodni muzej Valjevo'],
  nfig: 0,
  desc: 'Najstariji nalazi na području opštine Ub potiču iz Trlića, Kalinovca i Brgula (v. vin-806, vin-807) i opredeljuju se u vinčansku kulturu. Reč je o površinskim nalazima bez iskopavanja; obim naselja, plastika i faza nisu poznati. Koordinata je centar sela.',
  src: [
    'Blagojević, M. 1990. Neolitska naselja u dolini Kolubare. Valjevo: Narodni muzej Valjevo',
    'Завод за заштиту споменика културе Ваљево, археолошка топографија општине Уб'
  ]
},

{
  id: 'vin-806',
  name: 'Kalinovac',
  local: 'Калиновац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Ub, Tamnava',
  lat: 44.5016, lon: 19.9544,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; nalazi prikupljeni u ataru sela',
  museum: ['Narodni muzej Valjevo'],
  nfig: 0,
  desc: 'Nalazi vinčanske kulture prikupljeni u ataru Kalinovca, u istom nizu kao Trlić (v. vin-805) i Brgule (v. vin-807). Bez iskopavanja, bez objavljene plastike i bez utvrđene faze. Koordinata je centar sela.',
  src: [
    'Blagojević, M. 1990. Neolitska naselja u dolini Kolubare. Valjevo: Narodni muzej Valjevo',
    'Завод за заштиту споменика културе Ваљево, археолошка топографија општине Уб'
  ]
},

{
  id: 'vin-807',
  name: 'Brgule',
  local: 'Бргуле',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Ub, Tamnava',
  lat: 44.5234, lon: 20.1749,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; nalazi prikupljeni u ataru sela',
  museum: ['Narodni muzej Valjevo'],
  nfig: 0,
  desc: 'Nalazi vinčanske kulture u ataru Brgula, treći u nizu ubskih površinskih nalazišta (v. vin-805, vin-806). Obim naselja, plastika i faza nisu poznati. Koordinata je centar sela.',
  src: [
    'Blagojević, M. 1990. Neolitska naselja u dolini Kolubare. Valjevo: Narodni muzej Valjevo',
    'Завод за заштиту споменика културе Ваљево, археолошка топографија општине Уб'
  ]
},

{
  id: 'vin-808',
  name: 'Velika gradina — Stapari',
  local: 'Велика градина — Стапари',
  culture: 'vin',
  phase: 'Vinča–Pločnik (Vinča C–D)',
  from: -4900, to: -4500,
  country: 'Srbija',
  region: 'Zlatiborski okrug, grad Užice, klanac Đetinje',
  lat: 43.8611, lon: 19.7440,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Sondažna istraživanja Narodnog muzeja Užice',
  museum: ['Narodni muzej Užice'],
  nfig: 0,
  desc: 'Gradinsko naselje na strmom brdu iznad klanca Đetinje, na 666 m nadmorske visine, jedanaest kilometara zapadno od Užica. Utvrđena su tri horizonta stanovanja: najniži pripada neolitu, srednji vinčansko-pločničkoj fazi, treći bronzanom dobu. Ovo je jedan od retkih zapisa u katalogu za vinčansko naselje na dominantnom uzvišenju u zapadnoj Srbiji. Plastika nije objavljena. Koordinata je centar sela Stapara, a nalazište je na uzvišenju izvan sela.',
  src: [
    'Републички завод за заштиту споменика културе, Стапарска градина — непокретно културно добро',
    'Зотовић, М. 1985. Археолошка топографија ужичког краја. Ужице: Народни музеј'
  ]
}

);
