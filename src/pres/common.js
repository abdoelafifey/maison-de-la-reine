import '../styles/pres.css';
import './switcher.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// mobile menu
const burger = $('#burger'), menu = $('#menu');
const close = () => { menu.hidden = true; burger.setAttribute('aria-expanded', 'false'); };
burger.addEventListener('click', () => { const o = burger.getAttribute('aria-expanded') !== 'true'; burger.setAttribute('aria-expanded', o); menu.hidden = !o; });
menu.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) close(); });

// campaign hotspot: the line and card appear once, when the campaign comes into view
const hot = $('.hot');
if (hot) new IntersectionObserver((en, ob) => en.forEach((x) => { if (x.isIntersecting) { hot.classList.add('in'); ob.disconnect(); } }), { threshold: 0.45 }).observe(hot.closest('section'));
