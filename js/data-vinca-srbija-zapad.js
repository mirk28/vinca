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
  descEn: 'Settlement on a plateau of 1.76 ha, one of two Vinča sites that Trbuhović and Vasiljević recorded in the territory of Štitar; the other is Lug (see vin-8103). The Šabac volume of Arheološka građa Srbije names both by locus, and for Belajevac, beside the Vinča horizon, it also notes an Iron Age one. Trbuhović and Vasiljević, Chapman, and Stojić and Cerović list it as Vinča, and Trbuhović and Vasiljević assign it to the Vinča–Pločnik phase. Plastic art has not been published. The coordinate is the locus Belajevac from the GeoNames gazetteer, the only toponym of that name near Štitar, about 1.7 km from the village; the settlement’s position within the locus has not been published.',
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
  descEn: 'Field site entered in the register of immovable cultural property; according to the published determination it is a prehistoric settlement of the Vinča–Pločnik phase. Plastic art has not been published and it is not known where the collected material is kept. The coordinate is from the register of immovable cultural property and shows the terrain itself.',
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
  descEn: 'Settlement on the Kik hillock, about ten kilometres from Koceljeva. By the character of the surface material it is linked with the final phase of the Vinča culture and the earlier Eneolithic — a determination drawn from surface pottery, without stratigraphic confirmation. Plastic art has not been published. The coordinate is from the register of immovable cultural property and shows the hillock itself.',
  src: [
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Брежуљак „Кик" код села Свилеуве (запис 111988)',
    'Арсић, Р. 2006. Кик. У: Споменичко наслеђе Колубарског и Мачванског округа. Ваљево: Завод за заштиту споменика културе Ваљево, 114',
    'Blagojević, M. 1990. Neolitska naselja u dolini Kolubare. Valjevo: Narodni muzej Valjevo',
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 111988, preuzeto 2026-08-21'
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
  descEn: 'One of three sites discovered by rescue excavations at the Tamnava coal mine, together with Masinske njive and Jaričište. Until that work it was believed that Tamnava had no large Neolithic settlements; the excavations showed continuous occupation from the Middle Neolithic to the Bronze Age and thereby substantially changed the archaeological map of this part of Serbia. The ground-stone industry has been published, while plastic art has not been published separately and the phase has not been determined. The coordinate is the centre of the village of Kalenić, and the site has since been taken into the mine.',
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
  descEn: 'The earliest finds in the municipality of Ub come from Trlić, Kalinovac and Brgule (see vin-806, vin-807) and are assigned to the Vinča culture. These are surface finds without excavation; the extent of the settlement, plastic art and phase are unknown. The coordinate is the centre of the village.',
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
  descEn: 'Finds of the Vinča culture collected in the territory of Kalinovac, in the same series as Trlić (see vin-805) and Brgule (see vin-807). Without excavation, without published plastic art and without a determined phase. The coordinate is the centre of the village.',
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
  descEn: 'Finds of the Vinča culture in the territory of Brgule, the third in the series of Ub surface sites (see vin-805, vin-806). The extent of the settlement, plastic art and phase are unknown. The coordinate is the centre of the village.',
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
  descEn: 'Hillfort settlement on a steep hill above the Đetinja gorge, at 666 m above sea level, eleven kilometres west of Užice. Three occupation horizons have been established: the lowest belongs to the Neolithic, the middle to the Vinča–Pločnik phase, the third to the Bronze Age. This is one of the rare catalogue entries for a Vinča settlement on a dominant elevation in western Serbia. Plastic art has not been published. The coordinate is the centre of the village of Stapari, and the site is on the elevation outside the village.',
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
  descEn: 'Vinča site at the locus Šalitrena pećina, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117302, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-810',
  name: 'Ilića brdo — Čučuge',
  local: 'Илића брдо — Чучуге',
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
  desc: 'Vinčansko nalazište na potezu Ilića brdo, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Ilića brdo, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 106734, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-811',
  name: 'Panađurište — Komirić',
  local: 'Панађуриште — Комирић',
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
  desc: 'Vinčansko nalazište na potezu Panađurište, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Panađurište, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 113736, preuzeto 2026-08-21'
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
  descEn: 'Vinča site at the locus Gradac, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Vidin grad, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Radašnica, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Crkvina, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Šanac u Grabovici, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 18'
  ]
},

{
  id: 'vin-818',
  name: 'Ante — Jadranska Lešnica',
  local: 'Анте — Јадранска Лешница',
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
  descEn: 'Vinča site at the locus Ante, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Velike livade, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Prosek, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Zabran, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Priljevska crkva, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Bojića ada, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Vladića brdo, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Lipovica, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Vidojevica, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Kik, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Škola, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site at the locus Ševarine, with a coordinate from a published source. Plastic art has not been published in open form and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 98',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 322'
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
  descEn: 'Vinča site near the settlement of Donji Dobrić, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Donji Dobrić, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 330'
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
  descEn: 'Vinča site near the settlement of Bogosavac, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bogosavac, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 152',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 58'
  ]
},

{
  id: 'vin-833',
  name: 'Lug u Rubnjači — Crna bara',
  local: 'Луг у Рубњачи — Црна бара',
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
  descEn: 'Vinča site near the settlement of Crna bara, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Crna bara, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Crna bara, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Crna bara, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Drenovac, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Drenovac, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Duvanište, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Duvanište, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 130'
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
  descEn: 'Vinča site near the settlement of Glušci, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Glušci, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Glušci, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Glušci, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Glušci, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Glušci, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 12',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 128'
  ]
},

{
  id: 'vin-841',
  name: 'Spomenik na Bubanji — Glušci',
  local: 'Споменик на Бубањи — Глушци',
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
  descEn: 'Vinča site near the settlement of Glušci, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Glušci, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Glušci, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Glušci, not the location of the site itself.',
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
  region: 'Sremski okrug, grad Sremska Mitrovica, Gornja Zasavica',
  lat: 44.95448, lon: 19.48938,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Zasavica, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Zasavica, ne položaj samog nalazišta.',
  descEn: 'Vinča site near the settlement of Gornja Zasavica, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Gornja Zasavica, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Klenje, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Klenje, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Mačvanski Pričinović, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Pričinović, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 35'
  ]
},

{
  id: 'vin-851',
  name: 'Panjevi u Kutovima — Mačvanski Pričinović',
  local: 'Пањеви у Кутовима — Мачвански Причиновић',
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
  descEn: 'Vinča site near the settlement of Mačvanski Pričinović, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Pričinović, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 32'
  ]
},

{
  id: 'vin-852',
  name: 'Ruma u Ratkovici — Mačvanski Pričinović',
  local: 'Рума у Ратковици — Мачвански Причиновић',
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
  descEn: 'Vinča site near the settlement of Mačvanski Pričinović, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Pričinović, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Petlovača, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Petlovača, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Petlovača, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Petlovača, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Petlovača, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Petlovača, not the location of the site itself.',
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
  region: 'Sremski okrug, grad Sremska Mitrovica, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković, ne položaj samog nalazišta.',
  descEn: 'Vinča site near the settlement of Radenković, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Radenković, not the location of the site itself.',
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
  region: 'Sremski okrug, grad Sremska Mitrovica, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković, ne položaj samog nalazišta.',
  descEn: 'Vinča site near the settlement of Radenković, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Radenković, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Ribari, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ribari, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Ribari, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ribari, not the location of the site itself.',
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
  region: 'Mačvanski okrug, Mačva, Ribari, Krkovača',
  lat: 44.70167, lon: 19.40694,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Krkovača u ataru Ribara. Topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je potes Krkovača iz gazetira GeoNames, jedini toponim tog imena u zemlji, oko 1,7 km od centra sela; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Krkovača in the territory of Ribari. The 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the locus Krkovača from the GeoNames gazetteer, the only toponym of that name in the country, about 1.7 km from the village centre; the site’s position within the locus has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 174',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 305'
  ]
},

{
  id: 'vin-861',
  name: 'Kućište u Lugu — Ribari',
  local: 'Кућиште у Лугу — Рибари',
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
  descEn: 'Vinča site near the settlement of Ribari, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ribari, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Ribari, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ribari, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Ribari, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ribari, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Ribari, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ribari, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Skrađani, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Skrađani, not the location of the site itself.',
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
  region: 'Mačvanski okrug, Mačva, Skrađani, Jerez',
  lat: 44.74098, lon: 19.48045,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira, po jednoznačnom poklapanju imena kod naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Jerez kod naselja Skrađani. Koordinata je potes Jerez iz gazetira (GeoNames 3255887), jedini toponim tog imena u okolini naselja; tačan nalazni položaj nije objavljen, pa je pouzdanost srednja. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Jerez near the settlement of Skrađani. The coordinate is the locus Jerez from the gazetteer (GeoNames 3255887), the only toponym of that name in the settlement’s vicinity; the exact findspot has not been published, so confidence is medium. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site near the settlement of Slepčević, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Slepčević, not the location of the site itself.',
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
  region: 'Mačvanski okrug, Mačva, Slepčević, Ševar',
  lat: 44.76222, lon: 19.56944,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira, po jednoznačnom poklapanju imena kod naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Ševar kod naselja Slepčević. Koordinata je potes Ševar iz gazetira (GeoNames 3316727), jedini toponim tog imena u okolini naselja; tačan nalazni položaj nije objavljen, pa je pouzdanost srednja. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Ševar near the settlement of Slepčević. The coordinate is the locus Ševar from the gazetteer (GeoNames 3316727), the only toponym of that name in the settlement’s vicinity; the exact findspot has not been published, so confidence is medium. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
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
  descEn: 'Vinča site near the settlement of Slepčević, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Slepčević, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 136',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 338',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 107'
  ]
},

