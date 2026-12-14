/* Version C, collection pages: showing one kind of creation, the header that steps aside,
   and smooth scroll as on the home page. Nothing here is needed to see the page. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- one kind at a time ---------- */
  const list = $('.cl'), count = $('.cf [data-n]');
  const btns = $$('.cf__b button');
  btns.forEach((b) => b.addEventListener('click', () => {
    const f = b.dataset.f;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    let n = 0;
    $$('.cl__i', list).forEach((li) => {
      const on = !f || li.dataset.cat === f;
      li.hidden = !on;
      if (on) n += 1;
    });
    list.classList.toggle('is-f', !!f);
    if (count) count.textContent = String(n);
  }));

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
  new MutationObserver(() => (document.body.classList.contains('menu-open') ? lenis.stop() : lenis.start()))
    .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  window.__lenis = lenis;
})();
