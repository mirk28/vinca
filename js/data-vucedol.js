/* VUC · Vučedolska kultura
 * Pozni eneolit zapadnog Balkana i srednjeg Podunavlja (oko 3000–2200. p.n.e.).
 * Tipsko nalazište Vučedol kod Vukovara. Plastika je manje masovna nego
 * vinčanska; karakteristični su zoomorfni kultni sudovi (npr. „golubica"),
 * modeli nogu i retke antropomorfne figure sa belom inkrustacijom.
 */
window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.sites.push(

{
  id: 'vuc-001',
  name: 'Vučedol',
  local: 'Vučedol',
  culture: 'vuc',
  phase: 'Vučedol A–C (tipsko nalazište)',
  from: -3000, to: -2200,
  country: 'Hrvatska',
  region: 'Vukovarsko-srijemska županija, desna obala Dunava nizvodno od Vukovara',
  lat: 45.3360, lon: 19.0600,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'R. R. Schmidt 1938 (Gradac); sistematska iskopavanja od 1984; nastavak posle razminiranja od 2000; Muzej vučedolske kulture na lokalitetu od 2015.',
  museum: ['Arheološki muzej u Zagrebu', 'Muzej vučedolske kulture, Vučedol', 'Gradski muzej Vukovar'],
  nfig: 25,
  desc: 'Tipsko nalazište vučedolske kulture na lesnoj gredi iznad Dunava, oko pet kilometara nizvodno od Vukovara. Višeslojno: starčevački, badenski, kostolački i vučedolski horizonti. Na položaju Gradac Schmidt je 1938. otkrio kultni zoomorfni sud poznat kao „vučedolska golubica" (verovatnije jarebica) — najprepoznatljiviji predmet kulture, danas u Arheološkom muzeju u Zagrebu. Uz njega idu inkrustirana keramika, modeli nogu/cipela i retka antropomorfna plastika. Koordinata prati uređeni arheološki kompleks i muzej na lokalitetu.',
  descEn: 'Type site of the Vučedol culture on a loess ridge above the Danube, about five kilometres downstream from Vukovar. Multilayered: Starčevo, Baden, Kostolac and Vučedol horizons. At the Gradac position Schmidt in 1938 discovered a cult zoomorphic vessel known as the "Vučedol dove" (more likely a partridge) — the most recognisable object of the culture, today in the Archaeological Museum in Zagreb. Alongside it come inlaid pottery, models of legs/shoes and rare anthropomorphic plastic art. The coordinate follows the developed archaeological complex and museum on the site.',
  finds: [
    {
      fid: 'vuc-001-a', title: '„Vučedolska golubica" (kultni zoomorfni sud)', type: 'zoomorfna',
      material: 'pečena zemlja', h: 19.5, dating: 'klasični Vučedol, oko 2800–2500. p.n.e.',
      museum: 'Arheološki muzej u Zagrebu',
      commons: 'ZGvucdove.jpg',
      credit: 'Crucifixion', license: 'javno dobro'
    },
    {
      fid: 'vuc-001-b', title: 'Vučedolska golubica, drugi snimak', type: 'zoomorfna',
      material: 'pečena zemlja', h: 19.5, dating: 'klasični Vučedol',
      museum: 'Arheološki muzej u Zagrebu',
      commons: 'Vucedol Culture ceramic dove maximized.jpg',
      credit: 'LZMK', license: 'CC BY-SA 4.0'
    }
  ],
  src: [
    'Schmidt, R. R. 1945. Die Burg Vučedol. Zagreb: Ausgabe des Kroatischen Archäologischen Museums',
    'Durman, A. 1988. Vučedol — The Copper Settlement and Metallurgy. Zagreb',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo',
    'Wikipedia: Vučedol (45.336°N 19.06°E)'
  ],
  wiki: 'https://hr.wikipedia.org/wiki/Vu%C4%8Dedol'
},

{
  id: 'vuc-002',
  name: 'Vinkovci — Hotel Slavonija / Ervenica',
  local: 'Vinkovci',
  culture: 'vuc',
  phase: 'klasični Vučedol',
  from: -2800, to: -2400,
  country: 'Hrvatska',
  region: 'Vukovarsko-srijemska županija, Vinkovci, ušće Ervenice u Bosut',
  lat: 45.2883, lon: 18.8047,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Zaštitna iskopavanja na položaju Hotela „Slavonija" 1977–1978 (S. Dimitrijević); Ervenica i kasnija zaštitna iskopavanja (Miloglav i sar.).',
  museum: ['Gradski muzej Vinkovci', 'Arheološki muzej u Zagrebu'],
  nfig: 10,
  desc: 'Drugo najveće vučedolsko naselje posle tipskog lokaliteta, na uzvišenjima uz ušće Ervenci u Bosut. Dimitrijević je po nalazima sa „Tržnice" u centru Vinkovaca izveo periodizaciju klasične faze. Zaštitna iskopavanja otkrila su metalurške ostatke i keramiku sa belom inkrustacijom; antropomorfna i zoomorfna plastika je skromnija nego na Vučedolu, ali dokumentovana. Koordinata je centar Vinkovaca (približna ubikacija velikog naselja u današnjem gradu).',
  descEn: 'Second-largest Vučedol settlement after the type site, on elevations by the confluence of the Ervenica with the Bosut. From finds at the "Market" in the centre of Vinkovci, Dimitrijević derived the periodisation of the classical phase. Rescue excavations revealed metallurgical remains and pottery with white inlay; anthropomorphic and zoomorphic plastic art is more modest than at Vučedol, but documented. The coordinate is the centre of Vinkovci (approximate location of the large settlement within the present-day town).',
  finds: [],
  src: [
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo',
    'Miloglav, I. 2012. Keramika vučedolske kulture. Doktorska disertacija / monografski radovi o Ervenici i Damića gradini',
    'Miloglav, I. 2013. Ceramic petrology of the Vučedol culture. Anthropologie 51/2'
  ],
  wiki: 'https://hr.wikipedia.org/wiki/Vu%C4%8Dedolska_kultura'
},

{
  id: 'vuc-003',
  name: 'Sarvaš — Gradac',
  local: 'Sarvaš',
  culture: 'vuc',
  phase: 'rani i klasični Vučedol',
  from: -3000, to: -2400,
  country: 'Hrvatska',
  region: 'Osječko-baranjska županija, Sarvaš kod Osijeka',
  lat: 45.5260, lon: 18.8380,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Istraživanja u okviru eneolitskih kampanja u istočnoj Slavoniji; stratigrafija sa starijim i mlađim vučedolskim horizontom (Dimitrijević i kasnija literatura).',
  museum: ['Muzej Slavonije, Osijek', 'Arheološki muzej u Zagrebu'],
  nfig: 8,
  desc: 'Višeslojno naselje u istočnoj Slavoniji sa istaknutim vučedolskim horizontima; u periodizaciji kulture stoji uz Vučedol i Vinkovce kao jedan od ključnih referenata. Objavljena je i fragmentarna plastika (uključujući modele nogu/cipela zajedno sa Vučedolom). Koordinata je centar sela Sarvaš — ubikacija približna.',
  descEn: 'Multilayered settlement in eastern Slavonia with prominent Vučedol horizons; in the periodisation of the culture it stands alongside Vučedol and Vinkovci as one of the key references. Fragmentary plastic art has also been published (including models of legs/shoes together with Vučedol). The coordinate is the centre of the village of Sarvaš — approximate location.',
  finds: [],
  src: [
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo',
    'Durman, A. 2000. Vučedolski Orion i najstariji europski kalendar. Zagreb'
  ]
},

{
  id: 'vuc-004',
  name: 'Stari Mikanovci — Damića gradina',
  local: 'Stari Mikanovci',
  culture: 'vuc',
  phase: 'klasični Vučedol',
  from: -2800, to: -2400,
  country: 'Hrvatska',
  region: 'Vukovarsko-srijemska županija, Stari Mikanovci',
  lat: 45.2830, lon: 18.5580,
  conf: 'srednja',
  sitetype: 'tel',
  digs: 'Zaštitna iskopavanja 1980. zbog izgradnje škole (Iskra Janošić); kasnije analize keramike (Miloglav).',
  museum: ['Gradski muzej Vinkovci'],
  nfig: 0,
  desc: 'Višeslojni tel (Sopot, Baden, Vučedol, Vinkovci, Bosut). Vučedolski horizont pripada klasičnoj fazi; objavljene su velike serije keramike, a broj figurina nije dat kao zaseban zbir — zato je obim zbirke ovde neobjavljen. Koordinata je centar Starog Mikanovca (približna).',
  descEn: 'Multilayered tell (Sopot, Baden, Vučedol, Vinkovci, Bosut). The Vučedol horizon belongs to the classical phase; large pottery series have been published, while the number of figurines has not been given as a separate total — therefore the size of the assemblage is unpublished here. The coordinate is the centre of Stari Mikanovci (approximate).',
  finds: [],
  src: [
    'Iskra Janošić, I. 1984. Izvještaji o iskopavanjima na Damića gradini',
    'Miloglav, I. 2013. Ceramic petrology of the Vučedol culture. Anthropologie 51/2'
  ]
},

{
  id: 'vuc-005',
  name: 'Zók',
  local: 'Zók',
  culture: 'vuc',
  phase: 'Vučedol–Zók (mađarski krug)',
  from: -3000, to: -2500,
  country: 'Mađarska',
  region: 'Baranya vármegye, Zók kod Pečuja',
  lat: 45.9960, lon: 18.0060,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Klasična istraživanja mađarske praistorije; lokalitet je eponim za mađarsku varijantu Vučedol–Zók kompleksa.',
  museum: ['Janus Pannonius Múzeum, Pécs'],
  nfig: 0,
  desc: 'Tipsko nalazište mađarske grane vučedolskog kompleksa (kultura Vučedol–Zók). Keramika i metalurgija povezuju Baranju sa slavonskim jezgrom; objavljena plastika je malobrojna u odnosu na keramički korpus, pa broj figurina ovde nije naveden. Koordinata je centar sela Zók.',
  descEn: 'Type site of the Hungarian branch of the Vučedol complex (Vučedol–Zók culture). Pottery and metallurgy link Baranya with the Slavonian core; published plastic art is scarce relative to the ceramic corpus, so the number of figurines is not stated here. The coordinate is the centre of the village of Zók.',
  finds: [],
  src: [
    'Banner, J. 1956. Die Péceler Kultur. Archaeologia Hungarica',
    'Kalicz, N. 1968. Die Frühbronzezeit in Nordostungarn',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo'
  ]
},

{
  id: 'vuc-006',
  name: 'Mala Gruda',
  local: 'Mala Gruda',
  culture: 'vuc',
  phase: 'pozni Vučedol (jugoistočni krug)',
  from: -2800, to: -2200,
  country: 'Crna Gora',
  region: 'Opština Kotor / Tivat, Boka Kotorska',
  lat: 42.4310, lon: 18.7000,
  conf: 'srednja',
  sitetype: 'nekropola',
  digs: 'Iskopavanje humke Mala Gruda (Parović-Pešikan i sar.); nalazi u literaturi o eneolitu Jadrana.',
  museum: ['Centar za konzervaciju i arheologiju Crne Gore', 'Narodni muzej Crne Gore'],
  nfig: 0,
  desc: 'Humka u Boki Kotorskoj koja se u literaturi vezuje za jugoistočni (jadranski) krug vučedolske kulture. Poznata je pre svega po metalnim nalazima (zlato, bakar), a ne po masovnoj glinenoj plastici — zato obim figurina nije naveden. U katalog ulazi kao južna granica rasprostiranja kulture. Koordinata je približna po položaju humke kod Tivta/Radanovića.',
  descEn: 'Tumulus in the Bay of Kotor linked in the literature to the southeastern (Adriatic) circle of the Vučedol culture. It is known primarily for metal finds (gold, copper), not for mass clay plastic art — therefore the number of figurines is not stated. It enters the catalogue as the southern limit of the culture\'s distribution. The coordinate is approximate based on the position of the tumulus near Tivat/Radanovići.',
  finds: [],
  src: [
    'Parović-Pešikan, M. 1970-e/80-e radovi o Mali Grudi',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo',
    'Primas, M. 1996. Velika Gruda I. Bonn'
  ]
},

{
  id: 'vuc-007',
  name: 'Hrustovača',
  local: 'Hrustovača',
  culture: 'vuc',
  phase: 'Vučedol (bosanski krug)',
  from: -2800, to: -2200,
  country: 'Bosna i Hercegovina',
  region: 'Unsko-sanski kanton, pećina Hrustovača kod Sanski Most',
  lat: 44.7660, lon: 16.6670,
  conf: 'srednja',
  sitetype: 'pecina',
  digs: 'Istraživanja pećine u okviru praistorije BiH (Benac i kasnija literatura).',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo'],
  nfig: 0,
  desc: 'Pećinski lokalitet u zapadnoj Bosni sa vučedolskim materijalom; ulazi u bosanski krug kulture uz Debelo brdo i srodne položaje. Plastika nije objavljena kao brojčani zbir figurina. Koordinata je približna po pećini kod Sanskog Mosta.',
  descEn: 'Cave site in western Bosnia with Vučedol material; it belongs to the Bosnian circle of the culture alongside Debelo brdo and related positions. Plastic art has not been published as a numerical total of figurines. The coordinate is approximate based on the cave near Sanski Most.',
  finds: [],
  src: [
    'Benac, A. 1964. Studije o kamenom i bakarnom dobu u sjeverozapadnom Balkanu',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo'
  ]
},

/* ---------- DOPUNA 2026-12: istraživanje data-research (v. RESEARCH.md) ---------- */

{
  id: 'vuc-008',
  name: 'Ig — Dežmanova kolišča',
  local: 'Ig (Studenec), Dežmanova kolišča',
  culture: 'vuc',
  phase: 'pozni Vučedol i ljubljanska kultura (Ljubljansko barje)',
  from: -2800, to: -2300,
  country: 'Slovenija',
  region: 'Osrednjeslovenska regija, Ig, južni rub Ljubljanskog barja',
  lat: 45.9692, lon: 14.5394,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Karel Dežman (Deschmann) 1875–1877, tri sojenička naselja kod Studenca (danas Ig); kasnije sondaže Tatjane Bregant; revizija zbirke Elena Leghissa (disertacija 2017, objava 2021).',
  digsEn: 'Karel Dežman (Deschmann) 1875–1877, three pile-dwelling settlements near Studenec (today Ig); later test trenches by Tatjana Bregant; revision of the collection by Elena Leghissa (PhD 2017, published 2021).',
  museum: ['Narodni muzej Slovenije, Ljubljana'],
  nfig: 0,
  desc: 'Sojenička naselja na južnom rubu Ljubljanskog barja, prva iskopavana u Sloveniji i zapadna granica vučedolskog kruga. Keramika sa belom inkrustacijom deli se na stariji, vučedolski horizont i mlađi, ljubljanske kulture, čime se u reviziji Dežmanove zbirke bavila Leghissa. Odavde potiče najpoznatija antropomorfna plastika kruga: šuplja figura-posuda od crne pečene zemlje sa urezanom „vezenom“ haljinom i četrnaest krstova (inv. B 1114, visina 20,5 cm) i druga posuda u obliku ljudske figure (inv. B 1115, visina 16,4 cm). Oblik prve dovođen je u vezu sa sazvežđem Oriona, kao i vučedolska posuda iz Vinkovaca (v. vuc-002). Tačan položaj nalaza u okviru tri naselja nije zabeležen; muzej ga vodi kao „neidentifikovano kolište kod Iga“. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Pile-dwelling settlements on the southern edge of the Ljubljana Marshes, the first excavated in Slovenia and the western limit of the Vučedol sphere. The white-incrusted pottery divides into an older, Vučedol horizon and a younger one of the Ljubljana culture, the subject of Leghissa\'s revision of the Dežman collection. The best-known anthropomorphic pieces of the whole sphere come from here: a hollow figure-vessel of black fired clay with an incised "embroidered" dress and fourteen crosses (inv. B 1114, height 20.5 cm) and another vessel in the shape of a human figure (inv. B 1115, height 16.4 cm). The shape of the first has been linked with the constellation Orion, like the Vučedol vessel from Vinkovci (see vuc-002). The exact find spot within the three settlements was not recorded; the museum lists it as an "unidentified pile dwelling near Ig". The coordinate is approximate, not the point of the site itself.',
  src: [
    'Korošec, P. i Korošec, J. 1969. Najdbe s koliščarskih naselbin pri Igu na Ljubljanskem barju. Arheološki katalogi Slovenije 3. Ljubljana',
    'Leghissa, E. 2021. Deschmann\'s pile-dwelling sites near Ig and the cultural-chronological attribution of the Late Copper Age Ljubljana culture. Arheološki vestnik 72',
    'Velušček, A. 2007. Figuralna vaza s kolišča pri Igu, Ljubljansko barje, Slovenija. U: Blečić, M. i dr. (ur.), Scripta praehistorica in honorem Biba Teržan. Ljubljana',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo'
  ]
},

{
  id: 'vuc-009',
  name: 'Debelo brdo',
  local: 'Debelo brdo, Sarajevo',
  culture: 'vuc',
  phase: 'pozni Vučedol (južnobosanski tip / tip Debelo brdo)',
  from: -2500, to: -2200,
  country: 'Bosna i Hercegovina',
  region: 'Kanton Sarajevo, zapadna padina Trebevića iznad Sarajeva',
  lat: 43.8469, lon: 18.411,
  conf: 'visoka',
  sitetype: 'naselje',
  digs: 'Franjo Fiala, kraj 19. veka (Čović navodi 1889–1896; izveštaji u GZM 1894. i 1896); deo građe objavio Vejsil Ćurčić 1908; reviziono iskopavanje Lidija Fekeža i Blagoje Govedarica 1980-ih.',
  digsEn: 'Franjo Fiala, late 19th century (Čović gives 1889–1896; reports in GZM 1894 and 1896); part of the material published by Vejsil Ćurčić in 1908; revision excavation by Lidija Fekeža and Blagoje Govedarica in the 1980s.',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo', 'Muzej Sarajeva'],
  nfig: 0,
  desc: 'Gradinsko naselje iznad Sarajeva, prvo otkriveno arheološko nalazište na području grada i eponim južnobosanskog tipa pozne vučedolske kulture. Vučedolski sloj je dao keramiku sa dubokim urezivanjem i inkrustacijom i tragove livenja bakra — kalupe, delove duvaljki, šila i bodeže — po čemu se uz Alihodže i druge gradine navodi kao dokaz metalurške delatnosti vučedolskih došljaka u centralnoj Bosni. Čović je pokazao da naselju prethodi slab neolitski horizont, a život se nastavlja kroz bronzano i gvozdeno doba do kasne antike. Antropomorfna plastika u proverenim izvorima nije pomenuta. Nalazište je nacionalni spomenik Bosne i Hercegovine od 2005.',
  descEn: 'Hillfort settlement above Sarajevo, the first archaeological site discovered in the city area and the eponym of the south Bosnian type of the late Vučedol culture. The Vučedol layer yielded pottery with deep incision and incrustation and traces of copper casting — moulds, tuyère parts, awls and daggers — for which it is cited, with Alihodže and other hillforts, as evidence of the metallurgical activity of Vučedol newcomers in central Bosnia. Čović showed that the settlement is preceded by a weak Neolithic horizon, and life continues through the Bronze and Iron Ages to Late Antiquity. Anthropomorphic plastic art is not mentioned in the sources checked. The site has been a national monument of Bosnia and Herzegovina since 2005.',
  src: [
    'Fiala, F. 1896. Izvještaj o prekopavanju na Debelom brdu kod Sarajeva. Glasnik Zemaljskog muzeja VIII',
    'Čović, B. Počeci naselja na Debelom brdu u Sarajevu. Prilozi za proučavanje istorije Sarajeva IV',
    'Čović, B. 1976. Metalurška djelatnost vučedolske grupe u Bosni. Godišnjak CBI ANUBiH XIII',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo'
  ],
  wiki: 'https://bs.wikipedia.org/wiki/Debelo_Brdo_(Sarajevo)'
},

{
  id: 'vuc-010',
  name: 'Zecovi — Gradina',
  local: 'Зецови, Градина',
  culture: 'vuc',
  phase: 'pozni Vučedol (zapadnobosanski tip, Zecovi I)',
  from: -2700, to: -2400,
  country: 'Bosna i Hercegovina',
  region: 'Republika Srpska, grad Prijedor, dolina Sane',
  lat: 44.9167, lon: 16.6673,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Alojz Benac 1950-ih (objave 1956. i 1959); Charles French i Tonko Rajkovača (Kembridž) sa Muzejom Kozare, rekognosciranja, bušenja i sonde 2011–2014.',
  digsEn: 'Alojz Benac in the 1950s (publications 1956 and 1959); Charles French and Tonko Rajkovača (Cambridge) with the Kozara Museum, survey, augering and test trenches 2011–2014.',
  museum: ['Zemaljski muzej Bosne i Hercegovine, Sarajevo', 'Muzej Kozare, Prijedor'],
  nfig: 0,
  desc: 'Višeslojna gradina na izduženom brežuljku iznad doline Sane, sa kulturnim slojem debelim do 2,75 metara. Benac je građu podelio na pet faza, Zecovi I–V, od poznog eneolita do rimskog doba; najstarija pripada vučedolskoj kulturi u njenoj zapadnobosanskoj varijanti, srodnoj Hrustovači (v. vuc-007). Nova istraživanja 2011–2014. dala su prve radiokarbonske datume sa dna naslaga, 2680–2548. i 2573–2453. p.n.e., i pokazala da su naseljeni bili i plato i severoistočna padina. Uz Hrustovaču je to glavni oslonac za vučedolsku naseljenost rudonosne doline Sane. Plastika nije objavljena kao posebna grupa. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Multilayered hillfort on an elongated knoll above the Sana valley, with a cultural layer up to 2.75 metres thick. Benac divided the material into five phases, Zecovi I–V, from the Late Eneolithic to the Roman period; the oldest belongs to the Vučedol culture in its west Bosnian variant, related to Hrustovača (see vuc-007). New research in 2011–2014 gave the first radiocarbon dates from the base of the deposits, 2680–2548 and 2573–2453 BCE, and showed that both the plateau and the north-eastern slope were occupied. With Hrustovača it is the main evidence for Vučedol settlement of the ore-bearing Sana valley. Plastic art has not been published as a separate group. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Benac, A. 1956. Prehistorijska gradina Zecovi kod Prijedora. Glasnik Zemaljskog muzeja n.s. XI',
    'Benac, A. 1959. Slavonska i ilirska kultura na prehistorijskoj gradini Zecovi kod Prijedora. Glasnik Zemaljskog muzeja n.s. XIV',
    'French, C., Rajkovača, T. i dr. 2015. New archaeological and geoarchaeological investigations of the prehistoric site of Zecovi, near Prijedor. Godišnjak CBI ANUBiH 44',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo'
  ]
},

