import './../styles/pres-e.css';
import { gsap, ScrollTrigger, $, $$, reduced, initCommon } from './common.js';

initCommon({ threshold: () => 40 });

// the ivory copy of the title that sits on the portrait must line up exactly with the title beside it
const title = $('.he-title'), on = $('.he-on'), portrait = $('.he-portrait');
const align = () => {
  if (matchMedia('(max-width:1100px)').matches) return;
  const t = title.getBoundingClientRect(), p = portrait.getBoundingClientRect();
  on.style.setProperty('--tx', t.left - p.left + 'px'); on.style.setProperty('--ty', t.top - p.top + 'px');
};
align(); addEventListener('resize', align); document.fonts?.ready.then(align);

if (!reduced) {
  document.documentElement.classList.add('js');
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => ScrollTrigger.refresh() });
  tl.fromTo('.pres-hd', { opacity: 0 }, { opacity: 1, duration: 0.9 }, 0.2)
    .fromTo('.he-portrait', { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.5, ease: 'power3.inOut' }, 0)
    .fromTo('.he-portrait img', { scale: 1.25 }, { scale: 1, duration: 2 }, 0)
    .fromTo('.he .ln > span', { yPercent: 115, opacity: 1 }, { yPercent: 0, duration: 1.15, stagger: 0.12 }, 0.55)
    .fromTo(['.he-eye', '.he-sub', '.he-cta'], { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 1)
    .fromTo('.he-look > *', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12 }, 1.2);
  gsap.fromTo('.he-portrait img', { yPercent: 0 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.he', start: 'top top', end: 'bottom top', scrub: true } });
}

// creations: filter by type
const tabs = $$('.ce-tabs button'), items = $$('.ce-grid li');
tabs.forEach((b) => b.addEventListener('click', () => {
  tabs.forEach((x) => x.setAttribute('aria-selected', x === b)); const f = b.dataset.f;
  items.forEach((li) => li.classList.toggle('off', f !== 'all' && li.dataset.k !== f));
  if (!reduced) gsap.fromTo(items.filter((li) => !li.classList.contains('off')), { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out', clearProps: 'transform' });
}));
