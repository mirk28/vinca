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

{
  id: 'vin-8115',
  name: 'Turska karaula - Busija — Banjevac',
  local: 'Турска караула - Бусија — Бањевац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Azbukovica i Rađevina, Banjevac',
  lat: 44.35277, lon: 19.38863,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Banjevac, poznato iz topografskog registra (potes/lokalitet: Turska karaula - Busija). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Banjevac iz gazetira (GeoNames 3204534), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 357'
  ]
},

{
  id: 'vin-8116',
  name: 'Cave Radašnica — Donja Trešnjica',
  local: 'Cave Radašnica — Доња Трешњица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Azbukovica i Rađevina, Donja Trešnjica',
  lat: 44.34423, lon: 19.173,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Donja Trešnjica, poznato iz topografskog registra (potes/lokalitet: Cave Radašnica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Donja Trešnjica iz gazetira (GeoNames 3201608), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 353'
  ]
},

{
  id: 'vin-8117',
  name: 'Matići — Krasava',
  local: 'Matići — Красава',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Azbukovica i Rađevina, Krasava',
  lat: 44.42151, lon: 19.42315,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Krasava, poznato iz topografskog registra (potes/lokalitet: Matići). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Krasava iz gazetira (GeoNames 3197358), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 359'
  ]
},

{
  id: 'vin-8118',
  name: 'Sklopovi — Krupanj',
  local: 'Склопови — Крупањ',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Azbukovica i Rađevina, Krupanj',
  lat: 44.36556, lon: 19.36194,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Krupanj, poznato iz topografskog registra (potes/lokalitet: Sklopovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Krupanj iz gazetira (GeoNames 3197111), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 356'
  ]
},

{
  id: 'vin-8119',
  name: 'Hram — Ljubovija',
  local: 'Храм — Љубовија',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Azbukovica i Rađevina, Ljubovija',
  lat: 44.18944, lon: 19.37667,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ljubovija, poznato iz topografskog registra (potes/lokalitet: Hram). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ljubovija iz gazetira (GeoNames 3196331), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 354'
  ]
},

{
  id: 'vin-8120',
  name: 'Bresje I Nalazišta iz mlađeg — Salakovac',
  local: 'Бресје И Налазишта из млађег — Салаковац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevo: Požarevačko Pomoravlje, Podunavlje with Stig, Zvižd and Homolje, Salakovac',
  lat: 44.58735, lon: 21.27306,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Salakovac, poznato iz topografskog registra (potes/lokalitet: Bresje I Nalazišta iz mlađeg). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Salakovac iz gazetira (GeoNames 786134), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Јацановић, Д. 2008, Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије IV, Београд–Пожаревац, Карта 1, бр. 6'
  ]
},

{
  id: 'vin-8121',
  name: 'Obala Dunava — Vinci',
  local: 'Обала Дунава — Винци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevo: Požarevačko Pomoravlje, Podunavlje with Stig, Zvižd and Homolje, Vinci',
  lat: 44.71099, lon: 21.60613,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vinci, poznato iz topografskog registra (potes/lokalitet: Obala Dunava). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vinci iz gazetira (GeoNames 784425), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Јацановић, Д. 2008, Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије IV, Београд–Пожаревац, Карта 1, бр. 16'
  ]
},

{
  id: 'vin-8122',
  name: 'Umka — Vinci',
  local: 'Умка — Винци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevo: Požarevačko Pomoravlje, Podunavlje with Stig, Zvižd and Homolje, Vinci',
  lat: 44.71099, lon: 21.60613,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vinci, poznato iz topografskog registra (potes/lokalitet: Umka). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vinci iz gazetira (GeoNames 784425), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Јацановић, Д. 2008, Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије IV, Београд–Пожаревац, Карта 1, бр. 17'
  ]
},

{
  id: 'vin-8123',
  name: 'Kućerine — Bradić',
  local: 'Кућерине — Брадић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Bradić',
  lat: 44.54983, lon: 19.33907,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bradić, poznato iz topografskog registra (potes/lokalitet: Kućerine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bradić iz gazetira (GeoNames 3203588), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 344'
  ]
},

{
  id: 'vin-8124',
  name: 'Mramorje — Bradić',
  local: 'Мраморје — Брадић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Bradić',
  lat: 44.54983, lon: 19.33907,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bradić, poznato iz topografskog registra (potes/lokalitet: Mramorje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bradić iz gazetira (GeoNames 3203588), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 345'
  ]
},

{
  id: 'vin-8125',
  name: 'Metlik — Donja Badanja',
  local: 'Метлик — Доња Бадања',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Donja Badanja',
  lat: 44.48528, lon: 19.47306,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Donja Badanja, poznato iz topografskog registra (potes/lokalitet: Metlik). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Donja Badanja iz gazetira (GeoNames 3238429), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 350'
  ]
},

{
  id: 'vin-8126',
  name: 'Staro selo — Donja Sipulja',
  local: 'Старо село — Доња Сипуља',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Donja Sipulja',
  lat: 44.50465, lon: 19.5125,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Donja Sipulja, poznato iz topografskog registra (potes/lokalitet: Staro selo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Donja Sipulja iz gazetira (GeoNames 3201627), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 349'
  ]
},

{
  id: 'vin-8127',
  name: 'Orlovac - Jerinin grad — Gornja Badanja',
  local: 'Орловац - Јеринин град — Горња Бадања',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Gornja Badanja',
  lat: 44.53297, lon: 19.48796,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Badanja, poznato iz topografskog registra (potes/lokalitet: Orlovac - Jerinin grad). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Badanja iz gazetira (GeoNames 3200296), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 348'
  ]
},

{
  id: 'vin-8128',
  name: 'Detinji Potok — Milina',
  local: 'Детињи Поток — Милина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Milina',
  lat: 44.58521, lon: 19.46436,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Milina, poznato iz topografskog registra (potes/lokalitet: Detinji Potok). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Milina iz gazetira (GeoNames 3195124), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 324'
  ]
},

{
  id: 'vin-8129',
  name: 'Spasovine — Milina',
  local: 'Спасовине — Милина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Milina',
  lat: 44.58521, lon: 19.46436,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Milina, poznato iz topografskog registra (potes/lokalitet: Spasovine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Milina iz gazetira (GeoNames 3195124), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 323'
  ]
},

{
  id: 'vin-8130',
  name: 'Staro selo — Milina',
  local: 'Старо село — Милина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Milina',
  lat: 44.58521, lon: 19.46436,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Milina, poznato iz topografskog registra (potes/lokalitet: Staro selo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Milina iz gazetira (GeoNames 3195124), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 325'
  ]
},