{
  id: 'vuc-011',
  name: 'Pécs-Nagyárpád — Dióstető',
  local: 'Pécs-Nagyárpád, Dióstető',
  culture: 'vuc',
  phase: 'Vučedol–Zók / Somogyvár–Vinkovci',
  from: -2800, to: -2300,
  country: 'Mađarska',
  region: 'Baranya vármegye, južni rub Pečuja, podnožje Mečeka',
  lat: 46.0408, lon: 18.2472,
  conf: 'srednja',
  sitetype: 'naselje',
  digs: 'Gyula Török 1943–1948 (manje sonde na središnjem bregu); Gábor Bándi 1963–1967.',
  digsEn: 'Gyula Török 1943–1948 (small trenches on the central hill); Gábor Bándi 1963–1967.',
  museum: ['Janus Pannonius Múzeum, Pécs'],
  nfig: 0,
  desc: 'Naselje na bregu Dióstető u južnom delu Pečuja, najveća istražena površina jednog naselja vučedolsko-zokskog kruga u Mađarskoj. Bándi je po njemu rekonstruisao selo poređano duž „ulice“, sa velikim ukopanim građevinama nabijenog poda i manjim pomoćnim objektima, pa je Nagyárpád uz Zók-Várhegy (v. vuc-005) osnovni oslonac za zadunavsku granu kulture. Kasnija revizija upozorava da se geodetske tačke starih sondi ne mogu pouzdano povezati, pa plan nije do kraja proveren. Plastika nije objavljena kao posebna grupa. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Settlement on Dióstető hill in the southern part of Pécs, the largest excavated area of a single settlement of the Vučedol–Zók sphere in Hungary. From it Bándi reconstructed a village laid out along a "street", with large sunken buildings with rammed floors and smaller ancillary structures, so Nagyárpád stands with Zók-Várhegy (see vuc-005) as the basic reference for the Transdanubian branch of the culture. A later revision warns that the survey points of the old trenches cannot be reliably tied together, so the plan is not fully verified. Plastic art has not been published as a separate group. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Bándi, G. 1968. Remarks on the history of research in the „Vučedol problem“. Alba Regia 8–9 (1967–1968)',
    'Ecsedy, I. 1983. Ásatások Zók-Várhegyen (1977–1982). A Janus Pannonius Múzeum Évkönyve 27 (1982)',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo'
  ]
},

