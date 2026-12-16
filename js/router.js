/* Deljivi URL-ovi: /{page} za ćirilicu (npr. /map), /{lang}/{page} za ostale (npr. /en/statistics) */
(function () {
  var LANGS = {
    'sr-cyr': 1, 'sr-lat': 1,
    en: 1, de: 1, it: 1, fr: 1, ro: 1, bg: 1, hu: 1, ru: 1, zh: 1
  };

  var PAGES = {
    home: { tab: '#tab-home', view: '#view-home' },
    map: { tab: '#tab-map', view: '#view-map' },
    gallery: { tab: '#tab-gallery', view: '#view-gallery' },
    tables: { tab: '#tab-table', view: '#view-table' },
    statistics: { tab: '#tab-stats', view: '#view-stats' },
    methodology: { tab: '#tab-about', view: '#view-about' }
  };

  var DEFAULT_PAGE = 'home';
  var DEFAULT_LANG = 'sr-cyr';
  var cur = { lang: DEFAULT_LANG, page: DEFAULT_PAGE };
  var pageListeners = [];
  var applying = false;

  function normalizeLang(code) {
    if (!code) return null;
    code = String(code).toLowerCase();
    if (code === 'sr') return 'sr-cyr';
    if (LANGS[code]) return code;
    return null;
  }

  /* Srpska ćirilica je podrazumevana i nema prefiks: /, /map, /gallery…
     Ostali jezici: /{lang}/, /{lang}/{page}. Stare /sr-cyr/… adrese se i dalje
     prepoznaju, a writeUrl ih prepisuje u čist oblik. */
  function parse(pathname) {
    var path = String(pathname || '');
    try { path = decodeURIComponent(path); } catch (e) { /* keep raw */ }
    var parts = path.replace(/\/+$/, '').split('/').filter(Boolean);
    if (parts[0] === 'index.html') parts.shift();

    var lang = normalizeLang(parts[0]);
    if (lang) parts.shift();
    else lang = DEFAULT_LANG;
    var seg = parts[0] && String(parts[0]).replace(/\.html$/, '');
    if (seg === 'index') seg = '';

    var page = null;
    if (!seg) page = DEFAULT_PAGE;
    else if (PAGES[seg]) page = seg;

    return {
      lang: lang,
      page: page,
      valid: !!page
    };
  }

  function build(lang, page) {
    lang = normalizeLang(lang) || DEFAULT_LANG;
    page = PAGES[page] ? page : DEFAULT_PAGE;
    /* Početna je koren jezika: / i /en/, ne /home i /en/home. */
    var tail = page === 'home' ? '' : page;
    return lang === DEFAULT_LANG ? '/' + tail : '/' + lang + '/' + tail;
  }

  function defaultLang() {
    if (window.VINCA_I18N && typeof window.VINCA_I18N.localeCode === 'function') {
      return normalizeLang(window.VINCA_I18N.localeCode()) || DEFAULT_LANG;
    }
    try {
      var saved = localStorage.getItem('vinca.lang');
      if (saved === 'sr') {
        var p = null;
        try { p = localStorage.getItem('vinca.pismo'); } catch (e2) { /* private */ }
        return p === 'lat' ? 'sr-lat' : 'sr-cyr';
      }
      if (LANGS[saved]) return saved;
    } catch (e) { /* private */ }
    return DEFAULT_LANG;
  }

  function updateTabHrefs() {
    Object.keys(PAGES).forEach(function (page) {
      var el = document.querySelector(PAGES[page].tab);
      if (el && el.tagName === 'A') el.setAttribute('href', build(cur.lang, page));
    });
    var home = document.getElementById('brand-home');
    if (home) home.setAttribute('href', build(cur.lang, DEFAULT_PAGE));
  }

  function notifyPage(page) {
    for (var i = 0; i < pageListeners.length; i++) {
      try { pageListeners[i](page); } catch (err) {
        console.warn('VINCA_ROUTER', err);
      }
    }
  }

  function writeUrl(lang, page, replace, keepQuery) {
    var path = build(lang, page);
    /* Pri učitavanju zadrži ?upit i #sidro (utm, #faq…). */
    var url = keepQuery ? path + location.search + location.hash : path;
    var state = { lang: lang, page: page };
    if (location.pathname === path) {
      try { history.replaceState(state, '', url); } catch (e) { /* ignore */ }
      return;
    }
    try {
      if (replace) history.replaceState(state, '', url);
      else history.pushState(state, '', url);
    } catch (e2) { /* ignore */ }
  }

  function apply(lang, page, opts) {
    opts = opts || {};
    lang = normalizeLang(lang) || DEFAULT_LANG;
    page = PAGES[page] ? page : DEFAULT_PAGE;

    var langChanged = lang !== cur.lang;
    var pageChanged = page !== cur.page;
    cur = { lang: lang, page: page };

    applying = true;
    try {
      if (langChanged && window.VINCA_I18N &&
          typeof window.VINCA_I18N.setLocale === 'function') {
        window.VINCA_I18N.setLocale(lang, opts.persist !== false);
      }
      updateTabHrefs();
      if (!opts.skipUrl) writeUrl(lang, page, !!opts.replace, !!opts.keepQuery);
      if (pageChanged || opts.forcePage) notifyPage(page);
    } finally {
      applying = false;
    }

    return cur;
  }

  function navigate(lang, page, opts) {
    opts = opts || {};
    return apply(lang || cur.lang, page || cur.page, opts);
  }

  function setPage(page, opts) {
    opts = opts || {};
    return apply(cur.lang, page, {
      replace: !!opts.replace,
      persist: false,
      forcePage: true
    });
  }

  function syncLangFromI18n(e) {
    if (applying || !window.VINCA_I18N) return;
    var code = normalizeLang(window.VINCA_I18N.localeCode());
    if (!code || code === cur.lang) {
      updateTabHrefs();
      return;
    }
    cur.lang = code;
    updateTabHrefs();
    /* i18n šalje vinca:lang pre nego što postavi pismo, pa srpski posle
       stranog jezika stigne kao sr-lat, a ćirilica tek uz vinca:pismo.
       Taj drugi korak zamenjuje adresu umesto da doda još jedan unos. */
    writeUrl(cur.lang, cur.page, !!(e && e.type === 'vinca:pismo'));
  }

  function start() {
    var parsed = parse(location.pathname);
    var lang = parsed.lang || defaultLang();
    var page = parsed.page || DEFAULT_PAGE;
    apply(lang, page, {
      replace: true,
      keepQuery: true,
      persist: !!parsed.lang,
      forcePage: true
    });

    window.addEventListener('popstate', function () {
      var p = parse(location.pathname);
      apply(p.lang || defaultLang(), p.page || DEFAULT_PAGE, {
        replace: true,
        persist: !!p.lang,
        skipUrl: true,
        forcePage: true
      });
      writeUrl(cur.lang, cur.page, true, true);
    });

    document.addEventListener('vinca:lang', syncLangFromI18n);
    document.addEventListener('vinca:pismo', syncLangFromI18n);
  }

  window.VINCA_ROUTER = {
    PAGES: PAGES,
    LANGS: LANGS,
    parse: parse,
    build: build,
    navigate: navigate,
    setPage: setPage,
    current: function () { return { lang: cur.lang, page: cur.page }; },
    onPage: function (fn) {
      if (typeof fn === 'function') pageListeners.push(fn);
    },
    updateTabHrefs: updateTabHrefs,
    start: start
  };

  if (document.body) start();
  else document.addEventListener('DOMContentLoaded', start);
})();