{
  id: 'vin-8131',
  name: 'Ševarine at Đukanovica — Trbosilje',
  local: 'Ševarine at Đukanovica — Трбосиље',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Trbosilje',
  lat: 44.56806, lon: 19.50972,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Trbosilje, poznato iz topografskog registra (potes/lokalitet: Ševarine at Đukanovica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Trbosilje iz gazetira (GeoNames 3188918), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 322'
  ]
},

{
  id: 'vin-8132',
  name: 'Velika livada — Tršić',
  local: 'Велика ливада — Тршић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Jadar i Lešnica, Tršić',
  lat: 44.49502, lon: 19.2649,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tršić, poznato iz topografskog registra (potes/lokalitet: Velika livada). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tršić iz gazetira (GeoNames 3188725), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 341'
  ]
},

{
  id: 'vin-8133',
  name: 'Glavica, opština Krupanj Ravničarsko naselje — Krasava',
  local: 'Glavica, opština Krupanj Ravničarsko naselje — Красава',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jadar, Rađevina and Azbukovica, Krasava',
  lat: 44.42151, lon: 19.42315,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Krasava, poznato iz topografskog registra (potes/lokalitet: Glavica, opština Krupanj Ravničarsko naselje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Krasava iz gazetira (GeoNames 3197358), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, Карта 1, бр. 50'
  ]
},

{
  id: 'vin-8134',
  name: 'Matići, opština Krupanj Ravničarsko naselje — Krasava',
  local: 'Matići, opština Krupanj Ravničarsko naselje — Красава',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jadar, Rađevina and Azbukovica, Krasava',
  lat: 44.42151, lon: 19.42315,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Krasava, poznato iz topografskog registra (potes/lokalitet: Matići, opština Krupanj Ravničarsko naselje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Krasava iz gazetira (GeoNames 3197358), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, Карта 1, бр. 51'
  ]
},

{
  id: 'vin-8135',
  name: 'Vodenična — tekeriš',
  local: 'Воденична — текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jadar, Rađevina and Azbukovica, tekeriš',
  lat: 44.55726, lon: 19.5297,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja tekeriš, poznato iz topografskog registra (potes/lokalitet: Vodenična). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja tekeriš iz gazetira (GeoNames 3189175), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, Карта 1, бр. 87'
  ]
},

{
  id: 'vin-8136',
  name: 'Žurica greda — Banovo polje',
  local: 'Журица греда — Баново поље',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Banovo polje',
  lat: 44.9104, lon: 19.44916,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Banovo polje, poznato iz topografskog registra (potes/lokalitet: Žurica greda). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Banovo polje iz gazetira (GeoNames 3204517), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 11'
  ]
},

{
  id: 'vin-8137',
  name: 'Kućište I — Duvanište',
  local: 'Kućište I — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Kućište I). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 9'
  ]
},

{
  id: 'vin-8138',
  name: 'Kucište II — Duvanište',
  local: 'Kucište II — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Kucište II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 121'
  ]
},

{
  id: 'vin-8139',
  name: 'Obrovac at Duvanište — Duvanište',
  local: 'Obrovac at Duvanište — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Obrovac at Duvanište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 122'
  ]
},

{
  id: 'vin-8140',
  name: 'Borina — Lipolist',
  local: 'Borina — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Borina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 154'
  ]
},

{
  id: 'vin-8141',
  name: 'Brdanjak/ Bradnjak — Lipolist',
  local: 'Brdanjak/ Bradnjak — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Brdanjak/ Bradnjak). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 156'
  ]
},

{
  id: 'vin-8142',
  name: 'Breg in Milačka — Lipolist',
  local: 'Breg in Milačka — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Breg in Milačka). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 163'
  ]
},

{
  id: 'vin-8143',
  name: 'Kućište 1 — Lipolist',
  local: 'Kućište 1 — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Kućište 1). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 160'
  ]
},

{
  id: 'vin-8144',
  name: 'Kućni plac Janka Topalovica — Lipolist',
  local: 'Kućni plac Janka Topalovica — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Kućni plac Janka Topalovica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 158'
  ]
},

{
  id: 'vin-8145',
  name: 'Obrovac at Milačka — Lipolist',
  local: 'Obrovac at Milačka — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Obrovac at Milačka). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 162'
  ]
},

{
  id: 'vin-8146',
  name: 'Poljanice — Lipolist',
  local: 'Poljanice — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Poljanice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 159'
  ]
},

{
  id: 'vin-8147',
  name: 'Segedin — Lipolist',
  local: 'Segedin — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Segedin). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 142'
  ]
},

{
  id: 'vin-8148',
  name: 'Stamenića Kućište (III) — Lipolist',
  local: 'Stamenića Kućište (III) — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Stamenića Kućište (III)). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 151'
  ]
},

{
  id: 'vin-8149',
  name: 'Utrina — Lipolist',
  local: 'Utrina — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Utrina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 155'
  ]
},

{
  id: 'vin-8150',
  name: 'Vučje polje — Lipolist',
  local: 'Vučje polje — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Vučje polje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 157'
  ]
},

{
  id: 'vin-8151',
  name: 'Kotlina — Mačvanski Metković',
  local: 'Котлина — Мачвански Метковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Metković',
  lat: 44.85617, lon: 19.54654,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Metković, poznato iz topografskog registra (potes/lokalitet: Kotlina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Metković iz gazetira (GeoNames 3195220), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 36'
  ]
},

{
  id: 'vin-8152',
  name: 'Njiva Erić Slavoljuba — Mačvanski Metković',
  local: 'Њива Ерић Славољуба — Мачвански Метковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Metković',
  lat: 44.85617, lon: 19.54654,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Metković, poznato iz topografskog registra (potes/lokalitet: Njiva Erić Slavoljuba). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Metković iz gazetira (GeoNames 3195220), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 38'
  ]
},

{
  id: 'vin-8153',
  name: 'Suva Bara — Mačvanski Metković',
  local: 'Сува Бара — Мачвански Метковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Metković',
  lat: 44.85617, lon: 19.54654,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Metković, poznato iz topografskog registra (potes/lokalitet: Suva Bara). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Metković iz gazetira (GeoNames 3195220), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 37'
  ]
},

{
  id: 'vin-8154',
  name: 'Bara Veljača — Mačvanski Pričinović',
  local: 'Bara Veljača — Мачвански Причиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Pričinović',
  lat: 44.84974, lon: 19.63113,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Pričinović, poznato iz topografskog registra (potes/lokalitet: Bara Veljača). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Pričinović iz gazetira (GeoNames 3195961), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 31'
  ]
},

