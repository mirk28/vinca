/*
 * VINČA-CORPUS — jezgro baze
 *
 * Jedan zapis u `sites` je JEDNO NALAZIŠTE. Pojedinačni predmeti stoje u
 * ugnežđenom polju `finds`, jer je katalog zamišljen tako da nalazište može
 * biti na karti i bez ijedne slobodne fotografije — sa opisom zbirke i
 * literaturom. Da je predmet bio jedinica zapisa, baza bi se svela na ono što
 * je slučajno fotografisano pod slobodnom licencom.
 *
 * Shema nalazišta:
 *   id        string   jedinstveni identifikator (vin-001, sta-004, …)
 *   name      string   naziv nalazišta u obliku uobičajenom u literaturi
 *   local     string   naziv u izvornom pismu / jeziku (opciono)
 *   culture   enum     vin | sta | lep | but | ham | cuc | kar | vuc
 *   phase     string   lokalna periodizacija (Vinča B2, Karanovo VI, Cucuteni A3…)
 *   from, to  number   apsolutni okvir u godinama p.n.e., NEGATIVNI brojevi
 *                      (-5400 = 5400. p.n.e.); služi hronološkom filteru
 *   country   string   današnja država
 *   region    string   uža oblast
 *   lat, lon  number   decimalni stepeni (WGS84)
 *   conf      enum     visoka | srednja | niska — pouzdanost UBIKACIJE,
 *                      ne datovanja i ne pripisivanja kulturi
 *   sitetype  enum     naselje | tel | nekropola | pecina | svetiliste | ostava
 *   digs      string   ko je kopao i kada
 *   museum    string[] gde se građa čuva
 *   nfig      number   približan broj objavljenih figurina; 0 = nepoznato
 *   desc      string   opis zbirke figurina i konteksta nalaza
 *   descEn    string   engleski prevod `desc` (opciono; UI ga pokazuje kad je jezik EN)
 *   finds     object[] pojedinačni predmeti (opciono)
 *   src       string[] izvori i literatura
 *   wiki      string   link na Vikipediju (opciono)
 *   digsEn    string   engleski prevod `digs` (opciono)
 *
 * Shema predmeta u `finds`:
 *   fid       string   jedinstveni identifikator predmeta
 *   title     string   naziv ili opisna odrednica
 *   type      enum     ključ iz META.findtypes
 *   material  string   pečena zemlja, kamen, kost, mermer, zlato…
 *   h         number   visina u cm (opciono; 0 = nepoznata)
 *   dating    string   datovanje predmeta rečima
 *   museum    string   gde se predmet čuva
 *   inv       string   inventarski broj (opciono)
 *   commons   string   naziv fajla na Wikimedia Commons-u BEZ prefiksa „File:";
 *                      iz njega se grade i adresa slike i adresa stranice izvora
 *   img       string   ILI puna adresa slike / lokalna putanja img/<id>/…
 *   credit    string   autor fotografije ili ustanova — OBAVEZNO
 *   license   enum     ključ iz META.licenses — OBAVEZNO
 *   srcUrl    string   stranica izvora (obavezno kad slike nema)
 */

window.VINCA = window.VINCA || { sites: [], images: {} };