{
  id: 'vin-872',
  name: 'Jasenik u Anovači — Uzveće',
  local: 'Јасеник у Ановачи — Узвеће',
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
  descEn: 'Vinča site near the settlement of Uzveće, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Uzveće, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Uzveće, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Uzveće, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Zminjak, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Zminjak, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Bela Reka, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bela Reka, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Bogosavac, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bogosavac, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Bojić, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bojić, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 207'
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
  descEn: 'Vinča site near the settlement of Čokešina, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Čokešina, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Desić, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Desić, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Dobrić, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Dobrić, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Gornja Vranjska, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Gornja Vranjska, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Gornja Vranjska, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Gornja Vranjska, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 192',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 430'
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
  descEn: 'Vinča site near the settlement of Grušić, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Grušić, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Maovi, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Maovi, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Metlić, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Metlić, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Miloševac, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Miloševac, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Miloševac, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Miloševac, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Nakučani, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Nakučani, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 195',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 238'
  ]
},

{
  id: 'vin-890',
  name: 'Đurićevka u Stojici — Nakučani',
  local: 'Ђурићевка у Стојици — Накучани',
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
  descEn: 'Vinča site near the settlement of Nakučani, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Nakučani, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 199'
  ]
},

{
  id: 'vin-891',
  name: 'Krčevine u Stojića mali — Nakučani',
  local: 'Крчевине у Стојића мали — Накучани',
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
  descEn: 'Vinča site near the settlement of Nakučani, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Nakučani, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 198'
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
  descEn: 'Vinča site near the settlement of Pocerski Metković, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Pocerski Metković, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Riđake, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Riđake, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Rumska, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Rumska, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Sinošević, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Sinošević, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 202'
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
  descEn: 'Vinča site near the settlement of Vladimirci, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Vladimirci, not the location of the site itself.',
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
  region: 'Mačvanski okrug, Pocerina, Vukošić, Lipovica',
  lat: 44.65695, lon: 19.67678,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Lipovica u ataru Vukošića. Topografski prilog iz 2023. položaj ocenjuje kao veoma približno poznat, pa pouzdanost ostaje srednja i uz imenovan toponim. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je potes Lipovica iz gazetira GeoNames, jedini toponim tog imena u okolini sela, oko 3,2 km od centra; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Lipovica in the territory of Vukošić. The 2023 topographic supplement rates the position as only very approximately known, so confidence remains medium even with a named toponym. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the locus Lipovica from the GeoNames gazetteer, the only toponym of that name near the village, about 3.2 km from the centre; the site’s position within the locus has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 194',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 435'
  ]
},

{
  id: 'vin-8101',
  name: 'Brdo u Mirkovači — Cerovac',
  local: 'Брдо у Мирковачи — Церовац',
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
  descEn: 'Vinča site near the settlement of Cerovac, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Cerovac, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 239'
  ]
},

{
  id: 'vin-8102',
  name: 'Šanac—Šančina — Gornja Vranjska',
  local: 'Шанац—Шанчина — Горња Врањска',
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
  descEn: 'Vinča site near the settlement of Gornja Vranjska, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Gornja Vranjska, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Jelenča, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Jelenča, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Mala Vranjska, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mala Vranjska, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Mala Vranjska, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mala Vranjska, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Mala Vranjska, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mala Vranjska, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Miokus, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Miokus, not the location of the site itself.',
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
  descEn: 'Vinča site near the settlement of Miokus, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Miokus, not the location of the site itself.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 255',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 265'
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
  descEn: 'Vinča site near the settlement of Žabar, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Žabar, not the location of the site itself.',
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
  region: 'Mačvanski okrug, grad Šabac, Bukor',
  lat: 44.49523, lon: 19.57116,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bukor, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bukor, ne položaj samog nalazišta.',
  descEn: 'Vinča site near the settlement of Bukor, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bukor, not the location of the site itself.',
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
  region: 'Mačvanski okrug, grad Loznica, Gornja Sipulja, Stepanovo brdo',
  lat: 44.50807, lon: 19.54437,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Stepanovo brdo kod naselja Gornja Sipulja, sa koordinatom objavljenom u katalogu Arheološke građe Srbije. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Stepanovo brdo near the settlement of Gornja Sipulja, with a coordinate published in the catalogue Arheološka građa Srbije. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 314',
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 22'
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
  region: 'Mačvanski okrug, Koceljeva, Gradojević',
  lat: 44.50265, lon: 19.62826,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gradojević, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gradojević, ne položaj samog nalazišta.',
  descEn: 'Vinča site near the settlement of Gradojević, known from survey and topographic registers. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Gradojević, not the location of the site itself.',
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
  region: 'Mačvanski okrug, grad Loznica, Pomijača, Veliki Bračinac',
  lat: 44.53502, lon: 19.55737,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Veliki Bračinac kod naselja Pomijača, sa koordinatom objavljenom u katalogu Arheološke građe Srbije. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Veliki Bračinac near the settlement of Pomijača, with a coordinate published in the catalogue Arheološka građa Srbije. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 315',
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 77'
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
  descEn: 'Vinča site near the settlement of Banjevac, known from the topographic register (toponym/locality: Turska karaula - Busija). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Banjevac from the gazetteer (GeoNames 3204534), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 357'
  ]
},

{
  id: 'vin-8117',
  name: 'Matići — Krasava',
  local: 'Матићи — Красава',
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
  descEn: 'Vinča site near the settlement of Krasava, known from the topographic register (toponym/locality: Matići). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Krasava from the gazetteer (GeoNames 3197358), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 359',
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, Карта 1, бр. 51'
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
  descEn: 'Vinča site near the settlement of Krupanj, known from the topographic register (toponym/locality: Sklopovi). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Krupanj from the gazetteer (GeoNames 3197111), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Ljubovija, known from the topographic register (toponym/locality: Hram). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ljubovija from the gazetteer (GeoNames 3196331), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Braničevski okrug, Malo Crniće, Salakovac',
  lat: 44.58735, lon: 21.27306,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Salakovac, poznato iz topografskog registra (potes/lokalitet: Bresje I Nalazišta iz mlađeg). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Salakovac iz gazetira (GeoNames 786134), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Salakovac, known from the topographic register (toponym/locality: Bresje I Nalazišta iz mlađeg). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Salakovac from the gazetteer (GeoNames 786134), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Braničevski okrug, Golubac, Vinci',
  lat: 44.71099, lon: 21.60613,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vinci, poznato iz topografskog registra (potes/lokalitet: Obala Dunava). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vinci iz gazetira (GeoNames 784425), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Vinci, known from the topographic register (toponym/locality: Obala Dunava). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Vinci from the gazetteer (GeoNames 784425), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Braničevski okrug, Golubac, Vinci',
  lat: 44.71099, lon: 21.60613,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vinci, poznato iz topografskog registra (potes/lokalitet: Umka). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vinci iz gazetira (GeoNames 784425), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Vinci, known from the topographic register (toponym/locality: Umka). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Vinci from the gazetteer (GeoNames 784425), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Bradić, known from the topographic register (toponym/locality: Kućerine). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bradić from the gazetteer (GeoNames 3203588), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Bradić, known from the topographic register (toponym/locality: Mramorje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bradić from the gazetteer (GeoNames 3203588), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Jadar i Lešnica, Donja Badanja, Metlik',
  lat: 44.48440, lon: 19.47983,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Metlik kod naselja Donja Badanja, sa koordinatom objavljenom u katalogu Arheološke građe Srbije. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Metlik near the settlement of Donja Badanja, with a coordinate published in the catalogue Arheološka građa Srbije. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 350',
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 26'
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
  descEn: 'Vinča site near the settlement of Donja Sipulja, known from the topographic register (toponym/locality: Staro selo). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Donja Sipulja from the gazetteer (GeoNames 3201627), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Gornja Badanja, known from the topographic register (toponym/locality: Orlovac - Jerinin grad). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Gornja Badanja from the gazetteer (GeoNames 3200296), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Milina, known from the topographic register (toponym/locality: Detinji Potok). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Milina from the gazetteer (GeoNames 3195124), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Jadar i Lešnica, Milina, Spasovine',
  lat: 44.57790, lon: 19.46085,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Spasovine kod naselja Milina, sa koordinatom objavljenom u katalogu Arheološke građe Srbije. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Spasovine near the settlement of Milina, with a coordinate published in the catalogue Arheološka građa Srbije. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 323',
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 69'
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
  descEn: 'Vinča site near the settlement of Milina, known from the topographic register (toponym/locality: Staro selo). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Milina from the gazetteer (GeoNames 3195124), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 325'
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
  descEn: 'Vinča site near the settlement of Tršić, known from the topographic register (toponym/locality: Velika livada). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Tršić from the gazetteer (GeoNames 3188725), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 341'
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
  descEn: 'Vinča site near the settlement of Banovo polje, known from the topographic register (toponym/locality: Žurica greda). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Banovo polje from the gazetteer (GeoNames 3204517), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 11'
  ]
},

