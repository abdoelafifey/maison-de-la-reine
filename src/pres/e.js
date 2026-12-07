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

// collections: pick a name, the image and line change
const names = $$('.ec-list button'), imgs = $$('.ec-view img'), text = $('.ec-text');
const lines = [
  'Where the story of queenship begins. Sculpted crowns and statement pieces, made to be worn.',
  'Rare stones, chosen for presence.',
  'Pieces made to be passed on.',
  'High jewellery for every day.',
  'Emblems of identity and power.',
];
const pick = (i) => {
  names.forEach((b, k) => b.setAttribute('aria-selected', k === i));
  imgs.forEach((im, k) => im.classList.toggle('on', k === i));
  text.textContent = lines[i];
};
names.forEach((b, i) => { b.addEventListener('click', () => pick(i)); b.addEventListener('mouseenter', () => matchMedia('(hover:hover)').matches && pick(i)); b.addEventListener('focus', () => pick(i)); });

// creations: filter by type
const tabs = $$('.ce-tabs button'), items = $$('.ce-grid li');
tabs.forEach((b) => b.addEventListener('click', () => {
  tabs.forEach((x) => x.setAttribute('aria-selected', x === b)); const f = b.dataset.f;
  items.forEach((li) => { li.hidden = f !== 'all' && li.dataset.k !== f; });
}));