{
  id: 'vin-8155',
  name: 'Vrtlog in Tolić — Mačvanski Pričinović',
  local: 'Vrtlog in Tolić — Мачвански Причиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Mačvanski Pričinović',
  lat: 44.84974, lon: 19.63113,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Pričinović, poznato iz topografskog registra (potes/lokalitet: Vrtlog in Tolić). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Pričinović iz gazetira (GeoNames 3195961), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 33'
  ]
},

{
  id: 'vin-8156',
  name: 'Livade — Noćaj',
  local: 'Ливаде — Ноћај',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Noćaj',
  lat: 44.92677, lon: 19.55041,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Noćaj, poznato iz topografskog registra (potes/lokalitet: Livade). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Noćaj iz gazetira (GeoNames 3194474), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 18'
  ]
},

{
  id: 'vin-8157',
  name: 'Jelensko brdo — Radenković',
  local: 'Jelensko brdo — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz topografskog registra (potes/lokalitet: Jelensko brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković iz gazetira (GeoNames 3192138), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 13'
  ]
},

{
  id: 'vin-8158',
  name: 'Runjića brdo — Radenković',
  local: 'Runjića brdo — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz topografskog registra (potes/lokalitet: Runjića brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković iz gazetira (GeoNames 3192138), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 5'
  ]
},

{
  id: 'vin-8159',
  name: 'Skelica — Radenković',
  local: 'Skelica — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz topografskog registra (potes/lokalitet: Skelica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković iz gazetira (GeoNames 3192138), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 14'
  ]
},

{
  id: 'vin-8160',
  name: 'Alfirevića brdo - kasarske livade — Šabac',
  local: 'Алфиревића брдо - касарске ливаде — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Alfirevića brdo - kasarske livade). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 141'
  ]
},

{
  id: 'vin-8161',
  name: 'Bair-etivaža — Šabac',
  local: 'Баир-етиважа — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Bair-etivaža). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 144'
  ]
},

{
  id: 'vin-8162',
  name: 'Benske bare/ Jela — Šabac',
  local: 'Бенске баре/ Јела — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Benske bare/ Jela). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 147'
  ]
},

{
  id: 'vin-8163',
  name: 'Doktorovača 1 — Šabac',
  local: 'Докторовача 1 — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Doktorovača 1). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 140'
  ]
},

{
  id: 'vin-8164',
  name: 'Hala ‘’Proizvođač’’ Đeneralovaca — Šabac',
  local: 'Хала ‘’Произвођач’’ Ђенераловаца — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Hala ‘’Proizvođač’’ Đeneralovaca). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 146'
  ]
},

{
  id: 'vin-8165',
  name: 'Hipodrom — Šabac',
  local: 'Хиподром — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Hipodrom). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 149'
  ]
},

{
  id: 'vin-8166',
  name: 'Kamičak Pijaca — Šabac',
  local: 'Камичак Пијаца — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Kamičak Pijaca). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 145'
  ]
},

{
  id: 'vin-8167',
  name: 'Kanal at kasarske livade — Šabac',
  local: 'Канал ат касарске ливаде — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Kanal at kasarske livade). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 143'
  ]
},

{
  id: 'vin-8168',
  name: 'Ulica Janka Veselinovića — Šabac',
  local: 'Улица Јанка Веселиновића — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Ulica Janka Veselinovića). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 148'
  ]
},

{
  id: 'vin-8169',
  name: 'Zabran — Šabac',
  local: 'Забран — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Zabran). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 150'
  ]
},

{
  id: 'vin-8170',
  name: 'Krivača 1 — Skrađani',
  local: 'Krivača 1 — Скрађани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Skrađani',
  lat: 44.7537, lon: 19.4864,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Skrađani, poznato iz topografskog registra (potes/lokalitet: Krivača 1). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Skrađani iz gazetira (GeoNames 3190693), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 41'
  ]
},

{
  id: 'vin-8171',
  name: 'Krivača 2 — Skrađani',
  local: 'Krivača 2 — Скрађани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Skrađani',
  lat: 44.7537, lon: 19.4864,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Skrađani, poznato iz topografskog registra (potes/lokalitet: Krivača 2). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Skrađani iz gazetira (GeoNames 3190693), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 166'
  ]
},

{
  id: 'vin-8172',
  name: 'Stari Skrađani — Skrađani',
  local: 'Stari Skrađani — Скрађани',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Skrađani',
  lat: 44.7537, lon: 19.4864,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Skrađani, poznato iz topografskog registra (potes/lokalitet: Stari Skrađani). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Skrađani iz gazetira (GeoNames 3190693), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 123'
  ]
},

{
  id: 'vin-8173',
  name: 'Krušik — Slepčević',
  local: 'Krušik — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Krušik). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 135'
  ]
},

{
  id: 'vin-8174',
  name: 'Obrovac - Kućište — Slepčević',
  local: 'Obrovac - Kućište — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Obrovac - Kućište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 132'
  ]
},

{
  id: 'vin-8175',
  name: 'Osredak — Slepčević',
  local: 'Osredak — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Osredak). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 105'
  ]
},

{
  id: 'vin-8176',
  name: 'Slepčević',
  local: 'Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Slepčević). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 107'
  ]
},

{
  id: 'vin-8177',
  name: 'Crna bara — Štitar',
  local: 'Црна бара — Štitar',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Crna bara). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 99'
  ]
},

{
  id: 'vin-8178',
  name: 'Grmik — Štitar',
  local: 'Грмик — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Grmik). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 102'
  ]
},

{
  id: 'vin-8179',
  name: 'Istočna crkvina — Štitar',
  local: 'Источна црквина — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Istočna crkvina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 98'
  ]
},

{
  id: 'vin-8180',
  name: 'Jašarevača — Štitar',
  local: 'Јашаревача — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Jašarevača). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 101'
  ]
},

{
  id: 'vin-8181',
  name: 'Jasenovica — Štitar',
  local: 'Јасеновица — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Jasenovica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 90'
  ]
},

{
  id: 'vin-8182',
  name: 'Jerez — Štitar',
  local: 'Јерез — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Jerez). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 83'
  ]
},

{
  id: 'vin-8183',
  name: 'Njiva Nikole Maksimovića — Štitar',
  local: 'Њива Николе Максимовића — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Njiva Nikole Maksimovića). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 86'
  ]
},

{
  id: 'vin-8184',
  name: 'Potes — Štitar',
  local: 'Потес — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Potes). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 88'
  ]
},

{
  id: 'vin-8185',
  name: 'Šargića brdo in Kalem — Štitar',
  local: 'Шаргића брдо ин Калем — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Šargića brdo in Kalem). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 89'
  ]
},

