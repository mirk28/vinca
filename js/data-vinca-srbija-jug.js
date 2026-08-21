/* VIN · Vinčanska kultura — Srbija, dopunski popis: Južna Morava, Nišava,
 * Timok, istočna Srbija i Kosovo. Blok vin-900..vin-999.
 * Šema identifikatora i pravila unosa: js/data-vinca-srbija-podunavlje.js
 *
 * Ovo je najgušći blok popisa, i to iz jednog razloga: Leskovačka kotlina i
 * Vranjska regija imaju objavljene regionalne preglede sa kulturnom
 * stratigrafijom svakog evidentiranog položaja. Gustina tačaka na jugu prema
 * tome meri obim rekognosciranja, ne obim neolitskog naseljavanja.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-901',
  name: 'Srednje polje — Bradarac',
  local: 'Средње поље — Брадарац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Aleksinac, potes Srednje polje u ataru Bradarca',
  lat: 43.6364, lon: 21.6581,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje između 203 i 210 m nadmorske visine. Plastika nije objavljena i faza nije utvrđena. Koordinata je potes Srednje polje iz gazetira GeoNames, jedini toponim tog imena u ataru aleksinačkog Bradarca — istoimeno selo postoji i kod Požarevca, a razlikuju se po nadmorskoj visini navedenoj u izvoru. Sam položaj naselja unutar potesa nije objavljen.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'GeoNames, gazetir Republike Srbije — потес Средње Поље код Брадарца'
  ]
},

{
  id: 'vin-902',
  name: 'Drugo okno — Aleksinac',
  local: 'Друго окно — Алексинац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Aleksinac, dolina Južne Morave',
  lat: 43.5417, lon: 21.7078,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje između 203 i 224 m nadmorske visine, na potesu nazvanom po rudarskom oknu aleksinačkog basena. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar Aleksinca, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-903',
  name: 'Neine njive — Katun',
  local: 'Неине њиве — Катун',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Aleksinac, dolina Južne Morave',
  lat: 43.4937, lon: 21.7855,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje između 199 i 236 m nadmorske visine. U pregledu aleksinačke opštine nalazišta kod Katuna se izričito navode kao vinčanska. Plastika nije objavljena i faza nije utvrđena. Naziv položaja preuzet je u obliku u kome ga izvor donosi. Koordinata je centar sela Katuna.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-904',
  name: 'Dubrava — Vele Polje',
  local: 'Дубрава — Веле Поље',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Aleksinac, dolina Južne Morave',
  lat: 43.4478, lon: 21.8490,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje između 206 i 207 m nadmorske visine u ataru Velog Polja. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-905',
  name: 'Mustajbegovo polje — Pasipoljana',
  local: 'Мустајбегово поље — Пасипољана',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, grad Niš, Niško polje',
  lat: 43.2957, lon: 21.8685,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['Narodni muzej Niš'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 186 m nadmorske visine u Niškom polju, nekoliko kilometara od Bubnja (v. vin-021). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Pasipoljane, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Bulatović, A. i Milanović, D. 2020. Bubanj — the Eneolithic and Early Bronze Age site. Wien: OREA'
  ]
},

{
  id: 'vin-906',
  name: 'Radačje — Malča',
  local: 'Радачје — Малча',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, grad Niš, južne padine Svrljiških planina',
  lat: 43.3343, lon: 22.0312,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); evidentirano u dokumentaciji Narodnog muzeja u Nišu',
  museum: ['Narodni muzej Niš'],
  nfig: 0,
  desc: 'Padinsko naselje između 280 i 310 m nadmorske visine, na prelazu iz Niškog polja ka Svrljiškim planinama. U evidenciji niškog muzeja atar Malče nosi nalazišta obe neolitske grupe, starčevačke i vinčanske. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Народни музеј Ниш, евиденција праисторијских налазишта нишког краја'
  ]
},

{
  id: 'vin-907',
  name: 'Stranje — Osmakovo',
  local: 'Страње — Осмаково',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Svrljig, gornji tok Svrljiškog Timoka',
  lat: 43.2819, lon: 22.4260,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje između 460 i 500 m nadmorske visine, na potesu koji se u izvoru vodi između atara Osmakova i Vraništa. To je jedno od najviših vinčanskih naselja u ovom popisu izvan planinskog juga. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar Osmakova.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-908',
  name: 'Petrlaška pećina',
  local: 'Петрлашка пећина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pirotski okrug, Dimitrovgrad, Odorovačko polje',
  lat: 43.0632, lon: 22.7904,
  conf: 'niska',
  sitetype: 'pecina',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); starija sondiranja nisu objavljena u celini',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčanski nalazi vezani su za plato ispred pećine, ne za njenu unutrašnjost — to je uobičajen obrazac za pećinska nalazišta ovog kruga, gde je pećina zaklon i ostava a ne stanište. Nadmorska visina se u izvoru ne navodi. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Petrlaša.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-909',
  name: 'Prekonoška pećina',
  local: 'Преконошка пећина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Svrljig, Svrljiške planine',
  lat: 43.3955, lon: 22.1030,
  conf: 'niska',
  sitetype: 'pecina',
  digs: 'Bez novijih sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['Narodni muzej Niš'],
  nfig: 0,
  desc: 'Pećinsko nalazište na 700 m nadmorske visine u Svrljiškim planinama, jedno od dva pećinska vinčanska položaja u ovom popisu (v. vin-908). Za razliku od Petrlaške, ovde se nalazi vezuju za samu pećinu. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Prekonoge, a pećina je u planini iznad sela.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-910',
  name: 'Timakum Majus — Niševac',
  local: 'Тимакум Мајус — Нишевац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Svrljig, dolina Svrljiškog Timoka',
  lat: 43.4586, lon: 22.0985,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Neolitski horizont konstatovan pri istraživanju rimskog naselja; zasebnih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 355 m nadmorske visine, ispod rimskog Timakum Majusa po kome položaj i nosi ime. Vinčanski horizont je konstatovan uz istraživanje antičkog naselja i nije zasebno objavljen; plastika nije poznata i faza nije utvrđena. Koordinata je centar sela Niševca.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-911',
  name: 'Dubrava 1 — Knjaževac',
  local: 'Дубрава 1 — Књажевац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Zaječarski okrug, Knjaževac, dolina Timoka',
  lat: 43.5663, lon: 22.2570,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['Zavičajni muzej Knjaževac'],
  nfig: 0,
  desc: 'Padinsko naselje između 230 i 240 m nadmorske visine, u dolini Timoka. Ovo je najistočnija tačka vinčanskog popisa u slivu Timoka pre prelaska u prostor koji u eneolitu zauzima bubanjsko-salkuca-krivodolski kompleks. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar Knjaževca.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-912',
  name: 'Zbradila — Korbovo',
  local: 'Збрадила — Корбово',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Borski okrug, Kladovo, desna obala Dunava nizvodno od Đerdapa',
  lat: 44.5237, lon: 22.7073,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja u okviru programa Đerdap II; položaj preuzet iz objavljenih planova iskopavanja (Milanović 2019)',
  museum: ['Arheološki institut, Beograd'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 50 m nadmorske visine, na dunavskoj obali nizvodno od Đerdapske klisure, istraženo u okviru zaštitnog programa pred podizanje nivoa vode. Vinčanski horizont je jedan od više na višeslojnom nalazištu; plastika nije zasebno objavljena i faza nije utvrđena. Koordinata je centar sela Korbova, a nalazište je na obali.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Sladić, M. 1986. Zbradila-Korbovo, izveštaj o zaštitnim istraživanjima. Đerdapske sveske 3'
  ]
},

{
  id: 'vin-913',
  name: 'Kremen — Mačina',
  local: 'Кремен — Мачина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, dolina Južne Morave jugozapadno od Niša',
  lat: 43.0853, lon: 21.6338,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje između 350 i 400 m nadmorske visine, u pobrđu između doline Južne Morave i Toplice. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Mačine, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-914',
  name: 'Kućište — Čekmin',
  local: 'Кућиште — Чекмин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačka kotlina',
  lat: 43.1067, lon: 21.9004,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Padinsko naselje na 207 m nadmorske visine, jedno od četiri vinčanska položaja evidentirana u ataru Čekmina (v. vin-915, vin-916, vin-917). Ta gustina je posledica sistematskog rekognosciranja Leskovačke kotline, a ne izuzetne naseljenosti tog atara. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-915',
  name: 'Sastanci — Čekmin',
  local: 'Састанци — Чекмин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačka kotlina',
  lat: 43.1067, lon: 21.9004,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Padinsko naselje na 206 m nadmorske visine u ataru Čekmina (v. vin-914). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela — sva četiri čekminska zapisa stoje na istoj tački jer razdvojeni položaji nisu objavljeni.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-916',
  name: 'Selište — Čekmin',
  local: 'Селиште — Чекмин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačka kotlina',
  lat: 43.1067, lon: 21.9004,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Padinsko naselje na 209 m nadmorske visine u ataru Čekmina (v. vin-914). Toponim Selište, koji se u ovom bloku ponavlja u više atara, po pravilu označava napušteno seosko zemljište i ne mora imati veze sa neolitskim naseljem. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-917',
  name: 'Ševarike — Čekmin',
  local: 'Шеварике — Чекмин',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačka kotlina',
  lat: 43.1067, lon: 21.9004,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Padinsko naselje između 206 i 207 m nadmorske visine u ataru Čekmina (v. vin-914). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-918',
  name: 'Na Kamen — Priboj',
  local: 'На Камен — Прибој',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačka kotlina',
  lat: 43.0607, lon: 21.9243,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Padinsko naselje na 250 m nadmorske visine, u leskovačkom Priboju — ne u istoimenom gradu u Zlatiborskom okrugu. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-919',
  name: 'Selište — Vinarce',
  local: 'Селиште — Винарце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačka kotlina',
  lat: 43.0256, lon: 21.9174,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Padinsko naselje između 223 i 234 m nadmorske visine u ataru Vinarca. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-920',
  name: 'Prkljivica — Gornja Slatina',
  local: 'Пркљивица — Горња Слатина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačka kotlina',
  lat: 43.0322, lon: 22.0358,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Padinsko naselje na 270 m nadmorske visine, na istočnom obodu Leskovačke kotline. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Gornje Slatine.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-921',
  name: 'Izvor — Bobište',
  local: 'Извор — Бобиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačko polje',
  lat: 43.0135, lon: 21.9747,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 222 m nadmorske visine, prvo od tri evidentirana u ataru Bobišta (v. vin-922, vin-923). Ravničarski tip položaja u Leskovačkom polju vezuje se u literaturi pretežno za starije neolitske horizonte. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-922',
  name: 'Putište — Bobište',
  local: 'Путиште — Бобиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačko polje',
  lat: 43.0135, lon: 21.9747,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 223 m nadmorske visine u ataru Bobišta (v. vin-921). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela — tri bobiška zapisa stoje na istoj tački jer razdvojeni položaji nisu objavljeni.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-923',
  name: 'Sastanci — Bobište',
  local: 'Састанци — Бобиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačko polje',
  lat: 43.0135, lon: 21.9747,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 223 m nadmorske visine u ataru Bobišta (v. vin-921). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-924',
  name: 'Selište — Bratmilovce',
  local: 'Селиште — Братмиловце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačko polje',
  lat: 43.0029, lon: 21.9858,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 225 m nadmorske visine u ataru Bratmilovaca. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-925',
  name: 'Božja bara — Mrštane',
  local: 'Божја бара — Мрштане',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovačko polje',
  lat: 42.9957, lon: 21.9962,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Ravničarsko naselje između 224 i 225 m nadmorske visine u ataru Mrštana. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-926',
  name: 'Progon — Mala Grabovnica',
  local: 'Прогон — Мала Грабовница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, južni obod Leskovačke kotline',
  lat: 42.9220, lon: 21.9913,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Naselje na dominantnom uzdignutom platou između 260 i 270 m nadmorske visine. Tip položaja na dominantnom uzvišenju vezuje se u literaturi za pozne faze vinčanske kulture, ali za ovo nalazište faza nije utvrđena. Plastika nije objavljena. Koordinata je centar sela Male Grabovnice.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-927',
  name: 'Jezero — Bojnik',
  local: 'Језеро — Бојник',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, Bojnik, dolina Puste reke',
  lat: 43.0122, lon: 21.7210,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Narodnog muzeja Leskovac i Arheološkog instituta; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 240 m nadmorske visine u dolini Puste reke. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar Bojnika, ne položaj nalazišta.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-928',
  name: 'Cunga — Gornje Brijanje',
  local: 'Цунга — Горње Бријање',
  culture: 'vin',
  phase: 'Vinča–Pločnik (Vinča C–D)',
  from: -4900, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, Bojnik, dolina Puste reke',
  lat: 43.0912, lon: 21.7920,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje; sistematskih iskopavanja nema',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Na položaju Cunga prikupljeni su ostaci vinčansko-pločničke faze: kremeno oruđe i ploče. Opredeljenje počiva na kamenoj industriji i keramici sa površine, bez stratigrafske potvrde; plastika nije objavljena. Koordinata je centar sela Gornjeg Brijanja.',
  src: [
    'Булатовић, А. и Јовић, С. 2010. Лесковац — културна стратиграфија праисторијских локалитета у Лесковачкој котлини. Београд–Лесковац: Археолошки институт и Народни музеј Лесковац'
  ]
},

{
  id: 'vin-929',
  name: 'Redžov vis — Tulare',
  local: 'Реџов вис — Туларе',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, Medveđa, Radan planina',
  lat: 42.7942, lon: 21.4605,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['Narodni muzej Leskovac'],
  nfig: 0,
  desc: 'Naselje na dominantnom uzvišenju od 946 m nadmorske visine — najviši vinčanski položaj u celom ovom popisu. Visina sama po sebi ne dokazuje odbrambenu funkciju, ali je za pozne faze kulture kombinacija visine i dominantnog položaja pravilo. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Tulara u medveđanskoj opštini.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-930',
  name: 'Semensko drvo — Golemo Selo',
  local: 'Семенско дрво — Големо Село',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, Vladičin Han, gornje Povardarje Južne Morave',
  lat: 42.7133, lon: 21.8623,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Naselje na dominantnom uzdignutom platou od 520 m nadmorske visine. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Golemog Sela, ne položaj nalazišta.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-931',
  name: 'Goleme livade — Tesovište',
  local: 'Големе ливаде — Тесовиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, Vladičin Han, dolina Južne Morave',
  lat: 42.6178, lon: 21.9435,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Padinsko naselje na 880 m nadmorske visine, drugo po visini u ovom popisu (v. vin-929). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Tesovišta.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-932',
  name: 'Dva brata — Ranutovac',
  local: 'Два брата — Ранутовац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, grad Vranje, Vranjska kotlina',
  lat: 42.5645, lon: 21.9532,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Naselje na dominantnom uzdignutom platou između 420 i 425 m nadmorske visine, u Vranjskoj kotlini. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Ranutovca.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-933',
  name: 'Rašina okućnica — Vranje',
  local: 'Рашина окућница — Врање',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, grad Vranje, Vranjska kotlina',
  lat: 42.5514, lon: 21.9003,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Padinsko naselje na 412 m nadmorske visine, u gradskom ataru Vranja. Naselje starčevačke i vinčanske kulture na vranjskoj Raški zasebno je obrađeno u literaturi. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar Vranja, ne položaj nalazišta.',
  src: [
    'Булатовић, А. 2005. Рашка у Врању — насеље старчевачке и винчанске културе. Врањски гласник 33',
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање'
  ]
},

{
  id: 'vin-934',
  name: 'Donje Vranje — Vranje',
  local: 'Доње Врање — Врање',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, grad Vranje, Donje Vranje u Vranjskoj kotlini',
  lat: 42.5374, lon: 21.9040,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Padinsko naselje na 383 m nadmorske visine, drugi vinčanski položaj u gradskom ataru Vranja (v. vin-933). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar naselja Donje Vranje, po kome nalazište i nosi ime, a ne položaj samog nalazišta.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-935',
  name: 'Gumnište — Donji Pavlovac',
  local: 'Гумниште — Доњи Павловац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, grad Vranje, dolina Južne Morave',
  lat: 42.4916, lon: 21.8535,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); zaštitna iskopavanja u zoni koridora nisu zasebno objavljena za neolitski horizont',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Padinsko naselje na 390 m nadmorske visine, jedan od tri vinčanska položaja u ataru Donjeg Pavlovca (v. vin-936, vin-937). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-936',
  name: 'Čukar — Donji Pavlovac',
  local: 'Чукар — Доњи Павловац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, grad Vranje, dolina Južne Morave',
  lat: 42.4916, lon: 21.8535,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja neolitskog horizonta nema',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Padinsko naselje na 390 m nadmorske visine u ataru Donjeg Pavlovca (v. vin-935). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela — sva tri pavlovačka zapisa stoje na istoj tački.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-937',
  name: 'Kovačke njive — Donji Pavlovac',
  local: 'Ковачке њиве — Доњи Павловац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, grad Vranje, dolina Južne Morave',
  lat: 42.4916, lon: 21.8535,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja neolitskog horizonta nema',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Padinsko naselje na 392 m nadmorske visine u ataru Donjeg Pavlovca (v. vin-935). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-938',
  name: 'Kačamačke njive—Slatina — Klinovac',
  local: 'Качамачке њиве—Слатина — Клиновац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pčinjski okrug, Bujanovac, dolina Južne Morave',
  lat: 42.4192, lon: 21.8722,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['Narodni muzej Vranje'],
  nfig: 0,
  desc: 'Padinsko naselje na 520 m nadmorske visine, najjužnija tačka vinčanskog popisa u dolini Južne Morave pre prelaska u prostor koji pripada drugim neolitskim grupama. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Klinovca.',
  src: [
    'Булатовић, А. 2007. Врање — културна стратиграфија праисторијских локалитета у Врањској регији. Београд–Врање: Археолошки институт и Народни музеј Врање',
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-939',
  name: 'Žitkovac',
  local: 'Житковац',
  culture: 'vin',
  phase: 'starija vinčanska faza',
  from: -5400, to: -4800,
  country: 'Kosovo',
  region: 'Zvečan, desna obala Ibra',
  lat: 42.9311, lon: 20.8239,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Iskopavanja 1950-ih, u istom nizu istraživanja kosovskih vinčanskih naselja kao Valač i Fafos',
  museum: ['Muzej u Kosovskoj Mitrovici'],
  nfig: 0,
  desc: 'Naselje starije vinčanske faze na obali Ibra, u nizu kosovskometohijskih nalazišta uz Valač (v. vin-202) i Fafos (v. vin-203). Materijal nađen u jamama nosi odlike starije vinčanske faze, dok se nalazi izvan jama vezuju za drugačiji horizont. Broj objavljenih figurina nije naveden. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Tasić, N. 1958. Žitkovac — naselje vinčanske grupe. Glasnik Muzeja Kosova i Metohije 3',
    'Garašanin, M. 1979. Centralnobalkanska zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo'
  ]
},

{
  id: 'vin-940',
  name: 'Velika Humska Čuka — Hum',
  local: 'Велика Хумска Чука — Хум',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Crveni Krst, Hum',
  lat: 43.378591, lon: 21.898139,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Velika Humska Čuka, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117089, preuzeto 2026-08-21',
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which …'
  ]
},

{
  id: 'vin-941',
  name: 'Piskavica-Lasovo — Zaječar',
  local: 'Пискавица-Ласово — Зајечар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'north-eastern Serbia (Bor, Majdanpek, Negotin, Kladovo, Zaječar), Zaječar',
  lat: 43.780939, lon: 22.139781,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Piskavica-Lasovo, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta, kat. br. Z32'
  ]
},

{
  id: 'vin-942',
  name: 'Šumlatica-Lasovo — Zaječar',
  local: 'Шумлатица-Ласово — Зајечар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'north-eastern Serbia (Bor, Majdanpek, Negotin, Kladovo, Zaječar), Zaječar',
  lat: 43.793114, lon: 22.108675,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata objavljena uz nalazište (GPS / mrežna referenca); sistematska iskopavanja po izvoru nisu navedena ili su lokalna',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Šumlatica-Lasovo, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Капуран, А., Праисторијски локалитети у североисточној Србији (од раног неолита до доласка Римљана), Археолошки институт, Београд, поглавље Katalog nalazišta'
  ]
},

{
  id: 'vin-943',
  name: 'Hisar — Leskovac',
  local: 'Хисар — Лесковац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Jablanički okrug, grad Leskovac, Leskovac',
  lat: 42.991372, lon: 21.937814,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Hisar, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117369, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-944',
  name: 'Đuzin breg — Gornja Toponica',
  local: 'Ђузин брег — Горња Топоница',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Nišavski okrug, Aleksinac, Gornja Toponica',
  lat: 43.40181, lon: 21.8066,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Toponica, poznato iz topografskog registra (potes/lokalitet: Đuzin breg). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Toponica iz gazetira (GeoNames 790457), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Милојевић, П. и Трајковић-Филиповић, Т., Праисторијска налазишта у алексиначкој котлини: евиденција и ревизија старих података, Завичајни музеј Алексинац и Народни музеј Ниш, Каталог, кат. 35-99'
  ]
},

{
  id: 'vin-945',
  name: 'Petrlaška Pećina — Dimitrovgrad',
  local: 'Петрлашка Пећина — Димитровград',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'donji tok Južne Morave i tok Nišave, Dimitrovgrad',
  lat: 43.01417, lon: 22.77556,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Dimitrovgrad, poznato iz topografskog registra (potes/lokalitet: Petrlaška Pećina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Dimitrovgrad iz gazetira (GeoNames 791487), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which …'
  ]
},

{
  id: 'vin-946',
  name: 'Stublina — Supska',
  local: 'Стублина — Супска',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'gornji tok Velike Morave i donji tok Zapadne Morave, Supska',
  lat: 43.97483, lon: 21.36783,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Supska, poznato iz topografskog registra (potes/lokalitet: Stublina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Supska iz gazetira (GeoNames 785291), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which …'
  ]
},

{
  id: 'vin-947',
  name: 'Livade and Sastavci — Svojnovo',
  local: 'Ливаде анд Саставци — Својново',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'gornji tok Velike Morave i donji tok Zapadne Morave, Svojnovo',
  lat: 43.79927, lon: 21.30632,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Svojnovo, poznato iz topografskog registra (potes/lokalitet: Livade and Sastavci). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Svojnovo iz gazetira (GeoNames 785169), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which …'
  ]
},

{
  id: 'vin-948',
  name: 'Prekonoška Pećina — Prekonoga',
  local: 'Преконошка Пећина — Преконога',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'istočna Srbija, Prekonoga',
  lat: 43.39547, lon: 22.10302,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Prekonoga, poznato iz topografskog registra (potes/lokalitet: Prekonoška Pećina). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Prekonoga iz gazetira (GeoNames 786795), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which …'
  ]
},

{
  id: 'vin-949',
  name: 'Babičko',
  local: 'Бабичко',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Babičko',
  lat: 43.138, lon: 22.00013,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Babičko, poznato iz topografskog registra (potes/lokalitet: Babičko). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Babičko iz gazetira (GeoNames 793053), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 1'
  ]
},

{
  id: 'vin-950',
  name: 'Dački rid (Ortački rid) — Donja Slatina',
  local: 'Дачки рид (Ортачки рид) — Доња Слатина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Donja Slatina',
  lat: 43.02088, lon: 22.02453,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Donja Slatina, poznato iz topografskog registra (potes/lokalitet: Dački rid (Ortački rid)). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Donja Slatina iz gazetira (GeoNames 791266), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 22'
  ]
},

{
  id: 'vin-951',
  name: 'Prkljevica — Gornja Slatina',
  local: 'Пркљевица — Горња Слатина',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Gornja Slatina',
  lat: 43.03218, lon: 22.03582,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Gornja Slatina, poznato iz topografskog registra (potes/lokalitet: Prkljevica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Gornja Slatina iz gazetira (GeoNames 790465), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 33'
  ]
},

{
  id: 'vin-952',
  name: 'Sevdin grob — Grajevce',
  local: 'Севдин гроб — Грајевце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Grajevce',
  lat: 43.0459, lon: 21.99665,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Grajevce, poznato iz topografskog registra (potes/lokalitet: Sevdin grob). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Grajevce iz gazetira (GeoNames 790210), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 43'
  ]
},

{
  id: 'vin-953',
  name: 'Kaštavar',
  local: 'Каштавар',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Kaštavar',
  lat: 43.07333, lon: 21.89972,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Kaštavar, poznato iz topografskog registra (potes/lokalitet: Kaštavar). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Kaštavar iz gazetira (GeoNames 789548), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 51'
  ]
},

{
  id: 'vin-954',
  name: 'Selište — Kaštavar',
  local: 'Селиште — Kaštavar',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Kaštavar',
  lat: 43.07333, lon: 21.89972,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Kaštavar, poznato iz topografskog registra (potes/lokalitet: Selište). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Kaštavar iz gazetira (GeoNames 789548), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 50'
  ]
},

{
  id: 'vin-955',
  name: 'Rudarska kolonija — Lece',
  local: 'Рударска колонија — Леце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Lece',
  lat: 42.90435, lon: 21.52525,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lece, poznato iz topografskog registra (potes/lokalitet: Rudarska kolonija). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lece iz gazetira (GeoNames 788757), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 57'
  ]
},

{
  id: 'vin-956',
  name: 'Mijajlica',
  local: 'Мијајлица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Mijajlica',
  lat: 42.96923, lon: 21.65309,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Mijajlica, poznato iz topografskog registra (potes/lokalitet: Mijajlica). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Mijajlica iz gazetira (GeoNames 787995), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 66'
  ]
},

{
  id: 'vin-957',
  name: 'Međa — Podrimce',
  local: 'Међа — Подримце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Podrimce',
  lat: 43.05329, lon: 21.86432,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Podrimce, poznato iz topografskog registra (potes/lokalitet: Međa). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Podrimce iz gazetira (GeoNames 786952), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 75'
  ]
},

{
  id: 'vin-958',
  name: 'Kod vodenice (Srednja bila?) — Strojkovce',
  local: 'Код воденице (Средња била?) — Стројковце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Strojkovce',
  lat: 42.90389, lon: 21.92194,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Strojkovce, poznato iz topografskog registra (potes/lokalitet: Kod vodenice (Srednja bila?)). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Strojkovce iz gazetira (GeoNames 785395), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 87'
  ]
},

{
  id: 'vin-959',
  name: 'Vodovod-luka — Vlasotince',
  local: 'Водовод-лука — Власотинце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Leskovac region (Jablanica, Veternica and the middle Južna Morava), Vlasotince',
  lat: 42.96697, lon: 22.13402,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Vlasotince, poznato iz topografskog registra (potes/lokalitet: Vodovod-luka). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Vlasotince iz gazetira (GeoNames 784318), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. и Јовић, С. 2009, Лесковац: културна стратиграфија праисторијских локалитета у лесковачкој регији, Археолошка грађа Србије V, Београд–Лесковац, Карта 1, бр. 100'
  ]
},

{
  id: 'vin-960',
  name: 'Julka Kuzmanović-Cvetković — Pločnik',
  local: 'Јулка Кузмановић-Цветковић — Плочник',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Toplički okrug, grad Prokuplje, Pločnik',
  lat: 43.20333, lon: 21.35917,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Pločnik, poznato iz topografskog registra (potes/lokalitet: Julka Kuzmanović-Cvetković). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Pločnik iz gazetira (GeoNames 786984), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'vin-961',
  name: 'Šanac — Pločnik',
  local: 'Šanac — Плочник',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Toplički okrug, grad Prokuplje, Pločnik',
  lat: 43.20333, lon: 21.35917,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Pločnik, poznato iz topografskog registra (potes/lokalitet: Šanac). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Pločnik iz gazetira (GeoNames 786984), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Popis članaka časopisa „Arheološki pregled“, digitalna baza Srpskog arheološkog društva (arheologija.rs / SAD prikaz.aspx)'
  ]
},

{
  id: 'vin-962',
  name: 'Slatina - Kačamačke njive, tzv. gradačka faza vinčan- ske kulture, (55) — Klinovac',
  local: 'Слатина - Качамачке њиве, тзв. градачка фаза винчан- ске културе, (55) — Клиновац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Vranje region (upper Južna Morava, Pčinja, Vlasina), Klinovac',
  lat: 42.41915, lon: 21.87219,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Klinovac, poznato iz topografskog registra (potes/lokalitet: Slatina - Kačamačke njive, tzv. gradačka faza vinčan- ske kulture, (55)). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Klinovac iz gazetira (GeoNames 789449), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 28'
  ]
},

{
  id: 'vin-963',
  name: 'Slatina - Kačamačke njive, tzv. gradačka faza vinčans- ke kulture (T. LXIX), (55) Karta 2. Map 2 — Klinovac',
  local: 'Слатина - Качамачке њиве, тзв. градачка фаза винчанс- ке културе (Т. ЛXИX), (55) Карта 2. Мап 2 — Клиновац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Vranje region (upper Južna Morava, Pčinja, Vlasina), Klinovac',
  lat: 42.41915, lon: 21.87219,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Klinovac, poznato iz topografskog registra (potes/lokalitet: Slatina - Kačamačke njive, tzv. gradačka faza vinčans- ke kulture (T. LXIX), (55) Karta 2. Map 2). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Klinovac iz gazetira (GeoNames 789449), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 8'
  ]
},

{
  id: 'vin-964',
  name: 'Rupe - Gramadišta — Prekodolce',
  local: 'Рупе - Грамадишта — Прекодолце',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Vranje region (upper Južna Morava, Pčinja, Vlasina), Prekodolce',
  lat: 42.71002, lon: 22.09013,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Prekodolce, poznato iz topografskog registra (potes/lokalitet: Rupe - Gramadišta). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Prekodolce iz gazetira (GeoNames 786797), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 12'
  ]
},

{
  id: 'vin-965',
  name: 'Čuka – Dva brata, tzv. gradačka faza — Ranutovac',
  local: 'Чука – Два брата, тзв. градачка фаза — Ранутовац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Vranje region (upper Južna Morava, Pčinja, Vlasina), Ranutovac',
  lat: 42.56445, lon: 21.95322,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ranutovac, poznato iz topografskog registra (potes/lokalitet: Čuka – Dva brata, tzv. gradačka faza). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ranutovac iz gazetira (GeoNames 786475), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 14'
  ]
},

{
  id: 'vin-966',
  name: 'Goleme livade, tzv. gradačka faza — Tesovište',
  local: 'Големе ливаде, тзв. градачка фаза — Тесовиште',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Vranje region (upper Južna Morava, Pčinja, Vlasina), Tesovište',
  lat: 42.61781, lon: 21.94353,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Tesovište, poznato iz topografskog registra (potes/lokalitet: Goleme livade, tzv. gradačka faza). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Tesovište iz gazetira (GeoNames 785084), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Булатовић, А. 2007, Врање: културна стратиграфија праисторијских локалитета у врањској регији, Археолошка грађа Србије III, Београд–Врање, Карта 1, бр. 15'
  ]
},
);
