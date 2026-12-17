/* Search: a full-width panel from the top. Pieces, categories and collections, no prices. */
(() => {
  const btns = [...document.querySelectorAll('[aria-controls="sr"]')];
  if (!btns.length) return;
  const P = [
    ['The Emerald Drops', 'Earrings', 'green clear stones', 'Her Jewellery', 'ruby-drop'],
    ['The Leaf Earrings', 'Earrings', 'clear stones leaf', 'Her Symbols', 'fan-drops'],
    ['The Sapphire Clusters', 'Earrings', 'sapphires diamonds', 'Her Power Stones', 'earrings-sapphire-clusters'],
    ['The Emerald Necklace', 'Necklaces', 'green clear stones', 'Her Jewellery', 'emerald-pendant'],
    ['The Ruby Rivière', 'Necklaces', 'rubies diamonds riviere', 'Her Legacy', 'necklace-ruby-riviere'],
    ['The Laurel Collar', 'Necklaces', 'diamonds laurel', 'Her Symbols', 'necklace-laurel-collar'],
    ['The Sovereign Ring', 'Rings', 'red clear stones', 'Her Power Stones', 'sovereign-ring'],
    ['The Emerald Ring', 'Rings', 'green clear stones', 'Her Power Stones', 'emerald-ring'],
    ['The Ruby Bombé', 'Rings', 'rubies diamonds cocktail bombe', 'Her Power Stones', 'ring-ruby-bombe'],
    ['The Ruby Cuff', 'Bracelets', 'red clear stones gold', 'Her Legacy', 'ruby-cuff'],
    ['The Emerald Line', 'Bracelets', 'emeralds diamonds', 'Her Legacy', 'bracelet-emerald-line'],
    ['The Laurel Bangle', 'Bracelets', 'diamonds laurel bangle', 'Her Symbols', 'bracelet-laurel-bangle'],
    ['The Regent Tiara', 'Tiaras', 'ruby diamonds pearls crown', 'Her Crown', 'regent-tiara'],
    ['The Emerald Diadem', 'Tiaras', 'emeralds diamonds crown diadem', 'Her Crown', 'tiara-emerald-diadem'],
    ['The Pearl Fringe', 'Tiaras', 'pearls diamonds crown', 'Her Crown', 'tiara-pearl-fringe'],
    ['The Laurel Brooch', 'Brooches', 'diamonds laurel crown', 'Her Symbols', 'laurel-brooch'],
  ].map(([name, cat, words, col, img]) => ({ name, cat, words, col, img }));
  const CATS = ['Necklaces', 'Earrings', 'Rings', 'Bracelets', 'Tiaras'];
  const COLS = ['Her Jewellery', 'Her Symbols', 'Her Power Stones', 'Her Legacy', 'Her Crown'];
  const STONE = { rubies: 'Rubies', ruby: 'Ruby', emerald: 'Emerald', emeralds: 'Emeralds', sapphire: 'Sapphire', sapphires: 'Sapphires', 'pink': 'Pink sapphires', pearls: 'Pearls', diamonds: 'Diamonds' };
  const esc = (t) => t.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  const single = (c) => c.replace(/s$/, '');
  const realPhotos = {
    'sovereign-ring': 'Red and clear stones',
    'ruby-cuff': 'Red and clear stones',
    'emerald-pendant': 'Green and clear stones',
    'emerald-ring': 'Green and clear stones',
    'fan-drops': 'Clear stones',
    'ruby-drop': 'Green and clear stones',
  };
  const stoneOf = (p) => { if (Object.hasOwn(realPhotos, p.img)) return realPhotos[p.img]; const w = p.words.split(' ')[0]; return STONE[w] || ''; };
  const tile = (p) => `<li><a class="srp" href="#creations" data-sr-go><span class="srp__img"><img src="${Object.hasOwn(realPhotos, p.img) ? 'images/product-' + p.img + '.webp' : 'images/png/' + p.img + '.png'}" alt="" loading="lazy"></span><span class="srp__n">${esc(p.name.replace(/^The /, ''))}</span><span class="srp__m">${esc(single(p.cat))}${stoneOf(p) ? ', ' + esc(stoneOf(p)) : ''}</span></a></li>`;
  const ico = (id) => `<svg class="ico" aria-hidden="true"><use href="#${id}"/></svg>`;
  const pick = ['ruby-drop', 'sovereign-ring', 'regent-tiara', 'necklace-ruby-riviere'].map((k) => P.find((p) => p.img === k));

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
        <div class="sr__col"><p class="sr__h">Categories</p><div class="sr__links">${CATS.map((c) => `<a href="#creations" data-sr-q="${c}">${c}</a>`).join('')}</div></div>
        <div class="sr__col"><p class="sr__h">Collections</p><div class="sr__links">${COLS.map((c) => `<a href="#collections" data-sr-q="${c}">${c}</a>`).join('')}</div></div>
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
    const links = [...CATS.map((c) => [c, '#creations']), ...COLS.map((c) => [c, '#collections'])]
      .filter(([c]) => terms.every((t) => norm(c).includes(t)));
    sug.hidden = true; res.hidden = false;
    const shown = hits.slice(0, 6);
    grid.innerHTML = shown.map(tile).join('');
    count.textContent = hits.length ? (hits.length > shown.length ? `${shown.length} of ${hits.length} pieces` : `${hits.length} ${hits.length === 1 ? 'piece' : 'pieces'}`) : '';
    also.innerHTML = links.map(([c, h]) => `<a href="${h}" data-sr-go>${c}</a>`).join('');
    none.hidden = !!hits.length || !!links.length;
    none.innerHTML = `Nothing in the Maison’s pieces matches “${esc(raw)}”. Our advisors can find it for you, <a href="#services" data-sr-go>request an appointment</a>.`;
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
