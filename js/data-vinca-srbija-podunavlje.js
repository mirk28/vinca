/* VIN · Vinčanska kultura — Srbija, dopunski popis: Podunavlje, Braničevo,
 * Beograd i severna Šumadija.
 *
 * IDENTIFIKATORI. Blok vin-001..vin-099 je popunjen i ne dira se; vin-1xx je
 * Rumunija, vin-2xx jug i zapad. Dopunski popis počinje od vin-500 i deli se
 * po slivovima, sto zapisa po bloku:
 *   vin-5xx  Podunavlje, Braničevo, Beograd, severna Šumadija   (ovaj fajl)
 *   vin-6xx  Velika i Zapadna Morava, Levač, Rasina             (data-vinca-srbija-pomoravlje.js)
 *   vin-7xx  Vojvodina — Banat, Bačka, Srem                     (data-vinca-srbija-vojvodina.js)
 *   vin-8xx  Podrinje, Kolubara, Tamnava, Zlatibor              (data-vinca-srbija-zapad.js)
 *   vin-9xx  Južna Morava, Nišava, Timok, Toplica, Kosovo       (data-vinca-srbija-jug.js)
 *
 * ŠTA JE OVDE. Najveći deo zapisa su naselja poznata samo iz rekognosciranja:
 * bez iskopavanja, bez objavljene plastike i bez objavljene koordinate. Ona su
 * u katalogu zato što karta vinčanskog prostora bez njih pokazuje istoriju
 * iskopavanja a ne rasprostiranje kulture. Cena je da im je koordinata centar
 * sela, ne položaj nalazišta — u svakom takvom zapisu conf je `niska` i opis
 * to izričito kaže. Nalazište za koje ni selo nije bilo moguće jednoznačno
 * odrediti nije unošeno.
 *
 * Polje `museum` nosi vrednost „nije objavljeno" tamo gde izvor ne kaže gde je
 * prikupljena građa deponovana. To je podatak, ne popuna: filter po muzeju
 * time pokazuje koliki deo popisa nema ustanovu čuvara.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vin-501',
  name: 'Hrastova humka — Kličevac',
  local: 'Храстова хумка — Кличевац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Veliko Gradište, desna obala Dunava',
  lat: 44.7565, lon: 21.2893,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Kasnoneolitsko naselje na uzdignutom platou nad dunavskom terasom, na 68–69 m nadmorske visine. U popisu vinčanskih naselja centralnog Balkana vodi se kao naselje prvog tipa, uz veliku reku. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar sela Kličevca, ne položaj samog nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Милановић, Д. 2017. Насеља 5. миленијума пре нове ере у централнобалканском подручју. Докторска дисертација, Универзитет у Београду'
  ]
},

{
  id: 'vin-502',
  name: 'Čair — Kostolac',
  local: 'Ћаир — Костолац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, ušće Mlave u Dunav',
  lat: 44.7136, lon: 21.1693,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte 1 : 25 000 po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na uzdignutom platou na 70–80 m nadmorske visine, u istom mikroregionu kao Selište (v. vin-503) i Lugovi kod Drmna (v. vin-504). Ceo taj potez leži u zoni kopova Kostolačkog basena i deo nalazišta je ugrožen ili uništen površinskom eksploatacijom. Plastika nije objavljena, faza nije utvrđena. Koordinata je centar naselja Kostolca, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-503',
  name: 'Selište — Kostolac',
  local: 'Селиште — Костолац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, ušće Mlave u Dunav',
  lat: 44.7136, lon: 21.1693,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte 1 : 25 000 po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Drugo vinčansko naselje na kostolačkom potesu, na platou od 72 m nadmorske visine, odvojeno od Čaira (v. vin-502) ali u istom ataru. Poznato je samo po površinskim nalazima keramike; plastika nije objavljena i faza nije utvrđena. Koordinata je centar naselja Kostolca — dva zapisa stoje na istoj tački zato što izvor ne daje razdvojene položaje.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-504',
  name: 'Lugovi — Drmno',
  local: 'Лугови — Дрмно',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, dunavska terasa kod Viminacijuma',
  lat: 44.7169, lon: 21.2198,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja neolitskog horizonta; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Ravničarsko naselje na 74–78 m nadmorske visine, u ataru Drmna, u neposrednom zaleđu rimskog Viminacijuma. Neolitski horizont je poznat po površinskim nalazima, bez objavljene plastike i bez utvrđene faze. Koordinata je centar sela Drmna, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-505',
  name: 'Orašje — Dubravica',
  local: 'Орашје — Дубравица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Požarevac, ušće Velike Morave u Dunav',
  lat: 44.6964, lon: 21.0773,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja neolitskog sloja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na uzdignutom platou od 72 m nadmorske visine, na samom ušću Velike Morave, na potesu poznatom pre svega po rimskom Margumu. Vinčanski horizont je evidentiran rekognosciranjem; plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Dubravice, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-506',
  name: 'Lipe',
  local: 'Липе',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podunavski okrug, grad Smederevo, desna obala Dunava',
  lat: 44.6413, lon: 20.9963,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko naselje u ataru Lipa, na 71 m nadmorske visine; izvor ne navodi topografski tip položaja. Plastika nije objavljena, faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-507',
  name: 'Krnjevski put — Grčac',
  local: 'Крњевски пут — Грчац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podunavski okrug, Smederevska Palanka, dolina Jasenice',
  lat: 44.4222, lon: 20.9517,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje u ataru Grčca, u istom mikroregionu kao Medvednjak (v. vin-023); izvor ne navodi ni topografski tip ni nadmorsku visinu. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Grčca, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-508',
  name: 'Šiljakovac — Ratari',
  local: 'Шиљаковац — Ратари',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podunavski okrug, Smederevska Palanka, dolina Jasenice',
  lat: 44.3537, lon: 20.8298,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje evidentirano rekognosciranjem u ataru Ratara; izvor ne navodi topografski tip ni nadmorsku visinu položaja. Plastika nije objavljena, faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-509',
  name: 'Jablanica — Međulužje',
  local: 'Јабланица — Међулужје',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Mladenovac, Međulužje u dolini Jasenice',
  lat: 44.4129, lon: 20.7074,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez novijih sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na padinama i uzdignutim platoima između 250 i 300 m nadmorske visine, jedno od većih u slivu Jasenice. Poznato je iz starije literature i iz rekognosciranja; plastika nije objavljena po kontekstima i faza nije utvrđena. Koordinata je tok Jablanice iz gazetira GeoNames, jedinog toponima tog imena u ataru Međulužja — obeležava potes po kome je nalazište nazvano, a ne sam položaj naselja, i za vodotok je to tačka na liniji.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Garašanin, M. i Garašanin, D. 1951. Arheološka nalazišta u Srbiji. Beograd: Prosveta',
    'GeoNames, gazetir Republike Srbije — водоток Јабланица код Међулужја (GeoNames 834865)'
  ]
},

{
  id: 'vin-510',
  name: 'Kućerine — Jagnjilo',
  local: 'Кућерине — Јагњило',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Mladenovac, dolina Jasenice',
  lat: 44.3774, lon: 20.7294,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje evidentirano rekognosciranjem u ataru Jagnjila; izvor ne navodi ni topografski tip ni nadmorsku visinu. Plastika nije objavljena, faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-511',
  name: 'Dizaljka — Lipovac',
  local: 'Дизаљка — Липовац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Šumadijski okrug, Topola, severna Šumadija',
  lat: 44.2571, lon: 20.6382,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Položaj snimljen ručnim GPS uređajem pri rekognosciranju (Milanović 2019); sistematskih iskopavanja nema',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na padinama i platoima oko 300 m nadmorske visine, u šumadijskom zaleđu doline Jasenice. Plastika nije objavljena i faza nije utvrđena. U literaturi se navodi samo ime sela i potesa, a Lipovaca u centralnoj Srbiji ima više; koordinata je centar sela najbližeg opisanoj nadmorskoj visini i nije položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-512',
  name: 'Rajac — Donje Grbice',
  local: 'Рајац — Доње Грбице',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Šumadijski okrug, grad Kragujevac, Donje Grbice u dolini Lepenice',
  lat: 44.0833, lon: 20.8167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje na oko 250 m nadmorske visine u slivu Lepenice, u istom širem području kao Divostin (v. vin-004) i Grivac (v. vin-008). Plastika nije objavljena i faza nije utvrđena. Koordinata je greben Rajac iz gazetira GeoNames, jedini toponim tog imena u okolini Donjih Grbica, dva i po kilometra od sela: naselje je po opisu na padini tog grebena, ali sam položaj nije objavljen.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'GeoNames, gazetir Republike Srbije — гребен Рајац код Доњих Грбица (GeoNames RDGE)'
  ]
},

{
  id: 'vin-513',
  name: 'Minine vode — Požarevac',
  local: 'Минине воде — Пожаревац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac',
  lat: 44.6213, lon: 21.1878,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje na oko 150 m nadmorske visine, na požarevačkom potesu Minine vode. Poznato je iz rekognosciranja i arheološke topografije Braničeva; plastika nije objavljena i faza nije utvrđena. Koordinata je centar Požarevca, a nalazište leži na višem terenu južno od grada.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-514',
  name: 'Poljana',
  local: 'Пољана',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, leva obala Mlave',
  lat: 44.5322, lon: 21.2026,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje u ataru Poljane; nadmorska visina se u izvoru ne navodi. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-515',
  name: 'Staričino — Kobilje',
  local: 'Старичино — Кобиље',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Žabari, sliv Mlave',
  lat: 44.5236, lon: 21.4467,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje u ataru Kobilja; nadmorska visina se u izvoru ne navodi. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-516',
  name: 'Centar sela — Simićevo',
  local: 'Центар села — Симићево',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Žabari, dolina Mlave',
  lat: 44.3933, lon: 21.2107,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj preuzet iz objavljenih topografskih opisa (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje na oko 100 m nadmorske visine, pod današnjim seoskim jezgrom — otuda i naziv položaja. Ovo je jedan od retkih zapisa u ovom bloku gde se centar sela poklapa sa nalazištem, ali ni tu tačan obim nije poznat; plastika nije objavljena i faza nije utvrđena.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-517',
  name: 'Konjušica — Viteževo',
  local: 'Коњушица — Витежево',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Žabari, sliv Mlave',
  lat: 44.2950, lon: 21.2528,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Padinsko naselje na oko 190 m nadmorske visine u ataru Viteževa. Plastika nije objavljena, faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-518',
  name: 'Zbegovište—Selište — Oreškovica',
  local: 'Збеговиште—Селиште — Орешковица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Petrovac na Mlavi, dolina Mlave',
  lat: 44.3171, lon: 21.3251,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na dominantnom uzdignutom platou od 209 do 211 m nadmorske visine, u mlavskom mikroregionu u kome leže i Belovode (v. vin-011). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Oreškovice, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69',
    'Jacanović, D. 1997. Arheološka topografija Braničeva. Viminacium 11'
  ]
},

{
  id: 'vin-519',
  name: 'Buljićka bara — Veliki Popović',
  local: 'Буљићка бара — Велики Поповић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Pomoravski okrug, Despotovac, dolina Resave',
  lat: 44.1179, lon: 21.3573,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj rekonstruisan sa topografske karte po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na uzdignutom platou od 207 m nadmorske visine u dolini Resave. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Velikog Popovića, ne položaj nalazišta.',
  src: [
    'Milanović, D. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-520',
  name: 'Ledine — Žarkovo',
  local: 'Ледине — Жарково',
  culture: 'vin',
  phase: 'Vinča B–C',
  from: -5200, to: -4600,
  country: 'Srbija',
  region: 'Grad Beograd, Čukarica, Žarkovo, Ledine',
  lat: 44.755936, lon: 20.407291,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja Muzeja grada Beograda pri gradnji na Belim vodama, 1950-e i kasnije',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Vinčansko naselje na čukaričkoj padini, jedno od nalazišta koja ulaze u pregled vinčanske kulture na području Beograda uz Belo Brdo (v. vin-001), Banjicu (v. vin-007) i Kormadin (v. vin-014). Zbirka je poznata iz zaštitnih iskopavanja pre gradnje; broj objavljenih figurina nije naveden. Nalazište je danas pod izgradnjom, a koordinata je iz registarskog sloja karte i pokazuje zaštićeni obim nalazišta; registar ga vodi u vinčansko-pločničkoj fazi.',
  src: [
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet',
    'Todorović, J. 1981. Praistorijska nalazišta na teritoriji Beograda. Godišnjak grada Beograda 28',
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 115323'
  ]
},

{
  id: 'vin-521',
  name: 'Kremenite njive — Barajevo',
  local: 'Кременитe њивe — Барајево',
  culture: 'vin',
  phase: 'Vinča C–D',
  from: -4900, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Barajevo, sliv Beljanice i Barajevske reke',
  lat: 44.5870, lon: 20.4183,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje i geofizičko snimanje Muzeja grada Beograda, od 2010-ih',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Poznovinčansko naselje velike površine na barajevskom platou, poznato iz rekognosciranja i geofizike a ne iz iskopavanja; po objavljenim procenama spada među najprostranija vinčanska naselja u okolini Beograda. Plastika nije objavljena. Koordinata je preuzeta iz objavljenog opisa položaja i približna je.',
  src: [
    'Crnobrnja, A. 2012. Investigations of Late Vinča house at Crkvine in Stubline. Starinar 62',
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet'
  ]
},

{
  id: 'vin-522',
  name: 'Dubočaj — Grocka',
  local: 'Дубочај — Гроцка',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, desna obala Dunava',
  lat: 44.6600, lon: 20.7409,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zaštitna i sondažna istraživanja Muzeja grada Beograda; neolitski sloj nije zasebno objavljen',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Višeslojno nalazište na dunavskoj terasi kod Grocke, sedam kilometara nizvodno od Belog Brda (v. vin-001), sa najstarijim tragovima naseljavanja u mlađem neolitu. Vinčanski horizont nije zasebno objavljen i faza nije utvrđena; plastika nije poznata. Koordinata je preuzeta iz registra nepokretnih kulturnih dobara i odnosi se na zaštićeni prostor u celini.',
  src: [
    'Todorović, J. 1981. Praistorijska nalazišta na teritoriji Beograda. Godišnjak grada Beograda 28',
    'Zavod za zaštitu spomenika kulture grada Beograda, registar nepokretnih kulturnih dobara — Dubočaj'
  ]
},

{
  id: 'vin-523',
  name: 'Jasenje — Vukićevica',
  local: 'Јасење — Вукићевица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Obrenovac, Posavina',
  lat: 44.5618, lon: 20.0034,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Muzeja grada Beograda u obrenovačkoj Posavini; bez sistematskih iskopavanja',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Naselje evidentirano rekognosciranjem u ataru Vukićevice, u istom mikroregionu kao Crkvine u Stublinama (v. vin-013). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela, ne položaj nalazišta.',
  src: [
    'Crnobrnja, A., Simić, Z. i Janković, M. 2009. Late Vinča culture settlement at Crkvine in Stubline. Starinar 59',
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet'
  ]
},

{
  id: 'vin-524',
  name: 'Đurića vinogradi — Grabovac',
  local: 'Ђурића виногради — Грабовац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Obrenovac, Posavina',
  lat: 44.6005, lon: 20.0854,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Muzeja grada Beograda u obrenovačkoj Posavini; bez sistematskih iskopavanja',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Naselje na potesu Đurića vinogradi, poznato iz rekognosciranja obrenovačke Posavine. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Grabovca, ne položaj nalazišta.',
  src: [
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet',
    'Crnobrnja, A. 2011. Arrangement of Vinča culture figurines: a study of social structure and organisation. Documenta Praehistorica 38'
  ]
},

{
  id: 'vin-525',
  name: 'Novo Selo — Stubline',
  local: 'Ново Село — Стублине',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Obrenovac, potes Novo Selo u ataru Stublina',
  lat: 44.5997, lon: 20.1376,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Rekognosciranje Muzeja grada Beograda uz istraživanja Crkvina; bez sistematskih iskopavanja',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Drugo vinčansko nalazište u ataru Stublina, uz Crkvine (v. vin-013) sa kojima čini isti naseobinski mikroregion. Poznato je samo iz rekognosciranja; plastika nije objavljena i faza nije utvrđena. Koordinata je potes Novo Selo iz gazetira GeoNames, jedini toponim tog imena u ataru sela; položaj naselja unutar potesa nije objavljen.',
  src: [
    'Crnobrnja, A., Simić, Z. i Janković, M. 2009. Late Vinča culture settlement at Crkvine in Stubline. Starinar 59',
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet',
    'GeoNames, gazetir Republike Srbije — потес Ново Село код Стублина'
  ]
},

{
  id: 'vin-526',
  name: 'Cerak Vinogradi',
  local: 'Церак Виногради',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Čukarica, savska padina',
  lat: 44.7333, lon: 20.4167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Otkriveno pri izgradnji naselja krajem 1970-ih; nalazište nije istraživano ni posle otkrića',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Neolitsko nalazište vinčanske kulture otkriveno pri gradnji stambenog naselja i do danas neistraženo — jedan od nekoliko čukaričkih položaja uz Ledine u Žarkovu (v. vin-520). Plastika nije poznata i faza nije utvrđena. Koordinata je centar naselja, ne položaj nalazišta.',
  src: [
    'Todorović, J. 1981. Praistorijska nalazišta na teritoriji Beograda. Godišnjak grada Beograda 28',
    'Nikolić, D. (ur.) 2008. Vinčanska kultura na području Beograda. Beograd: Filozofski fakultet'
  ]
},

{
  id: 'vin-527',
  name: 'Čaršija Ripanj — Beograd',
  local: 'Чаршија Рипањ — Београд',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Voždovac, Beograd',
  lat: 44.631275, lon: 20.524546,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Čaršija Ripanj, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 115467, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-528',
  name: 'Usek — Beograd',
  local: 'Усек — Београд',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Voždovac, Beograd',
  lat: 44.755385, lon: 20.480852,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Usek, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117368, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-529',
  name: 'Ušće reke Vukodraže — Ušće',
  local: 'Ушће реке Вукодраже — Ушће',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Obrenovac, Ušće',
  lat: 44.63996, lon: 19.988009,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Koordinata iz registra nepokretnih kulturnih dobara ili objavljenog kataloga; sistematska iskopavanja po izvoru nisu uvek navedena',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Ušće reke Vukodraže, sa koordinatom iz objavljenog izvora. Plastika nije objavljena u slobodnom obliku i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 117383, preuzeto 2026-08-21'
  ]
},

{
  id: 'vin-530',
  name: 'U selu — Klenovnik',
  local: 'У селу — Кленовник',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, Klenovnik',
  lat: 44.69345, lon: 21.18616,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Klenovnik, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Klenovnik, ne položaj samog nalazišta.',
  src: [
    'Стојић, М. и Јацановић, Д., Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије, katalog br. 44'
  ]
},

{
  id: 'vin-531',
  name: 'Brdo – Izvor — Lučica',
  local: 'Брдо – Извор — Лучица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, Lučica',
  lat: 44.5741, lon: 21.17923,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Lučica, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Lučica, ne položaj samog nalazišta.',
  src: [
    'Стојић, М. и Јацановић, Д., Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије, katalog br. 73'
  ]
},

{
  id: 'vin-532',
  name: 'Toplik — Malo Crniće',
  local: 'Топлик — Мало Црниће',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Malo Crniće',
  lat: 44.55611, lon: 21.28556,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Malo Crniće, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Malo Crniće, ne položaj samog nalazišta.',
  src: [
    'Стојић, М. и Јацановић, Д., Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије, katalog br. 79'
  ]
},

{
  id: 'vin-533',
  name: 'Kod škole I — Ranovac',
  local: 'Код школе I — Рановац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, Petrovac na Mlavi, Ranovac',
  lat: 44.44405, lon: 21.47622,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Ranovac, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Ranovac, ne položaj samog nalazišta.',
  src: [
    'Стојић, М. и Јацановић, Д., Пожаревац: културна стратиграфија праисторијских локалитета у Браничеву, Археолошка грађа Србије, katalog br. 118'
  ]
},

{
  id: 'vin-534',
  name: 'Ive — Kusadak',
  local: 'Иве — Кусадак',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podunavski okrug, Smederevska Palanka, Kusadak',
  lat: 44.40021, lon: 20.805,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; položaj preuzet iz topografskog registra',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Kusadak, poznato iz rekognosciranja i topografskih registara. Plastika nije objavljena i faza unutar vinčanske kulture nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Kusadak, ne položaj samog nalazišta. Izvor navodi fazu: vinčanska kultura (pozni neolit).',
  src: [
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which the sites were registered), pp. 83–84, entry LN 11'
  ]
},

{
  id: 'vin-535',
  name: 'Poljana — Požarevac',
  local: 'Пољана — Пожаревац',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, Požarevac',
  lat: 44.62133, lon: 21.18782,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Požarevac, poznato iz topografskog registra (potes/lokalitet: Poljana). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Požarevac iz gazetira (GeoNames 786827), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which the sites were registered), pp. 83–84, entry LN 19'
  ]
},

{
  id: 'vin-536',
  name: 'Lipe — Smederevo',
  local: 'Липе — Смедерево',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Podunavski okrug, grad Smederevo, Smederevo',
  lat: 44.66436, lon: 20.92763,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja ili samo rekognosciranje; koordinata je centar naselja po jednoznačnom poklapanju imena u gazetiru',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod naselja Smederevo, poznato iz topografskog registra (potes/lokalitet: Lipe). Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture. Koordinata je centar naselja Smederevo iz gazetira (GeoNames 785756), ne položaj samog nalazišta — ime mesta se poklapa jednoznačno na karti, a tačan nalazni položaj nije objavljen.',
  src: [
    'Milanović, D. R. 2019, „Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans and its implications“, Starinar LXIX, 61–84; Appendix (Topographic characteristics, altitudes and methods by which the sites were registered), pp. 83–84, entry LN 7'
  ]
}
,
{
  id: 'vin-537',
  name: 'Agino brdo — Grocka',
  local: 'Агино брдо — Гроцка',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, Agino brdo',
  lat: 44.67050, lon: 20.72096,
  conf: 'visoka',
  sitetype: 'nekropola',
  digs: 'Nije objavljeno; nalazište je pod zaštitom kao nepokretno kulturno dobro',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na Aginom brdu u Grockoj, upisano u registar nepokretnih kulturnih dobara, koji ga vodi kao nekropolu. Koordinata je iz registarskog sloja karte. Plastika nije objavljena i faza nije utvrđena, pa je uzet ceo raspon kulture.',
  src: [
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Агино брдо, Гроцка (запис 115059)'
  ]
},

{
  id: 'vin-538',
  name: 'Mali Drum — Popović',
  local: 'Мали Друм — Поповић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Sopot, Popović',
  lat: 44.56887, lon: 20.61080,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Miloje Vasić 1904',
  museum: ['Narodni muzej u Beogradu'],
  nfig: 0,
  desc: 'Neolitsko naselje koje je Miloje Vasić iskopavao 1904, u istoj predvinčanskoj kampanji kao Čaršiju kod Ripnja (v. vin-527) i Jablanicu kod Međulužja (v. vin-509). Stoji na Vasićevim kartama rasporeda jugoistočno od Beograda, u ataru sela Popovića (opština Sopot); nije isto što i Buljićka bara kod Velikog Popovića u Resavi (v. vin-519). Plastika nije objavljena u savremenom katalogu i faza unutar vinčanskog raspona nije precizno utvrđena. Koordinata je centar sela Popovića (GeoNames), ne tačan položaj Vasićevog iskopavanja.',
  src: [
    'Narodni muzej u Beogradu — Istorijat arheoloških istraživanja: „1904. Mali drum (Popovići)"',
    'Vasić, M. — iskopavanje Malog Druma kod Popovića 1904; v. sintezu u Glas SKA LXX (1906) i kasnije biografske preglede',
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Mali Drum uz gročačko-brestovički niz; potpis sela u legendi glasi „Veliki Popović", što se geografski ne poklapa sa Vasićevim Popovićem kod Sopota)',
    'GeoNames — naselje Popović, opština Sopot (44.56887, 20.61080)'
  ]
},

{
  id: 'vin-539',
  name: 'Goli Breg — Brestovik',
  local: 'Голи Брег — Брестовик',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, Brestovik',
  lat: 44.653114, lon: 20.800166,
  conf: 'visoka',
  sitetype: 'nekropola',
  digs: 'Bez sistematskih iskopavanja; nalazište je pod zaštitom kao nepokretno kulturno dobro',
  museum: ['Narodni muzej u Beogradu', 'Muzej grada Beograda'],
  nfig: 0,
  desc: 'Arheološko nalazište na Golom bregu u Brestoviku, uz dunavsku obalu i potok Sastavak, upisano u registar nepokretnih kulturnih dobara. Obuhvata neolitsku, rimsku i ranoslovensku nekropolu; stoji na Milanovićevoj karti poznovinčanskih naselja uz Agino brdo i Karaulu. Sistematskih iskopavanja nije bilo. Plastika nije objavljena kao zbirka i faza unutar vinčanskog raspona nije precizno utvrđena. Koordinata je iz registarskog sloja karte.',
  src: [
    'Informacioni sistem nepokretnih kulturnih dobara (IS NKD), Republički zavod za zaštitu spomenika kulture, nasledje.gov.rs, zapis 114236, preuzeto 2026-08-21',
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Goli Breg, Brestovik)'
  ]
},

{
  id: 'vin-540',
  name: 'Beli Breg — Brestovik',
  local: 'Бели Брег — Брестовик',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, Brestovik',
  lat: 44.6442, lon: 20.77304,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj označen kao arheološko nalazište na otvorenoj karti',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Lokalitet Beli Breg u Brestoviku, u neposrednoj blizini Golog brega (v. vin-539), u gročačkom nizu dunavskih nalazišta. Plastika nije objavljena i faza nije utvrđena. Koordinata je tačka označenog arheološkog nalazišta na OpenStreetMap-u (klasa archaeological_site), ne iskopani profil.',
  src: [
    'OpenStreetMap — arheološko nalazište Бели Брег, Брестовик (44.64420, 20.77304)',
    'Brestovik — lokaliteti Beli Breg i Goli Breg u pregledima gročačke opštine',
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69'
  ]
},

{
  id: 'vin-541',
  name: 'Mađarsko groblje — Popović',
  local: 'Мађарско гробље — Поповић',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Sopot, Popović',
  lat: 44.56887, lon: 20.6108,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; poznato iz topografskog registra / karte rasporeda',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Nalazište u ataru sela Popovića (opština Sopot), na Milanovićevoj karti uz Mali Drum (v. vin-538). Nije isto što i Mađarsko groblje kod Suvog Sela u Podrinju. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Popovića (GeoNames), ne tačan položaj potesa.',
  src: [
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Madjarsko groblje uz Mali Drum; potpis sela u legendi glasi „Veliki Popović", što se geografski poklapa sa Vasićevim Popovićem kod Sopota, ne sa Resavom)',
    'GeoNames — naselje Popović, opština Sopot (44.56887, 20.61080)'
  ]
},

{
  id: 'vin-542',
  name: 'Jalija — Brestovik',
  local: 'Јалија — Брестовик',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, Brestovik',
  lat: 44.64485, lon: 20.76402,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj po toponimu i selu',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Jalija u ataru Brestovika, u istom dunavskom nizu kao Karaula (v. vin-547) i Goli Breg (v. vin-539). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Brestovika, ne položaj potesa.',
  src: [
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Jalija, Brestovik)',
    'OpenStreetMap / Nominatim — naselje Брестовик, Гроцка (44.64485, 20.76402)'
  ]
},

{
  id: 'vin-543',
  name: 'Mikulje — Brestovik',
  local: 'Микуље — Брестовик',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, Brestovik',
  lat: 44.64485, lon: 20.76402,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; kompleks Podunavlje–Hladna voda–Vrtlog–Mikulje pod preliminarnom zaštitom',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Potes Mikulje u Brestoviku, deo kompleksa Podunavlje–Hladna voda–Vrtlog–Mikulje. Na Milanovićevoj karti stoji u gročačkom vinčanskom nizu. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Brestovika, ne tačan nalazni položaj.',
  src: [
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Mikulje, Brestovik)',
    'Brestovik — kompleks lokaliteta Podunavlje–Hladna voda–Vrtlog–Mikulje (preliminarna zaštita)',
    'OpenStreetMap / Nominatim — naselje Брестовик, Гроцка (44.64485, 20.76402)'
  ]
},

{
  id: 'vin-544',
  name: 'Zaklopača',
  local: 'Заклопача',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, Zaklopača',
  lat: 44.6774, lon: 20.65937,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; poznato iz topografskog registra / karte rasporeda',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište kod sela Zaklopače u opštini Grocka, na Milanovićevoj karti poznovinčanskih naselja u beogradskom Podunavlju. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Zaklopače, ne položaj samog nalazišta.',
  src: [
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Zaklopača)',
    'OpenStreetMap / Nominatim — naselje Заклопача, Гроцка (44.67740, 20.65937)'
  ]
},

{
  id: 'vin-545',
  name: 'Železnik — Beograd',
  local: 'Железник — Београд',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Čukarica, Železnik',
  lat: 44.7286, lon: 20.37501,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; poznato iz topografskog registra / karte rasporeda',
  museum: ['Muzej grada Beograda'],
  nfig: 0,
  desc: 'Vinčansko nalazište u Železniku na čukaričkoj padini, na Milanovićevoj karti uz Kremenite njive i Ledine (v. vin-520). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar naselja Železnik, ne tačan nalazni položaj.',
  src: [
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Železnik, Beograd)',
    'OpenStreetMap / Nominatim — насеље Железник, Чукарица (44.72860, 20.37501)'
  ]
},

{
  id: 'vin-546',
  name: 'Ladne Vode — Rečica',
  local: 'Ладне Воде — Речица',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Braničevski okrug, grad Požarevac, Rečica',
  lat: 44.7727, lon: 21.30804,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; položaj po opisu i toponimu (Milanović 2019)',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje na dominantnom uzdignutom platou od 324 m nadmorske visine u donjem toku Velike Morave i slivu Mlave, u ataru Rečice kod Požarevca. Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Rečice, ne položaj nalazišta.',
  src: [
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69; Appendix LN entry 2 (Ladne Vode, Rečica)',
    'OpenStreetMap / Nominatim — naselje Речица, Пожаревац (44.77270, 21.30804)'
  ]
},

{
  id: 'vin-547',
  name: 'Karaula — Brestovik',
  local: 'Караула — Брестовик',
  culture: 'vin',
  phase: 'nije utvrđena',
  from: -5400, to: -4500,
  country: 'Srbija',
  region: 'Grad Beograd, Grocka, Brestovik',
  lat: 44.64485, lon: 20.76402,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Bez sistematskih iskopavanja; poznato iz topografskog registra / karte rasporeda',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Vinčansko nalazište na potezu Karaula u ataru Brestovika, na Milanovićevoj karti uz Jaliju (v. vin-542) i Goli Breg (v. vin-539). Plastika nije objavljena i faza nije utvrđena. Koordinata je centar sela Brestovika, ne položaj potesa.',
  src: [
    'Milanović, D. R. 2019. Insight into the regional distribution and geographic setting of the Vinča and Bubanj–Sălcuţa–Krivodol settlements in the Central Balkans. Starinar 69 (karta LN: Karaula, Brestovik)',
    'OpenStreetMap / Nominatim — naselje Брестовик, Гроцка (44.64485, 20.76402)'
  ]
}
);
