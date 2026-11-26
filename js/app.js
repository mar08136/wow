/* WOW Burger 4 Kilo — site behaviour (menu, cart, checkout, WhatsApp). No dependencies. */
(function () {
  'use strict';

  const { RESTAURANT, CATEGORIES, MENU, FEATURED_IDS } = window.WOW_DATA;
  const byId = Object.fromEntries(MENU.map((m) => [m.id, m]));
  const catName = Object.fromEntries(CATEGORIES.map((c) => [c.id, c.name]));

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- helpers ---------- */
  const toCents = (p) => Math.round(p * 100); // avoid floating-point drift in totals
  const num = (c) => (c / 100).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const money = (c) => 'ETB ' + num(c);
  const esc = (s) => String(s).replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const imgSrc = (item) => (item.image ? 'assets/images/food/' + item.image : placeholder(item.name));

  /* ---------- image fallbacks (no broken images) ---------- */
  function placeholder(label) {
    let text = String(label || 'WOW Burger');
    if (text.length > 30) text = text.slice(0, 28).trim() + '…';
    const svg =
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#E60026"/><stop offset="1" stop-color="#FFAA16"/></linearGradient></defs>' +
      '<rect width="800" height="600" fill="url(#g)"/>' +
      '<circle cx="400" cy="250" r="120" fill="#fff" fill-opacity=".16"/>' +
      '<text x="400" y="292" font-family="Arial Black,Arial,sans-serif" font-size="150" font-weight="900" text-anchor="middle" fill="#fff">W</text>' +
      '<text x="400" y="480" font-family="Arial,sans-serif" font-size="38" font-weight="700" text-anchor="middle" fill="#fff">' + esc(text) + '</text>' +
      '</svg>';
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function handleBrokenImage(img) {
    if (img.hasAttribute('data-logo')) {
      if (img.dataset.fb) return;
      img.dataset.fb = '1';
      const span = document.createElement('span');
      span.className = 'logo-fallback';
      span.setAttribute('role', 'img');
      span.setAttribute('aria-label', 'WOW Burger');
      span.innerHTML = 'WOW<b>BURGER</b>';
      img.replaceWith(span);
      return;
    }
    if (img.dataset.fb) return;
    img.dataset.fb = '1';
    img.src = placeholder(img.dataset.label || img.alt);
  }
  document.addEventListener('error', (e) => {
    if (e.target instanceof HTMLImageElement) handleBrokenImage(e.target);
  }, true);
  const sweepImages = () => $$('img').forEach((img) => { if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) handleBrokenImage(img); });

  /* ---------- toast ---------- */
  let toastTimer;
  function toast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
  }

  /* ---------- navbar ---------- */
  const navbar = $('#navbar');
  const nav = $('#nav');
  const navToggle = $('#navToggle');
  const onScroll = () => navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  function setNav(open) {
    nav.classList.toggle('open', open);
    navbar.classList.toggle('menu-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  navToggle.addEventListener('click', () => setNav(!nav.classList.contains('open')));
  $$('.nav__link').forEach((a) => a.addEventListener('click', () => setNav(false)));

  // highlight the current section in the nav
  const spyTargets = ['home', 'menu', 'about', 'contact'].map((id) => document.getElementById(id));
  const navLinks = Object.fromEntries($$('.nav__link').map((a) => [a.getAttribute('href').slice(1), a]));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      Object.values(navLinks).forEach((a) => a.classList.remove('is-active'));
      if (navLinks[en.target.id]) navLinks[en.target.id].classList.add('is-active');
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  spyTargets.forEach((el) => el && spy.observe(el));

  /* ---------- reveal on scroll ---------- */
  const revealObserver = new IntersectionObserver((entries, obs) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); obs.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  const observeReveal = (el) => revealObserver.observe(el);

  /* ---------- menu rendering ---------- */
  function cardHTML(item, opts) {
    const o = opts || {};
    const hasOpt = !!item.options;
    const desc = o.featured && item.tagline ? item.tagline : item.description;
    const label = hasOpt ? 'Choose &amp; Add' : 'Add to Cart';
    return (
      '<article class="card' + (o.featured ? ' card--feat' : '') + ' reveal" data-id="' + esc(item.id) + '" style="--i:' + (o.i % 6) + '">' +
        '<div class="card__media"><img src="' + esc(imgSrc(item)) + '" data-label="' + esc(item.name) + '" alt="' + esc(item.name) + ' at WOW Burger" width="640" height="480" loading="lazy" decoding="async"></div>' +
        '<div class="card__body">' +
          '<h3>' + esc(item.name) + '</h3>' +
          (item.amharic ? '<p class="am" lang="am">' + esc(item.amharic) + '</p>' : '') +
          (hasOpt ? '<span class="badge-opt">' + (item.options.required ? 'Choose an option' : 'Optional topping') + '</span>' : '') +
          '<p class="card__desc">' + esc(desc) + '</p>' +
          '<div class="card__foot">' +
            '<span class="price"><small>ETB</small>' + num(toCents(item.price)) + '</span>' +
            '<button type="button" class="btn btn--primary btn--sm" data-add="' + esc(item.id) + '" aria-label="' + (hasOpt ? 'Choose options and add ' : 'Add ') + esc(item.name) + ' to cart">' + label + '</button>' +
          '</div>' +
        '</div>' +
      '</article>'
    );
  }

  // featured
  $('#featuredGrid').innerHTML = FEATURED_IDS.map((id, i) => byId[id]).filter(Boolean).map((it, i) => cardHTML(it, { featured: true, i })).join('');

  // full menu (one section per category)
  const sectionsEl = $('#menuSections');
  sectionsEl.innerHTML = CATEGORIES.map((cat) => {
    const items = MENU.filter((m) => m.category === cat.id);
    return (
      '<section class="menu-cat" id="cat-' + cat.id + '" data-cat="' + cat.id + '" aria-labelledby="h-' + cat.id + '">' +
        '<h3 id="h-' + cat.id + '">' + esc(cat.name) + '</h3>' +
        '<div class="grid">' + items.map((it, i) => cardHTML(it, { i })).join('') + '</div>' +
      '</section>'
    );
  }).join('');

  // pre-compute searchable text
  const menuCards = $$('.card', sectionsEl).map((el) => {
    const it = byId[el.dataset.id];
    const hay = [it.name, it.amharic || '', it.description, catName[it.category], it.options ? it.options.choices.join(' ') : ''].join(' ').toLowerCase();
    return { el, hay };
  });

  $$('.reveal').forEach(observeReveal);

  /* ---------- category chips ---------- */
  const chipsEl = $('#chips');
  chipsEl.innerHTML = CATEGORIES.map((c, i) => '<button type="button" class="chip" data-cat="' + c.id + '"' + (i === 0 ? ' aria-current="true"' : '') + '>' + esc(c.name) + '</button>').join('');
  const chips = $$('.chip', chipsEl);

  function setChip(id) {
    chips.forEach((c) => {
      const on = c.dataset.cat === id;
      if (on) c.setAttribute('aria-current', 'true'); else c.removeAttribute('aria-current');
      if (on && chipsEl.scrollWidth > chipsEl.clientWidth) {
        const left = c.offsetLeft - (chipsEl.clientWidth - c.offsetWidth) / 2;
        chipsEl.scrollTo({ left, behavior: reduceMotion ? 'auto' : 'smooth' });
      }
    });
  }
  chips.forEach((chip) => chip.addEventListener('click', () => {
    if (searchInput.value) { searchInput.value = ''; applySearch(); }
    const target = document.getElementById('cat-' + chip.dataset.cat);
    if (target) target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
    setChip(chip.dataset.cat);
  }));
  const catObserver = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) setChip(en.target.dataset.cat); });
  }, { rootMargin: '-30% 0px -60% 0px' });
  $$('.menu-cat').forEach((s) => catObserver.observe(s));

  /* ---------- search ---------- */
  const searchInput = $('#searchInput');
  function applySearch() {
    const term = searchInput.value.trim().toLowerCase();
    const words = term.split(/\s+/).filter(Boolean);
    let shown = 0;
    menuCards.forEach(({ el, hay }) => {
      const match = words.every((w) => hay.includes(w));
      el.hidden = !match;
      if (match) {
        el.classList.add('in');
        if (term) {
          el.style.setProperty('--i', Math.min(shown, 12));
          el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
        } else {
          el.classList.remove('pop');
        }
        shown++;
      }
    });
    $$('.menu-cat').forEach((sec) => { sec.hidden = $$('.card:not([hidden])', sec).length === 0; });
    $('#menuEmpty').hidden = shown !== 0;
    $('#emptyTerm').textContent = searchInput.value.trim();
  }
  searchInput.addEventListener('input', applySearch);
  $('#clearSearch').addEventListener('click', () => { searchInput.value = ''; applySearch(); searchInput.focus(); });

  /* ---------- cart state ---------- */
  const STORE_KEY = 'wow-burger-cart-v1';
  let cart = loadCart();

  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORE_KEY));
      if (!Array.isArray(raw)) return [];
      return raw
        .filter((l) => l && byId[l.id] && Number.isInteger(l.qty) && l.qty > 0)
        .map((l) => {
          const opts = byId[l.id].options;
          const option = typeof l.option === 'string' && opts && opts.choices.includes(l.option) ? l.option : '';
          return { id: l.id, option, qty: Math.min(l.qty, 99) };
        });
    } catch (e) { return []; }
  }
  function saveCart() { try { localStorage.setItem(STORE_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable: cart still works this visit */ } }

  const lines = () => cart.map((l) => {
    const item = byId[l.id];
    const unit = toCents(item.price);
    return { ...l, item, unit, total: unit * l.qty };
  });
  const cartTotal = () => lines().reduce((s, l) => s + l.total, 0);
  const cartCount = () => cart.reduce((s, l) => s + l.qty, 0);

  function addToCart(id, option) {
    const opt = option || '';
    const existing = cart.find((l) => l.id === id && l.option === opt);
    if (existing) existing.qty = Math.min(existing.qty + 1, 99);
    else cart.push({ id, option: opt, qty: 1 });
    commit();
    toast('Added ' + byId[id].name + (opt ? ' (' + opt + ')' : '') + ' to cart');
    bumpCount();
  }
  function changeQty(id, option, delta) {
    const l = cart.find((x) => x.id === id && x.option === option);
    if (!l) return;
    l.qty += delta;
    if (l.qty <= 0) cart = cart.filter((x) => x !== l);
    if (l.qty > 99) l.qty = 99;
    commit();
  }
  function removeLine(id, option) { cart = cart.filter((l) => !(l.id === id && l.option === option)); commit(); }
  function clearCart() { cart = []; commit(); }
  function commit() { saveCart(); renderCart(); }

  const countEl = $('#cartCount');
  function bumpCount() {
    countEl.classList.remove('bump'); void countEl.offsetWidth; countEl.classList.add('bump');
  }

  function renderCart() {
    const n = cartCount();
    countEl.textContent = n > 99 ? '99+' : String(n);
    countEl.hidden = n === 0;
    $('#cartOpen').setAttribute('aria-label', n ? 'Open cart, ' + n + (n === 1 ? ' item' : ' items') : 'Open cart');

    const body = $('#cartBody');
    const ls = lines();
    $('#cartFoot').hidden = ls.length === 0;
    if (!ls.length) {
      body.innerHTML = '<div class="cart-empty"><strong>Your cart is empty</strong><p>Pick something tasty from the menu and it will show up here.</p><button type="button" class="btn btn--primary" data-close-cart>Browse the menu</button></div>';
      if (!$('#viewCheckout').hidden) showView('cart');
    } else {
      body.innerHTML = '<ul class="cart-list">' + ls.map((l) => (
        '<li class="cart-item" data-id="' + esc(l.id) + '" data-opt="' + esc(l.option) + '">' +
          '<img src="' + esc(imgSrc(l.item)) + '" data-label="' + esc(l.item.name) + '" alt="' + esc(l.item.name) + '" width="68" height="68">' +
          '<div>' +
            '<h4>' + esc(l.item.name) + '</h4>' +
            (l.option ? '<p class="cart-item__opt">' + esc(l.item.options.label) + ': ' + esc(l.option) + '</p>' : '') +
            '<p class="cart-item__unit">' + money(l.unit) + ' each</p>' +
            '<div class="qty" role="group" aria-label="Quantity for ' + esc(l.item.name) + '">' +
              '<button type="button" data-dec aria-label="Decrease quantity">−</button>' +
              '<output aria-live="polite">' + l.qty + '</output>' +
              '<button type="button" data-inc aria-label="Increase quantity">+</button>' +
            '</div>' +
          '</div>' +
          '<div class="cart-item__side"><span class="cart-item__line">' + money(l.total) + '</span>' +
            '<button type="button" class="remove" data-remove aria-label="Remove ' + esc(l.item.name) + ' from cart">Remove</button></div>' +
        '</li>'
      )).join('') + '</ul>';
    }
    const total = money(cartTotal());
    $('#subtotal').textContent = total;
    $('#total').textContent = total;
    $('#summaryTotal').textContent = total;
    $('#summaryList').innerHTML = ls.map((l) => (
      '<li><span>' + l.qty + ' × ' + esc(l.item.name) + (l.option ? '<small>' + esc(l.option) + '</small>' : '') + '</span><span>' + money(l.total) + '</span></li>'
    )).join('');
  }

  $('#cartBody').addEventListener('click', (e) => {
    if (e.target.closest('[data-close-cart]')) { closeDrawer(); document.getElementById('menu').scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' }); return; }
    const li = e.target.closest('.cart-item');
    if (!li) return;
    const id = li.dataset.id, opt = li.dataset.opt;
    if (e.target.closest('[data-inc]')) changeQty(id, opt, 1);
    else if (e.target.closest('[data-dec]')) changeQty(id, opt, -1);
    else if (e.target.closest('[data-remove]')) removeLine(id, opt);
  });
  $('#clearCart').addEventListener('click', () => {
    if (cart.length && window.confirm('Remove everything from your cart?')) clearCart();
  });

  /* ---------- drawer ---------- */
  const drawer = $('#drawer');
  const overlay = $('#overlay');
  let lastFocus = null;

  function openDrawer(view) {
    lastFocus = document.activeElement;
    showView(view || 'cart');
    overlay.hidden = false;
    requestAnimationFrame(() => overlay.classList.add('show'));
    drawer.classList.add('open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    setTimeout(() => $('#cartClose').focus(), 50);
  }
  function closeDrawer() {
    drawer.classList.remove('open');
    drawer.setAttribute('aria-hidden', 'true');
    overlay.classList.remove('show');
    document.body.classList.remove('no-scroll');
    setTimeout(() => { if (!drawer.classList.contains('open')) overlay.hidden = true; }, 320);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function showView(name) {
    $('#viewCart').hidden = name !== 'cart';
    $('#viewCheckout').hidden = name !== 'checkout';
    $('#drawerTitle').textContent = name === 'cart' ? 'Your cart' : 'Checkout';
    $('#sentNotice').hidden = true;
  }
  $('#cartOpen').addEventListener('click', () => openDrawer('cart'));
  $('#cartClose').addEventListener('click', closeDrawer);
  $('#keepBrowsing').addEventListener('click', closeDrawer);
  overlay.addEventListener('click', closeDrawer);
  $('#toCheckout').addEventListener('click', () => { if (cart.length) { showView('checkout'); $('#cName').focus(); } });
  $('#backToCart').addEventListener('click', () => showView('cart'));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (drawer.classList.contains('open') && !$('#optionDialog').open) closeDrawer();
      if (nav.classList.contains('open')) setNav(false);
    }
    // keep keyboard focus inside the open drawer
    if (e.key === 'Tab' && drawer.classList.contains('open') && !$('#optionDialog').open) {
      const f = $$('button, a[href], input, textarea, select', drawer).filter((el) => !el.disabled && el.offsetParent !== null);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  /* ---------- add-to-cart buttons + options dialog ---------- */
  const dialog = $('#optionDialog');
  let pendingItem = null;

  function openOptions(item) {
    pendingItem = item;
    const o = item.options;
    $('#optTitle').textContent = item.name;
    $('#optPrice').textContent = money(toCents(item.price));
    $('#optLegend').textContent = o.label + (o.required ? '' : ' (optional)');
    const choices = (o.required ? [] : [{ value: '', text: o.noneLabel || 'None' }]).concat(o.choices.map((c) => ({ value: c, text: c })));
    $('#optChoices').innerHTML = choices.map((c, i) => (
      '<label class="choice"><input type="radio" name="opt" value="' + esc(c.value) + '"' + (!o.required && i === 0 ? ' checked' : '') + '><span>' + esc(c.text) + '</span></label>'
    )).join('');
    $('#optErr').textContent = '';
    if (typeof dialog.showModal === 'function') dialog.showModal(); else dialog.setAttribute('open', '');
  }
  $('#optionForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const picked = $('input[name="opt"]:checked', dialog);
    if (pendingItem.options.required && !picked) { $('#optErr').textContent = 'Please choose one option to continue.'; return; }
    addToCart(pendingItem.id, picked ? picked.value : '');
    dialog.close();
  });
  $('#optCancel').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); }); // click on backdrop

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-add]');
    if (!btn) return;
    const item = byId[btn.dataset.add];
    if (!item) return;
    if (item.options) openOptions(item); else addToCart(item.id, '');
  });

  /* ---------- checkout + WhatsApp ---------- */
  const form = $('#checkoutForm');
  const addressField = $('#addressField');

  $$('input[name="type"]', form).forEach((r) => r.addEventListener('change', () => {
    const delivery = form.elements.type.value === 'Delivery';
    addressField.hidden = !delivery;
    if (!delivery) setError('cAddress', '');
  }));

  function setError(inputId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(inputId + 'Err');
    const field = input.closest('.field');
    err.textContent = msg;
    field.classList.toggle('invalid', !!msg);
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  }

  // Ethiopian mobile numbers: 09xxxxxxxx, 07xxxxxxxx, +2519xxxxxxxx, 2519xxxxxxxx
  const PHONE_RE = /^(?:\+?251|0)[79]\d{8}$/;

  function validate() {
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.replace(/[\s\-()]/g, '');
    const delivery = form.elements.type.value === 'Delivery';
    const address = form.elements.address.value.trim();
    let first = null;
    const check = (id, msg) => { setError(id, msg); if (msg && !first) first = id; };

    check('cName', name.length < 2 ? 'Please enter your name.' : '');
    check('cPhone', !phone ? 'Please enter your phone number.' : (!PHONE_RE.test(phone) ? 'Enter a valid phone number, e.g. 0911 23 45 67.' : ''));
    check('cAddress', delivery && address.length < 5 ? 'Please enter your delivery address (area, street or landmark).' : '');
    if (first) document.getElementById(first).focus();
    return !first;
  }
  ['cName', 'cPhone', 'cAddress'].forEach((id) => document.getElementById(id).addEventListener('input', () => {
    if (document.getElementById(id).closest('.field').classList.contains('invalid')) setError(id, '');
  }));

  function buildMessage(data) {
    const ls = lines();
    const out = [];
    out.push('*New order request — WOW Burger 4 Kilo*', '');
    out.push('*Customer*');
    out.push('Name: ' + data.name);
    out.push('Phone: ' + data.phone);
    out.push('Order type: ' + data.type);
    if (data.type === 'Delivery') out.push('Address: ' + data.address);
    out.push('', '*Items*');
    ls.forEach((l, i) => {
      out.push((i + 1) + '. ' + l.item.name + ' × ' + l.qty);
      if (l.option) out.push('   ' + l.item.options.label + ': ' + l.option);
      out.push('   ' + money(l.unit) + ' each = ' + money(l.total));
    });
    out.push('', '*Total: ' + money(cartTotal()) + '*');
    if (data.notes) out.push('', 'Notes: ' + data.notes);
    out.push('', 'Please confirm availability, any delivery fee and the final total. Thank you!');
    return out.join('\n');
  }

  function whatsappUrl(message) {
    return 'https://wa.me/' + RESTAURANT.whatsappNumber + '?text=' + encodeURIComponent(message);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!cart.length) { showView('cart'); return; }
    if (!validate()) return;
    const data = {
      name: form.elements.name.value.trim(),
      phone: form.elements.phone.value.trim(),
      type: form.elements.type.value,
      address: form.elements.address.value.trim(),
      notes: form.elements.notes.value.trim(),
    };
    const url = whatsappUrl(buildMessage(data));
    const a = document.createElement('a');
    a.href = url; a.target = '_blank'; a.rel = 'noopener noreferrer';
    document.body.appendChild(a); a.click(); a.remove();
    const note = $('#sentNotice');
    note.textContent = 'WhatsApp should now be open with your order ready to send. Press Send there. Your order is not placed until the restaurant confirms it. Your cart is kept until you clear it.';
    note.hidden = false;
  });

  /* ---------- storefront photo ---------- */
  const sf = $('#storefrontImg');
  sf.src = RESTAURANT.storefront || placeholder('WOW Burger 4 Kilo');

  /* ---------- init ---------- */
  renderCart();
  sweepImages();
  window.addEventListener('load', sweepImages);
})();
