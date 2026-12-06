/* Preview behaviour for design 3 (dizayn1). In a Shopify theme the rendering moves to Liquid. */
(() => {
  const P = window.PRODUCTS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const by = id => P.find(p => p.id === id), I = 'assets/images/', MAX = 6, LEN = 40, page = document.body.dataset.page, qs = new URLSearchParams(location.search);
  const gbp = n => new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP' }).format(n), esc = s => String(s).replace(/[&<>"]/g, c => `&#${c.charCodeAt()};`);
  const TYPES = { tablet: 'Tablet', bars: 'Chocolate bars', boxes: 'Chocolate boxes', bags: 'Bagged sweets', fudge: 'Gardiners of Scotland', shortbread: 'Shortbread' };
  const PRICES = { low: ['Under £5', 0, 5], mid: ['£5 to £10', 5, 10], high: ['£10 and over', 10, 999] };
  const FOCUS = { 215402857: '50% 88%', 215378778: '50% 88%', 215378774: '50% 88%', 835226975: '50% 92%', 835226879: '8% 50%', 835213684: '8% 50%', 835226863: '8% 50%', 835213722: '32% 50%' };
  const pos = p => `style="object-position:${FOCUS[p.id] || (p.type === 'bars' ? '50% 62%' : '50% 50%')}"`, url = p => 'product.html?id=' + p.id;
  const pic = (p, w = 600, lazy = ' loading="lazy"') => `<img src="${I + p.imgs[0]}" alt="" width="${w}" height="${w}" ${pos(p)}${lazy}>`;
  const wt = p => ((p.desc + ' ' + p.name).match(/\b\d{2,3}g\b/) || [])[0];
  const ic = { bag: '<path d="M4 9h16l-1.6 11H5.6zM8 9l3-6M16 9l-3-6M9.500 13v3.500M14.500 13v3.500"/>', menu: '<path d="M3 6h18M3 12h14M3 18h18"/>', l: '<path d="M15 5l-7 7 7 7"/>', r: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', f: '<path d="M3 7h18M3 12h18M3 17h18M8 5v4M16 10v4M10 15v4"/>' };
  const svg = k => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ic[k]}</svg>`;

  /* bag: products {id,n} and gift boxes {gift,n} */
  let cart = [], undo = null; const KEY = 'campbells-bag-3';
  try { cart = (JSON.parse(localStorage.getItem(KEY)) || []).filter(l => l.gift ? STEPS_OK(l.gift) : by(l.id)); } catch { cart = []; }
  function STEPS_OK(g) { return by(g.Tablet) && by(g.Bar) && by(g.Sweets) && g.Ribbon; }
  const giftPrice = g => ['Tablet', 'Bar', 'Sweets'].reduce((a, k) => a + by(g[k]).price, 0), unit = l => l.gift ? giftPrice(l.gift) : by(l.id).price;
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch {} count(); };
  const count = () => { const n = cart.reduce((a, l) => a + l.n, 0); $('.bag b').textContent = n || ''; $('.bag').setAttribute('aria-label', `Bag, ${n} item${n === 1 ? '' : 's'}`); };

  /* gift box */
  const RIB = { Purple: '#6a37a6', Blue: '#3a45cf', Orange: '#f08a1d', Pink: '#d42a62', Red: '#b3172b', Cream: '#efe7d2' };
  const bow = c => `<svg class="bow" viewBox="0 0 120 90" aria-hidden="true"><g fill="${c}" stroke="#0003" stroke-width="1"><path d="M56 42L34 84l10-3 5 8 15-42zM64 42l22 42-10-3-5 8-15-42z"/><path d="M60 38C44 8 10 4 8 22S36 50 60 42zM60 38C76 8 110 4 112 22S84 50 60 42z"/><rect x="50" y="29" width="20" height="20" rx="6"/></g><path d="M54 36C42 22 26 16 18 22M66 36c12-14 28-20 36-14" fill="none" stroke="#0004" stroke-width="2"/></svg>`;
  const gimg = (k, id) => k === 'Bar' ? `<img src="${I + id}_bar.jpg" alt="" width="500" height="790">` : pic(by(id), 440, '');
  const box = (g, small) => `<div class="box" style="--r:${RIB[g.Ribbon] || '#0000'}"><div class="c c1">${g.Bar ? gimg('Bar', g.Bar) : ''}</div><div class="c c2">${g.Tablet ? gimg('T', g.Tablet) : ''}</div><div class="c c3">${g.Sweets ? gimg('S', g.Sweets) : ''}</div>${g.Ribbon ? `<i class="r v"></i><i class="r h"></i>${bow(RIB[g.Ribbon])}` : ''}${g.Message && !small ? `<div class="tag${g.Message.length > 22 ? ' long' : ''}">${esc(g.Message)}</div>` : ''}</div>`;
  const SAMPLE = { Tablet: '215431526', Bar: '540717737', Sweets: '835239028', Ribbon: 'Orange', Message: 'Happy Christmas, Mum' };
  const show = (k, v) => k === 'Ribbon' || k === 'Message' ? v : by(v).name;
  const opts = g => `<dl class="opts">${Object.keys(SAMPLE).filter(k => g[k]).map(k => `<dt>${k}</dt><dd>${esc(show(k, g[k]))}</dd>`).join('')}</dl>`;

  /* frame */
  const cur = k => page === k ? ' aria-current="page"' : '', cat = (href, img, t, op = '50% 50%') => `<a class="cat" href="${href}"><img src="${I + img}" alt="" width="400" height="300" style="object-position:${op}" loading="lazy"><span>${t}</span></a>`;
  document.body.insertAdjacentHTML('afterbegin', `<a class="skip" href="#main">Skip to content</a>
  <div class="usp pad"><span>Questions? Call <a href="tel:+441683225263">01683 225 263</a></span><span>Great Taste producer</span><span>Open Thursday to Monday, 10.30 to 4.00</span></div>
  <header class="top pad"><button class="burger" aria-label="Menu" aria-expanded="false">${svg('menu')}</button><a class="logo" href="index.html"><img src="${I}logo.svg" width="221" height="63" alt="Campbells Chocolatier, home"></a>
  <nav aria-label="Main"><button aria-expanded="false" aria-controls="mega">Shop</button><div class="mega pad" id="mega" hidden><div><h3>By type</h3><ul><li><a href="shop.html">Everything</a></li>${Object.entries(TYPES).map(([k, v]) => `<li><a href="shop.html?type=${k}">${v}</a></li>`).join('')}</ul></div><div><h3>By price</h3><ul>${Object.entries(PRICES).map(([k, v]) => `<li><a href="shop.html?price=${k}">${v[0]}</a></li>`).join('')}</ul></div><div class="two">${cat('gift.html', '784518498_0.jpg', 'Build a gift box')}${cat('shop.html?type=tablet', 'pour.jpg', 'Shop tablet', '50% 80%')}</div></div>
  <a href="gift.html"${cur('gift')}>Build a gift box</a><a href="index.html#ticket">Golden Ticket</a><a href="index.html#us">About us</a><a href="#visit">Visit</a></nav><a class="bag" href="bag.html">${svg('bag')}<b class="num"></b></a></header>`);
  document.body.insertAdjacentHTML('beforeend', `<section class="visit pad" id="visit"><div><h2>Come and see us in Moffat</h2><p>1 Bath Place, High Street, Moffat DG10 9HJ. Open Thursday to Monday, 10.30 to 4.00.</p></div><a class="btn" href="tel:+441683225263">Call the shop</a></section>
  <footer class="foot"><div class="g pad"><div><img class="logo" src="${I}logo.svg" width="221" height="63" alt="Campbells Chocolatier"><p>Scottish tablet and handmade Belgian chocolate.</p><img class="gt" src="${I}great-taste.jpg" width="472" height="472" alt="Great Taste Producer" loading="lazy"></div>
  <div><h3>Shop</h3><ul>${Object.entries(TYPES).map(([k, v]) => `<li><a href="shop.html?type=${k}">${v}</a></li>`).join('')}</ul></div><div><h3>Campbells</h3><ul><li><a href="index.html#us">About us</a></li><li><a href="index.html#ticket">Golden Ticket</a></li><li><a href="https://instagram.com/themoffatchocolatier">Instagram</a></li></ul></div><div><h3>Contact</h3><p><a href="tel:+441683225263">01683 225 263</a><br><a href="mailto:shop@campbellsfudge.co.uk" style="overflow-wrap:anywhere">shop@campbellsfudge.co.uk</a></p></div></div><div class="end pad"><span>© 2026 Campbells Fudge Ltd</span><span>Design concept, not the live shop</span></div></footer>
  <dialog class="side" id="bagd" aria-labelledby="bh"><div class="in"><div class="hd"><div><h2 id="bh">Your bag</h2><button class="round" data-close aria-label="Close bag">${svg('x')}</button></div></div><div class="body" data-lines></div><div class="ft" data-sum></div></div></dialog><div class="vh" aria-live="polite" id="live"></div>`);
  count();
  const bagd = $('#bagd'), say = t => { $('#live').textContent = t; }, mega = $('#mega'), shopBtn = $('nav>button');
  const setMega = o => { mega.hidden = !o; shopBtn.setAttribute('aria-expanded', o); }, setMenu = o => { document.body.classList.toggle('menu', o); $('.burger').setAttribute('aria-expanded', o); $('.burger').innerHTML = svg(o ? 'x' : 'menu'); if (!o) setMega(false); };
  shopBtn.onclick = () => setMega(mega.hidden); $('.burger').onclick = () => setMenu(!document.body.classList.contains('menu'));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !$('dialog[open]')) { const o = !mega.hidden; setMenu(false); if (o && shopBtn.offsetParent) shopBtn.focus(); } });
  document.addEventListener('click', e => { if (e.target.closest('nav a')) setMenu(false); else if (!e.target.closest('header')) setMega(false); });

  const exi = p => `<div class="exi">${pic(p, 64)}<span>${esc(p.name)}<br><b class="num">${gbp(p.price)}</b></span><button data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">Add</button></div>`;
  function drawBag() {
    const lines = (undo ? `<div class="undo"><span>Removed</span><button class="txt" data-undo>Undo</button></div>` : '') + (cart.length ? cart.map((l, i) => { const p = l.gift ? null : by(l.id), nm = p ? p.name : 'Gift box';
      return `<div class="li">${p ? pic(p, 88, '') : box(l.gift, 1)}${p ? `<a class="nm" href="${url(p)}">${esc(nm)}</a>` : `<span class="nm">${nm}</span>`}<b class="num">${gbp(unit(l) * l.n)}</b>${p ? '' : `<details class="sel"><summary>What’s inside</summary>${opts(l.gift)}</details>`}<div class="q"><div class="qty"><button data-c="-1" data-i="${i}" aria-label="One fewer ${esc(nm)}"${l.n < 2 ? ' disabled' : ''}>−</button><output class="num">${l.n}</output><button data-c="1" data-i="${i}" aria-label="One more ${esc(nm)}"${l.n >= MAX ? ' disabled' : ''}>+</button></div><button class="txt" data-rm="${i}" aria-label="Remove ${esc(nm)}">Remove</button></div></div>`; }).join('') : `<p style="padding-top:16px">Your bag is empty.</p><a class="btn" href="shop.html">Shop all sweets</a>`);
    const t = cart.reduce((a, l) => a + unit(l) * l.n, 0), more = ['784573017', '215378771'].map(by).filter(p => !cart.some(l => l.id === p.id));
    const sum = cart.length ? `${more.length ? `<b>Add something small</b><div class="ex">${more.map(exi).join('')}</div>` : ''}<div class="tot"><span>Total</span><span class="num">${gbp(t)}</span></div><button class="btn buy full num" data-pay>Checkout - ${gbp(t)}</button><p role="status">Delivery is worked out at checkout.</p>` : '';
    $$('[data-lines]').forEach(e => { e.innerHTML = lines; }); $$('[data-sum]').forEach(e => { e.innerHTML = sum; e.hidden = !sum; });
  }
  const openBag = () => { drawBag(); if (page !== 'bag' && !bagd.open) bagd.showModal(); };
  const put = line => { const s = JSON.stringify(line.gift || line.id), f = cart.find(l => JSON.stringify(l.gift || l.id) === s); if (f) f.n = Math.min(MAX, f.n + line.n); else cart.push(line); undo = null; save(); say('Added to your bag'); openBag(); };
  document.addEventListener('click', e => {
    const t = e.target, g = s => t.closest(s), root = g('.in,.bagpage') || document;
    if (g('.bag') && page !== 'bag' && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); undo = null; openBag(); }
    if (g('[data-close]')) g('dialog').close(); if (t.matches('dialog') && e.clientX < t.getBoundingClientRect().left) t.close();
    if (g('[data-add]')) { const b = g('[data-add]'); put({ id: b.dataset.add, n: b.dataset.main ? +$('#q').value : 1 }); }
    if (g('[data-c]')) { const b = g('[data-c]'), { c, i } = b.dataset; cart[i].n = Math.max(1, Math.min(MAX, cart[i].n + +c)); undo = null; save(); drawBag(); const n = $(`[data-c="${c}"][data-i="${i}"]`, root); (n.disabled ? $(`[data-c="${-c}"][data-i="${i}"]`, root) : n).focus(); }
    if (g('[data-rm]')) { undo = JSON.stringify(cart); cart.splice(g('[data-rm]').dataset.rm, 1); save(); drawBag(); say('Removed'); $('[data-undo]', root).focus(); }
    if (g('[data-undo]')) { cart = JSON.parse(undo); undo = null; save(); drawBag(); $('[data-rm]', root).focus(); }
    if (g('[data-pay]')) g('[data-pay]').nextElementSibling.textContent = 'This is a design preview, so no order has been placed.';
    if (g('[data-q]')) $('#q').value = Math.max(1, Math.min(MAX, +$('#q').value + +g('[data-q]').dataset.q));
    if (g('[data-go]')) { const r = $('#' + g('[data-go]').dataset.rail); r.scrollBy({ left: g('[data-go]').dataset.go * r.clientWidth * .8, behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' }); }
  });
  if (page === 'bag') drawBag();

  const card = p => `<article class="card"><div class="im"><a class="ph" href="${url(p)}" tabindex="-1" aria-hidden="true">${pic(p)}</a>${/Great Taste winner/.test(p.desc) ? '<span class="st">Great Taste winner</span>' : p.id === '215378778' ? '<span class="st">Until Christmas</span>' : ''}<button class="round" data-add="${p.id}" aria-label="Add ${esc(p.name)} to bag">${svg('bag')}</button></div><h3><a href="${url(p)}">${esc(p.name)}</a></h3><div class="meta"><span>${TYPES[p.type]}</span>${wt(p) ? `<span>${wt(p)}</span>` : ''}</div><div class="price num">${gbp(p.price)}</div></article>`;
  const arrows = id => `<div class="arrows"><button class="round" data-go="-1" data-rail="${id}" aria-label="Scroll back">${svg('l')}</button><button class="round" data-go="1" data-rail="${id}" aria-label="Scroll on">${svg('r')}</button></div>`;
  $$('[data-arrows]').forEach(e => { e.outerHTML = arrows(e.dataset.arrows); }); $$('[data-box]').forEach(e => { e.innerHTML = box(SAMPLE); });

  if (page === 'home') {
    $('#fest').innerHTML = [['215378778', 'Orange and cinnamon'], ['835226879', 'Milk and dark'], ['835226975', 'With crystallised flowers'], ['784518498', 'In dark chocolate'], ['835213722', 'Salted caramel fudge'], ['478408354', 'All butter']].map(([id, s]) => { const p = by(id); return `<a class="pick" href="${url(p)}">${pic(p)}<span><small>${s}</small><b>${esc(p.name.replace(' box 12s', ', box of 12').replace(' in Dark Chocolate', ''))}</b><i class="num">${gbp(p.price)}</i></span></a>`; }).join('');
    $('.cats').innerHTML = [['shop.html?type=tablet', '215431526_0.jpg', 'Tablet'], ['shop.html?type=bars', '540812317_0.jpg', 'Chocolate bars', '50% 62%'], ['shop.html?type=boxes', '835226975_0.jpg', 'Chocolate boxes', '50% 75%'], ['shop.html?type=bags', '784573017_0.jpg', 'Bagged sweets', '50% 80%'], ['shop.html?type=fudge', '835213722_0.jpg', 'Gardiners of Scotland'], ['shop.html?type=shortbread', '478408354_0.jpg', 'Shortbread', '50% 30%'], ['shop.html?price=low', '784567769_0.jpg', 'Sweets under £5', '50% 80%'], ['gift.html', '784518498_0.jpg', 'Build a gift box', '50% 30%']].map(a => cat(...a)).join('');
    const T = ['tablet', 'bars', 'bags'], tab = k => { $('#tabs').innerHTML = T.map(t => `<button class="tab" aria-pressed="${t === k}" data-t="${t}">${TYPES[t]}</button>`).join(''); $('#prod').innerHTML = P.filter(p => p.type === k).map(card).join(''); $('#prod').scrollLeft = 0; $('#all').href = 'shop.html?type=' + k; };
    tab('tablet'); $('#tabs').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { tab(b.dataset.t); $(`[data-t="${b.dataset.t}"]`).focus(); } };
    $('.insta').innerHTML = ['784518493_close.jpg', '784572005_close.jpg', '835226975_close.jpg', '784573017_close.jpg', '835226879_close.jpg', '784567769_close.jpg'].map(f => `<img src="${I + f}" alt="" width="440" height="440" loading="lazy">`).join('');
  }

  if (page === 'shop') {
    const type = (qs.get('type') || '').split(',').filter(t => TYPES[t]), price = PRICES[qs.get('price')] ? qs.get('price') : '', sort = ['low', 'high'].includes(qs.get('sort')) ? qs.get('sort') : '';
    const go = (t, p, s) => { const q = new URLSearchParams(); if (t.length) q.set('type', t.join()); if (p) q.set('price', p); if (s) q.set('sort', s); location.href = 'shop.html' + (q.size ? '?' + q : ''); };
    const one = type.length === 1 ? type[0] : '', H = { tablet: ['Our family recipe, around 100 years old, in five flavours.', 'pour.jpg', '50% 85%'], bars: ['Ten 100g bars of handmade Belgian chocolate.', '540812317_bar.jpg', '50% 18%'], boxes: ['Champagne truffles and flower-topped creams, made by hand.', '835226975_0.jpg', '50% 78%'], bags: ['Macaroon, puff candy, ginger and Turkish delight.', '835239028_0.jpg', '50% 95%'], fudge: ['Fudge and Edinburgh rock from Gardiners of Scotland.', '835213722_0.jpg', '50% 60%'], shortbread: ['All-butter Scottish shortbread from Chrystal’s.', '478408354_0.jpg', '50% 22%'] }[one] || ['Tablet, Belgian chocolate and a few favourites from other makers.', '784518498_0.jpg', '50% 75%'];
    $('h1').textContent = one ? TYPES[one] : price && !type.length ? PRICES[price][0] : 'All our sweets'; $('#intro').textContent = H[0]; const im = $('.hero img'); im.src = I + H[1]; im.style.objectPosition = H[2];
    let l = P.filter(p => (!type.length || type.includes(p.type)) && (!price || p.price >= PRICES[price][1] && p.price < PRICES[price][2])); if (sort) l.sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price);
    $('.shelf').innerHTML = l.length ? l.map(card).join('') : '<p>Nothing matches those filters. <a href="shop.html">Show everything</a></p>'; $('#n').textContent = `${l.length} product${l.length === 1 ? '' : 's'}`;
    $('#sort').value = sort; $('#sort').onchange = e => go(type, price, e.target.value);
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="filt" aria-labelledby="fh"><form class="in"><div class="hd"><div><h2 id="fh">Filter by</h2><button type="button" class="round" data-close aria-label="Close filters">${svg('x')}</button></div></div><div class="body"><fieldset><legend>Type</legend>${Object.entries(TYPES).map(([k, v]) => `<label><input type="checkbox" name="t" value="${k}"${type.includes(k) ? ' checked' : ''}>${v}</label>`).join('')}</fieldset><fieldset><legend>Price</legend><label><input type="radio" name="p" value=""${price ? '' : ' checked'}>Any price</label>${Object.entries(PRICES).map(([k, v]) => `<label><input type="radio" name="p" value="${k}"${price === k ? ' checked' : ''}>${v[0]}</label>`).join('')}</fieldset></div><div class="ft"><button class="btn full">Show products</button></div></form></dialog>`);
    $('#fopen').insertAdjacentHTML('afterbegin', svg('f')); $('#fopen').onclick = () => $('#filt').showModal(); $('#filt form').onsubmit = e => { e.preventDefault(); const f = new FormData(e.target); go(f.getAll('t'), f.get('p'), sort); };
  }

  const ac = (a, b) => `<details class="ac"><summary>${a}</summary><p>${b}</p></details>`, allergy = 'Have an allergy? Call us on <a href="tel:+441683225263">01683 225 263</a> before you order.';
  const qty = '<div class="qty"><button data-q="-1" aria-label="One fewer">−</button><output id="q" class="num">1</output><button data-q="1" aria-label="One more">+</button></div>';
  if (page === 'product') {
    const p = by(qs.get('id')) || by('215431526'); document.title = p.name + ' | Campbells Chocolatier';
    const ex = P.filter(x => x.type !== p.type && ['784573017', '540717737', '215378771'].includes(x.id)).slice(0, 2);
    $('.pdp').innerHTML = `<div><img class="main" src="${I + p.imgs[0]}" alt="${esc(p.name)}" width="1100" height="1100" ${pos(p)} fetchpriority="high">${p.imgs.length > 1 ? `<div class="th">${p.imgs.map((f, i) => `<button aria-pressed="${!i}" aria-label="Show photo ${i + 1}" data-f="${f}"><img src="${I + f}" alt="" width="76" height="76"></button>`).join('')}</div>` : ''}</div><div class="info"><nav class="crumb" aria-label="Breadcrumb"><a href="shop.html">Shop</a> / <a href="shop.html?type=${p.type}">${TYPES[p.type]}</a></nav><h1>${esc(p.name)}</h1><div class="price num">${gbp(p.price)}</div><p>${esc(p.desc)}</p><div class="buyrow">${qty}<button class="btn buy" data-add="${p.id}" data-main="1">Add to bag</button></div><b>Goes well with</b><div class="ex">${ex.map(exi).join('')}</div><div>${ac('Allergens', allergy)}${ac('Delivery', 'Worked out at checkout.')}${ac('Visit the shop', '1 Bath Place, High Street, Moffat DG10 9HJ. Open Thursday to Monday, 10.30 to 4.00.')}</div></div>`;
    $('.pdp').addEventListener('click', e => { const t = e.target.closest('[data-f]'); if (t) { $('.main').src = I + t.dataset.f; $('.main').style.objectPosition = t.dataset.f === p.imgs[0] ? FOCUS[p.id] || '' : '50% 50%'; $$('.th button').forEach(b => b.setAttribute('aria-pressed', b === t)); } });
    const same = P.filter(x => x.type === p.type && x !== p); $('#more').innerHTML = [...same, ...P.filter(x => x.type === 'bags' && x !== p && !same.includes(x))].slice(0, 8).map(card).join('');
  }

  if (page === 'gift') {
    const S = [['Tablet', 'tablet', 'Choose a tablet'], ['Bar', 'bars', 'Choose a chocolate bar'], ['Sweets', 'bags', 'Choose a bag of sweets'], ['Ribbon', null, 'Choose a ribbon'], ['Message', null, 'Write the tag']];
    const min = ['tablet', 'bars', 'bags'].reduce((a, t) => a + Math.min(...P.filter(p => p.type === t).map(p => p.price)), 0);
    let at = 0, g = {}, done = false;
    document.body.insertAdjacentHTML('beforeend', `<dialog class="side" id="gift" aria-labelledby="gh"><div class="in"><div class="hd"><div><h2 id="gh">Build a gift box</h2><button class="round" data-close aria-label="Close">${svg('x')}</button></div><span id="st"></span><div class="dots" aria-hidden="true"></div></div><div class="body"></div><div class="ft"><details class="sel" hidden><summary>Your box so far</summary><div></div></details><p class="hint" role="status"></p><div class="nav"><button class="btn line" id="back">Back</button><button class="btn buy num" id="next"></button></div></div></div></dialog>`);
    const d = $('#gift'), B = $('.body', d), sofar = () => ['Tablet', 'Bar', 'Sweets'].reduce((a, k) => a + (g[k] ? by(g[k]).price : 0), 0);
    const foot = () => { const ok = at === 4 || g[S[at][0]], t = sofar(); $('#next').setAttribute('aria-disabled', !ok); $('#next').textContent = (at === 4 ? 'Done' : 'Next') + (t ? ' - ' + gbp(t) : ''); $('#back').hidden = !at; $('.hint').textContent = ''; const s = $('.ft .sel', d); s.hidden = !t; $('div', s).innerHTML = opts(g); };
    const draw = () => { const [k, type, h] = S[at]; $('#st').textContent = `Step ${at + 1} of 5`; $('.dots').innerHTML = S.map((_, i) => `<i class="${i < at ? 'was' : i === at ? 'now' : ''}"></i>`).join('');
      B.innerHTML = `<h3 tabindex="-1">${h}</h3>` + (k === 'Message' ? `<label class="field"><input maxlength="${LEN}" aria-label="Message on the tag" autocomplete="off" placeholder="Add a message (optional)" value="${esc(g.Message || '')}"><span class="num" id="c">${(g.Message || '').length}/${LEN}</span></label><div class="pv">${box(g)}</div>`
        : `<div class="tiles">${(type ? P.filter(p => p.type === type).map(p => [p.id, gimg(k, p.id), esc(p.name), gbp(p.price)]) : Object.entries(RIB).map(([n, c]) => [n, bow(c), n, ''])).map(([v, im, n, s]) => `<button class="tile" data-v="${v}" aria-pressed="${g[k] === v}">${im}${n}${s ? `<small class="num">${s}</small>` : ''}</button>`).join('')}</div>`);
      B.scrollTop = 0; foot(); $('h3', B).focus(); };
    B.onclick = e => { const b = e.target.closest('.tile'); if (b) { g[S[at][0]] = b.dataset.v; $$('.tile', B).forEach(t => t.setAttribute('aria-pressed', t === b)); foot(); paint(); } };
    B.oninput = e => { g.Message = e.target.value; $('#c').textContent = `${g.Message.length}/${LEN}`; $('.pv').innerHTML = box(g); foot(); };
    $('#next').onclick = () => { if ($('#next').getAttribute('aria-disabled') === 'true') { $('.hint').textContent = S[at][2] + ' to carry on.'; return; } if (at < 4) { at++; draw(); } else { g.Message = (g.Message || '').trim(); done = true; paint(); d.close(); } };
    $('#back').onclick = () => { at--; draw(); };
    const start = () => { at = 0; d.showModal(); draw(); }, main = $('#main-btn');
    const paint = () => { $('#stage').innerHTML = box(Object.keys(g).length ? g : SAMPLE); $('#cap').textContent = Object.keys(g).length ? 'Your box' : 'An example box. Yours is drawn here as you choose.'; $('.info .price').textContent = done ? gbp(giftPrice(g)) : 'From ' + gbp(min); main.textContent = done ? `Add to bag - ${gbp(giftPrice(g))}` : 'Start your box';
      const pl = $('.pills'); pl.hidden = !done; pl.innerHTML = done ? Object.keys(SAMPLE).filter(k => g[k]).map(k => `<span>${esc(k === 'Ribbon' ? g[k] + ' ribbon' : show(k, g[k]))}</span>`).join('') + '<button id="edit">Edit</button>' : ''; if (done) $('#edit').onclick = start; };
    d.addEventListener('close', paint); main.onclick = () => { if (!done) return start(); put({ gift: { ...g }, n: 1 }); g = {}; done = false; paint(); };
    $('#acs').innerHTML = ac('What’s in the box', 'One bag of tablet, one 100g chocolate bar and one bag of sweets, all chosen by you.') + ac('Allergens', allergy) + ac('Delivery', 'Worked out at checkout.'); paint();
  }
  if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
})();
