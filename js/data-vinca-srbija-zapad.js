/* VIN · Vinčanska kultura — Srbija, dopunski popis: Mačva, Podrinje, Kolubara,
 * Tamnava i Zlatibor. Blok vin-8xx, sa produženjem vin-8100+ kad pređe 899.
 * Šema identifikatora i pravila unosa: js/data-vinca-srbija-podunavlje.js
 *
 * Veći deo zapisa dolazi iz topografskog priloga Milanović–Antonijević–
 * Živanović 2023 (Studia Praehistorica 17) i iz Arheološke građe Srbije za
 * Loznicu: gde je GPS objavljen, conf je visoka; gde je poznato samo selo,
 * conf je niska i opis to kaže.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-801',
  name: 'Belajevac — Štitar',
  local: 'Белајевац — Штитар',
  culture: 'vin',
  phase: 'Vinča–Pločnik (Vinča C–D)',
  from: -4900, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Belajevac u ataru Štitara',
  lat: 44.7854, lon: 19.6134,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Šabac; bez sistematskih iskopavanja',
  museum: ['Narodni muzej Šabac'],
  nfig: 0,
  desc: 'Naselje na platou od 1,76 ha, jedno od dva vinčanska koja su Trbuhović i Vasiljević evidentirali u ataru Štitara; drugo je Lug (v. vin-8103). Šabački tom Arheološke građe Srbije oba imenuje potesom, a za Belajevac uz vinčanski horizont navodi i gvozdenodobni. Vinčanskim ga vode Trbuhović i Vasiljević, Chapman i Stojić i Cerović, a Trbuhović i Vasiljević ga opredeljuju u vinčansko-pločničku fazu. Plastika nije objavljena. Koordinata je potes Belajevac iz gazetira GeoNames, jedini toponim tog imena kod Štitara, oko 1,7 km od sela; položaj naselja unutar potesa nije objavljen.',
  src: [
    'Trbuhović, V. i Vasiljević, M. 1983. Najstarije zemljoradničke kulture u Podrinju. Šabac: Narodni muzej Šabac, 51',
    'Стојић, М. и Церовић, М. 2011. Шабац: културна стратиграфија праисторијских локалитета у Подрињу. Археолошка грађа Србије VII. Београд–Шабац, кат. бр. 380',
    'Milanović, D., Antonijević, M. i Živanović, S. 2023. The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia. Studia Praehistorica 17, 35–102, prilog br. 91',
    'GeoNames, gazetir Republike Srbije — потес Белајевац код Штитара (GeoNames 3316731)'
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
},

{
  id: 'vin-809',
  name: 'Šalitrena pećina — Brežđe',
  local: 'Шалитрена пећина — Брежђе',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Mionica, Brežđe',
  lat: 44.190853, lon: 20.078406,
  conf: 'visoka',
  sitetype: 'pecina',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Šalitrena pećina, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117302, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-810',
  name: 'Teren "Ilića Brdo" — Čučuge',
  local: 'Терен "Илића Брдо" — Чучуге',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Ub, Čučuge',
  lat: 44.418923, lon: 19.94806,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Teren "Ilića Brdo", sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 106734, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-811',
  name: 'Teren "Panađurište" kod sela Komirića — Komirić',
  local: 'Терен "Панађуриште" код села Комирића — Комирић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Osečina, Komirić',
  lat: 44.414914, lon: 19.534986,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Teren "Panađurište" kod sela Komirića, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 113736, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-812',
  name: 'Brežuljak "Kik" kod sela Svileuve — Svileuva',
  local: 'Брежуљак "Кик" код села Свилеуве — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Svileuva',
  lat: 44.539245, lon: 19.856989,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Brežuljak "Kik" kod sela Svileuve, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 111988, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-813',
  name: 'Gradac — Banja Koviljača',
  local: 'Градац — Бања Ковиљача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Banja Koviljača',
  lat: 44.51215, lon: 19.165567,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Gradac, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 1',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 351',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 14'
  ]
},

{
  id: 'vin-814',
  name: 'Vidin grad — Cer',
  local: 'Видин град — Цер',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Cer',
  lat: 44.631983, lon: 19.3342,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Vidin grad, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 101',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 331'
  ]
},

{
  id: 'vin-815',
  name: 'Radašnica — Donja Trešnjica',
  local: 'Радашница — Доња Трешњица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Donja Trešnjica',
  lat: 44.3245, lon: 19.150417,
  conf: 'visoka',
  sitetype: 'pecina',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Radašnica, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 30'
  ]
},

{
  id: 'vin-816',
  name: 'Crkvina — Donje Nedeljice',
  local: 'Црквина — Доње Недељице',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Donje Nedeljice',
  lat: 44.531283, lon: 19.309783,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Crkvina, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 31',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 342',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 91'
  ]
},

{
  id: 'vin-817',
  name: 'Šanac u Grabovici — Gornja Bukovica',
  local: 'Шанац у Грабовици — Горња Буковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Gornja Bukovica',
  lat: 44.1596, lon: 19.424867,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Šanac u Grabovici, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 18'
  ]
},

{
  id: 'vin-818',
  name: 'Ante — Jadranska Lešnica',
  local: 'Ante — Јадранска Лешница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Jadranska Lešnica',
  lat: 44.588283, lon: 19.3735,
  conf: 'visoka',
  sitetype: 'nekropola',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Ante, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 36'
  ]
},

{
  id: 'vin-819',
  name: 'Velike livade — Jarebice',
  local: 'Велике ливаде — Јаребице',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Jarebice',
  lat: 44.515517, lon: 19.45245,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Velike livade, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 41',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 347'
  ]
},

{
  id: 'vin-820',
  name: 'Prosek — Krasava',
  local: 'Просек — Красава',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Krasava',
  lat: 44.415633, lon: 19.449583,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Prosek, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 52',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 361',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 167'
  ]
},

{
  id: 'vin-821',
  name: 'Zabran — Lešnica',
  local: 'Забран — Лешница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Lešnica',
  lat: 44.650433, lon: 19.288917,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Zabran, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 57',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 333',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 172'
  ]
},

{
  id: 'vin-822',
  name: 'Priljevska crkva — Lipnica',
  local: 'Приљевска црква — Липница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Lipnica',
  lat: 44.556017, lon: 19.298317,
  conf: 'visoka',
  sitetype: 'nekropola',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Priljevska crkva, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 60',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 343'
  ]
},

{
  id: 'vin-823',
  name: 'Bojića ada — Loznica',
  local: 'Бојића ада — Лозница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Loznica',
  lat: 44.5686, lon: 19.18675,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Bojića ada, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 62',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 336'
  ]
},

{
  id: 'vin-824',
  name: 'Vladića brdo — Loznica',
  local: 'Владића брдо — Лозница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Loznica',
  lat: 44.545383, lon: 19.22715,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Vladića brdo, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 63',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 338'
  ]
},

{
  id: 'vin-825',
  name: 'Lipovica — Novo Selo',
  local: 'Липовица — Ново Село',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Novo Selo',
  lat: 44.668417, lon: 19.366733,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Lipovica, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 75',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 178',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 250'
  ]
},

{
  id: 'vin-826',
  name: 'Vidojevica — Runjani',
  local: 'Видојевица — Руњани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Runjani',
  lat: 44.54505, lon: 19.255967,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Vidojevica, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 84',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 339'
  ]
},

{
  id: 'vin-827',
  name: 'Kik — Tekeriš',
  local: 'Кик — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Tekeriš',
  lat: 44.549817, lon: 19.544617,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Kik, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 86'
  ]
},

{
  id: 'vin-828',
  name: 'Škola — Tekeriš',
  local: 'Школа — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Tekeriš',
  lat: 44.549333, lon: 19.528283,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Škola, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 89',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 320',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 407'
  ]
},

{
  id: 'vin-829',
  name: 'Ševarine — Trbosilje',
  local: 'Шеварине — Трбосиље',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar, Rađevina i Azbukovica, Trbosilje',
  lat: 44.5578, lon: 19.487967,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Ševarine, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 98'
  ]
},

{
  id: 'vin-830',
  name: 'Kućerine — Donji Dobrić',
  local: 'Кућерине — Доњи Добрић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Donji Dobrić',
  lat: 44.61183, lon: 19.33109,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Donji Dobrić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Donji Dobrić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 330'
  ]
},

{
  id: 'vin-831',
  name: 'Likićka suma — Bogosavac',
  local: 'Ликићка сума — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 70'
  ]
},

{
  id: 'vin-832',
  name: 'Stari Bogosavac — Bogosavac',
  local: 'Стари Богосавац — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 152',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 58'
  ]
},

{
  id: 'vin-833',
  name: 'Lug in Rubnjača — Crna bara',
  local: 'Луг in Рубњача — Црна бара',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Crna bara',
  lat: 44.87374, lon: 19.3948,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Crna bara, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Crna bara, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 49'
  ]
},

{
  id: 'vin-834',
  name: 'Prekrajak — Crna bara',
  local: 'Прекрајак — Црна бара',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Crna bara',
  lat: 44.87374, lon: 19.3948,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Crna bara, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Crna bara, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 10',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 74'
  ]
},

{
  id: 'vin-835',
  name: 'Šiljak — Drenovac',
  local: 'Шиљак — Дреновац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Drenovac',
  lat: 44.86649, lon: 19.70943,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Drenovac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Drenovac, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 24'
  ]
},

{
  id: 'vin-836',
  name: 'Šančine — Duvanište',
  local: 'Шанчине — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 130'
  ]
},

{
  id: 'vin-837',
  name: 'Selište — Duvanište',
  local: 'Селиште — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 124'
  ]
},

{
  id: 'vin-838',
  name: 'Češljuška Bitva — Glušci',
  local: 'Чешљушка Битва — Глушци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Glušci',
  lat: 44.89021, lon: 19.54913,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Glušci, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Glušci, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 17',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 124'
  ]
},

{
  id: 'vin-839',
  name: 'Savića brdo — Glušci',
  local: 'Савића брдо — Глушци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Glušci',
  lat: 44.89021, lon: 19.54913,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Glušci, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Glušci, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 20',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 127'
  ]
},

{
  id: 'vin-840',
  name: 'Segedin — Glušci',
  local: 'Сегедин — Глушци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Glušci',
  lat: 44.89021, lon: 19.54913,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Glušci, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Glušci, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 12',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 128'
  ]
},

{
  id: 'vin-841',
  name: 'Spomenik on Bubanja — Glušci',
  local: 'Споменик он Бубања — Глушци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Glušci',
  lat: 44.89021, lon: 19.54913,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Glušci, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Glušci, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 40'
  ]
},

{
  id: 'vin-842',
  name: 'Staro selo - Ribarica — Glušci',
  local: 'Старо село - Рибарица — Глушци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Glušci',
  lat: 44.89021, lon: 19.54913,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Glušci, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Glušci, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 39',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 131'
  ]
},

{
  id: 'vin-843',
  name: 'Grobnice — Gornja Zasavica',
  local: 'Гробнице — Горња Засавица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Gornja Zasavica',
  lat: 44.95448, lon: 19.48938,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Zasavica, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Zasavica, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 2'
  ]
},

{
  id: 'vin-844',
  name: 'Kuzmanov breg — Klenje',
  local: 'Кузманов брег — Клење',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Klenje',
  lat: 44.80794, lon: 19.43508,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Klenje, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Klenje, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 58'
  ]
},

{
  id: 'vin-845',
  name: 'Babojević — Lipolist',
  local: 'Бабојевић — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 153'
  ]
},

{
  id: 'vin-846',
  name: 'Džudžin šanac/ŠanacIzba — Lipolist',
  local: 'Џуџин шанац/ШанацИзба — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 164'
  ]
},

{
  id: 'vin-847',
  name: 'Kućište I — Lipolist',
  local: 'Кућиште I — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 131',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 160'
  ]
},

{
  id: 'vin-848',
  name: 'Selište — Lipolist',
  local: 'Селиште — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 167'
  ]
},

{
  id: 'vin-849',
  name: 'Studenac — Lipolist',
  local: 'Студенац — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 165'
  ]
},

{
  id: 'vin-850',
  name: 'Paljevine — Mačvanski Pričinović',
  local: 'Паљевине — Мачвански Причиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Pričinović',
  lat: 44.84974, lon: 19.63113,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Pričinović, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Pričinović, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 35'
  ]
},

{
  id: 'vin-851',
  name: 'Panjevi in Kutovi — Mačvanski Pričinović',
  local: 'Пањеви in Кутови — Мачвански Причиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Pričinović',
  lat: 44.84974, lon: 19.63113,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Pričinović, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Pričinović, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 32'
  ]
},

{
  id: 'vin-852',
  name: 'Ruma in Ratkovica — Mačvanski Pričinović',
  local: 'Рума in Ратковица — Мачвански Причиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Pričinović',
  lat: 44.84974, lon: 19.63113,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Pričinović, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Pričinović, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 63'
  ]
},

{
  id: 'vin-853',
  name: 'Džombe — Petlovača',
  local: 'Џомбе — Петловача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Petlovača',
  lat: 44.72224, lon: 19.44673,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petlovača, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petlovača, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 114'
  ]
},

{
  id: 'vin-854',
  name: 'Kućište — Petlovača',
  local: 'Кућиште — Петловача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Petlovača',
  lat: 44.72224, lon: 19.44673,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petlovača, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petlovača, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 119'
  ]
},

{
  id: 'vin-855',
  name: 'Polje — Petlovača',
  local: 'Поље — Петловача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Petlovača',
  lat: 44.72224, lon: 19.44673,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petlovača, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petlovača, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 115',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 262'
  ]
},

{
  id: 'vin-856',
  name: 'Stari Radenković — Radenković',
  local: 'Стари Раденковић — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 16'
  ]
},

{
  id: 'vin-857',
  name: 'Virovlje — Radenković',
  local: 'Вировље — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 1',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 291'
  ]
},

{
  id: 'vin-858',
  name: 'Brdanjak — Ribari',
  local: 'Брдањак — Рибари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Ribari',
  lat: 44.70961, lon: 19.42472,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ribari, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ribari, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 170',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 300'
  ]
},

{
  id: 'vin-859',
  name: 'Ćemerovac — Ribari',
  local: 'Ћемеровац — Рибари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Ribari',
  lat: 44.70961, lon: 19.42472,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ribari, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ribari, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 116'
  ]
},

{
  id: 'vin-860',
  name: 'Krkovača — Ribari',
  local: 'Крковача — Рибари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Ribari',
  lat: 44.70961, lon: 19.42472,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ribari, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ribari, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 174'
  ]
},

{
  id: 'vin-861',
  name: 'Kućište at Lug — Ribari',
  local: 'Кућиште ат Луг — Рибари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Ribari',
  lat: 44.70961, lon: 19.42472,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ribari, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ribari, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 168'
  ]
},

{
  id: 'vin-862',
  name: 'Martićevka — Ribari',
  local: 'Мартићевка — Рибари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Ribari',
  lat: 44.70961, lon: 19.42472,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ribari, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ribari, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 118'
  ]
},

{
  id: 'vin-863',
  name: 'Perina međa — Ribari',
  local: 'Перина међа — Рибари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Ribari',
  lat: 44.70961, lon: 19.42472,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ribari, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ribari, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 117'
  ]
},

{
  id: 'vin-864',
  name: 'Vranđi bara — Ribari',
  local: 'Вранђи бара — Рибари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Ribari',
  lat: 44.70961, lon: 19.42472,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ribari, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ribari, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 176'
  ]
},

{
  id: 'vin-865',
  name: 'Bećino groblje — Skrađani',
  local: 'Бећино гробље — Скрађани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Skrađani',
  lat: 44.7537, lon: 19.4864,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Skrađani, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Skrađani, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 129'
  ]
},

{
  id: 'vin-866',
  name: 'Jerez — Skrađani',
  local: 'Јерез — Скрађани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Skrađani',
  lat: 44.7537, lon: 19.4864,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Skrađani, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Skrađani, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 120',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 323'
  ]
},

{
  id: 'vin-867',
  name: 'Požar — Slepčević',
  local: 'Пожар — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 133',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 336'
  ]
},

{
  id: 'vin-868',
  name: 'Ševar — Slepčević',
  local: 'Шевар — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 103',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 339'
  ]
},

{
  id: 'vin-869',
  name: 'Stari Slepčević — Slepčević',
  local: 'Стари Слепчевић — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 136',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 338'
  ]
},

{
  id: 'vin-870',
  name: 'Vrtine in Crvena bara — Slepčević',
  local: 'Вртине in Црвена бара — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 134'
  ]
},

{
  id: 'vin-871',
  name: 'Janjići in Bogojevača — Uzveće',
  local: 'Јањићи in Богојевача — Узвеће',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Uzveće',
  lat: 44.87861, lon: 19.60356,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Uzveće, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Uzveće, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 26'
  ]
},

{
  id: 'vin-872',
  name: 'Jasenik in Anovača — Uzveće',
  local: 'Јасеник in Ановача — Узвеће',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Uzveće',
  lat: 44.87861, lon: 19.60356,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Uzveće, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Uzveće, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 19'
  ]
},

{
  id: 'vin-873',
  name: 'Kovačev breg — Uzveće',
  local: 'Ковачев брег — Узвеће',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Uzveće',
  lat: 44.87861, lon: 19.60356,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Uzveće, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Uzveće, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 34'
  ]
},

{
  id: 'vin-874',
  name: 'Taborište — Zminjak',
  local: 'Табориште — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Zminjak',
  lat: 44.75711, lon: 19.4707,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zminjak, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zminjak, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 111'
  ]
},

{
  id: 'vin-875',
  name: 'Stražionica — Bela Reka',
  local: 'Стражионица — Бела Река',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Bela Reka',
  lat: 44.64788, lon: 19.48843,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bela Reka, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bela Reka, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 215',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 25'
  ]
},

{
  id: 'vin-876',
  name: 'Rudo polje — Bogosavac',
  local: 'Рудо поље — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 184',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 57'
  ]
},

{
  id: 'vin-877',
  name: 'Dvokatuša-Kajmakčića Vinograd — Bojić',
  local: 'Двокатуша-Кајмакчића Виноград — Бојић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Bojić',
  lat: 44.62576, lon: 19.63264,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bojić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bojić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 207'
  ]
},

{
  id: 'vin-878',
  name: 'Gaj in Rečanska mala — Bojić',
  local: 'Гај in Речанска мала — Бојић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Bojić',
  lat: 44.62576, lon: 19.63264,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bojić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bojić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 203'
  ]
},

{
  id: 'vin-879',
  name: 'Svinjčine — Čokešina',
  local: 'Свињчине — Чокешина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Čokešina',
  lat: 44.65319, lon: 19.39016,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Čokešina, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Čokešina, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 221',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 80'
  ]
},

{
  id: 'vin-880',
  name: 'Parlozi-Šančina-Paripovac — Desić',
  local: 'Парлози-Шанчина-Париповац — Десић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Desić',
  lat: 44.62231, lon: 19.52242,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Desić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Desić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 226'
  ]
},

{
  id: 'vin-881',
  name: 'Imnjača — Dobrić',
  local: 'Имњача — Добрић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Dobrić',
  lat: 44.70224, lon: 19.57931,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Dobrić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Dobrić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 188',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 87'
  ]
},

{
  id: 'vin-882',
  name: 'Gaj — Gornja Vranjska',
  local: 'Гај — Горња Врањска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Gornja Vranjska',
  lat: 44.69111, lon: 19.69333,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Vranjska, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Vranjska, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 183',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 138'
  ]
},

{
  id: 'vin-883',
  name: 'Jusupovac — Gornja Vranjska',
  local: 'Јусуповац — Горња Врањска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Gornja Vranjska',
  lat: 44.69111, lon: 19.69333,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Vranjska, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Vranjska, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 192'
  ]
},

{
  id: 'vin-884',
  name: 'Kulina — Grušić',
  local: 'Кулина — Грушић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Grušić',
  lat: 44.636, lon: 19.56527,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Grušić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Grušić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 211',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 146'
  ]
},

{
  id: 'vin-885',
  name: 'Turske bašče — Maovi',
  local: 'Турске башче — Маови',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Maovi',
  lat: 44.69548, lon: 19.62529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Maovi, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Maovi, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 189'
  ]
},

{
  id: 'vin-886',
  name: 'Paljevine — Metlić',
  local: 'Паљевине — Метлић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Metlić',
  lat: 44.57315, lon: 19.62986,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Metlić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Metlić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 201',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 225'
  ]
},

{
  id: 'vin-887',
  name: 'Krčevine — Miloševac',
  local: 'Крчевине — Милошевац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Miloševac',
  lat: 44.60578, lon: 19.53703,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Miloševac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Miloševac, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 227'
  ]
},

{
  id: 'vin-888',
  name: 'Mirovača — Miloševac',
  local: 'Мировача — Милошевац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Miloševac',
  lat: 44.60578, lon: 19.53703,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Miloševac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Miloševac, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 230'
  ]
},

{
  id: 'vin-889',
  name: 'Crkva — Nakučani',
  local: 'Црква — Накучани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Nakučani',
  lat: 44.6014, lon: 19.66718,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Nakučani, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Nakučani, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 195',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 238'
  ]
},

{
  id: 'vin-890',
  name: 'Đurićevka in Stojica — Nakučani',
  local: 'Ђурићевка in Стојица — Накучани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Nakučani',
  lat: 44.6014, lon: 19.66718,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Nakučani, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Nakučani, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 199'
  ]
},

{
  id: 'vin-891',
  name: 'Krčevine in Stojica mala — Nakučani',
  local: 'Крчевине in Стојица мала — Накучани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Nakučani',
  lat: 44.6014, lon: 19.66718,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Nakučani, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Nakučani, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 198'
  ]
},

{
  id: 'vin-892',
  name: 'Šančina — Petkovica',
  local: 'Шанчина — Петковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Petkovica',
  lat: 44.66627, lon: 19.43923,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petkovica, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petkovica, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 219'
  ]
},

{
  id: 'vin-893',
  name: 'Varoško brdo — Pocerski Metković',
  local: 'Варошко брдо — Поцерски Метковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Pocerski Metković',
  lat: 44.65558, lon: 19.59957,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Pocerski Metković, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Pocerski Metković, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 208'
  ]
},

{
  id: 'vin-894',
  name: 'Đipovi — Riđake',
  local: 'Ђипови — Риђаке',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Riđake',
  lat: 44.66285, lon: 19.74823,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Riđake, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Riđake, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 238',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 311'
  ]
},

{
  id: 'vin-895',
  name: 'Crkvina — Rumska',
  local: 'Црквина — Румска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Rumska',
  lat: 44.57261, lon: 19.58988,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Rumska, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Rumska, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 200',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 313'
  ]
},

{
  id: 'vin-896',
  name: 'Bugarine — Sinošević',
  local: 'Бугарине — Синошевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Sinošević',
  lat: 44.61503, lon: 19.63601,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Sinošević, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Sinošević, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 202'
  ]
},

{
  id: 'vin-897',
  name: 'Kitog I and II — Varna',
  local: 'Китог I and II — Varna',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Varna',
  lat: 44.67914, lon: 19.6515,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Varna, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Varna, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 190'
  ]
},

{
  id: 'vin-898',
  name: 'Krušik — Vladimirci',
  local: 'Крушик — Владимирци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Vladimirci',
  lat: 44.61472, lon: 19.78528,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vladimirci, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vladimirci, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 234',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 431'
  ]
},

{
  id: 'vin-899',
  name: 'Lipovica — Vukošić',
  local: 'Липовица — Вукошић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Vukošić',
  lat: 44.65404, lon: 19.71671,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vukošić, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vukošić, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 194'
  ]
},

{
  id: 'vin-8101',
  name: 'Brdo in Mirkovača — Cerovac',
  local: 'Брдо in Мирковача — Церовац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Cerovac',
  lat: 44.6771, lon: 19.75138,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Cerovac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Cerovac, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 239'
  ]
},

{
  id: 'vin-8102',
  name: 'ŠanacŠancina — Gornja Vranjska',
  local: 'ШанацШанцина — Горња Врањска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Gornja Vranjska',
  lat: 44.69111, lon: 19.69333,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Vranjska, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Vranjska, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 243'
  ]
},

{
  id: 'vin-8103',
  name: 'Ulice — Jelenča',
  local: 'Улице — Јеленча',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Jelenča',
  lat: 44.727, lon: 19.735,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Jelenča, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Jelenča, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 245'
  ]
},

{
  id: 'vin-8104',
  name: 'Đukanovića mala — Mala Vranjska',
  local: 'Ђукановића мала — Мала Врањска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Mala Vranjska',
  lat: 44.69506, lon: 19.7338,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mala Vranjska, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mala Vranjska, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 242'
  ]
},

{
  id: 'vin-8105',
  name: 'Lipovica — Mala Vranjska',
  local: 'Липовица — Мала Врањска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Mala Vranjska',
  lat: 44.69506, lon: 19.7338,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mala Vranjska, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mala Vranjska, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 241'
  ]
},

{
  id: 'vin-8106',
  name: 'Vrbovac — Mala Vranjska',
  local: 'Врбовац — Мала Врањска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Mala Vranjska',
  lat: 44.69506, lon: 19.7338,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mala Vranjska, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mala Vranjska, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 246'
  ]
},

{
  id: 'vin-8107',
  name: 'Janjića brdo — Miokus',
  local: 'Јањића брдо — Миокус',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Miokus',
  lat: 44.70411, lon: 19.82696,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Miokus, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Miokus, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 256',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 230'
  ]
},

{
  id: 'vin-8108',
  name: 'Svračjak (A) — Miokus',
  local: 'Сврачјак (А) — Миокус',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Miokus',
  lat: 44.70411, lon: 19.82696,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Miokus, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Miokus, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 255',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 265'
  ]
},

{
  id: 'vin-8109',
  name: 'Kućiste/ Utrine — Orid',
  local: 'Кућисте/ Утрине — Орид',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Orid',
  lat: 44.71026, lon: 19.79975,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Orid, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Orid, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 253'
  ]
},

{
  id: 'vin-8110',
  name: 'Groblje — Žabar',
  local: 'Гробље — Жабар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Žabar',
  lat: 44.69766, lon: 19.76498,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Žabar, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Žabar, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 240',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 445'
  ]
},

{
  id: 'vin-8111',
  name: 'Baščina Radivojevića — Bukor',
  local: 'Башчина Радивојевића — Букор',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Bukor',
  lat: 44.49523, lon: 19.57116,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bukor, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bukor, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 310',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 66'
  ]
},

{
  id: 'vin-8112',
  name: 'Stepanovo brdo — Gornja Sipulja',
  local: 'Степаново брдо — Горња Сипуља',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Gornja Sipulja',
  lat: 44.51362, lon: 19.55457,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Sipulja, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Sipulja, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 314'
  ]
},

{
  id: 'vin-8113',
  name: 'Kulača — Gradojević',
  local: 'Кулача — Градојевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Gradojević',
  lat: 44.50265, lon: 19.62826,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gradojević, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gradojević, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 309'
  ]
},

{
  id: 'vin-8114',
  name: 'Veliki Bračinac — Pomijača',
  local: 'Велики Брачинац — Помијача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Pomijača',
  lat: 44.52972, lon: 19.54981,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Pomijača, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Pomijača, ne položaj samog nalazišta.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 315'
  ]
},
);
