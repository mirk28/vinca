/* STA · Starčevo–Körös–Criș
 * Prvi neolit centralnog Balkana i Panonije, neposredni prethodnik vinčanske
 * kulture. Plastike je mnogo manje nego u vinčanskoj i tipološki je drugačija —
 * upravo zato je ovaj sloj u katalogu neophodan.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'sta-001',
  name: 'Starčevo — Grad',
  local: 'Старчево — Град',
  culture: 'sta',
  phase: 'Starčevo I–IV (tipsko nalazište)',
  from: -6100, to: -5400,
  country: 'Srbija',
  region: 'Južnobanatski okrug, grad Pančevo, Starčevo na levoj obali Dunava',
  lat: 44.8216, lon: 20.6874,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Miodrag Grbić 1928; Vladimir Fewkes, Hetty Goldman i Robert Ehrich 1931–1932 (harvardsko-jugoslovenska ekspedicija)',
  museum: ['Narodni muzej u Beogradu', 'Narodni muzej Pančevo', 'Peabody Museum, Harvard'],
  nfig: 20,
  desc: 'Tipsko nalazište najstarije neolitske kulture centralnog Balkana, iskopano u jednoj od prvih međunarodnih arheoloških ekspedicija u Srbiji. Naselje se sastojalo od zemunica i plitkih objekata, bez nagomilanog kulturnog sloja kakav ima Vinča — što je i osnovna razlika između dve kulture i u načinu života. Plastike je vrlo malo i ona je stubasta, bez izrađenog lica; mnogo su češći žrtvenici na četiri noge, oblik koji je vinčanska kultura nasledila i zadržala. Koordinata je iz registra nepokretnih kulturnih dobara i pokazuje zaštićeni prostor nalazišta na dunavskoj terasi, severno od sela.',
  finds: [
    {
      fid: 'sta-001-a', title: 'Arheološko nalazište Starčevo — Grad', type: 'antropomorfna',
      material: 'nalazište', dating: 'Starčevo I–IV',
      museum: 'in situ',
      img: 'img/sta-001/sta-001-arheolosko-nalaziste-starcevo-grad.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Arheolo%C5%A1ko_nalazi%C5%A1te_Star%C4%8Devo_01.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    },
    {
      fid: 'sta-001-b', title: 'Starčevačka keramika i plastika', type: 'zrtvenik',
      material: 'pečena zemlja', dating: 'Starčevo II–III',
      museum: 'Narodni muzej Pančevo',
      img: 'img/sta-001/sta-001-starcevacka-keramika-i-plastika.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Star%C4%8Devo1.jpg',
      credit: 'Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Fewkes, V. J., Goldman, H. i Ehrich, R. W. 1933. Excavations at Starčevo. Bulletin of the American School of Prehistoric Research 9',
    'Arandjelović-Garašanin, D. 1954. Starčevačka kultura. Ljubljana',
    'Grbić, M. 1929. Starčevo, praistorijsko naselje. Beograd',
    'Информациони систем непокретних културних добара, Републички завод за заштиту споменика културе — Старчево (запис 116232)'
  ],
  wiki: 'https://sr.wikipedia.org/wiki/Старчевачка_култура'
},

{
  id: 'sta-002',
  name: 'Donja Branjevina',
  local: 'Доња Брањевина',
  culture: 'sta',
  phase: 'Starčevo I–III',
  from: -6100, to: -5500,
  country: 'Srbija',
  region: 'Zapadnobački okrug, Deronje kod Odžaka, Bačka',
  lat: 45.4333, lon: 19.2833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Sergej Karmanski 1965–1998',
  museum: ['Gradski muzej Odžaci', 'Narodni muzej u Beogradu'],
  nfig: 60,
  desc: 'Nalazište sa neobično bogatom ranoneolitskom plastikom za starčevački krug, uključujući i figurinu poznatu kao „Crvenokosa boginja" — jedan od najstarijih primeraka ljudske predstave sa sačuvanim ostacima crvene boje na glavi. Karmanski je nalazište kopao trideset tri godine, uglavnom sam, i objavio ga u nizu kataloga; dokumentacija je zato nejednaka, ali zbirka je izuzetno velika za tu fazu.',
  finds: [
    {
      fid: 'sta-002-a', title: '„Crvenokosa boginja" — antropomorfna figurina', type: 'antropomorfna',
      material: 'pečena zemlja sa ostacima crvene boje', h: 7, dating: 'Starčevo II, oko 5800. p.n.e.',
      museum: 'Gradski muzej Odžaci',
      credit: 'Gradski muzej Odžaci', license: 'zaštićeno',
      srcUrl: 'https://sr.wikipedia.org/wiki/Доња_Брањевина'
    }
  ],
  src: [
    'Karmanski, S. 2005. Donja Branjevina: a Neolithic Settlement near Deronje. Trieste: Società per la Preistoria',
    'Karmanski, S. 1979. Donja Branjevina. Odžaci'
  ]
},

{
  id: 'sta-003',
  name: 'Golokut — Vizić',
  local: 'Голокут — Визић',
  culture: 'sta',
  phase: 'Starčevo III–IV',
  from: -5700, to: -5300,
  country: 'Srbija',
  region: 'Južnobački okrug, Vizić, Fruška gora',
  lat: 45.2333, lon: 19.4167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Lidija Petrović i Muzej Vojvodine, 1970-e i 1980-e',
  museum: ['Muzej Vojvodine, Novi Sad'],
  nfig: 25,
  desc: 'Naselje na južnim obroncima Fruške gore, jedno od najbolje istraženih pozno-starčevačkih nalazišta u Vojvodini, sa dobro dokumentovanim objektima i zbirkom plastike. Za katalog je važno zato što pripada završnoj fazi starčevačke kulture — dakle vremenu neposredno pre pojave vinčanske — pa daje uporednu građu za pitanje da li između dve plastike postoji prelaz.',
  src: [
    'Petrović, J. 1984. Naselje starčevačke kulture na Golokutu. Rad vojvođanskih muzeja 28',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'sta-004',
  name: 'Blagotin — Poljna',
  local: 'Благотин — Поljна',
  culture: 'sta',
  phase: 'Starčevo I–II',
  from: -6100, to: -5700,
  country: 'Srbija',
  region: 'Rasinski okrug, Poljna kod Trstenika, Zapadno Pomoravlje',
  lat: 43.7833, lon: 20.9833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Svetozar Stanković i Jasna Vuković 1989–1999',
  museum: ['Arheološka zbirka Filozofskog fakulteta u Beogradu', 'Narodni muzej Kruševac'],
  nfig: 30,
  desc: 'Jedno od najranije datovanih neolitskih naselja u centralnoj Srbiji, sa nizom zemunica i sa zbirkom rane starčevačke plastike. Nalazište je važno zato što je iskopavano savremenom metodologijom u vreme kada je za rani neolit Srbije to bilo retko, pa su konteksti nalaza plastike dokumentovani. Zbirka sadrži i nekoliko zoomorfnih figurina i žrtvenika.',
  src: [
    'Stanković, S. 1992. Blagotin — rezultati istraživanja. Glasnik Srpskog arheološkog društva 8',
    'Nikolić, D. (ur.) 2004. Neolit centralnog Balkana. Beograd: Narodni muzej'
  ]
},

{
  id: 'sta-005',
  name: 'Svinjarička Čuka',
  local: 'Свињаричка Чука',
  culture: 'sta',
  phase: 'Starčevo I–III (Proto-Starčevo)',
  from: -6200, to: -5500,
  country: 'Srbija',
  region: 'Jablanički okrug, Lebane, dolina Jablanice',
  lat: 42.9167, lon: 21.5667,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Barbara Horejs (Austrijski arheološki institut) i Aleksandar Bulatović, od 2018.',
  museum: ['Narodni muzej Leskovac', 'Institut za arheologiju, Beograd'],
  nfig: 15,
  desc: 'Nalazište koje se trenutno kopa u srpsko-austrijskom projektu, sa ciljem da se razjasni najranija faza neolita na južnom Balkanu i put kojim je poljodelstvo stiglo iz Anatolije. Dobijena je serija radiokarbonskih datuma iz najstarijih slojeva i pronađena rana plastika, uključujući i privesak u obliku žabe. Zbirka je mala ali dobro datovana, što je za rani neolit vrednije od velike a nedatovane.',
  finds: [
    {
      fid: 'sta-005-a', title: 'Neolitska antropomorfna figurina', type: 'antropomorfna',
      material: 'pečena zemlja', dating: 'rani neolit, starčevački krug',
      museum: 'Narodni muzej Leskovac',
      img: 'img/sta-005/sta-005-neolitska-antropomorfna-figurina.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Svinjari%C4%8Dka_%C4%8Cuka_-_Neolithic_Anthropomorphic_Figurine_-_Photo_F._Ostmann.png',
      credit: 'F. Ostmann / Austrijski arheološki institut', license: 'CC BY-SA'
    },
    {
      fid: 'sta-005-b', title: 'Privesak u obliku žabe', type: 'zoomorfna',
      material: 'kamen', dating: 'rani neolit, starčevački krug',
      museum: 'Narodni muzej Leskovac',
      img: 'img/sta-005/sta-005-privesak-u-obliku-zabe.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Svinjari%C4%8Dka_%C4%8Cuka_-_Neolithic_%C5%BDaba_pendant_-_Photo_F._Ostmann.jpg',
      credit: 'F. Ostmann / Austrijski arheološki institut', license: 'CC BY-SA'
    }
  ],
  src: [
    'Horejs, B. i Bulatović, A. 2019. New insights into the Early Neolithic of the Central Balkans: Svinjarička Čuka. Archaeologia Austriaca 103',
    'Bulatović, A. i dr. 2021. The Early Neolithic sequence at Svinjarička Čuka. Documenta Praehistorica'
  ]
},

{
  id: 'sta-006',
  name: 'Konarevo — Crkvine',
  local: 'Конарево — Црквине',
  culture: 'sta',
  phase: 'Starčevo II–III',
  from: -5900, to: -5500,
  country: 'Srbija',
  region: 'Raški okrug, Konarevo kod Kraljeva, dolina Ibra',
  lat: 43.6667, lon: 20.6167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Narodni muzej Kraljevo, zaštitna iskopavanja',
  museum: ['Narodni muzej Kraljevo'],
  nfig: 12,
  desc: 'Rano-neolitsko naselje u Ibarskoj dolini, u istom mikroregionu kao vinčansko Divlje polje (v. vin-019), pa dva nalazišta zajedno pokazuju smenu kultura na istom prostoru. Zbirka je mala, ali sadrži dobro sačuvanu zoomorfnu figurinu, tip predmeta koji je u starčevačkoj kulturi češći od antropomorfnog.',
  finds: [
    {
      fid: 'sta-006-a', title: 'Zoomorfna figurina iz Konareva', type: 'zoomorfna',
      material: 'pečena zemlja', dating: 'stariji neolit, starčevačka kultura',
      museum: 'Narodni muzej Kraljevo', inv: 'A 912',
      img: 'img/sta-006/sta-006-zoomorfna-figurina-iz-konareva.jpg',
      srcUrl: 'https://commons.wikimedia.org/wiki/File:Zoomorfna-figurina-stariji-neolit-Starcevacka-kultura-Crkvine-u-Konarevu-kod-Kraljeva-Arheoloska-zbirka-Narodnog-muzeja-Kraljevo-A-912-300x223.jpg',
      credit: 'Narodni muzej Kraljevo / Wikimedia Commons', license: 'CC BY-SA'
    }
  ],
  src: [
    'Bogosavljević-Petrović, V. 1992. Neolitska naselja na području Kraljeva. Novopazarski zbornik 16',
    'Arheološka zbirka Narodnog muzeja Kraljevo, katalog stalne postavke'
  ]
},

{
  id: 'sta-007',
  name: 'Šabac — Jela',
  local: 'Шабац — Јела',
  culture: 'sta',
  phase: 'Starčevo III–IV',
  from: -5700, to: -5300,
  country: 'Srbija',
  region: 'Mačvanski okrug, Šabac, desna obala Save',
  lat: 44.7500, lon: 19.6833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja, Narodni muzej Šabac i Republički zavod, 1970-e i 1980-e',
  museum: ['Narodni muzej Šabac'],
  nfig: 15,
  desc: 'Naselje u Mačvi, na prostoru gde je neolitskih nalazišta poznato malo. Zbirka sadrži starčevačku keramiku sa slikanim ornamentom i malobrojnu plastiku. Nalazište je delom uništeno savremenom izgradnjom i eksploatacijom peska.',
  src: [
    'Trbuhović, V. i Vasiljević, M. 1983. Najstarije zemljoradničke kulture u Podrinju. Šabac',
    'Arandjelović-Garašanin, D. 1954. Starčevačka kultura. Ljubljana'
  ]
},

{
  id: 'sta-008',
  name: 'Nosa — Biserna obala',
  local: 'Носа — Бисерна обала',
  culture: 'sta',
  phase: 'Körös (istočna varijanta starčevačkog kompleksa)',
  from: -6000, to: -5500,
  country: 'Srbija',
  region: 'Severnobački okrug, Subotica, uz Ludoško jezero',
  lat: 46.0833, lon: 19.6167,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'Gradski muzej Subotica, 1950-e i 1960-e',
  museum: ['Gradski muzej Subotica'],
  nfig: 8,
  desc: 'Nalazište na severu Bačke koje pripada körös varijanti starčevačkog kompleksa, dakle onom delu koji se nastavlja u Mađarsku. Zbirka je mala, ali položaj je važan: ovde se vidi kako se ista kultura pod drugim imenom nastavlja preko današnje granice, što je i razlog da se u ovom katalogu vodi kao jedna celina Starčevo–Körös–Criș.',
  src: [
    'Szekeres, L. 1967. Praistorijska nalazišta u okolini Subotice. Subotica',
    'Brukner, B. 1968. Neolit u Vojvodini. Beograd–Novi Sad'
  ]
},

{
  id: 'sta-009',
  name: 'Méhtelek — Nádas',
  local: 'Méhtelek — Nádas',
  culture: 'sta',
  phase: 'Körös, najranija faza',
  from: -6000, to: -5600,
  country: 'Mađarska',
  region: 'Županija Szabolcs-Szatmár-Bereg, gornje Potisje',
  lat: 47.9000, lon: 22.6667,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nándor Kalicz i János Makkay 1970-ih',
  museum: ['Jósa András Múzeum, Nyíregyháza', 'Magyar Nemzeti Múzeum, Budapest'],
  nfig: 40,
  desc: 'Najsevernije nalazište körös kulture i, za rani neolit Karpatskog basena, neobično bogato plastikom: nađeno je više desetina figurina, što je za taj horizont izuzetak. Nalazište je zato ključni argument protiv pretpostavke da rani neolit uopšte ne poznaje razvijenu plastiku — poznaje je, ali retko i neravnomerno.',
  src: [
    'Kalicz, N. i Makkay, J. 1977. Die Linienbandkeramik in der Großen Ungarischen Tiefebene. Budapest',
    'Makkay, J. 2007. The Excavations of the Early Neolithic Sites of the Körös Culture in the Körös Valley. Trieste'
  ]
},

{
  id: 'sta-010',
  name: 'Endrőd 119',
  local: 'Endrőd 119',
  culture: 'sta',
  phase: 'Körös',
  from: -5900, to: -5500,
  country: 'Mađarska',
  region: 'Županija Békés, dolina Körösa',
  lat: 46.9333, lon: 20.7833,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Katalin Hegedűs i János Makkay 1970-e i 1980-e',
  museum: ['Munkácsy Mihály Múzeum, Békéscsaba'],
  nfig: 35,
  desc: 'Naselje u dolini Körösa sa značajnom zbirkom rane plastike, obrađenom u okviru šireg programa istraživanja körös kulture. Uz antropomorfne figurine nađeni su i zoomorfni sudovi i žrtvenici, pa nalazište dobro pokazuje da je repertoar ranog neolita drugačiji, a ne samo manji od kasnijeg.',
  src: [
    'Makkay, J. 2007. The Excavations of the Early Neolithic Sites of the Körös Culture in the Körös Valley. Trieste',
    'Hegedűs, K. 1982–1983. The settlement of the Neolithic Szakálhát group at Csanytelek. A Móra Ferenc Múzeum Évkönyve'
  ]
},

{
  id: 'sta-011',
  name: 'Gura Baciului',
  local: 'Gura Baciului',
  culture: 'sta',
  phase: 'Criș I (Precriș), najstariji neolit Erdelja',
  from: -6100, to: -5600,
  country: 'Rumunija',
  region: 'Județ Cluj, dolina Someșa',
  lat: 46.7833, lon: 23.5000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Nicolae Vlassa 1960-ih; Gheorghe Lazarovici i Zoia Maxim 1990-ih',
  museum: ['Muzeul Național de Istorie a Transilvaniei, Cluj'],
  nfig: 25,
  desc: 'Najstarije neolitsko naselje u Erdelju i jedno od najranijih u celoj Rumuniji, sa slojevima koji definišu početnu fazu criș kulture. Nađene su i kamene glave-figurine neobičnog tipa, koje se dovode u vezu sa anadolskim i tesalskim paralelama, pa nalazište stoji u središtu rasprave o putu neolitizacije Karpatskog basena.',
  src: [
    'Lazarovici, Gh. i Maxim, Z. 1995. Gura Baciului: monografie arheologică. Cluj-Napoca',
    'Vlassa, N. 1972. Cea mai veche fază a complexului cultural Starčevo-Criș. Acta Musei Napocensis 9'
  ]
},

{
  id: 'sta-012',
  name: 'Cârcea — Hanuri',
  local: 'Cârcea — Hanuri',
  culture: 'sta',
  phase: 'Criș I–II',
  from: -6100, to: -5600,
  country: 'Rumunija',
  region: 'Județ Dolj, Oltenija',
  lat: 44.2833, lon: 23.9167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Marin Nica 1970-e i 1980-e',
  museum: ['Muzeul Olteniei, Craiova'],
  nfig: 30,
  desc: 'Rano-neolitsko naselje u Olteniji, jedno od najstarijih u južnoj Rumuniji, sa zbirkom plastike koja pokazuje jasne veze sa tesalskim protosesklo krugom. Nica je nalazište koristio za definisanje najranije faze criș kulture u ovom delu Podunavlja.',
  src: [
    'Nica, M. 1977. Cârcea, cea mai veche așezare neolitică de la sud de Carpați. Studii și Cercetări de Istorie Veche 28',
    'Ursulescu, N. 1984. Evoluția culturii Starčevo-Criș pe teritoriul Moldovei. Suceava'
  ]
},

{
  id: 'sta-013',
  name: 'Trestiana',
  local: 'Trestiana',
  culture: 'sta',
  phase: 'Criș III–IV',
  from: -5800, to: -5400,
  country: 'Rumunija',
  region: 'Județ Vaslui, Moldavija',
  lat: 46.4667, lon: 27.6000,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Eugenia Popușoi 1970-e i 1980-e',
  museum: ['Muzeul „Vasile Pârvan", Bârlad'],
  nfig: 40,
  desc: 'Naselje u rumunskoj Moldaviji sa velikom zbirkom criș plastike, među najbogatijim za tu kulturu, i sa dobro dokumentovanim objektima. Za katalog je važno kao istočna granica starčevačkog kompleksa: odavde dalje na istok neolit ide drugim putem, ka onome što će postati Cucuteni–Tripolje.',
  src: [
    'Popușoi, E. 2005. Trestiana — monografie arheologică. Bârlad',
    'Ursulescu, N. 1984. Evoluția culturii Starčevo-Criș pe teritoriul Moldovei. Suceava'
  ]
},

{
  id: 'sta-014',
  name: 'Obre I — Raskršće',
  local: 'Обре I — Раскршће',
  culture: 'sta',
  phase: 'Starčevo-Impresso i kakanjska faza',
  from: -6000, to: -5300,
  country: 'Bosna i Hercegovina',
  region: 'Kakanj, dolina Bosne, centralna Bosna',
  lat: 43.9500, lon: 18.0333,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Alojz Benac i Marija Gimbutas 1963–1968 (jugoslovensko-američki projekat)',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 20,
  desc: 'Rano-neolitski deo dvojnog nalazišta Obre, na kome je istražen prelaz od starčevačko-impresso horizonta ka kakanjskoj fazi; mlađi deo, Obre II, pripada butmirskoj kulturi (v. but-002). Time je Obre jedno od retkih mesta gde se u istom mikroregionu vidi ceo neolitski niz centralne Bosne. Rana plastika je malobrojna i stubasta, sasvim različita od butmirske koja će doći kasnije.',
  src: [
    'Benac, A. 1973. Obre I i Obre II. Glasnik Zemaljskog muzeja 26–27',
    'Gimbutas, M. 1974. Obre, Yugoslavia: two Neolithic sites. Archaeology 27'
  ]
},

{
  id: 'sta-015',
  name: 'Galovo — Slavonski Brod',
  local: 'Галово — Славонски Брод',
  culture: 'sta',
  phase: 'Starčevo, linearna faza',
  from: -5800, to: -5400,
  country: 'Hrvatska',
  region: 'Brodsko-posavska županija, Slavonija, dolina Save',
  lat: 45.1500, lon: 18.0167,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Kornelija Minichreiter, Institut za arheologiju Zagreb, od 1997.',
  museum: ['Muzej Brodskog Posavlja, Slavonski Brod', 'Institut za arheologiju, Zagreb'],
  nfig: 25,
  desc: 'Najbolje istraženo starčevačko naselje u Hrvatskoj, iskopavano sistematski dve decenije, sa dokumentovanim zemunicama, radnim prostorima i ogradnim jarkom. Objavljena je i plastika, u kontekstu, i time je za slavonski deo starčevačke kulture dobijena uporediva građa. Nalazište pokriva zapadni domet kompleksa.',
  src: [
    'Minichreiter, K. 2007. Slavonski Brod, Galovo — deset godina arheoloških istraživanja. Zagreb: Institut za arheologiju',
    'Minichreiter, K. 1992. Starčevačka kultura u sjevernoj Hrvatskoj. Zagreb'
  ]
},

{
  id: 'sta-016',
  name: 'Anzabegovo',
  local: 'Анзабегово / Amzabegovo',
  culture: 'sta',
  phase: 'Anzabegovo–Vršnik I–IV',
  from: -6100, to: -5300,
  country: 'Severna Makedonija',
  region: 'Sveti Nikole, Ovče polje, dolina Vardara',
  lat: 41.7833, lon: 21.9167,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Milutin Garašanin 1960; Marija Gimbutas i Milutin Garašanin 1969–1970',
  museum: ['Arheološki muzej na Makedonija, Skopje', 'UCLA, studijska zbirka'],
  nfig: 70,
  desc: 'Tipsko nalazište Anzabegovo–Vršnik grupe, ranog neolita Makedonije, i jedno od najranije datovanih neolitskih naselja na Balkanu. Grupa je u ovom katalogu vođena u okviru starčevačkog kompleksa jer sa njim deli osnovni repertoar, ali se od njega razlikuje slikanom keramikom bliskom tesalskoj. Plastika je brojnija nego u severnom Starčevu i stilski bliža egejskoj.',
  src: [
    'Gimbutas, M. (ur.) 1976. Neolithic Macedonia as Reflected by Excavation at Anza. Los Angeles: UCLA',
    'Garašanin, M. 1979. Centralnobalkanska zona. U: Praistorija jugoslavenskih zemalja II. Sarajevo',
    'Sanev, V. 1988. Neolitot vo Makedonija. Skopje'
  ]
}

);
