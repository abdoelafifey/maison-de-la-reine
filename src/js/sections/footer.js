// The end of the visit: the page lifts to uncover the footer, the emblem is struck again,
// a candle follows the hand, and each house opens its picture
import { $, $$, clamp, lerp, calm } from '../util.js';
import { shape } from '../shape.js';
import { visit, collections } from '../data.js';
import { scroller } from '../scroll.js';

const NS = 'http://www.w3.org/2000/svg';
const outline = (s) => 'M' + shape.map(([x, y]) => `${(50 + (x - .5) * 100 * s).toFixed(2)} ${(66.6 + (y - .5) * 133.2 * s).toFixed(2)}`).join('L') + 'Z';

export function initFooter() {
  const footer = $('footer'), main = $('main'), emblem = $('.emblem', footer), list = $('.houses ul', footer);
  const paths = $$($('#draw') ? '#draw path' : 'header .mk path').map((p) => p.getAttribute('d'));
  const emblemPaths = paths.map((d) => `<path pathLength="1" d="${d}"/>`).join('');
  emblem.innerHTML = emblemPaths;
  // one medallion for every published collection, in the brand's order
  [...collections].reverse().forEach((c) => {
    list.insertAdjacentHTML('beforeend', `<li><a href="#p" data-page="Collection details: ${c.name}"><span class="art"><span class="face"><img src="${c.image}" alt="" style="object-position:${c.focus || '50% 40%'}"></span></span><span class="name">${c.name}</span></a></li>`);
  });

  $$('.art', footer).forEach((art) => {
    $('.face', art).insertAdjacentHTML('afterbegin', `<svg class="seal" viewBox="1218 366 222 224" aria-hidden="true">${paths.map((d) => `<path d="${d}"/>`).join('')}</svg>`);
    art.insertAdjacentHTML('beforeend', `<svg class="rim" xmlns="${NS}" viewBox="0 0 100 133.2" aria-hidden="true"><path class="a" d="${outline(1)}"/><path class="b" d="${outline(1.1)}"/></svg>`);
  });

  // contact details
  $$('[data-visit]', footer).forEach((el) => { const v = visit[el.dataset.visit]; if (v) el.textContent = v; });
  const status = $('#openNow');
  if (visit.hours) {
    const now = new Intl.DateTimeFormat('en-GB', { timeZone: visit.hours.timeZone, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' })
      .formatToParts(new Date()).reduce((o, p) => ({ ...o, [p.type]: p.value }), {});
    const today = visit.hours.days[['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(now.weekday)];
    const time = `${now.hour}:${now.minute}`, open = !!today && time >= today[0] && time < today[1];
    status.textContent = open ? 'Open now' : 'Closed now';
    status.className = open ? 'open' : '';
    status.hidden = false;
  }

  $('#top').addEventListener('click', () => scroller.to(0));

  // on phones the houses form a row; the one in the middle shows its picture
  const items = $$('li', list);
  const middle = () => {
    const row = list.scrollWidth > list.clientWidth + 4, mid = list.getBoundingClientRect().left + list.clientWidth / 2;
    let best = null, gap = Infinity;
    items.forEach((li) => { const r = li.getBoundingClientRect(), g = Math.abs(r.left + r.width / 2 - mid); if (g < gap) { gap = g; best = li; } });
    items.forEach((li) => li.classList.toggle('on', row && li === best));
  };
  list.addEventListener('scroll', middle, { passive: true });
  // the row starts on its centre house, with a neighbour showing on each side
  requestAnimationFrame(() => {
    const li = items[Math.floor(items.length / 2)];
    if (list.scrollWidth > list.clientWidth + 4) list.scrollLeft = li.offsetLeft - items[0].offsetLeft;
    middle();
  });

  // lift the page off the footer only when the whole footer fits on the screen
  const fit = () => {
    footer.classList.remove('under');
    footer.classList.toggle('under', !calm && footer.offsetHeight <= innerHeight + 1);
    middle();
  };
  new ResizeObserver(fit).observe(footer);
  addEventListener('resize', fit);
  fit();

  const candle = { x: .5, y: .22 }, goal = { x: .5, y: .22 };
  let hand = false;
  footer.addEventListener('pointermove', (e) => {
    const r = footer.getBoundingClientRect();
    goal.x = (e.clientX - r.left) / r.width; goal.y = (e.clientY - r.top) / r.height; hand = true;
  });
  footer.addEventListener('pointerleave', () => { hand = false; });
  if (calm) footer.classList.add('lit');

  return (ms) => {
    const shown = clamp((innerHeight - main.getBoundingClientRect().bottom) / Math.min(footer.offsetHeight, innerHeight));
    if (shown <= 0) { if (!calm) footer.classList.remove('lit'); return; }
    if (shown > .55) footer.classList.add('lit');
    if (calm) return;
    if (!hand) { goal.x = .5; goal.y = .22; }
    candle.x = lerp(candle.x, goal.x, .06); candle.y = lerp(candle.y, goal.y, .06);
    footer.style.setProperty('--x', `${candle.x * 100}%`);
    footer.style.setProperty('--y', `${candle.y * 100}%`);
    footer.style.setProperty('--flame', (.9 + Math.sin(ms / 370) * .05 + Math.sin(ms / 130) * .03).toFixed(3));
    // the page rises, and the footer settles into place beneath it
    footer.style.setProperty('--rise', `${footer.classList.contains('under') ? (shown - 1) * 48 : 0}px`);
  };
}