{
  id: 'vin-8137',
  name: 'Kućište I — Duvanište',
  local: 'Кућиште I — Дуваниште',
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
  descEn: 'Vinča site near the settlement of Duvanište, known from the topographic register (toponym/locality: Kućište I). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Duvanište from the gazetteer (GeoNames 3200932), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 9',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 117'
  ]
},

{
  id: 'vin-8138',
  name: 'Kućište II — Duvanište',
  local: 'Кућиште II — Дуваниште',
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
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Kućište II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Duvanište, known from the topographic register (toponym/locality: Kućište II). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Duvanište from the gazetteer (GeoNames 3200932), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 121'
  ]
},

{
  id: 'vin-8139',
  name: 'Obrovac — Duvanište',
  local: 'Обровац — Дуваниште',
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
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Obrovac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Duvanište, known from the topographic register (toponym/locality: Obrovac). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Duvanište from the gazetteer (GeoNames 3200932), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 122'
  ]
},

{
  id: 'vin-8140',
  name: 'Borina — Lipolist',
  local: 'Борина — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Borina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 154'
  ]
},

{
  id: 'vin-8141',
  name: 'Brdanjak/ Bradnjak — Lipolist',
  local: 'Брдањак/ Брадњак — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Brdanjak/ Bradnjak). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 156'
  ]
},

{
  id: 'vin-8142',
  name: 'Breg u Milački — Lipolist',
  local: 'Брег у Милачки — Липолист',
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
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Breg u Milački). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Breg u Milački). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 163'
  ]
},

{
  id: 'vin-8144',
  name: 'Kućni plac Janka Topalovica — Lipolist',
  local: 'Кућни плац Јанка Топаловица — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Kućni plac Janka Topalovica). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 158'
  ]
},

{
  id: 'vin-8145',
  name: 'Obrovac u Milački — Lipolist',
  local: 'Обровац у Милачки — Липолист',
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
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Obrovac u Milački). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Obrovac u Milački). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 162'
  ]
},

{
  id: 'vin-8146',
  name: 'Poljanice — Lipolist',
  local: 'Пољанице — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Poljanice). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 159'
  ]
},

{
  id: 'vin-8147',
  name: 'Segedin — Lipolist',
  local: 'Сегедин — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Segedin). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 142'
  ]
},

{
  id: 'vin-8148',
  name: 'Stamenića Kućište (III) — Lipolist',
  local: 'Стаменића Кућиште (III) — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Stamenića Kućište (III)). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 151'
  ]
},

{
  id: 'vin-8149',
  name: 'Utrina — Lipolist',
  local: 'Утрина — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Utrina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 155'
  ]
},

{
  id: 'vin-8150',
  name: 'Vučje polje — Lipolist',
  local: 'Вучје поље — Липолист',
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
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Vučje polje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mačvanski Metković, known from the topographic register (toponym/locality: Kotlina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Metković from the gazetteer (GeoNames 3195220), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mačvanski Metković, known from the topographic register (toponym/locality: Njiva Erić Slavoljuba). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Metković from the gazetteer (GeoNames 3195220), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mačvanski Metković, known from the topographic register (toponym/locality: Suva Bara). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Metković from the gazetteer (GeoNames 3195220), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 37'
  ]
},

{
  id: 'vin-8154',
  name: 'Bara Veljača — Mačvanski Pričinović',
  local: 'Бара Вељача — Мачвански Причиновић',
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
  descEn: 'Vinča site near the settlement of Mačvanski Pričinović, known from the topographic register (toponym/locality: Bara Veljača). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Pričinović from the gazetteer (GeoNames 3195961), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 31'
  ]
},

{
  id: 'vin-8155',
  name: 'Vrtlog u Toliću — Mačvanski Pričinović',
  local: 'Вртлог у Толићу — Мачвански Причиновић',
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
  desc: 'Vinčansko nalazište kod naselja Mačvanski Pričinović, poznato iz topografskog registra (potes/lokalitet: Vrtlog u Toliću). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Pričinović iz gazetira (GeoNames 3195961), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Mačvanski Pričinović, known from the topographic register (toponym/locality: Vrtlog u Toliću). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Pričinović from the gazetteer (GeoNames 3195961), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Sremski okrug, grad Sremska Mitrovica, Noćaj',
  lat: 44.92677, lon: 19.55041,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Noćaj, poznato iz topografskog registra (potes/lokalitet: Livade). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Noćaj iz gazetira (GeoNames 3194474), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Noćaj, known from the topographic register (toponym/locality: Livade). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Noćaj from the gazetteer (GeoNames 3194474), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 18'
  ]
},

{
  id: 'vin-8157',
  name: 'Jelensko brdo — Radenković',
  local: 'Јеленско брдо — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Sremski okrug, grad Sremska Mitrovica, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz topografskog registra (potes/lokalitet: Jelensko brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković iz gazetira (GeoNames 3192138), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Radenković, known from the topographic register (toponym/locality: Jelensko brdo). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Radenković from the gazetteer (GeoNames 3192138), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 13'
  ]
},

{
  id: 'vin-8158',
  name: 'Runjića brdo — Radenković',
  local: 'Руњића брдо — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Sremski okrug, grad Sremska Mitrovica, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz topografskog registra (potes/lokalitet: Runjića brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković iz gazetira (GeoNames 3192138), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Radenković, known from the topographic register (toponym/locality: Runjića brdo). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Radenković from the gazetteer (GeoNames 3192138), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 5'
  ]
},

{
  id: 'vin-8159',
  name: 'Skelica — Radenković',
  local: 'Скелица — Раденковић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Sremski okrug, grad Sremska Mitrovica, Radenković',
  lat: 44.92191, lon: 19.49543,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Radenković, poznato iz topografskog registra (potes/lokalitet: Skelica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Radenković iz gazetira (GeoNames 3192138), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Radenković, known from the topographic register (toponym/locality: Skelica). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Radenković from the gazetteer (GeoNames 3192138), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Alfirevića brdo - kasarske livade). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 141'
  ]
},

{
  id: 'vin-8162',
  name: 'Benske bare — Šabac',
  local: 'Бенске баре — Шабац',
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
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Benske bare). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Benske bare). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 147',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 360'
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Doktorovača 1). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Hala ‘’Proizvođač’’ Đeneralovaca). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Hipodrom). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Kamičak Pijaca). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 145'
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Ulica Janka Veselinovića). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Zabran). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 150'
  ]
},

{
  id: 'vin-8170',
  name: 'Krivača 1 — Skrađani',
  local: 'Кривача 1 — Скрађани',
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
  descEn: 'Vinča site near the settlement of Skrađani, known from the topographic register (toponym/locality: Krivača 1). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Skrađani from the gazetteer (GeoNames 3190693), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 41'
  ]
},

{
  id: 'vin-8171',
  name: 'Krivača 2 — Skrađani',
  local: 'Кривача 2 — Скрађани',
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
  descEn: 'Vinča site near the settlement of Skrađani, known from the topographic register (toponym/locality: Krivača 2). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Skrađani from the gazetteer (GeoNames 3190693), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 166'
  ]
},

{
  id: 'vin-8172',
  name: 'Stari Skrađani — Skrađani',
  local: 'Стари Скрађани — Скрађани',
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
  descEn: 'Vinča site near the settlement of Skrađani, known from the topographic register (toponym/locality: Stari Skrađani). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Skrađani from the gazetteer (GeoNames 3190693), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 123'
  ]
},

{
  id: 'vin-8173',
  name: 'Krušik — Slepčević',
  local: 'Крушик — Слепчевић',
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
  descEn: 'Vinča site near the settlement of Slepčević, known from the topographic register (toponym/locality: Krušik). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Slepčević from the gazetteer (GeoNames 3190578), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 135'
  ]
},

{
  id: 'vin-8175',
  name: 'Osredak — Slepčević',
  local: 'Осредак — Слепчевић',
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
  descEn: 'Vinča site near the settlement of Slepčević, known from the topographic register (toponym/locality: Osredak). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Slepčević from the gazetteer (GeoNames 3190578), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 105'
  ]
},

{
  id: 'vin-8177',
  name: 'Crna bara — Štitar',
  local: 'Црна бара — Штитар',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Crna bara). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Grmik). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Istočna crkvina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Jašarevača). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Jasenovica). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Jerez). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Njiva Nikole Maksimovića). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Potes). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 88'
  ]
},

{
  id: 'vin-8185',
  name: 'Šargića brdo u Kalemu — Štitar',
  local: 'Шаргића брдо у Калему — Штитар',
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
  desc: 'Vinčansko nalazište kod naselja Štitar, poznato iz topografskog registra (potes/lokalitet: Šargića brdo u Kalemu). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Štitar iz gazetira (GeoNames 3189859), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Šargića brdo u Kalemu). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Seosko groblje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Tufegdžića zabran). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 87'
  ]
},

