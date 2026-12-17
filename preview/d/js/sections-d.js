/* Version D: the alternate home sections (client comments 4, 5, 6 and 8). */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const anim = () => root.classList.contains('motion') && window.gsap && window.ScrollTrigger;

  /* ---------- Explore by form: a form opens the menu on that form's pieces ---------- */
  $$('[data-open-sub]').forEach((a) => a.addEventListener('click', (e) => {
    const tab = $(`.hd--d .mm__t[data-mm="${a.dataset.openSub}"]`);
    if (tab && !window.matchMedia('(max-width:1100px)').matches) {
      e.preventDefault();
      $('#hd').classList.remove('is-hidden');
      if (tab.getAttribute('aria-expanded') !== 'true') tab.click();
      tab.focus({ preventScroll: true });
      return;
    }
    const btn = $('#menuBtn'), it = $(`.dw__p1 [data-sub="${a.dataset.openSub}"]`);
    if (!btn || !it) return;
    e.preventDefault();
    btn.click();
    requestAnimationFrame(() => it.click());
  }));

  /* ---------- signature creations: one piece at a time ---------- */
  const stage = $('#shStage');
  if (stage) {
    const sl = $$('.show__sl', stage), segs = $$('#shSegs button');
    let i = 0, t = 0;
    const go = (n) => {
      n = (n + sl.length) % sl.length;
      if (n === i) return;
      const old = sl[i], nw = sl[n];
      sl.forEach((s) => s.classList.remove('is-out'));
      old.classList.remove('is-on'); old.classList.add('is-out'); old.setAttribute('aria-hidden', 'true');
      nw.classList.add('is-on'); nw.removeAttribute('aria-hidden');
      clearTimeout(t); t = setTimeout(() => old.classList.remove('is-out'), 1100);
      segs.forEach((b, k) => b.setAttribute('aria-current', String(k === n)));
      i = n;
    };
    $('#shPrev').addEventListener('click', () => go(i - 1));
    $('#shNext').addEventListener('click', () => go(i + 1));
    segs.forEach((b, k) => b.addEventListener('click', () => go(k)));
    stage.closest('section').addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') go(i + 1);
      if (e.key === 'ArrowLeft') go(i - 1);
    });
    // swipe on touch screens (a tap still opens the piece)
    let x0 = null, y0 = 0, swiped = 0;
    stage.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') { x0 = e.clientX; y0 = e.clientY; } });
    stage.addEventListener('pointerup', (e) => {
      if (x0 === null) return;
      const dx = e.clientX - x0, dy = e.clientY - y0; x0 = null;
      if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.4) { swiped = Date.now(); go(dx < 0 ? i + 1 : i - 1); }
    });
    stage.addEventListener('pointercancel', () => { x0 = null; });
    stage.addEventListener('click', (e) => { if (Date.now() - swiped < 400) e.preventDefault(); }, true);
  }

  /* ---------- the collections: the picture follows the name ---------- */
  const items = $$('.cidx__it'), pics = $$('.cidx__pic'), view = $('#cidxView'), count = $('.cidx__count');
  if (items.length && view) {
    let cur = 0;
    const set = (n) => {
      if (n === cur) return;
      items[cur].classList.remove('is-on'); pics[cur].classList.remove('is-on');
      items[n].classList.add('is-on'); pics[n].classList.add('is-on');
      view.href = items[n].href;
      if (count && items[n].dataset.n) count.textContent = items[n].dataset.n;
      cur = n;
    };
    items.forEach((a, n) => { a.addEventListener('mouseenter', () => set(n)); a.addEventListener('focus', () => set(n)); });
    // while scrolling, the collection that crosses the middle of the screen leads, so each one shows its own picture
    const wide = window.matchMedia('(min-width: 901px)');
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (!wide.matches) return;
        entries.forEach((e) => { if (e.isIntersecting) set(items.indexOf(e.target)); });
      }, { rootMargin: '-48% 0px -48% 0px' });
      items.forEach((a) => io.observe(a));
    }
  }

  /* ---------- motion ---------- */
  const start = () => {
    if (!anim()) { if (stage) stage.classList.add('is-ready'); return; }
    const { gsap } = window;
    const up = { opacity: 1, y: 0, duration: 1.4, ease: 'power2.out' };
    // Explore by form
    gsap.to('.forms__link', { ...up, delay: 0.2, scrollTrigger: { trigger: '.forms__head', start: 'top 88%', once: true } });
    const tl = gsap.timeline({ scrollTrigger: { trigger: '.forms__row', start: 'top 82%', once: true } });
    tl.to('.ftile__img', { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.8, ease: 'power3.inOut', stagger: 0.12 }, 0)
      .fromTo('.ftile__img img', { scale: 1.08 }, { scale: 1, duration: 2.2, ease: 'power2.out', stagger: 0.12, clearProps: 'transform,scale' }, 0)
      .to('.ftile__n', { ...up, duration: 1, stagger: 0.1 }, 0.6);
    // signature creations: the first piece arrives when the stage comes into view
    if (stage) {
      ScrollTrigger.create({ trigger: stage, start: 'top 78%', once: true, onEnter: () => stage.classList.add('is-ready') });
      gsap.to('.show__segs', { ...up, scrollTrigger: { trigger: '.show__segs', start: 'top 95%', once: true } });
    }
    // the Regent Crown as a pinned story: the section holds on screen while three photographs of the crown
    // follow one another (the ruby, the pearls, the whole crown), each rising over the last and settling slowly,
    // and the text follows chapter by chapter
    const camp = $('.camp--wine'), media = $('.camp__media');
    if (camp && media) {
      camp.classList.add('camp--story');
      const shots = $$('.camp__shot', camp), imgs = shots.map((s) => s.querySelector('img'));
      const chs = $$('.camp__ch', camp), bars = $$('.camp__prog span', camp);
      let cur = 0;
      const chapter = (n) => {
        if (n === cur) return;
        chs[cur].classList.remove('is-on'); bars[cur].classList.remove('is-on');
        chs[n].classList.add('is-on'); bars[n].classList.add('is-on');
        cur = n;
      };
      gsap.set(imgs, { scale: 1.14 });
      const tl = gsap.timeline({
        defaults: { ease: 'none' },
        scrollTrigger: {
          trigger: camp, start: 'top top', end: 'bottom bottom', scrub: 0.8,
          onUpdate: (st) => chapter(st.progress < 0.36 ? 0 : st.progress < 0.7 ? 1 : 2),
        },
      });
      tl.to(imgs[0], { scale: 1, duration: 0.42 }, 0)
        .to(shots[1], { clipPath: 'inset(0% 0 0 0)', duration: 0.16, ease: 'power2.inOut' }, 0.26)
        .to(imgs[1], { scale: 1, duration: 0.42 }, 0.26)
        .to(shots[2], { clipPath: 'inset(0% 0 0 0)', duration: 0.16, ease: 'power2.inOut' }, 0.6)
        .to(imgs[2], { scale: 1, duration: 0.4 }, 0.6);
      // the first photograph opens from the panel's edge the first time the section arrives
      gsap.to(media, { clipPath: 'inset(0 0 0 0%)', duration: 1.6, ease: 'power3.inOut', scrollTrigger: { trigger: camp, start: 'top 72%', once: true } });
      // the section is now taller, so every trigger further down the page measures again
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
    // the collections
    gsap.to('.cidx__it', { ...up, stagger: 0.08, scrollTrigger: { trigger: '.cidx__list', start: 'top 82%', once: true } });
    gsap.to('.cidx__frame', { clipPath: 'inset(0% 0 0 0)', duration: 1.4, ease: 'power3.inOut', scrollTrigger: { trigger: '.cidx__wrap', start: 'top 78%', once: true } });
    gsap.to('.cidx__cap', { ...up, delay: 0.4, scrollTrigger: { trigger: '.cidx__wrap', start: 'top 78%', once: true } });
  };
  // motion.js marks the page once its own set-up has run
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