{
  id: 'vin-8186',
  name: 'Seosko groblje — Štitar',
  local: 'Сеоско гробље — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Seosko groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 100'
  ]
},

{
  id: 'vin-8187',
  name: 'Tufegdžića zabran — Štitar',
  local: 'Туфегџића забран — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Tufegdžića zabran). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 87'
  ]
},

{
  id: 'vin-8188',
  name: 'Velika Gradina II — Štitar',
  local: 'Велика Градина ИИ — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar',
  lat: 44.79415, lon: 19.59529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Velika Gradina II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 82'
  ]
},

{
  id: 'vin-8189',
  name: 'Vranovača I — Zminjak',
  local: 'Vranovača I — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Zminjak',
  lat: 44.75711, lon: 19.4707,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zminjak, poznato iz topografskog registra (potes/lokalitet: Vranovača I). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zminjak iz gazetira (GeoNames 3186366), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 112'
  ]
},

{
  id: 'vin-8190',
  name: 'Vranovača II — Zminjak',
  local: 'Vranovača II — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Zminjak',
  lat: 44.75711, lon: 19.4707,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zminjak, poznato iz topografskog registra (potes/lokalitet: Vranovača II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zminjak iz gazetira (GeoNames 3186366), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 113'
  ]
},

{
  id: 'vin-8191',
  name: 'Krčevnine — Bogosavac',
  local: 'Krčevnine — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz topografskog registra (potes/lokalitet: Krčevnine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac iz gazetira (GeoNames 3203817), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 185'
  ]
},

{
  id: 'vin-8192',
  name: 'Okno — Bogosavac',
  local: 'Okno — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz topografskog registra (potes/lokalitet: Okno). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac iz gazetira (GeoNames 3203817), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 182'
  ]
},

{
  id: 'vin-8193',
  name: 'Đalmuša — Culjković',
  local: 'Ђалмуша — Цуљковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Culjković',
  lat: 44.66595, lon: 19.54562,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Culjković, poznato iz topografskog registra (potes/lokalitet: Đalmuša). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Culjković iz gazetira (GeoNames 3202281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 212'
  ]
},

{
  id: 'vin-8194',
  name: 'Dvorište Ekonomije — Dobrić',
  local: 'Dvorište Ekonomije — Добрић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Dobrić',
  lat: 44.70224, lon: 19.57931,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Dobrić, poznato iz topografskog registra (potes/lokalitet: Dvorište Ekonomije). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Dobrić iz gazetira (GeoNames 3201946), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 186'
  ]
},

{
  id: 'vin-8195',
  name: 'Logor at Crveno brdo — Lipolist',
  local: 'Logor at Crveno brdo — Липолист',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Lipolist',
  lat: 44.69783, lon: 19.50101,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Logor at Crveno brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 217'
  ]
},

{
  id: 'vin-8196',
  name: 'Deonice — Lojanice',
  local: 'Деонице — Лојанице',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Lojanice',
  lat: 44.63027, lon: 19.73786,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lojanice, poznato iz topografskog registra (potes/lokalitet: Deonice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lojanice iz gazetira (GeoNames 3196278), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 233'
  ]
},

{
  id: 'vin-8197',
  name: 'Bus — Maovi',
  local: 'Bus — Маови',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Maovi',
  lat: 44.69548, lon: 19.62529,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Maovi, poznato iz topografskog registra (potes/lokalitet: Bus). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Maovi iz gazetira (GeoNames 3195523), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 187'
  ]
},

{
  id: 'vin-8198',
  name: 'Luke — Matijevac',
  local: 'Луке — Матијевац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Matijevac',
  lat: 44.59694, lon: 19.66611,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Matijevac, poznato iz topografskog registra (potes/lokalitet: Luke). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Matijevac iz gazetira (GeoNames 3195374), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 232'
  ]
},

{
  id: 'vin-8199',
  name: 'Vračevac — Mehovine',
  local: 'Врачевац — Меховине',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Mehovine',
  lat: 44.64388, lon: 19.76677,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mehovine, poznato iz topografskog registra (potes/lokalitet: Vračevac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mehovine iz gazetira (GeoNames 3195279), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 236'
  ]
},

{
  id: 'vin-8200',
  name: 'Belo brdo — Petkovica',
  local: 'Belo brdo — Петковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Petkovica',
  lat: 44.66627, lon: 19.43923,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petkovica, poznato iz topografskog registra (potes/lokalitet: Belo brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petkovica iz gazetira (GeoNames 3193437), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 218'
  ]
},

{
  id: 'vin-8201',
  name: 'Gradište — Petkovica',
  local: 'Gradište — Петковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Petkovica',
  lat: 44.66627, lon: 19.43923,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petkovica, poznato iz topografskog registra (potes/lokalitet: Gradište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petkovica iz gazetira (GeoNames 3193437), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 222'
  ]
},

{
  id: 'vin-8202',
  name: 'Granik — Petkovica',
  local: 'Granik — Петковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Petkovica',
  lat: 44.66627, lon: 19.43923,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petkovica, poznato iz topografskog registra (potes/lokalitet: Granik). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petkovica iz gazetira (GeoNames 3193437), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 220'
  ]
},

{
  id: 'vin-8203',
  name: 'Strelačka — Radovašnica',
  local: 'Стрелачка — Радовашница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Radovašnica',
  lat: 44.64197, lon: 19.50963,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radovašnica, poznato iz topografskog registra (potes/lokalitet: Strelačka). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radovašnica iz gazetira (GeoNames 3256493), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 225'
  ]
},

{
  id: 'vin-8204',
  name: 'Šuma iznad Manastira — Radovašnica',
  local: 'Шума изнад Манастира — Радовашница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Radovašnica',
  lat: 44.64197, lon: 19.50963,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radovašnica, poznato iz topografskog registra (potes/lokalitet: Šuma iznad Manastira). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radovašnica iz gazetira (GeoNames 3256493), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 224'
  ]
},

{
  id: 'vin-8205',
  name: 'Ada — Skupljen',
  local: 'Ада — Скупљен',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Skupljen',
  lat: 44.65153, lon: 19.80797,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Skupljen, poznato iz topografskog registra (potes/lokalitet: Ada). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Skupljen iz gazetira (GeoNames 3217004), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 237'
  ]
},

{
  id: 'vin-8206',
  name: 'Potes — Varna',
  local: 'Потес — Варна',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Varna',
  lat: 44.67914, lon: 19.6515,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Varna, poznato iz topografskog registra (potes/lokalitet: Potes). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Varna iz gazetira (GeoNames 3188361), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 205'
  ]
},

