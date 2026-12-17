/* Maison de La Reine — Home v3 motion.
   Smooth scroll, load-in, scroll reveals, parallax, drag sliders. Everything is progressive:
   without JS or with reduced motion the page is fully visible and static. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce || !window.gsap || !window.ScrollTrigger) { root.classList.remove('js'); return; }

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  gsap.registerPlugin(ScrollTrigger);
  gsap.defaults({ ease: 'power3.out' });

  /* ---------- smooth scroll ---------- */
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.95, anchors: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', (e) => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href') === '#') return;
      const target = $(a.getAttribute('href'));
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: a.getAttribute('href') === '#top' ? 0 : -72, duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4) });
    });
    // the mobile menu locks scrolling
    new MutationObserver(() => (document.body.classList.contains('menu-open') ? lenis.stop() : lenis.start()))
      .observe(document.body, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------- split titles into masked lines ---------- */
  const splitLines = (el) => {
    const parts = el.innerHTML.split(/<br\s*\/?>/i);
    el.innerHTML = parts.map((p) => `<span class="ln"><span>${p}</span></span>`).join('');
    el.setAttribute('aria-label', el.textContent.replace(/\s+/g, ' ').trim());
    return $$('.ln > span', el);
  };
  const titles = $$('.title, .maison__copy h2, .camp h2');
  const heroLines = splitLines($('.hero h1'));
  const titleLines = titles.map((t) => ({ t, lines: splitLines(t) }));
  gsap.set($$('.ln > span'), { yPercent: 112, opacity: 1 });

  /* ---------- hero: load-in, then parallax out ---------- */
  const hero = $('.hero');
  const intro = gsap.timeline({ defaults: { ease: 'power4.out' }, delay: 0.15 });
  intro
    .fromTo('.hero__img', { scale: 1.14 }, { scale: 1.02, duration: 2.4, ease: 'power2.out' }, 0)
    .to('.hero .eyebrow', { opacity: 1, y: 0, duration: 1 }, 0.25)
    .to(heroLines, { yPercent: 0, duration: 1.3, stagger: 0.12 }, 0.35)
    .to('.hero__sub', { opacity: 1, y: 0, duration: 1 }, 0.9)
    .to('.hero__link', { opacity: 1, y: 0, duration: 1 }, 1.0)
    .to('.hero__cue', { opacity: 1, duration: 1 }, 1.5);

  gsap.to('.hero__img', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hero__copy', { yPercent: -10, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: hero, start: '35% top', end: 'bottom top', scrub: true } });
  // the scroll cue stays still: no bouncing

  /* ---------- header: hides on the way down, returns on the way up; progress line ---------- */
  const hd = $('#hd');
  const bar = $('.progress');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: (self) => {
      if (bar) gsap.set(bar, { scaleX: self.progress });
      if (document.body.classList.contains('menu-open')) return;
      const y = self.scroll();
      if (y < 160) { hd.classList.remove('is-hidden'); return; }
      hd.classList.toggle('is-hidden', self.direction === 1);
    },
  });

  /* ---------- title lines and generic reveals ---------- */
  titleLines.forEach(({ t, lines }) => {
    gsap.to(lines, { yPercent: 0, duration: 1.2, stagger: 0.1, ease: 'power4.out', scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
  });
  const reveal = (sel, opts = {}) => $$(sel).forEach((el) => {
    gsap.to(el, { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out', delay: opts.delay || 0, scrollTrigger: { trigger: el, start: 'top 90%', once: true } });
  });
  reveal('.sec__head .eyebrow, .maison__copy .eyebrow, .trust__head .eyebrow');
  reveal('.sec__head > .btn, .sec__head > .intro, .arrows', { delay: 0.2 });
  reveal('.maison__copy p', { delay: 0.15 });
  reveal('.maison__copy .link', { delay: 0.25 });
  reveal('.maison__vals div', { delay: 0.2 });
  reveal('.camp__eyebrow, .camp__text');

  // groups that rise together
  const stagger = (sel, trigger, opts = {}) => {
    const items = $$(sel);
    if (!items.length) return;
    gsap.to(items, { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out', stagger: opts.stagger ?? 0.06, scrollTrigger: { trigger: trigger || items[0], start: opts.start || 'top 88%', once: true } });
  };
  stagger('.camp__cta .btn', '.camp__cta');
  stagger('.camp__mats div', '.camp__mats', { stagger: 0.12 });
  stagger('.trust__item', '.trust__list', { stagger: 0.14 });
  stagger('.craft__item h3, .craft__item p', '.craft__grid', { stagger: 0.06, start: 'top 70%' });
  stagger('.scard__text', '.serv__cards', { stagger: 0.15, start: 'top 70%' });
  stagger('.ft__col', '.ft__top', { stagger: 0.1, start: 'top 92%' });
  $$('.trust__item').forEach((item, i) => {
    gsap.fromTo(item, { '--rule': 0 }, { '--rule': 1, duration: 1.2, delay: i * 0.14, ease: 'power3.inOut', scrollTrigger: { trigger: '.trust__list', start: 'top 88%', once: true } });
  });

  /* ---------- image reveals: a curtain lifts, the picture settles ---------- */
  const imgReveal = (sel, opts = {}) => {
    const wraps = $$(sel);
    const groups = new Map();
    wraps.forEach((w) => { const k = opts.group ? w.closest(opts.group) : w; (groups.get(k) || groups.set(k, []).get(k)).push(w); });
    groups.forEach((items, key) => {
      const imgs = items.map((w) => $('img', w));
      const tl = gsap.timeline({ scrollTrigger: { trigger: key, start: opts.start || 'top 85%', once: true } });
      tl.to(items, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power3.inOut', stagger: opts.stagger ?? 0.12 }, 0)
        .fromTo(imgs, { scale: 1.08 }, { scale: 1, duration: 2.2, ease: 'power2.out', stagger: opts.stagger ?? 0.12, clearProps: 'transform,scale,translate,rotate' }, 0);
    });
  };
  imgReveal('.tile', { group: '.cats__grid', stagger: 0.14, start: 'top 80%' });
  imgReveal('.craft__img', { group: '.craft__grid', stagger: 0.16, start: 'top 80%' });
  imgReveal('.scard__img', { group: '.serv__cards', stagger: 0.18, start: 'top 80%' });
  imgReveal('.maison__img div', { group: '.maison__row', stagger: 0.2, start: 'top 75%' });
  imgReveal('.ctile__img', { group: '.rail--cols', stagger: 0.1, start: 'top 85%' });

  // product cards slide in as one row
  if ($('#sigRail')) gsap.to('.card', { opacity: 1, y: 0, duration: 1.1, stagger: 0.1, scrollTrigger: { trigger: '#sigRail', start: 'top 85%', once: true } });
  if ($('#sigRail')) gsap.fromTo('.card__img', { scale: 0.9, y: 18 }, { scale: 1, y: 0, duration: 1.4, stagger: 0.1, scrollTrigger: { trigger: '#sigRail', start: 'top 85%', once: true } });

  // captions under collection tiles follow their pictures
  if ($('.rail--cols')) gsap.to('.ctile__cap', { opacity: 1, y: 0, duration: 0.9, stagger: 0.1, scrollTrigger: { trigger: '.rail--cols', start: 'top 80%', once: true } });

  /* ---------- parallax ---------- */
  const par = (target, trigger, from, to) => gsap.fromTo(target, { yPercent: from }, { yPercent: to, ease: 'none', scrollTrigger: { trigger, start: 'top bottom', end: 'bottom top', scrub: true } });
  if ($('.camp__img')) { par('.camp__img', '.camp', -9, 9); gsap.set('.camp__img', { scale: 1.2 }); }
  // the Maison image stays still: one reveal, no parallax
  $$('.craft__item').forEach((it, i) => gsap.fromTo(it, { y: 30 * (i % 2 ? -1 : 1) }, { y: 30 * (i % 2 ? 1 : -1), ease: 'none', scrollTrigger: { trigger: '.craft__grid', start: 'top bottom', end: 'bottom top', scrub: true } }));

  window.__lenis = lenis;

  /* ---------- sliders: drag, with a cursor that says so ---------- */
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const chip = $('.drag-cursor');
  let qx, qy;
  if (fine && chip) {
    qx = gsap.quickTo(chip, 'x', { duration: 0.35, ease: 'power3.out' });
    qy = gsap.quickTo(chip, 'y', { duration: 0.35, ease: 'power3.out' });
  }
  const step = (rail) => rail.firstElementChild.getBoundingClientRect().width + (parseFloat(getComputedStyle(rail).columnGap) || 0);
  $$('.rail').forEach((rail) => {
    let down = false, moved = 0, x0 = 0, s0 = 0, lastX = 0, lastT = 0, vel = 0, pid = null, held = false;
    const max = () => rail.scrollWidth - rail.clientWidth;
    rail.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      gsap.killTweensOf(rail);
      down = true; moved = 0; x0 = lastX = e.clientX; s0 = rail.scrollLeft; vel = 0; lastT = performance.now(); pid = e.pointerId;
      held = false; rail.style.scrollSnapType = 'none'; rail.classList.add('is-drag');
      // no pointer capture yet: a plain click must still reach the link under it (a collection tile, a card)
      if (lenis) lenis.stop();
    });
    rail.addEventListener('pointermove', (e) => {
      if (fine && chip) { qx(e.clientX); qy(e.clientY); }
      if (!down) return;
      const now = performance.now(), dt = Math.max(1, now - lastT);
      vel = vel * 0.6 + ((lastX - e.clientX) / dt) * 0.4; lastX = e.clientX; lastT = now;
      const dx = e.clientX - x0; moved = Math.max(moved, Math.abs(dx));
      if (!held && moved > 6) { held = true; try { rail.setPointerCapture(pid); } catch (_) {} }
      let t = s0 - dx;
      if (t < 0) t *= 0.35; else if (t > max()) t = max() + (t - max()) * 0.35;
      rail.scrollLeft = t;
    });
    if (fine && chip) window.addEventListener('pointermove', (e) => { if (!down) { qx(e.clientX); qy(e.clientY); } });
    const end = () => {
      if (!down) return; down = false; rail.classList.remove('is-drag');
      setTimeout(() => { moved = 0; }, 0); // after this release's click, a keyboard Enter must still open the link
      if (held) { try { rail.releasePointerCapture(pid); } catch (_) {} }
      if (lenis && !document.body.classList.contains('menu-open')) lenis.start();
      const st = step(rail);
      const glide = Math.max(-2.2 * st, Math.min(2.2 * st, vel * 420));
      const to = Math.max(0, Math.min(max(), Math.round((rail.scrollLeft + glide) / st) * st));
      gsap.to(rail, { scrollLeft: to, duration: 0.85, ease: 'power3.out', onComplete: () => { rail.style.scrollSnapType = ''; } });
    };
    rail.addEventListener('pointerup', end);
    rail.addEventListener('pointercancel', end);
    window.addEventListener('pointerup', end); // released outside the rail before a drag began
    rail.addEventListener('lostpointercapture', end);
    rail.addEventListener('click', (e) => { if (moved > 6) { e.preventDefault(); e.stopPropagation(); } }, true);
    rail.addEventListener('dragstart', (e) => e.preventDefault());
    rail.addEventListener('selectstart', (e) => { if (down) e.preventDefault(); });
    if (fine && chip) {
      rail.addEventListener('pointerenter', () => gsap.to(chip, { opacity: document.querySelector('.loupe.is-on') ? 0 : 1, scale: 1, duration: 0.3 }));
      rail.addEventListener('pointerleave', () => { if (!down) gsap.to(chip, { opacity: 0, scale: 0.6, duration: 0.3 }); });
      rail.addEventListener('pointerdown', () => gsap.to(chip, { scale: 0.85, duration: 0.2 }));
      rail.addEventListener('pointerup', () => gsap.to(chip, { scale: 1, duration: 0.2 }));
    }
  });

  /* ---------- loupe: a lens that follows the cursor over the signature photographs ---------- */
  const sigRail = $('#sigRail');
  if (fine && sigRail) {
    const lens = document.createElement('div');
    lens.className = 'loupe';
    lens.setAttribute('aria-hidden', 'true');
    document.body.appendChild(lens);
    const Z = 2.6, R = 78;
    let img = null, down = false;
    const show = (on, restoreChip = true) => {
      lens.classList.toggle('is-on', on);
      if (chip && (on || restoreChip)) gsap.to(chip, { opacity: on ? 0 : 1, duration: 0.2, overwrite: 'auto' });
    };
    const move = (e) => {
      const r = img.getBoundingClientRect();
      const nw = img.naturalWidth || r.width, nh = img.naturalHeight || r.height;
      const sc = Math.min(r.width / nw, r.height / nh), iw = nw * sc, ih = nh * sc;
      const ox = r.left + (r.width - iw) / 2, oy = r.top + (r.height - ih) / 2;
      const px = (e.clientX - ox) / iw, py = (e.clientY - oy) / ih;
      lens.style.backgroundSize = iw * Z + 'px ' + ih * Z + 'px';
      lens.style.backgroundPosition = (R - px * iw * Z) + 'px ' + (R - py * ih * Z) + 'px';
      lens.style.transform = 'translate(' + (e.clientX - R) + 'px,' + (e.clientY - R) + 'px)';
    };
    sigRail.addEventListener('pointerover', (e) => {
      const t = e.target.closest && e.target.closest('.card__img');
      if (!t || down || t === img) return;
      img = t;
      lens.style.backgroundImage = 'url("' + (t.currentSrc || t.src) + '")';
      move(e);
      show(true);
    });
    sigRail.addEventListener('pointermove', (e) => { if (img && !down) move(e); });
    sigRail.addEventListener('pointerout', (e) => {
      if (!img) return;
      const to = e.relatedTarget;
      if (to && to.closest && to.closest('.card__img') === img) return;
      img = null;
      show(false, !!(to && sigRail.contains(to)));
    });
    sigRail.addEventListener('pointerdown', () => { down = true; if (img) { img = null; show(false); } });
    window.addEventListener('pointerup', () => { down = false; });
  }

  /* ---------- magnetic pull on the primary buttons ---------- */
  if (fine) {
    $$('.btn--ivory, .btn--wine, .hd__book').forEach((b) => {
      const mx = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3.out' });
      const my = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3.out' });
      b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); mx((e.clientX - (r.left + r.width / 2)) * 0.18); my((e.clientY - (r.top + r.height / 2)) * 0.3); });
      b.addEventListener('pointerleave', () => { mx(0); my(0); });
    });
  }

  root.classList.add('motion');
  window.addEventListener('load', () => ScrollTrigger.refresh());
})();