{
  id: 'vuc-012',
  name: 'Vrdnik — Pećine',
  local: 'Врдник — Пећине',
  culture: 'vuc',
  phase: 'pozni Vučedol (Tasić: Gomolava IIIc2) i vinkovačka kultura',
  from: -2600, to: -2200,
  country: 'Srbija',
  region: 'Sremski okrug, Irig, južne padine Fruške gore',
  lat: 45.1207, lon: 19.7924,
  conf: 'niska',
  sitetype: 'naselje',
  digs: 'D. Popović i P. Medović, kraj 1960-ih (izveštaj u Arheološkom pregledu 11).',
  digsEn: 'D. Popović and P. Medović, late 1960s (report in Arheološki pregled 11).',
  museum: ['nije objavljeno'],
  nfig: 0,
  desc: 'Naselje eneolitskog i bronzanog doba na južnim padinama Fruške gore, jedno od vučedolskih naselja Srema van rečnih obala. Tasić ga, zajedno sa Golokutom kod Vizića i sahranama pod humkama kod Batajnice i Vojke, stavlja u završnu fazu kulture, posle koje u Sremu sledi vinkovačka kultura ranog bronzanog doba. Nalazište pokazuje da se vučedolska naseljenost Srema nije držala samo dunavske i savske obale, nego je zalazila i u brda. Plastika odavde nije objavljena u proverenim izvorima. Koordinata je približna, ne tačka samog nalazišta.',
  descEn: 'Settlement of the Eneolithic and Bronze Age on the southern slopes of Fruška Gora, one of the Vučedol settlements of Srem away from the river banks. Tasić places it, together with Golokut near Vizić and the tumulus burials at Batajnica and Vojka, in the final phase of the culture, which in Srem is followed by the Vinkovci culture of the Early Bronze Age. The site shows that Vučedol settlement in Srem did not keep only to the Danube and Sava banks but reached into the hills. No plastic art from here has been published in the sources checked. The coordinate is approximate, not the point of the site itself.',
  src: [
    'Popović, D. i Medović, P. 1968. Pećine — Vrdnik, naselje eneolitskog i bronzanog doba. Arheološki pregled 11',
    'Tasić, N. 2006. Bronze and Iron Age Sites in Srem and the Stratigraphy of Gomolava. Balcanica XXXVI (2005), Beograd',
    'Dimitrijević, S. 1979. Vučedolska kultura i vučedolski kulturni kompleks. U: Praistorija jugoslavenskih zemalja III. Sarajevo'
  ]
}
);
