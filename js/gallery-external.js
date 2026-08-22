/* Spoljašnji embedi u galeriji — samo zvanični iframe / widget platforme.
 * Ništa se ne skida niti hostuje lokalno. Učitavanje tek kad kartica uđe u
 * vidokrug (IntersectionObserver). Podaci: data/external-media.json */
(function (global) {
  'use strict';

  var DATA_URL = 'data/external-media.json';
  var ROOT_MARGIN = '240px 0px';
  var cache = null;
  var loadPromise = null;
  var observer = null;
  var scriptsLoaded = { pinterest: false, instagram: false };

  function t(key, vars) {
    return global.VINCA_I18N ? global.VINCA_I18N.t(key, vars) : key;
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function detectPlatform(url, declared) {
    if (declared && declared !== 'auto') return declared;
    var u = String(url || '').toLowerCase();
    if (u.indexOf('pinterest.') >= 0 || u.indexOf('pin.it/') >= 0) return 'pinterest';
    if (u.indexOf('instagram.') >= 0) return 'instagram';
    if (u.indexOf('youtube.') >= 0 || u.indexOf('youtu.be/') >= 0) return 'youtube';
    return 'link';
  }

  function pinterestPinId(url) {
    var u = String(url);
    var m = u.match(/\/pin\/(\d+)/i) || u.match(/--(\d{8,})\s*\/?$/i) || u.match(/pin\/(\d+)/i);
    return m ? m[1] : '';
  }

  function youtubeId(url) {
    var u = String(url);
    var m = u.match(/[?&]v=([\w-]{6,})/) ||
      u.match(/youtu\.be\/([\w-]{6,})/) ||
      u.match(/\/embed\/([\w-]{6,})/);
    return m ? m[1] : '';
  }

  function ensureScript(platform) {
    if (platform === 'pinterest' && !scriptsLoaded.pinterest) {
      scriptsLoaded.pinterest = true;
      var s = document.createElement('script');
      s.async = true;
      s.defer = true;
      s.src = 'https://assets.pinterest.com/js/pinit.js';
      s.setAttribute('data-pin-build', 'parse');
      document.body.appendChild(s);
    }
    if (platform === 'instagram' && !scriptsLoaded.instagram) {
      scriptsLoaded.instagram = true;
      var ig = document.createElement('script');
      ig.async = true;
      ig.src = 'https://www.instagram.com/embed.js';
      document.body.appendChild(ig);
    }
  }

  function buildEmbedHtml(item, platform) {
    var url = item.url;
    if (platform === 'pinterest') {
      var pin = pinterestPinId(url);
      if (pin) {
        return '<iframe class="gal-ext-iframe" title="' + esc(item.title || 'Pinterest') + '" ' +
          'src="https://assets.pinterest.com/ext/embed.html?id=' + encodeURIComponent(pin) + '" ' +
          'loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>';
      }
      return '<a class="gal-ext-fallback" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
        esc(t('gal.ext.open_pinterest')) + '</a>';
    }
    if (platform === 'instagram') {
      return '<blockquote class="instagram-media gal-ext-ig" data-instgrm-permalink="' + esc(url) + '" ' +
        'data-instgrm-version="14" style="margin:0;width:100%;min-width:0">' +
        '<a href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' + esc(t('gal.ext.open_instagram')) + '</a>' +
        '</blockquote>';
    }
    if (platform === 'youtube') {
      var vid = youtubeId(url);
      if (vid) {
        return '<iframe class="gal-ext-iframe" title="' + esc(item.title || 'YouTube') + '" ' +
          'src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(vid) + '" ' +
          'loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" ' +
          'referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';
      }
    }
    return '<a class="gal-ext-fallback" href="' + esc(url) + '" target="_blank" rel="noopener noreferrer">' +
      esc(t('gal.ext.open_link')) + '</a>';
  }

  function activateCard(card) {
    if (card.getAttribute('data-ext-loaded') === '1') return;
    card.setAttribute('data-ext-loaded', '1');
    var platform = card.getAttribute('data-platform') || 'link';
    var raw = card.getAttribute('data-item');
    var item;
    try { item = JSON.parse(decodeURIComponent(raw)); } catch (e) { return; }
    var mount = card.querySelector('.gal-ext-mount');
    if (!mount) return;
    mount.innerHTML = buildEmbedHtml(item, platform);
    mount.classList.add('is-live');
    ensureScript(platform);
    if (platform === 'instagram' && global.instgrm && global.instgrm.Embeds) {
      try { global.instgrm.Embeds.process(); } catch (e2) { /* ignore */ }
    }
    if (platform === 'pinterest' && global.PinUtils && typeof global.PinUtils.build === 'function') {
      try { global.PinUtils.build(); } catch (e3) { /* iframe path preferred */ }
    }
  }

  function disconnectObserver() {
    if (observer) {
      observer.disconnect();
      observer = null;
    }
  }

  function observeCards(root) {
    disconnectObserver();
    var cards = root.querySelectorAll('.gal-card.gal-ext[data-ext-lazy="1"]');
    if (!cards.length) return;
    if (!('IntersectionObserver' in global)) {
      cards.forEach(activateCard);
      return;
    }
    observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        activateCard(en.target);
        observer.unobserve(en.target);
      });
    }, { root: null, rootMargin: ROOT_MARGIN, threshold: 0.01 });
    cards.forEach(function (c) { observer.observe(c); });
  }

  function loadData() {
    if (cache) return Promise.resolve(cache);
    if (loadPromise) return loadPromise;
    loadPromise = fetch(DATA_URL, { credentials: 'same-origin' })
      .then(function (r) {
        if (!r.ok) throw new Error('external-media HTTP ' + r.status);
        return r.json();
      })
      .then(function (data) {
        cache = data && Array.isArray(data.items) ? data.items : [];
        return cache;
      })
      .catch(function (err) {
        console.warn('VINCA external gallery', err);
        cache = [];
        return cache;
      });
    return loadPromise;
  }

  function itemTitle(item) {
    var en = global.VINCA_I18N && global.VINCA_I18N.tekući() === 'en';
    if (en && item.titleEn) return item.titleEn;
    return item.title || item.url || '';
  }

  function cultureMeta(code) {
    var META = global.VINCA && global.VINCA.META;
    if (!code || !META || !META.cultures[code]) return null;
    return META.cultures[code];
  }

  function filterItems(items, state) {
    if (!state || !state.culture || !state.culture.size) return items.slice();
    return items.filter(function (it) {
      if (!it.culture) return true;
      return state.culture.has(it.culture);
    });
  }

  function cardHtml(item) {
    var platform = detectPlatform(item.url, item.platform);
    var cu = cultureMeta(item.culture);
    var title = itemTitle(item);
    var tag = cu
      ? '<span class="gal-tag" style="background:' + cu.color + '22;color:' + cu.color + '">' +
          esc(cu.short) + '</span>'
      : '<span class="gal-tag gal-tag-ext">' + esc(platform) + '</span>';
    return '<div class="gal-card gal-ext" data-ext-lazy="1" data-platform="' + esc(platform) + '" ' +
      'data-ext-url="' + esc(item.url) + '" data-item="' + encodeURIComponent(JSON.stringify({
        id: item.id, url: item.url, title: title, platform: platform
      })) + '">' +
      '<div class="gal-ext-mount" aria-busy="true">' +
        '<div class="gal-ext-ph">' +
          '<span class="gal-ext-ph-platform">' + esc(platform) + '</span>' +
          '<span class="gal-ext-ph-hint">' + esc(t('gal.ext.lazy_hint')) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="gal-body">' +
        '<h3 data-lat>' + esc(title) + '</h3>' +
        '<div class="meta">' + esc(t('gal.ext.hosted')) + '</div>' +
        tag +
        '<div class="lic"><span data-lat>' + esc(item.credit || platform) + '</span>' +
          '<br><a class="gal-src" href="' + esc(item.url) + '" target="_blank" rel="noopener noreferrer" data-lat>' +
          esc(t('gal.ext.open_source')) + '</a></div>' +
      '</div></div>';
  }

  function sectionHtml(items) {
    if (!items.length) {
      return '<section class="gal-ext-section" id="gal-external" hidden></section>';
    }
    return '<section class="gal-ext-section" id="gal-external">' +
      '<div class="gal-head gal-ext-head">' +
        '<h2>' + esc(t('gal.ext.title')) + '</h2>' +
        '<span class="count">' + esc(t('gal.ext.count', { n: items.length })) + '</span>' +
      '</div>' +
      '<p class="gal-note">' + esc(t('gal.ext.note')) + '</p>' +
      '<div class="gal-grid gal-ext-grid">' + items.map(cardHtml).join('') + '</div>' +
      '</section>';
  }

  function renderInto(host, state) {
    if (!host) return Promise.resolve();
    return loadData().then(function (items) {
      var filtered = filterItems(items, state);
      var wrap = host.querySelector('#gal-external');
      var html = sectionHtml(filtered);
      if (wrap) {
        wrap.outerHTML = html;
      } else {
        host.insertAdjacentHTML('beforeend', html);
      }
      var section = host.querySelector('#gal-external');
      if (section && !section.hidden) observeCards(section);
    });
  }

  global.VINCA_EXT_GALLERY = {
    render: renderInto,
    load: loadData,
    _activateCard: activateCard
  };
})(typeof window !== 'undefined' ? window : globalThis);
