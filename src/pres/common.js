import '../styles/pres.css';
import './switcher.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// header: transparent on the page, an ivory plate once it moves
const hd = $('#hd');
const onScroll = () => hd.classList.toggle('scrolled', scrollY > 40);
addEventListener('scroll', onScroll, { passive: true }); onScroll();

// mobile menu
const burger = $('#burger'), menu = $('#menu');
const close = () => { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); };
burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', o); menu.hidden = !o; });
menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) close(); });

// campaign hotspot: the line and card appear once, when the campaign comes into view
const hot = $('.hot');
if (hot) new IntersectionObserver((en, ob) => en.forEach((x) => { if (x.isIntersecting) { hot.classList.add('in'); ob.disconnect(); } }), { threshold: 0.45 }).observe(hot.closest('section'));

// collections: centre-focus slider. The middle collection is large, its neighbours step back.
const stage = $('[data-slider]');
if (stage) {
  const items = $$('.cs-track li', stage), n = items.length;
  const nameEl = $('.cs-name'), textEl = $('.cs-text'), countEl = $('.cs-count');
  let cur = 0;
  const geo = () => {
    const H = stage.clientHeight, W = stage.clientWidth, gap = Math.max(12, W * 0.017), mobile = W < 700;
    const c = { w: mobile ? W * 0.62 : H * 0.75, h: H };
    const s1 = { w: mobile ? W * 0.3 : H * 0.406, h: H * 0.78 }, s2 = { w: mobile ? W * 0.16 : H * 0.22, h: H * 0.59 };
    const x1 = c.w / 2 + gap + s1.w / 2, x2 = c.w / 2 + gap + s1.w + gap + s2.w / 2;
    return { 0: { ...c, x: 0, o: 1, z: 5 }, 1: { ...s1, x: x1, o: 0.55, z: 3 }, '-1': { ...s1, x: -x1, o: 0.55, z: 3 }, 2: { ...s2, x: x2, o: 0.35, z: 1 }, '-2': { ...s2, x: -x2, o: 0.35, z: 1 } };
  };
  const place = () => {
    const g = geo();
    items.forEach((li, i) => {
      let d = ((i - cur) % n + n) % n; if (d > n / 2) d -= n;
      const t = g[d]; li.style.width = t.w + 'px'; li.style.height = t.h + 'px';
      li.style.transform = `translate(calc(-50% + ${t.x}px), -50%)`; li.style.opacity = t.o; li.style.zIndex = t.z;
      li.dataset.d = d; li.setAttribute('aria-hidden', d !== 0);
    });
    nameEl.textContent = items[cur].dataset.name; textEl.textContent = items[cur].dataset.text;
    countEl.textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
  };
  const go = (d) => { cur = ((cur + d) % n + n) % n; place(); };
  $('[data-prev]', $('.cs-cap')).addEventListener('click', () => go(-1));
  $('[data-next]', $('.cs-cap')).addEventListener('click', () => go(1));
  items.forEach((li) => li.addEventListener('click', () => { const d = +li.dataset.d; if (d && !moved) go(d); }));
  let x0 = null, moved = false;
  stage.addEventListener('pointerdown', (e) => { x0 = e.clientX; moved = false; });
  addEventListener('pointermove', (e) => { if (x0 !== null && Math.abs(e.clientX - x0) > 8) { moved = true; stage.classList.add('drag'); } });
  addEventListener('pointerup', (e) => { if (x0 === null) return; const dx = e.clientX - x0; x0 = null; stage.classList.remove('drag'); if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); setTimeout(() => (moved = false)); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const r = stage.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    go(e.key === 'ArrowRight' ? 1 : -1);
  });
  addEventListener('resize', place); place();
}

// creations: filter by type; the arrows step through the categories
const tabs = $$('.cx-tabs button'), cards = $$('.cx-grid li');
if (tabs.length) {
  const pick = (i) => { const b = tabs[i]; tabs.forEach((x) => x.setAttribute('aria-selected', x === b)); const f = b.dataset.f; cards.forEach((li) => { li.hidden = f !== 'all' && li.dataset.k !== f; }); };
  tabs.forEach((b, i) => b.addEventListener('click', () => pick(i)));
  const at = () => tabs.findIndex((b) => b.getAttribute('aria-selected') === 'true');
  $('.cx-arrows [data-prev]').addEventListener('click', () => pick((at() + tabs.length - 1) % tabs.length));
  $('.cx-arrows [data-next]').addEventListener('click', () => pick((at() + 1) % tabs.length));
}