{
  id: 'vin-8207',
  name: 'Trnjaci — Varna',
  local: 'Трњаци — Варна',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Varna',
  lat: 44.67914, lon: 19.6515,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Varna, poznato iz topografskog registra (potes/lokalitet: Trnjaci). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Varna iz gazetira (GeoNames 3188361), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 191'
  ]
},

{
  id: 'vin-8208',
  name: 'Batar (I) — Badovinci',
  local: 'Батар (И) — Бадовинци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva, Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Batar (I)). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, Карта 1, бр. 1'
  ]
},

{
  id: 'vin-8209',
  name: 'Brestine — Badovinci',
  local: 'Брестине — Бадовинци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Brestine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 3'
  ]
},

{
  id: 'vin-8210',
  name: 'Garibovac — Badovinci',
  local: 'Гарибовац — Бадовинци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Garibovac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 1'
  ]
},

{
  id: 'vin-8211',
  name: 'Groblje — Badovinci',
  local: 'Гробље — Бадовинци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 5'
  ]
},

{
  id: 'vin-8212',
  name: 'Paunića navoz — Badovinci',
  local: 'Паунића навоз — Бадовинци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Paunića navoz). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 6'
  ]
},

{
  id: 'vin-8213',
  name: 'Trnjaci — Badovinci',
  local: 'Трњаци — Бадовинци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Trnjaci). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 7'
  ]
},

{
  id: 'vin-8214',
  name: 'Crkvina — Beljin',
  local: 'Црквина — Бељин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Crkvina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 37'
  ]
},

{
  id: 'vin-8215',
  name: 'Gradušina - Bair — Beljin',
  local: 'Градушина - Баир — Бељин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Gradušina - Bair). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 38'
  ]
},

{
  id: 'vin-8216',
  name: 'Beljevina – Likića šuma — Bogosavac',
  local: 'Beljevina – Likića šuma — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz topografskog registra (potes/lokalitet: Beljevina – Likića šuma). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac iz gazetira (GeoNames 3203817), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 54'
  ]
},

{
  id: 'vin-8217',
  name: 'Krčevine — Bogosavac',
  local: 'Krčevine — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz topografskog registra (potes/lokalitet: Krčevine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac iz gazetira (GeoNames 3203817), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 55'
  ]
},

{
  id: 'vin-8218',
  name: 'Gaj u Rečanskoj mali — Bojić',
  local: 'Gaj u Rečanskoj mali — Бојић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Bojić',
  lat: 44.62576, lon: 19.63264,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bojić, poznato iz topografskog registra (potes/lokalitet: Gaj u Rečanskoj mali). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bojić iz gazetira (GeoNames 3203795), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 59'
  ]
},

{
  id: 'vin-8219',
  name: 'Ušće Klenovice — Ćukovine',
  local: 'Ушће Кленовице — Ћуковине',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Ćukovine',
  lat: 44.50785, lon: 19.67207,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ćukovine, poznato iz topografskog registra (potes/lokalitet: Ušće Klenovice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ćukovine iz gazetira (GeoNames 3216878), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 81'
  ]
},

{
  id: 'vin-8220',
  name: 'Đalamuša — Culjković',
  local: 'Ђаламуша — Цуљковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Culjković',
  lat: 44.66595, lon: 19.54562,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Culjković, poznato iz topografskog registra (potes/lokalitet: Đalamuša). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Culjković iz gazetira (GeoNames 3202281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 78'
  ]
},

{
  id: 'vin-8221',
  name: 'Gradužine — Debrc',
  local: 'Градужине — Дебрц',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Debrc',
  lat: 44.62271, lon: 19.9027,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Debrc, poznato iz topografskog registra (potes/lokalitet: Gradužine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Debrc iz gazetira (GeoNames 3202130), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 82'
  ]
},

{
  id: 'vin-8222',
  name: 'Grobnice — Debrc',
  local: 'Гробнице — Дебрц',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Debrc',
  lat: 44.62271, lon: 19.9027,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Debrc, poznato iz topografskog registra (potes/lokalitet: Grobnice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Debrc iz gazetira (GeoNames 3202130), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 83'
  ]
},

{
  id: 'vin-8223',
  name: 'Pećina Radašnica — Donja Trešnjica',
  local: 'Pećina Radašnica — Доња Трешњица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Donja Trešnjica',
  lat: 44.34423, lon: 19.173,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Donja Trešnjica, poznato iz topografskog registra (potes/lokalitet: Pećina Radašnica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Donja Trešnjica iz gazetira (GeoNames 3201608), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 90'
  ]
},

{
  id: 'vin-8224',
  name: 'Kućište — Duvanište',
  local: 'Kućište — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Kućište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 117'
  ]
},

{
  id: 'vin-8225',
  name: 'Staro selo – Selište — Duvanište',
  local: 'Staro selo – Selište — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Staro selo – Selište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 119'
  ]
},

{
  id: 'vin-8226',
  name: 'Potes — Gornja Zasavica',
  local: 'Potes — Горња Засавица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Gornja Zasavica',
  lat: 44.95448, lon: 19.48938,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Zasavica, poznato iz topografskog registra (potes/lokalitet: Potes). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Zasavica iz gazetira (GeoNames 3186754), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 142'
  ]
},

{
  id: 'vin-8227',
  name: 'Dolovi — Jazovnik',
  local: 'Долови — Јазовник',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Jazovnik',
  lat: 44.56399, lon: 19.87116,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Jazovnik, poznato iz topografskog registra (potes/lokalitet: Dolovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Jazovnik iz gazetira (GeoNames 3198736), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 153'
  ]
},

{
  id: 'vin-8228',
  name: 'Lese u Avlištu — Mačvanski Metković',
  local: 'Лесе у Авлишту — Мачвански Метковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Mačvanski Metković',
  lat: 44.85617, lon: 19.54654,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Metković, poznato iz topografskog registra (potes/lokalitet: Lese u Avlištu). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Metković iz gazetira (GeoNames 3195220), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 8'
  ]
},

{
  id: 'vin-8229',
  name: 'Preko puta lokaliteta Kutovi — Mačvanski Pričinović',
  local: 'Preko puta lokaliteta Kutovi — Мачвански Причиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Mačvanski Pričinović',
  lat: 44.84974, lon: 19.63113,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Pričinović, poznato iz topografskog registra (potes/lokalitet: Preko puta lokaliteta Kutovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Pričinović iz gazetira (GeoNames 3195961), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 204'
  ]
},

{
  id: 'vin-8230',
  name: 'Dumača – Šljunkara — Mišar',
  local: 'Думача – Шљункара — Мишар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Mišar',
  lat: 44.73456, lon: 19.75471,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mišar, poznato iz topografskog registra (potes/lokalitet: Dumača – Šljunkara). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mišar iz gazetira (GeoNames 3195029), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 232'
  ]
},

