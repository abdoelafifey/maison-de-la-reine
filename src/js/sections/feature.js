// The featured creation: the picture moves closer to each part, and a soft light follows
import { $, clamp, lerp, calm } from '../util.js';
import { featureStops } from '../data.js';
import { pinned, swapText } from '../steps.js';

export function initFeature() {
  const section = $('#creations'), frame = $('.macro', section), pan = $('.pan', frame), glint = $('.glint', frame);
  const frameAt = pinned(section, featureStops, swapText($('.words', section), 'h2'));
  const light = { x: .5, y: .3 }, goal = { x: .5, y: .3 };
  let moved = false;
  frame.addEventListener('pointermove', (e) => {
    const r = frame.getBoundingClientRect();
    goal.x = (e.clientX - r.left) / r.width; goal.y = (e.clientY - r.top) / r.height; moved = true;
  });
  return (ms) => {
    const at = frameAt();
    if (!at) return;
    const W = frame.clientWidth, H = frame.clientHeight, z = at.zoom;
    const tx = clamp(.5 - at.x * z, 1 - z, 0) * W, ty = clamp(H / 2 - at.y * z * W, H - z * W, 0);
    pan.style.transform = `translate3d(${tx}px,${ty}px,0) scale(${z})`;
    if (!moved && !calm) { goal.x = .5 + Math.sin(ms / 2100) * .35; goal.y = .4 + Math.cos(ms / 2800) * .25; }
    light.x = lerp(light.x, goal.x, .08); light.y = lerp(light.y, goal.y, .08);
    glint.style.setProperty('--x', `${light.x * 100}%`);
    glint.style.setProperty('--y', `${light.y * 100}%`);
  };
}
