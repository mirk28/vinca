/* PRESLOVLJAVANJE — srpska latinica <-> ćirilica
 *
 * Baza je pisana latinicom i puna je latiničnih STRANIH oblika koje
 * preslovljavanje ne sme da pokvari: Turdaș, Parța, Cucuteni, Gumelnița,
 * Kodžadermen, imena muzeja, inventarski brojevi i bibliografija. Zato ovo
 * nije obično preslovljavanje celog teksta nego preslovljavanje sa tri sloja
 * zaštite.
 *
 *   1. CITATNA POLJA OSTAJU LATINICOM U CELOSTI. Naziv nalazišta, izvorni
 *      oblik, naziv predmeta, muzej, inventarski broj, autor fotografije,
 *      licenca i spisak izvora nose u DOM-u atribut `data-lat` i ne diraju se
 *      nikada. To je i uobičajena praksa u srpskim naučnim izdanjima:
 *      ćirilični tekst sa latiničnim stranim imenima i latiničnom
 *      bibliografijom.
 *   2. REČI KOJE SRPSKA AZBUKA NE MOŽE DA ZAPIŠE OSTAJU LATINICOM. Svaka reč
 *      sa q, w, x, y ili sa dijakritikom koji nije č ć đ š ž prepoznaje se kao
 *      strana i preskače: Turdaș, Parța, Cernavodă, Tărtăria, Hăncești.
 *   3. IMENOVANI IZUZECI. Strane reči koje se pišu isključivo srpskim slovima
 *      pa ih pravilo 2 ne hvata (Cucuteni, Hamangia, Karanovo, Durankulak).
 *      Spisak se dopunjuje po potrebi — v. STRANE_REČI.
 *
 * Grčko, ćirilično ukrajinsko i svako drugo nelatinično pismo ostaju netaknuti
 * sami po sebi, jer se preslovljava samo latinica.
 *
 * Izvoz podataka (CSV, JSON, GeoJSON) uvek daje latinicu, jer čita iz baze a
 * ne iz prikaza. Latinični prikaz je merodavan.
 */
