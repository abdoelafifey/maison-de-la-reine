import { $, $$ } from './util.js';

// stay: the header keeps its place while scrolling (pages without pinned scenes)
export function initHeader({ stay = false } = {}) {
  const header = $('#hd'), sections = $$('main>section, footer');
  let lastY = 0;
  return () => {
    const y = scrollY;
    const s = sections.find((el) => { const r = el.getBoundingClientRect(); return r.top <= 43 && r.bottom > 43; }) || sections[0];
    // once the footer is uncovered the header steps aside
    const ending = $('main').getBoundingClientRect().bottom < innerHeight * .55;
    const clear = s.id === 'hero' || s.id === 'corridor' || s.dataset.head === 'clear';
    header.classList.toggle('solid', !clear && s.dataset.head === 'light');
    header.classList.toggle('solid-dark', !clear && s.dataset.head !== 'light');
    if (ending) { header.classList.add('away'); lastY = y; }
    else if (stay) { header.classList.remove('away'); lastY = y; }
    else if (Math.abs(y - lastY) > 6 || clear) { header.classList.toggle('away', y > lastY && !clear && y > 200); lastY = y; }
  };
}
