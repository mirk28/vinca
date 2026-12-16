/* JEZIK — rečnik za hu (magyar). Puni paritet sa EN skupom ključeva iz js/i18n.js. */
(function () {
  'use strict';
  if (!window.VINCA_I18N || !window.VINCA_I18N.registerDict) return;

  var HU = {
    'doc.title': 'Vinča — az európai civilizáció gyökerei',
    'doc.description': 'A Balkán újkőkori lelőhelyeinek interaktív térképe és katalógusa antropomorf és zoomorf plasztikával: Vinča-kultúra, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni és Karanovo–Gumelnița, tárgyfotókkal és forrásokkal.',
    'brand.title': 'Vinča — az európai civilizáció gyökerei',
    'brand.slogan': 'A Balkán újkőkori lelőhelyei — ',
    'brand.home': 'Kezdőlap',
    'tab.map': 'Térkép',
    'tab.gallery': 'Galéria',
    'tab.table': 'Táblázatok',
    'tab.stats': 'Statisztika',
    'tab.about': 'Módszertan',
    'stats.intro': 'A diagramok a bal oldali sáv aktuális szűrőit követik — ugyanazt a kört mutatják, mint a térkép, a galéria és a táblázatok.',
    'stats.empty': 'Egyetlen lelőhely sem felel meg a szűrőknek.',
    'stats.k.sites': 'lelőhely',
    'stats.k.finds': 'lelet a katalógusban',
    'stats.k.nfig': 'publikált lelet (Σ)',
    'stats.k.images': 'szabad kép',
    'stats.k.countries': 'ország',
    'stats.k.museums': 'múzeum',
    'stats.chart.sites_culture': 'Lelőhelyek kultúrák szerint',
    'stats.chart.sites_country': 'Lelőhelyek országok szerint',
    'stats.chart.rs_ro_gap': 'Szerbia és Románia — lelőhelyek ≫ leletek ≈',
    'stats.chart.sr_docs': 'Szerbia — dokumentált leletekkel bíró és lelet nélküli lelőhelyek',
    'stats.srdocs.with': 'Dokumentált leletekkel',
    'stats.srdocs.without': 'Nincs dokumentált lelet (gyakran feltáratlan)',
    'stats.note.sr_docs': '„Dokumentált” = publikált gyűjteményméret (Σ) vagy legalább egy katalógustárgy. A nulla nem azt jelenti, hogy a helyszínen nincsenek leletek — többnyire csak azt, hogy semmit sem kutattak vagy publikáltak.',
    'stats.chart.nfig_culture': 'Publikált leletek (Σ) kultúrák szerint',
    'stats.chart.finds_type': 'Katalógusleletek típus szerint',
    'stats.chart.sitetype': 'Lelőhelytípus',
    'stats.chart.images': 'Képi lefedettség (lelőhelyek)',
    'stats.chart.conf': 'A helymeghatározás megbízhatósága',
    'stats.chart.chrono': 'Időrendi megtelepedés (évszázadonként)',
    'stats.chart.cul_country': 'Kultúra × ország (lelőhelyek)',
    'stats.chart.museums': 'A leggyakoribb múzeumok (lelőhelyek)',
    'stats.chart.density': 'Katalógussűrűség (lelet lelőhelyenként)',
    'stats.chart.artefacts_cov': 'Publikált és publikálatlan — a leletek lefedettsége',
    'stats.cov.unpublished': 'Publikálatlan (raktárak)',
    'stats.cov.published': 'Publikált (a katalógusban)',
    'stats.cov.tip_official': 'Σ publikált (hivatalos)',
    'stats.cov.tip_published': 'a katalógusban',
    'stats.rsro.sites': 'Lelőhelyek',
    'stats.rsro.nfig': 'Σ lelet (publikált)',
    'stats.note.nfig': 'A Σ = 0 azt jelenti, hogy a gyűjtemény mérete publikálatlan, nem azt, hogy nincsenek leletek.',
    'stats.note.artefacts_cov': 'A publikált leletek Σ összegének két, egymást kizáró szelete: publikálatlan (a maradék a raktárakban / a katalóguson kívül) és publikált (katalógustárgyak — szobrocskák, fedők, ékszerek, edények és a többi).',
    'stats.note.rs_ro_gap': 'Két tengely: bal oldalon a lelőhelyek (arany), jobb oldalon a Σ leletek (kék). Közös skálán eltűnne a lelőhelyek közötti különbség, mert a leletszámok számszerűen nagyobbak.',
    'stats.analysis.artefacts_cov': 'Az adatok a hozzáférés szélsőséges aszimmetriáját mutatják: a hivatalosan ismert leletállomány mintegy {pct}%-a hiányzik a nyilvános katalógusból, és a rendelkezésre álló mutatók szerint múzeumi raktárakban marad. Lefedettségi arányként olvasva a katalógus az ismert állománynak csak vékony szélét írja le. Ez a minta nem technikai lábjegyzet — rendszerszintű szakadék a dokumentált örökség és aközött, ami a nyilvánosság számára ténylegesen elérhető, és ennek bolygónyi léptékben vannak következményei a kutatásra, az oktatásra és a kulturális demokráciára.',
    'stats.analysis.rs_ro_gap': 'Szerbia mintegy {sitesRatio}× több lelőhelyet tart nyilván, mint Románia ({sitesRs}, illetve {sitesRo}), a publikált leletek összesített száma mégis ugyanabba a nagyságrendbe esik — {nfigRs}, illetve {nfigRo}. A lelőhelyenkénti publikációs sűrűség ezért erősen eltér: Szerbiában ~{densRs}, Romániában ~{densRo} (szorzó ~{densRatio}×). Ez a dokumentáltság egyenlőtlenségének egyértelmű jele, nem feltétlenül az eltérő régészeti potenciálé.',
    'stats.analysis.sr_docs': 'A {total} szerbiai lelőhely közül {without} ({pctZero}%) esetében sem publikált gyűjteményméret, sem katalógustárgy nincs — ezek többnyire terepbejárásból vagy helységnévtárakból ismert pontok, amelyeket sosem tártak fel rendszeresen. Csak {withDocs} ({pctDocs}%) tartozik a dokumentált körbe. Ez részben enyhíti a Romániával való ellentétet: Szerbia a térképi pontok számában „nyer”, de e pontok jelentős részéhez még nem tartozik dokumentált leletegyüttes — így az összes lelőhelyre számított sűrűség eltúlozza a publikációs hiányt.',
    'stats.note.chrono': 'Minden évszázadnál azokat a lelőhelyeket számoljuk, amelyek [kezdet, vég] időtartama átfedi az adott évszázadot.',
    'stats.note.filters': 'Részhalmazok összevetéséhez módosítsa a szűrőket (pl. egy kultúra egy országban).',
    'stats.img.free': 'szabad képpel',
    'stats.img.link': 'csak hivatkozás / nincs szabad kép',
    'stats.img.none': 'nincs katalóguslelet',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'egyéb',
    'stats.axis.sites': 'lelőhely',
    'stats.axis.finds': 'lelet',
    'stats.axis.nfig': 'lelet',
    'stats.axis.bce': 'évszázad (Kr. e.)',
    'lang.aria': 'Nyelv és írás',
    'script.aria': 'Írás',
    'aria.filters': 'Szűrők és keresés',
    'aria.close_filters': 'Szűrők bezárása',
    'aria.close': 'Bezárás',
    'aria.close_image': 'Kép bezárása',
    'aria.range_from': 'Kezdete (Kr. e.)',
    'aria.range_to': 'Vége (Kr. e.)',
    'filter.heading': 'Szűrők',
    'filter.search': 'Keresés',
    'filter.search_ph': 'lelőhely, tárgy, múzeum, szakirodalom…',
    'filter.culture': 'Kultúra',
    'filter.countries': 'Mai országok',
    'filter.chrono': 'Kronológia (Kr. e. évek)',
    'filter.chrono_note': 'Egy lelőhely akkor szerepel, ha keltezése bármilyen mértékben átfedi a kiválasztott időszakot. A csúszka határai a többi szűrőhöz igazodnak.',
    'filter.findtype': 'Tárgytípus',
    'filter.only_img': 'csak képpel rendelkező lelőhelyek',
    'filter.sitetype': 'Lelőhelytípus',
    'filter.museum': 'Múzeum és gyűjtemény',
    'filter.show_museums': 'múzeumok megjelenítése a térképen',
    'filter.basemap': 'Alaptérkép',
    'filter.export': 'A szűrt halmaz exportálása',
    'filter.all': 'mind',
    'filter.apply': 'Találatok megjelenítése',
    'filter.apply_n': '<b>{n}</b> lelőhely megjelenítése',
    'basemap.dark_historic': 'Sötét történeti (OpenFreeMap)',
    'basemap.light_historic': 'Világos történeti (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Világos (OpenFreeMap Positron)',
    'basemap.dark': 'Sötét (OpenFreeMap Dark)',
    'filter.hillshade': 'domborzat (árnyékolás)',
    'map.stack': '{n} ugyanazon a ponton',
    'map.stack_hint': '{n} ugyanazon a ponton — kattintson a listáért',
    'map.failed': 'A térképet nem sikerült betölteni. Ellenőrizze a kapcsolatot, és töltse újra az oldalt.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Topográfiai (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} lelőhely &nbsp;·&nbsp; <b>{finds}</b> tárgy &nbsp;·&nbsp; <b>{images}</b> kép &nbsp;·&nbsp; <b>{museums}</b> múzeum',
    'results.sites': 'lelőhely',
    'results.finds': 'tárgy',
    'results.images': 'kép',
    'results.museums': 'múzeum',
    'results.tip.sites': 'Lelőhelyek megjelenítése vagy elrejtése a térképen',
    'results.tip.finds': 'Csak katalógustárgyakkal rendelkező lelőhelyek',
    'results.tip.images': 'Csak képpel rendelkező lelőhelyek',
    'results.tip.museums': 'Múzeumok megjelenítése vagy elrejtése a térképen',
    'range.full': 'teljes időszak: ',
    'range.partial': 'kezdet–vég: ',
    'bce': 'Kr. e. {a}–{b}',
    'legend.title': 'Jelmagyarázat — kultúra',
    'legend.hollow': 'üres jelölő = a szobrocskák száma publikálatlan',
    'legend.museums': 'múzeum / gyűjtemény (épület)',
    'legend.note': 'A jelölő alakja a lelőhely típusát, mérete a szobrocskagyűjtemény nagyságát mutatja. Gyors áttekintéshez vigye fölé az egeret, a tárgyakért és forrásokért kattintson.',
    'museum.tip.sites': 'Lelőhelyek a katalógusban: ',
    'museum.tip.nfig': 'Szobrocskák (kb.): ',
    'museum.tip.finds': 'A katalógusban (egyedileg): ',
    'museum.tip.cta': 'kattintás — a gyűjtemény megjelenítése és a lelőhelyek szűrése',
    'tip.duration': 'Időtartam: ',
    'tip.finds': 'Tárgyak a katalógusban: ',
    'tip.with_image': ' · képpel: ',
    'tip.cta': 'kattintson a gyűjteményi jegyzetért, a tárgyakért és a forrásokért',
    'detail.finds': 'Katalógustárgyak ({n})',
    'detail.collection': 'Szobrocskagyűjtemény és leletkörnyezet',
    'detail.culture': 'Kultúra és fázis',
    'detail.duration': 'Időtartam',
    'detail.sitetype': 'Lelőhelytípus',
    'detail.location': 'Elhelyezkedés',
    'detail.coords': 'Koordináták',
    'detail.digs': 'Ásatások',
    'detail.museum': 'Őrzési hely',
    'detail.museum_badge': 'múzeum / gyűjtemény',
    'detail.museum_sites': 'Lelőhelyek a katalógusban ({n})',
    'detail.museum_sites_n': '{n} lelőhely',
    'detail.museum_finds_n': '{n} a katalógusban',
    'detail.museum_nfig_n': '≈ {n} szobrocska',
    'detail.museum_nfig_note': 'Az itt őrzött lelőhelyek publikált leltárai alapján becsült gyűjteményméret: <b>{n}</b> szobrocska — beleértve az egyedi katalógustételként nem szereplő tárgyakat is.',
    'detail.museum_by_culture': 'Kultúrák szerint',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} képpel',
    'detail.museum_finds_empty': 'Ehhez a múzeumhoz nincs egyedi katalógustárgy.',
    'detail.nfig': 'A gyűjtemény mérete',
    'detail.nfig_n': '<b>{n}</b> szobrocska (hozzávetőleg, publikált anyag alapján)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">a szám publikálatlan</em>',
    'detail.sources': 'Források és szakirodalom',
    'detail.image_sources': 'Képforrások',
    'detail.wiki': 'Wikipédia',
    'gal.title': 'Tárgygaléria',
    'gal.count': '{n} tárgy · {images} képpel',
    'gal.note': 'Az éppen szűrt lelőhelyek tárgyainak előnézete. A szabad (CC) fényképre kattintva az ezen az oldalon nyílik meg. Beágyazott kép nélküli, védett tételek: a kattintás a külső forrást nyitja meg (múzeum vagy megadott hivatkozás). Ugyanaz a kép több rekordból csak egyszer jelenik meg; a további források a lelőhely paneljén szerepelnek. A „csak képpel rendelkező lelőhelyek” szűrő eltávolítja a szabad fénykép nélküli lelőhelyeket.',
    'gal.empty': 'Egyetlen tárgy sem felel meg a szűrőknek.',
    'gal.noimg': 'nincs szabad kép',
    'gal.open_source': 'kattintás → forrásoldal',
    'gal.photo': 'fotó: ',
    'gal.protected': 'a fénykép védett — lásd a forrást',
    'gal.ext.title': 'Külső források',
    'gal.ext.count': '{n} beágyazott hivatkozás',
    'gal.ext.note': 'Hivatalos beágyazások (Pinterest, Instagram, YouTube). A tartalom a platformon marad — semmi sem töltődik le. A beágyazások csak akkor töltődnek be, amikor a látható területre görgeti őket.',
    'gal.ext.lazy_hint': 'görgetéskor töltődik be',
    'gal.ext.hosted': 'beágyazva a platformról',
    'gal.ext.open_source': 'megnyitás a platformon',
    'gal.ext.open_pinterest': 'Pin megnyitása a Pinteresten',
    'gal.ext.open_instagram': 'Megnyitás az Instagramon',
    'gal.ext.open_link': 'Forrás megnyitása',
    'find.protected': 'védett — lásd a forrást',
    'lightbox.foto': 'Fotó: ',
    'lightbox.license': ' · licenc: ',
    'lightbox.source': 'forrásoldal',
    'lightbox.height': 'magasság: {h} cm',
    'table.sites_n': '{n} lelőhely',
    'table.sites_meta': '{n} lelőhely · {span} · {note}',
    'table.th.site': 'Lelőhely',
    'table.th.phase': 'Fázis',
    'table.th.duration': 'Időtartam',
    'table.th.type': 'Típus',
    'table.th.region': 'Régió',
    'table.th.coords': 'Koordináták',
    'table.th.nfig': 'Szobrocskák',
    'table.th.museum': 'Gyűjtemény és múzeum',
    'table.in_catalog': '{n} a katalógusban',
    'table.empty': 'Egyetlen lelőhely sem felel meg a szűrőknek.',
    'about.h.scope': 'A katalógus terjedelme, módszere és korlátai',
    'about.k.sites': 'lelőhely',
    'about.k.finds': 'katalógustárgy',
    'about.k.images': 'kép a galériában',
    'about.k.nfig': 'publikált szobrocska összesen',
    'about.k.countries': 'ország és terület',
    'about.k.museums': 'múzeum és gyűjtemény',
    'about.k.tels': 'tell',
    'about.k.necropoleis': 'temető',
    'about.th.culture': 'Kultúra',
    'about.th.duration': 'Időtartam',
    'about.th.sites': 'Lelőhelyek',
    'about.th.space': 'Régió',
    'about.findtypes_on': ' — {n} lelőhelyen az adatbázisban',

    'sitetype.naselje.short': 'település',
    'sitetype.naselje.label': 'Település (sík, egy- vagy többrétegű)',
    'sitetype.tel.short': 'tell',
    'sitetype.tel.label': 'Tell — egymásra rakódott rétegekből álló település',
    'sitetype.nekropola.short': 'temető',
    'sitetype.nekropola.label': 'Temető (nekropolisz)',
    'sitetype.pecina.short': 'barlang',
    'sitetype.pecina.label': 'Barlang vagy sziklaeresz',
    'sitetype.svetiliste.short': 'szentély',
    'sitetype.svetiliste.label': 'Szentély vagy kultuszhely',
    'sitetype.ostava.short': 'depó',
    'sitetype.ostava.label': 'Depólelet vagy szórványlelet',
    'sitetype.zbirka.short': 'gyűjtemény',
    'sitetype.zbirka.label': 'Múzeumi gyűjtemény dokumentált lelőhely nélkül',

    'findtype.antropomorfna': 'Antropomorf szobrocska',
    'findtype.zoomorfna': 'Zoomorf szobrocska',
    'findtype.prosopomorfna': 'Prosopomorf (arcos) fedő vagy maszk',
    'findtype.hibridna': 'Hibrid alak (ember–állat, ember–hal)',
    'findtype.model-kuce': 'Ház- vagy szentélymodell',
    'findtype.zrtvenik': 'Oltár, áldozati asztalka vagy kultikus edény',
    'findtype.pintadera': 'Pintadera vagy pecsétnyomó',
    'findtype.plocica': 'Táblácska vagy jelekkel ellátott tárgy',
    'findtype.nakit': 'Ékszerek, csüngők és lemezidolok',
    'findtype.posuda': 'Edény, pohár vagy amfora',
    'findtype.orudje': 'Eszközök és fegyverek (kő, csont, agancs)',
    'findtype.grob': 'Sír mellékletekkel (ásatási dokumentáció)',
    'findtype.vitrina': 'Vitrin vagy tárgycsoport',
    'findtype.ostaci': 'Állatmaradványok és nyersanyag',

    'conf.visoka': 'biztos helymeghatározás',
    'conf.srednja': 'hozzávetőleges helymeghatározás',
    'conf.niska': 'kikövetkeztetett helymeghatározás',

    'nfig.0': 'a méret publikálatlan',
    'nfig.9': '1–9 szobrocska',
    'nfig.49': '10–49 szobrocska',
    'nfig.199': '50–199 szobrocska',
    'nfig.inf': '200 vagy több',

    'country.Srbija': 'Szerbia',
    'country.Rumunija': 'Románia',
    'country.Bugarska': 'Bulgária',
    'country.Bosna i Hercegovina': 'Bosznia-Hercegovina',
    'country.Ukrajina': 'Ukrajna',
    'country.Mađarska': 'Magyarország',
    'country.Moldavija': 'Moldova',
    'country.Severna Makedonija': 'Észak-Macedónia',
    'country.Hrvatska': 'Horvátország',
    'country.Crna Gora': 'Montenegró',
    'country.Slovenija': 'Szlovénia',
    'country.Austrija': 'Ausztria',
    'country.Sjedinjene Države': 'Egyesült Államok',
    'country.Kosovo': 'Koszovó',

    'culture.vin.label': 'Vinča-kultúra',
    'culture.vin.span': 'Kr. e. 5400–4500',
    'culture.vin.note': 'Vinča A–D · Szerbia, Bánság, Erdély, Koszovó, Észak-Macedónia északi része, Kelet-Bosznia',
    'culture.vin.stat': 'Vinča-kultúra',
    'culture.vin.intro': 'A katalógus magja. A Vinča-kultúra az európai neolitikum legnagyobb antropomorfszobrocska-előállítója: a szobrocskák minden feltárt településen előkerülnek, házakban és nem sírokban, és ezres nagyságrendben ismertek. Mellettük két, máshol szinte ismeretlen forma jelenik meg — az arcos, prosopomorf fedők és a bekarcolt jelekkel ellátott táblácskák Turdaşból (Tordos) és Tărtăriából (Alsótatárlaka).',
    'culture.vin.desc': 'A Balkán legnagyobb újkőkori kultúrája és az európai neolitikum legnagyobb szobrocska-előállítója. Mintegy kilenc évszázadig élt, magterülete a Duna és a Morava medencéje volt, kiterjedése Erdélytől a Szkopjei-medencéig ért. Plasztikája szinte kizárólag háztartási lelet, égetett agyagból, maszkszerű arccal és bekarcolt díszítéssel, amely valószínűleg viseletet és ékszereket ábrázol. Vinča–Belo Brdo ma is a délkelet-európai neolitikum fő rétegtani mércéje: kilenc méter kultúrréteg, amelyet Vasić 1908-tól tárt fel.',

    'culture.sta.label': 'Starčevo–Körös–Criș',
    'culture.sta.span': 'Kr. e. 6200–5300',
    'culture.sta.note': 'Starčevo I–IV · Szerbia, Vajdaság, Magyarország, Románia, Bosznia',
    'culture.sta.stat': 'Starčevo-kultúra',
    'culture.sta.intro': 'A Balkán első neolitikuma és a Vinča-kultúra közvetlen előzménye. Szobrocskák jóval ritkábban fordulnak elő: kevés darab, gyakran csak arc nélküli, oszlopszerű törzs, a zoomorf formák és a négylábú oltárok viszont gyakoribbak. Ez az ellentét teszi itt nélkülözhetetlenné a Starčevo-réteget — nélküle a vinčai plasztika folytatásnak tűnne, nem törésnek.',
    'culture.sta.desc': 'A Közép-Balkán legkorábbi újkőkori kultúrája, a Starčevo–Körös–Criș-komplexum része, amely Szerbiát, a Kárpát-medencét és Nyugat-Romániát foglalta magában. A települések sekélyek és rövid életűek; a kerámia fehérrel és sötéttel festett (barbotin). A szobrocskák kevés számúak, és tipológiailag eltérnek a vinčaiaktól: oszlop alakúak, megmintázott arc nélkül, erősen hangsúlyozott farral. A kultúra legismertebb tárgyai nem a szobrocskák, hanem a négylábú oltárok és a zoomorf edények.',

    'culture.lep.label': 'Lepenski Vir és a Vaskapu köre',
    'culture.lep.span': 'Kr. e. 9500–5500',
    'culture.lep.note': 'Proto-Lepenski Vir, Lepenski Vir I–III · Vaskapu, Szerbia és Románia',
    'culture.lep.stat': 'A Vaskapu köre',
    'culture.lep.intro': 'A katalógus egyetlen rétege, amely nem égetett agyagból készült. A Vaskapu szobrászata homokkőből való, monumentális, a házak padlójába, a tűzhely mellé illesztették, és itt több évszázaddal idősebb a kerámiánál. Egyben az egyetlen európai példa arra, hogy egy vadászó-gyűjtögető közösség a földművelés előtt egy egész településláncon át kőszobrokat hozott létre.',
    'culture.lep.desc': 'Mezolitikus–kora neolitikus településsor a Vaskapu-szorosban, Srejović 1965–1970 közötti ásatásai nyomán. A szobrok folyami homokkőkavicsokból készültek, fej nagyságúak, és a trapéz alaprajzú házak padlójába illesztették őket, egy téglalap alakú tűzhely mellé. A motívum hibrid — emberi arc halszerű szájjal és szemekkel —, és a Dunához és a halászathoz kapcsolódónak tartják. Időrendben szinte minden mást megelőz ebben az adatbázisban: a legkorábbi rétegek a Kr. e. 9. évezredig nyúlnak vissza.',

    'culture.but.label': 'Butmir-kultúra',
    'culture.but.span': 'Kr. e. 5100–4500',
    'culture.but.note': 'Butmir I–III · Közép-Bosznia, Neretva, Drina',
    'culture.but.stat': 'Butmir-kultúra',
    'culture.but.intro': 'A balkáni neolitikum nyugati ága, amelyet 1893-ban fedeztek fel Szarajevó mellett, és az 1894-es régészeti kongresszuson mutattak be a világnak. A butmiri plasztikának saját típusa van: hangsúlyos orrú, száj nélküli fej, díszítetlen test és fényesre csiszolt felület. A butmiri spirálmintás kerámia a balkáni újkőkori kerámia legfinomabb darabjai közé tartozik.',
    'culture.but.desc': 'Közép-boszniai kultúra, a fejlett Vinča-kultúrával egykorú, központja a Szarajevói-mező és a Bosna völgye. Butmirt Radimský tárta fel 1893-ban; Fiala és Hörnes publikációja révén Európa egyik első nemzetközileg ismert újkőkori kultúrája lett. A szobrocskák számosak és tipológiailag egységesek: realisztikus fejek erős orral, gyakran szemüregekkel, és bekarcolt díszítés nélküli, csiszolt felületek — éles ellentétben a vinčai plasztikával.',

    'culture.ham.label': 'Hamangia',
    'culture.ham.span': 'Kr. e. 5250–4500',
    'culture.ham.note': 'Hamangia I–IV · Dobrudzsa, Románia és Bulgária',
    'culture.ham.stat': 'Hamangia-kultúra',
    'culture.ham.intro': 'A katalógus legkisebb családja, mégis ehhez tartozik az európai neolitikum legismertebb egyedi tárgya — a cernavodăi „Gondolkodó”. A Hamangia-kultúra az egyetlen ebben a körben, amelynél sírokban találtak szobrocskákat, és az egyetlen, amely ülő férfialakokat készít. Égei típusú márványplasztikája is csak neki van.',
    'culture.ham.desc': 'Dobrudzsai kultúra a Duna és a Fekete-tenger között, amelynek eredete valószínűleg inkább az anatóliai–égei, mint a balkáni körben keresendő. A cernavodăi temetőből került elő a „Gondolkodó” és az „Ülő nő” — egy ugyanabból a sírból származó pár, amely az európai neolitikum vizuális jelképévé vált. A vinčaival ellentétben a Hamangia-plasztika sírmelléklet, statikus és díszítetlen, a test geometrikus tömegekre egyszerűsödik.',

    'culture.cuc.label': 'Cucuteni–Tripolje',
    'culture.cuc.span': 'Kr. e. 5050–3500',
    'culture.cuc.note': 'Cucuteni A–B, Tripolje A–C · Románia, Moldova, Ukrajna',
    'culture.cuc.stat': 'Cucuteni–Tripolje',
    'culture.cuc.intro': 'A kör legnagyobb és leghosszabb életű kultúrája, akár 320 hektáros településekkel — ezek voltak Európa legnagyobb települései a városok előtt. Plasztikája stilizáltabb a vinčainál: a test rombusszá és kúppá egyszerűsödik, a díszítés szabályos sávokban bekarcolt. Jellegzetességei az együtt előkerült szobrocskacsoportok, például a Poduri–Dealul Ghindaru-i „Istennők tanácsa” huszonegy alakkal és trónusokkal.',
    'culture.cuc.desc': 'Rézkori kultúra a Kárpátok és a Dnyeper között — Romániában Cucuteni, Ukrajnában Tripolje néven. Híres háromszínű festett kerámiájáról és óriási településeiről (Talianki, Maidanetske, Nebelivka), amelyeket időről időre porig égettek — ez az „égetett házak horizontja”. A szobrocskák számosak, erősen stilizáltak, szabályos sávokban bekarcolt díszítéssel, és gyakran csoportosan kerülnek elő edényekben vagy házi oltárok mellett.',

    'culture.kar.label': 'Karanovo–Gumelnița–Kodžadermen',
    'culture.kar.span': 'Kr. e. 4700–3900',
    'culture.kar.note': 'Karanovo V–VI, Gumelnița A–B · Bulgária, Dél-Románia',
    'culture.kar.stat': 'Karanovo–Gumelnița',
    'culture.kar.intro': 'A Kelet-Balkán tellkultúrája és a fémekben leggazdagabb: a várnai temetőből került elő a világ legkorábbi megmunkált aranya. Plasztikája sokféle — a csontból készült „en violon” (hegedű alakú) idoloktól az aranylemez figurákon át az olyan nagy agyagcsoportokig, mint a hotnicai „Család”. Itt hagyják el a szobrocskák a legvilágosabban a házat, és kerülnek sírokba és depókba.',
    'culture.kar.desc': 'A Kelet-Balkán rézkori komplexuma: Karanovo V–VI Bulgáriában, Gumelnița Dél-Romániában, Kodžadermen Dobrudzsában. A települések tellek — egymásra rakódott rétegekből álló, több méter magas mesterséges dombok. A kultúra a legkorábbi aranymegmunkálásról (Várna, Kr. e. kb. 4600–4200) és a plasztika széles tipológiai skálájáról ismert: agyagszobrocskák, aranylemez idolok, csontból készült „en violon” idolok és depókban talált csoportleletek.',

    'culture.vuc.label': 'Vučedoli kultúra',
    'culture.vuc.span': 'Kr. e. 3000–2200',
    'culture.vuc.note': 'Korai–klasszikus–késői Vučedol · Szlavónia, Szerémség, Nyugat-Pannónia, Közép-Bosznia, Keleti-Alpok',
    'culture.vuc.stat': 'Vučedoli kultúra',
    'culture.vuc.intro': 'A katalógus legfiatalabb rétege, a badeni–kostolaci kör utódja a Nyugat-Balkánon. Plasztikája nem tömeges, mint a vinčai: jellegzetesek a zoomorf kultikus edények — a híres „vučedoli galamb” (valószínűbben fogolymadár) —, továbbá láb- és lábbelimodellek, valamint ritka antropomorf alakok bekarcolt, fehér berakású díszítéssel. Nélküle nem látszana, mi történt a figurális hagyománnyal a vinčai és a karanovói kör vége után.',
    'culture.vuc.desc': 'Késő rézkori kultúra a Nyugat-Balkánon és a Közép-Duna-vidéken, névadó lelőhelye a Vukovar melletti Vučedol. Nagyjából Kr. e. 3000 és 2200 között élt, magterülete Kelet-Szlavónia és a Szerémség volt, kiterjedése elért Magyarországra, Szlovéniába, Boszniába és a Kotori-öbölig. Fejlett rézmetallurgiájáról, gazdag berakásos kerámiájáról és zoomorf kultikus edényeiről ismert. Antropomorf plasztikája ritkább, mint a vinčai, de tipológiailag világos és jól dokumentált (Schmidt 1945; Dimitrijević; Durman).'
  };

  HU['about.unit'] =
    '<div class="callout"><strong>Mi számít itt egy rekordnak.</strong> Egy rekord egy <em>lelőhely</em>; ' +
    'az egyes tárgyak ezen belül szerepelnek. Ennek gyakorlati oka van, és ez az egész katalógust meghatározza: ' +
    'az európai neolitikum szobrocskái több tízezres nagyságrendűek, a szabad licencű fényképek viszont csak néhány ' +
    'százat tesznek ki. Ha a tárgy lenne a rekord egysége, a térkép a fényképészek eloszlását mutatná, nem a ' +
    'plasztikáét. Ezért egy lelőhely gyűjteményi jegyzettel, publikált szobrocskaszámmal és szakirodalommal akkor ' +
    'is bekerül az adatbázisba, ha egyetlen kép sincs róla — jelenleg {n} lelőhelyből {bez} ilyen.</div>';

  HU['about.cultures_h'] = '<h2>Nyolc kultúra, és miért szerepelnek együtt</h2>';
  HU['about.cultures_p'] =
    '<p>A katalógus a <strong>Vinča-kultúra</strong> köré épül, a vinčai plasztika azonban önmagában nem ' +
    'értelmezhető. Sajátosságai csak összevetésben látszanak: hogy a szobrocska a házban és nem a sírban áll, az a ' +
    'Hamangia-kultúrával szemben világos, ahol a sírban áll; hogy égetett agyagból készült, az Lepenski Virrel ' +
    'szemben, ahol homokkőből; hogy bőségesen van belőle, a Starčevo-kultúrával szemben, ahol szinte nincs; hogy ' +
    'a díszítés bekarcolt és nem festett, a Cucuteni-kultúrával szemben; hogy a figurális hagyomány a vinčai kör ' +
    'vége után zoomorf kultikus edényekben él tovább, a vučedoli kultúrával szemben. Ezért az előzmények, a ' +
    'szomszédok és az utódok is szerepelnek az adatbázisban, mindegyik saját térképi színnel.</p>';

  HU['about.coords_h'] = '<h2>Honnan származnak a koordináták</h2>';
  HU['about.coords_p'] =
    '<p>A koordinátákat ehhez a projekthez nem mérték be a terepen. A kezelt területtel vagy kijelölt védőövezettel ' +
    'rendelkező lelőhelyeknél — Vinča–Belo Brdo, Lepenski Vir, Pločnik, Butmir, Karanovo — a pont magáról a ' +
    'helyszínről származik, és <em>biztos helymeghatározás</em> jelöléssel szerepel. A csak a falu nevéről és egy ' +
    'szakirodalmi említésből ismert lelőhelyeknél a pont az adott település középpontja: <em>hozzávetőleges ' +
    'helymeghatározás</em>. Néhány lelőhelynél, amelyet lecsapolás, beépítés vagy egy gát megépítése utáni ' +
    'víztározó-elárasztás pusztított el, csak az ásatási jelentés leíró helymegadása maradt: ' +
    '<em>kikövetkeztetett helymeghatározás</em>.</p>';

  HU['about.djerdap'] =
    '<div class="callout"><strong>A Vaskapu különleges eset.</strong> A Đerdap I vízerőmű 1969–1972 közötti ' +
    'építése annyira megemelte a Duna szintjét, hogy a Lepenski Vir-i kör településeinek többségét elárasztotta. ' +
    'Csak magát Lepenski Virt helyezték át 30 méterrel feljebb a lejtőn, ma új magasságban áll; Vlasac, Padina és ' +
    'Hajdučka Vodenica víz alatt van. Az adatbázis koordinátái az ásatási tervek szerinti eredeti helyzetre ' +
    'mutatnak, nem a mai partvonalra.</div>';

  HU['about.dating_h'] = '<h2>A keltezés és korlátai</h2>';
  HU['about.dating_p'] =
    '<p>A <code>from</code> és <code>to</code> mezők a <em>lelőhely</em> időtartamát adják meg, nem egyetlen ' +
    'tárgyét, kalibrált Kr. e. években. Ahol publikált radiokarbon-sorozat létezik (Vinča–Belo Brdo, Lepenski Vir, ' +
    'Okolište, Uivar), a keret ezeket az adatokat követi. Ahol a keltezés csak tipológiai, a kerámia alapján ' +
    'történik, ott a keret a fázis kerete — tágabb, mint a tényleges megtelepedés lehetett.</p>';

  HU['about.dating_note'] =
    '<div class="callout"><strong>Miért térnek el évszázadokkal a szakirodalom dátumai.</strong> A régebbi ' +
    'munkák, köztük Vasić és Garašanin művei, kalibrálatlan radiokarbon-éveket vagy pusztán égei párhuzamokon ' +
    'alapuló tipológiai keltezést használnak, és a Vinča-kultúrát rendszeresen Kr. e. 3000-ig fiatalítják. A ' +
    'radiokarbon-skála kalibrálása az 1960-as–70-es években mintegy ezer évvel korábbra tolta az egész európai ' +
    'neolitikumot — és megdöntötte a régebbi iskola alapfeltevését, hogy a balkáni neolitikum az Égeikumtól és ' +
    'Anatóliától függ. Ez a katalógus következetesen kalibrált dátumokat használ, ezért a számok nem egyeznek az ' +
    '1980 előtti szakirodalommal.</div>';

  HU['about.types_h'] = '<h2>A tárgyak tipológiája</h2>';
  HU['about.types_p'] =
    '<p>A típusbeosztás szándékosan durva, mert a részletes tipológiák kultúránként és kutatónként eltérnek. Az ' +
    'adatbázis azokat a tárgyfajtákat különíti el, amelyeket a szakirodalom komoly vita nélkül megkülönböztet:</p>';

  HU['about.figurine_note'] =
    '<div class="callout"><strong>Mi nem számít itt „szobrocskának”.</strong> A publikált szobrocskaszámok nem ' +
    'tartalmazzák a szövőszéknehezékeket, orsókat, egyszerű kúpokat és a tisztázatlan funkciójú töredékeket, ' +
    'még ha a régebbi jelentések gyakran a plasztikával együtt sorolják is fel őket. A szobrocskaként publikált ' +
    'töredékek szerepelnek — ez azért fontos, mert az újkőkori plasztika nagy része törötten, valószínűleg ' +
    'szándékosan összetörve került elő.</div>';

  HU['about.images_h'] = '<h2>Képek, szerzők és licencek</h2>';
  HU['about.images_p'] =
    '<p>Egyetlen szabály, amelyet az adatbázis minden módosításakor automatikusan ellenőrzünk: <strong>nincs kép ' +
    'megnevezett szerző és licenc nélkül</strong>. A <code>tools/build-report.js</code> leáll, ha egy tárgynak van ' +
    'képe, de hiányzik a <code>credit</code> és a <code>license</code>, vagy ha a licenc nem szerepel a felsorolt ' +
    'kulcsok között. A képek három úton érkeznek:</p>';

  HU['about.images_li1'] =
    '<li><strong>Szabad képek a Wikimedia Commonsból és más nyílt archívumokból.</strong> Az adatbázis csak a ' +
    'fájlnevet tárolja; az alkalmazás ebből állítja elő a kép URL-jét és a fájl oldalát is, a szerző és a licenc ' +
    'teljes adataival. A galériában kattintva ide jut.</li>';
  HU['about.images_li2'] =
    '<li><strong>A felhasználó által hozzáadott helyi képek.</strong> A fájlok az <code>img/&lt;site-id&gt;/</code> ' +
    'mappába kerülnek, a szerző és a licenc ugyanebben a mappában az <code>IZVORI.txt</code> fájlba, majd ' +
    '<code>npm run images</code>. A helyi kép elsőbbséget élvez a távolival szemben, így az alkalmazás offline is ' +
    'működik.</li>';
  HU['about.images_li3'] =
    '<li><strong>Csak forráshivatkozás.</strong> Azoknál a tárgyaknál, amelyek fényképe teljes szerzői jogi ' +
    'védelem alatt áll — a múzeumi fényképek többsége —, a galériakártya megmarad, de kép nélkül: leírással, ' +
    'méretekkel, leltári számmal és a múzeumi oldalra mutató hivatkozással. Nem hagyjuk ki őket, különben az ' +
    'adatbázis csak azt mutatná, ami véletlenül szabad.</li>';

  HU['about.museum_note'] =
    '<div class="callout"><strong>A múzeumi fényképekről.</strong> Attól, hogy egy tárgy hétezer éves, a róla ' +
    'készült fénykép még nem szabad. A tárgy lehet közkincs; a fénykép viszont saját szerzővel és védelmi idővel ' +
    'rendelkező mű. Ezért itt egyetlen múzeumi fényképet sem veszünk át jogalap nélkül, és ahol nincs szabad kép, ' +
    'ott forráshivatkozás áll — ez az egyetlen helyes út ahhoz, hogy egy katalógus átfogó legyen anélkül, hogy ' +
    'mások munkáját kisajátítaná.</div>';

  HU['about.errors_h'] = '<h2>Rendszerszintű hibák, amelyeket ez a katalógus elkerül</h2>';
  HU['about.errors'] =
    '<ol>' +
    '<li><strong>A szobrocskák térképe nem a hajdani elterjedés térképe.</strong> A pontsűrűség itt főként azt ' +
    'mutatja, hol folytak ásatások. A Duna és a Morava medencéje azért sűrű, mert ott működtek az intézetek, és ott ' +
    'zajlottak a nagy, gát- és útépítések előtti leletmentések; a nyugat-szerbiai és a belső boszniai üres területek ' +
    'többnyire a rendszeres terepbejárás hiányát jelzik, nem azt, hogy ott senki sem élt.</li>' +
    '<li><strong>Az „anyaistennő” mint kész válasz.</strong> Azt az értelmezést, hogy minden női szobrocska ' +
    'termékenységistennő — amelyet a 20. században Gimbutas és mások terjesztettek el —, a szakma ma már nem ' +
    'fogadja el általános magyarázatként. Az ellenérvek konkrétak: a vinčai plasztika jelentős része nem nemi ' +
    'jellegű vagy férfi, hulladékban és házbetöltésekben, nem oltárokon került elő, és szándékosan összetörték. ' +
    'Ez a katalógus azt rögzíti, mit és hol találtak, nem azt, mit jelentett a tárgy.</li>' +
    '<li><strong>A „vinčai írás”.</strong> Turdaşból, Tărtăriából és Gradešnicából léteznek bekarcolt jelek, és ' +
    '<em>jelekkel ellátott táblácskaként</em> szerepelnek. Ami nem létezik, az annak bizonyítéka, hogy írásról ' +
    'van szó: nincsenek kellő hosszúságú ismétlődő sorozatok, nincsenek kétnyelvű szövegek, és a jelkészlet sem ' +
    'szótagírásnak, sem ábécének nem felel meg. Az az állítás, hogy korábbiak az ékírásnál, helyes keltezésen és ' +
    'egy hamis előfeltevésen nyugszik — hogy a jel egyenlő az írással.</li>' +
    '<li><strong>A tărtăriai táblácskák és rétegtanuk.</strong> E kör legtöbbet idézett tárgya egyben a ' +
    'legproblematikusabb is: N. Vlassa 1961-ben publikálta a táblácskákat, de a lelet helyzetét sem fénykép, sem ' +
    'rajz nem dokumentálta, és eltérő korú tárgyakkal együtt kerültek elő. A gyűjtemény kifejezett megjegyzéssel ' +
    'szerepel, mert kihagyása nem tenné kevésbé idézetté.</li>' +
    '<li><strong>Régebbi jelentések számadatai.</strong> A szobrocskaszámok az egyes ásatási idények között nem ' +
    'összevethetők: a 20. század eleji Vasić minden plasztikát a nehezékekkel és orsókkal együtt sorolt fel, a ' +
    'modern publikációk viszont szétválasztják a kategóriákat. Ezért a gyűjteményméret mező <em>hozzávetőleges</em>, ' +
    'és a nagyságrendek összevetésére szolgál, nem számlálásra.</li>' +
    '<li><strong>Kultúrához sorolás egyetlen cserép alapján.</strong> Egy lelőhely, ahonnan három vinčai ' +
    'kerámiatöredék ismert, még nem vinčai település. Ahol a besorolás vitatott, az a gyűjteményi jegyzetben áll, ' +
    'ahelyett hogy egy rendezettebb térkép kedvéért elhallgatnánk.</li>' +
    '</ol>';

  HU['about.lit_h'] = '<h2>Az egész adatbázis alapjául szolgáló szakirodalom</h2>';
  HU['about.lit_p'] =
    '<p>Az egyes lelőhelyeknél felsorolt forrásokon túl ezek a művek adják a kultúrák felosztásának, a ' +
    'kronológiának és a tipológiának az alapját:</p>';

  HU['about.limits_h'] = '<h2>Korlátok</h2>';
  HU['about.limits_p'] =
    '<p>Ez kutatási eszköz, nem végleges tudományos katalógus. A lelőhelyenkénti szobrocskaszámok hozzávetőlegesek, ' +
    'és olyan publikált jelentésekből származnak, amelyek szempontjai egymással nem összevethetők. A tárgyak ' +
    'kultúrán belüli fázisba sorolása a publikációt követi, és független ellenőrzésen nem esett át. Néhány lelőhely ' +
    'csak terepbejárásból ismert, kulturális besorolása valószínű, de nem bizonyított — ez a gyűjteményi jegyzetben ' +
    'áll. Tudományos felhasználás előtt minden bejegyzést ellenőrizni kell az idézett elsődleges szakirodalom ' +
    'alapján.</p>';

  window.VINCA_I18N.registerDict('hu', HU);

  /* i18n.js start() može da se desi pre ovog fajla — ponovo primeni sačuvani strani jezik. */
  if (window.VINCA_I18N.isForeign && window.VINCA_I18N.isForeign() && window.VINCA_I18N.tekući() === 'hu') {
    window.VINCA_I18N.setLang('hu', false);
  }
})();