{
  id: 'vin-8188',
  name: 'Velika Gradina II — Štitar',
  local: 'Велика Градина II — Штитар',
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
  descEn: 'Vinča site near the settlement of Štitar, known from the topographic register (toponym/locality: Velika Gradina II). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Štitar from the gazetteer (GeoNames 3189859), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 82'
  ]
},

{
  id: 'vin-8189',
  name: 'Vranovača I — Zminjak',
  local: 'Врановача I — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Zminjak, Vranovača',
  lat: 44.74667, lon: 19.48917,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira, po jednoznačnom poklapanju imena kod naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Vranovača I kod naselja Zminjak. Koordinata je potes Vranovača iz gazetira (GeoNames 3255886), jedini toponim tog imena u okolini naselja; tačan nalazni položaj nije objavljen, pa je pouzdanost srednja. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Vranovača I near the settlement of Zminjak. The coordinate is the locus Vranovača from the gazetteer (GeoNames 3255886), the only toponym of that name in the settlement’s vicinity; the exact findspot has not been published, so confidence is medium. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 112'
  ]
},

{
  id: 'vin-8190',
  name: 'Vranovača II — Zminjak',
  local: 'Врановача II — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Zminjak, Vranovača',
  lat: 44.74667, lon: 19.48917,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira, po jednoznačnom poklapanju imena kod naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Vranovača II kod naselja Zminjak. Koordinata je potes Vranovača iz gazetira (GeoNames 3255886), jedini toponim tog imena u okolini naselja; tačan nalazni položaj nije objavljen, pa je pouzdanost srednja. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Vranovača II near the settlement of Zminjak. The coordinate is the locus Vranovača from the gazetteer (GeoNames 3255886), the only toponym of that name in the settlement’s vicinity; the exact findspot has not been published, so confidence is medium. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 113'
  ]
},

{
  id: 'vin-8191',
  name: 'Krčevnine — Bogosavac',
  local: 'Крчевнине — Богосавац',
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
  descEn: 'Vinča site near the settlement of Bogosavac, known from the topographic register (toponym/locality: Krčevnine). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bogosavac from the gazetteer (GeoNames 3203817), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 185'
  ]
},

{
  id: 'vin-8192',
  name: 'Okno — Bogosavac',
  local: 'Окно — Богосавац',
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
  descEn: 'Vinča site near the settlement of Bogosavac, known from the topographic register (toponym/locality: Okno). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bogosavac from the gazetteer (GeoNames 3203817), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Culjković, known from the topographic register (toponym/locality: Đalmuša). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Culjković from the gazetteer (GeoNames 3202281), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 212'
  ]
},

{
  id: 'vin-8194',
  name: 'Dvorište Ekonomije — Dobrić',
  local: 'Двориште Економије — Добрић',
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
  descEn: 'Vinča site near the settlement of Dobrić, known from the topographic register (toponym/locality: Dvorište Ekonomije). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Dobrić from the gazetteer (GeoNames 3201946), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 186'
  ]
},

{
  id: 'vin-8195',
  name: 'Logor na Crvenom brdu — Lipolist',
  local: 'Логор на Црвеном брду — Липолист',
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
  desc: 'Vinčansko nalazište kod naselja Lipolist, poznato iz topografskog registra (potes/lokalitet: Logor na Crvenom brdu). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lipolist iz gazetira (GeoNames 3196511), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Lipolist, known from the topographic register (toponym/locality: Logor na Crvenom brdu). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lipolist from the gazetteer (GeoNames 3196511), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Lojanice, known from the topographic register (toponym/locality: Deonice). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lojanice from the gazetteer (GeoNames 3196278), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 233'
  ]
},

{
  id: 'vin-8197',
  name: 'Bus — Maovi',
  local: 'Бус — Маови',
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
  descEn: 'Vinča site near the settlement of Maovi, known from the topographic register (toponym/locality: Bus). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Maovi from the gazetteer (GeoNames 3195523), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Matijevac, known from the topographic register (toponym/locality: Luke). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Matijevac from the gazetteer (GeoNames 3195374), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mehovine, known from the topographic register (toponym/locality: Vračevac). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mehovine from the gazetteer (GeoNames 3195279), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 236'
  ]
},

{
  id: 'vin-8200',
  name: 'Belo brdo — Petkovica',
  local: 'Бело брдо — Петковица',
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
  descEn: 'Vinča site near the settlement of Petkovica, known from the topographic register (toponym/locality: Belo brdo). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Petkovica from the gazetteer (GeoNames 3193437), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 218'
  ]
},

{
  id: 'vin-8201',
  name: 'Gradište — Petkovica',
  local: 'Градиште — Петковица',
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
  descEn: 'Vinča site near the settlement of Petkovica, known from the topographic register (toponym/locality: Gradište). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Petkovica from the gazetteer (GeoNames 3193437), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 222'
  ]
},

{
  id: 'vin-8202',
  name: 'Granik — Petkovica',
  local: 'Граник — Петковица',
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
  descEn: 'Vinča site near the settlement of Petkovica, known from the topographic register (toponym/locality: Granik). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Petkovica from the gazetteer (GeoNames 3193437), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Radovašnica, known from the topographic register (toponym/locality: Strelačka). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Radovašnica from the gazetteer (GeoNames 3256493), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Radovašnica, known from the topographic register (toponym/locality: Šuma iznad Manastira). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Radovašnica from the gazetteer (GeoNames 3256493), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Skupljen, known from the topographic register (toponym/locality: Ada). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Skupljen from the gazetteer (GeoNames 3217004), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Varna, known from the topographic register (toponym/locality: Potes). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Varna from the gazetteer (GeoNames 3188361), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Varna, known from the topographic register (toponym/locality: Trnjaci). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Varna from the gazetteer (GeoNames 3188361), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Bogatić, Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Batar (I)). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Badovinci, known from the topographic register (toponym/locality: Batar (I)). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Badovinci from the gazetteer (GeoNames 3204635), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Bogatić, Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Brestine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Badovinci, known from the topographic register (toponym/locality: Brestine). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Badovinci from the gazetteer (GeoNames 3204635), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Bogatić, Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Garibovac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Badovinci, known from the topographic register (toponym/locality: Garibovac). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Badovinci from the gazetteer (GeoNames 3204635), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Bogatić, Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Badovinci, known from the topographic register (toponym/locality: Groblje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Badovinci from the gazetteer (GeoNames 3204635), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Bogatić, Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Paunića navoz). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Badovinci, known from the topographic register (toponym/locality: Paunića navoz). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Badovinci from the gazetteer (GeoNames 3204635), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Bogatić, Badovinci',
  lat: 44.78534, lon: 19.37146,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Badovinci, poznato iz topografskog registra (potes/lokalitet: Trnjaci). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Badovinci iz gazetira (GeoNames 3204635), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Badovinci, known from the topographic register (toponym/locality: Trnjaci). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Badovinci from the gazetteer (GeoNames 3204635), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Vladimirci, Beljin',
  lat: 44.6271, lon: 19.96167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Beljin, poznato iz topografskog registra (potes/lokalitet: Crkvina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Beljin iz gazetira (GeoNames 3204315), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Beljin, known from the topographic register (toponym/locality: Crkvina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Beljin from the gazetteer (GeoNames 3204315), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 37'
  ]
},

{
  id: 'vin-8216',
  name: 'Beljevina i Likića šuma — Bogosavac',
  local: 'Бељевина и Ликића шума — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz topografskog registra (potes/lokalitet: Beljevina i Likića šuma). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac iz gazetira (GeoNames 3203817), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Bogosavac, known from the topographic register (toponym/locality: Beljevina i Likića šuma). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bogosavac from the gazetteer (GeoNames 3203817), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 54',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 70'
  ]
},

{
  id: 'vin-8217',
  name: 'Krčevine — Bogosavac',
  local: 'Крчевине — Богосавац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Bogosavac',
  lat: 44.71799, lon: 19.59533,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bogosavac, poznato iz topografskog registra (potes/lokalitet: Krčevine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bogosavac iz gazetira (GeoNames 3203817), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Bogosavac, known from the topographic register (toponym/locality: Krčevine). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bogosavac from the gazetteer (GeoNames 3203817), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 55'
  ]
},