{
  id: 'vin-8231',
  name: 'Kućište — Orid',
  local: 'Kućište — Орид',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Orid',
  lat: 44.71026, lon: 19.79975,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Orid, poznato iz topografskog registra (potes/lokalitet: Kućište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Orid iz gazetira (GeoNames 3194012), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 254'
  ]
},

{
  id: 'vin-8232',
  name: 'Šančine — Petkovica',
  local: 'Šančine — Петковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Petkovica',
  lat: 44.66627, lon: 19.43923,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Petkovica, poznato iz topografskog registra (potes/lokalitet: Šančine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Petkovica iz gazetira (GeoNames 3193437), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 258'
  ]
},

{
  id: 'vin-8233',
  name: 'Čagalj — Provo',
  local: 'Чагаљ — Прово',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Provo, poznato iz topografskog registra (potes/lokalitet: Čagalj). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Provo iz gazetira (GeoNames 3192281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 278'
  ]
},

{
  id: 'vin-8234',
  name: 'Crkvina — Provo',
  local: 'Црквина — Прово',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Provo, poznato iz topografskog registra (potes/lokalitet: Crkvina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Provo iz gazetira (GeoNames 3192281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 277'
  ]
},

{
  id: 'vin-8235',
  name: 'Brestovi — Ravnaja',
  local: 'Брестови — Равнаја',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Ravnaja',
  lat: 44.4275, lon: 19.51056,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ravnaja, poznato iz topografskog registra (potes/lokalitet: Brestovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ravnaja iz gazetira (GeoNames 3191854), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 114'
  ]
},

{
  id: 'vin-8236',
  name: 'Bair — Šabac',
  local: 'Баир — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Bair). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 351'
  ]
},

{
  id: 'vin-8237',
  name: 'Doktorovača – Voćnjak — Šabac',
  local: 'Докторовача – Воћњак — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Doktorovača – Voćnjak). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 354'
  ]
},

{
  id: 'vin-8238',
  name: 'Jela – Benska bara412 — Šabac',
  local: 'Јела – Бенска бара412 — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Jela – Benska bara412). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 360'
  ]
},

{
  id: 'vin-8239',
  name: 'Kanal - Kasarske livade — Šabac',
  local: 'Канал - Касарске ливаде — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Kanal - Kasarske livade). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 362'
  ]
},

{
  id: 'vin-8240',
  name: 'Obrovac na Kućištu — Slepčević',
  local: 'Obrovac na Kućištu — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Obrovac na Kućištu). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 334'
  ]
},

{
  id: 'vin-8241',
  name: 'Vrtine u Crvenoj bari — Slepčević',
  local: 'Vrtine u Crvenoj bari — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Vrtine u Crvenoj bari). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 340'
  ]
},

{
  id: 'vin-8242',
  name: 'Mađarsko groblje — Suvo Selo',
  local: 'Мађарско гробље — Суво Село',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Suvo Selo',
  lat: 44.57852, lon: 19.93602,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Suvo Selo, poznato iz topografskog registra (potes/lokalitet: Mađarsko groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Suvo Selo iz gazetira (GeoNames 3189413), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 345'
  ]
},

{
  id: 'vin-8243',
  name: 'Kusanje — Svileuva',
  local: 'Kusanje — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Kusanje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 347'
  ]
},

{
  id: 'vin-8244',
  name: 'Janjići u Bogojevači — Uzveće',
  local: 'Janjići u Bogojevači — Узвеће',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Uzveće',
  lat: 44.87861, lon: 19.60356,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Uzveće, poznato iz topografskog registra (potes/lokalitet: Janjići u Bogojevači). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Uzveće iz gazetira (GeoNames 3188429), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 419'
  ]
},

{
  id: 'vin-8245',
  name: 'Gaćićevka u Kitogu - Kitog I — Varna',
  local: 'Гаћићевка у Китогу - Китог И — Варна',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Varna',
  lat: 44.67914, lon: 19.6515,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Varna, poznato iz topografskog registra (potes/lokalitet: Gaćićevka u Kitogu - Kitog I). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Varna iz gazetira (GeoNames 3188361), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 426'
  ]
},

{
  id: 'vin-8246',
  name: 'Kitog II — Varna',
  local: 'Китог ИИ — Варна',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Varna',
  lat: 44.67914, lon: 19.6515,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Varna, poznato iz topografskog registra (potes/lokalitet: Kitog II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Varna iz gazetira (GeoNames 3188361), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 427'
  ]
},

{
  id: 'vin-8247',
  name: 'Jusupovac — Velika Vranjska',
  local: 'Јусуповац — Велика Врањска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Velika Vranjska',
  lat: 44.69111, lon: 19.69333,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Velika Vranjska, poznato iz topografskog registra (potes/lokalitet: Jusupovac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Velika Vranjska iz gazetira (GeoNames 3200155), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 430'
  ]
},

{
  id: 'vin-8248',
  name: 'Prosje — Vukošić',
  local: 'Prosje — Вукошић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Vukošić',
  lat: 44.65404, lon: 19.71671,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vukošić, poznato iz topografskog registra (potes/lokalitet: Prosje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vukošić iz gazetira (GeoNames 3187052), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 436'
  ]
},

{
  id: 'vin-8249',
  name: 'Požar — Zminjak',
  local: 'Požar — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Zminjak',
  lat: 44.75711, lon: 19.4707,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zminjak, poznato iz topografskog registra (potes/lokalitet: Požar). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zminjak iz gazetira (GeoNames 3186366), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 440'
  ]
},

{
  id: 'vin-8250',
  name: 'Selište — Zminjak',
  local: 'Селиште — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podrinje and Mačva (Šabac, Bogatić, Vladimirci, Koceljeva, Krupanj, Ljubovija, Loznica, Mali Zvornik, Osečina, Ub), Zminjak',
  lat: 44.75711, lon: 19.4707,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zminjak, poznato iz topografskog registra (potes/lokalitet: Selište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zminjak iz gazetira (GeoNames 3186366), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 441'
  ]
},

{
  id: 'vin-8251',
  name: 'Bair — Beljin',
  local: 'Баир — Бељин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Bair). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 272'
  ]
},

{
  id: 'vin-8252',
  name: 'Graduština — Beljin',
  local: 'Градуштина — Бељин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Graduština). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 269'
  ]
},

{
  id: 'vin-8253',
  name: 'Kuće — Beljin',
  local: 'Куће — Бељин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Kuće). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 273'
  ]
},

