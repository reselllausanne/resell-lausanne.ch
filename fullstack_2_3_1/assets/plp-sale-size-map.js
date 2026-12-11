/**
 * Sale/BFCM PLP: collection-wide Size offer counts + gated grid fill.
 *
 * Visibility rule: chip shown/clickable IFF map[size] > 0
 * (available variant + Size/Taille + 48h or compare-at). No EU 36–46 hardcode.
 * Counts: ?view=plp-sale-size-map. Creates chips for map keys missing from facets.
 * Fill: ?view=plp-sale-size-cards. Short-circuit: window.__plpSaleSize.fastFill().
 */
(function () {
  const MAX_MAP_PAGES = 20;
  const MAX_CARD_PAGES = 12;
  const CARDS_VIEW = 'plp-sale-size-cards';

  let cachedSizes = null;
  let catalogSlots = null; // [{sizes: string[], html: string, path: string}]
  let catalogPromise = null;
  let fillAbort = null;
  let fillSeq = 0;

  function rootEl() {
    return document.querySelector('[data-plp-sale-collection="true"]');
  }

  function countHits(raw) {
    const out = Object.create(null);
    if (!raw || typeof raw !== 'string') return out;
    const parts = raw.split(',');
    for (let i = 0; i < parts.length; i++) {
      const key = parts[i].trim();
      if (!key) continue;
      out[key] = (out[key] || 0) + 1;
    }
    return out;
  }

  function mergeMaps(a, b) {
    const out = Object.create(null);
    for (const k in a) out[k] = a[k];
    for (const k in b) out[k] = (out[k] || 0) + b[k];
    return out;
  }

  function isSizeParamKey(key) {
    const k = String(key).toLowerCase();
    return (
      k.includes('option.size') ||
      k.includes('option.taille') ||
      k.endsWith('.size') ||
      k.endsWith('.taille') ||
      k === 'plp_size' ||
      k === 'plp_sizes'
    );
  }

  function stripSizeParams(params) {
    const next = new URLSearchParams(params);
    const drop = [];
    next.forEach((_, key) => {
      if (isSizeParamKey(key)) drop.push(key);
    });
    drop.forEach((k) => next.delete(k));
    next.delete('page');
    next.delete('view');
    next.delete('section_id');
    return next;
  }

  function baseCollectionUrl(root) {
    return root.getAttribute('data-plp-collection-url') || window.location.pathname;
  }

  function mapUrl(root, page) {
    const view = root.getAttribute('data-plp-sale-size-map-view') || 'plp-sale-size-map';
    const params = stripSizeParams(new URLSearchParams(window.location.search));
    params.set('view', view);
    if (page > 1) params.set('page', String(page));
    const qs = params.toString();
    return `${baseCollectionUrl(root)}?${qs}`;
  }

  function cardsUrl(root, page) {
    // Always unfiltered Size facet — Shopify filter.v.option.size misses "Taille".
    // Client filters offer sizes from data-plp-offer-sizes after catalog cache.
    const view = root.getAttribute('data-plp-sale-size-cards-view') || CARDS_VIEW;
    const params = stripSizeParams(new URLSearchParams(window.location.search));
    params.set('view', view);
    if (page > 1) params.set('page', String(page));
    return `${baseCollectionUrl(root)}?${params.toString()}`;
  }

  async function fetchMapPage(root, page, signal) {
    const res = await fetch(mapUrl(root, page), {
      credentials: 'same-origin',
      headers: { Accept: 'application/json, text/plain, */*' },
      signal,
    });
    if (!res.ok) throw new Error(`sale-size-map ${res.status}`);
    const text = (await res.text()).trim();
    const start = text.indexOf('{');
    const end = text.lastIndexOf('}');
    if (start < 0 || end <= start) throw new Error('sale-size-map parse');
    return JSON.parse(text.slice(start, end + 1));
  }

  async function loadFullMap(root, signal) {
    let merged = Object.create(null);
    let qualifying = 0;
    let collectionCount = Number(root.getAttribute('data-plp-collection-count') || 0);
    const first = await fetchMapPage(root, 1, signal);
    const pages = Math.min(Number(first.pages) || 1, MAX_MAP_PAGES);
    collectionCount = Number(first.collection_count) || collectionCount;
    qualifying += Number(first.qualifying) || 0;
    merged = mergeMaps(merged, countHits(first.hits || first.map || ''));
    const jobs = [];
    for (let p = 2; p <= pages; p++) jobs.push(fetchMapPage(root, p, signal));
    if (jobs.length) {
      const rest = await Promise.all(jobs);
      for (const row of rest) {
        qualifying += Number(row.qualifying) || 0;
        merged = mergeMaps(merged, countHits(row.hits || row.map || ''));
      }
    }
    return { sizes: merged, qualifying, collectionCount, pages };
  }

  function parseCardsDoc(text) {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = (text || '').trim();
    const root = wrapper.querySelector('[data-plp-sale-cards-root]') || wrapper;
    const metaEl = wrapper.querySelector('[data-plp-sale-cards-meta]');
    let meta = null;
    if (metaEl) {
      try {
        meta = JSON.parse(metaEl.textContent || '{}');
      } catch (_) {
        meta = null;
      }
    }
    const slots = Array.from(root.querySelectorAll('[data-plp-card-slot]'));
    return { meta, slots };
  }

  function slotRecord(slot) {
    const sizes = offerSizesList(slot);
    const path = cardPath(slot);
    return {
      sizes,
      path,
      html: slot.outerHTML,
    };
  }

  async function fetchCardsPage(root, page, signal) {
    const res = await fetch(cardsUrl(root, page), {
      credentials: 'same-origin',
      headers: { Accept: 'text/html' },
      signal,
    });
    if (!res.ok) throw new Error(`sale-size-cards ${res.status}`);
    return parseCardsDoc(await res.text());
  }

  async function loadCatalog(root, signal) {
    const first = await fetchCardsPage(root, 1, signal);
    const pages = Math.min(Number(first.meta?.pages) || 1, MAX_CARD_PAGES);
    const records = first.slots.map(slotRecord);
    if (pages > 1) {
      const jobs = [];
      for (let p = 2; p <= pages; p++) {
        jobs.push(fetchCardsPage(root, p, signal));
      }
      const rest = await Promise.all(jobs);
      for (const page of rest) {
        for (const slot of page.slots) records.push(slotRecord(slot));
      }
    }
    // Dedupe by path
    const seen = new Set();
    const out = [];
    for (const row of records) {
      if (row.path && seen.has(row.path)) continue;
      if (row.path) seen.add(row.path);
      out.push(row);
    }
    return out;
  }

  function ensureCatalog(root, signal) {
    if (catalogSlots) return Promise.resolve(catalogSlots);
    if (catalogPromise) return catalogPromise;
    catalogPromise = loadCatalog(root, signal)
      .then((slots) => {
        catalogSlots = slots;
        root.setAttribute('data-plp-sale-catalog-ready', 'true');
        root.setAttribute('data-plp-sale-catalog-count', String(slots.length));
        return slots;
      })
      .catch((err) => {
        catalogPromise = null;
        throw err;
      });
    return catalogPromise;
  }

  function lookupCount(sizes, value, label) {
    if (!sizes) return null;
    if (value != null && sizes[value] != null) return sizes[value];
    if (label != null && sizes[label] != null) return sizes[label];
    const v = value != null ? String(value) : '';
    const l = label != null ? String(label) : '';
    for (const k in sizes) {
      if (k === v || k === l) return sizes[k];
    }
    return null;
  }

  /** Mirror liquid plp-size-bucket junk rules (non-numeric / Bébé / Default…). */
  function isJunkSizeLabel(label) {
    const raw = String(label || '').trim();
    if (!raw) return true;
    const lc = raw.toLowerCase();
    if (
      lc === 'm' ||
      lc === 's' ||
      lc === 'l' ||
      lc === 'xl' ||
      lc === 'xxl' ||
      lc === 'xs' ||
      lc === 'os' ||
      lc === 'one size' ||
      lc === 'onesize' ||
      lc === 'unique' ||
      lc === 'taille unique' ||
      lc === 'default' ||
      lc === 'default title' ||
      lc === 'default size' ||
      lc === 'title'
    ) {
      return true;
    }
    if (
      lc.includes('bébé') ||
      lc.includes('bebe') ||
      lc.includes('baby') ||
      lc.includes('vetement') ||
      lc.includes('vêtement') ||
      lc.includes('clothing')
    ) {
      return true;
    }
    let normalized = raw
      .replace(/⅔/g, ' 2/3')
      .replace(/⅓/g, ' 1/3')
      .replace(/½/g, ' 1/2')
      .replace(/ 2\/3/g, '.666')
      .replace(/ 1\/3/g, '.333')
      .replace(/ 1\/2/g, '.5')
      .replace(/2\/3/g, '.666')
      .replace(/1\/3/g, '.333')
      .replace(/1\/2/g, '.5')
      .replace(/,/g, '.')
      .trim();
    if (!/^[1-9]/.test(normalized)) return true;
    const digitJunk = normalized.replace(/[0-9.\s]/g, '');
    return digitJunk.length > 0;
  }

  function setChipHidden(el, hide) {
    if (!el) return;
    if (hide) {
      el.hidden = true;
      el.setAttribute('hidden', '');
    } else {
      el.hidden = false;
      el.removeAttribute('hidden');
    }
  }

  function sizeSortKey(label) {
    const raw = String(label || '').trim();
    if (!raw) return Number.POSITIVE_INFINITY;
    let normalized = raw
      .replace(/⅔/g, ' 2/3')
      .replace(/⅓/g, ' 1/3')
      .replace(/½/g, ' 1/2')
      .replace(/ 2\/3/g, '.666')
      .replace(/ 1\/3/g, '.333')
      .replace(/ 1\/2/g, '.5')
      .replace(/2\/3/g, '.666')
      .replace(/1\/3/g, '.333')
      .replace(/1\/2/g, '.5')
      .replace(/,/g, '.')
      .trim();
    const n = parseFloat(normalized);
    return Number.isFinite(n) ? n : Number.POSITIVE_INFINITY;
  }

  function sortFilterListSizeRows(root) {
    const direct = Array.from(root.children).filter((el) => {
      if (el.matches?.('[data-plp-size-more]')) return false;
      if (el.hasAttribute?.('data-plp-sale-size-pending')) return false;
      return el.matches?.('label.checkbox, .checkbox');
    });
    direct.sort((a, b) => {
      const ia = a.querySelector?.('input');
      const ib = b.querySelector?.('input');
      const la = ia?.getAttribute('data-plp-size-label') || ia?.value || '';
      const lb = ib?.getAttribute('data-plp-size-label') || ib?.value || '';
      return sizeSortKey(la) - sizeSortKey(lb);
    });
    direct.forEach((el) => root.appendChild(el));
  }

  function sortRailChips(mainList) {
    const chips = Array.from(mainList.querySelectorAll(':scope > [data-plp-size-chip]'));
    chips.sort((a, b) => {
      const la = a.getAttribute('data-size-label') || a.getAttribute('data-size-value') || '';
      const lb = b.getAttribute('data-size-label') || b.getAttribute('data-size-value') || '';
      return sizeSortKey(la) - sizeSortKey(lb);
    });
    chips.forEach((chip) => mainList.appendChild(chip));
  }

  /** Sorted map keys with count > 0 (junk excluded). Visibility source of truth. */
  function offerKeysFromMap(sizes) {
    const keys = [];
    for (const k in sizes) {
      if (!Object.prototype.hasOwnProperty.call(sizes, k)) continue;
      const n = Number(sizes[k]) || 0;
      if (n <= 0) continue;
      if (isJunkSizeLabel(k)) continue;
      keys.push(k);
    }
    keys.sort((a, b) => sizeSortKey(a) - sizeSortKey(b));
    return keys;
  }

  function findSaleRow(root, sizeKey) {
    const inputs = root.querySelectorAll('input[type="checkbox"]');
    for (let i = 0; i < inputs.length; i++) {
      const input = inputs[i];
      const value = input.getAttribute('data-plp-size-value') || input.value;
      const label = input.getAttribute('data-plp-size-label') || value;
      if (value === sizeKey || label === sizeKey) {
        return input.closest('label.checkbox') || input.parentElement;
      }
    }
    return null;
  }

  function findSaleChip(root, sizeKey) {
    const chips = root.querySelectorAll('[data-plp-size-chip]');
    for (let i = 0; i < chips.length; i++) {
      const chip = chips[i];
      const value = chip.getAttribute('data-size-value');
      const label = chip.getAttribute('data-size-label') || value;
      if (value === sizeKey || label === sizeKey) return chip;
    }
    return null;
  }

  function setFilterCountLabel(input, label, n, checked) {
    const labelEl = input.closest('label');
    if (!labelEl) return;
    const span = labelEl.querySelector(':scope > span') || labelEl.querySelector('span:last-child');
    if (!span) return;
    const base = String(label || input.value || '').trim();
    const textNodes = Array.from(span.childNodes).filter((node) => node.nodeType === Node.TEXT_NODE);
    const target = textNodes[textNodes.length - 1];
    if (n > 0 || checked) {
      if (target) {
        const raw = target.textContent || '';
        target.textContent = /\(\s*\d+\s*\)/.test(raw)
          ? raw.replace(/\(\s*\d+\s*\)/, `(${n})`)
          : ` ${base} (${n})`;
      } else {
        span.appendChild(document.createTextNode(` ${base} (${n})`));
      }
    } else if (target && /\(\s*\d+\s*\)/.test(target.textContent || '')) {
      target.textContent = (target.textContent || '').replace(/\(\s*\d+\s*\)/, '').trim();
    }
  }

  function createSaleFilterChip(sizeKey, count, paramName, checked) {
    const id = `Filter-sale-map-${paramName.replace(/[^\w-]+/g, '-')}-${String(sizeKey).replace(/[^\w.-]+/g, '-')}`;
    const label = document.createElement('label');
    label.className = 'checkbox';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.name = paramName;
    input.value = sizeKey;
    input.id = id;
    input.checked = Boolean(checked);
    input.setAttribute('data-plp-size-value', sizeKey);
    input.setAttribute('data-plp-size-label', sizeKey);
    // visibility = offer map > 0, no EU range hardcode
    input.setAttribute('data-plp-size-bucket', 'offer');
    input.setAttribute('data-plp-sale-size', 'true');
    const span = document.createElement('span');
    span.textContent = count > 0 ? ` ${sizeKey} (${count})` : ` ${sizeKey}`;
    label.appendChild(input);
    label.appendChild(span);
    return label;
  }

  function createSaleRailChip(sizeKey, count, active) {
    const li = document.createElement('li');
    li.setAttribute('data-plp-size-chip', '');
    li.setAttribute('data-size-value', sizeKey);
    li.setAttribute('data-size-label', sizeKey);
    // visibility = offer map > 0, no EU range hardcode
    li.setAttribute('data-plp-size-bucket', 'offer');
    li.setAttribute('data-plp-sale-size', 'true');
    const a = document.createElement('a');
    a.className = `plp-size-rail__chip${active ? ' is-active' : ''}`;
    a.href = toggleSizeUrl(sizeKey);
    a.setAttribute('aria-pressed', active ? 'true' : 'false');
    a.appendChild(document.createTextNode(sizeKey));
    const countEl = document.createElement('span');
    countEl.className = 'plp-size-rail__count';
    countEl.setAttribute('data-plp-size-count', '');
    if (count > 0) {
      countEl.textContent = `(${count})`;
    } else {
      countEl.hidden = true;
      countEl.setAttribute('hidden', '');
    }
    a.appendChild(countEl);
    li.appendChild(a);
    return li;
  }

  function clearSalePending() {
    document.querySelectorAll('[data-plp-sale-size-pending]').forEach((el) => el.remove());
    document.querySelectorAll('[data-plp-sale-map-pending]').forEach((el) => {
      el.removeAttribute('data-plp-sale-map-pending');
    });
  }

  /**
   * Sale hydrate: ONLY render/show sizes where map[size] > 0.
   * Create chips from map when Shopify facet missing a size that has offers.
   * Hide everything else (incl. former “core” with 0 offers). No Voir plus.
   */
  function hydrateSaleFromMap(sizes) {
    if (!sizes) return;
    clearSalePending();

    const keys = offerKeysFromMap(sizes);
    const active = new Set(activeSizeValues());
    const keySet = new Set(keys);

    document.querySelectorAll('[data-plp-sale-size-list]').forEach((root) => {
      // Strip Voir plus from sale path entirely.
      root.querySelectorAll('[data-plp-size-more]').forEach((el) => el.remove());

      const paramName =
        root.getAttribute('data-plp-size-param') ||
        root.querySelector('input[type="checkbox"][name]')?.name ||
        defaultSizeParamName();

      // Hide every existing row first; unhide/create from map (+ keep active).
      root.querySelectorAll('label.checkbox, .checkbox').forEach((row) => {
        const input = row.querySelector('input[type="checkbox"]');
        if (!input) return;
        const value = input.getAttribute('data-plp-size-value') || input.value;
        const label = input.getAttribute('data-plp-size-label') || value;
        const junk = isJunkSizeLabel(label);
        const n = lookupCount(sizes, value, label);
        const hasOffer = n != null && n > 0;
        const keep = (hasOffer && !junk) || input.checked || active.has(value) || active.has(label);
        setChipHidden(row, !keep);
        if (keep) {
          input.setAttribute('data-plp-size-bucket', 'offer');
          input.setAttribute('data-plp-sale-size', 'true');
          setFilterCountLabel(input, label, n == null ? 0 : n, input.checked);
        }
      });

      keys.forEach((key) => {
        let row = findSaleRow(root, key);
        if (!row) {
          row = createSaleFilterChip(key, sizes[key], paramName, active.has(key));
          root.appendChild(row);
        } else {
          setChipHidden(row, false);
          const input = row.querySelector('input[type="checkbox"]');
          if (input) {
            input.setAttribute('data-plp-size-bucket', 'offer');
            input.setAttribute('data-plp-sale-size', 'true');
            setFilterCountLabel(input, key, sizes[key], input.checked || active.has(key));
          }
        }
      });

      sortFilterListSizeRows(root);
    });

    document.querySelectorAll('[data-plp-sale-size-rail]').forEach((root) => {
      root.querySelectorAll('[data-plp-size-more]').forEach((el) => el.remove());
      const mainList =
        root.querySelector(':scope > .plp-size-rail__list:not(.plp-size-rail__list--more)') ||
        root.querySelector('.plp-size-rail__list');
      if (!mainList) return;

      mainList.querySelectorAll(':scope > [data-plp-size-chip]').forEach((chip) => {
        const value = chip.getAttribute('data-size-value');
        const label = chip.getAttribute('data-size-label') || value;
        const junk = isJunkSizeLabel(label);
        const n = lookupCount(sizes, value, label);
        const hasOffer = n != null && n > 0;
        const keep = (hasOffer && !junk) || active.has(value) || active.has(label);
        setChipHidden(chip, !keep);
        if (keep) {
          chip.setAttribute('data-plp-size-bucket', 'offer');
          chip.setAttribute('data-plp-sale-size', 'true');
          const countEl = chip.querySelector('[data-plp-size-count]');
          if (countEl) {
            const showN = n == null ? 0 : n;
            if (showN > 0 || active.has(value)) {
              countEl.textContent = `(${showN})`;
              countEl.hidden = false;
              countEl.removeAttribute('hidden');
            } else {
              countEl.textContent = '';
              countEl.hidden = true;
              countEl.setAttribute('hidden', '');
            }
          }
        }
      });

      keys.forEach((key) => {
        let chip = findSaleChip(mainList, key);
        if (!chip) {
          chip = createSaleRailChip(key, sizes[key], active.has(key));
          mainList.appendChild(chip);
        } else {
          setChipHidden(chip, false);
          chip.setAttribute('data-plp-size-bucket', 'offer');
          chip.setAttribute('data-plp-sale-size', 'true');
          const countEl = chip.querySelector('[data-plp-size-count]');
          if (countEl) {
            countEl.textContent = `(${sizes[key]})`;
            countEl.hidden = false;
            countEl.removeAttribute('hidden');
          }
          const a = chip.querySelector('a');
          if (a) {
            a.href = toggleSizeUrl(key, a.getAttribute('href'));
            a.classList.toggle('is-active', active.has(key));
            a.setAttribute('aria-pressed', active.has(key) ? 'true' : 'false');
          }
        }
      });

      // Drop non-offer chips that aren't active (former core zeros).
      mainList.querySelectorAll(':scope > [data-plp-size-chip]').forEach((chip) => {
        const value = chip.getAttribute('data-size-value');
        const label = chip.getAttribute('data-size-label') || value;
        if (keySet.has(value) || keySet.has(label) || active.has(value) || active.has(label)) return;
        setChipHidden(chip, true);
      });

      sortRailChips(mainList);
    });
  }

  function activeSizeValues() {
    const values = [];
    const push = (v) => {
      if (v && !values.includes(v)) values.push(String(v));
    };

    document.querySelectorAll('.filter-list--size input[type="checkbox"]:checked').forEach((input) => {
      push(input.getAttribute('data-plp-size-value') || input.value);
    });
    document.querySelectorAll('[data-plp-size-chip]').forEach((chip) => {
      const on =
        chip.classList.contains('is-active') ||
        chip.querySelector('.is-active, [aria-pressed="true"], a.is-active');
      if (on) push(chip.getAttribute('data-size-value'));
    });

    const params = new URLSearchParams(window.location.search);
    params.forEach((val, key) => {
      const k = String(key).toLowerCase();
      if (k.includes('option.size') || k.includes('option.taille') || k === 'plp_size') {
        push(val);
      }
    });
    return values;
  }

  function updateResultCount(sizes, qualifying, collectionCount) {
    const el = document.querySelector('[data-commerce-result-count]');
    if (!el) return;
    const active = activeSizeValues();
    let n;
    if (active.length) {
      if (active.length === 1) {
        n = lookupCount(sizes, active[0], active[0]);
        if (n == null) return;
      } else {
        n = 0;
        active.forEach((v) => {
          const c = lookupCount(sizes, v, v);
          if (c != null) n += c;
        });
      }
    } else {
      n = collectionCount || qualifying;
    }
    if (n == null || !Number.isFinite(n)) return;
    el.setAttribute('data-plp-result-count-value', String(n));
    const raw = el.textContent || '';
    if (/\d+/.test(raw)) {
      el.textContent = raw.replace(/\d+/, String(n));
    }
  }

  function hydrateChips(sizes) {
    // visibility = offer map > 0, no EU range hardcode
    hydrateSaleFromMap(sizes);
  }

  function defaultSizeParamName(hintHref) {
    try {
      if (hintHref) {
        const u = new URL(hintHref, window.location.origin);
        let found = '';
        u.searchParams.forEach((_, key) => {
          if (!found && isSizeParamKey(key)) found = key;
        });
        if (found) return found;
      }
    } catch (_) {
      /* ignore */
    }
    const input = document.querySelector('.filter-list--size input[type="checkbox"][name]');
    if (input?.name) return input.name;
    return 'filter.v.option.size';
  }

  /**
   * Build add/remove URL for one size value from current location.
   * Ignores stale liquid href after fast-path (href stays url_to_add while active).
   */
  function toggleSizeUrl(sizeValue, hintHref) {
    const value = String(sizeValue || '').trim();
    if (!value) return hintHref || window.location.pathname;

    const url = new URL(window.location.href);
    const paramName = defaultSizeParamName(hintHref);
    let removing = false;
    url.searchParams.forEach((val, key) => {
      if (isSizeParamKey(key) && String(val) === value) removing = true;
    });

    const next = new URLSearchParams();
    url.searchParams.forEach((val, key) => {
      if (key === 'page' || key === 'view' || key === 'section_id') return;
      if (removing && isSizeParamKey(key) && String(val) === value) return;
      next.append(key, val);
    });
    if (!removing) next.append(paramName, value);

    const qs = next.toString();
    return `${url.pathname}${qs ? `?${qs}` : ''}`;
  }

  function sizesFromUrl() {
    const fromUrl = [];
    const params = new URLSearchParams(window.location.search);
    params.forEach((val, key) => {
      const k = String(key).toLowerCase();
      if (k.includes('option.size') || k.includes('option.taille') || k === 'plp_size') {
        if (val && !fromUrl.includes(val)) fromUrl.push(String(val));
      }
    });
    return fromUrl;
  }

  function syncSizeRailFromUrl() {
    // URL only — never fall back to stale is-active after toggle-off.
    const active = new Set(sizesFromUrl());

    document.querySelectorAll('[data-plp-size-chip]').forEach((chip) => {
      const value = chip.getAttribute('data-size-value');
      const on = active.has(value);
      chip.classList.toggle('is-active', on);
      chip.querySelectorAll('a').forEach((a) => {
        a.classList.toggle('is-active', on);
        a.setAttribute('aria-pressed', on ? 'true' : 'false');
        // Keep href toggleable after fast-path (liquid href goes stale).
        const toggled = toggleSizeUrl(value, a.getAttribute('href'));
        if (toggled) a.setAttribute('href', toggled);
      });
    });
    document.querySelectorAll('.filter-list--size input[type="checkbox"]').forEach((input) => {
      const value = input.getAttribute('data-plp-size-value') || input.value;
      input.checked = active.has(value);
    });
  }

  function cardPath(node) {
    if (!node) return '';
    const host = node.matches?.('product-card, [data-product-url]')
      ? node
      : node.querySelector?.('product-card, [data-product-url]');
    const url =
      host?.getAttribute?.('data-product-url') ||
      node.getAttribute?.('data-product-handle') ||
      node.querySelector?.('a[href*="/products/"]')?.getAttribute('href') ||
      '';
    if (!url) return '';
    if (!url.includes('/')) return `/products/${url}`;
    try {
      return new URL(url, window.location.origin).pathname;
    } catch (_) {
      return url.split('?')[0];
    }
  }

  function offerSizesList(slot) {
    const raw = slot.getAttribute?.('data-plp-offer-sizes') || slot.sizes?.join?.(',') || '';
    if (Array.isArray(slot.sizes)) return slot.sizes;
    return String(raw)
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function slotMatchesSize(sizes, active) {
    if (!sizes || !sizes.length) return false;
    return active.some((size) => sizes.includes(size));
  }

  function targetCount(sizesMap, active) {
    if (!active.length) return null;
    if (active.length === 1) return lookupCount(sizesMap, active[0], active[0]);
    let n = 0;
    let any = false;
    active.forEach((v) => {
      const c = lookupCount(sizesMap, v, v);
      if (c != null) {
        n += c;
        any = true;
      }
    });
    return any ? n : null;
  }

  function paintGrid(grid, htmlList) {
    const frag = document.createDocumentFragment();
    const tmp = document.createElement('div');
    for (let i = 0; i < htmlList.length; i++) {
      tmp.innerHTML = htmlList[i];
      const node = tmp.firstElementChild;
      if (node) frag.appendChild(node);
    }
    grid.replaceChildren(frag);
  }

  function afterFill(root, grid, matchedCount, sizesMap) {
    if (matchedCount === 0) {
      // keep empty recovery if present
    } else {
      grid.querySelectorAll('.plp-empty-filter-recovery, [data-plp-empty], .main-collection__empty').forEach((el) => {
        el.remove();
      });
    }

    const wrap = grid.closest('[data-ref="main-collection-products"]');
    wrap?.querySelectorAll('.pagination').forEach((el) => {
      el.hidden = true;
      el.setAttribute('hidden', '');
    });

    updateResultCount(sizesMap || cachedSizes, 0, Number(root.getAttribute('data-plp-collection-count') || 0));
    root.setAttribute('data-plp-sale-filled', String(matchedCount));
    root.setAttribute('data-plp-sale-gate', 'true');
  }

  async function fillFromCatalog(root, grid, active, sizesMap, signal) {
    const slots = await ensureCatalog(root, signal);
    const target = targetCount(sizesMap || cachedSizes, active);
    const htmlList = [];
    for (let i = 0; i < slots.length; i++) {
      const row = slots[i];
      if (!slotMatchesSize(row.sizes, active)) continue;
      htmlList.push(row.html);
      if (target != null && htmlList.length >= target) break;
    }
    paintGrid(grid, htmlList);
    afterFill(root, grid, htmlList.length, sizesMap);
    return htmlList.length;
  }

  async function fillGatedGrid(root, sizesMap, signal) {
    const active = activeSizeValues();
    if (!active.length) return;

    root.setAttribute('data-plp-sale-gate', 'true');
    const grid = document.querySelector('[data-ref="main-collection-grid"]');
    if (!grid) return;

    grid.setAttribute('data-plp-sale-filling', 'true');
    try {
      // One (parallel) compact cards catalog @250/page, then in-memory size filter.
      await fillFromCatalog(root, grid, active, sizesMap, signal);
    } finally {
      grid.removeAttribute('data-plp-sale-filling');
    }
  }

  async function run(opts = {}) {
    const root = rootEl();
    if (!root) return;
    const seq = ++fillSeq;
    fillAbort?.abort();
    fillAbort = new AbortController();
    const { signal } = fillAbort;

    // Invalidate catalog when non-size filters change (brand/gender).
    if (opts.resetCatalog) {
      catalogSlots = null;
      catalogPromise = null;
      root.removeAttribute('data-plp-sale-catalog-ready');
    }

    try {
      if (!cachedSizes || opts.refreshMap) {
        const mapJob = loadFullMap(root, signal);
        // Prefetch compact cards catalog in parallel with map (one 250-page usually).
        const catJob = ensureCatalog(root, signal).catch((err) => {
          if (err?.name !== 'AbortError') console.warn('[plp-sale-size-cards]', err);
          return null;
        });
        const data = await mapJob;
        if (seq !== fillSeq) return;
        cachedSizes = data.sizes;
        hydrateChips(data.sizes);
        updateResultCount(data.sizes, data.qualifying, data.collectionCount);
        root.setAttribute('data-plp-sale-map-ready', 'true');
        root.setAttribute('data-plp-sale-qualifying', String(data.qualifying));
        await catJob;
      } else {
        hydrateChips(cachedSizes);
        updateResultCount(
          cachedSizes,
          Number(root.getAttribute('data-plp-sale-qualifying') || 0),
          Number(root.getAttribute('data-plp-collection-count') || 0)
        );
        if (!catalogSlots) {
          ensureCatalog(root, signal).catch(() => {});
        }
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
      console.warn('[plp-sale-size-map]', err);
    }

    try {
      if (activeSizeValues().length) {
        await fillGatedGrid(root, cachedSizes, signal);
      }
    } catch (err) {
      if (err?.name === 'AbortError') return;
      console.warn('[plp-sale-size-fill]', err);
    }
  }

  async function fastFill() {
    const root = rootEl();
    if (!root) return false;
    syncSizeRailFromUrl();
    const active = activeSizeValues();
    if (!active.length) return false;

    const seq = ++fillSeq;
    fillAbort?.abort();
    fillAbort = new AbortController();
    const { signal } = fillAbort;

    try {
      if (cachedSizes) hydrateChips(cachedSizes);
      await fillGatedGrid(root, cachedSizes, signal);
      if (seq !== fillSeq) return false;
      document.dispatchEvent(new CustomEvent('plp-sale-size:filled', { bubbles: true }));
      return true;
    } catch (err) {
      if (err?.name === 'AbortError') return false;
      console.warn('[plp-sale-size-fast]', err);
      return false;
    }
  }

  function nonSizeFingerprint(params) {
    const next = new URLSearchParams();
    const src = params instanceof URLSearchParams ? params : new URLSearchParams(params);
    const keys = [];
    src.forEach((value, key) => {
      if (isSizeParamKey(key)) return;
      if (key === 'page' || key === 'view' || key === 'section_id') return;
      keys.push([key, value]);
    });
    keys.sort((a, b) => (a[0] === b[0] ? a[1].localeCompare(b[1]) : a[0].localeCompare(b[0])));
    keys.forEach(([k, v]) => next.append(k, v));
    return next.toString();
  }

  function urlHasSize(params) {
    let hit = false;
    const src = params instanceof URLSearchParams ? params : new URLSearchParams(params);
    src.forEach((_, key) => {
      if (isSizeParamKey(key)) hit = true;
    });
    return hit;
  }

  /**
   * 'fill' = size still active → fast cards fill (no morph).
   * 'clear' = size removed entirely → restore unfiltered grid (morph).
   * null = not a sale size-only navigation.
   */
  function saleSizeNavMode(nextUrl) {
    const root = rootEl();
    if (!root) return null;
    try {
      const next = new URL(nextUrl, window.location.origin);
      const curr = new URL(window.location.href);
      if (next.pathname !== curr.pathname) return null;
      if (nonSizeFingerprint(next.searchParams) !== nonSizeFingerprint(curr.searchParams)) {
        return null;
      }
      const nextHas = urlHasSize(next.searchParams);
      const currHas = urlHasSize(curr.searchParams);
      if (nextHas) return 'fill';
      if (currHas && !nextHas) return 'clear';
      return null;
    } catch (_) {
      return null;
    }
  }

  function shouldShortCircuit(nextUrl) {
    return saleSizeNavMode(nextUrl) === 'fill';
  }

  window.__plpSaleSize = {
    run,
    fastFill,
    shouldShortCircuit,
    saleSizeNavMode,
    toggleSizeUrl,
    syncSizeRailFromUrl,
    isSizeParamKey,
    nonSizeFingerprint,
    ensureCatalog: () => {
      const root = rootEl();
      return root ? ensureCatalog(root) : Promise.resolve([]);
    },
    get catalogReady() {
      return Boolean(catalogSlots);
    },
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => run({ refreshMap: true }));
  } else {
    run({ refreshMap: true });
  }

  document.addEventListener('shopify:section:load', () => run({ refreshMap: true, resetCatalog: true }));
  document.addEventListener('filters:updated', () => {
    // Brand/gender morph changes which sizes have offers — refresh map + catalog.
    const root = rootEl();
    const prevNonSize = root?.getAttribute('data-plp-sale-nonsize-fp') || '';
    const nextFp = nonSizeFingerprint(window.location.search);
    const nonSizeChanged = prevNonSize !== '' && prevNonSize !== nextFp;
    if (root) root.setAttribute('data-plp-sale-nonsize-fp', nextFp);
    if (nonSizeChanged) {
      cachedSizes = null;
    }
    run({ refreshMap: nonSizeChanged, resetCatalog: nonSizeChanged });
  });
})();