window.VINCA.meta = {
  title: 'VINČA-CORPUS',
  subtitle: 'Katalog neolitskih figurina Balkana — nalazišta, predmeti i izvori',
  version: '1.0',

  // Granice hronoloških klizača. Levo je najstariji sloj Lepenskog Vira,
  // desno kraj vučedolske kulture (pozniji eneolit zapadnog Balkana).
  span: { from: -9500, to: -2200 },

  /* Kulture. Svaka dobija sopstvenu boju na karti; `order` određuje redosled
   * svuda (filteri, tabele, legenda, izveštaj).
   *   stat  — natpis na brojčaniku u odeljku Metodologija
   *   intro — uvodni pasus iznad tabele te kulture
   *   desc  — opis u metodološkoj listi (dopušten prost HTML) */
  cultures: {
    vin: {
      label: 'Vinčanska kultura (Vinča–Turdaș)',
      short: 'VIN',
      color: '#d4a12a',
      order: 0,
      span: '5400–4500. p.n.e.',
      note: 'Vinča A–D · Srbija, Banat, Erdelj, Kosovo, sever Makedonije, istočna Bosna',
      stat: 'vinčanska kultura',
      intro: 'Jezgro kataloga. Vinčanska kultura je najveći proizvođač antropomorfne plastike u evropskom neolitu: figurine se javljaju na svakom istraženom naselju, u kućama a ne u grobovima, i broje se hiljadama. Uz njih idu dva oblika kakvih drugde skoro nema — prozopomorfni poklopci sa licem i pločice sa urezanim znacima iz Turdaša i Tărtărije.',
      desc: 'Najveća neolitska kultura Balkana i najveći proizvođač figurina u evropskom neolitu. Trajala je oko devet vekova, sa jezgrom u Podunavlju i Pomoravlju i dometom od Erdelja do Skopske kotline. Plastika je gotovo isključivo kućni nalaz, od pečene zemlje, sa naglašenim licem u obliku maske i urezanim ornamentom koji verovatno prikazuje odeću i nakit. Vinča-Belo Brdo je i danas glavni stratigrafski repar celog jugoistočnoevropskog neolita: devet metara kulturnog sloja koje je Vasić kopao od 1908.'
    },
    sta: {
      label: 'Starčevo–Körös–Criș',
      short: 'STA',
      color: '#cf7a3a',
      order: 1,
      span: '6200–5300. p.n.e.',
      note: 'Starčevo I–IV · Srbija, Vojvodina, Mađarska, Rumunija, Bosna',
      stat: 'starčevačka kultura',
      intro: 'Prvi neolit Balkana i neposredni prethodnik vinčanske kulture. Plastika je mnogo skromnija: figurine su malobrojne, često samo stubasti torzo bez lica, a mnogo su češće zoomorfne predstave i žrtvenici na četiri noge. Upravo ta razlika čini starčevački sloj neophodnim u ovom katalogu — bez njega se ne vidi da vinčanska plastika nije nastavak nego prekid.',
      desc: 'Najstarija neolitska kultura centralnog Balkana, deo velikog kompleksa Starčevo–Körös–Criș koji pokriva Srbiju, Panoniju i zapadnu Rumuniju. Naselja su plitka i kratkotrajna, keramika slikana belim i tamnim ornamentom (tzv. barbotin). Figurina je malo i one su tipološki drugačije od vinčanskih: stubaste, bez izrađenog lica, sa jako naglašenim stražnjim delom. Najpoznatiji predmeti ove kulture nisu figurine nego žrtvenici na četiri noge i zoomorfni sudovi.'
    },
    lep: {
      label: 'Lepenski Vir i đerdapski krug',
      short: 'LEP',
      color: '#6fae4a',
      order: 2,
      span: '9500–5500. p.n.e.',
      note: 'Proto-Lepenski Vir, Lepenski Vir I–III · Đerdap, Srbija i Rumunija',
      stat: 'đerdapski krug',
      intro: 'Jedini sloj u ovom katalogu koji nije od pečene zemlje. Đerdapska skulptura je od peščara, monumentalna, ugrađena u pod kuće uz ognjište, i starija je od keramike na ovom prostoru za nekoliko vekova. Predstavlja i jedini slučaj u Evropi da lovačko-sakupljačka zajednica proizvodi kamenu plastiku u nizu naselja, pre svakog poljodelstva.',
      desc: 'Mezolitsko-ranoneolitski niz naselja u Đerdapskoj klisuri, po Srejovićevim iskopavanjima 1965–1970. Skulptura je od oblutaka rečnog peščara, veličine glave, ugrađena u pod trapezoidnih kuća uz pravougaono ognjište. Motiv je hibridan — ljudsko lice sa ribljim ustima i očima — i tumači se kao veza sa Dunavom i ribolovom kao osnovom privrede. Hronološki je pre svega ostalog u ovoj bazi: najstariji slojevi idu do IX milenijuma p.n.e.'
    },
    but: {
      label: 'Butmirska kultura',
      short: 'BUT',
      color: '#2fb3a8',
      order: 3,
      span: '5100–4500. p.n.e.',
      note: 'Butmir I–III · centralna Bosna, Neretva, Drina',
      stat: 'butmirska kultura',
      intro: 'Zapadni ogranak balkanskog neolita, otkriven 1893. iskopavanjima kod Sarajeva i predstavljen svetu na kongresu arheologa 1894. Butmirska plastika ima sopstveni tip: glava sa naglašenim nosom i bez usta, telo bez ornamenta, površina glačana do sjaja. Butmirska spiralna keramika je najbolje urađena keramika neolitskog Balkana.',
      desc: 'Kultura centralne Bosne, savremena razvijenoj vinčanskoj, sa jezgrom u Sarajevskom polju i dolini Bosne. Otkrio ju je Radimský iskopavanjem Butmira 1893, a Fialina i Hörnesova objava učinila ju je jednom od prvih evropskih neolitskih kultura poznatih međunarodno. Plastika je brojna i tipološki zaokružena: realistične glave sa naglašenim nosom, često sa udubljenjima za oči, i glačane površine bez urezanog ornamenta — što je jasna razlika u odnosu na vinčansku.'
    },
    ham: {
      label: 'Hamangia',
      short: 'HAM',
      color: '#a678d8',
      order: 4,
      span: '5250–4500. p.n.e.',
      note: 'Hamangia I–IV · Dobrudža, Rumunija i Bugarska',
      stat: 'kultura Hamangia',
      intro: 'Najmanja porodica u katalogu, a sadrži najpoznatiji pojedinačni predmet celog evropskog neolita — „Mislioca" iz Černavode. Hamangia je jedina kultura ovog kruga u kojoj su figurine nalažene u grobovima, i jedina koja pravi sedeće muške figure. Uz to je i jedina sa mermernom plastikom egejskog tipa.',
      desc: 'Kultura Dobrudže, između Dunava i Crnog mora, sa najverovatnijim poreklom u anadolsko-egejskom krugu a ne u balkanskom. Nekropola u Černavodi dala je „Mislioca" i „Sedeću ženu" — par figurina iz istog groba koji je postao vizuelni simbol evropskog neolita. Za razliku od vinčanske, hamangijska plastika je grobni inventar, statična i bez ornamenta, sa telom svedenim na geometrijske mase.'
    },
    cuc: {
      label: 'Cucuteni–Tripolje',
      short: 'CUC',
      color: '#e35d8e',
      order: 5,
      span: '5050–3500. p.n.e.',
      note: 'Cucuteni A–B, Tripolje A–C · Rumunija, Moldavija, Ukrajina',
      stat: 'Cucuteni–Tripolje',
      intro: 'Najveća i najdugovečnija kultura celog kruga, sa naseljima do 320 hektara — najvećim u Evropi pre gradova. Plastika je stilizovanija od vinčanske: telo se svodi na romb i konus, ornament je urezan u pravilne pojaseve. Njena posebnost su grupe figurina nađenih zajedno, kao „Savet boginja" iz Poduri-Dealul Ghindaru sa dvadeset jednom figurom i tronovima.',
      desc: 'Eneolitska kultura između Karpata i Dnjepra, u Rumuniji Cucuteni, u Ukrajini Tripolje. Poznata po slikanoj keramici u tri boje i po ogromnim naseljima (Talianki, Majdanecko, Nebelivka) koja se periodično spaljuju do temelja — pojava poznata kao „horizont spaljenih kuća". Figurine su brojne, izrazito stilizovane, sa urezanim ornamentom u pravilnim pojasevima i sa čestim nalazima u grupama, u posudama ili uz kućne oltare.'
    },
    kar: {
      label: 'Karanovo–Gumelnița–Kodžadermen',
      short: 'KAR',
      color: '#4a90d9',
      order: 6,
      span: '4700–3900. p.n.e.',
      note: 'Karanovo V–VI, Gumelnița A–B · Bugarska, južna Rumunija',
      stat: 'Karanovo–Gumelnița',
      intro: 'Kultura telova istočnog Balkana i najbogatija metalom: nekropola u Varni dala je najstarije obrađeno zlato na svetu. Plastika je raznovrsna — od kostanih idola „en violon" preko zlatnih pločastih figura do velikih glinenih grupa kakva je „Porodica" iz Hotnice. Ovde se najbolje vidi da figurina u eneolitu prestaje da bude samo kućni predmet i ulazi u grob i u ostavu.',
      desc: 'Eneolitski kompleks istočnog Balkana: Karanovo V–VI u Bugarskoj, Gumelnița u južnoj Rumuniji, Kodžadermen u Dobrudži. Naselja su telovi — veštačka uzvišenja od nagomilanih slojeva, po nekoliko metara visoka. Kultura je poznata po najstarijoj obradi zlata (Varna, oko 4600–4200. p.n.e.) i po velikoj tipološkoj širini plastike: glinene figurine, pločasti zlatni idoli, kostani idoli tipa „en violon" i grupni nalazi u ostavama.'
    },
    vuc: {
      label: 'Vučedolska kultura',
      short: 'VUC',
      color: '#b87333',
      order: 7,
      span: '3000–2200. p.n.e.',
      note: 'rani–klasični–pozni Vučedol · Slavonija, Srem, zapadna Panonija, središnja Bosna, istočne Alpe',
      stat: 'vučedolska kultura',
      intro: 'Najmlađi sloj u katalogu i naslednik badensko-kostolačkog kruga na zapadnom Balkanu. Plastika nije masovna kao vinčanska: karakteristični su zoomorfni kultni sudovi — najpoznatija „vučedolska golubica" (verovatnije jarebica) — zatim modeli nogu/cipela i retke antropomorfne figure sa urezanim i belo inkrustiranim ornamentom. Bez nje se ne vidi šta se desilo sa figuralnom tradicijom posle kraja vinčanskog i karanovskog kruga.',
      desc: 'Poznoeolitska (eneolitska) kultura zapadnog Balkana i srednjeg Podunavlja, tipsko nalazište Vučedol kod Vukovara. Trajala je otprilike od 3000. do 2200. p.n.e., sa jezgrom u istočnoj Slavoniji i Sremu i dometom do Mađarske, Slovenije, Bosne i Boke. Poznata je po visokoj metalurgiji bakra, po bogatoj inkrustiranoj keramici i po kultnim zoomorfnim posudama. Antropomorfna plastika je skromnija nego u vinčanskoj kulturi, ali zato tipološki jasna i u literaturi dobro dokumentovana (Schmidt 1945; Dimitrijević; Durman).'
    }
  },

  /* Tip nalazišta određuje oblik markera na karti. */
  sitetypes: {
    naselje:    { label: 'Naselje (ravno, jednoslojno ili višeslojno)', short: 'naselje', icon: '●' },
    tel:        { label: 'Tel — naselje sa nagomilanim slojevima', short: 'tel', icon: '▲' },
    nekropola:  { label: 'Nekropola', short: 'nekropola', icon: '◆' },
    pecina:     { label: 'Pećina ili potkapina', short: 'pećina', icon: '◗' },
    svetiliste: { label: 'Svetilište ili kultno mesto', short: 'svetilište', icon: '✶' },
    ostava:     { label: 'Ostava ili pojedinačan nalaz', short: 'ostava', icon: '▣' },
    /* Zbirka nije nalazište. Fotografija često dokumentuje predmet za koji se
     * zna samo u kom je muzeju, a ne odakle je iskopan — takav predmet ne sme
     * da stoji na koordinati nalazišta koje mu se pripisuje po pretpostavci.
     * Zato dobija zapis na koordinati muzeja, sa isprekidanim markerom. */
    zbirka:     { label: 'Muzejska zbirka bez dokumentovanog nalazišta', short: 'zbirka', icon: '▤' }
  },

  /* Tipovi predmeta. Filter „tip predmeta" propušta nalazište ako ima
   * bar jedan predmet tog tipa. */
  findtypes: {
    antropomorfna:  { label: 'Antropomorfna figurina', icon: '☖' },
    zoomorfna:      { label: 'Zoomorfna figurina', icon: '☗' },
    prosopomorfna:  { label: 'Prozopomorfni poklopac ili maska', icon: '☻' },
    hibridna:       { label: 'Hibridna predstava (čovek–životinja, čovek–riba)', icon: '☯' },
    'model-kuce':   { label: 'Model kuće ili svetilišta', icon: '⌂' },
    zrtvenik:       { label: 'Žrtvenik, oltar ili kultna posuda', icon: '⊞' },
    pintadera:      { label: 'Pintadera ili pečat', icon: '⊛' },
    plocica:        { label: 'Pločica ili predmet sa znacima', icon: '☰' },
    nakit:          { label: 'Nakit, privesci i pločasti idoli', icon: '✧' },
    posuda:         { label: 'Posuda, pehar ili amfora', icon: '⌣' },
    orudje:         { label: 'Oruđe i oružje (kamen, kost, rog)', icon: '⚒' },
    grob:           { label: 'Grob sa inventarom (dokumentacija iskopavanja)', icon: '⚱' },
    vitrina:        { label: 'Vitrina ili grupa predmeta', icon: '▦' },
    /* Školjka, zub i kost nisu ni oruđe ni nakit dok ih neko ne obradi, a u
     * vitrinama stoje kao dokaz ishrane i sirovine. Zato svoj tip. */
    ostaci:         { label: 'Životinjski ostaci i sirovina', icon: '❋' }
  },

  /* Grupisanje za filter „savremene države". Zapisi sa Kosova ulaze pod Srbiju.
   * Polje `country` u zapisu se ne dira: panel, tabela, izveštaj i izvoz uvek
   * daju ono što u zapisu piše — grupiše se samo filter. */
  countryGroups: {
    'Kosovo': 'Srbija'
  },

  /* Skraćenice i zastave na dugmadima filtera. `val` u filteru ostaje pun
   * naziv države (kao u bazi); na dugmetu stoji zastava (PNG preko ISO
   * alpha-2) + oznaka sa tablica (RO, BG, SRB…), ne ISO alpha-3 (ROU…).
   * Zastave su slike, ne emoji — na Windowsu se regionalni indikatori
   * inače prikazuju kao „rs", „ro" umesto zastave. */
  countries: {
    'Srbija':              { short: 'SRB', iso: 'rs' },
    'Rumunija':            { short: 'RO',  iso: 'ro' },
    'Bugarska':            { short: 'BG',  iso: 'bg' },
    'Bosna i Hercegovina': { short: 'BIH', iso: 'ba' },
    'Ukrajina':            { short: 'UA',  iso: 'ua' },
    'Mađarska':            { short: 'H',   iso: 'hu' },
    'Moldavija':           { short: 'MD',  iso: 'md' },
    'Severna Makedonija':  { short: 'NMK', iso: 'mk' },
    'Hrvatska':            { short: 'HR',  iso: 'hr' },
    'Crna Gora':           { short: 'MNE', iso: 'me' },
    'Slovenija':           { short: 'SLO', iso: 'si' },
    'Austrija':            { short: 'A',   iso: 'at' },
    'Sjedinjene Države':   { short: 'USA', iso: 'us' }
  },

  /* Obim zbirke figurina po nalazištu. Osnov za veličinu markera i za oznaku
   * u oblačiću i panelu: nalazište sa tri figurine i nalazište sa hiljadu ne
   * mogu izgledati isto. */
  nfigBands: [
    { max: 0,        label: 'obim neobjavljen', color: '#6d7686', size: 11 },
    { max: 9,        label: '1–9 figurina',     color: '#4a90d9', size: 13 },
    { max: 49,       label: '10–49 figurina',   color: '#2fb3a8', size: 16 },
    { max: 199,      label: '50–199 figurina',  color: '#d4a12a', size: 19 },
    { max: Infinity, label: '200 i više',       color: '#e05c4a', size: 23 }
  ],

  conf: {
    visoka:  { label: 'ubikacija sigurna' },
    srednja: { label: 'ubikacija približna' },
    niska:   { label: 'ubikacija pretpostavljena' }
  },

  /* Licencni režim. Svaka slika u bazi mora imati `credit` i `license`, a
   * `license` mora biti ključ iz ovog rečnika — proverava se u
   * tools/build-report.js i rad se prekida ako nije.
   *   free: true  — slika se sme prikazati u aplikaciji
   *   free: false — samo link ka izvoru, bez ugrađene slike */
  licenses: {
    'CC0':                     { label: 'CC0 — javno dobro po volji autora', free: true },
    'CC BY 4.0':               { label: 'CC BY 4.0', free: true },
    'CC BY-SA 4.0':            { label: 'CC BY-SA 4.0', free: true },
    'CC BY-SA 3.0':            { label: 'CC BY-SA 3.0', free: true },
    'CC BY 3.0':               { label: 'CC BY 3.0', free: true },
    'CC BY':                   { label: 'CC BY', free: true },
    'CC BY-SA':                { label: 'CC BY-SA (verzija na stranici fajla)', free: true },
    'javno dobro':             { label: 'javno dobro (istekla zaštita)', free: true },
    'slobodna':                { label: 'slobodna licenca — uslovi na stranici fajla', free: true },
    'zaštićeno':               { label: 'zaštićeno autorskim pravom — samo link ka izvoru', free: false },
    // Autor je lično dozvolio objavljivanje na ovom sajtu. Slika se prikazuje
    // uz ime autora, ali nije slobodna: ne ulazi u brojanje slobodnih slika
    // i ne sme se preuzimati za drugu upotrebu bez njegove dozvole.
    'uz dozvolu autora':       { label: 'uz dozvolu autora — sva prava zadržana', free: false, shown: true }
  }
};
