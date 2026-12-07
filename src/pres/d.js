import './../styles/pres-d.css';
import { $, $$ } from './common.js';

// collections: click a panel (or focus its name) to open it
const panels = $$('.dk-row li');
const open = (p) => panels.forEach((x) => { const on = x === p; x.classList.toggle('on', on); $('.dk-name', x).setAttribute('aria-expanded', on); });
panels.forEach((p) => { p.addEventListener('click', (e) => { if (!e.target.closest('a')) open(p); }); $('.dk-name', p).addEventListener('focus', () => open(p)); });
addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const r = $('.dk').getBoundingClientRect(); if (r.top > innerHeight * 0.3 || r.bottom < innerHeight * 0.7) return;
  const i = panels.findIndex((p) => p.classList.contains('on')); open(panels[(i + (e.key === 'ArrowRight' ? 1 : panels.length - 1)) % panels.length]);
});

// creations: arrows move the rail one card at a time
const rail = $('.dr-rail');
const step = () => rail.querySelector('li').getBoundingClientRect().width + parseFloat(getComputedStyle(rail).columnGap || 0);
$('[data-prev]').addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: 'smooth' }));
$('[data-next]').addEventListener('click', () => rail.scrollBy({ left: step(), behavior: 'smooth' }));
