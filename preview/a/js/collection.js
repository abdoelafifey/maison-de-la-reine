/* Version A, collection pages: smooth scroll as on the home page, the header that steps aside,
   and the product cards' views (dots, arrows, swipe). Nothing here is needed to see the page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- the whole card opens its piece's page (its dots and arrows keep their own job) ---------- */
  document.querySelectorAll('.card[data-href]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button, a')) return;
      if (Date.now() - (+card.dataset.sw || 0) < 500) return; // a swipe between views is not a tap
      window.location.href = card.dataset.href;
    });
  });

  /* ---------- each card holds a few views of its piece ---------- */
  $$('[data-gal]').forEach((gal) => {
    const card = gal.closest('.card'), track = $('.card__track', gal);
    const n = track.children.length, dots = $$('.card__dots button', card);
    const prevB = $('.card__nav--prev', gal), nextB = $('.card__nav--next', gal);
    // one view only: no dots, no arrows
    if (n < 2) { const d = $('.card__dots', card); if (d) d.hidden = true; if (prevB) prevB.hidden = true; if (nextB) nextB.hidden = true; return; }
    let i = 0;
    const go = (to) => {
      i = Math.max(0, Math.min(n - 1, to));
      track.style.transform = 'translateX(' + (-i * 100) + '%)';
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      if (prevB) { prevB.disabled = i === 0; nextB.disabled = i === n - 1; }
    };
    if (prevB) { prevB.addEventListener('click', () => go(i - 1)); nextB.addEventListener('click', () => go(i + 1)); }
    dots.forEach((d, k) => {
      d.addEventListener('click', () => go(k));
      d.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault();
        go(i + (e.key === 'ArrowRight' ? 1 : -1)); dots[i].focus();
      });
    });
    // touch: the views follow the finger
    let x0 = 0, y0 = 0, dx = 0, on = false, axis = null;
    gal.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse') return;
      on = true; axis = null; dx = 0; x0 = e.clientX; y0 = e.clientY;
    });
    gal.addEventListener('pointermove', (e) => {
      if (!on) return;
      dx = e.clientX - x0;
      if (!axis) {
        if (Math.abs(dx) < 6 && Math.abs(e.clientY - y0) < 6) return;
        axis = Math.abs(dx) > Math.abs(e.clientY - y0) ? 'x' : 'y';
      }
      if (axis !== 'x') { on = false; return; }
      const edge = (i === 0 && dx > 0) || (i === n - 1 && dx < 0);
      track.classList.add('is-drag');
      track.style.transform = 'translateX(calc(' + (-i * 100) + '% + ' + (edge ? dx * 0.3 : dx) + 'px))';
    });
    const end = () => {
      if (!on) return; on = false;
      track.classList.remove('is-drag');
      if (axis === 'x') card.dataset.sw = Date.now();
      if (axis === 'x' && Math.abs(dx) > 40) return go(i + (dx < 0 ? 1 : -1));
      go(i);
    };
    gal.addEventListener('pointerup', end);
    gal.addEventListener('pointercancel', end);
    go(0);
  });

  /* ---------- header: steps aside on the way down, returns on the way up ---------- */
  const hd = $('#hd');
  let last = window.scrollY;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (!document.body.classList.contains('menu-open')) hd.classList.toggle('is-hidden', y > 160 && y > last);
    last = y;
  }, { passive: true });

  /* ---------- smooth scroll, as on the home page ---------- */
  if (reduce || !window.Lenis) return;
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95 });
  const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
  requestAnimationFrame(raf);
  new MutationObserver(() => ((document.body.classList.contains('menu-open') || document.body.classList.contains('lb-open')) ? lenis.stop() : lenis.start()))
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.__lenis = lenis;
})();
