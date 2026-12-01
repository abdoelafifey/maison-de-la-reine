// A pinned section divided into stops: scrolling moves between them, buttons jump to them
import { $, clamp, smooth, lerp, calm } from './util.js';
import { scroller } from './scroll.js';

export function pinned(section, stops, write) {
  const bar = $('.steps', section);
  let current = -1, timer, k = 0;
  const buttons = stops.map((stop, i) => {
    const b = document.createElement('button');
    b.innerHTML = '<i></i>';
    b.setAttribute('aria-label', stop.title);
    b.onclick = () => scroller.to(section.offsetTop + i / (stops.length - 1) * .92 * (section.offsetHeight - innerHeight));
    bar.append(b);
    return b;
  });

  // returns the blended framing between two stops, or null when off screen
  return () => {
    const r = section.getBoundingClientRect();
    if (r.bottom <= 0 || r.top >= innerHeight) return null;
    const goal = clamp(-r.top / (r.height - innerHeight) / .92) * (stops.length - 1);
    k = calm ? Math.round(goal) : lerp(k, goal, .14);
    const i = Math.min(stops.length - 2, Math.floor(k)), f = smooth(.18, .82, k - i), a = stops[i], b = stops[i + 1];
    const near = Math.round(k);
    if (near !== current) {
      const first = current < 0;
      current = near;
      buttons.forEach((el, n) => el.setAttribute('aria-current', n === near));
      clearTimeout(timer);
      timer = write(stops[near], first);
    }
    const mix = {};
    ['x', 'y', 'zoom', 'light'].forEach((key) => { if (key in a) mix[key] = lerp(a[key], b[key], f); });
    return mix;
  };
}

// fades a block of text out, rewrites it, and fades it back
export const swapText = (block, heading) => (stop, instant) => {
  const set = () => { $(heading, block).textContent = stop.title; $('p', block).textContent = stop.text; block.classList.remove('swap'); };
  if (instant) return set();
  block.classList.add('swap');
  return setTimeout(set, 260);
};
