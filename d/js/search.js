/* Search: a full-width panel from the top. Pieces, categories and collections, no prices. */
(() => {
  const btns = [...document.querySelectorAll('[aria-controls="sr"]')];
  if (!btns.length) return;
  const P = [
    ['The Regent Tiara', 'Tiaras', 'ruby diamonds pearls crown', 'Le Couronnement 2027', 'regent-tiara', 'images/png/regent-tiara.png'],
    ['The Emerald Diadem', 'Tiaras', 'emeralds diamonds crown diadem', 'Le Couronnement 2027', 'tiara-emerald-diadem', 'images/png/tiara-emerald-diadem.png'],
    ['The Regent Collar', 'Necklaces', 'diamonds collar', 'Le Couronnement 2027', 'necklace-regent-collar', 'images/regent-collar-1.webp'],
    ['The Laurel Collar', 'Necklaces', 'collar laurel', 'Le Couronnement 2027', 'necklace-laurel-collar', 'images/laurel-collar-1.webp'],
    ['The Pearl Collar', 'Necklaces', 'pearls collar', 'Le Couronnement 2027', 'pearl-collar', 'images/pearl-collar-1.webp'],
    ['The Sapphire Cascade', 'Necklaces', 'sapphires diamonds cascade', 'Le Couronnement 2027', 'sapphire-cascade', 'images/sapphire-cascade-1.webp'],
    ['The Ruby Cuff', 'Bracelets', 'ruby diamonds cuff', 'Le Couronnement 2027', 'ruby-cuff', 'images/ruby-cuff-1.webp'],
    ['The Laurel Brooch', 'Brooches', 'diamonds laurel brooch', 'Le Couronnement 2027', 'laurel-brooch', 'images/laurel-brooch-1.webp'],
    ['The Winged Brooch', 'Brooches', 'rubies diamonds wings brooch', 'Le Couronnement 2027', 'winged-brooch', 'images/winged-brooch-1.webp'],
    ['The Emerald Necklace', 'Necklaces', 'emeralds diamonds', 'Les Pierres de la Reine', 'emerald-necklace', 'images/emerald-necklace-1.webp'],
    ['The Sovereign Ring', 'Rings', 'ruby diamonds', 'Les Pierres de la Reine', 'sovereign-ring', 'images/sovereign-ring-1.webp'],
    ['The Emerald Ring', 'Rings', 'emerald diamonds', 'Les Pierres de la Reine', 'emerald-ring', 'images/emerald-ring-1.webp'],
    ['The Garden Ring', 'Rings', 'sapphires diamonds', 'Les Pierres de la Reine', 'garden-ring', 'images/garden-ring-1.webp'],
    ['The Bloom Ring', 'Rings', 'diamonds flower', 'Les Pierres de la Reine', 'bloom-ring', 'images/bloom-ring-1.webp'],
    ['The Sapphire Bracelet', 'Bracelets', 'sapphires diamonds', 'Les Pierres de la Reine', 'sapphire-bracelet', 'images/sapphire-bracelet-1.webp'],
    ['The Emerald Drops', 'Earrings', 'emeralds diamonds', 'Les Pierres de la Reine', 'emerald-drops', 'images/emerald-drops-1.webp'],
    ['The Colour Hoops', 'Earrings', 'sapphires diamonds hoops', 'Les Pierres de la Reine', 'colour-hoops', 'images/colour-hoops-1.webp'],
    ['The Leaf Pendant', 'Necklaces', 'diamonds leaf pendant', 'L’Héritage', 'leaf-pendant', 'images/leaf-pendant-1.webp'],
    ['The Two-tone Leaf Pendant', 'Necklaces', 'diamonds leaf pendant', 'L’Héritage', 'two-tone-leaf-pendant', 'images/two-tone-leaf-pendant-1.webp'],
    ['The White Leaf Pendant', 'Necklaces', 'diamonds leaf pendant', 'L’Héritage', 'white-leaf-pendant', 'images/white-leaf-pendant-1.webp'],
    ['The Gold Lariat', 'Necklaces', 'gold lariat', 'L’Héritage', 'gold-lariat', 'images/gold-lariat-1.webp'],
    ['The White Lariat', 'Necklaces', 'white gold lariat', 'L’Héritage', 'white-lariat', 'images/white-lariat-1.webp'],
    ['The Diamond Lariat', 'Necklaces', 'diamonds lariat', 'L’Héritage', 'diamond-lariat', 'images/diamond-lariat-1.webp'],
    ['The Leaf Earrings', 'Earrings', 'diamonds leaf', 'L’Héritage', 'leaf-earrings', 'images/leaf-earrings-1.webp'],
    ['The Contour Ring', 'Rings', 'gold band', 'L’Héritage', 'contour-ring', 'images/contour-ring-1.webp'],
    ['The Stacked Ring', 'Rings', 'diamonds stack', 'L’Héritage', 'stacked-ring', 'images/stacked-ring-1.webp'],
    ['The Rivière Bracelet', 'Bracelets', 'diamonds riviere', 'L’Héritage', 'riviere-bracelet', 'images/riviere-bracelet-1.webp'],
  ].map(([name, cat, words, col, img, src]) => ({ name, cat, words, col, img, src }));
  const CATS = ['Necklaces', 'Earrings', 'Rings', 'Bracelets', 'Tiaras'];
  const COLS = ['Le Couronnement 2027', 'Les Pierres de la Reine', 'L’Héritage'];
  // on the home page links stay in the page; elsewhere they lead back to it, and collections to their own pages
  const H = document.getElementById('creations') ? '' : 'index.html';
  const SLUG = {'Le Couronnement 2027': 'le-couronnement-2027', 'Les Pierres de la Reine': 'les-pierres-de-la-reine', 'L’Héritage': 'l-heritage'};
  const colPage = (c) => `collection-${SLUG[c]}.html`;
  const STONE = { rubies: 'Rubies', ruby: 'Ruby', emerald: 'Emerald', emeralds: 'Emeralds', sapphire: 'Sapphire', sapphires: 'Sapphires', 'pink': 'Pink sapphires', pearls: 'Pearls', diamonds: 'Diamonds' };
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const single = (c) => c.replace(/s$/, '');
  const stoneOf = (p) => { const w = p.words.split(' ')[0]; return STONE[w] || ''; };
  const tile = (p) => `<li><a class="srp" href="product-${p.img}.html" data-sr-go><span class="srp__img"><img src="${p.src}" alt="" loading="lazy"></span><span class="srp__n">${esc(p.name.replace(/^The /, ''))}</span><span class="srp__m">${esc(single(p.cat))}${stoneOf(p) ? ', ' + esc(stoneOf(p)) : ''}</span></a></li>`;
  const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
  const pick = ['emerald-necklace', 'sovereign-ring', 'ruby-cuff', 'diamond-lariat'].map((k) => P.find((p) => p.img === k));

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
    const hay = (p) => norm(`${p.name} ${p.cat} ${single(p.cat)} ${p.words} ${p.col} gold yellow gold`);
    const hits = P.filter((p) => terms.every((t) => hay(p).includes(t)));
    const links = [...CATS.map((c) => [c, `${H}#creations`]), ...COLS.map((c) => [c, colPage(c)])]
      .filter(([c]) => terms.every((t) => norm(c).includes(t)));
    sug.hidden = true; res.hidden = false;
    const shown = hits.slice(0, 6);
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