{
  id: 'vin-8254',
  name: 'Ravnice — Beljin',
  local: 'Равнице — Бељин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Ravnice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 270'
  ]
},

{
  id: 'vin-8255',
  name: 'Tokalićevka — Beljin',
  local: 'Токалићевка — Бељин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Tokalićevka). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 275'
  ]
},

{
  id: 'vin-8256',
  name: 'Gradužina — Debrc',
  local: 'Градужина — Дебрц',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Debrc',
  lat: 44.62271, lon: 19.9027,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Debrc, poznato iz topografskog registra (potes/lokalitet: Gradužina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Debrc iz gazetira (GeoNames 3202130), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 264'
  ]
},

{
  id: 'vin-8257',
  name: 'Kisela voda — Krnić',
  local: 'Кисела вода — Крнић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Krnić',
  lat: 44.58944, lon: 19.86231,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Krnić, poznato iz topografskog registra (potes/lokalitet: Kisela voda). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Krnić iz gazetira (GeoNames 3197182), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 262'
  ]
},

{
  id: 'vin-8258',
  name: 'Grčka bara — Mesarci',
  local: 'Грчка бара — Месарци',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Mesarci',
  lat: 44.61735, lon: 19.93168,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mesarci, poznato iz topografskog registra (potes/lokalitet: Grčka bara). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mesarci iz gazetira (GeoNames 3195236), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 271'
  ]
},

{
  id: 'vin-8259',
  name: 'Svračjak (B) — Miokus',
  local: 'Svračjak (B) — Миокус',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Miokus',
  lat: 44.70411, lon: 19.82696,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Miokus, poznato iz topografskog registra (potes/lokalitet: Svračjak (B)). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Miokus iz gazetira (GeoNames 3195068), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 265'
  ]
},

{
  id: 'vin-8260',
  name: 'Groblje — Mišar',
  local: 'Гробље — Мишар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Mišar',
  lat: 44.73456, lon: 19.75471,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mišar, poznato iz topografskog registra (potes/lokalitet: Groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mišar iz gazetira (GeoNames 3195029), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 250'
  ]
},

{
  id: 'vin-8261',
  name: 'Staro selo — Mišar',
  local: 'Старо село — Мишар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Mišar',
  lat: 44.73456, lon: 19.75471,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mišar, poznato iz topografskog registra (potes/lokalitet: Staro selo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mišar iz gazetira (GeoNames 3195029), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 249'
  ]
},

{
  id: 'vin-8262',
  name: 'Ada - Pesadin — Provo',
  local: 'Ада - Песадин — Прово',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Provo, poznato iz topografskog registra (potes/lokalitet: Ada - Pesadin). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Provo iz gazetira (GeoNames 3192281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 268'
  ]
},

{
  id: 'vin-8263',
  name: 'Crkvina Duboka mala — Provo',
  local: 'Црквина Дубока мала — Прово',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Provo, poznato iz topografskog registra (potes/lokalitet: Crkvina Duboka mala). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Provo iz gazetira (GeoNames 3192281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 266'
  ]
},

{
  id: 'vin-8264',
  name: 'Crkvine — Provo',
  local: 'Црквине — Прово',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Provo, poznato iz topografskog registra (potes/lokalitet: Crkvine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Provo iz gazetira (GeoNames 3192281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 260'
  ]
},

{
  id: 'vin-8265',
  name: 'Selište — Provo',
  local: 'Селиште — Provo',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Provo, poznato iz topografskog registra (potes/lokalitet: Selište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Provo iz gazetira (GeoNames 3192281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 259'
  ]
},

{
  id: 'vin-8266',
  name: 'Begluk - Bara II — Šabac',
  local: 'Беглук - Бара ИИ — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Begluk - Bara II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 254'
  ]
},

{
  id: 'vin-8267',
  name: 'Dumača Šljunkara — Šabac',
  local: 'Думача Шљункара — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Dumača Šljunkara). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 248'
  ]
},

{
  id: 'vin-8268',
  name: 'Obala Dumače — Šabac',
  local: 'Обала Думаче — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Obala Dumače). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 247'
  ]
},

{
  id: 'vin-8269',
  name: 'Mađar groblje — Suvo selo',
  local: 'Мађар гробље — Суво село',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Suvo selo',
  lat: 44.57852, lon: 19.93602,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Suvo selo, poznato iz topografskog registra (potes/lokalitet: Mađar groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Suvo selo iz gazetira (GeoNames 3189413), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 274'
  ]
},

{
  id: 'vin-8270',
  name: 'Petkovac — Vlasanica',
  local: 'Петковац — Власаница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Posavina, Vlasanica',
  lat: 44.60679, lon: 19.87084,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vlasanica, poznato iz topografskog registra (potes/lokalitet: Petkovac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vlasanica iz gazetira (GeoNames 3187523), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 263'
  ]
},

{
  id: 'vin-8271',
  name: 'Utrina — Orid',
  local: 'Utrina — Орид',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Orid',
  lat: 44.71026, lon: 19.79975,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Orid, poznato iz topografskog registra (potes/lokalitet: Utrina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Orid iz gazetira (GeoNames 3194012), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'vin-8272',
  name: 'Debelo brdo I — Batalage',
  local: 'Дебело брдо И — Баталаге',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Batalage',
  lat: 44.52266, lon: 19.86402,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Batalage, poznato iz topografskog registra (potes/lokalitet: Debelo brdo I). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Batalage iz gazetira (GeoNames 3216859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 294'
  ]
},

{
  id: 'vin-8273',
  name: 'Debelo brdo II — Batalage',
  local: 'Дебело брдо ИИ — Баталаге',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Batalage',
  lat: 44.52266, lon: 19.86402,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Batalage, poznato iz topografskog registra (potes/lokalitet: Debelo brdo II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Batalage iz gazetira (GeoNames 3216859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 292'
  ]
},

{
  id: 'vin-8274',
  name: 'ĆukovineKlenovica or Ćukovine Ušće Klenovice — Ćukovine',
  local: 'ЋуковинеКленовица ор Ћуковине Ушће Кленовице — Ћуковине',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Ćukovine',
  lat: 44.50785, lon: 19.67207,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ćukovine, poznato iz topografskog registra (potes/lokalitet: ĆukovineKlenovica or Ćukovine Ušće Klenovice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ćukovine iz gazetira (GeoNames 3216878), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 307'
  ]
},

{
  id: 'vin-8275',
  name: 'Bodnjik Obodnjik — Družetić',
  local: 'Бодњик Ободњик — Дружетић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Družetić',
  lat: 44.42409, lon: 19.8582,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Družetić, poznato iz topografskog registra (potes/lokalitet: Bodnjik Obodnjik). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Družetić iz gazetira (GeoNames 3201140), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 286'
  ]
},

{
  id: 'vin-8276',
  name: 'Vis — Družetić',
  local: 'Вис — Дружетић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Družetić',
  lat: 44.42409, lon: 19.8582,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Družetić, poznato iz topografskog registra (potes/lokalitet: Vis). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Družetić iz gazetira (GeoNames 3201140), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 288'
  ]
},

