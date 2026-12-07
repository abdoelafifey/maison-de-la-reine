import './../styles/pres-e.css';
import { $, $$ } from './common.js';

// the ivory copy of the title that sits on the portrait must line up exactly with the title beside it
const title = $('.he-title'), on = $('.he-on'), portrait = $('.he-portrait');
const align = () => {
  if (matchMedia('(max-width:1100px)').matches) return;
  const t = title.getBoundingClientRect(), p = portrait.getBoundingClientRect();
  on.style.setProperty('--tx', t.left - p.left + 'px'); on.style.setProperty('--ty', t.top - p.top + 'px');
};
align(); addEventListener('resize', align); document.fonts?.ready.then(align); addEventListener('load', align);

