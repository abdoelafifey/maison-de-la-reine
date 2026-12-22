/* Search: a full-width panel from the top. Pieces, categories and collections, no prices. */
(() => {
  const btns = [...document.querySelectorAll('[aria-controls="sr"]')];
  if (!btns.length) return;
  const P = [
    ["Regent Collar", "Necklaces", "silver-toned metal, clear stones", "Her Crown", "product-necklace-regent-collar.html", "images/regent-collar-1.webp"],
    ["Laurel Collar", "Necklaces", "silver-toned metal", "Her Crown", "product-necklace-laurel-collar.html", "images/laurel-collar-1.webp"],
    ["Ruby Cuff", "Bracelets", "gold-toned metal, red and clear stones", "Her Crown", "product-ruby-cuff.html", "images/ruby-cuff-1.webp"],
    ["Laurel Brooch", "Brooches", "gold-toned metal, clear stones", "Her Crown", "product-laurel-brooch.html", "images/laurel-brooch-1.webp"],
    ["Winged Brooch", "Brooches", "gold-toned metal, red stones", "Her Crown", "product-winged-brooch.html", "images/winged-brooch-1.webp"],
    ["Emerald Necklace", "Necklaces", "green and clear stones", "Her Power Stones", "product-emerald-necklace.html", "images/emerald-necklace-1.webp"],
    ["Sovereign Ring", "Rings", "silver-toned metal, red and clear stones", "Her Power Stones", "product-sovereign-ring.html", "images/sovereign-ring-1.webp"],
    ["Emerald Ring", "Rings", "silver-toned metal, green and clear stones", "Her Power Stones", "product-emerald-ring.html", "images/emerald-ring-1.webp"],
    ["Bloom Ring", "Rings", "silver-toned metal, clear stones", "Her Power Stones", "product-bloom-ring.html", "images/bloom-ring-1.webp"],
    ["Emerald Drops", "Earrings", "silver-toned metal, green and clear stones", "Her Power Stones", "product-earrings-emerald-drops.html", "images/emerald-drops-1.webp"],
    ["Garden Ring", "Rings", "silver-toned metal, blue, yellow and clear stones", "Her Jewellery", "product-garden-ring.html", "images/garden-ring-1.webp"],
    ["Sapphire Bracelet", "Bracelets", "silver-toned metal, blue and clear stones", "Her Jewellery", "product-sapphire-bracelet.html", "images/sapphire-bracelet-1.webp"],
    ["Colour Hoops", "Earrings", "blue, yellow and clear stones", "Her Jewellery", "product-colour-hoops.html", "images/colour-hoops-1.webp"],
    ["Contour Ring", "Rings", "gold-toned metal", "Her Jewellery", "product-contour-ring.html", "images/contour-ring-1.webp"],
    ["Stacked Ring", "Rings", "silver-toned metal, clear stones", "Her Jewellery", "product-stacked-ring.html", "images/stacked-ring-worn.webp"],
    ["Riviere Bracelet", "Bracelets", "silver-toned metal, clear stones", "Her Jewellery", "product-riviere-bracelet.html", "images/riviere-bracelet-1.webp"],
    ["Gold Lariat", "Necklaces", "gold-toned metal", "Her Legacy", "product-gold-lariat.html", "images/gold-lariat-1.webp"],
    ["White Gold Lariat", "Necklaces", "silver-toned metal", "Her Legacy", "product-white-gold-lariat.html", "images/white-gold-lariat-1.webp"],
    ["Diamond Lariat", "Necklaces", "silver-toned metal", "Her Legacy", "product-diamond-lariat.html", "images/diamond-lariat-1.webp"],
    ["Pearl Collar", "Necklaces", "pale beads, gold-toned metal", "Her Legacy", "product-pearl-collar.html", "images/pearl-collar-1.webp"],
    ["Sapphire Cascade", "Necklaces", "blue, yellow and clear stones", "Her Legacy", "product-sapphire-cascade.html", "images/sapphire-cascade-1.webp"],
    ["Leaf Pendant Gold", "Necklaces", "gold-toned metal", "Her Symbols", "product-leaf-pendant-gold.html", "images/leaf-pendant-gold-1.webp"],
    ["Leaf Pendant Two-tone", "Necklaces", "gold- and silver-toned metal", "Her Symbols", "product-leaf-pendant-two-tone.html", "images/leaf-pendant-two-tone-1.webp"],
    ["Leaf Pendant White Gold", "Necklaces", "silver-toned metal", "Her Symbols", "product-leaf-pendant-white-gold.html", "images/leaf-pendant-white-gold-1.webp"],
    ["Leaf Earrings", "Earrings", "silver-toned metal, clear stones", "Her Symbols", "product-leaf-earrings.html", "images/leaf-earrings-1.webp"],
    ["Regent Tiara", "Tiaras", "", "Her Crown", "product-regent-tiara.html", "images/png/regent-tiara.png"],
    ["Emerald Diadem", "Tiaras", "", "Her Crown", "product-tiara-emerald-diadem.html", "images/png/tiara-emerald-diadem.png"]
  ].map(([name, cat, words, col, url, image]) => ({ name, cat, words, col, url, image }));
  const CATS = ['Necklaces', 'Earrings', 'Rings', 'Bracelets', 'Tiaras', 'Brooches'];
  const COLS = ['Her Jewellery', 'Her Symbols', 'Her Power Stones', 'Her Legacy', 'Her Crown'];
  // on the home page links stay in the page; elsewhere they lead back to it, and collections to their own pages
  const H = document.getElementById('creations') && document.getElementById('sigRail') ? '' : 'index.html';
  const colPage = (c) => `collection-${c.toLowerCase().replace(/ /g, '-')}.html`;
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const single = (c) => ({ Earrings: 'Earrings', Brooches: 'Brooch' }[c] || c.replace(/s$/, ''));
  const tile = (p) => `<li><a class="srp" href="${p.url}" data-sr-go><span class="srp__img"><img src="${p.image}" alt="" loading="lazy"></span><span class="srp__n">${esc(p.name.replace(/^The /, ''))}</span><span class="srp__m">${esc(single(p.cat))}</span></a></li>`;
  const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
  const pick = ["product-earrings-emerald-drops.html", "product-emerald-necklace.html", "product-bloom-ring.html", "product-leaf-earrings.html"].map((url) => P.find((p) => p.url === url));

  const sr = document.createElement('div');
  sr.className = 'sr'; sr.id = 'sr'; sr.setAttribute('aria-hidden', 'true'); sr.setAttribute('data-lenis-prevent', '');
  sr.innerHTML = `<div class="sr__scrim" data-sr-close></div>
  <div class="sr__panel" role="dialog" aria-modal="true" aria-label="Search">
    <div class="sr__bar">
      <form class="sr__form" role="search" action="#">${ico('l-search')}<label class="vh" for="srQ">Search the Maison</label><input class="sr__in" id="srQ" type="search" placeholder="Search a piece, a stone, a collection" autocomplete="off" spellcheck="false"><button class="sr__clear" type="button" hidden>Clear</button></form>
      <button class="sr__close" type="button" data-sr-close>${ico('l-x')}<span>Close</span></button>
    </div>
    <div class="sr__body">
      <div class="sr__sug">
        <div class="sr__col"><p class="sr__h">Categories</p><div class="sr__links">${CATS.map((c) => `<a href="${H}#creations" data-sr-q="${c}">${c}</a>`).join('')}</div></div>
        <div class="sr__col"><p class="sr__h">Collections</p><div class="sr__links">${COLS.map((c) => `<a href="${colPage(c)}" data-sr-q="${c}">${c}</a>`).join('')}</div></div>
        <div class="sr__col sr__col--pcs"><p class="sr__h">Signature creations</p><ul class="sr__pcs">${pick.map(tile).join('')}</ul></div>
      </div>
      <div class="sr__res" hidden>
        <div class="sr__meta"><p class="sr__count" aria-live="polite"></p><div class="sr__also"></div></div>
        <ul class="sr__pcs"></ul>
        <p class="sr__none" hidden></p>
      </div>
    </div>
  </div>`;
  document.body.appendChild(sr);
  if (!document.getElementById('l-search')) {
    const sym = document.querySelector('svg symbol')?.parentNode;
    if (sym) sym.insertAdjacentHTML('beforeend', '<symbol id="l-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/></symbol>');
  }
  const q = sr.querySelector('#srQ'), sug = sr.querySelector('.sr__sug'), res = sr.querySelector('.sr__res');
  const grid = res.querySelector('.sr__pcs'), count = res.querySelector('.sr__count'), also = res.querySelector('.sr__also'), none = res.querySelector('.sr__none');
  const clear = sr.querySelector('.sr__clear');
  let opener = null;

  const run = () => {
    const raw = q.value.trim(); clear.hidden = !raw;
    if (!raw) { res.hidden = true; sug.hidden = false; return; }
    const terms = norm(raw).split(/\s+/).filter(Boolean);
    const hay = (p) => norm(`${p.name} ${p.cat} ${single(p.cat)} ${p.words} ${p.col}`);
    const hits = P.filter((p) => terms.every((t) => hay(p).includes(t)));
    const links = [...CATS.map((c) => [c, `${H}#creations`]), ...COLS.map((c) => [c, colPage(c)])]
      .filter(([c]) => terms.every((t) => norm(c).includes(t)));
    sug.hidden = true; res.hidden = false;
    const shown = hits;
    grid.innerHTML = shown.map(tile).join('');
    count.textContent = hits.length ? (hits.length > shown.length ? `${shown.length} of ${hits.length} pieces` : `${hits.length} ${hits.length === 1 ? 'piece' : 'pieces'}`) : '';
    also.innerHTML = links.map(([c, h]) => `<a href="${h}" data-sr-go>${c}</a>`).join('');
    none.hidden = !!hits.length || !!links.length;
    none.innerHTML = `Nothing in the Maison’s pieces matches “${esc(raw)}”. Our advisors can find it for you, <a href="${H}#services" data-sr-go>request an appointment</a>.`;
  };
  q.addEventListener('input', run);
  sr.querySelector('.sr__form').addEventListener('submit', (e) => { e.preventDefault(); const a = grid.querySelector('a') || also.querySelector('a'); if (a) a.click(); });
  clear.addEventListener('click', () => { q.value = ''; run(); q.focus(); });

  const set = (open, from) => {
    if (open === sr.classList.contains('is-open')) return;
    sr.classList.toggle('is-open', open);
    sr.setAttribute('aria-hidden', String(!open));
    btns.forEach((b) => b.setAttribute('aria-expanded', String(open)));
    document.body.classList.toggle('search-open', open);
    const l = window.__lenis; if (l) open ? l.stop() : (!document.body.classList.contains('menu-open') && l.start());
    if (open) { opener = from || null; setTimeout(() => q.focus({ preventScroll: true }), 80); }
    else if (opener) opener.focus({ preventScroll: true });
  };
  btns.forEach((b) => b.addEventListener('click', () => set(true, b)));
  sr.addEventListener('click', (e) => {
    const t = e.target.closest('[data-sr-close],[data-sr-go],[data-sr-q]');
    if (!t) return;
    if (t.hasAttribute('data-sr-q')) { e.preventDefault(); q.value = t.dataset.srQ; run(); q.focus(); return; }
    set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (!sr.classList.contains('is-open')) return;
    if (e.key === 'Escape') { set(false); return; }
    if (e.key !== 'Tab') return;
    const f = [...sr.querySelectorAll('input,button:not([hidden]),a[href]')].filter((x) => x.offsetParent);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });
})();
