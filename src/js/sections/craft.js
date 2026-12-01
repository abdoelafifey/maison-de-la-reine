// Craft: the piece waits in the dark. A light rests on one detail at a time, or follows the hand.
import { $, lerp, calm } from '../util.js';
import { craftStops } from '../data.js';
import { pinned, swapText } from '../steps.js';

export function initCraft() {
  const section = $('#craft'), stage = $('.stick', section), pan = $('.pan', section), lit = $('.lit', section), scene = $('.scene', section);
  const frameAt = pinned(section, craftStops, swapText($('.trait', section), 'h3'));
  const light = { x: 0, y: 0 };
  let hand = null, idle;
  const follow = (e) => {
    const r = scene.getBoundingClientRect();
    hand = { x: e.clientX - r.left, y: e.clientY - r.top };
    clearTimeout(idle);
    idle = setTimeout(() => { hand = null; }, 2400);   // then it returns to the detail
  };
  stage.addEventListener('pointermove', follow);
  stage.addEventListener('pointerdown', follow);
  stage.addEventListener('pointerleave', () => { hand = null; });

  return (ms) => {
    const at = frameAt();
    if (!at) return;
    const W = scene.clientWidth, H = scene.clientHeight;
    // the picture is 16:9; on tall screens it is wider than the screen, so the whole piece still reads
    const iw = Math.max(Math.min(W, H * 1.6), Math.min(W * 1.3, H * 1.1)), ih = iw * 9 / 16, z = at.zoom;
    const cx = W / 2, cy = H * .52;
    const tx = cx - at.x * iw * z, ty = cy - at.y * ih * z;
    pan.style.setProperty('--iw', `${iw}px`); pan.style.setProperty('--ih', `${ih}px`);
    pan.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${z})`;
    const drift = calm ? 0 : Math.sin(ms / 1500) * 14;
    const goal = hand || { x: cx + drift, y: cy };
    if (!light.x) Object.assign(light, goal);
    light.x = lerp(light.x, goal.x, .12); light.y = lerp(light.y, goal.y, .12);
    // light position in the picture's own coordinates
    lit.style.setProperty('--x', `${(light.x - tx) / z}px`);
    lit.style.setProperty('--y', `${(light.y - ty) / z}px`);
    const radius = (hand ? Math.max(at.light, .2) : at.light) * Math.max(W, H);
    lit.style.setProperty('--r', `${radius / z}px`);
  };
}
