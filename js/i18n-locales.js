/* JEZIK — rečnici za de / it / fr / ru / zh.
 *
 * Puni paritet sa EN skupom ključeva iz js/i18n.js.
 * Katalog (name, local, digs, museum, src, phase) ostaje na izvornom jeziku;
 * opisi nalazišta padaju na descEn kad nema descDe/descIt/…
 */
(function () {
  'use strict';
  if (!window.VINCA_I18N || !window.VINCA_I18N.registerDict) return;

  /* ---------------------------------------------------------------- DE --- */
  var DE = {
    'doc.title': 'Vinča — Wurzeln der europäischen Zivilisation',
    'doc.description': 'Interaktive Karte und Katalog neolithischer Fundstellen des Balkans mit anthropomorpher und zoomorpher Plastik: Vinča-Kultur, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni und Karanovo–Gumelnița, mit Objektbildern und Quellen.',
    'brand.title': 'Vinča — Wurzeln der europäischen Zivilisation',
    'brand.slogan': 'Neolithische Fundstellen des Balkans — ',
    'brand.home': 'Startseite',
    'tab.map': 'Karte',
    'tab.gallery': 'Galerie',
    'tab.table': 'Tabellen',
    'tab.stats': 'Statistik',
    'tab.about': 'Methodik',
    'stats.intro': 'Die Diagramme folgen den aktuellen Filtern in der linken Leiste — dieselbe Auswahl wie Karte, Galerie und Tabellen.',
    'stats.empty': 'Keine Fundstelle entspricht den Filtern.',
    'stats.k.sites': 'Fundstellen',
    'stats.k.finds': 'Artefakte im Katalog',
    'stats.k.nfig': 'publizierte Artefakte (Σ)',
    'stats.k.images': 'freie Bilder',
    'stats.k.countries': 'Länder',
    'stats.k.museums': 'Museen',
    'stats.chart.sites_culture': 'Fundstellen nach Kultur',
    'stats.chart.sites_country': 'Fundstellen nach Land',
    'stats.chart.rs_ro_gap': 'Serbien vs. Rumänien — Fundstellen ≫ Artefakte ≈',
    'stats.chart.sr_docs': 'Serbien — Fundstellen mit dokumentierten Artefakten vs. ohne',
    'stats.srdocs.with': 'Mit dokumentierten Artefakten',
    'stats.srdocs.without': 'Nichts dokumentiert (oft nicht ausgegraben)',
    'stats.note.sr_docs': '„Dokumentiert“ = publizierter Sammlungsumfang (Σ) oder mindestens ein Objekt im Katalog. Null bedeutet nicht, dass vor Ort keine Artefakte liegen — meist nur, dass nichts erforscht oder publiziert wurde.',
    'stats.chart.nfig_culture': 'Publizierte Artefakte (Σ) nach Kultur',
    'stats.chart.finds_type': 'Katalogartefakte nach Typ',
    'stats.chart.sitetype': 'Fundstellentyp',
    'stats.chart.images': 'Bildabdeckung (Fundstellen)',
    'stats.chart.conf': 'Verlässlichkeit der Lokalisierung',
    'stats.chart.chrono': 'Chronologische Belegung (nach Jahrhundert)',
    'stats.chart.cul_country': 'Kultur × Land (Fundstellen)',
    'stats.chart.museums': 'Häufigste Museen (Fundstellen)',
    'stats.chart.density': 'Katalogdichte (Artefakte je Fundstelle)',
    'stats.chart.artefacts_cov': 'Publiziert vs. unpubliziert — Artefaktabdeckung',
    'stats.cov.unpublished': 'Unpubliziert (Depots)',
    'stats.cov.published': 'Publiziert (im Katalog)',
    'stats.cov.tip_official': 'Σ publiziert (offiziell)',
    'stats.cov.tip_published': 'im Katalog',
    'stats.rsro.sites': 'Fundstellen',
    'stats.rsro.nfig': 'Σ Artefakte (publiziert)',
    'stats.note.nfig': 'Σ = 0 bedeutet, dass der Sammlungsumfang unpubliziert ist, nicht dass es keine Artefakte gibt.',
    'stats.note.artefacts_cov': 'Zwei einander ausschließende Anteile an Σ publizierter Artefakte: unpubliziert (Rest in Depots / außerhalb des Katalogs) und publiziert (Katalogobjekte — Figurinen, Deckel, Schmuck, Gefäße und Übriges).',
    'stats.note.rs_ro_gap': 'Zwei Achsen: links Fundstellen (Gold), rechts Σ Artefakte (Blau). Eine gemeinsame Skala würde den Unterschied bei den Fundstellen verbergen, weil die Artefaktzahlen numerisch größer sind.',
    'stats.analysis.artefacts_cov': 'Die Zahlen zeigen eine extreme Asymmetrie des Zugangs: etwa {pct}% der offiziell bekannten Artefaktmenge fehlen im öffentlichen Katalog und bleiben nach den verfügbaren Indikatoren in Museumsdepots. Als Abdeckungsverhältnis gelesen, beschreibt der Katalog nur einen dünnen Ausläufer des bekannten Bestands. Dieses Muster ist keine technische Fußnote — es ist eine systemische Kluft zwischen dokumentiertem Erbe und dem, was der Öffentlichkeit tatsächlich zugänglich ist, mit Folgen für Forschung, Bildung und kulturelle Demokratie auf planetarer Ebene.',
    'stats.analysis.rs_ro_gap': 'Serbien verzeichnet etwa {sitesRatio}× mehr Fundstellen als Rumänien ({sitesRs} gegenüber {sitesRo}), während die Summen publizierter Artefakte in derselben Größenordnung liegen — {nfigRs} gegenüber {nfigRo}. Die Publikationsdichte je Fundstelle divergiert daher stark: ~{densRs} in Serbien gegenüber ~{densRo} in Rumänien (Faktor ~{densRatio}×). Das ist ein deutliches Signal ungleicher Dokumentation, nicht zwingend ungleichen archäologischen Potenzials.',
    'stats.analysis.sr_docs': 'Von {total} Fundstellen in Serbien haben {without} ({pctZero}%) weder einen publizierten Sammlungsumfang noch ein Objekt im Katalog — meist Punkte aus Begehungen oder Ortsverzeichnissen, nie systematisch ausgegraben. Nur {withDocs} ({pctDocs}%) gehören zum dokumentierten Bestand. Das mildert den Kontrast zu Rumänien teilweise: Serbien „gewinnt“ bei den Kartenpunkten, doch einem großen Teil dieser Punkte fehlt noch ein dokumentiertes Inventar — die Dichte über alle Fundstellen überzeichnet daher die Publikationslücke.',
    'stats.note.chrono': 'Für jedes Jahrhundert werden Fundstellen gezählt, deren Zeitspanne [von, bis] sich mit diesem Jahrhundert überschneidet.',
    'stats.note.filters': 'Ändern Sie die Filter, um Teilmengen zu vergleichen (z. B. eine Kultur in einem Land).',
    'stats.img.free': 'mit freiem Bild',
    'stats.img.link': 'nur Link / kein freies Bild',
    'stats.img.none': 'keine Artefakte im Katalog',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'Sonstiges',
    'stats.axis.sites': 'Fundstellen',
    'stats.axis.finds': 'Artefakte',
    'stats.axis.nfig': 'Artefakte',
    'stats.axis.bce': 'Jahrhundert (v. Chr.)',
    'lang.aria': 'Sprache und Schrift',
    'script.aria': 'Schrift',
    'aria.filters': 'Filter und Suche',
    'aria.close_filters': 'Filter schließen',
    'aria.close': 'Schließen',
    'aria.close_image': 'Bild schließen',
    'aria.range_from': 'Von (v. Chr.)',
    'aria.range_to': 'Bis (v. Chr.)',
    'filter.heading': 'Filter',
    'filter.search': 'Suche',
    'filter.search_ph': 'Fundstelle, Objekt, Museum, Literatur…',
    'filter.culture': 'Kultur',
    'filter.countries': 'Heutige Länder',
    'filter.chrono': 'Chronologie (Jahre v. Chr.)',
    'filter.chrono_note': 'Eine Fundstelle wird aufgenommen, wenn sich ihre Datierung mit dem gewählten Zeitraum überhaupt überschneidet. Die Reglergrenzen folgen den übrigen Filtern.',
    'filter.findtype': 'Objekttyp',
    'filter.only_img': 'nur Fundstellen mit Bild',
    'filter.sitetype': 'Fundstellentyp',
    'filter.museum': 'Museum und Sammlung',
    'filter.basemap': 'Kartengrundlage',
    'filter.export': 'Gefilterten Bestand exportieren',
    'filter.all': 'alle',
    'filter.apply': 'Ergebnisse anzeigen',
    'filter.apply_n': '<b>{n}</b> Fundstellen anzeigen',
    'basemap.dark_historic': 'Dunkel historisch (OpenFreeMap)',
    'basemap.light_historic': 'Hell historisch (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Hell (OpenFreeMap Positron)',
    'basemap.dark': 'Dunkel (OpenFreeMap Dark)',
    'filter.hillshade': 'Relief (Schummerung)',
    'map.stack': '{n} am selben Punkt',
    'map.stack_hint': '{n} am selben Punkt — Klick für die Liste',
    'map.failed': 'Die Karte konnte nicht geladen werden. Bitte Verbindung prüfen und die Seite neu laden.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Topografisch (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} Fundstellen &nbsp;·&nbsp; <b>{finds}</b> Objekte &nbsp;·&nbsp; <b>{images}</b> Bilder &nbsp;·&nbsp; <b>{museums}</b> Museen',
    'results.sites': 'Fundstellen',
    'results.finds': 'Objekte',
    'results.images': 'Bilder',
    'results.museums': 'Museen',
    'results.tip.sites': 'Fundstellen auf der Karte ein- oder ausblenden',
    'results.tip.finds': 'Nur Fundstellen mit Katalogobjekten',
    'results.tip.images': 'Nur Fundstellen mit Bild',
    'results.tip.museums': 'Museen auf der Karte ein- oder ausblenden',
    'range.full': 'gesamter Zeitraum: ',
    'range.partial': 'von–bis: ',
    'bce': '{a}–{b} v. Chr.',
    'legend.title': 'Legende — Kultur',
    'legend.hollow': 'hohler Marker = Figurinenzahl unpubliziert',
    'legend.note': 'Die Markerform zeigt den Fundstellentyp, die Größe den Umfang der Figurinensammlung. Mauszeiger für einen schnellen Überblick, Klick für Objekte und Quellen.',
    'tip.duration': 'Dauer: ',
    'tip.finds': 'Objekte im Katalog: ',
    'tip.with_image': ' · mit Bild: ',
    'tip.cta': 'Klick für Sammlungsnotiz, Objekte und Quellen',
    'detail.finds': 'Objekte im Katalog ({n})',
    'detail.collection': 'Figurinensammlung und Fundkontext',
    'detail.culture': 'Kultur und Phase',
    'detail.duration': 'Dauer',
    'detail.sitetype': 'Fundstellentyp',
    'detail.location': 'Lage',
    'detail.coords': 'Koordinaten',
    'detail.digs': 'Ausgrabungen',
    'detail.museum': 'Aufbewahrt in',
    'detail.museum_badge': 'Museum / Sammlung',
    'detail.museum_sites': 'Fundstellen im Katalog ({n})',
    'detail.museum_sites_n': '{n} Fundstellen',
    'detail.museum_finds_n': '{n} im Katalog',
    'detail.museum_nfig_n': '≈ {n} Figurinen',
    'detail.museum_nfig_note': 'Ungefährer Sammlungsumfang nach publizierten Inventaren der hier verwahrten Fundstellen: <b>{n}</b> Figurinen — einschließlich Objekte ohne eigenen Katalogeintrag.',
    'detail.museum_by_culture': 'Nach Kultur',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} mit Bild',
    'detail.museum_finds_empty': 'Keine einzelnen Katalogobjekte für dieses Museum.',
    'detail.nfig': 'Sammlungsumfang',
    'detail.nfig_n': '<b>{n}</b> Figurinen (annähernd, nach publiziertem Material)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">Zahl unpubliziert</em>',
    'detail.sources': 'Quellen und Literatur',
    'detail.image_sources': 'Bildquellen',
    'detail.wiki': 'Wikipedia',
    'gal.title': 'Objektgalerie',
    'gal.count': '{n} Objekte · {images} mit Bild',
    'gal.note': 'Vorschau der Objekte aus den aktuell gefilterten Fundstellen. Ein Klick auf eine freie (CC) Fotografie öffnet sie auf dieser Website. Geschützte Einträge ohne eingebettetes Bild: der Klick führt zur externen Quelle (Museum oder angegebener Link). Dasselbe Bild aus mehreren Datensätzen erscheint nur einmal; weitere Quellen stehen im Fundstellenpanel. Der Filter „nur Fundstellen mit Bild“ entfernt Fundstellen ohne freie Fotografie.',
    'gal.empty': 'Kein Objekt entspricht den Filtern.',
    'gal.noimg': 'kein freies Bild',
    'gal.open_source': 'Klick → Quellenseite',
    'gal.photo': 'Foto: ',
    'gal.protected': 'Fotografie geschützt — siehe Quelle',
    'gal.ext.title': 'Externe Quellen',
    'gal.ext.count': '{n} eingebettete Verweise',
    'gal.ext.note': 'Offizielle Einbettungen (Pinterest, Instagram, YouTube). Die Inhalte bleiben auf der Plattform — nichts wird heruntergeladen. Geladen wird erst, wenn Sie die Karte in den sichtbaren Bereich scrollen.',
    'gal.ext.lazy_hint': 'lädt beim Scrollen in den sichtbaren Bereich',
    'gal.ext.hosted': 'eingebettet von der Plattform',
    'gal.ext.open_source': 'auf der Plattform öffnen',
    'gal.ext.open_pinterest': 'Pin auf Pinterest öffnen',
    'gal.ext.open_instagram': 'Auf Instagram öffnen',
    'gal.ext.open_link': 'Quelle öffnen',
    'find.protected': 'geschützt — siehe Quelle',
    'lightbox.foto': 'Foto: ',
    'lightbox.license': ' · Lizenz ',
    'lightbox.source': 'Quellenseite',
    'lightbox.height': 'Höhe {h} cm',
    'table.sites_n': '{n} Fundstellen',
    'table.sites_meta': '{n} Fundstellen · {span} · {note}',
    'table.th.site': 'Fundstelle',
    'table.th.phase': 'Phase',
    'table.th.duration': 'Dauer',
    'table.th.type': 'Typ',
    'table.th.region': 'Region',
    'table.th.coords': 'Koordinaten',
    'table.th.nfig': 'Figurinen',
    'table.th.museum': 'Sammlung und Museum',
    'table.in_catalog': '{n} im Katalog',
    'table.empty': 'Keine Fundstelle entspricht den Filtern.',
    'about.h.scope': 'Umfang, Methode und Grenzen dieses Katalogs',
    'about.k.sites': 'Fundstellen',
    'about.k.finds': 'Objekte im Katalog',
    'about.k.images': 'Bilder in der Galerie',
    'about.k.nfig': 'publizierte Figurinen insgesamt',
    'about.k.countries': 'Länder und Territorien',
    'about.k.museums': 'Museen und Sammlungen',
    'about.k.tels': 'Tells',
    'about.k.necropoleis': 'Nekropolen',
    'about.th.culture': 'Kultur',
    'about.th.duration': 'Dauer',
    'about.th.sites': 'Fundstellen',
    'about.th.space': 'Region',
    'about.findtypes_on': ' — an {n} Fundstellen in der Datenbank',

    'sitetype.naselje.short': 'Siedlung',
    'sitetype.naselje.label': 'Siedlung (flach, ein- oder mehrschichtig)',
    'sitetype.tel.short': 'Tell',
    'sitetype.tel.label': 'Tell — Siedlung mit aufgeschichteten Straten',
    'sitetype.nekropola.short': 'Nekropole',
    'sitetype.nekropola.label': 'Nekropole',
    'sitetype.pecina.short': 'Höhle',
    'sitetype.pecina.label': 'Höhle oder Abri',
    'sitetype.svetiliste.short': 'Heiligtum',
    'sitetype.svetiliste.label': 'Heiligtum oder Kultplatz',
    'sitetype.ostava.short': 'Hort',
    'sitetype.ostava.label': 'Hort oder Einzelfund',
    'sitetype.zbirka.short': 'Sammlung',
    'sitetype.zbirka.label': 'Museumssammlung ohne dokumentierten Fundort',

    'findtype.antropomorfna': 'Anthropomorphe Figurine',
    'findtype.zoomorfna': 'Zoomorphe Figurine',
    'findtype.prosopomorfna': 'Prosopomorpher Deckel oder Maske',
    'findtype.hibridna': 'Hybride Darstellung (Mensch–Tier, Mensch–Fisch)',
    'findtype.model-kuce': 'Haus- oder Heiligtumsmodell',
    'findtype.zrtvenik': 'Altar, Opfertisch oder Kultgefäß',
    'findtype.pintadera': 'Pintadera oder Stempelsiegel',
    'findtype.plocica': 'Täfelchen oder Objekt mit Zeichen',
    'findtype.nakit': 'Schmuck, Anhänger und Plattenidole',
    'findtype.posuda': 'Gefäß, Becher oder Amphore',
    'findtype.orudje': 'Geräte und Waffen (Stein, Knochen, Geweih)',
    'findtype.grob': 'Grab mit Inventar (Grabungsdokumentation)',
    'findtype.vitrina': 'Vitrine oder Objektgruppe',
    'findtype.ostaci': 'Tierreste und Rohmaterial',

    'conf.visoka': 'Lage gesichert',
    'conf.srednja': 'Lage annähernd',
    'conf.niska': 'Lage erschlossen',

    'nfig.0': 'Umfang unpubliziert',
    'nfig.9': '1–9 Figurinen',
    'nfig.49': '10–49 Figurinen',
    'nfig.199': '50–199 Figurinen',
    'nfig.inf': '200 und mehr',

    'country.Srbija': 'Serbien',
    'country.Rumunija': 'Rumänien',
    'country.Bugarska': 'Bulgarien',
    'country.Bosna i Hercegovina': 'Bosnien und Herzegowina',
    'country.Ukrajina': 'Ukraine',
    'country.Mađarska': 'Ungarn',
    'country.Moldavija': 'Moldau',
    'country.Severna Makedonija': 'Nordmazedonien',
    'country.Hrvatska': 'Kroatien',
    'country.Crna Gora': 'Montenegro',
    'country.Slovenija': 'Slowenien',
    'country.Austrija': 'Österreich',
    'country.Sjedinjene Države': 'Vereinigte Staaten',
    'country.Kosovo': 'Kosovo',

    'culture.vin.label': 'Vinča-Kultur',
    'culture.vin.span': '5400–4500 v. Chr.',
    'culture.vin.note': 'Vinča A–D · Serbien, Banat, Siebenbürgen, Kosovo, nördliches Mazedonien, Ostbosnien',
    'culture.vin.stat': 'Vinča-Kultur',
    'culture.vin.intro': 'Kern des Katalogs. Vinča ist der größte Produzent anthropomorpher Figurinen im europäischen Neolithikum: sie treten in jeder ausgegrabenen Siedlung auf, in Häusern statt in Gräbern, und zählen nach Tausenden. Dazu kommen zwei anderswo fast unbekannte Formen — prosopomorphe Deckel mit Gesichtern und Täfelchen mit eingeritzten Zeichen aus Turdaş und Tărtăria.',
    'culture.vin.desc': 'Die größte neolithische Kultur des Balkans und der größte Produzent von Figurinen im europäischen Neolithikum. Sie dauerte etwa neun Jahrhunderte, mit einem Kern im Donau- und Morava-Becken und einer Reichweite von Siebenbürgen bis zum Becken von Skopje. Die Plastik ist fast ausschließlich ein Hausfund, aus gebranntem Ton, mit maskenhaftem Gesicht und eingeritztem Ornament, das wohl Tracht und Schmuck zeigt. Vinča–Belo Brdo bleibt der wichtigste stratigrafische Maßstab für das südosteuropäische Neolithikum: neun Meter Kulturschicht, seit 1908 von Vasić ausgegraben.',

    'culture.sta.label': 'Starčevo–Körös–Criș',
    'culture.sta.span': '6200–5300 v. Chr.',
    'culture.sta.note': 'Starčevo I–IV · Serbien, Vojvodina, Ungarn, Rumänien, Bosnien',
    'culture.sta.stat': 'Starčevo-Kultur',
    'culture.sta.intro': 'Das erste Neolithikum des Balkans und der unmittelbare Vorgänger von Vinča. Figurinen sind weit seltener: wenige Stücke, oft nur ein säulenförmiger Torso ohne Gesicht, während zoomorphe Formen und vierbeinige Altäre häufiger sind. Dieser Kontrast macht die Starčevo-Schicht hier unentbehrlich — ohne sie wirkt die Vinča-Plastik wie eine Fortsetzung und nicht wie ein Bruch.',
    'culture.sta.desc': 'Die früheste neolithische Kultur des zentralen Balkans, Teil des Starčevo–Körös–Criș-Komplexes, der Serbien, das Pannonische Becken und Westrumänien umfasst. Die Siedlungen sind flach und kurzlebig; die Keramik ist weiß bemalt und dunkel (Barbotine). Figurinen sind selten und typologisch anders als in Vinča: säulenförmig, ohne modelliertes Gesicht, mit stark betontem Gesäß. Die bekanntesten Objekte dieser Kultur sind nicht Figurinen, sondern vierbeinige Altäre und zoomorphe Gefäße.',

    'culture.lep.label': 'Lepenski Vir und der Kreis des Eisernen Tores',
    'culture.lep.span': '9500–5500 v. Chr.',
    'culture.lep.note': 'Proto-Lepenski Vir, Lepenski Vir I–III · Eisernes Tor, Serbien und Rumänien',
    'culture.lep.stat': 'Kreis des Eisernen Tores',
    'culture.lep.intro': 'Die einzige Schicht in diesem Katalog, die nicht aus gebranntem Ton besteht. Die Skulptur des Eisernen Tores ist aus Sandstein, monumental, in die Hausböden neben dem Herd eingelassen und hier um mehrere Jahrhunderte älter als die Keramik. Sie ist zudem der einzige europäische Fall, in dem eine Jäger- und Sammlergemeinschaft vor dem Ackerbau in einer ganzen Siedlungskette Steinskulpturen hervorbrachte.',
    'culture.lep.desc': 'Eine mesolithisch–frühneolithische Siedlungsabfolge in der Schlucht des Eisernen Tores, nach Srejovićs Ausgrabungen von 1965–1970. Die Skulpturen bestehen aus Sandsteingeröllen des Flusses, kopfgroß, eingelassen in die Böden trapezförmiger Häuser neben einem rechteckigen Herd. Das Motiv ist hybrid — ein menschliches Gesicht mit fischartigem Mund und Augen — und wird als Bezug auf die Donau und den Fischfang gelesen. Chronologisch geht sie fast allem anderen in dieser Datenbank voraus: die frühesten Schichten reichen ins 9. Jahrtausend v. Chr.',

    'culture.but.label': 'Butmir-Kultur',
    'culture.but.span': '5100–4500 v. Chr.',
    'culture.but.note': 'Butmir I–III · Zentralbosnien, Neretva, Drina',
    'culture.but.stat': 'Butmir-Kultur',
    'culture.but.intro': 'Der westliche Zweig des Balkanneolithikums, 1893 bei Sarajevo entdeckt und auf dem Archäologenkongress von 1894 der Welt vorgestellt. Die Butmir-Plastik hat einen eigenen Typ: ein Kopf mit ausgeprägter Nase und ohne Mund, ein unverzierter Körper und eine bis zum Glanz polierte Oberfläche. Die Butmir-Spiralkeramik gehört zum Feinsten der neolithischen Keramik des Balkans.',
    'culture.but.desc': 'Eine Kultur Zentralbosniens, zeitgleich mit dem entwickelten Vinča, mit Zentrum im Feld von Sarajevo und im Bosna-Tal. Radimský grub Butmir 1893 aus; die Publikation von Fiala und Hörnes machte es zu einer der ersten international bekannten neolithischen Kulturen Europas. Die Figurinen sind zahlreich und typologisch einheitlich: realistische Köpfe mit kräftiger Nase, oft mit Augenhöhlen, und polierte Oberflächen ohne eingeritztes Ornament — ein deutlicher Kontrast zu Vinča.',

    'culture.ham.label': 'Hamangia',
    'culture.ham.span': '5250–4500 v. Chr.',
    'culture.ham.note': 'Hamangia I–IV · Dobrudscha, Rumänien und Bulgarien',
    'culture.ham.stat': 'Hamangia-Kultur',
    'culture.ham.intro': 'Die kleinste Familie im Katalog, und doch birgt sie das bekannteste Einzelobjekt des europäischen Neolithikums — den „Denker“ von Cernavodă. Hamangia ist die einzige Kultur dieses Kreises, in der Figurinen in Gräbern gefunden wurden, und die einzige, die sitzende männliche Figuren schafft. Sie ist auch die einzige mit Marmorplastik ägäischen Typs.',
    'culture.ham.desc': 'Eine Kultur der Dobrudscha, zwischen Donau und Schwarzem Meer, deren Ursprung eher im anatolisch–ägäischen als im balkanischen Kreis liegen dürfte. Das Gräberfeld von Cernavodă lieferte den „Denker“ und die „Sitzende Frau“ — ein Paar aus demselben Grab, das zum visuellen Sinnbild des europäischen Neolithikums wurde. Anders als in Vinča ist die Hamangia-Plastik Grabinventar, statisch und unverziert, mit einem auf geometrische Massen reduzierten Körper.',

    'culture.cuc.label': 'Cucuteni–Trypillia',
    'culture.cuc.span': '5050–3500 v. Chr.',
    'culture.cuc.note': 'Cucuteni A–B, Trypillia A–C · Rumänien, Moldau, Ukraine',
    'culture.cuc.stat': 'Cucuteni–Trypillia',
    'culture.cuc.intro': 'Die größte und langlebigste Kultur des Kreises, mit Siedlungen von bis zu 320 ha — den größten Europas vor den Städten. Die Plastik ist stärker stilisiert als in Vinča: der Körper auf Raute und Kegel reduziert, das Ornament in regelmäßigen Bändern eingeschnitten. Ihr Kennzeichen sind gemeinsam gefundene Figurinengruppen wie der „Rat der Göttinnen“ von Poduri–Dealul Ghindaru mit einundzwanzig Figuren und Thronen.',
    'culture.cuc.desc': 'Eine äneolithische Kultur zwischen den Karpaten und dem Dnepr — Cucuteni in Rumänien, Trypillia in der Ukraine. Berühmt für dreifarbig bemalte Keramik und für riesige Siedlungen (Talianki, Maidanetske, Nebelivka), die periodisch bis auf den Grund niederbrannten — der „Horizont verbrannter Häuser“. Die Figurinen sind zahlreich, stark stilisiert, mit eingeritztem Ornament in regelmäßigen Bändern und häufig als Gruppenfunde in Gefäßen oder bei Hausaltären.',

    'culture.kar.label': 'Karanovo–Gumelnița–Kodžadermen',
    'culture.kar.span': '4700–3900 v. Chr.',
    'culture.kar.note': 'Karanovo V–VI, Gumelnița A–B · Bulgarien, Südrumänien',
    'culture.kar.stat': 'Karanovo–Gumelnița',
    'culture.kar.intro': 'Die Tell-Kultur des östlichen Balkans und die metallreichste: Das Gräberfeld von Varna lieferte das weltweit älteste bearbeitete Gold. Die Plastik ist vielfältig — von „En-violon“-Idolen aus Knochen über Figuren aus Goldblech bis zu großen Tongruppen wie der „Familie“ von Hotnitsa. Hier verlassen die Figurinen am deutlichsten das Haus und gelangen in Gräber und Horte.',
    'culture.kar.desc': 'Ein äneolithischer Komplex des östlichen Balkans: Karanovo V–VI in Bulgarien, Gumelnița in Südrumänien, Kodžadermen in der Dobrudscha. Die Siedlungen sind Tells — künstliche Hügel aus aufgeschichteten Straten von mehreren Metern Höhe. Die Kultur ist bekannt für die früheste Goldbearbeitung (Varna, ca. 4600–4200 v. Chr.) und für ein breites typologisches Spektrum der Plastik: Tonfigurinen, Idole aus Goldblech, „En-violon“-Idole aus Knochen und Gruppenfunde in Horten.',

    'culture.vuc.label': 'Vučedol-Kultur',
    'culture.vuc.span': '3000–2200 v. Chr.',
    'culture.vuc.note': 'Frühes–klassisches–spätes Vučedol · Slawonien, Syrmien, Westpannonien, Zentralbosnien, Ostalpen',
    'culture.vuc.stat': 'Vučedol-Kultur',
    'culture.vuc.intro': 'Die jüngste Schicht im Katalog und die Nachfolgerin des Baden–Kostolac-Kreises im westlichen Balkan. Die Plastik ist nicht massenhaft wie in Vinča: charakteristisch sind zoomorphe Kultgefäße — die berühmte „Vučedol-Taube“ (eher wohl ein Rebhuhn) — dann Fuß- bzw. Schuhmodelle und seltene anthropomorphe Figuren mit eingeritztem, weiß inkrustiertem Ornament. Ohne sie ließe sich nicht erkennen, was mit der figürlichen Tradition nach dem Ende des Vinča- und des Karanovo-Kreises geschah.',
    'culture.vuc.desc': 'Eine spätäneolithische Kultur des westlichen Balkans und der mittleren Donau, Typusfundstelle Vučedol bei Vukovar. Sie dauerte etwa von 3000 bis 2200 v. Chr., mit einem Kern in Ostslawonien und Syrmien und einer Ausdehnung nach Ungarn, Slowenien, Bosnien und in die Bucht von Kotor. Bekannt ist sie für fortgeschrittene Kupfermetallurgie, reich inkrustierte Keramik und zoomorphe Kultgefäße. Die anthropomorphe Plastik ist seltener als in Vinča, aber typologisch klar und gut dokumentiert (Schmidt 1945; Dimitrijević; Durman).'
  };

  DE['about.unit'] =
    '<div class="callout"><strong>Was hier als Datensatz zählt.</strong> Ein Datensatz ist eine <em>Fundstelle</em>; ' +
    'einzelne Objekte liegen darin. Der Grund ist praktisch und prägt den ganzen Katalog: die Figurinen des ' +
    'europäischen Neolithikums zählen nach Zehntausenden, frei lizenzierte Fotografien dagegen nur nach wenigen ' +
    'Hundert. Wäre das Objekt die Einheit des Datensatzes, zeigte die Karte die Verbreitung von Fotografen und ' +
    'nicht die der Plastik. Eine Fundstelle kommt daher mit Sammlungsnotiz, publizierter Figurinenzahl und ' +
    'Literatur auch ohne ein einziges Bild in die Datenbank — derzeit sind {bez} von {n} so.</div>';

  DE['about.cultures_h'] = '<h2>Acht Kulturen und warum sie zusammen stehen</h2>';
  DE['about.cultures_p'] =
    '<p>Der Katalog ist um die <strong>Vinča-Kultur</strong> herum gebaut, doch die Vinča-Plastik lässt sich nicht ' +
    'für sich allein lesen. Ihr Besonderes zeigt sich erst im Vergleich: dass die Figurine im Haus und nicht im ' +
    'Grab steht, wird gegenüber Hamangia deutlich, wo sie im Grab steht; dass sie aus gebranntem Ton ist, ' +
    'gegenüber Lepenski Vir, wo sie aus Sandstein ist; dass sie zahlreich ist, gegenüber Starčevo, wo es fast ' +
    'keine gibt; dass das Ornament eingeritzt und nicht bemalt ist, gegenüber Cucuteni; dass die figürliche ' +
    'Tradition nach dem Ende des Vinča-Kreises in zoomorphen Kultgefäßen weiterlebt, gegenüber Vučedol. Vorgänger, ' +
    'Nachbarn und Nachfolger stehen deshalb in der Datenbank, jeweils mit eigener Kartenfarbe.</p>';

  DE['about.coords_h'] = '<h2>Woher die Koordinaten stammen</h2>';
  DE['about.coords_p'] =
    '<p>Die Koordinaten wurden für dieses Projekt nicht im Gelände eingemessen. Für Fundstellen mit betreutem ' +
    'Areal oder ausgewiesener Schutzzone — Vinča–Belo Brdo, Lepenski Vir, Pločnik, Butmir, Karanovo — ist der ' +
    'Punkt vom Ort selbst genommen und als <em>Lage gesichert</em> markiert. Für Fundstellen, die nur über den ' +
    'Dorfnamen und eine Stelle in der Literatur bekannt sind, ist der Punkt das Zentrum dieses Ortes: ' +
    '<em>Lage annähernd</em>. Für einige Fundstellen, die durch Entwässerung, Bebauung oder die Flutung eines ' +
    'Stausees nach dem Dammbau zerstört wurden, bleibt nur eine beschreibende Ortsangabe aus dem Grabungsbericht: ' +
    '<em>Lage erschlossen</em>.</p>';

  DE['about.djerdap'] =
    '<div class="callout"><strong>Das Eiserne Tor ist ein Sonderfall.</strong> Der Bau des Wasserkraftwerks ' +
    'Đerdap I in den Jahren 1969–1972 hob den Donaupegel so weit an, dass die meisten Lepenski-Siedlungen ' +
    'überflutet wurden. Nur Lepenski Vir selbst wurde 30 m hangaufwärts versetzt und liegt heute auf neuer Höhe; ' +
    'Vlasac, Padina und Hajdučka Vodenica stehen unter Wasser. Die Koordinaten in dieser Datenbank verweisen auf ' +
    'die ursprünglichen Positionen aus den Grabungsplänen, nicht auf die heutige Uferlinie.</div>';

  DE['about.dating_h'] = '<h2>Datierung und ihre Grenzen</h2>';
  DE['about.dating_p'] =
    '<p>Die Felder <code>from</code> und <code>to</code> geben einen Zeitrahmen für die <em>Fundstelle</em> an, ' +
    'nicht für ein einzelnes Objekt, in kalibrierten Jahren v. Chr. Wo eine publizierte Radiokarbonserie vorliegt ' +
    '(Vinča–Belo Brdo, Lepenski Vir, Okolište, Uivar), folgt der Rahmen diesen Daten. Wo nur typologisch, nach ' +
    'der Keramik, datiert wird, ist der Rahmen der Phasenrahmen — weiter, als die tatsächliche Besiedlung ' +
    'gewesen wäre.</p>';

  DE['about.dating_note'] =
    '<div class="callout"><strong>Warum die Daten in der Literatur um Jahrhunderte abweichen.</strong> Ältere ' +
    'Arbeiten, darunter Vasić und Garašanin, verwenden unkalibrierte Radiokarbonjahre oder eine rein typologische ' +
    'Datierung über ägäische Parallelen und schieben Vinča regelmäßig bis 3000 v. Chr. herunter. Die Kalibrierung ' +
    'der Radiokarbonskala in den 1960er- und 1970er-Jahren verschob das gesamte europäische Neolithikum um rund ' +
    'tausend Jahre zurück — und stürzte die Prämisse der älteren Schule, das Balkanneolithikum hänge von der ' +
    'Ägäis und Anatolien ab. Dieser Katalog verwendet durchgängig kalibrierte Daten, die Zahlen stimmen daher ' +
    'nicht mit Literatur vor 1980 überein.</div>';

  DE['about.types_h'] = '<h2>Typologie der Objekte</h2>';
  DE['about.types_p'] =
    '<p>Die Typeneinteilung ist bewusst grob, denn detaillierte Typologien unterscheiden sich nach Kultur und ' +
    'nach Forscher. Was diese Datenbank trennt, sind Objektgattungen, die die Literatur ohne ernsthaften Streit ' +
    'unterscheidet:</p>';

  DE['about.figurine_note'] =
    '<div class="callout"><strong>Was eine „Figurine“ hier nicht ist.</strong> Publizierte Figurinenzahlen ' +
    'schließen Webgewichte, Spulen, einfache Kegel und Fragmente unklarer Funktion aus, auch wenn ältere Berichte ' +
    'sie oft zur Plastik zählen. Als Figurinen publizierte Fragmente sind eingeschlossen — wichtig, weil die ' +
    'meiste neolithische Plastik zerbrochen gefunden wurde, wahrscheinlich absichtlich.</div>';

  DE['about.images_h'] = '<h2>Bilder, Autoren und Lizenzen</h2>';
  DE['about.images_p'] =
    '<p>Eine Regel, bei jeder Änderung der Datenbank automatisch geprüft: <strong>kein Bild ohne genannten Autor ' +
    'und ohne Lizenz</strong>. <code>tools/build-report.js</code> bricht ab, wenn ein Objekt ein Bild hat, aber ' +
    '<code>credit</code> und <code>license</code> fehlen, oder wenn die Lizenz nicht zu den gelisteten Schlüsseln ' +
    'gehört. Bilder kommen über drei Wege:</p>';

  DE['about.images_li1'] =
    '<li><strong>Freie Bilder von Wikimedia Commons und anderen offenen Archiven.</strong> Die Datenbank ' +
    'speichert nur den Dateinamen; die Anwendung baut daraus sowohl die Bild-URL als auch die Dateiseite mit ' +
    'vollständigen Autoren- und Lizenzangaben. Ein Klick in der Galerie führt dorthin.</li>';
  DE['about.images_li2'] =
    '<li><strong>Lokale Bilder, vom Nutzer hinzugefügt.</strong> Die Dateien liegen in ' +
    '<code>img/&lt;site-id&gt;/</code>, Autor und Lizenz in <code>IZVORI.txt</code> im selben Ordner, danach ' +
    '<code>npm run images</code>. Ein lokales Bild hat Vorrang vor einem entfernten, so funktioniert die ' +
    'Anwendung auch offline.</li>';
  DE['about.images_li3'] =
    '<li><strong>Nur Quellenlink.</strong> Bei Objekten, deren Fotografie vollem Urheberrecht unterliegt — die ' +
    'meisten Museumsfotografien — bleibt die Galeriekarte bestehen, aber ohne Bild: Beschreibung, Maße, ' +
    'Inventarnummer und ein Link zur Museumsseite. Sie werden nicht weggelassen, sonst zeigte die Datenbank nur ' +
    'das, was zufällig frei ist.</li>';

  DE['about.museum_note'] =
    '<div class="callout"><strong>Zu Museumsfotografien.</strong> Dass ein Objekt siebentausend Jahre alt ist, ' +
    'macht seine Fotografie nicht frei. Das Objekt mag gemeinfrei sein; die Fotografie ist ein Werk mit eigenem ' +
    'Autor und eigener Schutzfrist. Deshalb wird hier keine Museumsfotografie ohne Grundlage übernommen, und wo ' +
    'kein freies Bild existiert, steht ein Quellenlink — der einzig korrekte Weg, damit ein Katalog breit sein ' +
    'kann, ohne fremde Arbeit anzueignen.</div>';

  DE['about.errors_h'] = '<h2>Systematische Fehler, die dieser Katalog vermeidet</h2>';
  DE['about.errors'] =
    '<ol>' +
    '<li><strong>Eine Karte der Figurinen ist keine Karte der einstigen Verbreitung.</strong> Die Punktdichte ' +
    'zeigt hier vor allem, wo gegraben wurde. Das Donau- und das Morava-Becken sind dicht, weil dort die ' +
    'Institute und die großen Rettungsgrabungen vor Dämmen und Straßen lagen; leere Flächen in Westserbien und im ' +
    'Binnenland Bosniens bedeuten meist, dass keine systematische Begehung stattfand, nicht dass dort niemand ' +
    'lebte.</li>' +
    '<li><strong>„Muttergöttin“ als fertige Antwort.</strong> Jede weibliche Figurine als Fruchtbarkeitsgöttin zu ' +
    'lesen — im 20. Jahrhundert von Gimbutas und anderen verbreitet — gilt im Fach nicht mehr als allgemeine ' +
    'Erklärung. Die Gegenbelege sind konkret: ein großer Teil der Vinča-Plastik ist geschlechtslos oder männlich, ' +
    'wurde in Abfall und Hausverfüllungen und nicht auf Altären gefunden und absichtlich zerbrochen. Dieser ' +
    'Katalog verzeichnet, was gefunden wurde und wo, nicht was das Objekt bedeutete.</li>' +
    '<li><strong>Vinča-Schrift.</strong> Eingeritzte Zeichen aus Turdaş, Tărtăria und Gradešnica gibt es, und sie ' +
    'sind als <em>Täfelchen mit Zeichen</em> erfasst. Was es nicht gibt, ist ein Beweis, dass sie Schrift sind: ' +
    'keine wiederholten Sequenzen ausreichender Länge, keine zweisprachigen Texte, und das Zeicheninventar passt ' +
    'weder zu einer Silbenschrift noch zu einem Alphabet. Die Behauptung, sie seien älter als die Keilschrift, ' +
    'beruht auf korrekter Datierung und einer falschen Prämisse — dass ein Zeichen gleich Schrift ist.</li>' +
    '<li><strong>Die Täfelchen von Tărtăria und ihre Stratigrafie.</strong> Das meistzitierte Objekt dieses ' +
    'Kreises ist zugleich das problematischste: N. Vlassa publizierte die Täfelchen 1961, doch die Fundlage wurde ' +
    'weder fotografisch noch im Plan dokumentiert, und sie lagen zusammen mit Objekten unterschiedlicher ' +
    'Zeitstellung. Die Sammlung ist mit ausdrücklicher Anmerkung erfasst, denn ein Weglassen würde sie nicht ' +
    'weniger zitiert machen.</li>' +
    '<li><strong>Zahlen aus älteren Berichten.</strong> Figurinenzahlen sind zwischen Kampagnen nicht ' +
    'vergleichbar: Vasić führte im frühen 20. Jahrhundert die gesamte Plastik samt Gewichten und Spulen auf, ' +
    'während moderne Publikationen die Kategorien trennen. Das Feld zum Sammlungsumfang ist daher ' +
    '<em>annähernd</em> und dient dem Größenvergleich, nicht einer Zählung.</li>' +
    '<li><strong>Kulturzuweisung nach einer einzigen Scherbe.</strong> Eine Fundstelle mit drei Fragmenten ' +
    'Vinča-Keramik ist keine Vinča-Siedlung. Wo die Zugehörigkeit strittig ist, steht das in der Sammlungsnotiz, ' +
    'statt für eine sauberere Karte verschwiegen zu werden.</li>' +
    '</ol>';

  DE['about.lit_h'] = '<h2>Literatur, die der gesamten Datenbank zugrunde liegt</h2>';
  DE['about.lit_p'] =
    '<p>Neben den bei jeder Fundstelle genannten Quellen tragen diese Arbeiten die Kultureinteilungen, die ' +
    'Chronologie und die Typologie:</p>';

  DE['about.limits_h'] = '<h2>Einschränkungen</h2>';
  DE['about.limits_p'] =
    '<p>Dies ist ein Forschungswerkzeug, kein abschließender wissenschaftlicher Katalog. Die Figurinenzahlen je ' +
    'Fundstelle sind Näherungen und stammen aus publizierten Berichten, deren Kriterien untereinander nicht ' +
    'vergleichbar sind. Die Zuordnung von Objekten zu einer Phase innerhalb einer Kultur folgt der Publikation ' +
    'und wurde nicht unabhängig überprüft. Einige Fundstellen sind nur aus Begehungen bekannt und ihre kulturelle ' +
    'Zuordnung ist wahrscheinlich, nicht bewiesen — das steht in der Sammlungsnotiz. Jeder Eintrag sollte vor ' +
    'wissenschaftlicher Nutzung anhand der zitierten Primärliteratur geprüft werden.</p>';

  window.VINCA_I18N.registerDict('de', DE);

  /* ---------------------------------------------------------------- IT --- */
  var IT = {
    'doc.title': 'Vinča — le radici della civiltà europea',
    'doc.description': 'Mappa interattiva e catalogo dei siti neolitici dei Balcani con plastica antropomorfa e zoomorfa: cultura di Vinča, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni e Karanovo–Gumelnița, con immagini degli oggetti e fonti.',
    'brand.title': 'Vinča — le radici della civiltà europea',
    'brand.slogan': 'Siti neolitici dei Balcani — ',
    'brand.home': 'Home',
    'tab.map': 'Mappa',
    'tab.gallery': 'Galleria',
    'tab.table': 'Tabelle',
    'tab.stats': 'Statistiche',
    'tab.about': 'Metodologia',
    'stats.intro': 'I grafici seguono i filtri attivi nella barra a sinistra — lo stesso insieme di mappa, galleria e tabelle.',
    'stats.empty': 'Nessun sito corrisponde ai filtri.',
    'stats.k.sites': 'siti',
    'stats.k.finds': 'reperti in catalogo',
    'stats.k.nfig': 'reperti pubblicati (Σ)',
    'stats.k.images': 'immagini libere',
    'stats.k.countries': 'paesi',
    'stats.k.museums': 'musei',
    'stats.chart.sites_culture': 'Siti per cultura',
    'stats.chart.sites_country': 'Siti per paese',
    'stats.chart.rs_ro_gap': 'Serbia vs Romania — siti ≫ reperti ≈',
    'stats.chart.sr_docs': 'Serbia — siti con reperti documentati vs senza',
    'stats.srdocs.with': 'Con reperti documentati',
    'stats.srdocs.without': 'Nessuno documentato (spesso non scavati)',
    'stats.note.sr_docs': '“Documentato” = consistenza pubblicata della collezione (Σ) o almeno un oggetto in catalogo. Zero non significa che sul sito manchino reperti — di solito che nulla è stato indagato o pubblicato.',
    'stats.chart.nfig_culture': 'Reperti pubblicati (Σ) per cultura',
    'stats.chart.finds_type': 'Reperti in catalogo per tipo',
    'stats.chart.sitetype': 'Tipo di sito',
    'stats.chart.images': 'Copertura fotografica (siti)',
    'stats.chart.conf': 'Affidabilità dell’ubicazione',
    'stats.chart.chrono': 'Occupazione cronologica (per secolo)',
    'stats.chart.cul_country': 'Cultura × paese (siti)',
    'stats.chart.museums': 'Musei più frequenti (siti)',
    'stats.chart.density': 'Densità del catalogo (reperti per sito)',
    'stats.chart.artefacts_cov': 'Pubblicato vs non pubblicato — copertura dei reperti',
    'stats.cov.unpublished': 'Non pubblicato (depositi)',
    'stats.cov.published': 'Pubblicato (in catalogo)',
    'stats.cov.tip_official': 'Σ pubblicati (ufficiale)',
    'stats.cov.tip_published': 'in catalogo',
    'stats.rsro.sites': 'Siti',
    'stats.rsro.nfig': 'Σ reperti (pubblicati)',
    'stats.note.nfig': 'Σ = 0 significa che la consistenza della collezione non è pubblicata, non che i reperti manchino.',
    'stats.note.artefacts_cov': 'Due quote mutuamente esclusive del Σ dei reperti pubblicati: non pubblicato (il resto nei depositi / fuori catalogo) e pubblicato (oggetti in catalogo — figurine, coperchi, ornamenti, vasi e altro).',
    'stats.note.rs_ro_gap': 'Due assi: a sinistra i siti (oro), a destra il Σ dei reperti (blu). Una scala comune nasconderebbe il divario tra i siti, perché i numeri dei reperti sono più grandi.',
    'stats.analysis.artefacts_cov': 'I dati mostrano un’asimmetria di accesso estrema: circa il {pct}% della popolazione di reperti ufficialmente nota è assente dal catalogo pubblico e, secondo gli indicatori disponibili, resta nei depositi museali. Letto come rapporto di copertura, il catalogo descrive solo una sottile coda dell’insieme noto. Non è un dettaglio tecnico: è un divario sistemico tra patrimonio documentato e ciò che è realmente accessibile al pubblico, con conseguenze per la ricerca, l’istruzione e la democrazia culturale su scala planetaria.',
    'stats.analysis.rs_ro_gap': 'La Serbia registra circa {sitesRatio}× più siti della Romania ({sitesRs} contro {sitesRo}), mentre i totali dei reperti pubblicati restano dello stesso ordine di grandezza — {nfigRs} contro {nfigRo}. La densità di pubblicazione per sito diverge quindi nettamente: ~{densRs} in Serbia contro ~{densRo} in Romania (fattore ~{densRatio}×). È un chiaro segnale di documentazione diseguale, non necessariamente di potenziale archeologico diseguale.',
    'stats.analysis.sr_docs': 'Dei {total} siti in Serbia, {without} ({pctZero}%) non hanno né una consistenza pubblicata della collezione né un oggetto in catalogo — per lo più punti da ricognizione o da repertori, mai scavati sistematicamente. Solo {withDocs} ({pctDocs}%) entrano nell’insieme documentato. Ciò attenua in parte il contrasto con la Romania: la Serbia “vince” per numero di punti sulla mappa, ma gran parte di quei punti è ancora priva di un complesso documentato — perciò la densità calcolata su tutti i siti sovrastima il divario di pubblicazione.',
    'stats.note.chrono': 'Per ogni secolo si contano i siti il cui intervallo [da, a] si sovrappone a quel secolo.',
    'stats.note.filters': 'Cambia i filtri per confrontare sottoinsiemi (per es. una cultura in un solo paese).',
    'stats.img.free': 'con immagine libera',
    'stats.img.link': 'solo link / senza immagine libera',
    'stats.img.none': 'senza reperti in catalogo',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'altro',
    'stats.axis.sites': 'siti',
    'stats.axis.finds': 'reperti',
    'stats.axis.nfig': 'reperti',
    'stats.axis.bce': 'secolo (a.C.)',
    'lang.aria': 'Lingua e scrittura',
    'script.aria': 'Scrittura',
    'aria.filters': 'Filtri e ricerca',
    'aria.close_filters': 'Chiudi i filtri',
    'aria.close': 'Chiudi',
    'aria.close_image': 'Chiudi l’immagine',
    'aria.range_from': 'Da (a.C.)',
    'aria.range_to': 'A (a.C.)',
    'filter.heading': 'Filtri',
    'filter.search': 'Ricerca',
    'filter.search_ph': 'sito, oggetto, museo, bibliografia…',
    'filter.culture': 'Cultura',
    'filter.countries': 'Paesi odierni',
    'filter.chrono': 'Cronologia (anni a.C.)',
    'filter.chrono_note': 'Un sito rientra nella selezione se la sua datazione si sovrappone anche solo in parte all’intervallo scelto. I limiti del cursore seguono gli altri filtri.',
    'filter.findtype': 'Tipo di oggetto',
    'filter.only_img': 'solo siti con immagine',
    'filter.sitetype': 'Tipo di sito',
    'filter.museum': 'Museo e collezione',
    'filter.basemap': 'Mappa di base',
    'filter.export': 'Esporta l’insieme filtrato',
    'filter.all': 'tutti',
    'filter.apply': 'Mostra i risultati',
    'filter.apply_n': 'Mostra <b>{n}</b> siti',
    'basemap.dark_historic': 'Scura storica (OpenFreeMap)',
    'basemap.light_historic': 'Chiara storica (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Chiara (OpenFreeMap Positron)',
    'basemap.dark': 'Scura (OpenFreeMap Dark)',
    'filter.hillshade': 'rilievo (ombreggiatura)',
    'map.stack': '{n} nello stesso punto',
    'map.stack_hint': '{n} nello stesso punto — clicca per l’elenco',
    'map.failed': 'Impossibile caricare la mappa. Controlla la connessione e ricarica la pagina.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Topografica (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} siti &nbsp;·&nbsp; <b>{finds}</b> oggetti &nbsp;·&nbsp; <b>{images}</b> immagini &nbsp;·&nbsp; <b>{museums}</b> musei',
    'results.sites': 'siti',
    'results.finds': 'oggetti',
    'results.images': 'immagini',
    'results.museums': 'musei',
    'results.tip.sites': 'Mostra o nascondi i siti sulla mappa',
    'results.tip.finds': 'Solo siti con oggetti in catalogo',
    'results.tip.images': 'Solo siti con immagine',
    'results.tip.museums': 'Mostra o nascondi i musei sulla mappa',
    'range.full': 'intervallo completo: ',
    'range.partial': 'da–a: ',
    'bce': '{a}–{b} a.C.',
    'legend.title': 'Legenda — cultura',
    'legend.hollow': 'marcatore vuoto = numero di figurine non pubblicato',
    'legend.note': 'La forma del marcatore indica il tipo di sito, la dimensione la consistenza della collezione di figurine. Passa il mouse per una rapida occhiata, clicca per oggetti e fonti.',
    'tip.duration': 'Durata: ',
    'tip.finds': 'Oggetti in catalogo: ',
    'tip.with_image': ' · con immagine: ',
    'tip.cta': 'clicca per nota sulla collezione, oggetti e fonti',
    'detail.finds': 'Oggetti in catalogo ({n})',
    'detail.collection': 'Collezione di figurine e contesto di rinvenimento',
    'detail.culture': 'Cultura e fase',
    'detail.duration': 'Durata',
    'detail.sitetype': 'Tipo di sito',
    'detail.location': 'Posizione',
    'detail.coords': 'Coordinate',
    'detail.digs': 'Scavi',
    'detail.museum': 'Conservato presso',
    'detail.museum_badge': 'museo / collezione',
    'detail.museum_sites': 'Siti in catalogo ({n})',
    'detail.museum_sites_n': '{n} siti',
    'detail.museum_finds_n': '{n} in catalogo',
    'detail.museum_nfig_n': '≈ {n} figurine',
    'detail.museum_nfig_note': 'Consistenza approssimativa secondo gli inventari pubblicati dei siti conservati qui: <b>{n}</b> figurine — include oggetti senza scheda individuale in catalogo.',
    'detail.museum_by_culture': 'Per cultura',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} con immagine',
    'detail.museum_finds_empty': 'Nessun oggetto singolo in catalogo per questo museo.',
    'detail.nfig': 'Consistenza della collezione',
    'detail.nfig_n': '<b>{n}</b> figurine (dato approssimativo, da materiale pubblicato)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">numero non pubblicato</em>',
    'detail.sources': 'Fonti e bibliografia',
    'detail.image_sources': 'Fonti delle immagini',
    'detail.wiki': 'Wikipedia',
    'gal.title': 'Galleria degli oggetti',
    'gal.count': '{n} oggetti · {images} con immagine',
    'gal.note': 'Anteprime degli oggetti dei siti attualmente filtrati. Un clic su una fotografia libera (CC) la apre su questo sito. Voci protette senza immagine incorporata: il clic porta alla fonte esterna (museo o link indicato). La stessa immagine presente in più schede compare una sola volta; le altre fonti sono elencate nel pannello del sito. Il filtro “solo siti con immagine” esclude i siti privi di fotografia libera.',
    'gal.empty': 'Nessun oggetto corrisponde ai filtri.',
    'gal.noimg': 'senza immagine libera',
    'gal.open_source': 'clic → pagina della fonte',
    'gal.photo': 'foto: ',
    'gal.protected': 'fotografia protetta — vedi la fonte',
    'gal.ext.title': 'Fonti esterne',
    'gal.ext.count': '{n} collegamenti incorporati',
    'gal.ext.note': 'Incorporazioni ufficiali (Pinterest, Instagram, YouTube). I contenuti restano sulla piattaforma — non viene scaricato nulla. Si caricano solo quando la scheda entra nella visuale.',
    'gal.ext.lazy_hint': 'si carica quando entra nella visuale',
    'gal.ext.hosted': 'incorporato dalla piattaforma',
    'gal.ext.open_source': 'apri sulla piattaforma',
    'gal.ext.open_pinterest': 'Apri il pin su Pinterest',
    'gal.ext.open_instagram': 'Apri su Instagram',
    'gal.ext.open_link': 'Apri la fonte',
    'find.protected': 'protetto — vedi la fonte',
    'lightbox.foto': 'Foto: ',
    'lightbox.license': ' · licenza ',
    'lightbox.source': 'pagina della fonte',
    'lightbox.height': 'altezza {h} cm',
    'table.sites_n': '{n} siti',
    'table.sites_meta': '{n} siti · {span} · {note}',
    'table.th.site': 'Sito',
    'table.th.phase': 'Fase',
    'table.th.duration': 'Durata',
    'table.th.type': 'Tipo',
    'table.th.region': 'Regione',
    'table.th.coords': 'Coordinate',
    'table.th.nfig': 'Figurine',
    'table.th.museum': 'Collezione e museo',
    'table.in_catalog': '{n} in catalogo',
    'table.empty': 'Nessun sito corrisponde ai filtri.',
    'about.h.scope': 'Ambito, metodo e limiti di questo catalogo',
    'about.k.sites': 'siti',
    'about.k.finds': 'oggetti in catalogo',
    'about.k.images': 'immagini in galleria',
    'about.k.nfig': 'figurine pubblicate in totale',
    'about.k.countries': 'paesi e territori',
    'about.k.museums': 'musei e collezioni',
    'about.k.tels': 'tell',
    'about.k.necropoleis': 'necropoli',
    'about.th.culture': 'Cultura',
    'about.th.duration': 'Durata',
    'about.th.sites': 'Siti',
    'about.th.space': 'Regione',
    'about.findtypes_on': ' — in {n} siti della banca dati',

    'sitetype.naselje.short': 'insediamento',
    'sitetype.naselje.label': 'Insediamento (piano, a uno o più strati)',
    'sitetype.tel.short': 'tell',
    'sitetype.tel.label': 'Tell — insediamento con strati accumulati',
    'sitetype.nekropola.short': 'necropoli',
    'sitetype.nekropola.label': 'Necropoli',
    'sitetype.pecina.short': 'grotta',
    'sitetype.pecina.label': 'Grotta o riparo sotto roccia',
    'sitetype.svetiliste.short': 'santuario',
    'sitetype.svetiliste.label': 'Santuario o luogo di culto',
    'sitetype.ostava.short': 'ripostiglio',
    'sitetype.ostava.label': 'Ripostiglio o rinvenimento isolato',
    'sitetype.zbirka.short': 'collezione',
    'sitetype.zbirka.label': 'Collezione museale senza luogo di rinvenimento documentato',

    'findtype.antropomorfna': 'Figurina antropomorfa',
    'findtype.zoomorfna': 'Figurina zoomorfa',
    'findtype.prosopomorfna': 'Coperchio prosopomorfo o maschera',
    'findtype.hibridna': 'Figura ibrida (uomo–animale, uomo–pesce)',
    'findtype.model-kuce': 'Modello di casa o di santuario',
    'findtype.zrtvenik': 'Altare, altarino o vaso cultuale',
    'findtype.pintadera': 'Pintadera o sigillo a stampo',
    'findtype.plocica': 'Tavoletta o oggetto con segni',
    'findtype.nakit': 'Ornamenti, pendenti e idoli a placca',
    'findtype.posuda': 'Vaso, bicchiere o anfora',
    'findtype.orudje': 'Utensili e armi (pietra, osso, corno)',
    'findtype.grob': 'Tomba con corredo (documentazione di scavo)',
    'findtype.vitrina': 'Vetrina o gruppo di oggetti',
    'findtype.ostaci': 'Resti animali e materia prima',

    'conf.visoka': 'ubicazione certa',
    'conf.srednja': 'ubicazione approssimativa',
    'conf.niska': 'ubicazione ipotizzata',

    'nfig.0': 'consistenza non pubblicata',
    'nfig.9': '1–9 figurine',
    'nfig.49': '10–49 figurine',
    'nfig.199': '50–199 figurine',
    'nfig.inf': '200 e oltre',

    'country.Srbija': 'Serbia',
    'country.Rumunija': 'Romania',
    'country.Bugarska': 'Bulgaria',
    'country.Bosna i Hercegovina': 'Bosnia ed Erzegovina',
    'country.Ukrajina': 'Ucraina',
    'country.Mađarska': 'Ungheria',
    'country.Moldavija': 'Moldavia',
    'country.Severna Makedonija': 'Macedonia del Nord',
    'country.Hrvatska': 'Croazia',
    'country.Crna Gora': 'Montenegro',
    'country.Slovenija': 'Slovenia',
    'country.Austrija': 'Austria',
    'country.Sjedinjene Države': 'Stati Uniti',
    'country.Kosovo': 'Kosovo',

    'culture.vin.label': 'Cultura di Vinča',
    'culture.vin.span': '5400–4500 a.C.',
    'culture.vin.note': 'Vinča A–D · Serbia, Banato, Transilvania, Kosovo, Macedonia settentrionale, Bosnia orientale',
    'culture.vin.stat': 'Cultura di Vinča',
    'culture.vin.intro': 'Nucleo del catalogo. Vinča è la maggiore produttrice di figurine antropomorfe del Neolitico europeo: compaiono in ogni insediamento scavato, nelle case e non nelle tombe, e si contano a migliaia. Accanto ad esse due forme quasi sconosciute altrove — coperchi prosopomorfi con volto e tavolette con segni incisi da Turdaş e Tărtăria.',
    'culture.vin.desc': 'La maggiore cultura neolitica dei Balcani e la maggiore produttrice di figurine del Neolitico europeo. Durò circa nove secoli, con il nucleo nei bacini del Danubio e della Morava e un’estensione dalla Transilvania alla conca di Skopje. La plastica è quasi esclusivamente un rinvenimento domestico, in argilla cotta, con volto a maschera e ornato inciso che probabilmente rappresenta abito e ornamenti. Vinča–Belo Brdo resta il principale riferimento stratigrafico per il Neolitico sudorientale europeo: nove metri di deposito culturale scavati da Vasić a partire dal 1908.',

    'culture.sta.label': 'Starčevo–Körös–Criș',
    'culture.sta.span': '6200–5300 a.C.',
    'culture.sta.note': 'Starčevo I–IV · Serbia, Vojvodina, Ungheria, Romania, Bosnia',
    'culture.sta.stat': 'Cultura di Starčevo',
    'culture.sta.intro': 'Il primo Neolitico dei Balcani e il predecessore immediato di Vinča. Le figurine sono assai più rare: pochi pezzi, spesso solo un torso a colonna senza volto, mentre sono più comuni le forme zoomorfe e gli altari a quattro gambe. Questo contrasto rende indispensabile qui lo strato di Starčevo — senza di esso la plastica di Vinča sembrerebbe una continuazione e non una rottura.',
    'culture.sta.desc': 'La più antica cultura neolitica dei Balcani centrali, parte del complesso Starčevo–Körös–Criș che copre la Serbia, il bacino pannonico e la Romania occidentale. Gli insediamenti sono poco profondi e di breve durata; la ceramica è dipinta in bianco e scura (barbottina). Le figurine sono poche e tipologicamente diverse da quelle di Vinča: a colonna, senza volto modellato, con la parte posteriore fortemente accentuata. Gli oggetti più noti di questa cultura non sono figurine, ma altari a quattro gambe e vasi zoomorfi.',

    'culture.lep.label': 'Lepenski Vir e il circolo delle Porte di Ferro',
    'culture.lep.span': '9500–5500 a.C.',
    'culture.lep.note': 'Proto-Lepenski Vir, Lepenski Vir I–III · Porte di Ferro, Serbia e Romania',
    'culture.lep.stat': 'Circolo delle Porte di Ferro',
    'culture.lep.intro': 'L’unico strato di questo catalogo che non è di argilla cotta. La scultura delle Porte di Ferro è di arenaria, monumentale, incassata nei pavimenti delle case accanto al focolare, e qui più antica della ceramica di vari secoli. È anche l’unico caso europeo di una comunità di cacciatori-raccoglitori che produce scultura in pietra lungo una catena di insediamenti prima dell’agricoltura.',
    'culture.lep.desc': 'Una sequenza insediativa mesolitico–neolitica antica nella gola delle Porte di Ferro, secondo gli scavi di Srejović del 1965–1970. La scultura è ricavata da ciottoli fluviali di arenaria, delle dimensioni di una testa, incassati nei pavimenti di case trapezoidali accanto a un focolare rettangolare. Il motivo è ibrido — un volto umano con bocca e occhi da pesce — ed è letto in relazione al Danubio e alla pesca. Cronologicamente precede quasi tutto il resto di questa banca dati: gli strati più antichi arrivano al IX millennio a.C.',

    'culture.but.label': 'Cultura di Butmir',
    'culture.but.span': '5100–4500 a.C.',
    'culture.but.note': 'Butmir I–III · Bosnia centrale, Neretva, Drina',
    'culture.but.stat': 'Cultura di Butmir',
    'culture.but.intro': 'Il ramo occidentale del Neolitico balcanico, scoperto nel 1893 presso Sarajevo e presentato al mondo al congresso di archeologia del 1894. La plastica di Butmir ha un tipo proprio: testa con naso pronunciato e senza bocca, corpo non decorato e superficie lucidata a specchio. La ceramica a spirale di Butmir è tra le più raffinate del Neolitico balcanico.',
    'culture.but.desc': 'Una cultura della Bosnia centrale, contemporanea al Vinča evoluto, incentrata sulla piana di Sarajevo e sulla valle della Bosna. Radimský scavò Butmir nel 1893; la pubblicazione di Fiala e Hörnes ne fece una delle prime culture neolitiche europee note a livello internazionale. Le figurine sono numerose e tipologicamente coerenti: teste realistiche con naso marcato, spesso con cavità oculari, e superfici lucidate senza ornato inciso — un netto contrasto con Vinča.',

    'culture.ham.label': 'Hamangia',
    'culture.ham.span': '5250–4500 a.C.',
    'culture.ham.note': 'Hamangia I–IV · Dobrugia, Romania e Bulgaria',
    'culture.ham.stat': 'Cultura di Hamangia',
    'culture.ham.intro': 'La famiglia più piccola del catalogo, eppure custodisce l’oggetto singolo più noto del Neolitico europeo — il “Pensatore” di Cernavodă. Hamangia è l’unica cultura di questo circolo in cui le figurine sono state rinvenute nelle tombe, e l’unica che realizza figure maschili sedute. È anche l’unica con plastica in marmo di tipo egeo.',
    'culture.ham.desc': 'Una cultura della Dobrugia, tra il Danubio e il Mar Nero, con un’origine probabilmente nel circolo anatolico–egeo più che in quello balcanico. La necropoli di Cernavodă ha restituito il “Pensatore” e la “Donna seduta” — una coppia dalla stessa tomba divenuta emblema visivo del Neolitico europeo. A differenza di Vinča, la plastica di Hamangia è corredo funerario, statica e priva di decorazione, con il corpo ridotto a masse geometriche.',

    'culture.cuc.label': 'Cucuteni–Trypillia',
    'culture.cuc.span': '5050–3500 a.C.',
    'culture.cuc.note': 'Cucuteni A–B, Trypillia A–C · Romania, Moldavia, Ucraina',
    'culture.cuc.stat': 'Cucuteni–Trypillia',
    'culture.cuc.intro': 'La cultura più estesa e più longeva del circolo, con insediamenti fino a 320 ha — i più grandi d’Europa prima delle città. La plastica è più stilizzata che a Vinča: il corpo ridotto a rombo e cono, l’ornato inciso in fasce regolari. Il suo tratto distintivo sono i gruppi di figurine rinvenuti insieme, come il “Consiglio delle dee” di Poduri–Dealul Ghindaru con ventuno figure e troni.',
    'culture.cuc.desc': 'Una cultura eneolitica tra i Carpazi e il Dnepr — Cucuteni in Romania, Trypillia in Ucraina. Celebre per la ceramica dipinta in tre colori e per insediamenti enormi (Talianki, Maidanetske, Nebelivka) periodicamente incendiati fino alle fondamenta — l’“orizzonte delle case bruciate”. Le figurine sono numerose, fortemente stilizzate, con ornato inciso in fasce regolari e frequenti rinvenimenti in gruppo dentro vasi o presso altari domestici.',

    'culture.kar.label': 'Karanovo–Gumelnița–Kodžadermen',
    'culture.kar.span': '4700–3900 a.C.',
    'culture.kar.note': 'Karanovo V–VI, Gumelnița A–B · Bulgaria, Romania meridionale',
    'culture.kar.stat': 'Karanovo–Gumelnița',
    'culture.kar.intro': 'La cultura dei tell dei Balcani orientali e la più ricca di metallo: la necropoli di Varna ha restituito l’oro lavorato più antico del mondo. La plastica è varia — dagli idoli in osso “en violon” alle figure in lamina d’oro fino a grandi gruppi in argilla come la “Famiglia” di Hotnitsa. Qui le figurine escono nel modo più netto dalla casa ed entrano in tombe e ripostigli.',
    'culture.kar.desc': 'Un complesso eneolitico dei Balcani orientali: Karanovo V–VI in Bulgaria, Gumelnița nella Romania meridionale, Kodžadermen in Dobrugia. Gli insediamenti sono tell — colline artificiali di strati accumulati alte diversi metri. La cultura è nota per la più antica lavorazione dell’oro (Varna, ca. 4600–4200 a.C.) e per un ampio ventaglio tipologico di plastica: figurine di argilla, idoli a placca d’oro, idoli in osso “en violon” e rinvenimenti in gruppo nei ripostigli.',

    'culture.vuc.label': 'Cultura di Vučedol',
    'culture.vuc.span': '3000–2200 a.C.',
    'culture.vuc.note': 'Vučedol antico–classico–tardo · Slavonia, Sirmia, Pannonia occidentale, Bosnia centrale, Alpi orientali',
    'culture.vuc.stat': 'Cultura di Vučedol',
    'culture.vuc.intro': 'Lo strato più recente del catalogo e l’erede del circolo Baden–Kostolac nei Balcani occidentali. La plastica non è di massa come a Vinča: caratteristici sono i vasi cultuali zoomorfi — la celebre “colomba di Vučedol” (più probabilmente una pernice) — poi i modelli di piede o di calzatura e rare figure antropomorfe con ornato inciso e intarsiato di bianco. Senza di essa non si vedrebbe che cosa accadde alla tradizione figurativa dopo la fine dei circoli di Vinča e Karanovo.',
    'culture.vuc.desc': 'Una cultura del tardo Eneolitico dei Balcani occidentali e del medio Danubio, sito eponimo Vučedol presso Vukovar. Durò all’incirca dal 3000 al 2200 a.C., con il nucleo nella Slavonia orientale e in Sirmia e un’estensione verso Ungheria, Slovenia, Bosnia e Bocche di Cattaro. È nota per la metallurgia avanzata del rame, la ceramica riccamente intarsiata e i vasi cultuali zoomorfi. La plastica antropomorfa è più rara che a Vinča, ma tipologicamente chiara e ben documentata (Schmidt 1945; Dimitrijević; Durman).'
  };

  IT['about.unit'] =
    '<div class="callout"><strong>Che cosa conta qui come scheda.</strong> Una scheda è un <em>sito</em>; ' +
    'i singoli oggetti stanno al suo interno. La ragione è pratica e dà forma all’intero catalogo: le figurine ' +
    'del Neolitico europeo si contano a decine di migliaia, mentre le fotografie con licenza libera sono solo ' +
    'poche centinaia. Se l’unità della scheda fosse l’oggetto, la mappa mostrerebbe la distribuzione dei ' +
    'fotografi e non quella della plastica. Perciò un sito entra nella banca dati con una nota sulla collezione, ' +
    'il numero pubblicato di figurine e la bibliografia anche senza una sola immagine — attualmente ne sono ' +
    'così {bez} su {n}.</div>';

  IT['about.cultures_h'] = '<h2>Otto culture e perché stanno insieme</h2>';
  IT['about.cultures_p'] =
    '<p>Il catalogo è costruito attorno alla <strong>cultura di Vinča</strong>, ma la plastica di Vinča non si ' +
    'può leggere da sola. Ciò che ha di particolare emerge solo nel confronto: che la figurina stia nella casa e ' +
    'non nella tomba è chiaro rispetto a Hamangia, dove sta nella tomba; che sia di argilla cotta rispetto a ' +
    'Lepenski Vir, dove è di arenaria; che sia abbondante rispetto a Starčevo, dove non ce n’è quasi; che ' +
    'l’ornato sia inciso e non dipinto rispetto a Cucuteni; che dopo la fine del circolo di Vinča la tradizione ' +
    'figurativa continui nei vasi cultuali zoomorfi rispetto a Vučedol. Perciò predecessori, vicini e successori ' +
    'sono nella banca dati, ciascuno con un proprio colore sulla mappa.</p>';

  IT['about.coords_h'] = '<h2>Da dove vengono le coordinate</h2>';
  IT['about.coords_p'] =
    '<p>Le coordinate non sono state rilevate sul terreno per questo progetto. Per i siti con un’area gestita o ' +
    'una zona di tutela segnalata — Vinča–Belo Brdo, Lepenski Vir, Pločnik, Butmir, Karanovo — il punto è preso ' +
    'dal luogo stesso ed è indicato come <em>ubicazione certa</em>. Per i siti noti solo dal nome del villaggio e ' +
    'da un passo della bibliografia, il punto è il centro di quel luogo: <em>ubicazione approssimativa</em>. Per ' +
    'alcuni siti distrutti da bonifiche, edificazione o dall’allagamento di un bacino dopo la costruzione di una ' +
    'diga resta solo un’indicazione descrittiva dal rapporto di scavo: <em>ubicazione ipotizzata</em>.</p>';

  IT['about.djerdap'] =
    '<div class="callout"><strong>Le Porte di Ferro sono un caso a sé.</strong> La costruzione della centrale ' +
    'idroelettrica Đerdap I nel 1969–1972 innalzò il Danubio al punto che la maggior parte degli insediamenti ' +
    'lepenskiani fu sommersa. Solo Lepenski Vir stesso fu spostato 30 m più a monte del pendio e oggi si trova a ' +
    'una quota nuova; Vlasac, Padina e Hajdučka Vodenica sono sott’acqua. Le coordinate di questa banca dati ' +
    'indicano le posizioni originarie dei piani di scavo, non la riva odierna.</div>';

  IT['about.dating_h'] = '<h2>La datazione e i suoi limiti</h2>';
  IT['about.dating_p'] =
    '<p>I campi <code>from</code> e <code>to</code> danno un intervallo di durata per il <em>sito</em>, non per ' +
    'un singolo oggetto, in anni calibrati a.C. Dove esiste una serie radiocarbonica pubblicata (Vinča–Belo ' +
    'Brdo, Lepenski Vir, Okolište, Uivar), l’intervallo segue quelle date. Dove la datazione è solo tipologica, ' +
    'sulla ceramica, l’intervallo è quello della fase — più ampio di quanto sarebbe stata l’occupazione ' +
    'reale.</p>';

  IT['about.dating_note'] =
    '<div class="callout"><strong>Perché le date in bibliografia divergono di secoli.</strong> I lavori più ' +
    'antichi, compresi Vasić e Garašanin, usano anni radiocarbonici non calibrati o una datazione puramente ' +
    'tipologica per paralleli egei, e abbassano regolarmente Vinča fino al 3000 a.C. La calibrazione della scala ' +
    'radiocarbonica negli anni Sessanta e Settanta spostò indietro l’intero Neolitico europeo di circa mille ' +
    'anni — e rovesciò la premessa della vecchia scuola secondo cui il Neolitico balcanico dipende dall’Egeo e ' +
    'dall’Anatolia. Questo catalogo usa sistematicamente date calibrate, perciò i numeri non coincideranno con ' +
    'la bibliografia anteriore al 1980.</div>';

  IT['about.types_h'] = '<h2>Tipologia degli oggetti</h2>';
  IT['about.types_p'] =
    '<p>La suddivisione per tipo è volutamente grossolana, perché le tipologie di dettaglio variano da cultura a ' +
    'cultura e da studioso a studioso. Ciò che questa banca dati distingue sono classi di oggetti che la ' +
    'bibliografia separa senza contestazioni serie:</p>';

  IT['about.figurine_note'] =
    '<div class="callout"><strong>Che cosa qui non è una “figurina”.</strong> I conteggi pubblicati di figurine ' +
    'escludono pesi da telaio, rocchetti, semplici coni e frammenti di funzione incerta, anche se i rapporti più ' +
    'antichi spesso li elencano insieme alla plastica. Sono inclusi i frammenti pubblicati come figurine — cosa ' +
    'importante, perché gran parte della plastica neolitica è stata rinvenuta rotta, probabilmente in modo ' +
    'intenzionale.</div>';

  IT['about.images_h'] = '<h2>Immagini, autori e licenze</h2>';
  IT['about.images_p'] =
    '<p>Una regola, verificata automaticamente a ogni modifica della banca dati: <strong>nessuna immagine senza ' +
    'autore indicato e licenza</strong>. <code>tools/build-report.js</code> si ferma se un oggetto ha ' +
    'un’immagine ma manca di <code>credit</code> e <code>license</code>, o se la licenza non rientra tra le ' +
    'chiavi elencate. Le immagini arrivano per tre canali:</p>';

  IT['about.images_li1'] =
    '<li><strong>Immagini libere da Wikimedia Commons e da altri archivi aperti.</strong> La banca dati conserva ' +
    'solo il nome del file; l’applicazione costruisce sia l’URL dell’immagine sia la pagina del file con i dati ' +
    'completi di autore e licenza. Un clic in galleria porta lì.</li>';
  IT['about.images_li2'] =
    '<li><strong>Immagini locali aggiunte dall’utente.</strong> I file vanno in ' +
    '<code>img/&lt;site-id&gt;/</code>, autore e licenza in <code>IZVORI.txt</code> nella stessa cartella, poi ' +
    '<code>npm run images</code>. Un’immagine locale ha priorità su una remota, così l’applicazione funziona ' +
    'anche offline.</li>';
  IT['about.images_li3'] =
    '<li><strong>Solo link alla fonte.</strong> Per gli oggetti la cui fotografia è coperta da pieno diritto ' +
    'd’autore — la maggior parte delle fotografie museali — la scheda di galleria resta ma senza immagine: ' +
    'descrizione, misure, numero di inventario e un link alla pagina del museo. Non vengono eliminati, ' +
    'altrimenti la banca dati mostrerebbe solo ciò che per caso è libero.</li>';

  IT['about.museum_note'] =
    '<div class="callout"><strong>Sulle fotografie museali.</strong> Che un oggetto abbia settemila anni non ' +
    'rende libera la sua fotografia. L’oggetto può essere di pubblico dominio; la fotografia è un’opera con un ' +
    'proprio autore e una propria durata di tutela. Perciò qui nessuna fotografia museale viene presa senza un ' +
    'fondamento e, dove non esiste un’immagine libera, resta un link alla fonte — l’unico modo corretto perché ' +
    'un catalogo sia ampio senza appropriarsi del lavoro altrui.</div>';

  IT['about.errors_h'] = '<h2>Errori sistematici che questo catalogo evita</h2>';
  IT['about.errors'] =
    '<ol>' +
    '<li><strong>Una mappa di figurine non è una mappa della distribuzione antica.</strong> La densità dei punti ' +
    'qui mostra soprattutto dove si è scavato. I bacini del Danubio e della Morava sono fitti perché lì erano ' +
    'gli istituti e le grandi campagne di scavo di emergenza prima di dighe e strade; le aree vuote della Serbia ' +
    'occidentale e dell’interno della Bosnia significano per lo più che non c’è stata ricognizione sistematica, ' +
    'non che nessuno vi abitasse.</li>' +
    '<li><strong>La “dea madre” come risposta preconfezionata.</strong> Leggere ogni figurina femminile come una ' +
    'dea della fertilità, idea diffusa nel Novecento da Gimbutas e altri, non è più accettata nella disciplina ' +
    'come spiegazione generale. Le prove contrarie sono concrete: gran parte della plastica di Vinča è asessuata ' +
    'o maschile, rinvenuta in rifiuti e riempimenti di case anziché su altari, e rotta intenzionalmente. Questo ' +
    'catalogo registra che cosa è stato trovato e dove, non che cosa significasse l’oggetto.</li>' +
    '<li><strong>La “scrittura di Vinča”.</strong> I segni incisi da Turdaş, Tărtăria e Gradešnica esistono e ' +
    'sono registrati come <em>tavoletta con segni</em>. Ciò che non esiste è la prova che siano scrittura: ' +
    'nessuna sequenza ripetuta di lunghezza sufficiente, nessun testo bilingue, e l’inventario dei segni non ' +
    'corrisponde né a un sillabario né a un alfabeto. L’affermazione che precedano il cuneiforme poggia su una ' +
    'datazione corretta e su una premessa falsa — che un segno equivalga a scrittura.</li>' +
    '<li><strong>Le tavolette di Tărtăria e la loro stratigrafia.</strong> L’oggetto più citato di questo ' +
    'circolo è anche il più problematico: N. Vlassa pubblicò le tavolette nel 1961, ma la posizione di ' +
    'rinvenimento non fu documentata né con fotografie né con planimetrie, e furono trovate insieme a oggetti di ' +
    'epoche diverse. La collezione è registrata, con una nota esplicita, perché ometterla non la renderebbe meno ' +
    'citata.</li>' +
    '<li><strong>I numeri dei rapporti più antichi.</strong> I conteggi di figurine non sono confrontabili tra ' +
    'campagne: all’inizio del Novecento Vasić elencava tutta la plastica insieme a pesi e rocchetti, mentre le ' +
    'pubblicazioni moderne separano le categorie. Perciò il campo sulla consistenza della collezione è ' +
    '<em>approssimativo</em> e serve al confronto di ordine di grandezza, non a un censimento.</li>' +
    '<li><strong>Attribuire una cultura sulla base di un solo coccio.</strong> Un sito con tre frammenti di ' +
    'ceramica di Vinča non è un insediamento di Vinča. Dove l’attribuzione è discussa, ciò è indicato nella nota ' +
    'sulla collezione anziché essere taciuto per una mappa più ordinata.</li>' +
    '</ol>';

  IT['about.lit_h'] = '<h2>Bibliografia alla base dell’intera banca dati</h2>';
  IT['about.lit_p'] =
    '<p>Oltre alle fonti indicate per ciascun sito, questi lavori sostengono le suddivisioni culturali, la ' +
    'cronologia e la tipologia:</p>';

  IT['about.limits_h'] = '<h2>Limiti</h2>';
  IT['about.limits_p'] =
    '<p>Questo è uno strumento di ricerca, non un catalogo scientifico definitivo. I conteggi di figurine per ' +
    'sito sono approssimativi e tratti da rapporti pubblicati i cui criteri non sono confrontabili tra loro. ' +
    'L’attribuzione degli oggetti a una fase interna a una cultura segue la pubblicazione e non è stata ' +
    'verificata in modo indipendente. Alcuni siti sono noti solo da ricognizione e la loro appartenenza ' +
    'culturale è probabile, non dimostrata — questo è indicato nella nota sulla collezione. Ogni voce andrebbe ' +
    'verificata sulla bibliografia primaria citata prima di un uso scientifico.</p>';

  window.VINCA_I18N.registerDict('it', IT);

  /* ---------------------------------------------------------------- FR --- */
  var FR = {
    'doc.title': 'Vinča — aux racines de la civilisation européenne',
    'doc.description': 'Carte interactive et catalogue des sites néolithiques des Balkans à figurines anthropomorphes et zoomorphes : culture de Vinča, Starčevo, Lepenski Vir, Butmir, Hamangia, Cucuteni et Karanovo–Gumelnița, avec images des objets et sources.',
    'brand.title': 'Vinča — aux racines de la civilisation européenne',
    'brand.slogan': 'Sites néolithiques des Balkans — ',
    'brand.home': 'Accueil',
    'tab.map': 'Carte',
    'tab.gallery': 'Galerie',
    'tab.table': 'Tableaux',
    'tab.stats': 'Statistiques',
    'tab.about': 'Méthodologie',
    'stats.intro': 'Les graphiques suivent les filtres actifs dans la barre de gauche — le même ensemble que la carte, la galerie et les tableaux.',
    'stats.empty': 'Aucun site ne correspond aux filtres.',
    'stats.k.sites': 'sites',
    'stats.k.finds': 'objets au catalogue',
    'stats.k.nfig': 'objets publiés (Σ)',
    'stats.k.images': 'images libres',
    'stats.k.countries': 'pays',
    'stats.k.museums': 'musées',
    'stats.chart.sites_culture': 'Sites par culture',
    'stats.chart.sites_country': 'Sites par pays',
    'stats.chart.rs_ro_gap': 'Serbie vs Roumanie — sites ≫ objets ≈',
    'stats.chart.sr_docs': 'Serbie — sites avec objets documentés vs sans',
    'stats.srdocs.with': 'Avec objets documentés',
    'stats.srdocs.without': 'Aucun documenté (souvent non fouillés)',
    'stats.note.sr_docs': '« Documenté » = volume de la collection publié (Σ) ou au moins un objet au catalogue. Zéro ne signifie pas qu’il n’y a pas d’objets sur le terrain — le plus souvent que rien n’a été étudié ni publié.',
    'stats.chart.nfig_culture': 'Objets publiés (Σ) par culture',
    'stats.chart.finds_type': 'Objets du catalogue par type',
    'stats.chart.sitetype': 'Type de site',
    'stats.chart.images': 'Couverture photographique (sites)',
    'stats.chart.conf': 'Fiabilité de la localisation',
    'stats.chart.chrono': 'Occupation chronologique (par siècle)',
    'stats.chart.cul_country': 'Culture × pays (sites)',
    'stats.chart.museums': 'Musées les plus fréquents (sites)',
    'stats.chart.density': 'Densité du catalogue (objets par site)',
    'stats.chart.artefacts_cov': 'Publié vs non publié — couverture des objets',
    'stats.cov.unpublished': 'Non publié (réserves)',
    'stats.cov.published': 'Publié (au catalogue)',
    'stats.cov.tip_official': 'Σ publiés (officiel)',
    'stats.cov.tip_published': 'au catalogue',
    'stats.rsro.sites': 'Sites',
    'stats.rsro.nfig': 'Σ objets (publiés)',
    'stats.note.nfig': 'Σ = 0 signifie que le volume de la collection n’est pas publié, non qu’il n’existe pas d’objets.',
    'stats.note.artefacts_cov': 'Deux parts mutuellement exclusives du Σ des objets publiés : non publié (le reste en réserves / hors catalogue) et publié (objets du catalogue — figurines, couvercles, parures, vases et le reste).',
    'stats.note.rs_ro_gap': 'Deux axes : à gauche les sites (or), à droite le Σ des objets (bleu). Une échelle commune masquerait l’écart entre les sites, car les effectifs d’objets sont numériquement plus grands.',
    'stats.analysis.artefacts_cov': 'Les chiffres révèlent une asymétrie d’accès extrême : environ {pct} % de la population d’objets officiellement connue est absente du catalogue public et, selon les indicateurs disponibles, demeure dans les réserves des musées. Lu comme un taux de couverture, le catalogue ne décrit qu’une mince queue de l’ensemble connu. Ce schéma n’est pas un détail technique : c’est un écart systémique entre le patrimoine documenté et ce qui est réellement accessible au public, avec des conséquences pour la recherche, l’éducation et la démocratie culturelle à l’échelle planétaire.',
    'stats.analysis.rs_ro_gap': 'La Serbie compte environ {sitesRatio}× plus de sites que la Roumanie ({sitesRs} contre {sitesRo}), alors que les totaux d’objets publiés sont du même ordre de grandeur — {nfigRs} contre {nfigRo}. La densité de publication par site diverge donc fortement : ~{densRs} en Serbie contre ~{densRo} en Roumanie (facteur ~{densRatio}×). C’est le signe net d’une documentation inégale, pas nécessairement d’un potentiel archéologique inégal.',
    'stats.analysis.sr_docs': 'Sur {total} sites en Serbie, {without} ({pctZero} %) n’ont ni volume de collection publié ni objet au catalogue — pour l’essentiel des points de prospection ou de répertoire, jamais fouillés systématiquement. Seuls {withDocs} ({pctDocs} %) entrent dans l’ensemble documenté. Cela atténue en partie le contraste avec la Roumanie : la Serbie « gagne » en nombre de points sur la carte, mais une grande part de ces points reste dépourvue d’assemblage documenté — la densité calculée sur tous les sites surestime donc l’écart de publication.',
    'stats.note.chrono': 'Pour chaque siècle sont comptés les sites dont l’intervalle [de, à] recoupe ce siècle.',
    'stats.note.filters': 'Modifiez les filtres pour comparer des sous-ensembles (par ex. une culture dans un seul pays).',
    'stats.img.free': 'avec image libre',
    'stats.img.link': 'lien seul / sans image libre',
    'stats.img.none': 'sans objets au catalogue',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'autres',
    'stats.axis.sites': 'sites',
    'stats.axis.finds': 'objets',
    'stats.axis.nfig': 'objets',
    'stats.axis.bce': 'siècle (av. J.-C.)',
    'lang.aria': 'Langue et écriture',
    'script.aria': 'Écriture',
    'aria.filters': 'Filtres et recherche',
    'aria.close_filters': 'Fermer les filtres',
    'aria.close': 'Fermer',
    'aria.close_image': 'Fermer l’image',
    'aria.range_from': 'De (av. J.-C.)',
    'aria.range_to': 'À (av. J.-C.)',
    'filter.heading': 'Filtres',
    'filter.search': 'Recherche',
    'filter.search_ph': 'site, objet, musée, bibliographie…',
    'filter.culture': 'Culture',
    'filter.countries': 'Pays actuels',
    'filter.chrono': 'Chronologie (années av. J.-C.)',
    'filter.chrono_note': 'Un site est retenu si sa datation recoupe, même partiellement, l’intervalle choisi. Les bornes du curseur suivent les autres filtres.',
    'filter.findtype': 'Type d’objet',
    'filter.only_img': 'sites avec image seulement',
    'filter.sitetype': 'Type de site',
    'filter.museum': 'Musée et collection',
    'filter.basemap': 'Fond de carte',
    'filter.export': 'Exporter l’ensemble filtré',
    'filter.all': 'tous',
    'filter.apply': 'Afficher les résultats',
    'filter.apply_n': 'Afficher <b>{n}</b> sites',
    'basemap.dark_historic': 'Sombre historique (OpenFreeMap)',
    'basemap.light_historic': 'Claire historique (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Claire (OpenFreeMap Positron)',
    'basemap.dark': 'Sombre (OpenFreeMap Dark)',
    'filter.hillshade': 'relief (ombrage)',
    'map.stack': '{n} au même endroit',
    'map.stack_hint': '{n} au même endroit — cliquez pour la liste',
    'map.failed': 'La carte n’a pas pu être chargée. Vérifiez la connexion et rechargez la page.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Topographique (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} sites &nbsp;·&nbsp; <b>{finds}</b> objets &nbsp;·&nbsp; <b>{images}</b> images &nbsp;·&nbsp; <b>{museums}</b> musées',
    'results.sites': 'sites',
    'results.finds': 'objets',
    'results.images': 'images',
    'results.museums': 'musées',
    'results.tip.sites': 'Afficher ou masquer les sites sur la carte',
    'results.tip.finds': 'Uniquement les sites avec objets au catalogue',
    'results.tip.images': 'Uniquement les sites avec image',
    'results.tip.museums': 'Afficher ou masquer les musées sur la carte',
    'range.full': 'intervalle complet : ',
    'range.partial': 'de–à : ',
    'bce': '{a}–{b} av. J.-C.',
    'legend.title': 'Légende — culture',
    'legend.hollow': 'marqueur creux = nombre de figurines non publié',
    'legend.note': 'La forme du marqueur indique le type de site, sa taille l’ampleur de la collection de figurines. Survolez pour un aperçu rapide, cliquez pour les objets et les sources.',
    'tip.duration': 'Durée : ',
    'tip.finds': 'Objets au catalogue : ',
    'tip.with_image': ' · avec image : ',
    'tip.cta': 'cliquez pour la notice de collection, les objets et les sources',
    'detail.finds': 'Objets au catalogue ({n})',
    'detail.collection': 'Collection de figurines et contexte de découverte',
    'detail.culture': 'Culture et phase',
    'detail.duration': 'Durée',
    'detail.sitetype': 'Type de site',
    'detail.location': 'Localisation',
    'detail.coords': 'Coordonnées',
    'detail.digs': 'Fouilles',
    'detail.museum': 'Conservé à',
    'detail.museum_badge': 'musée / collection',
    'detail.museum_sites': 'Sites au catalogue ({n})',
    'detail.museum_sites_n': '{n} sites',
    'detail.museum_finds_n': '{n} au catalogue',
    'detail.museum_nfig_n': '≈ {n} figurines',
    'detail.museum_nfig_note': 'Taille approximative de la collection d’après les inventaires publiés des sites conservés ici : <b>{n}</b> figurines — y compris les objets sans fiche individuelle au catalogue.',
    'detail.museum_by_culture': 'Par culture',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} avec image',
    'detail.museum_finds_empty': 'Aucun objet individuel au catalogue pour ce musée.',
    'detail.nfig': 'Volume de la collection',
    'detail.nfig_n': '<b>{n}</b> figurines (approximatif, d’après le matériel publié)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">nombre non publié</em>',
    'detail.sources': 'Sources et bibliographie',
    'detail.image_sources': 'Sources des images',
    'detail.wiki': 'Wikipédia',
    'gal.title': 'Galerie des objets',
    'gal.count': '{n} objets · {images} avec image',
    'gal.note': 'Aperçus des objets des sites actuellement filtrés. Un clic sur une photographie libre (CC) l’ouvre sur ce site. Notices protégées sans image intégrée : le clic mène à la source externe (musée ou lien indiqué). Une même image issue de plusieurs notices n’apparaît qu’une fois ; les autres sources figurent dans le panneau du site. Le filtre « sites avec image seulement » écarte les sites sans photographie libre.',
    'gal.empty': 'Aucun objet ne correspond aux filtres.',
    'gal.noimg': 'sans image libre',
    'gal.open_source': 'clic → page de la source',
    'gal.photo': 'photo : ',
    'gal.protected': 'photographie protégée — voir la source',
    'gal.ext.title': 'Sources externes',
    'gal.ext.count': '{n} liens intégrés',
    'gal.ext.note': 'Intégrations officielles (Pinterest, Instagram, YouTube). Le contenu reste sur la plateforme — rien n’est téléchargé. Le chargement n’a lieu que lorsque la carte entre dans le champ de vision.',
    'gal.ext.lazy_hint': 'se charge à l’entrée dans le champ de vision',
    'gal.ext.hosted': 'intégré depuis la plateforme',
    'gal.ext.open_source': 'ouvrir sur la plateforme',
    'gal.ext.open_pinterest': 'Ouvrir l’épingle sur Pinterest',
    'gal.ext.open_instagram': 'Ouvrir sur Instagram',
    'gal.ext.open_link': 'Ouvrir la source',
    'find.protected': 'protégé — voir la source',
    'lightbox.foto': 'Photo : ',
    'lightbox.license': ' · licence ',
    'lightbox.source': 'page de la source',
    'lightbox.height': 'hauteur {h} cm',
    'table.sites_n': '{n} sites',
    'table.sites_meta': '{n} sites · {span} · {note}',
    'table.th.site': 'Site',
    'table.th.phase': 'Phase',
    'table.th.duration': 'Durée',
    'table.th.type': 'Type',
    'table.th.region': 'Région',
    'table.th.coords': 'Coordonnées',
    'table.th.nfig': 'Figurines',
    'table.th.museum': 'Collection et musée',
    'table.in_catalog': '{n} au catalogue',
    'table.empty': 'Aucun site ne correspond aux filtres.',
    'about.h.scope': 'Portée, méthode et limites de ce catalogue',
    'about.k.sites': 'sites',
    'about.k.finds': 'objets au catalogue',
    'about.k.images': 'images en galerie',
    'about.k.nfig': 'figurines publiées au total',
    'about.k.countries': 'pays et territoires',
    'about.k.museums': 'musées et collections',
    'about.k.tels': 'tells',
    'about.k.necropoleis': 'nécropoles',
    'about.th.culture': 'Culture',
    'about.th.duration': 'Durée',
    'about.th.sites': 'Sites',
    'about.th.space': 'Région',
    'about.findtypes_on': ' — sur {n} sites de la base',

    'sitetype.naselje.short': 'habitat',
    'sitetype.naselje.label': 'Habitat (de plaine, à une ou plusieurs couches)',
    'sitetype.tel.short': 'tell',
    'sitetype.tel.label': 'Tell — habitat à couches accumulées',
    'sitetype.nekropola.short': 'nécropole',
    'sitetype.nekropola.label': 'Nécropole',
    'sitetype.pecina.short': 'grotte',
    'sitetype.pecina.label': 'Grotte ou abri sous roche',
    'sitetype.svetiliste.short': 'sanctuaire',
    'sitetype.svetiliste.label': 'Sanctuaire ou lieu de culte',
    'sitetype.ostava.short': 'dépôt',
    'sitetype.ostava.label': 'Dépôt ou trouvaille isolée',
    'sitetype.zbirka.short': 'collection',
    'sitetype.zbirka.label': 'Collection de musée sans lieu de découverte documenté',

    'findtype.antropomorfna': 'Figurine anthropomorphe',
    'findtype.zoomorfna': 'Figurine zoomorphe',
    'findtype.prosopomorfna': 'Couvercle prosopomorphe ou masque',
    'findtype.hibridna': 'Figure hybride (homme–animal, homme–poisson)',
    'findtype.model-kuce': 'Modèle de maison ou de sanctuaire',
    'findtype.zrtvenik': 'Autel, support d’offrandes ou vase cultuel',
    'findtype.pintadera': 'Pintadera ou sceau-cachet',
    'findtype.plocica': 'Tablette ou objet à signes',
    'findtype.nakit': 'Parures, pendeloques et idoles-plaques',
    'findtype.posuda': 'Vase, gobelet ou amphore',
    'findtype.orudje': 'Outils et armes (pierre, os, bois de cerf)',
    'findtype.grob': 'Tombe avec mobilier (documentation de fouille)',
    'findtype.vitrina': 'Vitrine ou groupe d’objets',
    'findtype.ostaci': 'Restes animaux et matière première',

    'conf.visoka': 'localisation certaine',
    'conf.srednja': 'localisation approximative',
    'conf.niska': 'localisation supposée',

    'nfig.0': 'volume non publié',
    'nfig.9': '1–9 figurines',
    'nfig.49': '10–49 figurines',
    'nfig.199': '50–199 figurines',
    'nfig.inf': '200 et plus',

    'country.Srbija': 'Serbie',
    'country.Rumunija': 'Roumanie',
    'country.Bugarska': 'Bulgarie',
    'country.Bosna i Hercegovina': 'Bosnie-Herzégovine',
    'country.Ukrajina': 'Ukraine',
    'country.Mađarska': 'Hongrie',
    'country.Moldavija': 'Moldavie',
    'country.Severna Makedonija': 'Macédoine du Nord',
    'country.Hrvatska': 'Croatie',
    'country.Crna Gora': 'Monténégro',
    'country.Slovenija': 'Slovénie',
    'country.Austrija': 'Autriche',
    'country.Sjedinjene Države': 'États-Unis',
    'country.Kosovo': 'Kosovo',

    'culture.vin.label': 'Culture de Vinča',
    'culture.vin.span': '5400–4500 av. J.-C.',
    'culture.vin.note': 'Vinča A–D · Serbie, Banat, Transylvanie, Kosovo, Macédoine du Nord, Bosnie orientale',
    'culture.vin.stat': 'Culture de Vinča',
    'culture.vin.intro': 'Le cœur du catalogue. Vinča est la plus grande productrice de figurines anthropomorphes du Néolithique européen : elles apparaissent dans chaque habitat fouillé, dans les maisons et non dans les tombes, et se comptent par milliers. À côté d’elles, deux formes presque inconnues ailleurs — les couvercles prosopomorphes à visage et les tablettes à signes incisés de Turdaş et Tărtăria.',
    'culture.vin.desc': 'La plus vaste culture néolithique des Balkans et la plus grande productrice de figurines du Néolithique européen. Elle a duré environ neuf siècles, avec un noyau dans les bassins du Danube et de la Morava et une extension de la Transylvanie au bassin de Skopje. La plastique est presque exclusivement une trouvaille domestique, en argile cuite, au visage en forme de masque et à décor incisé qui figure probablement vêtement et parure. Vinča–Belo Brdo demeure la principale référence stratigraphique du Néolithique du sud-est européen : neuf mètres de dépôt culturel fouillés par Vasić à partir de 1908.',

    'culture.sta.label': 'Starčevo–Körös–Criș',
    'culture.sta.span': '6200–5300 av. J.-C.',
    'culture.sta.note': 'Starčevo I–IV · Serbie, Voïvodine, Hongrie, Roumanie, Bosnie',
    'culture.sta.stat': 'Culture de Starčevo',
    'culture.sta.intro': 'Le premier Néolithique des Balkans et le prédécesseur immédiat de Vinča. Les figurines y sont bien plus rares : quelques pièces, souvent un simple torse en pilier sans visage, tandis que les formes zoomorphes et les autels à quatre pieds sont plus fréquents. Ce contraste rend la couche de Starčevo indispensable ici — sans elle, la plastique de Vinča ressemblerait à une continuation et non à une rupture.',
    'culture.sta.desc': 'La plus ancienne culture néolithique des Balkans centraux, partie du complexe Starčevo–Körös–Criș qui couvre la Serbie, le bassin pannonien et la Roumanie occidentale. Les habitats sont peu épais et de courte durée ; la céramique est peinte en blanc et sombre (barbotine). Les figurines sont peu nombreuses et typologiquement différentes de celles de Vinča : en pilier, sans visage modelé, avec un arrière fortement accentué. Les objets les plus connus de cette culture ne sont pas des figurines mais des autels à quatre pieds et des vases zoomorphes.',

    'culture.lep.label': 'Lepenski Vir et le cercle des Portes de Fer',
    'culture.lep.span': '9500–5500 av. J.-C.',
    'culture.lep.note': 'Proto-Lepenski Vir, Lepenski Vir I–III · Portes de Fer, Serbie et Roumanie',
    'culture.lep.stat': 'Cercle des Portes de Fer',
    'culture.lep.intro': 'La seule couche de ce catalogue qui ne soit pas en argile cuite. La sculpture des Portes de Fer est en grès, monumentale, encastrée dans les sols des maisons près du foyer, et antérieure ici de plusieurs siècles à la céramique. C’est aussi le seul cas européen d’une communauté de chasseurs-cueilleurs produisant de la sculpture sur pierre dans toute une série d’habitats avant l’agriculture.',
    'culture.lep.desc': 'Une séquence d’habitats mésolithique–néolithique ancien dans la gorge des Portes de Fer, d’après les fouilles de Srejović en 1965–1970. La sculpture est taillée dans des galets de grès du fleuve, de la taille d’une tête, encastrés dans les sols de maisons trapézoïdales près d’un foyer rectangulaire. Le motif est hybride — un visage humain à bouche et yeux de poisson — et se lit en lien avec le Danube et la pêche. Chronologiquement, elle précède presque tout le reste de cette base : les couches les plus anciennes atteignent le IXe millénaire av. J.-C.',

    'culture.but.label': 'Culture de Butmir',
    'culture.but.span': '5100–4500 av. J.-C.',
    'culture.but.note': 'Butmir I–III · Bosnie centrale, Neretva, Drina',
    'culture.but.stat': 'Culture de Butmir',
    'culture.but.intro': 'La branche occidentale du Néolithique balkanique, découverte en 1893 près de Sarajevo et présentée au monde au congrès d’archéologie de 1894. La plastique de Butmir a son type propre : une tête au nez saillant et sans bouche, un corps sans décor et une surface polie jusqu’au lustre. La céramique à spirales de Butmir compte parmi les plus fines du Néolithique balkanique.',
    'culture.but.desc': 'Une culture de Bosnie centrale, contemporaine du Vinča évolué, centrée sur la plaine de Sarajevo et la vallée de la Bosna. Radimský a fouillé Butmir en 1893 ; la publication de Fiala et Hörnes en a fait l’une des premières cultures néolithiques européennes connues à l’échelle internationale. Les figurines sont nombreuses et typologiquement cohérentes : têtes réalistes au nez marqué, souvent avec cavités oculaires, et surfaces polies sans décor incisé — un contraste net avec Vinča.',

    'culture.ham.label': 'Hamangia',
    'culture.ham.span': '5250–4500 av. J.-C.',
    'culture.ham.note': 'Hamangia I–IV · Dobroudja, Roumanie et Bulgarie',
    'culture.ham.stat': 'Culture de Hamangia',
    'culture.ham.intro': 'La plus petite famille du catalogue, et pourtant elle abrite l’objet isolé le plus célèbre du Néolithique européen — le « Penseur » de Cernavodă. Hamangia est la seule culture de ce cercle où les figurines ont été trouvées dans les tombes, et la seule qui produise des figures masculines assises. C’est aussi la seule à posséder une plastique en marbre de type égéen.',
    'culture.ham.desc': 'Une culture de Dobroudja, entre le Danube et la mer Noire, dont l’origine se situe sans doute dans le cercle anatolien–égéen plutôt que balkanique. La nécropole de Cernavodă a livré le « Penseur » et la « Femme assise » — un couple issu de la même tombe devenu l’emblème visuel du Néolithique européen. À la différence de Vinča, la plastique de Hamangia est un mobilier funéraire, statique et sans décor, le corps réduit à des masses géométriques.',

    'culture.cuc.label': 'Cucuteni–Trypillia',
    'culture.cuc.span': '5050–3500 av. J.-C.',
    'culture.cuc.note': 'Cucuteni A–B, Trypillia A–C · Roumanie, Moldavie, Ukraine',
    'culture.cuc.stat': 'Cucuteni–Trypillia',
    'culture.cuc.intro': 'La culture la plus vaste et la plus durable du cercle, avec des habitats atteignant 320 ha — les plus grands d’Europe avant les villes. La plastique y est plus stylisée qu’à Vinča : le corps réduit au losange et au cône, le décor gravé en bandes régulières. Sa marque distinctive, ce sont les groupes de figurines découverts ensemble, comme le « Conseil des déesses » de Poduri–Dealul Ghindaru, avec vingt et une figures et des trônes.',
    'culture.cuc.desc': 'Une culture énéolithique entre les Carpates et le Dniepr — Cucuteni en Roumanie, Trypillia en Ukraine. Célèbre pour sa céramique peinte en trois couleurs et pour d’immenses habitats (Talianki, Maidanetske, Nebelivka) périodiquement incendiés jusqu’au sol — l’« horizon des maisons brûlées ». Les figurines sont nombreuses, très stylisées, à décor incisé en bandes régulières, souvent trouvées en groupes dans des vases ou près des autels domestiques.',

    'culture.kar.label': 'Karanovo–Gumelnița–Kodžadermen',
    'culture.kar.span': '4700–3900 av. J.-C.',
    'culture.kar.note': 'Karanovo V–VI, Gumelnița A–B · Bulgarie, Roumanie méridionale',
    'culture.kar.stat': 'Karanovo–Gumelnița',
    'culture.kar.intro': 'La culture des tells des Balkans orientaux et la plus riche en métal : la nécropole de Varna a livré l’or travaillé le plus ancien au monde. La plastique y est variée — des idoles en os « en violon » aux figures en feuille d’or, jusqu’aux grands groupes en argile comme la « Famille » de Hotnitsa. C’est ici que les figurines quittent le plus nettement la maison pour entrer dans les tombes et les dépôts.',
    'culture.kar.desc': 'Un complexe énéolithique des Balkans orientaux : Karanovo V–VI en Bulgarie, Gumelnița en Roumanie méridionale, Kodžadermen en Dobroudja. Les habitats sont des tells — des buttes artificielles de couches accumulées hautes de plusieurs mètres. La culture est connue pour le plus ancien travail de l’or (Varna, v. 4600–4200 av. J.-C.) et pour un large éventail typologique de plastique : figurines d’argile, idoles-plaques en or, idoles en os « en violon » et trouvailles groupées dans des dépôts.',

    'culture.vuc.label': 'Culture de Vučedol',
    'culture.vuc.span': '3000–2200 av. J.-C.',
    'culture.vuc.note': 'Vučedol ancien–classique–récent · Slavonie, Syrmie, Pannonie occidentale, Bosnie centrale, Alpes orientales',
    'culture.vuc.stat': 'Culture de Vučedol',
    'culture.vuc.intro': 'La couche la plus récente du catalogue et l’héritière du cercle Baden–Kostolac dans les Balkans occidentaux. La plastique n’y est pas produite en masse comme à Vinča : caractéristiques sont les vases cultuels zoomorphes — la fameuse « colombe de Vučedol » (plus probablement une perdrix) — puis les modèles de pied ou de chaussure et de rares figures anthropomorphes à décor incisé incrusté de blanc. Sans elle, on ne verrait pas ce qu’est devenue la tradition figurée après la fin des cercles de Vinča et de Karanovo.',
    'culture.vuc.desc': 'Une culture de l’Énéolithique final des Balkans occidentaux et du Danube moyen, site éponyme Vučedol près de Vukovar. Elle a duré approximativement de 3000 à 2200 av. J.-C., avec un noyau en Slavonie orientale et en Syrmie et une extension vers la Hongrie, la Slovénie, la Bosnie et les bouches de Kotor. Elle est connue pour une métallurgie du cuivre avancée, une céramique richement incrustée et des vases cultuels zoomorphes. La plastique anthropomorphe est plus rare qu’à Vinča, mais typologiquement claire et bien documentée (Schmidt 1945 ; Dimitrijević ; Durman).'
  };

  FR['about.unit'] =
    '<div class="callout"><strong>Ce qui compte ici comme notice.</strong> Une notice correspond à un ' +
    '<em>site</em> ; les objets individuels y sont contenus. La raison est pratique et façonne tout le ' +
    'catalogue : les figurines du Néolithique européen se comptent par dizaines de milliers, alors que les ' +
    'photographies sous licence libre ne sont que quelques centaines. Si l’objet était l’unité de la notice, la ' +
    'carte montrerait la répartition des photographes et non celle de la plastique. Un site entre donc dans la ' +
    'base avec une notice de collection, un nombre publié de figurines et une bibliographie, même sans une ' +
    'seule image — actuellement {bez} sur {n} sont dans ce cas.</div>';

  FR['about.cultures_h'] = '<h2>Huit cultures et pourquoi elles figurent ensemble</h2>';
  FR['about.cultures_p'] =
    '<p>Le catalogue est bâti autour de la <strong>culture de Vinča</strong>, mais la plastique de Vinča ne se ' +
    'lit pas seule. Sa singularité n’apparaît que par comparaison : que la figurine se tienne dans la maison et ' +
    'non dans la tombe est net face à Hamangia, où elle est dans la tombe ; qu’elle soit en argile cuite, face à ' +
    'Lepenski Vir, où elle est en grès ; qu’elle soit abondante, face à Starčevo, où il n’y en a presque pas ; ' +
    'que le décor soit incisé et non peint, face à Cucuteni ; qu’après la fin du cercle de Vinča la tradition ' +
    'figurée se poursuive dans les vases cultuels zoomorphes, face à Vučedol. Prédécesseurs, voisins et ' +
    'successeurs sont donc dans la base, chacun avec sa propre couleur sur la carte.</p>';

  FR['about.coords_h'] = '<h2>D’où viennent les coordonnées</h2>';
  FR['about.coords_p'] =
    '<p>Les coordonnées n’ont pas été relevées sur le terrain pour ce projet. Pour les sites dotés d’une emprise ' +
    'gérée ou d’une zone de protection signalée — Vinča–Belo Brdo, Lepenski Vir, Pločnik, Butmir, Karanovo — le ' +
    'point est pris sur le lieu même et marqué <em>localisation certaine</em>. Pour les sites connus seulement ' +
    'par le nom du village et un passage de la bibliographie, le point est le centre de ce lieu : ' +
    '<em>localisation approximative</em>. Pour quelques sites détruits par le drainage, la construction ou la ' +
    'mise en eau d’un réservoir après l’édification d’un barrage, il ne reste qu’une indication descriptive du ' +
    'rapport de fouille : <em>localisation supposée</em>.</p>';

  FR['about.djerdap'] =
    '<div class="callout"><strong>Les Portes de Fer sont un cas à part.</strong> La construction de la centrale ' +
    'hydroélectrique Đerdap I en 1969–1972 a relevé le Danube au point que la plupart des habitats lepenskiens ' +
    'ont été noyés. Seul Lepenski Vir lui-même a été déplacé de 30 m vers le haut du versant et se trouve ' +
    'aujourd’hui à une nouvelle altitude ; Vlasac, Padina et Hajdučka Vodenica sont sous les eaux. Les ' +
    'coordonnées de cette base renvoient aux positions d’origine des plans de fouille, non au rivage ' +
    'actuel.</div>';

  FR['about.dating_h'] = '<h2>La datation et ses limites</h2>';
  FR['about.dating_p'] =
    '<p>Les champs <code>from</code> et <code>to</code> donnent un cadre de durée pour le <em>site</em>, non ' +
    'pour un objet isolé, en années calibrées av. J.-C. Là où existe une série radiocarbone publiée (Vinča–Belo ' +
    'Brdo, Lepenski Vir, Okolište, Uivar), le cadre suit ces dates. Là où la datation n’est que typologique, ' +
    'd’après la céramique, le cadre est celui de la phase — plus large que ne l’aurait été l’occupation ' +
    'réelle.</p>';

  FR['about.dating_note'] =
    '<div class="callout"><strong>Pourquoi les dates de la bibliographie diffèrent de plusieurs siècles.</strong> ' +
    'Les travaux anciens, y compris Vasić et Garašanin, emploient des années radiocarbone non calibrées ou une ' +
    'datation purement typologique par parallèles égéens, et rabaissent régulièrement Vinča jusqu’à 3000 av. ' +
    'J.-C. La calibration de l’échelle radiocarbone dans les années 1960–1970 a reculé l’ensemble du Néolithique ' +
    'européen d’environ mille ans — et renversé la prémisse de l’ancienne école selon laquelle le Néolithique ' +
    'balkanique dépend de l’Égée et de l’Anatolie. Ce catalogue utilise systématiquement des dates calibrées ; ' +
    'les chiffres ne correspondront donc pas à la bibliographie antérieure à 1980.</div>';

  FR['about.types_h'] = '<h2>Typologie des objets</h2>';
  FR['about.types_p'] =
    '<p>La division par type est volontairement grossière, car les typologies détaillées varient selon la ' +
    'culture et selon le chercheur. Ce que cette base distingue, ce sont des catégories d’objets que la ' +
    'bibliographie sépare sans contestation sérieuse :</p>';

  FR['about.figurine_note'] =
    '<div class="callout"><strong>Ce qu’une « figurine » n’est pas ici.</strong> Les décomptes publiés de ' +
    'figurines excluent les pesons de métier à tisser, les bobines, les cônes simples et les fragments de ' +
    'fonction incertaine, même si les rapports anciens les rangent souvent avec la plastique. Les fragments ' +
    'publiés comme figurines sont inclus — point important, car l’essentiel de la plastique néolithique a été ' +
    'trouvé brisé, probablement de façon délibérée.</div>';

  FR['about.images_h'] = '<h2>Images, auteurs et licences</h2>';
  FR['about.images_p'] =
    '<p>Une règle, vérifiée automatiquement à chaque modification de la base : <strong>pas d’image sans auteur ' +
    'nommé ni licence</strong>. <code>tools/build-report.js</code> s’arrête si un objet possède une image mais ' +
    'qu’il manque <code>credit</code> et <code>license</code>, ou si la licence ne figure pas parmi les clés ' +
    'listées. Les images arrivent par trois canaux :</p>';

  FR['about.images_li1'] =
    '<li><strong>Images libres de Wikimedia Commons et d’autres archives ouvertes.</strong> La base ne conserve ' +
    'que le nom du fichier ; l’application construit à la fois l’URL de l’image et la page du fichier avec les ' +
    'données complètes d’auteur et de licence. Un clic dans la galerie y conduit.</li>';
  FR['about.images_li2'] =
    '<li><strong>Images locales ajoutées par l’utilisateur.</strong> Les fichiers vont dans ' +
    '<code>img/&lt;site-id&gt;/</code>, l’auteur et la licence dans <code>IZVORI.txt</code> du même dossier, ' +
    'puis <code>npm run images</code>. Une image locale prime sur une image distante, si bien que ' +
    'l’application fonctionne aussi hors ligne.</li>';
  FR['about.images_li3'] =
    '<li><strong>Lien vers la source uniquement.</strong> Pour les objets dont la photographie relève du plein ' +
    'droit d’auteur — la plupart des photographies de musée — la fiche de galerie subsiste mais sans image : ' +
    'description, dimensions, numéro d’inventaire et un lien vers la page du musée. Ils ne sont pas écartés, ' +
    'sinon la base ne montrerait que ce qui se trouve être libre.</li>';

  FR['about.museum_note'] =
    '<div class="callout"><strong>Au sujet des photographies de musée.</strong> Qu’un objet ait sept mille ans ' +
    'ne rend pas sa photographie libre. L’objet peut être dans le domaine public ; la photographie est une ' +
    'œuvre avec son propre auteur et sa propre durée de protection. Aucune photographie de musée n’est donc ' +
    'reprise ici sans fondement, et là où aucune image libre n’existe, un lien vers la source demeure — la ' +
    'seule manière correcte pour un catalogue d’être large sans s’approprier le travail d’autrui.</div>';

  FR['about.errors_h'] = '<h2>Erreurs systématiques que ce catalogue évite</h2>';
  FR['about.errors'] =
    '<ol>' +
    '<li><strong>Une carte des figurines n’est pas une carte de la répartition ancienne.</strong> La densité des ' +
    'points montre ici surtout où l’on a fouillé. Les bassins du Danube et de la Morava sont denses parce que ' +
    's’y trouvaient les instituts et les grandes campagnes de sauvetage avant barrages et routes ; les zones ' +
    'vides de Serbie occidentale et de l’intérieur de la Bosnie signifient le plus souvent qu’aucune ' +
    'prospection systématique n’a eu lieu, non que personne n’y vivait.</li>' +
    '<li><strong>La « déesse mère » comme réponse toute faite.</strong> Lire chaque figurine féminine comme une ' +
    'déesse de la fertilité, idée diffusée au XXe siècle par Gimbutas et d’autres, n’est plus acceptée dans la ' +
    'discipline comme explication générale. Les contre-indices sont concrets : une grande part de la plastique ' +
    'de Vinča est asexuée ou masculine, trouvée dans des déchets et des remblais de maisons plutôt que sur des ' +
    'autels, et brisée intentionnellement. Ce catalogue enregistre ce qui a été trouvé et où, non ce que ' +
    'l’objet signifiait.</li>' +
    '<li><strong>L’« écriture de Vinča ».</strong> Les signes incisés de Turdaş, Tărtăria et Gradešnica ' +
    'existent et sont enregistrés comme <em>tablette à signes</em>. Ce qui n’existe pas, c’est la preuve qu’il ' +
    's’agit d’écriture : aucune séquence répétée de longueur suffisante, aucun texte bilingue, et l’inventaire ' +
    'des signes ne correspond ni à un syllabaire ni à un alphabet. L’affirmation qu’ils précèdent le cunéiforme ' +
    'repose sur une datation exacte et une prémisse fausse — qu’un signe équivaut à une écriture.</li>' +
    '<li><strong>Les tablettes de Tărtăria et leur stratigraphie.</strong> L’objet le plus cité de ce cercle est ' +
    'aussi le plus problématique : N. Vlassa a publié les tablettes en 1961, mais la position de découverte n’a ' +
    'été documentée ni par photographie ni par plan, et elles ont été trouvées avec des objets de dates ' +
    'différentes. La collection est enregistrée, avec une note explicite, car l’omettre ne la rendrait pas moins ' +
    'citée.</li>' +
    '<li><strong>Les chiffres des rapports anciens.</strong> Les décomptes de figurines ne sont pas comparables ' +
    'd’une campagne à l’autre : au début du XXe siècle, Vasić recensait toute la plastique avec les pesons et ' +
    'les bobines, alors que les publications modernes séparent les catégories. Le champ du volume de la ' +
    'collection est donc <em>approximatif</em> et sert à comparer des ordres de grandeur, non à faire un ' +
    'recensement.</li>' +
    '<li><strong>Attribuer une culture à partir d’un seul tesson.</strong> Un site livrant trois fragments de ' +
    'céramique de Vinča n’est pas un habitat de Vinča. Là où l’appartenance est discutée, cela figure dans la ' +
    'notice de collection au lieu d’être tu pour une carte plus nette.</li>' +
    '</ol>';

  FR['about.lit_h'] = '<h2>Bibliographie qui sous-tend toute la base</h2>';
  FR['about.lit_p'] =
    '<p>Outre les sources indiquées pour chaque site, ces travaux fondent les divisions culturelles, la ' +
    'chronologie et la typologie :</p>';

  FR['about.limits_h'] = '<h2>Limites</h2>';
  FR['about.limits_p'] =
    '<p>Ceci est un outil de recherche, non un catalogue scientifique définitif. Les décomptes de figurines par ' +
    'site sont approximatifs et proviennent de rapports publiés dont les critères ne sont pas comparables entre ' +
    'eux. L’attribution des objets à une phase interne d’une culture suit la publication et n’a pas été ' +
    'vérifiée de façon indépendante. Quelques sites ne sont connus que par prospection et leur appartenance ' +
    'culturelle est probable, non prouvée — cela figure dans la notice de collection. Chaque entrée devrait être ' +
    'vérifiée sur la bibliographie primaire citée avant tout usage scientifique.</p>';

  window.VINCA_I18N.registerDict('fr', FR);

  /* ---------------------------------------------------------------- RU --- */
  var RU = {
    'doc.title': 'Винча — корни европейской цивилизации',
    'doc.description': 'Интерактивная карта и каталог неолитических памятников Балкан с антропоморфной и зооморфной пластикой: культура Винча, Старчево, Лепенски Вир, Бутмир, Хаманджия, Кукутень и Караново–Гумельница, с изображениями предметов и источниками.',
    'brand.title': 'Винча — корни европейской цивилизации',
    'brand.slogan': 'Неолитические памятники Балкан — ',
    'brand.home': 'Главная',
    'tab.map': 'Карта',
    'tab.gallery': 'Галерея',
    'tab.table': 'Таблицы',
    'tab.stats': 'Статистика',
    'tab.about': 'Методология',
    'stats.intro': 'Графики следуют текущим фильтрам в левой панели — тот же набор, что на карте, в галерее и таблицах.',
    'stats.empty': 'Ни один памятник не соответствует фильтрам.',
    'stats.k.sites': 'памятников',
    'stats.k.finds': 'артефактов в каталоге',
    'stats.k.nfig': 'опубликованных артефактов (Σ)',
    'stats.k.images': 'свободных изображений',
    'stats.k.countries': 'стран',
    'stats.k.museums': 'музеев',
    'stats.chart.sites_culture': 'Памятники по культурам',
    'stats.chart.sites_country': 'Памятники по странам',
    'stats.chart.rs_ro_gap': 'Сербия и Румыния — памятники ≫ артефакты ≈',
    'stats.chart.sr_docs': 'Сербия — памятники с документированными артефактами и без них',
    'stats.srdocs.with': 'С документированными артефактами',
    'stats.srdocs.without': 'Ничего не документировано (часто не раскопаны)',
    'stats.note.sr_docs': '«Документировано» = опубликован объём коллекции (Σ) или есть хотя бы один предмет в каталоге. Ноль не означает, что артефактов на месте нет, — чаще всего памятник просто не исследовался и не публиковался.',
    'stats.chart.nfig_culture': 'Опубликованные артефакты (Σ) по культурам',
    'stats.chart.finds_type': 'Артефакты каталога по типам',
    'stats.chart.sitetype': 'Тип памятника',
    'stats.chart.images': 'Обеспеченность изображениями (памятники)',
    'stats.chart.conf': 'Надёжность локализации',
    'stats.chart.chrono': 'Хронологическая заполненность (по векам)',
    'stats.chart.cul_country': 'Культура × страна (памятники)',
    'stats.chart.museums': 'Наиболее частые музеи (памятники)',
    'stats.chart.density': 'Плотность каталога (артефактов на памятник)',
    'stats.chart.artefacts_cov': 'Опубликовано и не опубликовано — охват артефактов',
    'stats.cov.unpublished': 'Не опубликовано (фонды)',
    'stats.cov.published': 'Опубликовано (в каталоге)',
    'stats.cov.tip_official': 'Σ опубликованных (официально)',
    'stats.cov.tip_published': 'в каталоге',
    'stats.rsro.sites': 'Памятники',
    'stats.rsro.nfig': 'Σ артефактов (опубликовано)',
    'stats.note.nfig': 'Σ = 0 означает, что объём коллекции не опубликован, а не что артефактов нет.',
    'stats.note.artefacts_cov': 'Две взаимоисключающие доли от Σ опубликованных артефактов: не опубликовано (остаток в фондах / вне каталога) и опубликовано (предметы каталога — фигурки, крышки, украшения, сосуды и прочее).',
    'stats.note.rs_ro_gap': 'Две оси: слева памятники (золотой), справа Σ артефактов (синий). Общая шкала скрыла бы разрыв по памятникам, поскольку числа артефактов заметно больше.',
    'stats.analysis.artefacts_cov': 'Данные указывают на крайнюю асимметрию доступа: около {pct}% официально известной совокупности артефактов отсутствует в публичном каталоге и, по доступным показателям, остаётся в музейных фондах. Как показатель охвата это означает, что каталог описывает лишь тонкий «хвост» известного массива. Такая картина — не техническая мелочь, а системный разрыв между документированным наследием и тем, что реально доступно публике, с последствиями для науки, образования и культурной демократии в планетарном масштабе.',
    'stats.analysis.rs_ro_gap': 'В Сербии зафиксировано примерно в {sitesRatio}× больше памятников, чем в Румынии ({sitesRs} против {sitesRo}), тогда как суммы опубликованных артефактов одного порядка — {nfigRs} против {nfigRo}. Плотность публикаций на памятник поэтому резко расходится: ~{densRs} в Сербии против ~{densRo} в Румынии (примерно в {densRatio}× раз). Это явный признак неравномерного документирования, а не обязательно неравного археологического потенциала.',
    'stats.analysis.sr_docs': 'Из {total} памятников в Сербии у {without} ({pctZero}%) нет ни опубликованного объёма коллекции, ни предмета в каталоге — в основном это точки разведок или сводов, никогда систематически не раскапывавшиеся. Лишь {withDocs} ({pctDocs}%) входят в документированный массив. Это отчасти смягчает контраст с Румынией: Сербия «выигрывает» по числу точек на карте, но у значительной их части документированного комплекса пока нет — поэтому плотность по всем памятникам преувеличивает разрыв в публикациях.',
    'stats.note.chrono': 'Для каждого века считаются памятники, чей интервал [от, до] пересекается с этим веком.',
    'stats.note.filters': 'Меняйте фильтры, чтобы сравнивать подмножества (например, одну культуру в одной стране).',
    'stats.img.free': 'со свободным изображением',
    'stats.img.link': 'только ссылка / без свободного изображения',
    'stats.img.none': 'без артефактов в каталоге',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': 'прочее',
    'stats.axis.sites': 'памятники',
    'stats.axis.finds': 'артефакты',
    'stats.axis.nfig': 'артефакты',
    'stats.axis.bce': 'век (до н. э.)',
    'lang.aria': 'Язык и письмо',
    'script.aria': 'Письмо',
    'aria.filters': 'Фильтры и поиск',
    'aria.close_filters': 'Закрыть фильтры',
    'aria.close': 'Закрыть',
    'aria.close_image': 'Закрыть изображение',
    'aria.range_from': 'От (до н. э.)',
    'aria.range_to': 'До (до н. э.)',
    'filter.heading': 'Фильтры',
    'filter.search': 'Поиск',
    'filter.search_ph': 'памятник, предмет, музей, литература…',
    'filter.culture': 'Культура',
    'filter.countries': 'Современные страны',
    'filter.chrono': 'Хронология (годы до н. э.)',
    'filter.chrono_note': 'Памятник попадает в выборку, если его датировка хотя бы частично пересекается с выбранным интервалом. Границы ползунка следуют остальным фильтрам.',
    'filter.findtype': 'Тип предмета',
    'filter.only_img': 'только памятники с изображением',
    'filter.sitetype': 'Тип памятника',
    'filter.museum': 'Музей и коллекция',
    'filter.basemap': 'Подложка',
    'filter.export': 'Экспорт отфильтрованного набора',
    'filter.all': 'все',
    'filter.apply': 'Показать результаты',
    'filter.apply_n': 'Показать <b>{n}</b> памятников',
    'basemap.dark_historic': 'Тёмная историческая (OpenFreeMap)',
    'basemap.light_historic': 'Светлая историческая (OpenFreeMap)',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': 'Светлая (OpenFreeMap Positron)',
    'basemap.dark': 'Тёмная (OpenFreeMap Dark)',
    'filter.hillshade': 'рельеф (отмывка)',
    'map.stack': '{n} в одной точке',
    'map.stack_hint': '{n} в одной точке — нажмите, чтобы увидеть список',
    'map.failed': 'Не удалось загрузить карту. Проверьте соединение и обновите страницу.',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': 'Топографическая (OpenTopoMap)',
    'results.count': '<b>{filtered}</b> / {total} памятников &nbsp;·&nbsp; <b>{finds}</b> предметов &nbsp;·&nbsp; <b>{images}</b> изображений &nbsp;·&nbsp; <b>{museums}</b> музеев',
    'results.sites': 'памятников',
    'results.finds': 'предметов',
    'results.images': 'изображений',
    'results.museums': 'музеев',
    'results.tip.sites': 'Показать или скрыть памятники на карте',
    'results.tip.finds': 'Только памятники с предметами в каталоге',
    'results.tip.images': 'Только памятники с изображением',
    'results.tip.museums': 'Показать или скрыть музеи на карте',
    'range.full': 'весь диапазон: ',
    'range.partial': 'от–до: ',
    'bce': '{a}–{b} до н. э.',
    'legend.title': 'Легенда — культура',
    'legend.hollow': 'полый маркер = число фигурок не опубликовано',
    'legend.note': 'Форма маркера показывает тип памятника, размер — объём коллекции фигурок. Наведите курсор для краткого обзора, щёлкните для предметов и источников.',
    'tip.duration': 'Продолжительность: ',
    'tip.finds': 'Предметов в каталоге: ',
    'tip.with_image': ' · с изображением: ',
    'tip.cta': 'щёлкните, чтобы увидеть описание коллекции, предметы и источники',
    'detail.finds': 'Предметы в каталоге ({n})',
    'detail.collection': 'Коллекция фигурок и контекст находок',
    'detail.culture': 'Культура и фаза',
    'detail.duration': 'Продолжительность',
    'detail.sitetype': 'Тип памятника',
    'detail.location': 'Расположение',
    'detail.coords': 'Координаты',
    'detail.digs': 'Раскопки',
    'detail.museum': 'Место хранения',
    'detail.museum_badge': 'музей / коллекция',
    'detail.museum_sites': 'Памятники в каталоге ({n})',
    'detail.museum_sites_n': '{n} памятников',
    'detail.museum_finds_n': '{n} в каталоге',
    'detail.museum_nfig_n': '≈ {n} фигурок',
    'detail.museum_nfig_note': 'Приблизительный объём коллекции по опубликованным описям хранящихся здесь памятников: <b>{n}</b> фигурок — включая предметы без отдельной записи в каталоге.',
    'detail.museum_by_culture': 'По культурам',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} с изображением',
    'detail.museum_finds_empty': 'В каталоге нет отдельных предметов для этого музея.',
    'detail.nfig': 'Объём коллекции',
    'detail.nfig_n': '<b>{n}</b> фигурок (приблизительно, по опубликованным материалам)',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">число не опубликовано</em>',
    'detail.sources': 'Источники и литература',
    'detail.image_sources': 'Источники изображений',
    'detail.wiki': 'Википедия',
    'gal.title': 'Галерея предметов',
    'gal.count': '{n} предметов · {images} с изображением',
    'gal.note': 'Предпросмотр предметов из текущей отфильтрованной выборки. Щелчок по свободной (CC) фотографии открывает её на этом сайте. Защищённые записи без встроенного изображения: щелчок ведёт на внешний источник (музей или указанная ссылка). Одно и то же изображение из нескольких записей показывается один раз; остальные источники перечислены на панели памятника. Фильтр «только памятники с изображением» убирает памятники без свободной фотографии.',
    'gal.empty': 'Ни один предмет не соответствует фильтрам.',
    'gal.noimg': 'без свободного изображения',
    'gal.open_source': 'щелчок → страница источника',
    'gal.photo': 'фото: ',
    'gal.protected': 'фотография защищена — смотрите у источника',
    'gal.ext.title': 'Внешние источники',
    'gal.ext.count': '{n} встроенных ссылок',
    'gal.ext.note': 'Официальные встраивания (Pinterest, Instagram, YouTube). Содержимое остаётся на платформе — ничего не скачивается. Загрузка происходит, только когда карточка попадает в поле зрения.',
    'gal.ext.lazy_hint': 'загружается при появлении в поле зрения',
    'gal.ext.hosted': 'встроено с платформы',
    'gal.ext.open_source': 'открыть на платформе',
    'gal.ext.open_pinterest': 'Открыть пин в Pinterest',
    'gal.ext.open_instagram': 'Открыть в Instagram',
    'gal.ext.open_link': 'Открыть источник',
    'find.protected': 'защищено — смотрите у источника',
    'lightbox.foto': 'Фото: ',
    'lightbox.license': ' · лицензия ',
    'lightbox.source': 'страница источника',
    'lightbox.height': 'высота {h} см',
    'table.sites_n': '{n} памятников',
    'table.sites_meta': '{n} памятников · {span} · {note}',
    'table.th.site': 'Памятник',
    'table.th.phase': 'Фаза',
    'table.th.duration': 'Продолжительность',
    'table.th.type': 'Тип',
    'table.th.region': 'Область',
    'table.th.coords': 'Координаты',
    'table.th.nfig': 'Фигурок',
    'table.th.museum': 'Коллекция и музей',
    'table.in_catalog': '{n} в каталоге',
    'table.empty': 'Ни один памятник не соответствует фильтрам.',
    'about.h.scope': 'Охват, метод и границы этого каталога',
    'about.k.sites': 'памятников',
    'about.k.finds': 'предметов в каталоге',
    'about.k.images': 'изображений в галерее',
    'about.k.nfig': 'опубликованных фигурок всего',
    'about.k.countries': 'стран и территорий',
    'about.k.museums': 'музеев и коллекций',
    'about.k.tels': 'теллей',
    'about.k.necropoleis': 'некрополей',
    'about.th.culture': 'Культура',
    'about.th.duration': 'Продолжительность',
    'about.th.sites': 'Памятники',
    'about.th.space': 'Область',
    'about.findtypes_on': ' — на {n} памятниках в базе',

    'sitetype.naselje.short': 'поселение',
    'sitetype.naselje.label': 'Поселение (плоское, одно- или многослойное)',
    'sitetype.tel.short': 'телль',
    'sitetype.tel.label': 'Телль — поселение с накопленными слоями',
    'sitetype.nekropola.short': 'некрополь',
    'sitetype.nekropola.label': 'Некрополь',
    'sitetype.pecina.short': 'пещера',
    'sitetype.pecina.label': 'Пещера или скальный навес',
    'sitetype.svetiliste.short': 'святилище',
    'sitetype.svetiliste.label': 'Святилище или культовое место',
    'sitetype.ostava.short': 'клад',
    'sitetype.ostava.label': 'Клад или единичная находка',
    'sitetype.zbirka.short': 'коллекция',
    'sitetype.zbirka.label': 'Музейная коллекция без документированного места находки',

    'findtype.antropomorfna': 'Антропоморфная фигурка',
    'findtype.zoomorfna': 'Зооморфная фигурка',
    'findtype.prosopomorfna': 'Просопоморфная крышка или маска',
    'findtype.hibridna': 'Гибридный образ (человек–животное, человек–рыба)',
    'findtype.model-kuce': 'Модель дома или святилища',
    'findtype.zrtvenik': 'Жертвенник, алтарь или культовый сосуд',
    'findtype.pintadera': 'Пинтадера или штамп-печать',
    'findtype.plocica': 'Табличка или предмет со знаками',
    'findtype.nakit': 'Украшения, подвески и пластинчатые идолы',
    'findtype.posuda': 'Сосуд, кубок или амфора',
    'findtype.orudje': 'Орудия и оружие (камень, кость, рог)',
    'findtype.grob': 'Погребение с инвентарём (документация раскопок)',
    'findtype.vitrina': 'Витрина или группа предметов',
    'findtype.ostaci': 'Остатки животных и сырьё',

    'conf.visoka': 'локализация надёжная',
    'conf.srednja': 'локализация приблизительная',
    'conf.niska': 'локализация предположительная',

    'nfig.0': 'объём не опубликован',
    'nfig.9': '1–9 фигурок',
    'nfig.49': '10–49 фигурок',
    'nfig.199': '50–199 фигурок',
    'nfig.inf': '200 и более',

    'country.Srbija': 'Сербия',
    'country.Rumunija': 'Румыния',
    'country.Bugarska': 'Болгария',
    'country.Bosna i Hercegovina': 'Босния и Герцеговина',
    'country.Ukrajina': 'Украина',
    'country.Mađarska': 'Венгрия',
    'country.Moldavija': 'Молдавия',
    'country.Severna Makedonija': 'Северная Македония',
    'country.Hrvatska': 'Хорватия',
    'country.Crna Gora': 'Черногория',
    'country.Slovenija': 'Словения',
    'country.Austrija': 'Австрия',
    'country.Sjedinjene Države': 'Соединённые Штаты',
    'country.Kosovo': 'Косово',

    'culture.vin.label': 'Культура Винча',
    'culture.vin.span': '5400–4500 до н. э.',
    'culture.vin.note': 'Винча A–D · Сербия, Банат, Трансильвания, Косово, северная Македония, восточная Босния',
    'culture.vin.stat': 'Культура Винча',
    'culture.vin.intro': 'Ядро каталога. Винча — крупнейший производитель антропоморфных фигурок европейского неолита: они встречаются на каждом раскопанном поселении, в домах, а не в погребениях, и исчисляются тысячами. Рядом с ними две формы, почти неизвестные в других местах, — просопоморфные крышки с лицами и таблички с прочерченными знаками из Турдаша и Тэртэрии.',
    'culture.vin.desc': 'Крупнейшая неолитическая культура Балкан и величайший производитель фигурок европейского неолита. Она просуществовала около девяти столетий, с ядром в бассейнах Дуная и Моравы и охватом от Трансильвании до Скопской котловины. Пластика — почти исключительно домашняя находка, из обожжённой глины, с маскообразным лицом и прочерченным орнаментом, вероятно передающим одежду и украшения. Винча–Бело Брдо остаётся главным стратиграфическим эталоном неолита Юго-Восточной Европы: девять метров культурного слоя, раскапывавшихся Васичем с 1908 года.',

    'culture.sta.label': 'Старчево–Кёрёш–Криш',
    'culture.sta.span': '6200–5300 до н. э.',
    'culture.sta.note': 'Старчево I–IV · Сербия, Воеводина, Венгрия, Румыния, Босния',
    'culture.sta.stat': 'Культура Старчево',
    'culture.sta.intro': 'Первый неолит Балкан и непосредственный предшественник Винчи. Фигурок здесь гораздо меньше: немногочисленные экземпляры, часто лишь столбовидный торс без лица, тогда как зооморфные формы и четырёхногие жертвенники встречаются чаще. Именно этот контраст делает слой Старчево здесь необходимым — без него пластика Винчи выглядела бы продолжением, а не разрывом.',
    'culture.sta.desc': 'Древнейшая неолитическая культура центральных Балкан, часть комплекса Старчево–Кёрёш–Криш, охватывающего Сербию, Паннонскую котловину и западную Румынию. Поселения неглубокие и недолговечные; керамика расписана белым и тёмная (барботин). Фигурки немногочисленны и типологически не похожи на винчанские: столбовидные, без моделированного лица, с сильно подчёркнутой задней частью. Самые известные предметы этой культуры — не фигурки, а четырёхногие жертвенники и зооморфные сосуды.',

    'culture.lep.label': 'Лепенски Вир и круг Железных Ворот',
    'culture.lep.span': '9500–5500 до н. э.',
    'culture.lep.note': 'Прото-Лепенски Вир, Лепенски Вир I–III · Железные Ворота, Сербия и Румыния',
    'culture.lep.stat': 'Круг Железных Ворот',
    'culture.lep.intro': 'Единственный слой в этом каталоге, выполненный не из обожжённой глины. Скульптура Железных Ворот — песчаниковая, монументальная, вмонтированная в полы домов у очага, и здесь на несколько столетий древнее керамики. Это также единственный в Европе случай, когда община охотников-собирателей создавала каменную скульптуру в целой цепи поселений ещё до земледелия.',
    'culture.lep.desc': 'Последовательность мезолитических и ранненеолитических поселений в ущелье Железных Ворот, по раскопкам Срейовича 1965–1970 годов. Скульптура сделана из речных песчаниковых валунов размером с голову, вмонтированных в полы трапециевидных домов рядом с прямоугольным очагом. Мотив гибридный — человеческое лицо с рыбьим ртом и глазами — и толкуется как связанный с Дунаем и рыболовством. Хронологически она предшествует почти всему остальному в этой базе: древнейшие слои достигают IX тысячелетия до н. э.',

    'culture.but.label': 'Культура Бутмир',
    'culture.but.span': '5100–4500 до н. э.',
    'culture.but.note': 'Бутмир I–III · центральная Босния, Неретва, Дрина',
    'culture.but.stat': 'Культура Бутмир',
    'culture.but.intro': 'Западная ветвь балканского неолита, открытая в 1893 году близ Сараева и представленная миру на археологическом конгрессе 1894 года. Пластика Бутмира имеет собственный тип: голова с выраженным носом и без рта, неукрашенное тело и поверхность, отполированная до блеска. Спиральная керамика Бутмира — среди самых изящных в неолите Балкан.',
    'culture.but.desc': 'Культура центральной Боснии, современная развитой Винче, с центром на Сараевском поле и в долине Босны. Радимский раскопал Бутмир в 1893 году; публикация Фиалы и Хёрнеса сделала его одной из первых европейских неолитических культур, известных на международном уровне. Фигурки многочисленны и типологически едины: реалистичные головы с сильным носом, часто с углублениями глаз, и полированные поверхности без прочерченного орнамента — явный контраст с Винчей.',

    'culture.ham.label': 'Хаманджия',
    'culture.ham.span': '5250–4500 до н. э.',
    'culture.ham.note': 'Хаманджия I–IV · Добруджа, Румыния и Болгария',
    'culture.ham.stat': 'Культура Хаманджия',
    'culture.ham.intro': 'Самая малая группа в каталоге, и всё же именно она хранит самый известный отдельный предмет европейского неолита — «Мыслителя» из Чернаводэ. Хаманджия — единственная культура этого круга, где фигурки найдены в погребениях, и единственная, создающая сидящие мужские фигуры. Она же единственная с мраморной пластикой эгейского типа.',
    'culture.ham.desc': 'Культура Добруджи, между Дунаем и Чёрным морем, происхождение которой вероятнее связано с анатолийско-эгейским, а не с балканским кругом. Могильник Чернаводэ дал «Мыслителя» и «Сидящую женщину» — пару из одного погребения, ставшую зрительным символом европейского неолита. В отличие от Винчи, пластика Хаманджии — погребальный инвентарь, статичный и без орнамента, с телом, сведённым к геометрическим массам.',

    'culture.cuc.label': 'Кукутень–Триполье',
    'culture.cuc.span': '5050–3500 до н. э.',
    'culture.cuc.note': 'Кукутень A–B, Триполье A–C · Румыния, Молдавия, Украина',
    'culture.cuc.stat': 'Кукутень–Триполье',
    'culture.cuc.intro': 'Самая обширная и самая долгоживущая культура круга, с поселениями до 320 га — крупнейшими в Европе до появления городов. Пластика более стилизована, чем винчанская: тело сведено к ромбу и конусу, орнамент прорезан ровными полосами. Её отличительная черта — группы фигурок, найденные вместе, как «Совет богинь» из Подури–Дялул Гиндару с двадцатью одной фигурой и тронами.',
    'culture.cuc.desc': 'Энеолитическая культура между Карпатами и Днепром — Кукутень в Румынии, Триполье в Украине. Знаменита трёхцветной расписной керамикой и огромными поселениями (Тальянки, Майданецкое, Небелевка), периодически сгоравшими дотла — «горизонт сожжённых домов». Фигурки многочисленны, сильно стилизованы, с прочерченным орнаментом ровными полосами и частыми групповыми находками в сосудах или у домашних жертвенников.',

    'culture.kar.label': 'Караново–Гумельница–Коджадермен',
    'culture.kar.span': '4700–3900 до н. э.',
    'culture.kar.note': 'Караново V–VI, Гумельница A–B · Болгария, южная Румыния',
    'culture.kar.stat': 'Караново–Гумельница',
    'culture.kar.intro': 'Культура теллей восточных Балкан и самая богатая металлом: могильник Варны дал древнейшее в мире обработанное золото. Пластика разнообразна — от костяных идолов «en violon» и фигур из золотой пластины до крупных глиняных групп вроде «Семьи» из Хотницы. Именно здесь фигурки наиболее отчётливо покидают дом и попадают в погребения и клады.',
    'culture.kar.desc': 'Энеолитический комплекс восточных Балкан: Караново V–VI в Болгарии, Гумельница в южной Румынии, Коджадермен в Добрудже. Поселения — телли, искусственные холмы из накопленных слоёв высотой в несколько метров. Культура известна древнейшей обработкой золота (Варна, ок. 4600–4200 до н. э.) и широким типологическим спектром пластики: глиняные фигурки, золотые пластинчатые идолы, костяные идолы «en violon» и групповые находки в кладах.',

    'culture.vuc.label': 'Культура Вучедол',
    'culture.vuc.span': '3000–2200 до н. э.',
    'culture.vuc.note': 'Ранний–классический–поздний Вучедол · Славония, Срем, западная Паннония, центральная Босния, восточные Альпы',
    'culture.vuc.stat': 'Культура Вучедол',
    'culture.vuc.intro': 'Самый поздний слой каталога и преемник круга Баден–Костолац на западных Балканах. Пластика здесь не массовая, как в Винче: характерны зооморфные культовые сосуды — знаменитая «вучедолская голубка» (вероятнее куропатка) — затем модели ступни или обуви и редкие антропоморфные фигуры с прочерченным орнаментом, инкрустированным белым. Без неё нельзя увидеть, что стало с фигуративной традицией после конца винчанского и карановского кругов.',
    'culture.vuc.desc': 'Позднеэнеолитическая культура западных Балкан и среднего Подунавья, эпонимный памятник — Вучедол близ Вуковара. Она существовала примерно с 3000 по 2200 год до н. э., с ядром в восточной Славонии и Среме и с распространением в Венгрию, Словению, Боснию и Которский залив. Известна развитой металлургией меди, богато инкрустированной керамикой и культовыми зооморфными сосудами. Антропоморфная пластика встречается реже, чем в Винче, но типологически ясна и хорошо документирована (Шмидт 1945; Димитриевич; Дурман).'
  };

  RU['about.unit'] =
    '<div class="callout"><strong>Что здесь считается записью.</strong> Одна запись — это один <em>памятник</em>; ' +
    'отдельные предметы находятся внутри него. Причина практическая и определяет весь каталог: фигурки ' +
    'европейского неолита исчисляются десятками тысяч, тогда как фотографий со свободной лицензией — лишь ' +
    'несколько сотен. Если бы единицей записи был предмет, карта показывала бы распространение фотографов, а не ' +
    'пластики. Поэтому памятник попадает в базу с описанием коллекции, опубликованным числом фигурок и ' +
    'литературой даже без единого изображения — сейчас таких {bez} из {n}.</div>';

  RU['about.cultures_h'] = '<h2>Восемь культур и почему они стоят вместе</h2>';
  RU['about.cultures_p'] =
    '<p>Каталог построен вокруг <strong>культуры Винча</strong>, но винчанскую пластику нельзя читать в ' +
    'одиночку. Её своеобразие видно только в сравнении: то, что фигурка стоит в доме, а не в погребении, ясно ' +
    'на фоне Хаманджии, где она в погребении; то, что она из обожжённой глины, — на фоне Лепенского Вира, где ' +
    'она из песчаника; то, что её много, — на фоне Старчево, где её почти нет; то, что орнамент прочерчен, а не ' +
    'расписан, — на фоне Кукутени; то, что после конца винчанского круга фигуративная традиция продолжается в ' +
    'зооморфных культовых сосудах, — на фоне Вучедола. Поэтому предшественники, соседи и преемники есть в базе, ' +
    'каждый со своим цветом на карте.</p>';

  RU['about.coords_h'] = '<h2>Откуда взяты координаты</h2>';
  RU['about.coords_p'] =
    '<p>Координаты для этого проекта не измерялись в поле. Для памятников с обустроенной территорией или ' +
    'обозначенной охранной зоной — Винча–Бело Брдо, Лепенски Вир, Плочник, Бутмир, Караново — точка взята с ' +
    'самого места и отмечена как <em>локализация надёжная</em>. Для памятников, известных только по названию ' +
    'села и месту в литературе, точкой служит центр этого населённого пункта: <em>локализация ' +
    'приблизительная</em>. Для нескольких памятников, уничтоженных мелиорацией, застройкой или затоплением ' +
    'водохранилища после постройки плотины, остаётся лишь описательное указание места из отчёта о раскопках: ' +
    '<em>локализация предположительная</em>.</p>';

  RU['about.djerdap'] =
    '<div class="callout"><strong>Железные Ворота — особый случай.</strong> Строительство ГЭС «Джердап I» в ' +
    '1969–1972 годах подняло Дунай настолько, что большинство лепенских поселений оказалось затоплено. Только ' +
    'сам Лепенски Вир был перенесён на 30 м вверх по склону и теперь находится на новой высоте; Власац, Падина ' +
    'и Хайдучка Воденица — под водой. Координаты в этой базе указывают на исходные положения по планам ' +
    'раскопок, а не на нынешнюю береговую линию.</div>';

  RU['about.dating_h'] = '<h2>Датировка и её границы</h2>';
  RU['about.dating_p'] =
    '<p>Поля <code>from</code> и <code>to</code> задают рамки продолжительности для <em>памятника</em>, а не ' +
    'для отдельного предмета, в калиброванных годах до н. э. Там, где есть опубликованная радиоуглеродная серия ' +
    '(Винча–Бело Брдо, Лепенски Вир, Околиште, Уйвар), рамки следуют этим датам. Там, где датировка только ' +
    'типологическая, по керамике, рамками служат рамки фазы — они шире, чем было реальное обитание.</p>';

  RU['about.dating_note'] =
    '<div class="callout"><strong>Почему даты в литературе расходятся на столетия.</strong> Старые работы, в ' +
    'том числе Васича и Гарашанина, используют некалиброванные радиоуглеродные годы или чисто типологическую ' +
    'датировку по эгейским параллелям и регулярно опускают Винчу до 3000 года до н. э. Калибровка ' +
    'радиоуглеродной шкалы в 1960–1970-х годах отодвинула весь европейский неолит примерно на тысячу лет назад ' +
    '— и опрокинула посылку старой школы о том, что балканский неолит зависит от Эгеиды и Анатолии. Этот ' +
    'каталог последовательно использует калиброванные даты, поэтому числа не совпадут с литературой до 1980 ' +
    'года.</div>';

  RU['about.types_h'] = '<h2>Типология предметов</h2>';
  RU['about.types_p'] =
    '<p>Разделение по типам намеренно огрублено, потому что подробные типологии различаются от культуры к ' +
    'культуре и от исследователя к исследователю. База разделяет те роды предметов, которые литература ' +
    'различает без серьёзных споров:</p>';

  RU['about.figurine_note'] =
    '<div class="callout"><strong>Что здесь не считается «фигуркой».</strong> Опубликованные подсчёты фигурок ' +
    'исключают ткацкие грузила, катушки, простые конусы и фрагменты неясного назначения, хотя старые отчёты ' +
    'часто перечисляют их вместе с пластикой. Фрагменты, опубликованные как фигурки, включены — это важно, ' +
    'поскольку большая часть неолитической пластики найдена разбитой, вероятно намеренно.</div>';

  RU['about.images_h'] = '<h2>Изображения, авторы и лицензии</h2>';
  RU['about.images_p'] =
    '<p>Одно правило, проверяемое автоматически при каждом изменении базы: <strong>нет изображения без ' +
    'указанного автора и лицензии</strong>. <code>tools/build-report.js</code> останавливается, если у предмета ' +
    'есть изображение, но нет <code>credit</code> и <code>license</code>, или если лицензия не входит в список ' +
    'ключей. Изображения поступают по трём каналам:</p>';

  RU['about.images_li1'] =
    '<li><strong>Свободные изображения из Викисклада и других открытых архивов.</strong> База хранит только имя ' +
    'файла; приложение само строит и URL изображения, и страницу файла с полными данными об авторе и лицензии. ' +
    'Щелчок в галерее ведёт именно туда.</li>';
  RU['about.images_li2'] =
    '<li><strong>Локальные изображения, добавленные пользователем.</strong> Файлы кладутся в ' +
    '<code>img/&lt;site-id&gt;/</code>, автор и лицензия — в <code>IZVORI.txt</code> в той же папке, затем ' +
    '<code>npm run images</code>. Локальное изображение имеет приоритет над удалённым, поэтому приложение ' +
    'работает и офлайн.</li>';
  RU['about.images_li3'] =
    '<li><strong>Только ссылка на источник.</strong> Для предметов, чья фотография защищена полным авторским ' +
    'правом — а это большинство музейных фотографий, — карточка галереи остаётся, но без изображения: описание, ' +
    'размеры, инвентарный номер и ссылка на страницу музея. Их не убирают, иначе база показывала бы только то, ' +
    'что случайно оказалось свободным.</li>';

  RU['about.museum_note'] =
    '<div class="callout"><strong>О музейных фотографиях.</strong> То, что предмету семь тысяч лет, не делает ' +
    'его фотографию свободной. Предмет может быть в общественном достоянии; фотография — произведение со своим ' +
    'автором и своим сроком охраны. Поэтому здесь ни одна музейная фотография не берётся без основания, а там, ' +
    'где свободного изображения нет, стоит ссылка на источник — единственный правильный способ сделать каталог ' +
    'широким, не присваивая чужой труд.</div>';

  RU['about.errors_h'] = '<h2>Систематические ошибки, которых избегает этот каталог</h2>';
  RU['about.errors'] =
    '<ol>' +
    '<li><strong>Карта фигурок — не карта былого распространения.</strong> Плотность точек здесь показывает ' +
    'прежде всего, где велись раскопки. Бассейны Дуная и Моравы густы потому, что там были институты и крупные ' +
    'спасательные кампании перед плотинами и дорогами; пустые области в западной Сербии и внутренней Боснии ' +
    'чаще всего означают, что систематических разведок не было, а не то, что там никто не жил.</li>' +
    '<li><strong>«Богиня-мать» как готовый ответ.</strong> Чтение каждой женской фигурки как богини плодородия, ' +
    'распространённое в XX веке Гимбутас и другими, больше не принимается в науке как общее объяснение. ' +
    'Контрдоводы конкретны: значительная часть винчанской пластики бесполая или мужская, найдена в мусоре и ' +
    'заполнениях домов, а не на жертвенниках, и намеренно разбита. Этот каталог фиксирует, что найдено и где, ' +
    'а не что предмет означал.</li>' +
    '<li><strong>«Винчанское письмо».</strong> Прочерченные знаки из Турдаша, Тэртэрии и Градешницы существуют ' +
    'и учтены как <em>табличка со знаками</em>. Чего не существует — так это доказательства, что это письмо: ' +
    'нет повторяющихся последовательностей достаточной длины, нет двуязычных текстов, а состав знаков не ' +
    'подходит ни силлабарию, ни алфавиту. Утверждение, что они древнее клинописи, опирается на верную датировку ' +
    'и ложную посылку — будто знак равен письму.</li>' +
    '<li><strong>Таблички Тэртэрии и их стратиграфия.</strong> Самый цитируемый предмет этого круга — и самый ' +
    'проблемный: Н. Власса опубликовал таблички в 1961 году, но положение находки не было задокументировано ни ' +
    'фотографией, ни планом, а найдены они вместе с предметами разного времени. Коллекция внесена, с прямо ' +
    'высказанной оговоркой, потому что её пропуск не сделал бы её менее цитируемой.</li>' +
    '<li><strong>Числа из старых отчётов.</strong> Подсчёты фигурок несопоставимы между кампаниями: в начале XX ' +
    'века Васич перечислял всю пластику вместе с грузилами и катушками, тогда как современные публикации ' +
    'разделяют категории. Поэтому поле объёма коллекции — <em>приблизительное</em> и служит сравнению порядка ' +
    'величин, а не переписи.</li>' +
    '<li><strong>Отнесение к культуре по одному черепку.</strong> Памятник с тремя фрагментами винчанской ' +
    'керамики — не винчанское поселение. Там, где принадлежность спорна, это сказано в описании коллекции, а не ' +
    'умалчивается ради более аккуратной карты.</li>' +
    '</ol>';

  RU['about.lit_h'] = '<h2>Литература, лежащая в основе всей базы</h2>';
  RU['about.lit_p'] =
    '<p>Помимо источников, указанных при каждом памятнике, на этих работах держатся деления культур, ' +
    'хронология и типология:</p>';

  RU['about.limits_h'] = '<h2>Ограничения</h2>';
  RU['about.limits_p'] =
    '<p>Это исследовательский инструмент, а не окончательный научный каталог. Числа фигурок по памятникам ' +
    'приблизительны и взяты из публикаций, критерии которых несопоставимы между собой. Отнесение предметов к ' +
    'фазе внутри культуры следует публикации и независимо не проверялось. Несколько памятников известны только ' +
    'по разведкам, и их культурная принадлежность вероятна, но не доказана — об этом сказано в описании ' +
    'коллекции. Каждую запись перед научным использованием следует сверить с цитируемой первичной ' +
    'литературой.</p>';

  window.VINCA_I18N.registerDict('ru', RU);

  /* ---------------------------------------------------------------- ZH --- */
  var ZH = {
    'doc.title': '温查——欧洲文明之根',
    'doc.description': '巴尔干新石器时代遗址的互动地图与目录，收录人形与动物形塑像：温查文化、斯塔尔切沃、莱潘斯基维尔、布特米尔、哈曼吉亚、库库特尼以及卡拉诺沃–古梅尔尼察，附器物图片与出处。',
    'brand.title': '温查——欧洲文明之根',
    'brand.slogan': '巴尔干新石器时代遗址 — ',
    'brand.home': '首页',
    'tab.map': '地图',
    'tab.gallery': '图库',
    'tab.table': '表格',
    'tab.stats': '统计',
    'tab.about': '方法说明',
    'stats.intro': '图表跟随左栏当前筛选条件——与地图、图库和表格使用同一数据集。',
    'stats.empty': '没有遗址符合筛选条件。',
    'stats.k.sites': '处遗址',
    'stats.k.finds': '件目录器物',
    'stats.k.nfig': '件已发表器物（Σ）',
    'stats.k.images': '张自由版权图片',
    'stats.k.countries': '个国家',
    'stats.k.museums': '座博物馆',
    'stats.chart.sites_culture': '按文化统计遗址',
    'stats.chart.sites_country': '按国家统计遗址',
    'stats.chart.rs_ro_gap': '塞尔维亚与罗马尼亚——遗址 ≫ 器物 ≈',
    'stats.chart.sr_docs': '塞尔维亚——有记录器物的遗址与无记录的遗址',
    'stats.srdocs.with': '有记录的器物',
    'stats.srdocs.without': '无任何记录（多数未经发掘）',
    'stats.note.sr_docs': '“有记录”＝已发表的藏品规模（Σ）或目录中至少有一件器物。零并不表示现场没有器物，通常只是从未调查或发表过。',
    'stats.chart.nfig_culture': '按文化统计已发表器物（Σ）',
    'stats.chart.finds_type': '按类型统计目录器物',
    'stats.chart.sitetype': '遗址类型',
    'stats.chart.images': '图片覆盖率（遗址）',
    'stats.chart.conf': '定位可靠度',
    'stats.chart.chrono': '年代占用情况（按世纪）',
    'stats.chart.cul_country': '文化 × 国家（遗址）',
    'stats.chart.museums': '收藏最多的博物馆（遗址）',
    'stats.chart.density': '目录密度（每处遗址的器物数）',
    'stats.chart.artefacts_cov': '已发表与未发表——器物覆盖率',
    'stats.cov.unpublished': '未发表（库房）',
    'stats.cov.published': '已发表（在目录中）',
    'stats.cov.tip_official': 'Σ 已发表（官方数据）',
    'stats.cov.tip_published': '在目录中',
    'stats.rsro.sites': '遗址',
    'stats.rsro.nfig': 'Σ 器物（已发表）',
    'stats.note.nfig': 'Σ = 0 表示藏品规模尚未发表，并不表示没有器物。',
    'stats.note.artefacts_cov': 'Σ 已发表器物的两个互斥部分：未发表（留在库房／目录之外的部分）与已发表（目录中的器物——塑像、器盖、饰品、容器等）。',
    'stats.note.rs_ro_gap': '两条纵轴：左侧为遗址（金色），右侧为 Σ 器物（蓝色）。若共用一条刻度，遗址数量的差距会被掩盖，因为器物数量在数值上大得多。',
    'stats.analysis.artefacts_cov': '数据显示出极端的获取不对称：官方已知器物总量中约 {pct}% 未出现在公共目录中，按现有指标判断仍留在博物馆库房。以覆盖率来看，目录只描述了已知总体中很薄的一段尾部。这一格局并非技术细节，而是已记录遗产与公众实际可及之物之间的系统性鸿沟，对研究、教育与全球范围的文化民主都有影响。',
    'stats.analysis.rs_ro_gap': '塞尔维亚记录的遗址数约为罗马尼亚的 {sitesRatio}× 倍（{sitesRs} 对 {sitesRo}），而已发表器物的总数却处在同一数量级——{nfigRs} 对 {nfigRo}。因此每处遗址的发表密度出现明显分化：塞尔维亚约 {densRs}，罗马尼亚约 {densRo}（相差约 {densRatio}× 倍）。这清楚地反映出记录工作的不平衡，而未必是考古潜力的不平衡。',
    'stats.analysis.sr_docs': '塞尔维亚的 {total} 处遗址中，有 {without} 处（{pctZero}%）既没有已发表的藏品规模，也没有目录器物——大多是调查或地名录中的地点，从未系统发掘。只有 {withDocs} 处（{pctDocs}%）进入有记录的集合。这在一定程度上缓和了与罗马尼亚的对比：塞尔维亚在地图点位数量上“胜出”，但其中很大一部分点位仍缺乏有记录的器物组合——因此按全部遗址计算的密度会夸大发表差距。',
    'stats.note.chrono': '每个世纪统计的是其[起始，结束]年代区间与该世纪重叠的遗址。',
    'stats.note.filters': '更改筛选条件即可比较不同子集（例如某一国家中的某一文化）。',
    'stats.img.free': '有自由版权图片',
    'stats.img.link': '仅有链接／无自由版权图片',
    'stats.img.none': '目录中无器物',
    'stats.density.0': '0',
    'stats.density.1': '1',
    'stats.density.2_5': '2–5',
    'stats.density.6_10': '6–10',
    'stats.density.10p': '10+',
    'stats.other': '其他',
    'stats.axis.sites': '遗址',
    'stats.axis.finds': '器物',
    'stats.axis.nfig': '器物',
    'stats.axis.bce': '世纪（公元前）',
    'lang.aria': '语言与文字',
    'script.aria': '文字',
    'aria.filters': '筛选与搜索',
    'aria.close_filters': '关闭筛选',
    'aria.close': '关闭',
    'aria.close_image': '关闭图片',
    'aria.range_from': '起（公元前）',
    'aria.range_to': '止（公元前）',
    'filter.heading': '筛选',
    'filter.search': '搜索',
    'filter.search_ph': '遗址、器物、博物馆、文献…',
    'filter.culture': '文化',
    'filter.countries': '现代国家',
    'filter.chrono': '年代（公元前）',
    'filter.chrono_note': '只要遗址的年代范围与所选区间有任何重叠，该遗址即被选入。滑块的上下限随其他筛选条件变化。',
    'filter.findtype': '器物类型',
    'filter.only_img': '仅显示有图片的遗址',
    'filter.sitetype': '遗址类型',
    'filter.museum': '博物馆与藏品',
    'filter.basemap': '底图',
    'filter.export': '导出筛选结果',
    'filter.all': '全部',
    'filter.apply': '显示结果',
    'filter.apply_n': '显示 <b>{n}</b> 处遗址',
    'basemap.dark_historic': '深色历史风格（OpenFreeMap）',
    'basemap.light_historic': '浅色历史风格（OpenFreeMap）',
    'basemap.liberty': 'OpenFreeMap Liberty',
    'basemap.positron': '浅色（OpenFreeMap Positron）',
    'basemap.dark': '深色（OpenFreeMap Dark）',
    'filter.hillshade': '地形晕渲',
    'map.stack': '同一位置 {n} 处',
    'map.stack_hint': '同一位置 {n} 处 — 点击查看列表',
    'map.failed': '地图无法加载。请检查网络连接并刷新页面。',
    'basemap.osm': 'OpenStreetMap',
    'basemap.topo': '地形图（OpenTopoMap）',
    'results.count': '<b>{filtered}</b> / {total} 处遗址 &nbsp;·&nbsp; <b>{finds}</b> 件器物 &nbsp;·&nbsp; <b>{images}</b> 张图片 &nbsp;·&nbsp; <b>{museums}</b> 座博物馆',
    'results.sites': '处遗址',
    'results.finds': '件器物',
    'results.images': '张图片',
    'results.museums': '座博物馆',
    'results.tip.sites': '在地图上显示或隐藏遗址',
    'results.tip.finds': '仅显示有目录器物的遗址',
    'results.tip.images': '仅显示有图片的遗址',
    'results.tip.museums': '在地图上显示或隐藏博物馆',
    'range.full': '完整区间： ',
    'range.partial': '起止： ',
    'bce': '公元前 {a}–{b} 年',
    'legend.title': '图例——文化',
    'legend.hollow': '空心标记＝塑像数量未发表',
    'legend.note': '标记的形状表示遗址类型，大小表示塑像藏品的规模。悬停可快速预览，点击可查看器物与出处。',
    'tip.duration': '延续时间： ',
    'tip.finds': '目录中的器物： ',
    'tip.with_image': ' · 有图片： ',
    'tip.cta': '点击查看藏品说明、器物与出处',
    'detail.finds': '目录中的器物（{n}）',
    'detail.collection': '塑像藏品与出土背景',
    'detail.culture': '文化与分期',
    'detail.duration': '延续时间',
    'detail.sitetype': '遗址类型',
    'detail.location': '位置',
    'detail.coords': '坐标',
    'detail.digs': '发掘',
    'detail.museum': '收藏地',
    'detail.museum_badge': '博物馆 / 藏馆',
    'detail.museum_sites': '目录中的遗址（{n}）',
    'detail.museum_sites_n': '{n} 处遗址',
    'detail.museum_finds_n': '目录 {n} 件',
    'detail.museum_nfig_n': '≈ {n} 件塑像',
    'detail.museum_nfig_note': '根据在此收藏的遗址已发表清册估算藏品规模：约 <b>{n}</b> 件塑像——包括未单独编目的器物。',
    'detail.museum_by_culture': '按文化',
    'detail.museum_site_nfig': '· {n}',
    'detail.museum_images_n': '{n} 件有图',
    'detail.museum_finds_empty': '该博物馆在目录中暂无单件器物。',
    'detail.nfig': '藏品规模',
    'detail.nfig_n': '<b>{n}</b> 件塑像（约数，依据已发表材料）',
    'detail.nfig_none': '<em style="color:var(--fg-dim)">数量未发表</em>',
    'detail.sources': '出处与文献',
    'detail.image_sources': '图片出处',
    'detail.wiki': '维基百科',
    'gal.title': '器物图库',
    'gal.count': '{n} 件器物 · {images} 件有图片',
    'gal.note': '当前筛选遗址中器物的预览。点击自由版权（CC）照片可在本站打开。受保护且未内嵌图片的条目：点击将转到外部出处（博物馆或所列链接）。同一张图片若来自多条记录只显示一次，其余出处列在遗址面板中。“仅显示有图片的遗址”筛选会移除没有自由版权照片的遗址。',
    'gal.empty': '没有器物符合筛选条件。',
    'gal.noimg': '无自由版权图片',
    'gal.open_source': '点击 → 出处页面',
    'gal.photo': '摄影： ',
    'gal.protected': '照片受版权保护——请查看出处',
    'gal.ext.title': '外部来源',
    'gal.ext.count': '{n} 个内嵌链接',
    'gal.ext.note': '官方内嵌内容（Pinterest、Instagram、YouTube）。内容仍留在原平台——不下载任何文件。只有当卡片滚动进入视野时才会加载。',
    'gal.ext.lazy_hint': '滚动进入视野时加载',
    'gal.ext.hosted': '由平台内嵌提供',
    'gal.ext.open_source': '在平台上打开',
    'gal.ext.open_pinterest': '在 Pinterest 上打开该 pin',
    'gal.ext.open_instagram': '在 Instagram 上打开',
    'gal.ext.open_link': '打开出处',
    'find.protected': '受保护——请查看出处',
    'lightbox.foto': '摄影： ',
    'lightbox.license': ' · 许可协议 ',
    'lightbox.source': '出处页面',
    'lightbox.height': '高 {h} 厘米',
    'table.sites_n': '{n} 处遗址',
    'table.sites_meta': '{n} 处遗址 · {span} · {note}',
    'table.th.site': '遗址',
    'table.th.phase': '分期',
    'table.th.duration': '延续时间',
    'table.th.type': '类型',
    'table.th.region': '地区',
    'table.th.coords': '坐标',
    'table.th.nfig': '塑像数',
    'table.th.museum': '藏品与博物馆',
    'table.in_catalog': '目录中 {n} 件',
    'table.empty': '没有遗址符合筛选条件。',
    'about.h.scope': '本目录的范围、方法与局限',
    'about.k.sites': '处遗址',
    'about.k.finds': '件目录器物',
    'about.k.images': '张图库图片',
    'about.k.nfig': '件已发表塑像总数',
    'about.k.countries': '个国家和地区',
    'about.k.museums': '座博物馆与藏馆',
    'about.k.tels': '处遗丘',
    'about.k.necropoleis': '处墓地',
    'about.th.culture': '文化',
    'about.th.duration': '延续时间',
    'about.th.sites': '遗址',
    'about.th.space': '地区',
    'about.findtypes_on': '——见于数据库中的 {n} 处遗址',

    'sitetype.naselje.short': '聚落',
    'sitetype.naselje.label': '聚落（平地型，单层或多层）',
    'sitetype.tel.short': '遗丘',
    'sitetype.tel.label': '遗丘——堆积多层文化层的聚落',
    'sitetype.nekropola.short': '墓地',
    'sitetype.nekropola.label': '墓地',
    'sitetype.pecina.short': '洞穴',
    'sitetype.pecina.label': '洞穴或岩厦',
    'sitetype.svetiliste.short': '圣所',
    'sitetype.svetiliste.label': '圣所或祭祀场所',
    'sitetype.ostava.short': '窖藏',
    'sitetype.ostava.label': '窖藏或单件发现',
    'sitetype.zbirka.short': '藏品',
    'sitetype.zbirka.label': '无明确出土地点的博物馆藏品',

    'findtype.antropomorfna': '人形塑像',
    'findtype.zoomorfna': '动物形塑像',
    'findtype.prosopomorfna': '人面器盖或面具',
    'findtype.hibridna': '混合形象（人–兽、人–鱼）',
    'findtype.model-kuce': '房屋或圣所模型',
    'findtype.zrtvenik': '祭台、供台或祭祀用器',
    'findtype.pintadera': '陶印章（pintadera）或印戳',
    'findtype.plocica': '刻符板或带符号的器物',
    'findtype.nakit': '饰品、坠饰与板状偶像',
    'findtype.posuda': '容器、杯或双耳瓶',
    'findtype.orudje': '工具与武器（石、骨、角）',
    'findtype.grob': '带随葬品的墓葬（发掘记录）',
    'findtype.vitrina': '展柜或器物组合',
    'findtype.ostaci': '动物遗存与原料',

    'conf.visoka': '定位确切',
    'conf.srednja': '定位大致',
    'conf.niska': '定位推定',

    'nfig.0': '规模未发表',
    'nfig.9': '1–9 件塑像',
    'nfig.49': '10–49 件塑像',
    'nfig.199': '50–199 件塑像',
    'nfig.inf': '200 件及以上',

    'country.Srbija': '塞尔维亚',
    'country.Rumunija': '罗马尼亚',
    'country.Bugarska': '保加利亚',
    'country.Bosna i Hercegovina': '波斯尼亚和黑塞哥维那',
    'country.Ukrajina': '乌克兰',
    'country.Mađarska': '匈牙利',
    'country.Moldavija': '摩尔多瓦',
    'country.Severna Makedonija': '北马其顿',
    'country.Hrvatska': '克罗地亚',
    'country.Crna Gora': '黑山',
    'country.Slovenija': '斯洛文尼亚',
    'country.Austrija': '奥地利',
    'country.Sjedinjene Države': '美国',
    'country.Kosovo': '科索沃',

    'culture.vin.label': '温查文化',
    'culture.vin.span': '公元前 5400–4500 年',
    'culture.vin.note': '温查 A–D · 塞尔维亚、巴纳特、特兰西瓦尼亚、科索沃、马其顿北部、波斯尼亚东部',
    'culture.vin.stat': '温查文化',
    'culture.vin.intro': '本目录的核心。温查是欧洲新石器时代人形塑像最大的产地：每一处经过发掘的聚落都能见到，出自房屋而非墓葬，数量以千计。与之并存的还有两类在别处几乎见不到的形制——带面孔的人面器盖，以及来自图尔达什和特尔特里亚的刻符板。',
    'culture.vin.desc': '巴尔干规模最大的新石器时代文化，也是欧洲新石器时代塑像的最大产地。延续约九个世纪，核心在多瑙河与摩拉瓦河流域，分布范围从特兰西瓦尼亚直到斯科普里盆地。塑像几乎全部出自居址，材质为烧制陶土，面部如面具，刻划纹饰大概表现服饰与佩饰。温查–贝洛布尔多至今仍是东南欧新石器时代最重要的地层标尺：九米厚的文化堆积，自 1908 年起由瓦西奇发掘。',

    'culture.sta.label': '斯塔尔切沃–克勒什–克里什',
    'culture.sta.span': '公元前 6200–5300 年',
    'culture.sta.note': '斯塔尔切沃 I–IV · 塞尔维亚、伏伊伏丁那、匈牙利、罗马尼亚、波斯尼亚',
    'culture.sta.stat': '斯塔尔切沃文化',
    'culture.sta.intro': '巴尔干最早的新石器文化，也是温查的直接前身。塑像稀少得多：件数不多，往往只是没有面孔的柱状躯干，而动物形制品和四足祭台更为常见。正是这种反差使斯塔尔切沃这一层在此不可或缺——没有它，温查塑像看起来会像是延续而非断裂。',
    'culture.sta.desc': '巴尔干中部最早的新石器文化，属斯塔尔切沃–克勒什–克里什复合体，覆盖塞尔维亚、潘诺尼亚盆地与罗马尼亚西部。聚落堆积浅、延续时间短；陶器有白彩和深色（barbotine 粗面陶）。塑像数量少，类型也与温查不同：柱状，没有塑出的面孔，臀部被强烈强调。这一文化最著名的器物并非塑像，而是四足祭台与动物形容器。',

    'culture.lep.label': '莱潘斯基维尔与铁门峡文化圈',
    'culture.lep.span': '公元前 9500–5500 年',
    'culture.lep.note': '原莱潘斯基维尔、莱潘斯基维尔 I–III · 铁门峡，塞尔维亚与罗马尼亚',
    'culture.lep.stat': '铁门峡文化圈',
    'culture.lep.intro': '本目录中唯一不用烧制陶土的一层。铁门峡的雕刻用砂岩制成，体量可观，嵌入房屋地面的火塘旁，在此比陶器早出数个世纪。它也是欧洲唯一的例子：在农业出现之前，一个狩猎采集群体在一连串聚落中持续制作石雕。',
    'culture.lep.desc': '铁门峡谷中一组中石器至新石器时代早期的聚落序列，依据斯雷约维奇 1965–1970 年的发掘。雕刻取材于河中的砂岩卵石，大小如人头，嵌入梯形房屋的地面、紧邻长方形火塘。母题为混合形象——带鱼嘴与鱼眼的人面——通常被解读为与多瑙河和捕鱼相关。就年代而言，它几乎早于本数据库中的其他一切：最早的地层可上溯到公元前第九千纪。',

    'culture.but.label': '布特米尔文化',
    'culture.but.span': '公元前 5100–4500 年',
    'culture.but.note': '布特米尔 I–III · 波斯尼亚中部、内雷特瓦、德里纳',
    'culture.but.stat': '布特米尔文化',
    'culture.but.intro': '巴尔干新石器时代的西支，1893 年在萨拉热窝附近发现，并在 1894 年的考古学大会上向世界公布。布特米尔塑像自成一型：头部鼻梁突出、不塑口部，躯体不施纹饰，表面打磨至光亮。布特米尔的螺旋纹陶器堪称巴尔干新石器时代陶器中最精美的一类。',
    'culture.but.desc': '波斯尼亚中部的文化，与温查发展期同时，中心在萨拉热窝平原与波斯纳河谷。拉迪姆斯基于 1893 年发掘布特米尔；菲亚拉与赫尔内斯的刊布使它成为最早在国际上为人所知的欧洲新石器文化之一。塑像数量多、类型统一：写实的头部、鼻梁高挺，常带眼窝，表面打磨而不加刻纹——与温查形成鲜明对比。',

    'culture.ham.label': '哈曼吉亚',
    'culture.ham.span': '公元前 5250–4500 年',
    'culture.ham.note': '哈曼吉亚 I–IV · 多布罗加，罗马尼亚与保加利亚',
    'culture.ham.stat': '哈曼吉亚文化',
    'culture.ham.intro': '目录中最小的一支，却拥有欧洲新石器时代最著名的单件器物——切尔纳沃德的“思想者”。哈曼吉亚是这一文化圈中唯一在墓葬里发现塑像的文化，也是唯一制作坐姿男性形象的文化，还是唯一拥有爱琴海式大理石塑像的文化。',
    'culture.ham.desc': '多布罗加的文化，位于多瑙河与黑海之间，其源头很可能在安纳托利亚–爱琴文化圈而非巴尔干文化圈。切尔纳沃德墓地出土了“思想者”与“坐着的女人”——同一座墓中的一对，已成为欧洲新石器时代的视觉标志。与温查不同，哈曼吉亚的塑像属随葬品，姿态静止、不施纹饰，躯体简化为几何体块。',

    'culture.cuc.label': '库库特尼–特里波利耶',
    'culture.cuc.span': '公元前 5050–3500 年',
    'culture.cuc.note': '库库特尼 A–B、特里波利耶 A–C · 罗马尼亚、摩尔多瓦、乌克兰',
    'culture.cuc.stat': '库库特尼–特里波利耶',
    'culture.cuc.intro': '这一文化圈中范围最大、延续最久的文化，聚落面积可达 320 公顷——是城市出现之前欧洲最大的聚落。塑像比温查更为程式化：躯体简化为菱形与锥体，纹饰以规整的带状刻出。其标志是成组出土的塑像，例如波杜里–迪亚卢金达鲁出土的“女神会议”，包含二十一件人像和宝座。',
    'culture.cuc.desc': '喀尔巴阡山与第聂伯河之间的铜石并用时代文化——在罗马尼亚称库库特尼，在乌克兰称特里波利耶。以三色彩陶和巨型聚落（塔利安基、迈丹涅茨克、涅别利夫卡）闻名，这些聚落曾被周期性地彻底焚毁——即“烧屋层位”。塑像数量多、高度程式化，纹饰以规整带状刻划，常成组出土于容器中或家用祭台旁。',

    'culture.kar.label': '卡拉诺沃–古梅尔尼察–科贾德尔门',
    'culture.kar.span': '公元前 4700–3900 年',
    'culture.kar.note': '卡拉诺沃 V–VI、古梅尔尼察 A–B · 保加利亚、罗马尼亚南部',
    'culture.kar.stat': '卡拉诺沃–古梅尔尼察',
    'culture.kar.intro': '巴尔干东部的遗丘文化，也是金属最丰富的文化：瓦尔纳墓地出土了世界上最早的加工黄金。塑像种类多样——从骨制“提琴形”偶像、金片人像，到霍特尼察出土的“一家人”这类大型陶塑组合。正是在这里，塑像最明确地走出居址，进入墓葬与窖藏。',
    'culture.kar.desc': '巴尔干东部的铜石并用时代复合体：保加利亚的卡拉诺沃 V–VI、罗马尼亚南部的古梅尔尼察、多布罗加的科贾德尔门。聚落为遗丘——由堆积文化层形成、高达数米的人工土丘。该文化以最早的黄金加工（瓦尔纳，约公元前 4600–4200 年）以及塑像类型的广泛多样著称：陶塑像、金片板状偶像、骨制“提琴形”偶像，以及窖藏中的成组发现。',

    'culture.vuc.label': '武切多尔文化',
    'culture.vuc.span': '公元前 3000–2200 年',
    'culture.vuc.note': '武切多尔早期–典型期–晚期 · 斯拉沃尼亚、斯雷姆、潘诺尼亚西部、波斯尼亚中部、东阿尔卑斯',
    'culture.vuc.stat': '武切多尔文化',
    'culture.vuc.intro': '目录中最晚的一层，也是巴尔干西部巴登–科斯托拉茨文化圈的继承者。这里的塑像不像温查那样大量生产：典型器物是动物形祭祀容器——著名的“武切多尔鸽”（更可能是鹧鸪）——此外还有足形或鞋形模型，以及少见的人形塑像，其刻纹内嵌白色填料。没有它，就无法看清温查与卡拉诺沃文化圈结束之后，具象传统究竟发生了什么。',
    'culture.vuc.desc': '巴尔干西部与多瑙河中游的铜石并用时代晚期文化，命名遗址为武科瓦尔附近的武切多尔。大致延续于公元前 3000 至 2200 年，核心在斯拉沃尼亚东部与斯雷姆，并扩展至匈牙利、斯洛文尼亚、波斯尼亚和科托尔湾。以先进的铜冶金、纹饰内嵌白料的精美陶器和动物形祭祀容器闻名。人形塑像比温查少见，但类型清晰、记录充分（Schmidt 1945；Dimitrijević；Durman）。'
  };

  ZH['about.unit'] =
    '<div class="callout"><strong>本站以什么作为一条记录。</strong>一条记录对应一处<em>遗址</em>，' +
    '单件器物包含在其中。理由很实际，并塑造了整个目录：欧洲新石器时代的塑像数以万计，而采用自由许可的照片只有' +
    '几百张。如果以器物作为记录单位，地图呈现的将是摄影师的分布，而不是塑像的分布。因此，即使没有任何一张图片，' +
    '一处遗址只要有藏品说明、已发表的塑像数量和文献，就会进入数据库——目前 {n} 处中有 {bez} 处属于这种情况。</div>';

  ZH['about.cultures_h'] = '<h2>八种文化，以及它们为何并列在一起</h2>';
  ZH['about.cultures_p'] =
    '<p>本目录围绕<strong>温查文化</strong>建立，但温查塑像无法孤立地解读。它的特别之处只有在比较中才会显现：' +
    '塑像立于房屋而非墓葬，这一点要与哈曼吉亚相比才清楚，后者的塑像出自墓葬；它由烧制陶土制成，要与莱潘斯基维尔' +
    '相比，后者用砂岩；它数量丰富，要与几乎不见塑像的斯塔尔切沃相比；纹饰是刻划而非彩绘，要与库库特尼相比；' +
    '温查文化圈终结之后，具象传统在动物形祭祀容器中延续下来，这要与武切多尔相比。因此，前身、邻邦与后继者都在' +
    '数据库中，各有自己的地图颜色。</p>';

  ZH['about.coords_h'] = '<h2>坐标从何而来</h2>';
  ZH['about.coords_p'] =
    '<p>本项目的坐标并非实地测量所得。对于设有管理区或划定保护范围的遗址——温查–贝洛布尔多、莱潘斯基维尔、' +
    '普洛奇尼克、布特米尔、卡拉诺沃——坐标点取自遗址本身，并标注为<em>定位确切</em>。对于仅凭村名和文献记载' +
    '得知的遗址，坐标点取该地的中心：<em>定位大致</em>。少数遗址因排水工程、建设或筑坝后水库淹没而被毁，' +
    '只留下发掘报告中的文字描述：<em>定位推定</em>。</p>';

  ZH['about.djerdap'] =
    '<div class="callout"><strong>铁门峡是一个特例。</strong>1969–1972 年修建杰尔达普一号水电站使多瑙河水位' +
    '大幅抬升，多数莱潘斯基类聚落被淹没。只有莱潘斯基维尔本身被沿坡向上迁移 30 米，如今位于新的高程；' +
    '弗拉萨茨、帕迪纳和海杜奇卡沃杰尼察都在水下。本数据库中的坐标指向发掘平面图上的原始位置，而非今日的岸线。</div>';

  ZH['about.dating_h'] = '<h2>年代及其局限</h2>';
  ZH['about.dating_p'] =
    '<p><code>from</code> 与 <code>to</code> 两个字段给出的是<em>遗址</em>的延续年代范围，而非单件器物的年代，' +
    '采用校正后的公元前纪年。凡有已发表碳十四测年序列的（温查–贝洛布尔多、莱潘斯基维尔、奥科利什泰、乌伊瓦尔），' +
    '范围依据这些数据。凡只能依陶器作类型学断代的，范围即该分期的范围——比真实的居住时间更宽。</p>';

  ZH['about.dating_note'] =
    '<div class="callout"><strong>文献中的年代为何相差数百年。</strong>较早的著作，包括瓦西奇和加拉沙宁的研究，' +
    '使用未校正的碳十四年代，或纯粹依爱琴海平行材料作类型学断代，常把温查下压到公元前 3000 年。' +
    '20 世纪六七十年代碳十四标度的校正，把整个欧洲新石器时代往前推了约一千年——也推翻了旧学派' +
    '“巴尔干新石器依附于爱琴海和安纳托利亚”的前提。本目录一律采用校正年代，因此数字不会与 1980 年以前的文献吻合。</div>';

  ZH['about.types_h'] = '<h2>器物类型学</h2>';
  ZH['about.types_p'] =
    '<p>类型划分刻意保持粗略，因为精细的类型学随文化和研究者而异。本数据库区分的，是文献中没有重大争议即可分开的' +
    '器物门类：</p>';

  ZH['about.figurine_note'] =
    '<div class="callout"><strong>这里所说的“塑像”不包括什么。</strong>已发表的塑像统计不计入纺轮坠、线轴、' +
    '素面锥形器以及功能不明的残块，尽管早期报告常把它们与塑像并列。以塑像名义发表的残块则计入在内——这一点很重要，' +
    '因为多数新石器时代塑像出土时已经破碎，很可能是有意为之。</div>';

  ZH['about.images_h'] = '<h2>图片、作者与许可</h2>';
  ZH['about.images_p'] =
    '<p>一条规则，在数据库每次改动时自动校验：<strong>没有署名作者和许可协议的图片一律不用</strong>。' +
    '若某件器物有图片却缺少 <code>credit</code> 和 <code>license</code>，或许可协议不在所列的键值之内，' +
    '<code>tools/build-report.js</code> 会中止。图片通过三种途径进入：</p>';

  ZH['about.images_li1'] =
    '<li><strong>来自维基共享资源及其他开放档案的自由版权图片。</strong>数据库只保存文件名；' +
    '应用会据此生成图片地址以及带有完整作者和许可信息的文件页面。在图库中点击即可前往该页面。</li>';
  ZH['about.images_li2'] =
    '<li><strong>用户添加的本地图片。</strong>文件放入 <code>img/&lt;site-id&gt;/</code>，' +
    '作者与许可写在同一文件夹下的 <code>IZVORI.txt</code> 中，然后运行 <code>npm run images</code>。' +
    '本地图片优先于远程图片，因此应用离线也能使用。</li>';
  ZH['about.images_li3'] =
    '<li><strong>仅提供出处链接。</strong>对于照片受完整著作权保护的器物——多数博物馆照片属于此类——' +
    '图库卡片仍然保留，但不显示图片：只有描述、尺寸、藏品编号和通往博物馆页面的链接。它们不会被剔除，' +
    '否则数据库呈现的只会是碰巧自由可用的那部分。</li>';

  ZH['about.museum_note'] =
    '<div class="callout"><strong>关于博物馆照片。</strong>器物有七千年历史，并不意味着它的照片可以自由使用。' +
    '器物本身可能属于公有领域；照片却是另一件作品，有自己的作者和保护期。因此本站不会毫无依据地取用博物馆照片；' +
    '在没有自由版权图片的地方，保留一条出处链接——这是让目录保持广度而又不占用他人劳动成果的唯一正当做法。</div>';

  ZH['about.errors_h'] = '<h2>本目录力图避免的系统性错误</h2>';
  ZH['about.errors'] =
    '<ol>' +
    '<li><strong>塑像分布图不等于当年的分布图。</strong>这里的点位密度主要反映的是发掘发生在哪里。' +
    '多瑙河与摩拉瓦河流域密集，是因为研究机构以及在筑坝修路前开展的大规模抢救性发掘都集中在那里；' +
    '塞尔维亚西部和波斯尼亚内陆的空白，多半意味着没有做过系统调查，而不是那里没有人居住。</li>' +
    '<li><strong>把“地母神”当成现成答案。</strong>把每一件女性塑像都解读为丰产女神——这一看法在 20 世纪由' +
    '金布塔斯等人推广——如今在学界已不被视为普遍适用的解释。反证很具体：温查塑像中有相当一部分并无性别特征或为男性，' +
    '出自垃圾堆和房屋填土而非祭台，并且是被有意打碎的。本目录记录的是发现了什么、在哪里发现，而不是器物意味着什么。</li>' +
    '<li><strong>“温查文字”。</strong>图尔达什、特尔特里亚和格拉德什尼察的刻划符号确实存在，并被登记为' +
    '<em>带符号的刻符板</em>。不存在的是它们属于文字的证据：没有足够长度的重复序列，没有双语文本，' +
    '符号数量也既不符合音节文字，也不符合字母文字。所谓它们早于楔形文字的说法，建立在正确的年代和一个错误的前提之上' +
    '——即认为有符号就等于有文字。</li>' +
    '<li><strong>特尔特里亚刻符板及其地层问题。</strong>这一文化圈中被引用最多的器物，也是问题最大的：' +
    'N. 弗拉萨于 1961 年公布这批刻符板，但出土位置既无照片也无平面图记录，而且它们与年代不同的器物共出。' +
    '本目录仍收录该组器物并加注明确说明，因为略去它并不会使它被引用得更少。</li>' +
    '<li><strong>早期报告中的数字。</strong>不同发掘季的塑像统计无法直接比较：20 世纪初瓦西奇把全部塑像连同' +
    '纺轮坠和线轴一并列出，而现代刊物则区分类别。因此藏品规模字段是<em>约数</em>，用于比较量级，而不是清点数目。</li>' +
    '<li><strong>凭一块陶片判定文化归属。</strong>出土三块温查陶片的遗址并不是温查聚落。凡归属存在争议的，' +
    '都写在藏品说明里，而不是为了让地图更整齐而略去不提。</li>' +
    '</ol>';

  ZH['about.lit_h'] = '<h2>支撑整个数据库的文献</h2>';
  ZH['about.lit_p'] =
    '<p>除各遗址条目下列出的出处外，以下著作构成了文化划分、年代框架与类型学的基础：</p>';

  ZH['about.limits_h'] = '<h2>局限</h2>';
  ZH['about.limits_p'] =
    '<p>这是一个研究工具，而不是最终的学术目录。各遗址的塑像数量为约数，取自彼此标准并不一致的已发表报告。' +
    '把器物归入某一文化内部的分期依据的是刊布意见，未经独立核验。少数遗址仅通过调查获知，其文化归属属于推测' +
    '而非定论——这一点写在藏品说明中。用于学术研究之前，每一条记录都应对照所引的第一手文献加以核实。</p>';

  window.VINCA_I18N.registerDict('zh', ZH);

  /* i18n.js start() može da se desi pre ovog fajla — ponovo primeni sačuvani strani jezik. */
  if (window.VINCA_I18N.isForeign && window.VINCA_I18N.isForeign()) {
    window.VINCA_I18N.setLang(window.VINCA_I18N.tekući(), false);
  }
})();
