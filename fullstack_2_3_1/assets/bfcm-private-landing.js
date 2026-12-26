/**
 * BFCM private landing.
 * ?size=38 → exact. ?size=36-37.5 → plage (liste exacte, pas d’arrondi).
 * Deals après jour J seulement.
 */
(function () {
  'use strict';

  var root = document.querySelector('[data-bfcm-land]');
  if (!root) return;

  var STORAGE_KEY = 'rl_bfcm_size_selection_v2';
  var sizeParam = (root.getAttribute('data-size-param') || 'size').trim();
  var endpoint = (root.getAttribute('data-confirm-endpoint') || '').trim();
  var collectionHandle = root.getAttribute('data-collection') || 'black-friday';
  var unlockAtRaw = (root.getAttribute('data-unlock-at') || '').trim();
  var dealsUnlocked = root.getAttribute('data-deals-unlocked') === '1';
  /* QA: ?bfcm_preview_deals=1 force l’affichage grille sans attendre jour J */
  if (new URLSearchParams(window.location.search).get('bfcm_preview_deals') === '1') {
    dealsUnlocked = true;
  }

  /** 5 plages email → tailles catalogue exactes (jamais arrondies). */
  var SIZE_RANGES = {
    '36-37.5': ['36', '36 2/3', '36.5', '37', '37.5'],
    '38-39.5': ['38', '38 2/3', '38.5', '39', '39 1/3', '39.5'],
    '40-41.5': ['40', '40 2/3', '40.5', '41', '41 1/3', '41.5'],
    '42-43.5': ['42', '42 2/3', '42.5', '43', '43 1/3', '43.5'],
    '44-46': ['44', '44.5', '45', '45 1/3', '45.5', '46']
  };

  var RANGE_LABELS = {
    '36-37.5': '36–37.5',
    '38-39.5': '38–39.5',
    '40-41.5': '40–41.5',
    '42-43.5': '42–43.5',
    '44-46': '44–46'
  };

  var RANGE_KEYS = Object.keys(SIZE_RANGES);

  function formatMoney(cents) {
    var n = Number(cents);
    if (isNaN(n)) return '';
    try {
      return new Intl.NumberFormat(document.documentElement.lang || 'fr-CH', {
        style: 'currency',
        currency: 'CHF'
      }).format(n / 100);
    } catch (e) {
      return 'CHF ' + (n / 100).toFixed(2);
    }
  }

  var cards = root.querySelectorAll('[data-bfcm-card]');
  var emptyEl = root.querySelector('[data-bfcm-empty]');
  var thanksEl = root.querySelector('[data-bfcm-thanks]');
  var thanksSizeEl = root.querySelector('[data-bfcm-thanks-size]');
  var waitEl = root.querySelector('[data-bfcm-wait]');
  var browseEl = root.querySelector('[data-bfcm-browse]');
  var errorEl = root.querySelector('[data-bfcm-error]');
  var sizeNav = root.querySelector('[data-bfcm-size-nav]');
  var selectPrompt = root.querySelector('[data-bfcm-select-prompt]');

  function decodeSize(raw) {
    if (!raw) return '';
    try {
      return decodeURIComponent(String(raw)).replace(/\+/g, ' ').trim();
    } catch (e) {
      return String(raw).trim();
    }
  }

  function normalizeRangeKey(raw) {
    var s = decodeSize(raw);
    if (!s) return '';
    s = s.replace(/–|—/g, '-').replace(/\s+/g, '');
    if (SIZE_RANGES[s]) return s;
    return '';
  }

  function resolveSelection(raw) {
    var key = normalizeRangeKey(raw);
    if (key) {
      return {
        key: key,
        range: key,
        sizes: SIZE_RANGES[key].slice(),
        label: RANGE_LABELS[key] || key,
        isRange: true
      };
    }
    var exact = decodeSize(raw);
    if (!exact) return null;
    return {
      key: exact,
      range: null,
      sizes: [exact],
      label: exact,
      isRange: false
    };
  }

  function readSizeFromUrl() {
    return decodeSize(new URLSearchParams(window.location.search).get(sizeParam) || '');
  }

  function writeSizeToUrl(key) {
    var url = new URL(window.location.href);
    if (key) url.searchParams.set(sizeParam, key);
    else url.searchParams.delete(sizeParam);
    /* keep email / e / utm / _kx / preview */
    window.history.replaceState({}, '', url.pathname + url.search + url.hash);
  }

  function exactMatch(a, b) {
    return String(a) === String(b);
  }

  function sizeInList(got, sizes) {
    return sizes.some(function (s) {
      return exactMatch(got, s);
    });
  }

  function readStored() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      return null;
    }
  }

  function writeStored(payload) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (e) {}
  }

  function showError(msg) {
    if (!errorEl) return;
    if (!msg) {
      errorEl.hidden = true;
      errorEl.textContent = '';
      return;
    }
    errorEl.hidden = false;
    errorEl.textContent = msg;
  }

  function cardSizes(card) {
    return (card.getAttribute('data-sizes') || '')
      .split('|')
      .map(function (s) {
        return s.trim();
      })
      .filter(Boolean);
  }

  function parseSizeMap(card) {
    try {
      return JSON.parse(card.getAttribute('data-size-map') || '{}');
    } catch (e) {
      return {};
    }
  }

  /** Pick cheapest sale variant among exact sizes in range. */
  function pickEntryForSizes(map, sizes) {
    var best = null;
    sizes.forEach(function (s) {
      var entry = map[s];
      if (!entry) return;
      if (!best || Number(entry.price) < Number(best.price)) best = entry;
    });
    return best;
  }

  function syncCardForSizes(card, sizes) {
    var link = card.querySelector('[data-bfcm-product-link]');
    var priceEl = card.querySelector('[data-bfcm-price]');
    var map = parseSizeMap(card);
    var entry = pickEntryForSizes(map, sizes);
    if (!entry || !link) return;
    var base = (card.getAttribute('data-product-url') || link.getAttribute('href') || '').split('?')[0];
    link.setAttribute('href', base + '?variant=' + entry.id);
    link.setAttribute('data-variant-id', String(entry.id));
    if (priceEl) {
      var priceLabel = formatMoney(entry.price);
      var compareLabel = formatMoney(entry.compare);
      if (entry.compare > entry.price && entry.compare > 0) {
        priceEl.innerHTML =
          '<s>' + compareLabel + '</s> <span class="is-sale">' + priceLabel + '</span>';
      } else {
        priceEl.innerHTML = '<span>' + priceLabel + '</span>';
      }
    }
  }

  function filterDeals(sizes) {
    if (!browseEl) return;
    if (!dealsUnlocked) {
      browseEl.hidden = true;
      return;
    }
    var visible = 0;
    cards.forEach(function (card) {
      var ok =
        sizes &&
        sizes.length &&
        cardSizes(card).some(function (s) {
          return sizeInList(s, sizes);
        });
      card.hidden = !ok;
      if (ok) {
        visible += 1;
        syncCardForSizes(card, sizes);
      }
    });
    if (emptyEl) emptyEl.hidden = !(sizes && sizes.length && visible === 0);
    browseEl.hidden = !(sizes && sizes.length);
  }

  function setThanks(sel) {
    var has = !!(sel && sel.key);
    if (thanksEl) thanksEl.hidden = !has;
    if (thanksSizeEl) thanksSizeEl.textContent = has ? sel.label : '';
    if (selectPrompt) selectPrompt.hidden = has;
    if (sizeNav) sizeNav.hidden = has;
    if (waitEl) waitEl.hidden = !(has && !dealsUnlocked);
    if (has) filterDeals(sel.sizes);
    else if (browseEl) browseEl.hidden = true;
  }

  function readEmail() {
    var params = new URLSearchParams(window.location.search);
    var fromUrl = decodeSize(params.get('email') || params.get('e') || '');
    if (fromUrl && fromUrl.indexOf('@') !== -1) return fromUrl;
    var fromDom = (root.getAttribute('data-customer-email') || '').trim();
    return fromDom || '';
  }

  function buildPayload(sel) {
    return {
      size: sel.key,
      size_range: sel.range,
      sizes: sel.sizes,
      label: sel.label,
      email: readEmail() || null,
      collection: collectionHandle,
      locale: document.documentElement.lang || 'fr',
      path: window.location.pathname,
      ts: Date.now()
    };
  }

  /** Klaviyo onsite (profil souvent déjà identifié via _kx email click). */
  function trackKlaviyo(payload) {
    var props = {
      size: payload.size,
      size_range: payload.size_range,
      sizes: payload.sizes,
      label: payload.label,
      collection: payload.collection
    };
    function fire(api) {
      try {
        if (payload.email && api.identify) {
          api.identify({ email: payload.email, bfcm_size: payload.size, bfcm_size_range: payload.size_range });
        }
        if (typeof api.track === 'function') {
          api.track('BFCM Size Selected', props);
          return true;
        }
      } catch (e) {}
      return false;
    }
    if (window.klaviyo && fire(window.klaviyo)) return true;
    if (window._learnq && Array.isArray(window._learnq)) {
      try {
        if (payload.email) window._learnq.push(['identify', { $email: payload.email }]);
        window._learnq.push(['track', 'BFCM Size Selected', props]);
        return true;
      } catch (e) {}
    }
    /* retry when Klaviyo app loads late */
    var tries = 0;
    var timer = setInterval(function () {
      tries += 1;
      if ((window.klaviyo && fire(window.klaviyo)) || tries >= 20) clearInterval(timer);
    }, 500);
    return false;
  }

  function postEndpoint(payload) {
    if (!endpoint) return Promise.resolve({ ok: true, local: true, skipped: true });
    return fetch(endpoint, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
      credentials: 'include',
      body: JSON.stringify(payload)
    })
      .then(function (res) {
        return res
          .json()
          .catch(function () {
            return {};
          })
          .then(function (body) {
            return { res: res, body: body || {} };
          });
      })
      .then(function (_ref) {
        var res = _ref.res;
        var body = _ref.body;
        if (res.status === 403 || body.blocked || body.unsubscribed || body.deleted) {
          showError(
            body.message ||
              root.getAttribute('data-blocked-error') ||
              'Compte non éligible.'
          );
          return { ok: false };
        }
        if (!res.ok || body.ok === false) {
          showError(body.message || root.getAttribute('data-confirm-error') || 'Enregistrement impossible.');
          return { ok: false };
        }
        showError('');
        return { ok: true, server: true };
      })
      .catch(function () {
        showError('');
        return { ok: true, local: true };
      });
  }

  function persistSelection(rawOrKey) {
    var sel = resolveSelection(rawOrKey);
    if (!sel) return Promise.resolve({ ok: false });

    var payload = buildPayload(sel);

    writeStored({
      key: sel.key,
      range: sel.range,
      sizes: sel.sizes,
      label: sel.label,
      email: payload.email,
      at: Date.now(),
      collection: collectionHandle
    });
    setThanks(sel);
    writeSizeToUrl(sel.key);
    filterDeals(sel.sizes);
    root.setAttribute('data-active-key', sel.key);
    root.setAttribute('data-active-sizes', sel.sizes.join('|'));
    root.setAttribute('data-active-label', sel.label);

    trackKlaviyo(payload);
    return postEndpoint(payload);
  }

  function buildSizeChips() {
    if (!sizeNav) return;
    /* Fallback sans ?size= : les 5 plages email (pas 34 boutons). */
    sizeNav.innerHTML = '';
    RANGE_KEYS.forEach(function (key) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'bfcm-land__size-chip';
      btn.setAttribute('data-bfcm-size-chip', key);
      btn.textContent = RANGE_LABELS[key] || key;
      btn.addEventListener('click', function () {
        persistSelection(key);
      });
      sizeNav.appendChild(btn);
    });
  }

  function activeSizes() {
    var raw = root.getAttribute('data-active-sizes') || '';
    return raw.split('|').map(function (s) {
      return s.trim();
    }).filter(Boolean);
  }

  function recheckProduct(handle, variantId) {
    return fetch('/products/' + encodeURIComponent(handle) + '.js', {
      credentials: 'same-origin',
      headers: { Accept: 'application/json' }
    })
      .then(function (r) {
        if (!r.ok) throw new Error('product');
        return r.json();
      })
      .then(function (product) {
        var sizes = activeSizes();
        return (product.variants || []).some(function (v) {
          if (!v.available) return false;
          if (variantId && String(v.id) !== String(variantId)) return false;
          var opts = [v.option1, v.option2, v.option3].filter(Boolean).map(String);
          var sizeOk =
            !sizes.length ||
            opts.some(function (o) {
              return sizeInList(o, sizes);
            });
          if (!sizeOk) return false;
          return (v.compare_at_price || 0) > (v.price || 0);
        });
      });
  }

  root.addEventListener('click', function (e) {
    var link = e.target.closest('[data-bfcm-product-link]');
    if (!link || !dealsUnlocked) return;
    var handle = link.getAttribute('data-handle');
    if (!handle) return;
    e.preventDefault();
    var href = link.getAttribute('href');
    var variantId = link.getAttribute('data-variant-id') || '';
    recheckProduct(handle, variantId)
      .then(function (ok) {
        if (!ok) {
          showError(root.getAttribute('data-stock-error') || 'Plus en stock à cette pointure.');
          return;
        }
        window.location.href = href;
      })
      .catch(function () {
        window.location.href = href;
      });
  });

  buildSizeChips();

  var raw = readSizeFromUrl();
  if (!raw) {
    var stored = readStored();
    if (stored) {
      raw = stored.key || (stored.sizes && stored.sizes[0]) || '';
    }
  }
  if (!raw) {
    raw = (root.getAttribute('data-default-size') || '').trim();
  }

  if (raw) {
    persistSelection(raw);
  } else {
    setThanks(null);
    if (browseEl) browseEl.hidden = true;
    if (waitEl) waitEl.hidden = true;
  }
})();