{
  id: 'vin-8218',
  name: 'Gaj u Rečanskoj mali — Bojić',
  local: 'Гај у Речанској мали — Бојић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Bojić',
  lat: 44.62576, lon: 19.63264,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Bojić, poznato iz topografskog registra (potes/lokalitet: Gaj u Rečanskoj mali). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Bojić iz gazetira (GeoNames 3203795), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Bojić, known from the topographic register (toponym/locality: Gaj u Rečanskoj mali). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Bojić from the gazetteer (GeoNames 3203795), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 59',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 203'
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
  region: 'Mačvanski okrug, Koceljeva, Ćukovine',
  lat: 44.50785, lon: 19.67207,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ćukovine, poznato iz topografskog registra (potes/lokalitet: Ušće Klenovice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ćukovine iz gazetira (GeoNames 3216878), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Ćukovine, known from the topographic register (toponym/locality: Ušće Klenovice). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ćukovine from the gazetteer (GeoNames 3216878), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 81',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 307'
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
  region: 'Mačvanski okrug, grad Šabac, Culjković',
  lat: 44.66595, lon: 19.54562,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Culjković, poznato iz topografskog registra (potes/lokalitet: Đalamuša). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Culjković iz gazetira (GeoNames 3202281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Culjković, known from the topographic register (toponym/locality: Đalamuša). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Culjković from the gazetteer (GeoNames 3202281), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Vladimirci, Debrc',
  lat: 44.62271, lon: 19.9027,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Debrc, poznato iz topografskog registra (potes/lokalitet: Gradužine). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Debrc iz gazetira (GeoNames 3202130), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Debrc, known from the topographic register (toponym/locality: Gradužine). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Debrc from the gazetteer (GeoNames 3202130), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 82',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 264'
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
  region: 'Mačvanski okrug, Vladimirci, Debrc',
  lat: 44.62271, lon: 19.9027,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Debrc, poznato iz topografskog registra (potes/lokalitet: Grobnice). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Debrc iz gazetira (GeoNames 3202130), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Debrc, known from the topographic register (toponym/locality: Grobnice). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Debrc from the gazetteer (GeoNames 3202130), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 83'
  ]
},

{
  id: 'vin-8223',
  name: 'Pećina Radašnica — Donja Trešnjica',
  local: 'Пећина Радашница — Доња Трешњица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mali Zvornik, Donja Trešnjica',
  lat: 44.34423, lon: 19.173,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Donja Trešnjica, poznato iz topografskog registra (potes/lokalitet: Pećina Radašnica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Donja Trešnjica iz gazetira (GeoNames 3201608), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Donja Trešnjica, known from the topographic register (toponym/locality: Pećina Radašnica). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Donja Trešnjica from the gazetteer (GeoNames 3201608), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 90',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 353'
  ]
},

{
  id: 'vin-8225',
  name: 'Staro selo i Selište — Duvanište',
  local: 'Старо село и Селиште — Дуваниште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Duvanište',
  lat: 44.74113, lon: 19.52388,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Duvanište, poznato iz topografskog registra (potes/lokalitet: Staro selo i Selište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Duvanište iz gazetira (GeoNames 3200932), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Duvanište, known from the topographic register (toponym/locality: Staro selo i Selište). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Duvanište from the gazetteer (GeoNames 3200932), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 119',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 124'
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
  region: 'Mačvanski okrug, Vladimirci, Jazovnik',
  lat: 44.56399, lon: 19.87116,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Jazovnik, poznato iz topografskog registra (potes/lokalitet: Dolovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Jazovnik iz gazetira (GeoNames 3198736), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Jazovnik, known from the topographic register (toponym/locality: Dolovi). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Jazovnik from the gazetteer (GeoNames 3198736), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Bogatić, Mačvanski Metković',
  lat: 44.85617, lon: 19.54654,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mačvanski Metković, poznato iz topografskog registra (potes/lokalitet: Lese u Avlištu). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mačvanski Metković iz gazetira (GeoNames 3195220), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Mačvanski Metković, known from the topographic register (toponym/locality: Lese u Avlištu). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mačvanski Metković from the gazetteer (GeoNames 3195220), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 8'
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
  region: 'Mačvanski okrug, grad Šabac, Mišar',
  lat: 44.73456, lon: 19.75471,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mišar, poznato iz topografskog registra (potes/lokalitet: Dumača – Šljunkara). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mišar iz gazetira (GeoNames 3195029), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Mišar, known from the topographic register (toponym/locality: Dumača – Šljunkara). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mišar from the gazetteer (GeoNames 3195029), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 232'
  ]
},

{
  id: 'vin-8231',
  name: 'Kućište — Orid',
  local: 'Кућиште — Орид',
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
  desc: 'Vinčansko nalazište kod naselja Orid, poznato iz topografskog registra (potes/lokalitet: Kućište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Orid iz gazetira (GeoNames 3194012), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Orid, known from the topographic register (toponym/locality: Kućište). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Orid from the gazetteer (GeoNames 3194012), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 254',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 253'
  ]
},

{
  id: 'vin-8232',
  name: 'Šančine — Petkovica',
  local: 'Шанчине — Петковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Petkovica, Šančine',
  lat: 44.68056, lon: 19.43361,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira, po jednoznačnom poklapanju imena kod naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Šančine kod naselja Petkovica. Koordinata je potes Šančine iz gazetira (GeoNames 3256075), jedini toponim tog imena u okolini naselja; tačan nalazni položaj nije objavljen, pa je pouzdanost srednja. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Šančine near the settlement of Petkovica. The coordinate is the locus Šančine from the gazetteer (GeoNames 3256075), the only toponym of that name in the settlement’s vicinity; the exact findspot has not been published, so confidence is medium. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 258',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 219'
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
  region: 'Mačvanski okrug, Vladimirci, Provo',
  lat: 44.66957, lon: 19.91043,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Provo, poznato iz topografskog registra (potes/lokalitet: Čagalj). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Provo iz gazetira (GeoNames 3192281), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Provo, known from the topographic register (toponym/locality: Čagalj). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Provo from the gazetteer (GeoNames 3192281), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 278'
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
  region: 'Mačvanski okrug, Krupanj, Ravnaja',
  lat: 44.4275, lon: 19.51056,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ravnaja, poznato iz topografskog registra (potes/lokalitet: Brestovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ravnaja iz gazetira (GeoNames 3191854), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Ravnaja, known from the topographic register (toponym/locality: Brestovi). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ravnaja from the gazetteer (GeoNames 3191854), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, grad Šabac, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Bair). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Bair). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 351',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 144'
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
  region: 'Mačvanski okrug, grad Šabac, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Doktorovača – Voćnjak). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Doktorovača – Voćnjak). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 354'
  ]
},

{
  id: 'vin-8239',
  name: 'Kanal na Kasarskim livadama — Šabac',
  local: 'Канал на Касарским ливадама — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Šabac',
  lat: 44.74667, lon: 19.69,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Šabac, poznato iz topografskog registra (potes/lokalitet: Kanal na Kasarskim livadama). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Šabac iz gazetira (GeoNames 3191376), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Kanal na Kasarskim livadama). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 362',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 143'
  ]
},

{
  id: 'vin-8240',
  name: 'Obrovac na Kućištu — Slepčević',
  local: 'Обровац на Кућишту — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Obrovac na Kućištu). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Slepčević, known from the topographic register (toponym/locality: Obrovac na Kućištu). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Slepčević from the gazetteer (GeoNames 3190578), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 334',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 132'
  ]
},

{
  id: 'vin-8241',
  name: 'Vrtine u Crvenoj bari — Slepčević',
  local: 'Вртине у Црвеној бари — Слепчевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Slepčević',
  lat: 44.75236, lon: 19.56695,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Slepčević, poznato iz topografskog registra (potes/lokalitet: Vrtine u Crvenoj bari). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Slepčević iz gazetira (GeoNames 3190578), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Slepčević, known from the topographic register (toponym/locality: Vrtine u Crvenoj bari). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Slepčević from the gazetteer (GeoNames 3190578), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 340',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 134'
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
  region: 'Mačvanski okrug, Vladimirci, Suvo Selo',
  lat: 44.57852, lon: 19.93602,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Suvo Selo, poznato iz topografskog registra (potes/lokalitet: Mađarsko groblje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Suvo Selo iz gazetira (GeoNames 3189413), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Suvo Selo, known from the topographic register (toponym/locality: Mađarsko groblje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Suvo Selo from the gazetteer (GeoNames 3189413), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 345',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 274'
  ]
},

{
  id: 'vin-8243',
  name: 'Kusanje — Svileuva',
  local: 'Кусање — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Kusanje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Svileuva, known from the topographic register (toponym/locality: Kusanje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Svileuva from the gazetteer (GeoNames 3189254), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 347'
  ]
},

{
  id: 'vin-8244',
  name: 'Janjići u Bogojevači — Uzveće',
  local: 'Јањићи у Богојевачи — Узвеће',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Bogatić, Uzveće',
  lat: 44.87861, lon: 19.60356,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Uzveće, poznato iz topografskog registra (potes/lokalitet: Janjići u Bogojevači). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Uzveće iz gazetira (GeoNames 3188429), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Uzveće, known from the topographic register (toponym/locality: Janjići u Bogojevači). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Uzveće from the gazetteer (GeoNames 3188429), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 419',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 26'
  ]
},

{
  id: 'vin-8245',
  name: 'Gaćićevka u Kitogu — Varna',
  local: 'Гаћићевка у Китогу — Варна',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Varna',
  lat: 44.67914, lon: 19.6515,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Varna, poznato iz topografskog registra (potes/lokalitet: Gaćićevka u Kitogu). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Varna iz gazetira (GeoNames 3188361), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Varna, known from the topographic register (toponym/locality: Gaćićevka u Kitogu). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Varna from the gazetteer (GeoNames 3188361), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 426',
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 190'
  ]
},

