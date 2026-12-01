import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { $, calm } from './util.js';

gsap.registerPlugin(ScrollTrigger);

const lenis = calm ? null : new Lenis({ lerp: 0.085 });
if (lenis) {
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis.raf(time * 1000));
}

export const scroller = {
  to(target, instant = false) {
    if (lenis) return lenis.scrollTo(target, { immediate: instant, force: true, duration: 1.8 });
    const top = typeof target === 'number' ? target : target.getBoundingClientRect().top + scrollY;
    scrollTo({ top, behavior: instant || calm ? 'instant' : 'smooth' });
  },
  stop: () => lenis?.stop(),
  start: () => lenis?.start(),
};

document.addEventListener('click', (e) => {
  const link = e.target.closest('a[href^="#"]');
  const target = link && $(link.getAttribute('href'));
  if (!target) return;
  e.preventDefault();
  // the footer waits underneath the page, so reaching it means reaching the end
  scroller.to(target.tagName === 'FOOTER' ? document.documentElement.scrollHeight - Math.max(innerHeight, target.offsetHeight) : target);
});
