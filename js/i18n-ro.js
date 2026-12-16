/* JEZIK — rečnik za ro (română). Puni paritet sa EN skupom ključeva iz js/i18n.js. */
(function () {
  'use strict';
  if (!window.VINCA_I18N || !window.VINCA_I18N.registerDict) return;

  var RO = {
    'doc.title': 'Vinča — rădăcinile civilizației europene',
    'doc.description': 'Hartă interactivă și catalog al siturilor neolitice din Balcani cu plastică antropomorfă și zoomorfă: cultura Vinča, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni și Karanovo–Gumelnița, cu imagini ale obiectelor și surse.',
    'brand.title': 'Vinča — rădăcinile civilizației europene',
    'brand.slogan': 'Situri neolitice din Balcani — ',
    'brand.home': 'Acasă',
    'tab.map': 'Hartă',
    'tab.gallery': 'Galerie',
    'tab.table': 'Tabele',
    'tab.stats': 'Statistici',
    'tab.about': 'Metodologie',
    'stats.intro': 'Graficele urmează filtrele curente din bara din stânga — același set ca harta, galeria și tabelele.',
    'stats.empty': 'Niciun sit nu corespunde filtrelor.',
    'stats.k.sites': 'situri',
    'stats.k.finds': 'artefacte în catalog',
    'stats.k.nfig': 'artefacte publicate (Σ)',
    'stats.k.images': 'imagini libere',
    'stats.k.countries': 'țări',
    'stats.k.museums': 'muzee',
    'stats.chart.sites_culture': 'Situri după cultură',
    'stats.chart.sites_country': 'Situri după țară',
    'stats.chart.rs_ro_gap': 'Serbia vs România — situri ≫ artefacte ≈',
    'stats.chart.sr_docs': 'Serbia — situri cu artefacte documentate vs fără',
    'stats.srdocs.with': 'Cu artefacte documentate',
    'stats.srdocs.without': 'Nimic documentat (adesea fără săpături)',
    'stats.note.sr_docs': '„Documentat” = dimensiune publicată a colecției (Σ) sau cel puțin un obiect în catalog. Zero nu înseamnă că pe sit lipsesc artefactele — de obicei doar că nimic nu a fost cercetat sau publicat.',
    'stats.chart.nfig_culture': 'Artefacte publicate (Σ) după cultură',
    'stats.chart.finds_type': 'Artefacte din catalog după tip',
    'stats.chart.sitetype': 'Tipul sitului',
    'stats.chart.images': 'Acoperire cu imagini (situri)',
    'stats.chart.conf': 'Siguranța localizării',
    'stats.chart.chrono': 'Ocupare cronologică (pe secole)',
    'stats.chart.cul_country': 'Cultură × țară (situri)',
    'stats.chart.museums': 'Muzee principale (situri)',
    'stats.chart.density': 'Densitatea catalogului (artefacte pe sit)',
    'stats.chart.artefacts_cov': 'Publicate vs nepublicate — acoperirea artefactelor',
    'stats.cov.unpublished': 'Nepublicate (depozite)',
    'stats.cov.published': 'Publicate (în catalog)',
    'stats.cov.tip_official': 'Σ publicate (oficial)',
    'stats.cov.tip_published': 'în catalog',
    'stats.rsro.sites': 'Situri',
    'stats.rsro.nfig': 'Σ artefacte (publicate)',
    'stats.note.nfig': 'Σ = 0 înseamnă că dimensiunea colecției nu este publicată, nu că nu există artefacte.',
    'stats.note.artefacts_cov': 'Două segmente care se exclud reciproc din Σ artefacte publicate: nepublicate (restul, în depozite / în afara catalogului) și publicate (obiecte din catalog — figurine, capace, podoabe, vase și celelalte).',
    'stats.note.rs_ro_gap': 'Două axe: stânga = situri (auriu), dreapta = Σ artefacte (albastru). O scală comună ar ascunde diferența la situri, deoarece numărul artefactelor este numeric mai mare.',
    'stats.analysis.artefacts_cov': 'Cifrele arată o asimetrie extremă a accesului: aproximativ {pct}% din totalul artefactelor cunoscute oficial lipsește din catalogul public și, după indicatorii disponibili, rămâne în depozitele muzeelor. Citit ca raport de acoperire, catalogul descrie doar o coadă subțire a setului cunoscut. Acest tipar nu este o notă tehnică de subsol — este un decalaj sistemic între patrimoniul documentat și ceea ce este cu adevărat accesibil publicului, cu consecințe pentru cercetare, educație și democrația culturală la scară planetară.',
    'stats.analysis.rs_ro_gap': 'Serbia înregistrează de aproximativ {sitesRatio}× mai multe situri decât România ({sitesRs} față de {sitesRo}), dar totalurile artefactelor publicate se află în același ordin de mărime — {nfigRs} față de {nfigRo}. Densitatea publicării pe sit diverge deci puternic: ~{densRs} în Serbia față de ~{densRo} în România (factor ~{densRatio}×). Este un semnal clar de documentare inegală, nu neapărat de potențial arheologic inegal.',
    'stats.analysis.sr_docs': 'Din {total} situri din Serbia, {without} ({pctZero}%) nu au nici dimensiune publicată a colecției, nici vreun obiect în catalog — în mare parte puncte din cercetări de suprafață sau din repertorii, niciodată săpate sistematic. Doar {withDocs} ({pctDocs}%) intră în setul documentat. Aceasta atenuează parțial contrastul cu România: Serbia „câștigă” la punctele de pe hartă, dar unei mari părți dintre ele îi lipsește încă un inventar documentat — așa că densitatea calculată pe toate siturile exagerează decalajul de publicare.',
    'stats.note.chrono': 'Pentru fiecare secol se numără siturile al căror interval [de la, până la] se suprapune cu acel secol.',
    'stats.note.filters': 'Schimbați filtrele pentru a compara subseturi (de ex. o cultură într-o singură țară).',
    'stats.img.free': 'cu imagine liberă',
    'stats.img.link': 'doar link / fără imagine liberă',
    'stats.img.none': 'fără artefacte în catalog',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'altele',
    'stats.axis.sites': 'situri',
    'stats.axis.finds': 'artefacte',
    'stats.axis.nfig': 'artefacte',
    'stats.axis.bce': 'secol (î.Hr.)',
    'lang.aria': 'Limbă și alfabet',
    'script.aria': 'Alfabet',
    'aria.filters': 'Filtre și căutare',
    'aria.close_filters': 'Închide filtrele',
    'aria.close': 'Închide',
    'aria.close_image': 'Închide imaginea',
    'aria.range_from': 'De la (î.Hr.)',
    'aria.range_to': 'Până la (î.Hr.)',
    'filter.heading': 'Filtre',
    'filter.search': 'Căutare',
    'filter.search_ph': 'sit, obiect, muzeu, bibliografie…',
    'filter.culture': 'Cultură',
    'filter.countries': 'Țări actuale',
    'filter.chrono': 'Cronologie (ani î.Hr.)',
    'filter.chrono_note': 'Un sit este inclus dacă intervalul său de datare se suprapune cât de puțin cu perioada aleasă. Limitele cursorului urmează celelalte filtre.',
    'filter.findtype': 'Tipul obiectului',
    'filter.only_img': 'doar situri cu imagini',
    'filter.sitetype': 'Tipul sitului',
    'filter.museum': 'Muzeu și colecție',
    'filter.show_museums': 'arată muzeele pe hartă',
    'filter.basemap': 'Hartă de bază',
    'filter.export': 'Exportă setul filtrat',
    'filter.all': 'toate',
    'filter.apply': 'Arată rezultatele',
    'filter.apply_n': 'Arată <b>{n}</b> situri',
    'basemap.dark_historic': 'Istoric întunecat (OpenFreeMap)',
    'basemap.light_historic': 'Istoric luminos (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Luminos (OpenFreeMap Positron)',
    'basemap.dark': 'Întunecat (OpenFreeMap Dark)',
    'filter.hillshade': 'relief (umbrire)',
    'map.stack': '{n} în același loc',
    'map.stack_hint': '{n} în același loc — clic pentru listă',
    'map.failed': 'Harta nu a putut fi încărcată. Verificați conexiunea și reîncărcați pagina.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Topografică (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} situri &nbsp;·&nbsp; <b>{finds}</b> obiecte &nbsp;·&nbsp; <b>{images}</b> imagini &nbsp;·&nbsp; <b>{museums}</b> muzee',
    'results.sites': 'situri',
    'results.finds': 'obiecte',
    'results.images': 'imagini',
    'results.museums': 'muzee',
    'results.tip.sites': 'Arată sau ascunde siturile pe hartă',
    'results.tip.finds': 'Doar situri cu obiecte în catalog',
    'results.tip.images': 'Doar situri cu imagini',
    'results.tip.museums': 'Arată sau ascunde muzeele pe hartă',
    'range.full': 'interval complet: ',
    'range.partial': 'de la–până la: ',
    'bce': '{a}–{b} î.Hr.',
    'legend.title': 'Legendă — cultură',
    'legend.hollow': 'marcaj gol = număr de figurine nepublicat',
    'legend.museums': 'muzeu / colecție (clădire)',
    'legend.note': 'Forma marcajului arată tipul sitului; mărimea arată amploarea colecției de figurine. Treceți cu mouse-ul pentru o privire rapidă, faceți clic pentru obiecte și surse.',
    'museum.tip.sites': 'Situri în catalog: ',
    'museum.tip.nfig': 'Figurine (aprox.): ',
    'museum.tip.finds': 'În catalog (individual): ',
    'museum.tip.cta': 'clic — arată colecția și filtrează siturile',
    'tip.duration': 'Durată: ',
    'tip.finds': 'Obiecte în catalog: ',
    'tip.with_image': ' · cu imagine: ',
    'tip.cta': 'clic pentru nota despre colecție, obiecte și surse',
    'detail.finds': 'Obiecte în catalog ({n})',
    'detail.collection': 'Colecția de figurine și contextul descoperirii',
    'detail.culture': 'Cultură și fază',
    'detail.duration': 'Durată',
    'detail.sitetype': 'Tipul sitului',
    'detail.location': 'Localizare',
    'detail.coords': 'Coordonate',
    'detail.digs': 'Săpături',
    'detail.museum': 'Păstrat la',
    'detail.museum_badge': 'muzeu / colecție',
    'detail.museum_sites': 'Situri în catalog ({n})',
    'detail.museum_sites_n': '{n} situri',
    'detail.museum_finds_n': '{n} în catalog',
    'detail.museum_nfig_n': '≈ {n} figurine',
    'detail.museum_nfig_note': 'Dimensiunea aproximativă a colecției, după inventarele publicate ale siturilor păstrate aici: <b>{n}</b> figurine — inclusiv obiecte care nu apar ca înregistrări individuale în catalog.',
    'detail.museum_by_culture': 'După cultură',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} cu imagine',
    'detail.museum_finds_empty': 'Niciun obiect individual în catalog pentru acest muzeu.',
    'detail.nfig': 'Dimensiunea colecției',
    'detail.nfig_n': '<b>{n}</b> figurine (aproximativ, după materialul publicat)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">număr nepublicat</em>',
    'detail.sources': 'Surse și bibliografie',
    'detail.image_sources': 'Sursele imaginilor',
    'detail.wiki': 'Wikipedia',
    'gal.title': 'Galeria obiectelor',
    'gal.count': '{n} obiecte · {images} cu imagine',
    'gal.note': 'Previzualizări ale obiectelor din siturile filtrate în acest moment. Un clic pe o fotografie liberă (CC) o deschide pe acest site. Piesele protejate, fără imagine încorporată: clicul deschide sursa externă (muzeul sau linkul indicat). Aceeași imagine provenită din mai multe înregistrări apare o singură dată; celelalte surse sunt enumerate în panoul sitului. Filtrul „doar situri cu imagini” elimină siturile fără nicio fotografie liberă.',
    'gal.empty': 'Niciun obiect nu corespunde filtrelor.',
    'gal.noimg': 'fără imagine liberă',
    'gal.open_source': 'clic → pagina sursei',
    'gal.photo': 'foto: ',
    'gal.protected': 'fotografie protejată — vezi sursa',
    'gal.ext.title': 'Surse externe',
    'gal.ext.count': '{n} linkuri încorporate',
    'gal.ext.note': 'Încorporări oficiale (Pinterest, Instagram, YouTube). Conținutul rămâne pe platformă — nu se descarcă nimic. Încorporările se încarcă doar când ajung, prin derulare, în zona vizibilă.',
    'gal.ext.lazy_hint': 'se încarcă la derularea în zona vizibilă',
    'gal.ext.hosted': 'încorporat de pe platformă',
    'gal.ext.open_source': 'deschide pe platformă',
    'gal.ext.open_pinterest': 'Deschide pinul pe Pinterest',
    'gal.ext.open_instagram': 'Deschide pe Instagram',
    'gal.ext.open_link': 'Deschide sursa',
    'find.protected': 'protejat — vezi sursa',
    'lightbox.foto': 'Foto: ',
    'lightbox.license': ' · licență ',
    'lightbox.source': 'pagina sursei',
    'lightbox.height': 'înălțime {h} cm',
    'table.sites_n': '{n} situri',
    'table.sites_meta': '{n} situri · {span} · {note}',
    'table.th.site': 'Sit',
    'table.th.phase': 'Fază',
    'table.th.duration': 'Durată',
    'table.th.type': 'Tip',
    'table.th.region': 'Regiune',
    'table.th.coords': 'Coordonate',
    'table.th.nfig': 'Figurine',
    'table.th.museum': 'Colecție și muzeu',
    'table.in_catalog': '{n} în catalog',
    'table.empty': 'Niciun sit nu corespunde filtrelor.',
    'about.h.scope': 'Scopul, metoda și limitele acestui catalog',
    'about.k.sites': 'situri',
    'about.k.finds': 'obiecte în catalog',
    'about.k.images': 'imagini în galerie',
    'about.k.nfig': 'figurine publicate în total',
    'about.k.countries': 'țări și teritorii',
    'about.k.museums': 'muzee și colecții',
    'about.k.tels': 'tell-uri',
    'about.k.necropoleis': 'necropole',
    'about.th.culture': 'Cultură',
    'about.th.duration': 'Durată',
    'about.th.sites': 'Situri',
    'about.th.space': 'Regiune',
    'about.findtypes_on': ' — în {n} situri din baza de date',

    'sitetype.naselje.short': 'așezare',
    'sitetype.naselje.label': 'Așezare (plană, cu unul sau mai multe niveluri)',
    'sitetype.tel.short': 'tell',
    'sitetype.tel.label': 'Tell — așezare cu straturi acumulate',
    'sitetype.nekropola.short': 'necropolă',
    'sitetype.nekropola.label': 'Necropolă',
    'sitetype.pecina.short': 'peșteră',
    'sitetype.pecina.label': 'Peșteră sau adăpost sub stâncă',
    'sitetype.svetiliste.short': 'sanctuar',
    'sitetype.svetiliste.label': 'Sanctuar sau loc de cult',
    'sitetype.ostava.short': 'depozit',
    'sitetype.ostava.label': 'Depozit sau descoperire izolată',
    'sitetype.zbirka.short': 'colecție',
    'sitetype.zbirka.label': 'Colecție muzeală fără loc de descoperire documentat',

    'findtype.antropomorfna': 'Figurină antropomorfă',
    'findtype.zoomorfna': 'Figurină zoomorfă',
    'findtype.prosopomorfna': 'Capac prosopomorf sau mască',
    'findtype.hibridna': 'Reprezentare hibridă (om–animal, om–pește)',
    'findtype.model-kuce': 'Machetă de casă sau de sanctuar',
    'findtype.zrtvenik': 'Altar, măsuță de ofrandă sau vas de cult',
    'findtype.pintadera': 'Pintaderă sau sigiliu-ștampilă',
    'findtype.plocica': 'Tăbliță sau obiect cu semne',
    'findtype.nakit': 'Podoabe, pandantive și idoli-plăcuță',
    'findtype.posuda': 'Vas, pahar sau amforă',
    'findtype.orudje': 'Unelte și arme (piatră, os, corn)',
    'findtype.grob': 'Mormânt cu inventar (documentație de săpătură)',
    'findtype.vitrina': 'Vitrină sau grup de obiecte',
    'findtype.ostaci': 'Resturi animale și materie primă',

    'conf.visoka': 'localizare sigură',
    'conf.srednja': 'localizare aproximativă',
    'conf.niska': 'localizare dedusă',

    'nfig.0': 'dimensiune nepublicată',
    'nfig.9': '1–9 figurine',
    'nfig.49': '10–49 figurine',
    'nfig.199': '50–199 figurine',
    'nfig.inf': '200 și peste',

    'country.Srbija': 'Serbia',
    'country.Rumunija': 'România',
    'country.Bugarska': 'Bulgaria',
    'country.Bosna i Hercegovina': 'Bosnia și Herțegovina',
    'country.Ukrajina': 'Ucraina',
    'country.Mađarska': 'Ungaria',
    'country.Moldavija': 'Republica Moldova',
    'country.Severna Makedonija': 'Macedonia de Nord',
    'country.Hrvatska': 'Croația',
    'country.Crna Gora': 'Muntenegru',
    'country.Slovenija': 'Slovenia',
    'country.Austrija': 'Austria',
    'country.Sjedinjene Države': 'Statele Unite',
    'country.Kosovo': 'Kosovo',

    'culture.vin.label': 'Cultura Vinča',
    'culture.vin.span': '5400–4500 î.Hr.',
    'culture.vin.note': 'Vinča A–D · Serbia, Banat, Transilvania, Kosovo, nordul Macedoniei, estul Bosniei',
    'culture.vin.stat': 'Cultura Vinča',
    'culture.vin.intro': 'Nucleul catalogului. Vinča este cel mai mare producător de figurine antropomorfe din neoliticul european: ele apar în fiecare așezare cercetată prin săpături, în locuințe și nu în morminte, și se numără cu miile. Alături de ele apar două forme aproape necunoscute în alte părți — capacele prosopomorfe cu chipuri și tăblițele cu semne incizate de la Turdaș și Tărtăria.',
    'culture.vin.desc': 'Cea mai mare cultură neolitică a Balcanilor și cel mai mare producător de figurine din neoliticul european. A durat aproximativ nouă secole, cu un nucleu în bazinele Dunării și Moravei și o extindere din Transilvania până în depresiunea Skopje. Plastica este aproape exclusiv o descoperire din locuințe, din lut ars, cu chipul ca o mască și ornament incizat care redă probabil veșmintele și podoabele. Vinča–Belo Brdo rămâne principalul reper stratigrafic pentru neoliticul Europei de Sud-Est: nouă metri de depuneri culturale, săpate de Vasić începând din 1908.',

    'culture.sta.label': 'Starčevo–Körös–Criș',
    'culture.sta.span': '6200–5300 î.Hr.',
    'culture.sta.note': 'Starčevo I–IV · Serbia, Voivodina, Ungaria, România, Bosnia',
    'culture.sta.stat': 'Cultura Starčevo',
    'culture.sta.intro': 'Primul neolitic al Balcanilor și predecesorul direct al culturii Vinča. Figurinele sunt mult mai rare: puține piese, adesea doar un tors în formă de coloană, fără chip, în timp ce formele zoomorfe și altarele cu patru picioare sunt mai frecvente. Acest contrast face ca nivelul Starčevo să fie esențial aici — fără el, plastica Vinča ar părea o continuare, nu o ruptură.',
    'culture.sta.desc': 'Cea mai timpurie cultură neolitică a Balcanilor centrali, parte a complexului Starčevo–Körös–Criș, care acoperă Serbia, Bazinul Panonic și vestul României. Așezările sunt puțin adânci și de scurtă durată; ceramica este pictată cu alb și culori închise (barbotină). Figurinele sunt puține și diferite tipologic de cele Vinča: în formă de coloană, fără chip modelat, cu partea posterioară puternic accentuată. Cele mai cunoscute obiecte ale acestei culturi nu sunt figurinele, ci altarele cu patru picioare și vasele zoomorfe.',

    'culture.lep.label': 'Lepenski Vir și cercul Porților de Fier',
    'culture.lep.span': '9500–5500 î.Hr.',
    'culture.lep.note': 'Proto-Lepenski Vir, Lepenski Vir I–III · Porțile de Fier, Serbia și România',
    'culture.lep.stat': 'Cercul Porților de Fier',
    'culture.lep.intro': 'Singurul nivel din acest catalog care nu este din lut ars. Sculptura de la Porțile de Fier este din gresie, monumentală, așezată în podeaua locuințelor lângă vatră și, aici, mai veche cu câteva secole decât ceramica. Este și singurul caz european în care o comunitate de vânători-culegători a produs sculptură în piatră într-un întreg lanț de așezări, înainte de agricultură.',
    'culture.lep.desc': 'O succesiune de așezări mezolitice și neolitice timpurii în defileul Porților de Fier, cunoscută din săpăturile lui Srejović din 1965–1970. Sculpturile sunt din bolovani de gresie de râu, de mărimea unui cap, așezate în podeaua caselor trapezoidale lângă o vatră rectangulară. Motivul este hibrid — un chip uman cu gură și ochi de pește — și este interpretat ca legat de Dunăre și de pescuit. Cronologic, precedă aproape tot restul din această bază de date: cele mai vechi niveluri ajung în mileniul al IX-lea î.Hr.',

    'culture.but.label': 'Cultura Butmir',
    'culture.but.span': '5100–4500 î.Hr.',
    'culture.but.note': 'Butmir I–III · Bosnia centrală, Neretva, Drina',
    'culture.but.stat': 'Cultura Butmir',
    'culture.but.intro': 'Ramura vestică a neoliticului balcanic, descoperită în 1893 lângă Sarajevo și prezentată lumii la congresul de arheologie din 1894. Plastica Butmir are un tip propriu: un cap cu nasul pronunțat și fără gură, un corp nedecorat și o suprafață lustruită până la luciu. Ceramica Butmir cu spirale se numără printre cele mai fine ceramici neolitice din Balcani.',
    'culture.but.desc': 'O cultură a Bosniei centrale, contemporană cu faza dezvoltată a culturii Vinča, cu centrul în câmpia Sarajevoului și în valea Bosnei. Radimský a săpat la Butmir în 1893; publicația lui Fiala și Hörnes a făcut-o una dintre primele culturi neolitice europene cunoscute pe plan internațional. Figurinele sunt numeroase și coerente tipologic: capete realiste cu nas puternic, adesea cu orbite adâncite, și suprafețe lustruite fără ornament incizat — un contrast clar cu Vinča.',

    'culture.ham.label': 'Hamangia',
    'culture.ham.span': '5250–4500 î.Hr.',
    'culture.ham.note': 'Hamangia I–IV · Dobrogea, România și Bulgaria',
    'culture.ham.stat': 'Cultura Hamangia',
    'culture.ham.intro': 'Cea mai mică familie din catalog, care adăpostește totuși cel mai cunoscut obiect individual al neoliticului european — „Gânditorul” de la Cernavodă. Hamangia este singura cultură din acest cerc în care figurinele au fost găsite în morminte și singura care realizează figuri masculine șezând. Este și singura cu plastică din marmură de tip egeean.',
    'culture.ham.desc': 'O cultură a Dobrogei, între Dunăre și Marea Neagră, cu o origine probabilă mai degrabă în cercul anatolian–egeean decât în cel balcanic. Necropola de la Cernavodă a dat „Gânditorul” și „Femeia șezând” — o pereche din același mormânt, devenită emblemă vizuală a neoliticului european. Spre deosebire de Vinča, plastica Hamangia este inventar funerar, statică și nedecorată, cu corpul redus la volume geometrice.',

    'culture.cuc.label': 'Cucuteni–Tripolie',
    'culture.cuc.span': '5050–3500 î.Hr.',
    'culture.cuc.note': 'Cucuteni A–B, Tripolie A–C · România, Republica Moldova, Ucraina',
    'culture.cuc.stat': 'Cucuteni–Tripolie',
    'culture.cuc.intro': 'Cea mai mare și mai longevivă cultură a cercului, cu așezări de până la 320 ha — cele mai mari din Europa înaintea orașelor. Plastica este mai stilizată decât la Vinča: corpul redus la romb și con, ornamentul tăiat în benzi regulate. Semnul ei distinctiv sunt grupurile de figurine găsite împreună, precum „Sfatul zeițelor” de la Poduri–Dealul Ghindaru, cu douăzeci și una de figurine și tronuri.',
    'culture.cuc.desc': 'O cultură eneolitică între Carpați și Nipru — Cucuteni în România, Tripolie în Ucraina. Celebră pentru ceramica pictată tricrom și pentru așezările uriașe (Talianki, Maidanetske, Nebelivka), incendiate periodic până la temelii — „orizontul locuințelor incendiate”. Figurinele sunt numeroase, puternic stilizate, cu ornament incizat în benzi regulate și adesea descoperite în grup, în vase sau lângă altarele casnice.',

    'culture.kar.label': 'Karanovo–Gumelnița–Kodjadermen',
    'culture.kar.span': '4700–3900 î.Hr.',
    'culture.kar.note': 'Karanovo V–VI, Gumelnița A–B · Bulgaria, sudul României',
    'culture.kar.stat': 'Karanovo–Gumelnița',
    'culture.kar.intro': 'Cultura tell-urilor din Balcanii de est și cea mai bogată în metal: necropola de la Varna a dat cel mai vechi aur prelucrat din lume. Plastica este diversă — de la idolii din os de tip „en violon”, prin figurile-plăcuță din aur, până la grupuri mari din lut precum „Familia” de la Hotnița. Aici figurinele părăsesc cel mai clar casa și ajung în morminte și depozite.',
    'culture.kar.desc': 'Un complex eneolitic al Balcanilor de est: Karanovo V–VI în Bulgaria, Gumelnița în sudul României, Kodjadermen în Dobrogea. Așezările sunt tell-uri — movile artificiale din straturi acumulate, înalte de câțiva metri. Cultura este cunoscută pentru cea mai timpurie prelucrare a aurului (Varna, cca 4600–4200 î.Hr.) și pentru o gamă tipologică largă a plasticii: figurine din lut, idoli-plăcuță din aur, idoli din os de tip „en violon” și descoperiri în grup în depozite.',

    'culture.vuc.label': 'Cultura Vučedol',
    'culture.vuc.span': '3000–2200 î.Hr.',
    'culture.vuc.note': 'Vučedol timpuriu–clasic–târziu · Slavonia, Srem, vestul Panoniei, Bosnia centrală, Alpii de est',
    'culture.vuc.stat': 'Cultura Vučedol',
    'culture.vuc.intro': 'Cel mai recent nivel din catalog și succesorul cercului Baden–Kostolac în Balcanii de vest. Plastica nu este de masă ca la Vinča: caracteristice sunt vasele de cult zoomorfe — celebrul „porumbel de la Vučedol” (mai probabil o potârniche) — apoi modelele de picior/încălțăminte și rarele figuri antropomorfe cu ornament incizat, încrustat cu alb. Fără ea nu s-ar vedea ce s-a întâmplat cu tradiția figurativă după sfârșitul cercurilor Vinča și Karanovo.',
    'culture.vuc.desc': 'O cultură a eneoliticului târziu din Balcanii de vest și de pe Dunărea mijlocie, cu situl eponim Vučedol, lângă Vukovar. A durat aproximativ între 3000 și 2200 î.Hr., cu un nucleu în estul Slavoniei și în Srem și o extindere în Ungaria, Slovenia, Bosnia și Golful Kotor. Este cunoscută pentru metalurgia avansată a cuprului, ceramica bogat încrustată și vasele de cult zoomorfe. Plastica antropomorfă este mai rară decât la Vinča, dar clară tipologic și bine documentată (Schmidt 1945; Dimitrijević; Durman).'
  };

  RO['about.unit'] =
    '<div class="callout"><strong>Ce se numără aici ca înregistrare.</strong> O înregistrare este un <em>sit</em>; ' +
    'obiectele individuale se află în interiorul lui. Motivul este practic și modelează întregul catalog: figurinele ' +
    'neoliticului european se numără cu zecile de mii, în timp ce fotografiile cu licență liberă sunt doar câteva ' +
    'sute. Dacă unitatea de înregistrare ar fi obiectul, harta ar arăta răspândirea fotografilor, nu a plasticii. ' +
    'De aceea un sit intră în baza de date cu o notă despre colecție, numărul publicat de figurine și bibliografie ' +
    'chiar și fără nicio imagine — în prezent, {bez} din {n} sunt astfel.</div>';

  RO['about.cultures_h'] = '<h2>Opt culturi și de ce stau împreună</h2>';
  RO['about.cultures_p'] =
    '<p>Catalogul este construit în jurul <strong>culturii Vinča</strong>, dar plastica Vinča nu poate fi citită ' +
    'izolat. Ceea ce o face specială se vede doar prin comparație: că figurina stă în casă și nu în mormânt devine ' +
    'clar față de Hamangia, unde stă în mormânt; că este din lut ars — față de Lepenski Vir, unde este din gresie; ' +
    'că este abundentă — față de Starčevo, unde aproape lipsește; că ornamentul este incizat și nu pictat — față de ' +
    'Cucuteni; că după sfârșitul cercului Vinča tradiția figurativă continuă în vasele de cult zoomorfe — față de ' +
    'Vučedol. De aceea predecesorii, vecinii și succesorii se află în baza de date, fiecare cu propria culoare pe hartă.</p>';

  RO['about.coords_h'] = '<h2>De unde provin coordonatele</h2>';
  RO['about.coords_p'] =
    '<p>Coordonatele nu au fost măsurate pe teren pentru acest proiect. Pentru siturile cu suprafață amenajată sau ' +
    'zonă de protecție marcată — Vinča–Belo Brdo, Lepenski Vir, Pločnik, Butmir, Karanovo — punctul este preluat de ' +
    'pe amplasamentul însuși și marcat drept <em>localizare sigură</em>. Pentru siturile cunoscute doar după numele ' +
    'satului și o mențiune în literatură, punctul este centrul acelei localități: <em>localizare aproximativă</em>. ' +
    'Pentru câteva situri distruse prin desecări, construcții sau inundarea lacului de acumulare după ridicarea ' +
    'barajului, a rămas doar o localizare descriptivă din raportul de săpătură: <em>localizare dedusă</em>.</p>';

  RO['about.djerdap'] =
    '<div class="callout"><strong>Porțile de Fier sunt un caz aparte.</strong> Construirea hidrocentralei Porțile ' +
    'de Fier I (Đerdap I) în 1969–1972 a ridicat nivelul Dunării atât de mult încât majoritatea așezărilor de tip ' +
    'Lepenski au fost inundate. Doar Lepenski Vir a fost mutat cu 30 m mai sus pe pantă și se află acum la o nouă ' +
    'altitudine; Vlasac, Padina și Hajdučka Vodenica sunt sub apă. Coordonatele din această bază de date indică ' +
    'pozițiile originale din planurile de săpătură, nu linia actuală a țărmului.</div>';

  RO['about.dating_h'] = '<h2>Datarea și limitele ei</h2>';
  RO['about.dating_p'] =
    '<p>Câmpurile <code>from</code> și <code>to</code> dau intervalul de durată al <em>sitului</em>, nu al unui ' +
    'obiect anume, în ani calibrați î.Hr. Acolo unde există o serie radiocarbon publicată (Vinča–Belo Brdo, ' +
    'Lepenski Vir, Okolište, Uivar), intervalul urmează acele date. Acolo unde datarea este doar tipologică, după ' +
    'ceramică, intervalul este cel al fazei — mai larg decât ar fi fost locuirea reală.</p>';

  RO['about.dating_note'] =
    '<div class="callout"><strong>De ce datele din literatură diferă cu secole.</strong> Lucrările mai vechi, ' +
    'inclusiv cele ale lui Vasić și Garašanin, folosesc ani radiocarbon necalibrați sau o datare pur tipologică ' +
    'prin paralele egeene și coboară în mod regulat Vinča până la 3000 î.Hr. Calibrarea scării radiocarbon în anii ' +
    '1960–1970 a împins întregul neolitic european în urmă cu aproximativ o mie de ani — și a răsturnat premisa ' +
    'școlii mai vechi că neoliticul balcanic depinde de Egeea și Anatolia. Acest catalog folosește consecvent ' +
    'date calibrate, așa că cifrele nu vor coincide cu literatura de dinainte de 1980.</div>';

  RO['about.types_h'] = '<h2>Tipologia obiectelor</h2>';
  RO['about.types_p'] =
    '<p>Împărțirea pe tipuri este intenționat grosieră, deoarece tipologiile detaliate diferă de la o cultură la ' +
    'alta și de la un cercetător la altul. Ceea ce separă această bază de date sunt categoriile de obiecte pe care ' +
    'literatura le distinge fără dispute serioase:</p>';

  RO['about.figurine_note'] =
    '<div class="callout"><strong>Ce nu este aici o „figurină”.</strong> Numărul publicat de figurine exclude ' +
    'greutățile de război de țesut, mosoarele, conurile simple și fragmentele cu funcție neclară, chiar dacă ' +
    'rapoartele mai vechi le enumeră adesea împreună cu plastica. Fragmentele publicate ca figurine sunt incluse — ' +
    'lucru important, deoarece cea mai mare parte a plasticii neolitice a fost găsită spartă, probabil intenționat.</div>';

  RO['about.images_h'] = '<h2>Imagini, autori și licențe</h2>';
  RO['about.images_p'] =
    '<p>O singură regulă, verificată automat la fiecare modificare a bazei de date: <strong>nicio imagine fără ' +
    'autor numit și licență</strong>. <code>tools/build-report.js</code> se oprește dacă un obiect are imagine, ' +
    'dar îi lipsesc <code>credit</code> și <code>license</code>, sau dacă licența nu este una dintre cheile ' +
    'enumerate. Imaginile sosesc pe trei căi:</p>';

  RO['about.images_li1'] =
    '<li><strong>Imagini libere de pe Wikimedia Commons și din alte arhive deschise.</strong> Baza de date ' +
    'păstrează doar numele fișierului; aplicația construiește din el atât URL-ul imaginii, cât și pagina ' +
    'fișierului, cu datele complete despre autor și licență. Un clic în galerie duce acolo.</li>';
  RO['about.images_li2'] =
    '<li><strong>Imagini locale adăugate de utilizator.</strong> Fișierele se pun în <code>img/&lt;site-id&gt;/</code>, ' +
    'autorul și licența în <code>IZVORI.txt</code> din același dosar, apoi <code>npm run images</code>. O imagine ' +
    'locală are prioritate față de una la distanță, astfel că aplicația funcționează și offline.</li>';
  RO['about.images_li3'] =
    '<li><strong>Doar linkul către sursă.</strong> Pentru obiectele a căror fotografie este protejată integral de ' +
    'drepturi de autor — majoritatea fotografiilor muzeale — fișa din galerie rămâne, dar fără imagine: descriere, ' +
    'dimensiuni, număr de inventar și un link către pagina muzeului. Ele nu sunt eliminate, altfel baza de date ar ' +
    'arăta doar ceea ce se întâmplă să fie liber.</li>';

  RO['about.museum_note'] =
    '<div class="callout"><strong>Despre fotografiile muzeale.</strong> Faptul că un obiect are șapte mii de ani ' +
    'nu face ca fotografia lui să fie liberă. Obiectul poate fi în domeniul public; fotografia este o operă cu ' +
    'propriul autor și propriul termen de protecție. De aceea aici nu se preia nicio fotografie muzeală fără ' +
    'temei, iar acolo unde nu există o imagine liberă stă un link către sursă — singura cale corectă prin care un ' +
    'catalog poate fi cuprinzător fără să-și însușească munca altora.</div>';

  RO['about.errors_h'] = '<h2>Erori sistematice pe care acest catalog le evită</h2>';
  RO['about.errors'] =
    '<ol>' +
    '<li><strong>O hartă a figurinelor nu este o hartă a răspândirii din trecut.</strong> Densitatea punctelor ' +
    'arată aici mai ales unde s-a săpat. Bazinele Dunării și Moravei sunt dense pentru că acolo s-au aflat ' +
    'institutele și marile campanii de salvare dinaintea construirii barajelor și drumurilor; zonele goale din ' +
    'vestul Serbiei și din interiorul Bosniei înseamnă de cele mai multe ori lipsa unor cercetări sistematice de ' +
    'suprafață, nu faptul că acolo nu a trăit nimeni.</li>' +
    '<li><strong>„Zeița-Mamă” ca răspuns gata făcut.</strong> Interpretarea fiecărei figurine feminine drept ' +
    'zeiță a fertilității, răspândită în secolul XX de Gimbutas și alții, nu mai este acceptată în domeniu ca ' +
    'explicație generală. Contraargumentele sunt concrete: o mare parte a plasticii Vinča este asexuată sau ' +
    'masculină, a fost găsită în gropi de gunoi și în umpluturile locuințelor, nu pe altare, și a fost spartă ' +
    'intenționat. Acest catalog consemnează ce s-a găsit și unde, nu ce a însemnat obiectul.</li>' +
    '<li><strong>Scrierea Vinča.</strong> Semnele incizate de la Turdaș, Tărtăria și Gradešnica există și sunt ' +
    'înregistrate ca <em>tăbliță cu semne</em>. Ceea ce nu există este dovada că ar fi scriere: nicio secvență ' +
    'repetată de lungime suficientă, niciun text bilingv, iar inventarul de semne nu se potrivește nici unui ' +
    'silabar, nici unui alfabet. Afirmația că ar fi mai vechi decât scrierea cuneiformă se sprijină pe o datare ' +
    'corectă și pe o premisă falsă — că un semn echivalează cu scrierea.</li>' +
    '<li><strong>Tăblițele de la Tărtăria și stratigrafia lor.</strong> Cel mai citat obiect al acestui cerc este ' +
    'și cel mai problematic: N. Vlassa a publicat tăblițele în 1961, dar poziția descoperirii nu a fost documentată ' +
    'prin fotografie sau plan, iar ele au fost găsite împreună cu obiecte de datări diferite. Colecția este ' +
    'înregistrată, cu o notă explicită, pentru că omiterea ei nu ar face-o mai puțin citată.</li>' +
    '<li><strong>Cifre din rapoartele mai vechi.</strong> Numărul figurinelor nu este comparabil de la o campanie ' +
    'la alta: la începutul secolului XX, Vasić a inventariat toată plastica împreună cu greutățile și mosoarele, ' +
    'în timp ce publicațiile moderne separă categoriile. De aceea câmpul pentru dimensiunea colecției este ' +
    '<em>aproximativ</em> și servește comparării ordinului de mărime, nu unui recensământ.</li>' +
    '<li><strong>Atribuirea culturală după un singur ciob.</strong> Un sit cu trei fragmente de ceramică Vinča nu ' +
    'este o așezare Vinča. Acolo unde apartenența este disputată, acest lucru apare în nota despre colecție, în loc ' +
    'să fie trecut sub tăcere de dragul unei hărți mai ordonate.</li>' +
    '</ol>';

  RO['about.lit_h'] = '<h2>Bibliografia care stă la baza întregii baze de date</h2>';
  RO['about.lit_p'] =
    '<p>Pe lângă sursele indicate la fiecare sit, aceste lucrări susțin împărțirea pe culturi, cronologia și ' +
    'tipologia:</p>';

  RO['about.limits_h'] = '<h2>Limitări</h2>';
  RO['about.limits_p'] =
    '<p>Acesta este un instrument de cercetare, nu un catalog științific definitiv. Numărul figurinelor pe sit este ' +
    'aproximativ și preluat din rapoarte publicate ale căror criterii nu sunt comparabile între ele. Atribuirea ' +
    'obiectelor unei faze din cadrul unei culturi urmează publicația și nu a fost verificată independent. Câteva ' +
    'situri sunt cunoscute doar din cercetări de suprafață, iar apartenența lor culturală este probabilă, nu ' +
    'dovedită — acest lucru apare în nota despre colecție. Fiecare intrare trebuie verificată în literatura primară ' +
    'citată înainte de a fi folosită în scop științific.</p>';

  window.VINCA_I18N.registerDict('ro', RO);
  /* i18n.js start() može da se desi pre ovog fajla — ponovo primeni sačuvani strani jezik. */
  if (window.VINCA_I18N.isForeign && window.VINCA_I18N.isForeign() && window.VINCA_I18N.tekući() === 'ro') {
    window.VINCA_I18N.setLang('ro', false);
  }
})();
