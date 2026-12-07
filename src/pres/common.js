import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import '../styles/pres.css';
import './switcher.js';

gsap.registerPlugin(ScrollTrigger);
export { gsap, ScrollTrigger };
export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

export function initScroll() {
  if (reduced) return null;
  const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 0.9 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a || a.getAttribute('href') === '#') return;
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -70, duration: 1.4 }); }
  });
  return lenis;
}

export function initHeader(threshold = () => 40) {
  const hd = $('#hd'), burger = $('#burger'), menu = $('#menu');
  const on = () => hd.classList.toggle('scrolled', scrollY > threshold());
  addEventListener('scroll', on, { passive: true }); addEventListener('resize', on); on();
  const close = () => { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); };
  burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', o); menu.hidden = !o; });
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
  addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) close(); });
}

// Collections: a centre-focus slider. The middle collection is large, its neighbours step back.
export function initSlider() {
  const root = $('[data-slider]'); if (!root) return;
  const items = $$('.cs-track li', root), n = items.length;
  const nameEl = $('.cs-name'), textEl = $('.cs-text'), linkEl = $('.cs-link'), countEl = $('.cs-count b');
  let cur = 0;
  const geo = () => {
    const H = root.clientHeight, W = root.clientWidth, gap = Math.max(12, W * 0.016);
    const mobile = W < 700;
    const c = { w: mobile ? W * 0.62 : H * 0.75, h: H };
    const s1 = { w: mobile ? W * 0.3 : H * 0.41, h: H * 0.78 }, s2 = { w: mobile ? W * 0.16 : H * 0.22, h: H * 0.59 };
    const x1 = c.w / 2 + gap + s1.w / 2, x2 = c.w / 2 + gap + s1.w + gap + s2.w / 2;
    return { 0: { ...c, x: 0, o: 1, z: 5 }, 1: { ...s1, x: x1, o: 0.6, z: 3 }, '-1': { ...s1, x: -x1, o: 0.6, z: 3 }, 2: { ...s2, x: x2, o: 0.4, z: 1 }, '-2': { ...s2, x: -x2, o: 0.4, z: 1 } };
  };
  const place = (animate = true) => {
    const g = geo();
    items.forEach((li, i) => {
      const d = ((i - cur + n + 2) % n) - 2, p = g[d];
      gsap.to(li, { x: p.x, width: p.w, height: p.h, opacity: p.o, zIndex: p.z, xPercent: -50, yPercent: -50, duration: animate ? 1 : 0, ease: 'power3.inOut', overwrite: true });
      li.classList.toggle('is-on', d === 0); li.setAttribute('aria-hidden', d === 0 ? 'false' : 'true');
    });
  };
  const caption = () => {
    const li = items[cur];
    gsap.timeline().to([nameEl, textEl], { opacity: 0, y: 10, duration: 0.25, stagger: 0.03 }).add(() => {
      nameEl.textContent = li.dataset.name; textEl.textContent = li.dataset.text; linkEl.href = li.dataset.href; linkEl.textContent = 'Explore ' + li.dataset.name; countEl.textContent = String(cur + 1).padStart(2, '0');
    }).to([nameEl, textEl], { opacity: 1, y: 0, duration: 0.5, stagger: 0.06, ease: 'power3.out' });
  };
  const go = (to) => { cur = (to + n) % n; place(); caption(); };
  $('[data-next]').addEventListener('click', () => go(cur + 1));
  $('[data-prev]').addEventListener('click', () => go(cur - 1));
  items.forEach((li, i) => li.addEventListener('click', () => { if (!moved && i !== cur) go(i); }));
  let sx = 0, down = false, moved = false;
  root.addEventListener('pointerdown', (e) => { down = true; moved = false; sx = e.clientX; });
  addEventListener('pointerup', (e) => { if (!down) return; down = false; const dx = e.clientX - sx; if (Math.abs(dx) > 50) { moved = true; go(cur + (dx < 0 ? 1 : -1)); } setTimeout(() => (moved = false), 0); });
  addEventListener('keydown', (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const r = root.getBoundingClientRect(); if (r.bottom < 0 || r.top > innerHeight) return;
    go(cur + (e.key === 'ArrowRight' ? 1 : -1));
  });
  addEventListener('resize', () => place(false));
  place(false);
  // entrance: the collections fan out from the centre once
  if (!reduced) ScrollTrigger.create({ trigger: root, start: 'top 78%', once: true, onEnter: () => {
    const g = geo();
    items.forEach((li, i) => { const d = ((i - cur + n + 2) % n) - 2; gsap.fromTo(li, { x: 0, opacity: 0, width: g[0].w * 0.8, height: g[0].h * 0.8 }, { x: g[d].x, opacity: g[d].o, width: g[d].w, height: g[d].h, duration: 1.4, delay: Math.abs(d) * 0.08, ease: 'power3.out', overwrite: true }); });
  } });
}

