import './../styles/pres-d.css';
import { gsap, ScrollTrigger, $, reduced, initCommon } from './common.js';

const hero = $('#hero');
$('#hd').classList.add('on-dark');
initCommon({ threshold: () => hero.offsetHeight - 140 });

if (!reduced) {
  document.documentElement.classList.add('js');
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' }, onComplete: () => ScrollTrigger.refresh() });
  tl.fromTo('.hd-media img', { scale: 1.2 }, { scale: 1, duration: 3, ease: 'power2.out' }, 0)
    .fromTo('.hd-shade', { opacity: 0 }, { opacity: 1, duration: 1.6 }, 0)
    .fromTo('.pres-hd', { opacity: 0 }, { opacity: 1, duration: 1 }, 0.6)
    .fromTo('.hd-hero .ln > span', { yPercent: 118, opacity: 1 }, { yPercent: 0, duration: 1.3, stagger: 0.16, ease: 'power4.out' }, 0.5)
    .fromTo(['.hd-eye', '.hd-sub', '.hd-cta', '.hd-scroll'], { y: 16, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.1 }, 1.3);
  gsap.to('.hd-media', { yPercent: 14, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom top', scrub: true } });
  gsap.to('.hd-copy', { y: -60, opacity: 0.1, ease: 'none', scrollTrigger: { trigger: hero, start: 'top top', end: 'bottom 30%', scrub: true } });
}

// creations: on desktop the section pins and the rail travels sideways as you scroll
const track = $('.dc-track'), bar = $('.dc-prog i');
ScrollTrigger.matchMedia({
  '(min-width: 901px)': () => {
    if (reduced) return;
    const dist = () => Math.max(0, track.scrollWidth - innerWidth);
    gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.dc', start: 'top top', end: () => '+=' + dist(), pin: '.dc-pin', scrub: 0.6, invalidateOnRefresh: true, onUpdate: (s) => gsap.set(bar, { scaleX: s.progress }) } });
  },
});