{
  id: 'vin-8246',
  name: 'Kitog II — Varna',
  local: 'Китог II — Варна',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Varna',
  lat: 44.67914, lon: 19.6515,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Varna, poznato iz topografskog registra (potes/lokalitet: Kitog II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Varna iz gazetira (GeoNames 3188361), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Varna, known from the topographic register (toponym/locality: Kitog II). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Varna from the gazetteer (GeoNames 3188361), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 427'
  ]
},

{
  id: 'vin-8248',
  name: 'Prosje — Vukošić',
  local: 'Просје — Вукошић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Vladimirci, Vukošić',
  lat: 44.65404, lon: 19.71671,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vukošić, poznato iz topografskog registra (potes/lokalitet: Prosje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vukošić iz gazetira (GeoNames 3187052), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Vukošić, known from the topographic register (toponym/locality: Prosje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Vukošić from the gazetteer (GeoNames 3187052), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 436'
  ]
},

{
  id: 'vin-8249',
  name: 'Požar — Zminjak',
  local: 'Пожар — Змињак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Zminjak',
  lat: 44.75711, lon: 19.4707,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zminjak, poznato iz topografskog registra (potes/lokalitet: Požar). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zminjak iz gazetira (GeoNames 3186366), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Zminjak, known from the topographic register (toponym/locality: Požar). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Zminjak from the gazetteer (GeoNames 3186366), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, grad Šabac, Zminjak',
  lat: 44.75711, lon: 19.4707,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zminjak, poznato iz topografskog registra (potes/lokalitet: Selište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zminjak iz gazetira (GeoNames 3186366), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Zminjak, known from the topographic register (toponym/locality: Selište). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Zminjak from the gazetteer (GeoNames 3186366), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Beljin, known from the topographic register (toponym/locality: Bair). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Beljin from the gazetteer (GeoNames 3204315), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 272',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 38'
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
  descEn: 'Vinča site near the settlement of Beljin, known from the topographic register (toponym/locality: Graduština). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Beljin from the gazetteer (GeoNames 3204315), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Beljin, known from the topographic register (toponym/locality: Kuće). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Beljin from the gazetteer (GeoNames 3204315), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Beljin, known from the topographic register (toponym/locality: Ravnice). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Beljin from the gazetteer (GeoNames 3204315), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Beljin, known from the topographic register (toponym/locality: Tokalićevka). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Beljin from the gazetteer (GeoNames 3204315), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 275'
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
  descEn: 'Vinča site near the settlement of Krnić, known from the topographic register (toponym/locality: Kisela voda). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Krnić from the gazetteer (GeoNames 3197182), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mesarci, known from the topographic register (toponym/locality: Grčka bara). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mesarci from the gazetteer (GeoNames 3195236), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 271'
  ]
},

{
  id: 'vin-8259',
  name: 'Svračjak (B) — Miokus',
  local: 'Сврачјак (Б) — Миокус',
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
  descEn: 'Vinča site near the settlement of Miokus, known from the topographic register (toponym/locality: Svračjak (B)). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Miokus from the gazetteer (GeoNames 3195068), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mišar, known from the topographic register (toponym/locality: Groblje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mišar from the gazetteer (GeoNames 3195029), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mišar, known from the topographic register (toponym/locality: Staro selo). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mišar from the gazetteer (GeoNames 3195029), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Provo, known from the topographic register (toponym/locality: Ada - Pesadin). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Provo from the gazetteer (GeoNames 3192281), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Posavina, Provo, Duboka mala',
  lat: 44.65111, lon: 19.94639,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar zaseoka po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Crkvina u zaseoku Duboka mala, u ataru Prova, poznato iz topografskog registra. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar zaseoka Duboka mala iz gazetira (GeoNames 3216990), ne položaj samog nalazišta — zaseok se imenom poklapa jednoznačno, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site at the locus Crkvina in the hamlet Duboka mala, in the territory of Provo, known from the topographic register. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of the hamlet Duboka mala from the gazetteer (GeoNames 3216990), not the location of the site itself — the hamlet matches uniquely by name, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 266',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 277'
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
  descEn: 'Vinča site near the settlement of Provo, known from the topographic register (toponym/locality: Crkvine). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Provo from the gazetteer (GeoNames 3192281), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 260'
  ]
},

{
  id: 'vin-8265',
  name: 'Selište — Provo',
  local: 'Селиште — Прово',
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
  descEn: 'Vinča site near the settlement of Provo, known from the topographic register (toponym/locality: Selište). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Provo from the gazetteer (GeoNames 3192281), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 259'
  ]
},

{
  id: 'vin-8266',
  name: 'Begluk - Bara II — Šabac',
  local: 'Беглук - Бара II — Шабац',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Begluk - Bara II). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Dumača Šljunkara). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Šabac, known from the topographic register (toponym/locality: Obala Dumače). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Šabac from the gazetteer (GeoNames 3191376), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 247'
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
  descEn: 'Vinča site near the settlement of Vlasanica, known from the topographic register (toponym/locality: Petkovac). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Vlasanica from the gazetteer (GeoNames 3187523), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 263'
  ]
},

{
  id: 'vin-8271',
  name: 'Utrina — Orid',
  local: 'Утрина — Орид',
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
  descEn: 'Vinča site near the settlement of Orid, known from the topographic register (toponym/locality: Utrina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Orid from the gazetteer (GeoNames 3194012), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'vin-8272',
  name: 'Debelo brdo I — Batalage',
  local: 'Дебело брдо I — Баталаге',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Batalage, Debelo brdo',
  lat: 44.53963, lon: 19.86945,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira, po jednoznačnom poklapanju imena kod naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Debelo brdo I kod naselja Batalage. Koordinata je uzvišenje Debelo brdo iz gazetira (GeoNames 3319202), jedini toponim tog imena u okolini naselja; tačan nalazni položaj nije objavljen, pa je pouzdanost srednja. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Debelo brdo I near the settlement of Batalage. The coordinate is the elevation Debelo brdo from the gazetteer (GeoNames 3319202), the only toponym of that name in the settlement’s vicinity; the exact findspot has not been published, so confidence is medium. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 294'
  ]
},

{
  id: 'vin-8273',
  name: 'Debelo brdo II — Batalage',
  local: 'Дебело брдо II — Баталаге',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Batalage, Debelo brdo',
  lat: 44.53963, lon: 19.86945,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira, po jednoznačnom poklapanju imena kod naselja',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Debelo brdo II kod naselja Batalage. Koordinata je uzvišenje Debelo brdo iz gazetira (GeoNames 3319202), jedini toponim tog imena u okolini naselja; tačan nalazni položaj nije objavljen, pa je pouzdanost srednja. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Debelo brdo II near the settlement of Batalage. The coordinate is the elevation Debelo brdo from the gazetteer (GeoNames 3319202), the only toponym of that name in the settlement’s vicinity; the exact findspot has not been published, so confidence is medium. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 292'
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
  region: 'Mačvanski okrug, Koceljeva, Družetić',
  lat: 44.42409, lon: 19.8582,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Družetić, poznato iz topografskog registra (potes/lokalitet: Bodnjik Obodnjik). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Družetić iz gazetira (GeoNames 3201140), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Družetić, known from the topographic register (toponym/locality: Bodnjik Obodnjik). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Družetić from the gazetteer (GeoNames 3201140), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Koceljeva, Družetić',
  lat: 44.42409, lon: 19.8582,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Družetić, poznato iz topografskog registra (potes/lokalitet: Vis). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Družetić iz gazetira (GeoNames 3201140), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Družetić, known from the topographic register (toponym/locality: Vis). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Družetić from the gazetteer (GeoNames 3201140), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Koceljeva, Galović',
  lat: 44.47935, lon: 19.59974,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Galović, poznato iz topografskog registra (potes/lokalitet: Glavičica - Jagodina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Galović iz gazetira (GeoNames 3200728), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Galović, known from the topographic register (toponym/locality: Glavičica - Jagodina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Galović from the gazetteer (GeoNames 3200728), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 311'
  ]
},

{
  id: 'vin-8278',
  name: 'Rimsko groblje — Gornja Sipulja',
  local: 'Римско гробље — Горња Сипуља',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Loznica, Gornja Sipulja, Rimsko groblje',
  lat: 44.50575, lon: 19.54502,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potesu Rimsko groblje kod naselja Gornja Sipulja, sa koordinatom objavljenom u katalogu Arheološke građe Srbije. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča site at the locus Rimsko groblje near the settlement of Gornja Sipulja, with a coordinate published in the catalogue Arheološka građa Srbije. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 313',
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, kat. br. 21'
  ]
},