(function () {
  'use strict';

  var KEY = 'vinca.pismo';

  /* ---------------------------------------------------------------- MAPE */

  // Digrafi moraju ići pre pojedinačnih slova, inače bi lj postalo лј.
  var LAT_CYR = [
    ['DŽ', 'Џ'], ['Dž', 'Џ'], ['dž', 'џ'],
    ['LJ', 'Љ'], ['Lj', 'Љ'], ['lj', 'љ'],
    ['NJ', 'Њ'], ['Nj', 'Њ'], ['nj', 'њ'],
    ['A', 'А'], ['B', 'Б'], ['C', 'Ц'], ['Č', 'Ч'], ['Ć', 'Ћ'], ['D', 'Д'],
    ['Đ', 'Ђ'], ['E', 'Е'], ['F', 'Ф'], ['G', 'Г'], ['H', 'Х'], ['I', 'И'],
    ['J', 'Ј'], ['K', 'К'], ['L', 'Л'], ['M', 'М'], ['N', 'Н'], ['O', 'О'],
    ['P', 'П'], ['R', 'Р'], ['S', 'С'], ['Š', 'Ш'], ['T', 'Т'], ['U', 'У'],
    ['V', 'В'], ['Z', 'З'], ['Ž', 'Ж'],
    ['a', 'а'], ['b', 'б'], ['c', 'ц'], ['č', 'ч'], ['ć', 'ћ'], ['d', 'д'],
    ['đ', 'ђ'], ['e', 'е'], ['f', 'ф'], ['g', 'г'], ['h', 'х'], ['i', 'и'],
    ['j', 'ј'], ['k', 'к'], ['l', 'л'], ['m', 'м'], ['n', 'н'], ['o', 'о'],
    ['p', 'п'], ['r', 'р'], ['s', 'с'], ['š', 'ш'], ['t', 'т'], ['u', 'у'],
    ['v', 'в'], ['z', 'з'], ['ž', 'ж']
  ];

  var CYR_LAT = {
    'Џ': 'Dž', 'Љ': 'Lj', 'Њ': 'Nj', 'џ': 'dž', 'љ': 'lj', 'њ': 'nj',
    'А': 'A', 'Б': 'B', 'Ц': 'C', 'Ч': 'Č', 'Ћ': 'Ć', 'Д': 'D', 'Ђ': 'Đ',
    'Е': 'E', 'Ф': 'F', 'Г': 'G', 'Х': 'H', 'И': 'I', 'Ј': 'J', 'К': 'K',
    'Л': 'L', 'М': 'M', 'Н': 'N', 'О': 'O', 'П': 'P', 'Р': 'R', 'С': 'S',
    'Ш': 'Š', 'Т': 'T', 'У': 'U', 'В': 'V', 'З': 'Z', 'Ж': 'Ž',
    'а': 'a', 'б': 'b', 'ц': 'c', 'ч': 'č', 'ћ': 'ć', 'д': 'd', 'ђ': 'đ',
    'е': 'e', 'ф': 'f', 'г': 'g', 'х': 'h', 'и': 'i', 'ј': 'j', 'к': 'k',
    'л': 'l', 'м': 'm', 'н': 'n', 'о': 'o', 'п': 'p', 'р': 'r', 'с': 's',
    'ш': 'š', 'т': 't', 'у': 'u', 'в': 'v', 'з': 'z', 'ж': 'ž'
  };

  // Slova koja srpska latinica poznaje. Sve van ovoga (q, w, x, y, ali i
  // á é í ó ú ä ö ü ß ș ț ă â ł ń ż) znači da reč nije srpska.
  var SRPSKA_SLOVA = 'abcdefghijklmnoprstuvzčćđšž';

  // Mesta gde se d+ž, l+j i n+j slučajno sretnu a NISU digraf, nego dva
  // zasebna glasa: nadživeti nije наџивети nego надживети. Broj je položaj
  // na koji se ubacuje razdvajač.
  var RAZDVOJI = [
    ['nadž', 3], ['podž', 3], ['odžive', 2], ['predž', 4], ['nadj', 3],
    ['injek', 2], ['konjug', 3], ['konjunk', 3], ['vanjez', 3],
    ['anjon', 2], ['tanjug', 3]
  ];

  /* Strane reči pisane isključivo srpskim slovima, pa ih provera znakova ne
   * prepoznaje kao strane. Dodaje se samo ono što se stvarno javlja u prozi
   * opisa; nazivi nalazišta, predmeta, muzeja i izvori ionako su zaštićeni
   * preko `data-lat`. */
  var STRANE_REČI = (
    // nazivi kultura i faza koji nisu srpske reči
    'cucuteni cucutenija cucutenijem hamangia hamangije hamangiji ' +
    'kodzadermen gumelnita gumelnitsa criș cris koros korosh ' +
    'vucedol vucedola vucedolu vucedolske vucedolska vucedolski ' +
    'vucedolskog vucedolskom vucedolskih ' +
    // nalazišta i mikrotoponimi u prozi
    'turdas tartaria tordos parta uivar hodoni foeni gornea liubcova ' +
    'zorlentu icoana razvrata schela cladovei ostrovul corbului banjica ' +
    'durankulak golemija kosenivka maidanetske nebelivka talianki verteba ' +
    'poduri ghindaru scanteia ruginoasa ariusd baia ceamurlia hotnica ' +
    'sultana vidra varna slatino gradesnica kremikovci azmak yunatsite ' +
    'ovcharovo golyamo delchevo ruse vinitsa targovishte ' +
    // ustanove, formati i marke u sučelju
    'commons wikimedia europeana creative csv json geojson ' +
    'openstreetmap opentopomap cartodb carto positron google maps leaflet ' +
    'openfreemap openmaptiles maplibre liberty dark ' +
    'contributors inv cat fig pl tab ' +
    // latinski i strani izrazi u prozi metodologije
    'en violon terra sigillata ante quem post horizon ' +
    'the goddesses and gods of old europe prehistoric figurines ' +
    'fragmentation in archaeology neolithic eneolithic ' +
    'die kupferzeitlichen eneolithic bulgaria').split(' ');

  /* Ručni spisak ne bi mogao da isprati bazu, pa se dopunjuje iz nje same:
   * polje `local` po definiciji sadrži IZVORNI oblik naziva nalazišta, dakle
   * upravo ono što ne sme da se preslovi.
   *
   * Polja `name`, `desc` i `src` se namerno NE koriste: `name` sadrži i
   * srpska imena (Selevac, Divostin, Beli Breg), a `desc` i `src` srpsku
   * prozu — pa bi iz njih u zaštitu upale obične srpske reči i pola sajta bi
   * ostalo latinicom. */
  var IZ_BAZE_STOP = ('brdo belo veliki mali gornji donji polje selo grad ' +
    'reka potok njive livade kod nad pod kraj vir sela ostrov most ' +
    'crkvine crkva humka gradac ćuka kula banja voda vode ' +
    'naselje nekropola lokalitet potes groblje iskopavanje ' +
    'rekognosciranje praistorijsko neolitsko vinčansko vinča ' +
    'karta galerija tabela filteri nalazište figurine muzej muzeja'
    ).split(' ');

  var STRANE = {};
  STRANE_REČI.forEach(function (w) { if (w) STRANE[w] = 1; });

  function dopuniIzBaze() {
    if (!window.VINCA || !window.VINCA.sites) return;
    var stop = {};
    IZ_BAZE_STOP.forEach(function (w) { stop[w] = 1; });
    window.VINCA.sites.forEach(function (s) {
      var reči = String(s.local || '').match(REČ) || [];
      for (var i = 0; i < reči.length; i++) {
        var w = reči[i].toLowerCase();
        if (w.length > 2 && !stop[w]) STRANE[w] = 1;
      }
    });
  }

  /* ------------------------------------------------------- PRESLOVLJAVANJE */

  var SEP = '\u0001';

  function jeSrpska(reč) {
    var d = reč.toLowerCase();
    if (STRANE[d]) return false;
    for (var i = 0; i < d.length; i++) {
      if (SRPSKA_SLOVA.indexOf(d.charAt(i)) < 0) return false;
    }
    return true;
  }

  function slova(reč) {
    var s = reč;
    for (var i = 0; i < RAZDVOJI.length; i++) {
      var stem = RAZDVOJI[i][0], poz = RAZDVOJI[i][1];
      var re = new RegExp(stem, 'gi');
      s = s.replace(re, function (m) { return m.slice(0, poz) + SEP + m.slice(poz); });
    }
    for (var j = 0; j < LAT_CYR.length; j++) {
      s = s.split(LAT_CYR[j][0]).join(LAT_CYR[j][1]);
    }
    return s.split(SEP).join('');
  }

  // Tekst se cepa na nizove slova i sve ostalo; preslovljavaju se samo nizovi
  // koji prođu kao srpska reč. Time brojevi, znaci i strane reči ostaju kakvi
  // jesu, a rečenica oko njih prelazi u ćirilicu.
  var REČ = /[A-Za-zČčĆćĐđŠšŽž\u00C0-\u024F]+/g;

  /* Rimski brojevi. Faze kultura se pišu isključivo njima — Karanovo V–VI,
   * Butmir I–III, Hamangia III — a sva ta slova srpska azbuka ima, pa bi ih
   * pravilo o stranim znakovima propustilo i dobili bismo „Караново В–ВИ".
   * Dvoslovni i duži niz je uvek broj. Jedno slovo je broj osim „I", koje na
   * početku rečenice može biti i srpski veznik. */
  var RIM = /^[IVXLCDM]+$/;

  function jeRimskiBroj(w, offset, tekst) {
    if (!RIM.test(w)) return false;
    if (w.length > 1 || w !== 'I') return true;
    var pre = tekst.slice(0, offset).replace(/[\s"'„»(\[]+$/, '');
    return !(pre === '' || /[.!?:;]$/.test(pre));
  }

  function uĆirilicu(tekst) {
    if (!tekst) return tekst;
    return tekst.replace(REČ, function (w, offset) {
      if (jeRimskiBroj(w, offset, tekst)) return w;
      return jeSrpska(w) ? slova(w) : w;
    });
  }

  function uLatinicu(tekst) {
    if (!tekst) return tekst;
    var out = '';
    for (var i = 0; i < tekst.length; i++) {
      var c = tekst.charAt(i);
      out += CYR_LAT[c] !== undefined ? CYR_LAT[c] : c;
    }
    return out;
  }

  /* ------------------------------------------------------------ DOM SLOJ */

  // <code> u metodologiji drži nazive polja i putanje fajlova, koji se navode
  // kao oblici i zato ostaju latinicom.
  var PRESKOČI = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, CODE: 1 };

  // Sučelje karte (atribucija, razmera, dugmad) je tuđi tekst pun imena marki
  // (OpenStreetMap, OpenFreeMap, OpenTopoMap) i ne tiče nas se. Oblačići nad
  // markerima nisu ovde jer oni jesu naš sadržaj i treba da se preslovljavaju.
  var PRESKOČI_KLASE = ['maplibregl-ctrl-attrib', 'maplibregl-ctrl-scale', 'maplibregl-ctrl-group',
    'leaflet-control-attribution', 'leaflet-control-layers'];
  var pismo = 'cyr';

  function zaštićen(čvor) {
    for (var el = čvor.parentNode; el && el.nodeType === 1; el = el.parentNode) {
      if (PRESKOČI[el.tagName]) return true;
      if (el.hasAttribute && el.hasAttribute('data-lat')) return true;
      for (var i = 0; i < PRESKOČI_KLASE.length; i++) {
        if (el.classList && el.classList.contains(PRESKOČI_KLASE[i])) return true;
      }
    }
    return false;
  }

  // Izvorna latinica se pamti na samom čvoru, pa je povratak na latinicu
  // vraćanje originala, a ne obrnuto preslovljavanje. Time se ništa ne gubi
  // ni posle proizvoljno mnogo prebacivanja.
  function obradi(t) {
    if (t.__lat === undefined) t.__lat = t.nodeValue;
    t.nodeValue = pismo === 'cyr' ? uĆirilicu(t.__lat) : t.__lat;
  }

  function primeni(koren) {
    if (!koren) return;
    if (koren.nodeType === 3) { if (!zaštićen(koren)) obradi(koren); return; }
    if (koren.nodeType !== 1 && koren.nodeType !== 9 && koren.nodeType !== 11) return;

    var hod = document.createTreeWalker(koren, NodeFilter.SHOW_TEXT, null, false);
    var spisak = [], n;
    while ((n = hod.nextNode())) spisak.push(n);
    for (var i = 0; i < spisak.length; i++) {
      if (!zaštićen(spisak[i])) obradi(spisak[i]);
    }

    // Tekst u atributima ne hvata TreeWalker.
    var polja = koren.querySelectorAll ? koren.querySelectorAll('[placeholder]') : [];
    for (var j = 0; j < polja.length; j++) {
      var p = polja[j];
      if (p.__latPh === undefined) p.__latPh = p.getAttribute('placeholder');
      p.setAttribute('placeholder', pismo === 'cyr' ? uĆirilicu(p.__latPh) : p.__latPh);
    }
  }

  function jeStraniJezik() {
    return window.VINCA_I18N && window.VINCA_I18N.isForeign
      ? window.VINCA_I18N.isForeign()
      : !!(window.VINCA_I18N && window.VINCA_I18N.tekući() === 'en');
  }

  function postavi(novo, pamti) {
    var strani = jeStraniJezik();
    if (strani) {
      novo = 'lat';
      pamti = false;
    }
    var prethodno = pismo;
    pismo = novo === 'lat' ? 'lat' : 'cyr';
    if (strani && window.VINCA_I18N && window.VINCA_I18N.tekući) {
      var code = window.VINCA_I18N.tekući();
      document.documentElement.lang = ({
        en: 'en', de: 'de', it: 'it', fr: 'fr', ro: 'ro', bg: 'bg', hu: 'hu', ru: 'ru', zh: 'zh-Hans'
      })[code] || 'en';
    } else {
      document.documentElement.lang = pismo === 'cyr' ? 'sr-Cyrl' : 'sr-Latn';
    }
    primeni(document.body);

    // Naslov kartice u pregledaču nije u body-ju, pa se ažurira posebno.
    if (document.__latTitle === undefined) {
      document.__latTitle = document.title;
    }
    document.title = (!strani && pismo === 'cyr') ? uĆirilicu(document.__latTitle) : document.__latTitle;

    var dugmad = document.querySelectorAll('#pismo button[data-pismo]');
    for (var i = 0; i < dugmad.length; i++) {
      dugmad[i].classList.toggle('active', dugmad[i].getAttribute('data-pismo') === pismo);
    }
    if (window.VINCA_I18N && window.VINCA_I18N.syncLangSelect) {
      window.VINCA_I18N.syncLangSelect();
    }
    if (pamti) { try { localStorage.setItem(KEY, pismo); } catch (e) { /* privatni režim */ } }

    if (prethodno !== pismo) {
      try {
        document.dispatchEvent(new CustomEvent('vinca:pismo', { detail: { pismo: pismo } }));
      } catch (err) {
        var ev = document.createEvent('CustomEvent');
        ev.initCustomEvent('vinca:pismo', true, true, { pismo: pismo });
        document.dispatchEvent(ev);
      }
    }
  }

  /* Za Canvas/Chart.js — DOM MutationObserver ne vidi iscrtani tekst. */
  function prikaži(s) {
    if (s == null) return '';
    s = String(s);
    if (pismo !== 'cyr') return s;
    if (jeStraniJezik()) return s;
    return uĆirilicu(s);
  }

  function start() {
    dopuniIzBaze();

    var sačuvano = null;
    try { sačuvano = localStorage.getItem(KEY); } catch (e) { /* privatni režim */ }

    if (jeStraniJezik()) {
      postavi('lat', false);
    } else {
      postavi(sačuvano || 'cyr', false);
    }

    var prekidač = document.getElementById('pismo');
    if (prekidač) {
      prekidač.addEventListener('click', function (e) {
        if (jeStraniJezik()) return;
        var b = e.target.closest ? e.target.closest('button[data-pismo]') : null;
        if (b) postavi(b.getAttribute('data-pismo'), true);
      });
    }
    /* Novi UI je #lang-select; stari #pismo dugmad ostaju podržani ako postoje. */

    document.addEventListener('vinca:lang', function (e) {
      /* setLang u i18n.js već usklađuje pismo pre/posle događaja. */
      var lang = e.detail && e.detail.lang;
      if (lang && lang !== 'sr' && pismo !== 'lat') postavi('lat', false);
    });

    // Karta, galerija, tabele i detaljni panel se stalno iscrtavaju iznova, a
    // Leaflet sam pravi oblačiće nad markerima. Umesto kačenja na svaku od tih
    // tačaka, posmatra se dodavanje čvorova. Izmena nodeValue ne pokreće
    // childList događaj, pa se posmatrač ne može uhvatiti u petlju sa sobom.
    if (typeof MutationObserver === 'function') {
      new MutationObserver(function (izmene) {
        if (window.__VINCA_MUTE_PISMO) return;
        if (pismo !== 'cyr') return;
        if (jeStraniJezik()) return;
        for (var i = 0; i < izmene.length; i++) {
          var dodati = izmene[i].addedNodes;
          for (var j = 0; j < dodati.length; j++) primeni(dodati[j]);
        }
      }).observe(document.body, { childList: true, subtree: true });
    }
  }

  window.VINCA_PISMO = {
    uĆirilicu: uĆirilicu,
    uLatinicu: uLatinicu,
    prikaži: prikaži,
    tekuće: function () { return pismo; },
    postavi: postavi
  };

  // Skripta stoji na kraju body-ja, iza app.js, pa je prikaz već iscrtan i
  // nema šta da se čeka; DOMContentLoaded je samo mreža za drugačiji redosled.
  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
