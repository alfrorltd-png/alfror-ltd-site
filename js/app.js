(function () {
  'use strict';

  var DATA = window.ALFROR_CATALOG;
  var CATS = DATA.categories;
  var PRODUCTS = DATA.products;
  var FAQS = DATA.faqs;
  var POLICIES = DATA.policies;
  var STORAGE_KEY = 'alfror_preview_state_v1';
  var SITE_TITLE = 'ALFROR LTD — Everyday Essentials. Beautifully Selected.';

  var state = {
    view: 'home',
    cat: 'all',
    query: '',
    sort: 'featured',
    wishlistMode: false,
    policyKey: 'shipping',
    basket: {},
    wish: {},
    current: null
  };

  var toastTimer = null;
  var lastMail = '';
  var lastFocusEl = null;

  /* ================= HELPERS ================= */
  function esc(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function catName(id) {
    for (var i = 0; i < CATS.length; i++) {
      if (CATS[i].id === id) return CATS[i].name;
    }
    return id;
  }

  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) {
      if (PRODUCTS[i].id === id) return PRODUCTS[i];
    }
    return null;
  }

  function basketCount() {
    var n = 0;
    for (var k in state.basket) {
      if (Object.prototype.hasOwnProperty.call(state.basket, k)) n += state.basket[k];
    }
    return n;
  }

  function wishCount() {
    var n = 0;
    for (var k in state.wish) {
      if (Object.prototype.hasOwnProperty.call(state.wish, k) && state.wish[k]) n++;
    }
    return n;
  }

  function saveTabState() {
    try {
      window.sessionStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ basket: state.basket, wish: state.wish })
      );
    } catch (_) {
      /* Ignore storage restrictions */
    }
  }

  function loadTabState() {
    try {
      var raw = window.sessionStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && parsed.basket && typeof parsed.basket === 'object') {
        Object.keys(parsed.basket).forEach(function (id) {
          var qty = Number(parsed.basket[id]);
          if (byId(id) && qty > 0 && isFinite(qty)) state.basket[id] = Math.floor(qty);
        });
      }
      if (parsed && parsed.wish && typeof parsed.wish === 'object') {
        Object.keys(parsed.wish).forEach(function (id) {
          if (byId(id) && parsed.wish[id]) state.wish[id] = true;
        });
      }
    } catch (_) {
      /* Ignore storage errors */
    }
  }

  function toast(msg) {
    var t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      t.classList.remove('show');
    }, 2600);
  }

  /* ================= SEO & JSON-LD ================= */
  function updateSEO(product) {
    var title = SITE_TITLE;
    var ld = null;

    if (product) {
      title = product.title + ' (' + product.sku + ') — ALFROR LTD';
      ld = {
        '@context': 'https://schema.org',
        '@type': 'Product',
        name: product.title,
        sku: product.sku,
        description: product.desc,
        category: catName(product.cat),
        image: DATA.siteOrigin + '/' + product.imgMaster,
        brand: { '@type': 'Brand', name: 'ALFROR' }
      };
    } else if (state.view === 'shop') {
      if (state.wishlistMode) title = 'My Wishlist — ALFROR LTD';
      else if (state.query) title = 'Search: ' + state.query + ' — ALFROR LTD';
      else if (state.cat !== 'all') title = catName(state.cat) + ' — ALFROR LTD';
      else title = 'Shop All Departments — ALFROR LTD';

      ld = {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: DATA.siteOrigin + '/#home' },
          {
            '@type': 'ListItem',
            position: 2,
            name: state.wishlistMode ? 'My Wishlist' : (state.cat === 'all' ? 'Shop All' : catName(state.cat)),
            item: DATA.siteOrigin + '/' + (window.location.hash || '#shop')
          }
        ]
      };
    } else if (state.view === 'policy' && POLICIES[state.policyKey]) {
      title = POLICIES[state.policyKey].title + ' — ALFROR LTD';
    } else if (state.view === 'about') {
      title = 'About ALFROR LTD — Everyday UK Essentials';
    } else if (state.view === 'contact') {
      title = 'Contact Us — ALFROR LTD';
    } else if (state.view === 'faq') {
      title = 'Frequently Asked Questions — ALFROR LTD';
    } else if (state.view === 'checkout') {
      title = 'Pre-Launch Order Enquiry — ALFROR LTD';
    } else {
      ld = {
        '@context': 'https://schema.org',
        '@type': 'ItemList',
        name: 'ALFROR LTD Departments',
        numberOfItems: CATS.length,
        itemListElement: CATS.map(function (c, i) {
          return {
            '@type': 'ListItem',
            position: i + 1,
            name: c.name,
            url: DATA.siteOrigin + '/#category/' + c.id
          };
        })
      };
    }

    document.title = title;
    var ldEl = document.getElementById('ldDynamic');
    if (ldEl) ldEl.textContent = ld ? JSON.stringify(ld) : '{}';
  }

  /* ================= RENDER TEMPLATES ================= */
  function heartSVG() {
    return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.7C6.4 17 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.4.9 4.4 2.4C13 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7.1-9 10.8z"/></svg>';
  }

  function cardHTML(p) {
    var wished = state.wish[p.id] ? ' on' : '';
    var inB = !!state.basket[p.id];
    var title = esc(p.title);
    return (
      '<article class="p-card">' +
      '<div class="imgwrap">' +
      '<img src="' + esc(p.img) + '" srcset="' + esc(p.srcset) + '" sizes="(max-width: 760px) 46vw, 23vw" width="' + p.w + '" height="' + p.h + '" alt="' + title + '" loading="lazy" decoding="async" data-open="' + esc(p.id) + '" />' +
      '<span class="badge">Coming Soon</span>' +
      '<button class="wish glass-liquid' + wished + '" type="button" data-wish="' + esc(p.id) + '" aria-label="Save ' + title + ' to wishlist" aria-pressed="' + (state.wish[p.id] ? 'true' : 'false') + '">' +
      heartSVG() +
      '</button>' +
      '</div>' +
      '<div class="pc">' +
      '<span class="cat">' + esc(catName(p.cat)) + '</span>' +
      '<h3 data-open="' + esc(p.id) + '">' + title + '</h3>' +
      '<p class="desc">' + esc(p.desc) + '</p>' +
      '<div class="prow">' +
      '<span class="price-tbc">Price TBC</span>' +
      '<button class="addbtn' + (inB ? ' added' : '') + '" type="button" data-add="' + esc(p.id) + '">' + (inB ? 'Reserved ✓' : 'Reserve for Launch') + '</button>' +
      '</div>' +
      '</div>' +
      '</article>'
    );
  }

  function faqHTML(f) {
    return '<details class="faq"><summary>' + esc(f.q) + '</summary><p>' + esc(f.a) + '</p></details>';
  }

  function renderGrid(el, list) {
    el.innerHTML = list.map(cardHTML).join('');
  }

  /* ================= HOME & SHOP ================= */
  function renderHome() {
    var cg = document.getElementById('catGrid');
    cg.innerHTML = CATS.map(function (c, i) {
      var n = PRODUCTS.filter(function (p) { return p.cat === c.id; }).length;
      return (
        '<button class="cat-card glass-layered' + (i === 0 ? ' wide' : '') + '" type="button" data-cat-link="' + esc(c.id) + '">' +
        '<div class="cimg"><img src="' + esc(c.img) + '" srcset="' + esc(c.srcset) + '" sizes="' + (i === 0 ? '(max-width: 760px) 94vw, 48vw' : '(max-width: 760px) 46vw, 24vw') + '" width="' + c.w + '" height="' + c.h + '" alt="' + esc(c.name) + ' department products" loading="lazy" decoding="async" /></div>' +
        '<div class="cc"><span class="n">' + n + ' products</span><h3>' + esc(c.name) + '</h3><p>' + esc(c.blurb) + '</p></div>' +
        '</button>'
      );
    }).join('');

    renderGrid(document.getElementById('featuredGrid'), [
      byId('hk1'), byId('st1'), byId('go4'), byId('of1'),
      byId('el4'), byId('pe1'), byId('hl2'), byId('st5')
    ]);
    renderGrid(document.getElementById('essGrid'), [byId('hk2'), byId('hk5'), byId('hl1'), byId('hl5')]);
    renderGrid(document.getElementById('orgGrid'), [byId('st2'), byId('st4'), byId('of3'), byId('of5')]);
    renderGrid(document.getElementById('gardenGrid'), [byId('go1'), byId('go2'), byId('go5'), byId('go3')]);

    document.getElementById('faqPreview').innerHTML = FAQS.slice(0, 3).map(faqHTML).join('');
    document.getElementById('faqFull').innerHTML = FAQS.map(faqHTML).join('');

    bindCards(document.getElementById('view-home'));
  }

  function filteredProducts() {
    var list = state.wishlistMode
      ? PRODUCTS.filter(function (p) { return !!state.wish[p.id]; })
      : PRODUCTS.slice();

    if (!state.wishlistMode && state.cat !== 'all') {
      list = list.filter(function (p) { return p.cat === state.cat; });
    }
    if (!state.wishlistMode && state.query) {
      var q = state.query.toLowerCase();
      list = list.filter(function (p) {
        return (p.title + ' ' + p.desc + ' ' + p.sku + ' ' + catName(p.cat)).toLowerCase().indexOf(q) > -1;
      });
    }
    if (state.sort === 'az') list.sort(function (a, b) { return a.title.localeCompare(b.title); });
    if (state.sort === 'za') list.sort(function (a, b) { return b.title.localeCompare(a.title); });
    if (state.sort === 'new') list.sort(function (a, b) { return b.added - a.added; });
    return list;
  }

  function renderShop() {
    var chips = [{ id: 'all', name: 'All Products' }].concat(CATS);
    var chipsEl = document.getElementById('filterChips');
    chipsEl.innerHTML = chips.map(function (c) {
      var active = !state.wishlistMode && state.cat === c.id;
      return '<button class="chip glass-liquid' + (active ? ' on' : '') + '" type="button" data-chip="' + esc(c.id) + '">' + esc(c.name) + '</button>';
    }).join('');

    var list = filteredProducts();
    renderGrid(document.getElementById('shopGrid'), list);

    var emptyEl = document.getElementById('shopEmpty');
    emptyEl.hidden = list.length > 0;
    if (state.wishlistMode && list.length === 0) {
      document.getElementById('emptyTitle').textContent = 'Your wishlist is empty';
      document.getElementById('emptyText').textContent = 'Tap the heart on any product to save items for launch.';
    } else {
      document.getElementById('emptyTitle').textContent = 'No products match your search';
      document.getElementById('emptyText').textContent = 'Try a different word — for example “storage”, “notebook” or “garden” — or browse a category above.';
    }

    var clearQueryBtn = document.getElementById('clearQueryBtn');
    if (state.wishlistMode) {
      document.getElementById('resultN').textContent = list.length + ' saved item' + (list.length === 1 ? '' : 's');
      document.getElementById('shopTitle').textContent = 'My Wishlist';
      document.getElementById('crumbHere').textContent = 'My Wishlist';
      clearQueryBtn.hidden = true;
    } else {
      document.getElementById('resultN').textContent =
        list.length + (list.length === 1 ? ' product' : ' products') + (state.query ? ' for “' + state.query + '”' : '');
      document.getElementById('shopTitle').textContent = state.cat === 'all' ? 'Shop All' : catName(state.cat);
      document.getElementById('crumbHere').textContent = state.cat === 'all' ? 'Shop All' : catName(state.cat);
      clearQueryBtn.hidden = !state.query;
      if (state.query) clearQueryBtn.textContent = 'Clear “' + state.query + '” ✕';
    }

    chipsEl.querySelectorAll('[data-chip]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.wishlistMode = false;
        state.cat = b.getAttribute('data-chip');
        updateHash(true);
        renderShop();
        syncActiveNav();
        updateSEO(null);
      });
    });

    bindCards(document.getElementById('shopGrid'));
  }

  /* ================= BASKET & WISHLIST ================= */
  function renderCounts() {
    var bc = basketCount();
    var wc = wishCount();
    var b = document.getElementById('basketCount');
    var w = document.getElementById('wishCount');
    b.textContent = bc;
    b.hidden = bc === 0;
    w.textContent = wc;
    w.hidden = wc === 0;
  }

  function renderBasket() {
    var box = document.getElementById('bItems');
    var ids = Object.keys(state.basket);
    document.getElementById('toCheckout').disabled = ids.length === 0;

    if (!ids.length) {
      box.innerHTML = '<div class="empty glass-layered basket-empty"><h3>Your basket is empty</h3><p>Browse the catalogue and reserve the items you want at launch.</p></div>';
      return;
    }

    box.innerHTML = ids.map(function (id) {
      var p = byId(id);
      if (!p) return '';
      return (
        '<div class="bitem">' +
        '<img src="' + esc(p.img) + '" width="64" height="64" alt="' + esc(p.title) + '" />' +
        '<div class="bitem-body">' +
        '<h4>' + esc(p.title) + '</h4>' +
        '<div class="qty sm">' +
        '<button type="button" data-dec="' + esc(id) + '" aria-label="Decrease quantity">−</button>' +
        '<span>' + state.basket[id] + '</span>' +
        '<button type="button" data-inc="' + esc(id) + '" aria-label="Increase quantity">+</button>' +
        '</div><br />' +
        '<button class="rm" type="button" data-rm="' + esc(id) + '">Remove</button>' +
        '</div>' +
        '<span class="price-tbc">TBC</span>' +
        '</div>'
      );
    }).join('');

    box.querySelectorAll('[data-inc]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.basket[b.getAttribute('data-inc')]++;
        syncBasket();
      });
    });
    box.querySelectorAll('[data-dec]').forEach(function (b) {
      b.addEventListener('click', function () {
        var id = b.getAttribute('data-dec');
        state.basket[id]--;
        if (state.basket[id] <= 0) delete state.basket[id];
        syncBasket();
      });
    });
    box.querySelectorAll('[data-rm]').forEach(function (b) {
      b.addEventListener('click', function () {
        delete state.basket[b.getAttribute('data-rm')];
        syncBasket();
      });
    });
  }

  function refreshAddButtons() {
    document.querySelectorAll('[data-add]').forEach(function (b) {
      var id = b.getAttribute('data-add');
      var inB = !!state.basket[id];
      b.classList.toggle('added', inB);
      b.textContent = inB ? 'Reserved ✓' : 'Reserve for Launch';
    });
  }

  function syncBasket() {
    saveTabState();
    renderCounts();
    renderBasket();
    refreshAddButtons();
    if (state.view === 'checkout') renderCheckout();
  }

  function addToBasket(id, qty) {
    var amount = qty || 1;
    state.basket[id] = (state.basket[id] || 0) + amount;
    syncBasket();
    var item = byId(id);
    if (amount > 1) {
      toast(item.title + ' × ' + amount + ' reserved for launch');
    } else {
      toast(item.title + ' reserved — we will email you at launch');
    }
  }

  function toggleWish(id) {
    state.wish[id] = !state.wish[id];
    if (!state.wish[id]) delete state.wish[id];
    saveTabState();

    document.querySelectorAll('[data-wish="' + id + '"]').forEach(function (b) {
      var active = !!state.wish[id];
      b.classList.toggle('on', active);
      b.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    renderCounts();
    toast(state.wish[id] ? 'Saved to your wishlist' : 'Removed from your wishlist');

    if (state.view === 'shop' && state.wishlistMode) {
      renderShop();
    }
  }

  function bindCards(scope) {
    scope.querySelectorAll('[data-open]').forEach(function (el) {
      el.addEventListener('click', function () {
        openProduct(el.getAttribute('data-open'), true);
      });
    });
    scope.querySelectorAll('[data-add]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        addToBasket(b.getAttribute('data-add'), 1);
      });
    });
    scope.querySelectorAll('[data-wish]').forEach(function (b) {
      b.addEventListener('click', function (e) {
        e.stopPropagation();
        toggleWish(b.getAttribute('data-wish'));
      });
    });
    scope.querySelectorAll('[data-cat-link]').forEach(function (b) {
      b.addEventListener('click', function () {
        goCategory(b.getAttribute('data-cat-link'));
      });
    });
  }

  /* ================= PRODUCT MODAL ================= */
  function openProduct(id, pushToHistory) {
    var p = byId(id);
    if (!p) return;
    state.current = p;
    lastFocusEl = document.activeElement;

    var sourceNote = p.sourceType === 'CONCEPT_AI_GENERATED'
      ? 'Studio concept render — final supplier product photography at launch'
      : 'Reference preview image — final verified photography at launch';

    var feats = p.feats.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');
    document.getElementById('pdBody').innerHTML =
      '<div class="pd-media">' +
      '<img class="main" src="' + esc(p.imgMaster) + '" srcset="' + esc(p.srcset) + '" sizes="(max-width: 760px) 92vw, 440px" width="' + p.w + '" height="' + p.h + '" alt="' + esc(p.title) + '" />' +
      '<p class="pd-img-note">' + esc(sourceNote) + '</p>' +
      '</div>' +
      '<div>' +
      '<span class="cat">' + esc(catName(p.cat)) + '</span>' +
      '<h2>' + esc(p.title) + '</h2>' +
      '<p class="sku">SKU: ' + esc(p.sku) + '</p>' +
      '<p><span class="status">● Coming Soon — pre-launch preview</span></p>' +
      '<p class="pd-desc">' + esc(p.desc) + '</p>' +
      '<ul>' + feats + '</ul>' +
      '<div class="pd-actions">' +
      '<span class="price-tbc lg">Price TBC at launch</span>' +
      '<span class="qty"><button type="button" id="pdMinus" aria-label="Decrease quantity">−</button><span id="pdQty">1</span><button type="button" id="pdPlus" aria-label="Increase quantity">+</button></span>' +
      '<button class="btn btn-primary" type="button" id="pdAdd">Reserve for Launch</button>' +
      '</div>' +
      '<dl class="specs">' +
      '<div><dt>Department</dt><dd>' + esc(catName(p.cat)) + '</dd></div>' +
      '<div><dt>Materials &amp; dimensions</dt><dd>Confirmed at launch</dd></div>' +
      '<div><dt>Delivery</dt><dd>Options confirmed before ordering opens</dd></div>' +
      '<div><dt>Returns</dt><dd>See Returns &amp; Refunds policy</dd></div>' +
      '</dl>' +
      '</div>';

    var rel = PRODUCTS.filter(function (x) { return x.cat === p.cat && x.id !== p.id; }).slice(0, 3);
    renderGrid(document.getElementById('pdRelated'), rel);
    bindCards(document.getElementById('pdRelated'));

    var qty = 1;
    document.getElementById('pdPlus').addEventListener('click', function () {
      qty++;
      document.getElementById('pdQty').textContent = qty;
    });
    document.getElementById('pdMinus').addEventListener('click', function () {
      if (qty > 1) qty--;
      document.getElementById('pdQty').textContent = qty;
    });
    document.getElementById('pdAdd').addEventListener('click', function () {
      addToBasket(p.id, qty);
    });

    var modal = document.getElementById('pModal');
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    if (pushToHistory) {
      pushHash('#product/' + p.id);
    }
    updateSEO(p);
    var closeBtn = modal.querySelector('[data-close-modal]');
    if (closeBtn) closeBtn.focus();
  }

  function closeProduct(skipHistory) {
    var modal = document.getElementById('pModal');
    if (!modal.classList.contains('open')) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    state.current = null;
    if (!skipHistory && window.location.hash.indexOf('#product/') === 0) {
      updateHash(true);
    }
    updateSEO(null);
    if (lastFocusEl && typeof lastFocusEl.focus === 'function') lastFocusEl.focus();
  }

  /* ================= NAVIGATION & HASH ROUTING ================= */
  function syncActiveNav() {
    var activeKey = '';
    if (state.view === 'shop' && !state.wishlistMode) {
      activeKey = state.cat === 'all' ? 'shop-all' : state.cat;
    } else if (state.view === 'about' || state.view === 'contact') {
      activeKey = state.view;
    }

    document.querySelectorAll('[data-navlink]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-navlink') === activeKey);
    });
    document.querySelectorAll('[data-dlink]').forEach(function (b) {
      b.classList.toggle('on', b.getAttribute('data-dlink') === activeKey);
    });
  }

  function currentViewHash() {
    if (state.view === 'shop') {
      if (state.wishlistMode) return '#wishlist';
      if (state.query) return '#search/' + encodeURIComponent(state.query);
      if (state.cat !== 'all') return '#category/' + state.cat;
      return '#shop';
    }
    if (state.view === 'policy') return '#policy/' + state.policyKey;
    if (state.view !== 'home') return '#' + state.view;
    return '#home';
  }

  function pushHash(hash) {
    if (window.location.hash === hash) return;
    try {
      window.history.pushState(null, '', hash);
    } catch (_) {
      window.location.hash = hash;
    }
  }

  function updateHash(usePush) {
    var hash = currentViewHash();
    if (window.location.hash === hash) return;
    try {
      if (usePush) window.history.pushState(null, '', hash);
      else window.history.replaceState(null, '', hash);
    } catch (_) {
      window.location.hash = hash;
    }
  }

  function show(view, skipHash) {
    var changed = state.view !== view;
    state.view = view;
    document.querySelectorAll('.view').forEach(function (v) { v.classList.remove('on'); });
    var target = document.getElementById('view-' + view) || document.getElementById('view-home');
    target.classList.add('on');
    if (changed) window.scrollTo({ top: 0 });
    if (view === 'shop') renderShop();
    if (view === 'checkout') renderCheckout();
    syncActiveNav();
    if (!skipHash) updateHash(true);
    updateSEO(null);
  }

  function goCategory(id) {
    state.wishlistMode = false;
    state.query = '';
    state.cat = id;
    show('shop');
  }

  function openPolicy(key, skipHash) {
    var pol = POLICIES[key];
    if (!pol) return;
    state.policyKey = key;
    document.getElementById('polTitle').textContent = pol.title;
    document.getElementById('polCrumb').textContent = pol.title;
    document.getElementById('polBody').innerHTML =
      '<div class="draft-flag">Pre-launch draft — this policy will be reviewed and confirmed before live ordering begins.</div>' +
      pol.body;
    show('policy', skipHash);
  }

  function applyHashRoute() {
    var raw = (window.location.hash || '#home').replace(/^#/, '');

    if (raw.indexOf('product/') === 0) {
      var pid = raw.slice('product/'.length);
      var prod = byId(pid);
      if (prod) {
        if (document.querySelector('.view.on') === null) show('home', true);
        openProduct(pid, false);
        return;
      }
    }

    closeProduct(true);

    if (!raw || raw === 'home') {
      show('home', true);
      return;
    }
    if (raw === 'shop') {
      state.wishlistMode = false;
      state.cat = 'all';
      state.query = '';
      show('shop', true);
      return;
    }
    if (raw === 'wishlist') {
      state.wishlistMode = true;
      state.cat = 'all';
      state.query = '';
      show('shop', true);
      return;
    }
    if (raw.indexOf('search/') === 0) {
      state.wishlistMode = false;
      state.cat = 'all';
      try {
        state.query = decodeURIComponent(raw.slice('search/'.length));
      } catch (_) {
        state.query = '';
      }
      document.getElementById('searchInput').value = state.query;
      document.getElementById('searchInputM').value = state.query;
      show('shop', true);
      return;
    }
    if (raw.indexOf('category/') === 0) {
      var cid = raw.slice('category/'.length);
      var validCat = CATS.some(function (c) { return c.id === cid; });
      state.wishlistMode = false;
      state.query = '';
      state.cat = validCat ? cid : 'all';
      show('shop', true);
      return;
    }
    if (raw.indexOf('policy/') === 0) {
      var pk = raw.slice('policy/'.length);
      if (POLICIES[pk]) {
        openPolicy(pk, true);
        return;
      }
    }
    if (raw === 'about' || raw === 'contact' || raw === 'faq' || raw === 'checkout') {
      show(raw, true);
      return;
    }
    show('home', true);
  }

  function renderCheckout() {
    var ids = Object.keys(state.basket);
    var coGrid = document.getElementById('coGrid');
    var coDone = document.getElementById('coDone');
    coGrid.style.display = ids.length ? 'grid' : 'none';
    coDone.hidden = ids.length > 0;

    if (!ids.length) {
      coDone.innerHTML =
        '<h2 style="font-size:1.3rem">Your basket is empty</h2>' +
        '<p>Add some products first, then come back to checkout.</p>' +
        '<button class="btn btn-navy" type="button" data-nav="shop">Browse Products</button>';
      bindNav(coDone);
      return;
    }

    document.getElementById('coItems').innerHTML = ids.map(function (id) {
      var p = byId(id);
      if (!p) return '';
      return (
        '<div class="bitem">' +
        '<img src="' + esc(p.img) + '" width="64" height="64" alt="' + esc(p.title) + '" />' +
        '<div class="bitem-body"><h4>' + esc(p.title) + '</h4>' +
        '<span class="bitem-meta">Qty ' + state.basket[id] + ' · ' + esc(p.sku) + '</span></div>' +
        '<span class="price-tbc">TBC</span>' +
        '</div>'
      );
    }).join('');
  }

  function closeAll() {
    var drawer = document.getElementById('drawer');
    var bDrawer = document.getElementById('bDrawer');
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    bDrawer.classList.remove('open');
    bDrawer.setAttribute('aria-hidden', 'true');
    document.getElementById('burgerBtn').setAttribute('aria-expanded', 'false');
    document.getElementById('basketBtn').setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  function bindNav(scope) {
    scope.querySelectorAll('[data-nav]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.wishlistMode = false;
        show(b.getAttribute('data-nav'));
        closeAll();
      });
    });
    scope.querySelectorAll('[data-pol]').forEach(function (b) {
      b.addEventListener('click', function () {
        openPolicy(b.getAttribute('data-pol'));
        closeAll();
      });
    });
  }

  /* ================= SEARCH ================= */
  function closeSuggestAll() {
    document.querySelectorAll('.suggest').forEach(function (el) {
      el.classList.remove('open');
    });
  }

  function clearSearchQuery() {
    state.wishlistMode = false;
    state.query = '';
    state.cat = 'all';
    document.getElementById('searchInput').value = '';
    document.getElementById('searchInputM').value = '';
    updateHash(true);
    renderShop();
    syncActiveNav();
    updateSEO(null);
  }

  function doSearch(q) {
    state.wishlistMode = false;
    state.query = q.trim();
    state.cat = 'all';
    document.getElementById('searchInput').value = q;
    document.getElementById('searchInputM').value = q;
    show('shop');
    closeSuggestAll();
  }

  function renderSuggest(q, box) {
    if (!q.trim()) {
      box.classList.remove('open');
      box.innerHTML = '';
      return;
    }
    var ql = q.toLowerCase();
    var hits = PRODUCTS.filter(function (p) {
      return (p.title + ' ' + p.sku + ' ' + catName(p.cat)).toLowerCase().indexOf(ql) > -1;
    }).slice(0, 6);

    if (!hits.length) {
      box.innerHTML = '<button type="button" class="sug-empty" disabled>No matches — press Search to see all results</button>';
      box.classList.add('open');
      return;
    }

    box.innerHTML = hits.map(function (p) {
      return (
        '<button type="button" data-sug="' + esc(p.id) + '">' +
        '<img src="' + esc(p.img) + '" width="44" height="44" alt="" />' +
        '<span><strong>' + esc(p.title) + '</strong><br /><span class="sc">' + esc(catName(p.cat)) + ' · Coming Soon</span></span>' +
        '</button>'
      );
    }).join('');
    box.classList.add('open');

    box.querySelectorAll('[data-sug]').forEach(function (b) {
      b.addEventListener('click', function () {
        closeSuggestAll();
        openProduct(b.getAttribute('data-sug'), true);
      });
    });
  }

  function wireSearchInput(inputEl, btnEl, suggestBox) {
    inputEl.addEventListener('input', function () {
      renderSuggest(inputEl.value, suggestBox);
    });
    inputEl.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        doSearch(inputEl.value);
      }
    });
    btnEl.addEventListener('click', function () {
      doSearch(inputEl.value);
    });
  }

  /* ================= INIT ================= */
  function init() {
    loadTabState();

    var navHTML =
      '<button type="button" data-navlink="shop-all">Shop All</button>' +
      CATS.map(function (c) { return '<button type="button" data-navlink="' + esc(c.id) + '">' + esc(c.name) + '</button>'; }).join('') +
      '<button type="button" data-navlink="about">About Us</button>' +
      '<button type="button" data-navlink="contact">Contact</button>';

    var catNavEl = document.getElementById('catNav');
    if (!catNavEl.children.length) catNavEl.innerHTML = navHTML;
    document.getElementById('drawerLinks').innerHTML = navHTML.replace(/data-navlink/g, 'data-dlink').replace(/<button /g, '<button class="link" ');
    document.getElementById('footCats').innerHTML =
      CATS.map(function (c) { return '<button class="flink" type="button" data-cat-link="' + esc(c.id) + '">' + esc(c.name) + '</button>'; }).join('') +
      '<button class="flink" type="button" data-nav="shop">Shop All Products</button>';

    function navClick(v) {
      state.wishlistMode = false;
      state.query = '';
      if (v === 'shop-all') {
        state.cat = 'all';
        show('shop');
      } else if (v === 'about' || v === 'contact') {
        show(v);
      } else {
        goCategory(v);
      }
      closeAll();
    }

    document.querySelectorAll('[data-navlink]').forEach(function (b) {
      b.addEventListener('click', function () { navClick(b.getAttribute('data-navlink')); });
    });
    document.querySelectorAll('[data-dlink]').forEach(function (b) {
      b.addEventListener('click', function () { navClick(b.getAttribute('data-dlink')); });
    });

    renderHome();
    renderCounts();
    renderBasket();
    bindNav(document);
    document.querySelectorAll('[data-cat-link]').forEach(function (b) {
      if (!b.closest('#catGrid')) {
        b.addEventListener('click', function () { goCategory(b.getAttribute('data-cat-link')); });
      }
    });

    document.getElementById('heroCats').addEventListener('click', function () {
      document.getElementById('catSection').scrollIntoView({ behavior: 'smooth' });
    });
    document.getElementById('sortSel').addEventListener('change', function () {
      state.sort = this.value;
      renderShop();
    });
    document.getElementById('clearSearch').addEventListener('click', clearSearchQuery);
    document.getElementById('clearQueryBtn').addEventListener('click', clearSearchQuery);

    /* Search */
    wireSearchInput(
      document.getElementById('searchInput'),
      document.getElementById('searchGo'),
      document.getElementById('suggest')
    );
    wireSearchInput(
      document.getElementById('searchInputM'),
      document.getElementById('searchGoM'),
      document.getElementById('suggestM')
    );
    document.addEventListener('click', function (e) {
      if (!e.target.closest('.searchbox')) closeSuggestAll();
    });

    /* Drawer + basket + wishlist */
    document.getElementById('burgerBtn').addEventListener('click', function () {
      var drawer = document.getElementById('drawer');
      drawer.classList.add('open');
      drawer.setAttribute('aria-hidden', 'false');
      this.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var closeBtn = drawer.querySelector('[data-close-drawer]');
      if (closeBtn) closeBtn.focus();
    });
    document.querySelectorAll('[data-close-drawer]').forEach(function (el) {
      el.addEventListener('click', closeAll);
    });

    document.getElementById('basketBtn').addEventListener('click', function () {
      renderBasket();
      var bDrawer = document.getElementById('bDrawer');
      bDrawer.classList.add('open');
      bDrawer.setAttribute('aria-hidden', 'false');
      this.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      var closeBtn = bDrawer.querySelector('[data-close-basket]');
      if (closeBtn) closeBtn.focus();
    });
    document.querySelectorAll('[data-close-basket]').forEach(function (el) {
      el.addEventListener('click', closeAll);
    });
    document.getElementById('toCheckout').addEventListener('click', function () {
      closeAll();
      show('checkout');
    });

    document.getElementById('wishBtn').addEventListener('click', function () {
      if (wishCount() === 0) {
        toast('Your wishlist is empty — tap the heart on any product');
        return;
      }
      state.wishlistMode = true;
      state.cat = 'all';
      state.query = '';
      show('shop');
    });

    /* Modal */
    document.querySelectorAll('[data-close-modal]').forEach(function (el) {
      el.addEventListener('click', function () { closeProduct(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeProduct(false);
        closeAll();
        closeSuggestAll();
      }
    });

    /* Launch list -> mailto */
    document.getElementById('launchForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var em = document.getElementById('launchEmail').value.trim();
      if (!em || em.indexOf('@') < 1 || em.indexOf('.') < 0) {
        toast('Please enter a valid email address');
        return;
      }
      window.location.href =
        'mailto:' + DATA.email +
        '?subject=' + encodeURIComponent('ALFROR launch list — please add me') +
        '&body=' + encodeURIComponent('Hello ALFROR LTD,\n\nPlease add ' + em + ' to the launch list and email me when ordering opens.\n\nThank you.');
      toast('Your email app is opening — press send to join the launch list');
    });

    /* Contact -> mailto */
    document.getElementById('contactForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var n = document.getElementById('ctName').value.trim();
      var em = document.getElementById('ctEmail').value.trim();
      var tp = document.getElementById('ctTopic').value;
      var m = document.getElementById('ctMsg').value.trim();
      var err = document.getElementById('ctErr');

      if (!n || !em || em.indexOf('@') < 1 || !m) {
        err.textContent = 'Please complete your name, a valid email and your message.';
        err.style.display = 'block';
        return;
      }
      err.style.display = 'none';
      window.location.href =
        'mailto:' + DATA.email +
        '?subject=' + encodeURIComponent('Website enquiry — ' + tp) +
        '&body=' + encodeURIComponent('Name: ' + n + '\nEmail: ' + em + '\nTopic: ' + tp + '\n\n' + m);
      toast('Your email app is opening with your message ready to send');
    });

    /* Checkout -> enquiry */
    document.getElementById('coForm').addEventListener('submit', function (e) {
      e.preventDefault();
      var n = document.getElementById('coName').value.trim();
      var em = document.getElementById('coEmail').value.trim();
      var ph = document.getElementById('coPhone').value.trim();
      var ad = document.getElementById('coAddr').value.trim();
      var ci = document.getElementById('coCity').value.trim();
      var pc = document.getElementById('coPost').value.trim();
      var nt = document.getElementById('coNotes').value.trim();
      var err = document.getElementById('coErr');

      if (!n || !em || em.indexOf('@') < 1 || !ad || !ci || !pc) {
        err.textContent = 'Please complete name, a valid email, address, town/city and postcode.';
        err.style.display = 'block';
        return;
      }
      err.style.display = 'none';

      var ref = 'ALF-' + Date.now().toString(36).toUpperCase().slice(-6);
      var lines = Object.keys(state.basket).map(function (id) {
        var p = byId(id);
        return '• ' + p.title + ' (' + p.sku + ') × ' + state.basket[id];
      }).join('\n');

      lastMail =
        'mailto:' + DATA.email +
        '?subject=' + encodeURIComponent('Order enquiry ' + ref + ' — ALFROR LTD') +
        '&body=' + encodeURIComponent(
          'Order enquiry reference: ' + ref +
          '\n\nName: ' + n +
          '\nEmail: ' + em +
          '\nPhone: ' + ph +
          '\nAddress: ' + ad + ', ' + ci + ', ' + pc +
          '\n\nItems:\n' + lines +
          '\n\nNotes: ' + nt +
          '\n\nPlease confirm prices, delivery options and payment link. Thank you.'
        );

      var coDone = document.getElementById('coDone');
      coDone.innerHTML =
        '<h2>Thank you — enquiry received</h2>' +
        '<p>Your reference is <strong class="ref" id="coRef">' + esc(ref) + '</strong>. We have prepared an email with your enquiry details — if it did not open automatically, use the button below. ALFROR LTD will reply with confirmed prices and next steps.</p>' +
        '<button class="btn btn-navy" type="button" id="coMailBtn">Send enquiry by email</button>' +
        '<button class="btn btn-ghost btn-ml" type="button" data-nav="shop">Continue browsing</button>';
      bindNav(coDone);
      document.getElementById('coMailBtn').addEventListener('click', function () {
        if (lastMail) window.location.href = lastMail;
      });

      document.getElementById('coGrid').style.display = 'none';
      coDone.hidden = false;
      state.basket = {};
      saveTabState();
      renderCounts();
      renderBasket();
      refreshAddButtons();
      window.location.href = lastMail;
    });

    /* Hash & History routing */
    window.addEventListener('hashchange', applyHashRoute);
    window.addEventListener('popstate', applyHashRoute);
    applyHashRoute();

    /* Reveal on scroll without synchronous layout thrashing */
    if ('IntersectionObserver' in window) {
      window.requestAnimationFrame(function () {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (en.isIntersecting) {
              en.target.classList.add('in');
              io.unobserve(en.target);
            }
          });
        }, { threshold: 0, rootMargin: '0px 0px 140px 0px' });
        document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
      });
    } else {
      document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('in'); });
    }
    setTimeout(function () {
      document.querySelectorAll('.reveal:not(.in)').forEach(function (el) { el.classList.add('in'); });
    }, 800);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
