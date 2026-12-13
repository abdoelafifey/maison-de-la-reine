(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const hd = $('#hd');

  // header turns solid once the page leaves the hero
  const onScroll = () => hd.classList.toggle('is-solid', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // announcement bar: close it for this visit
  const anncX = $('#anncX');
  if (anncX) anncX.addEventListener('click', () => {
    document.documentElement.classList.add('annc-off');
    setTimeout(() => { if (window.ScrollTrigger) ScrollTrigger.refresh(); }, 500);
  });

  // mobile menu
  const burger = $('#burger'), menu = $('#menu');
  const setMenu = (open) => {
    burger.setAttribute('aria-expanded', String(open));
    menu.classList.toggle('is-open', open);
    menu.setAttribute('aria-hidden', String(!open));
    document.body.classList.toggle('menu-open', open);
  };
  burger.addEventListener('click', () => setMenu(burger.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });

  // slider helpers: native scroll-snap rail, step = one card
  const step = (rail) => {
    const first = rail.firstElementChild, gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  };

  // signature creations: position indicator
  const sig = $('#sigRail'), pager = $('#sigPager');
  const pages = () => Math.max(1, Math.round((sig.scrollWidth - sig.clientWidth) / step(sig)) + 1);
  const buildPager = () => {
    pager.innerHTML = '';
    for (let i = 0; i < pages(); i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', `Go to position ${i + 1}`);
      b.addEventListener('click', () => sig.scrollTo({ left: i * step(sig), behavior: 'smooth' }));
      pager.appendChild(b);
    }
    markPager();
  };
  const markPager = () => {
    const i = Math.round(sig.scrollLeft / step(sig));
    [...pager.children].forEach((b, n) => b.setAttribute('aria-current', String(n === i)));
  };
  sig.addEventListener('scroll', markPager, { passive: true });
  sig.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') sig.scrollBy({ left: step(sig), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') sig.scrollBy({ left: -step(sig), behavior: 'smooth' });
  });
  buildPager();

  // collections: arrow buttons
  const col = $('#colRail'), prev = $('#colPrev'), next = $('#colNext');
  const markArrows = () => {
    prev.disabled = col.scrollLeft < 4;
    next.disabled = col.scrollLeft > col.scrollWidth - col.clientWidth - 4;
  };
  prev.addEventListener('click', () => col.scrollBy({ left: -step(col), behavior: 'smooth' }));
  next.addEventListener('click', () => col.scrollBy({ left: step(col), behavior: 'smooth' }));
  col.addEventListener('scroll', markArrows, { passive: true });
  col.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') col.scrollBy({ left: step(col), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') col.scrollBy({ left: -step(col), behavior: 'smooth' });
  });
  markArrows();

  window.addEventListener('resize', () => { buildPager(); markArrows(); });
})();
