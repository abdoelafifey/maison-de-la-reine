/* Version A, collection pages: smooth scroll, the header that steps aside, calm reveals,
   and the filter by type. Without JS or with reduced motion everything is visible and still. */
(() => {
  const root = document.documentElement;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* ---------- filter by type ---------- */
  const grid = $('#cg');
  const btns = $$('.cf__b');
  btns.forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.f;
    btns.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    $$('.pc', grid).forEach((p, i) => {
      const on = k === 'all' || p.dataset.cat === k;
      p.hidden = !on;
      p.classList.remove('is-in');
      if (on) { void p.offsetWidth; p.style.animationDelay = `${Math.min(i, 6) * 0.05}s`; p.classList.add('is-in'); }
    });
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
  }));

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) { root.classList.remove('cm'); return; }
  root.classList.add('cm', 'cm-on');
  gsap.registerPlugin(ScrollTrigger);

  /* ---------- smooth scroll, as on the home page ---------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, anchors: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: -24, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    });
    new MutationObserver(() => (document.body.classList.contains('menu-open') ? lenis.stop() : lenis.start()))
      .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }
  window.__lenis = lenis;

  /* ---------- header: hides on the way down, returns on the way up ---------- */
  const hd = $('#hd');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      if (document.body.classList.contains('menu-open')) return;
      if (self.scroll() < 160) { hd.classList.remove('is-hidden'); return; }
      hd.classList.toggle('is-hidden', self.direction === 1);
    },
  });

  /* ---------- hero: the photograph settles, the name rises ---------- */
  gsap.timeline({ delay: 0.1 })
    .to('.ch__img', { scale: 1, duration: 2.4, ease: 'power2.out' }, 0)
    .to('.ch__crumb', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 0.3)
    .to('.ch__ln > span', { y: 0, duration: 1.3, ease: 'power4.out' }, 0.4)
    .to('.ch__sub', { opacity: 1, y: 0, duration: 1.1, ease: 'power2.out' }, 0.85)
    .to('.ch__cue', { opacity: 1, y: 0, duration: 1, ease: 'power2.out' }, 1.2);
  gsap.to('.ch__img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.ch', start: 'top top', end: 'bottom top', scrub: true } });

  /* ---------- reveals ---------- */
  const groups = new Map();
  $$('[data-rv]').forEach((el) => {
    const k = el.closest('.cg, .cs__copy, .ca, .ci, .cc__head') || el;
    (groups.get(k) || groups.set(k, []).get(k)).push(el);
  });
  groups.forEach((items, key) => {
    gsap.to(items, { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out', stagger: key.classList.contains('cg') ? 0.1 : 0.12,
      scrollTrigger: { trigger: key, start: 'top 88%', once: true } });
  });
  $$('[data-ir]').forEach((w) => {
    const tl = gsap.timeline({ scrollTrigger: { trigger: w, start: 'top 80%', once: true } });
    tl.to(w, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power3.inOut' }, 0)
      .fromTo($('img', w), { scale: 1.08 }, { scale: 1, duration: 2.2, ease: 'power2.out' }, 0);
  });

  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