{
  id: 'vin-8277',
  name: 'Glavičica - Jagodina — Galović',
  local: 'Главичица - Јагодина — Галовић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Galović',
  lat: 44.47935, lon: 19.59974,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Galović, poznato iz topografskog registra (potes/lokalitet: Glavičica - Jagodina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Galović iz gazetira (GeoNames 3200728), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 311'
  ]
},

{
  id: 'vin-8278',
  name: 'Rimsko groblje — Gornja Sipulja',
  local: 'Rimsko groblje — Горња Сипуља',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Gornja Sipulja',
  lat: 44.51362, lon: 19.55457,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Sipulja, poznato iz topografskog registra (potes/lokalitet: Rimsko groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Sipulja iz gazetira (GeoNames 3316921), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 313'
  ]
},

{
  id: 'vin-8279',
  name: 'Grad II — Gradojević',
  local: 'Grad II — Градојевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Gradojević',
  lat: 44.50265, lon: 19.62826,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gradojević, poznato iz topografskog registra (potes/lokalitet: Grad II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gradojević iz gazetira (GeoNames 3199675), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 308'
  ]
},

{
  id: 'vin-8280',
  name: 'Ćevkića brdo — Koceljeva',
  local: 'Ћевкића брдо — Коцељева',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Koceljeva',
  lat: 44.47361, lon: 19.81167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Koceljeva, poznato iz topografskog registra (potes/lokalitet: Ćevkića brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Koceljeva iz gazetira (GeoNames 3197946), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 301'
  ]
},

{
  id: 'vin-8281',
  name: 'Dragina mala — Koceljeva',
  local: 'Драгина мала — Коцељева',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Koceljeva',
  lat: 44.47361, lon: 19.81167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Koceljeva, poznato iz topografskog registra (potes/lokalitet: Dragina mala). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Koceljeva iz gazetira (GeoNames 3197946), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 289'
  ]
},

{
  id: 'vin-8282',
  name: 'Orašje — Koceljeva',
  local: 'Орашје — Коцељева',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Koceljeva',
  lat: 44.47361, lon: 19.81167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Koceljeva, poznato iz topografskog registra (potes/lokalitet: Orašje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Koceljeva iz gazetira (GeoNames 3197946), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 290'
  ]
},

{
  id: 'vin-8283',
  name: 'Jaričište 1 — Lajkovac',
  local: 'Јаричиште 1 — Лајковац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Lajkovac',
  lat: 44.36944, lon: 20.16528,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lajkovac, poznato iz topografskog registra (potes/lokalitet: Jaričište 1). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lajkovac iz gazetira (GeoNames 788812), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 281'
  ]
},

{
  id: 'vin-8284',
  name: 'Crkvine — Mali borak',
  local: 'Црквине — Мали борак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Mali borak',
  lat: 44.47843, lon: 20.22748,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mali borak, poznato iz topografskog registra (potes/lokalitet: Crkvine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mali borak iz gazetira (GeoNames 788276), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 283'
  ]
},

{
  id: 'vin-8285',
  name: 'Masinske njive — Mali borak',
  local: 'Масинске њиве — Мали борак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Mali borak',
  lat: 44.47843, lon: 20.22748,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mali borak, poznato iz topografskog registra (potes/lokalitet: Masinske njive). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mali borak iz gazetira (GeoNames 788276), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 282'
  ]
},

{
  id: 'vin-8286',
  name: 'Mali Bračinac — Pomijača',
  local: 'Mali Bračinac — Помијача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Pomijača',
  lat: 44.52972, lon: 19.54981,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Pomijača, poznato iz topografskog registra (potes/lokalitet: Mali Bračinac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Pomijača iz gazetira (GeoNames 3216896), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 316'
  ]
},

{
  id: 'vin-8287',
  name: 'Kik III — Svileuva',
  local: 'Kik III — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Kik III). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 298'
  ]
},

{
  id: 'vin-8288',
  name: 'Kućerine II at Ristivojčevića mala — Svileuva',
  local: 'Kućerine II at Ristivojčevića mala — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Kućerine II at Ristivojčevića mala). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 300'
  ]
},

{
  id: 'vin-8289',
  name: 'Puretići — Svileuva',
  local: 'Puretići — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Puretići). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 299'
  ]
},

{
  id: 'vin-8290',
  name: 'Rtovi — Svileuva',
  local: 'Rtovi — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Rtovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 297'
  ]
},

{
  id: 'vin-8291',
  name: 'Šarampov — Tekeriš',
  local: 'Šarampov — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Tekeriš',
  lat: 44.55726, lon: 19.5297,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tekeriš, poznato iz topografskog registra (potes/lokalitet: Šarampov). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tekeriš iz gazetira (GeoNames 3189175), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 321'
  ]
},

{
  id: 'vin-8292',
  name: 'Srebrne rupe — Tekeriš',
  local: 'Srebrne rupe — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Tekeriš',
  lat: 44.55726, lon: 19.5297,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tekeriš, poznato iz topografskog registra (potes/lokalitet: Srebrne rupe). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tekeriš iz gazetira (GeoNames 3189175), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 317'
  ]
},

{
  id: 'vin-8293',
  name: 'Vodenčina — Tekeriš',
  local: 'Vodenčina — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Tekeriš',
  lat: 44.55726, lon: 19.5297,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tekeriš, poznato iz topografskog registra (potes/lokalitet: Vodenčina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tekeriš iz gazetira (GeoNames 3189175), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 319'
  ]
},

{
  id: 'vin-8294',
  name: 'Male livade — Ub',
  local: 'Мале ливаде — Уб',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Ub',
  lat: 44.45611, lon: 20.07389,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ub, poznato iz topografskog registra (potes/lokalitet: Male livade). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ub iz gazetira (GeoNames 784795), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 280'
  ]
},

{
  id: 'vin-8295',
  name: 'Šume — Zukve',
  local: 'Шуме — Зукве',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, Tamnava i Kolubara, Zukve',
  lat: 44.47219, lon: 19.85267,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zukve, poznato iz topografskog registra (potes/lokalitet: Šume). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zukve iz gazetira (GeoNames 3186309), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 291'
  ]
},
);
