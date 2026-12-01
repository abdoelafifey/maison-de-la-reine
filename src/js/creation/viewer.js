// The enlarged picture: tap or click to come closer, drag to look around, pinch on touch screens
import { $, $$, clamp } from '../util.js';
import { scroller } from '../scroll.js';

const CLOSE = 2.4, MAX = 3.5;

export function initViewer() {
  const box = $('#viewer'), view = $('.view', box), img = $('img', view), zoomButton = $('.zoom', box);
  let list = [], index = 0, onChange = () => {};
  let z = 1, x = 0, y = 0;
  const fingers = new Map();
  let start = null, spread = 0, moved = false;

  const draw = () => {
    // never drag the picture further than its own edge
    const mx = Math.max(0, (img.offsetWidth * z - view.clientWidth) / 2), my = Math.max(0, (img.offsetHeight * z - view.clientHeight) / 2);
    x = clamp(x, -mx, mx); y = clamp(y, -my, my);
    img.style.transform = `translate3d(${x}px,${y}px,0) scale(${z})`;
    view.classList.toggle('close-up', z > 1.01);
    zoomButton.setAttribute('aria-pressed', z > 1.01);
    zoomButton.setAttribute('aria-label', z > 1.01 ? 'Zoom out' : 'Zoom in');
  };
  // zoom so that the point under (px, py) stays under it
  const zoomTo = (next, px, py) => {
    const r = view.getBoundingClientRect(), cx = (px ?? r.left + r.width / 2) - r.left - r.width / 2, cy = (py ?? r.top + r.height / 2) - r.top - r.height / 2;
    next = clamp(next, 1, MAX);
    x = cx - (cx - x) * next / z; y = cy - (cy - y) * next / z; z = next;
    draw();
  };
  const reset = () => { z = 1; x = 0; y = 0; draw(); };
  const show = (i) => {
    index = (i + list.length) % list.length;
    img.src = list[index].image; img.alt = list[index].alt;
    reset(); onChange(index);
  };

  $$('[data-move]', box).forEach((b) => { b.onclick = () => show(index + +b.dataset.move); });
  zoomButton.onclick = () => zoomTo(z > 1.01 ? 1 : CLOSE);
  $('.close', box).onclick = () => box.close();
  box.addEventListener('close', () => { document.documentElement.classList.remove('viewing'); scroller.start(); fingers.clear(); });
  box.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(index - 1);
    if (e.key === 'ArrowRight') show(index + 1);
    if (e.key === '+' || e.key === '=') zoomTo(z + .6);
    if (e.key === '-') zoomTo(z - .6);
  });
  view.addEventListener('wheel', (e) => { e.preventDefault(); zoomTo(z * (e.deltaY < 0 ? 1.15 : 1 / 1.15), e.clientX, e.clientY); }, { passive: false });
  view.addEventListener('pointerdown', (e) => {
    try { view.setPointerCapture(e.pointerId); } catch { /* the pointer is already gone */ }
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size === 1) { start = { x: e.clientX, y: e.clientY }; moved = false; }
    else { const [a, b] = [...fingers.values()]; spread = Math.hypot(a.x - b.x, a.y - b.y); moved = true; }
  });
  view.addEventListener('pointermove', (e) => {
    const last = fingers.get(e.pointerId);
    if (!last) return;
    fingers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (fingers.size > 1) {
      const [a, b] = [...fingers.values()], now = Math.hypot(a.x - b.x, a.y - b.y);
      if (spread) zoomTo(z * now / spread, (a.x + b.x) / 2, (a.y + b.y) / 2);
      spread = now;
      return;
    }
    if (Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) moved = true;
    if (z > 1.01) { x += e.clientX - last.x; y += e.clientY - last.y; draw(); }
  });
  const lift = (e) => {
    if (!fingers.delete(e.pointerId)) return;
    spread = 0;
    if (fingers.size || e.type === 'pointercancel') return;
    const dx = e.clientX - start.x;
    if (!moved) zoomTo(z > 1.01 ? 1 : CLOSE, e.clientX, e.clientY);
    else if (z <= 1.01 && Math.abs(dx) > 50) show(index + (dx < 0 ? 1 : -1));
  };
  view.addEventListener('pointerup', lift);
  view.addEventListener('pointercancel', lift);
  addEventListener('resize', () => box.open && draw());

  return {
    open(pictures, i, changed) {
      list = pictures; onChange = changed;
      document.documentElement.classList.add('viewing');
      scroller.stop();
      box.showModal();
      show(i);
    },
  };
}
