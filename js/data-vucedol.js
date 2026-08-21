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
}

);