{
  id: 'vin-8279',
  name: 'Grad II — Gradojević',
  local: 'Град II — Градојевић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Gradojević',
  lat: 44.50265, lon: 19.62826,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gradojević, poznato iz topografskog registra (potes/lokalitet: Grad II). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gradojević iz gazetira (GeoNames 3199675), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Gradojević, known from the topographic register (toponym/locality: Grad II). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Gradojević from the gazetteer (GeoNames 3199675), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Koceljeva',
  lat: 44.47361, lon: 19.81167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Koceljeva, poznato iz topografskog registra (potes/lokalitet: Ćevkića brdo). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Koceljeva iz gazetira (GeoNames 3197946), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Koceljeva, known from the topographic register (toponym/locality: Ćevkića brdo). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Koceljeva from the gazetteer (GeoNames 3197946), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Koceljeva',
  lat: 44.47361, lon: 19.81167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Koceljeva, poznato iz topografskog registra (potes/lokalitet: Dragina mala). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Koceljeva iz gazetira (GeoNames 3197946), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Koceljeva, known from the topographic register (toponym/locality: Dragina mala). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Koceljeva from the gazetteer (GeoNames 3197946), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Koceljeva',
  lat: 44.47361, lon: 19.81167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Koceljeva, poznato iz topografskog registra (potes/lokalitet: Orašje). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Koceljeva iz gazetira (GeoNames 3197946), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Koceljeva, known from the topographic register (toponym/locality: Orašje). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Koceljeva from the gazetteer (GeoNames 3197946), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Lajkovac, known from the topographic register (toponym/locality: Jaričište 1). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Lajkovac from the gazetteer (GeoNames 788812), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mali borak, known from the topographic register (toponym/locality: Crkvine). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mali borak from the gazetteer (GeoNames 788276), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  descEn: 'Vinča site near the settlement of Mali borak, known from the topographic register (toponym/locality: Masinske njive). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Mali borak from the gazetteer (GeoNames 788276), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 282'
  ]
},

{
  id: 'vin-8286',
  name: 'Mali Bračinac — Pomijača',
  local: 'Мали Брачинац — Помијача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Loznica, Pomijača',
  lat: 44.52972, lon: 19.54981,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Pomijača, poznato iz topografskog registra (potes/lokalitet: Mali Bračinac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Pomijača iz gazetira (GeoNames 3216896), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen. Objavljena GPS tačka iz lozničkog toma Arheološke građe Srbije pripada susednom potesu Veliki Bračinac (v. vin-8114) i nije preneta ovamo.',
  descEn: 'Vinča site near the settlement of Pomijača, known from the topographic register (toponym/locality: Mali Bračinac). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Pomijača from the gazetteer (GeoNames 3216896), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published. A published GPS point from the Loznica volume of Arheološka građa Srbije belongs to the neighbouring locus Veliki Bračinac (see vin-8114) and has not been transferred here.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 316'
  ]
},

{
  id: 'vin-8287',
  name: 'Kik III — Svileuva',
  local: 'Кик III — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Kik III). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen. Registarska koordinata brežuljka Kik vodi se kao poseban zapis (v. vin-803) i pokazuje samo brežuljak, pa nije preneta na ovaj zapis kao da je njegov položaj.',
  descEn: 'Vinča site near the settlement of Svileuva, known from the topographic register (toponym/locality: Kik III). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Svileuva from the gazetteer (GeoNames 3189254), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published. The register coordinate of the Kik hillock is kept as a separate record (see vin-803) and shows only the hillock, so it has not been transferred to this entry as if it were its location.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 298'
  ]
},

{
  id: 'vin-8288',
  name: 'Kućerine II u Ristivojčevića mali — Svileuva',
  local: 'Кућерине II у Ристивојчевића мали — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Kućerine II u Ristivojčevića mali). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Svileuva, known from the topographic register (toponym/locality: Kućerine II u Ristivojčevića mali). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Svileuva from the gazetteer (GeoNames 3189254), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 300'
  ]
},

{
  id: 'vin-8289',
  name: 'Puretići — Svileuva',
  local: 'Пуретићи — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Puretići). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Svileuva, known from the topographic register (toponym/locality: Puretići). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Svileuva from the gazetteer (GeoNames 3189254), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 299'
  ]
},

{
  id: 'vin-8290',
  name: 'Rtovi — Svileuva',
  local: 'Ртови — Свилеува',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Koceljeva, Svileuva',
  lat: 44.52152, lon: 19.82792,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svileuva, poznato iz topografskog registra (potes/lokalitet: Rtovi). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svileuva iz gazetira (GeoNames 3189254), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Svileuva, known from the topographic register (toponym/locality: Rtovi). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Svileuva from the gazetteer (GeoNames 3189254), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 297'
  ]
},

{
  id: 'vin-8291',
  name: 'Šarampov — Tekeriš',
  local: 'Шарампов — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Loznica, Tekeriš',
  lat: 44.55726, lon: 19.5297,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tekeriš, poznato iz topografskog registra (potes/lokalitet: Šarampov). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tekeriš iz gazetira (GeoNames 3189175), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Tekeriš, known from the topographic register (toponym/locality: Šarampov). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Tekeriš from the gazetteer (GeoNames 3189175), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 321'
  ]
},

{
  id: 'vin-8292',
  name: 'Srebrne rupe — Tekeriš',
  local: 'Сребрне рупе — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Loznica, Tekeriš',
  lat: 44.55726, lon: 19.5297,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tekeriš, poznato iz topografskog registra (potes/lokalitet: Srebrne rupe). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tekeriš iz gazetira (GeoNames 3189175), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Tekeriš, known from the topographic register (toponym/locality: Srebrne rupe). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Tekeriš from the gazetteer (GeoNames 3189175), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 317'
  ]
},

{
  id: 'vin-8293',
  name: 'Vodenčina — Tekeriš',
  local: 'Воденчина — Текериш',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Loznica, Tekeriš',
  lat: 44.55726, lon: 19.5297,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tekeriš, poznato iz topografskog registra (potes/lokalitet: Vodenčina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tekeriš iz gazetira (GeoNames 3189175), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Tekeriš, known from the topographic register (toponym/locality: Vodenčina). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Tekeriš from the gazetteer (GeoNames 3189175), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 319',
    'Булатовић, А., Филиповић, В. и Глигорић, Р., Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици, Археолошка грађа Србије, Карта 1, бр. 87'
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
  descEn: 'Vinča site near the settlement of Ub, known from the topographic register (toponym/locality: Male livade). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Ub from the gazetteer (GeoNames 784795), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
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
  region: 'Mačvanski okrug, Koceljeva, Zukve',
  lat: 44.47219, lon: 19.85267,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Zukve, poznato iz topografskog registra (potes/lokalitet: Šume). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Zukve iz gazetira (GeoNames 3186309), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  descEn: 'Vinča site near the settlement of Zukve, known from the topographic register (toponym/locality: Šume). Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the centre of settlement Zukve from the gazetteer (GeoNames 3186309), not the location of the site itself — the place name matches uniquely on the map, while the exact findspot has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 291'
  ]
}
,
{
  id: 'vin-8296',
  name: 'Preseka — Noćaj',
  local: 'Пресека — Ноћај',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Sremski okrug, grad Sremska Mitrovica, Noćaj, Preseka',
  lat: 44.93065, lon: 19.51022,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Preseka u ataru Noćaja, u mačvanskom delu opštine Sremska Mitrovica. Vinčanskim ga vode Trbuhović i Vasiljević, a topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je potes Preseka iz gazetira GeoNames, jedini toponim tog imena u okolini sela, oko 3,2 km od centra; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Preseka in the territory of Noćaj, in the Mačva part of the municipality of Sremska Mitrovica. Trbuhović and Vasiljević list it as Vinča, and the 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the locus Preseka from the GeoNames gazetteer, the only toponym of that name near the village, about 3.2 km from the centre; the site’s position within the locus has not been published.',
  src: [
    'Trbuhović, V. i Vasiljević, M. 1983. Najstarije zemljoradničke kulture u Podrinju. Šabac: Narodni muzej Šabac',
    'Milanović, D., Antonijević, M. i Živanović, S. 2023. The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia. Studia Praehistorica 17, 35–102, prilog br. 15',
    'GeoNames, gazetir Republike Srbije — потес Пресека код Ноћаја (GeoNames 3316704)'
  ]
},

{
  id: 'vin-8297',
  name: 'Glavica — Krasava',
  local: 'Главица — Красава',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Krupanj, Krasava, Glavica',
  lat: 44.42972, lon: 19.42139,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim uzvišenja iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na uzvišenju Glavica u ataru Krasave, drugo vinčansko nalazište u tom selu pored Matića (v. vin-8117) i Proseka (v. vin-820). Loznička sveska Arheološke građe Srbije nosi ga na karti rasprostiranja, a topografski prilog iz 2023. položaj ocenjuje kao približno poznat. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je uzvišenje Glavica iz gazetira GeoNames, jedini toponim tog imena kod sela, oko 0,9 km od centra.',
  descEn: 'Settlement on the elevation Glavica in the territory of Krasava, the second Vinča site in that village beside Matići (see vin-8117) and Prosek (see vin-820). The Loznica volume of Arheološka građa Srbije places it on the distribution map, and the 2023 topographic supplement rates the position as approximately known. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the elevation Glavica from the GeoNames gazetteer, the only toponym of that name near the village, about 0.9 km from the centre.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р. Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици. Археолошка грађа Србије, Карта 1, бр. 50',
    'Milanović, D., Antonijević, M. i Živanović, S. 2023. The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia. Studia Praehistorica 17, 35–102, prilog br. 360',
    'GeoNames, gazetir Republike Srbije — узвишење Главица код Красаве (GeoNames 3239740)'
  ]
},