// Campaign: slow push-in, then the hotspot line draws and the product card opens
export function initCampaign() {
  const sec = $('#campaign'); if (!sec || reduced) return;
  gsap.fromTo('.cp-img', { yPercent: -5, scale: 1.12 }, { yPercent: 5, scale: 1, ease: 'none', scrollTrigger: { trigger: sec, start: 'top bottom', end: 'bottom top', scrub: true } });
  const hot = $('.cp-hot');
  gsap.set(hot, { '--ln': 0, '--cd': 0 });
  gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 55%', once: true } })
    .from('.cp-hot .dot', { scale: 0, duration: 0.7, ease: 'back.out(2.2)' })
    .to(hot, { '--ln': 1, duration: 0.7, ease: 'power2.inOut' }, '-=0.1')
    .to(hot, { '--cd': 1, duration: 0.7, ease: 'power3.out' }, '-=0.15');
  gsap.from('.cp-copy > *', { y: 28, opacity: 0, duration: 1, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: '.cp-copy', start: 'top 88%', once: true } });
}

// The rest: one calm motion language. Titles rise out of a mask, photographs drift inside their frames.
export function initReveals() {
  if (reduced) { $$('.cp-hot').forEach((h) => { h.style.setProperty('--ln', 1); h.style.setProperty('--cd', 1); }); return; }
  $$('.cs-head .title, .mn .title, .cr .title, .sv .title, .ce-head .title, .dc-head .title').forEach((t) => {
    gsap.fromTo(t, { clipPath: 'inset(0 0 100% 0)', y: 36 }, { clipPath: 'inset(0 0 -12% 0)', y: 0, duration: 1.1, ease: 'power3.out', scrollTrigger: { trigger: t, start: 'top 86%', once: true } });
  });
  $$('[data-parallax] img').forEach((img) => gsap.fromTo(img, { yPercent: -7 }, { yPercent: 7, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }));
  $$('.mn .ph, .cr .ph').forEach((p) => gsap.fromTo(p, { clipPath: 'inset(12% 8% 12% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power3.out', scrollTrigger: { trigger: p, start: 'top 85%', once: true } }));
  gsap.from('.cr dl > div', { opacity: 0, y: 20, duration: 0.9, stagger: 0.14, ease: 'power3.out', scrollTrigger: { trigger: '.cr dl', start: 'top 85%', once: true } });
  gsap.from('.cr .inset', { y: 60, opacity: 0, duration: 1.2, ease: 'power3.out', scrollTrigger: { trigger: '.cr .imgs', start: 'top 70%', once: true } });
  gsap.from('.sv-card', { y: 40, opacity: 0, duration: 1.1, stagger: 0.16, ease: 'power3.out', scrollTrigger: { trigger: '.sv-grid', start: 'top 85%', once: true } });
}

export function initCommon(opts = {}) {
  initScroll(); initHeader(opts.threshold); initSlider(); initCampaign(); initReveals();
  document.fonts?.ready.then(() => ScrollTrigger.refresh());
}