{
  id: 'vin-8298',
  name: 'Ostenjak — Likodra',
  local: 'Остењак — Ликодра',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Krupanj, Likodra, Ostenjak',
  lat: 44.39303, lon: 19.44422,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Gradinsko naselje na Ostenjaku u Likodri, sa vinčanskim i vučedolskim horizontom. Nalazište vode Trbuhović i Vasiljević, šabačka i loznička sveska Arheološke građe Srbije i topografski prilog iz 2023, a loznička sveska uz njega objavljuje i GPS očitavanje. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Hillfort settlement on Ostenjak in Likodra, with a Vinča and a Vučedol horizon. The site is listed by Trbuhović and Vasiljević, the Šabac and Loznica volumes of Arheološka građa Srbije and the 2023 topographic supplement, and the Loznica volume also publishes a GPS reading with it. Plastic art has not been published and the phase within the Vinča culture has not been determined, so the full span of the culture is used.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р. Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици. Археолошка грађа Србије, кат. бр. 59',
    'Стојић, М. и Церовић, М. 2011. Шабац: културна стратиграфија праисторијских локалитета у Подрињу. Археолошка грађа Србије VII. Београд–Шабац, кат. бр. 173',
    'Milanović, D., Antonijević, M. i Živanović, S. 2023. The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia. Studia Praehistorica 17, 35–102, prilog br. 362'
  ]
},

{
  id: 'vin-8299',
  name: 'Anatema — Balinović',
  local: 'Анатема — Балиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Kolubarski okrug, grad Valjevo, Balinović, Anatema',
  lat: 44.26166, lon: 19.75392,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim uzvišenja iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na uzvišenju Anatema u ataru Balinovića, u valjevskom delu Podgorine. Topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je vrh Anatema iz OpenStreetMap-a, jedini toponim tog imena kod sela, oko 0,4 km od centra.',
  descEn: 'Settlement on the elevation Anatema in the territory of Balinović, in the Valjevo part of Podgorina. The 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the peak Anatema from OpenStreetMap, the only toponym of that name near the village, about 0.4 km from the centre.',
  src: [
    'Milanović, D., Antonijević, M. i Živanović, S. 2023. The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia. Studia Praehistorica 17, 35–102, prilog br. 364',
    'OpenStreetMap — врх Анатема код Балиновића (OSM node/7608861329)'
  ]
},

{
  id: 'vin-8300',
  name: 'Paulje — Brezjak',
  local: 'Пауље — Брезјак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Loznica, Brezjak, Paulje',
  lat: 44.51077, lon: 19.37112,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčanski horizont na Paulju u Brezjaku, potesu poznatijem po bronzanodobnoj nekropoli. Loznička sveska Arheološke građe Srbije vodi ga kao vinčansko nalazište i uz njega objavljuje GPS očitavanje. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Vinča horizon at Paulje in Brezjak, a locus better known for a Bronze Age cemetery. The Loznica volume of Arheološka građa Srbije lists it as a Vinča site and publishes a GPS reading with it. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р. Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици. Археолошка грађа Србије, кат. бр. 10'
  ]
},

{
  id: 'vin-8301',
  name: 'Nemić — Donja Bukovica',
  local: 'Немић — Доња Буковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Ljubovija, Donja Bukovica, Nemić',
  lat: 44.17913, lon: 19.43585,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata objavljena uz nalazište u katalogu izvora',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Nemić u Donjoj Bukovici, u Azbukovici. Nose ga i šabačka i loznička sveska Arheološke građe Srbije, a loznička uz nalazište objavljuje GPS očitavanje. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  descEn: 'Settlement at the locus Nemić in Donja Bukovica, in Azbukovica. It is carried by both the Šabac and Loznica volumes of Arheološka građa Srbije, and the Loznica volume publishes a GPS reading with the site. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used.',
  src: [
    'Булатовић, А., Филиповић, В. и Глигорић, Р. Лозница: културна стратиграфија праисторијских локалитета у Јадру, Рађевини и Азбуковици. Археолошка грађа Србије, кат. бр. 28',
    'Стојић, М. и Церовић, М. 2011. Шабац: културна стратиграфија праисторијских локалитета у Подрињу. Археолошка грађа Србије VII. Београд–Шабац, кат. бр. 89'
  ]
},
{
  id: 'vin-8302',
  name: 'Kupusna greda — Noćaj',
  local: 'Купусна греда — Ноћај',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Sremski okrug, grad Sremska Mitrovica, Noćaj, Kupusna greda',
  lat: 44.90626, lon: 19.60894,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Kupusna greda u ataru Noćaja, u mačvanskom delu opštine Sremska Mitrovica. Vode ga i šabačka sveska Arheološke građe Srbije i topografski prilog iz 2023, koji položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je potes Kupusna greda iz gazetira GeoNames, jedini toponim tog imena u okolini sela; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Kupusna greda in the territory of Noćaj, in the Mačva part of the municipality of Sremska Mitrovica. It is listed by the Šabac volume of Arheološka građa Srbije and the 2023 topographic supplement, which rates the position as precisely known but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the locus Kupusna greda from the GeoNames gazetteer, the only toponym of that name near the village; the site’s position within the locus has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 22',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 244'
  ]
},
{
  id: 'vin-8303',
  name: 'Lug — Štitar',
  local: 'Луг — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar, Lug',
  lat: 44.80217, lon: 19.59808,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Lug u ataru Štitara, jedno od niza mačvanskih nalazišta u tom selu (v. vin-8177). Topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je potes Lug iz gazetira GeoNames, jedini toponim tog imena u okolini sela; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Lug in the territory of Štitar, one of a series of Mačva sites in that village (see vin-8177). The 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the locus Lug from the GeoNames gazetteer, the only toponym of that name near the village; the site’s position within the locus has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 69',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 389'
  ]
},
{
  id: 'vin-8304',
  name: 'Gačevo — Štitar',
  local: 'Гачево — Штитар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Mačva, Štitar, Gačevo',
  lat: 44.79707, lon: 19.57493,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Gačevo u ataru Štitara. Topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je potes Gačevo iz gazetira GeoNames, jedini toponim tog imena u okolini sela; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Gačevo in the territory of Štitar. The 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the locus Gačevo from the GeoNames gazetteer, the only toponym of that name near the village; the site’s position within the locus has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 84',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 382'
  ]
},
{
  id: 'vin-8305',
  name: 'Krsmanovača — Šabac',
  local: 'Крсмановача — Шабац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Šabac, Krsmanovača',
  lat: 44.79176, lon: 19.68363,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Krsmanovača u ataru Šapca, severno od grada. Topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je potes Krsmanovača iz gazetira GeoNames, jedini toponim tog imena u okolini grada; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Krsmanovača in the territory of Šabac, north of the town. The 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the locus Krsmanovača from the GeoNames gazetteer, the only toponym of that name near the town; the site’s position within the locus has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 95'
  ]
},
{
  id: 'vin-8306',
  name: 'Selište — Pocerski Pričinović',
  local: 'Селиште — Поцерски Причиновић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, grad Šabac, Pocerski Pričinović, Selište',
  lat: 44.77361, lon: 19.71333,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na potesu Selište u ataru Pocerskog Pričinovića. Ime potesa je u Pocerini često, ali gazetir GeoNames u okolini ovog sela nosi samo jedan toponim tog imena, pa je marker prenet na njega. Topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture; položaj nalazišta unutar potesa nije objavljen.',
  descEn: 'Settlement at the locus Selište in the territory of Pocerski Pričinović. The locus name is common in Pocerina, but the GeoNames gazetteer near this village carries only one toponym of that name, so the marker was placed on it. The 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used; the site’s position within the locus has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 209'
  ]
},
{
  id: 'vin-8307',
  name: 'Grabovac — Petkovica',
  local: 'Грабовац — Петковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Mačvanski okrug, Pocerina, Petkovica, Grabovac',
  lat: 44.63972, lon: 19.43833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je toponim potesa iz gazetira',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na uzvišenju Grabovac u ataru Petkovice, u pocerskom pojasu (v. vin-8200). Topografski prilog iz 2023. položaj ocenjuje kao precizno poznat, ali koordinatu ne štampa. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je uzvišenje Grabovac iz gazetira GeoNames, jedini toponim tog imena u okolini sela; položaj nalazišta na uzvišenju nije objavljen.',
  descEn: 'Settlement on the elevation Grabovac in the territory of Petkovica, in the Pocerina belt (see vin-8200). The 2023 topographic supplement rates the position as precisely known, but does not print a coordinate. Plastic art has not been published and the phase has not been determined, so the full span of the culture is used. The coordinate is the elevation Grabovac from the GeoNames gazetteer, the only toponym of that name near the village; the site’s position on the elevation has not been published.',
  src: [
    'Milanović, D., Antonijević, M., Živanović, S. 2023, „The transition from the Late Neolithic to the Early Eneolithic in northwestern Serbia: Reconsideration and suggestions for future work“, Studia Praehistorica 17, 35–102; Appendix, pp. 75–102, site No 223',
    'Стојић, М. и Церовић, М. 2011, Шабац: културна стратиграфија праисторијских локалитета у Подрињу, Археолошка грађа Србије VII, Београд–Шабац, katalog br. 256'
  ]
}
);
