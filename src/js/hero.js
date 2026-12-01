// The hero: velvet, and the frame of the emblem opening as a portal
import { $, clamp, smooth, lerp, calm } from './util.js';
import { createVelvet } from './velvet.js';
import { shape } from './shape.js';

export const stage = { fade: 0, sweep: 0, foil: 1, open: 0 };

export function createHero() {
  const canvas = $('#gl'), aperture = $('#aperture'), rim = $('#rim path'), copy = $('#heroCopy'),
    cue = $('#cue'), image = $('img', aperture), draw = $('#draw'), fallback = $('#heroFallback');
  const velvet = createVelvet(canvas, () => document.documentElement.classList.add('no-gl'));
  const pointer = { x: .5, y: .4, sx: .5, sy: .4, moved: false };
  addEventListener('pointermove', (e) => { pointer.x = e.clientX / innerWidth; pointer.y = e.clientY / innerHeight; pointer.moved = true; }, { passive: true });

  let W = 0, H = 0, logoW = 600, logoH = 343, emblem = {};
  const logoY = .45;
  function size() {
    W = canvas.parentElement.clientWidth; H = canvas.parentElement.clientHeight;
    logoW = Math.min(600, W * .82, H * .9); logoH = logoW * 345 / 604;
    emblem = {
      x: W / 2 + ((1328.9 - 1030) / 604 - .5) * logoW,
      y: H * logoY + ((478 - 365) / 345 - .5) * logoH,
      h: 210.5 / 345 * logoH,
    };
    Object.assign(draw.style, { width: logoW + 'px', height: logoH + 'px', left: (W - logoW) / 2 + 'px', top: H * logoY - logoH / 2 + 'px' });
  }
  addEventListener('resize', size);
  size();

  function render(ms) {
    if (scrollY > H + 40) return;
    const o = stage.open, k = Math.pow(o, 2.15);
    const maxH = Math.max(H * 2.9, W / .75 * 2.5);
    const h = lerp(emblem.h * .9, maxH, k), w = h * .7506;
    const cx = lerp(emblem.x, W / 2, k), cy = lerp(emblem.y, H / 2, k);
    const pts = shape.map(([x, y]) => [cx + (x - .5) * w, cy + (y - .5) * h]);
    aperture.style.clipPath = 'polygon(' + pts.map((p) => `${p[0].toFixed(1)}px ${p[1].toFixed(1)}px`).join(',') + ')';
    aperture.style.opacity = smooth(0, .12, o);
    rim.setAttribute('d', 'M' + pts.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L') + 'Z');
    rim.style.opacity = smooth(0, .08, o) * (1 - smooth(.78, .96, o));

    const away = clamp(scrollY / H);
    image.style.transform = `translate3d(0,${calm ? 0 : away * H * .22}px,0) scale(${lerp(1.3, 1.02, smooth(0, 1, o))})`;
    const c = smooth(.8, 1, o);
    copy.style.opacity = c * (1 - smooth(.25, .75, away));
    copy.style.transform = `translateY(${(1 - c) * 28 - away * 60}px)`;
    copy.style.visibility = c > .01 ? 'visible' : 'hidden';
    copy.style.pointerEvents = c > .6 ? 'auto' : 'none';
    cue.style.opacity = smooth(.95, 1, o) * (1 - smooth(0, .1, away)) * (W > 900 ? 1 : 0);

    const gone = 1 - smooth(.02, .16, o);
    draw.style.visibility = gone > .01 ? 'visible' : 'hidden';
    fallback.style.opacity = stage.fade;
    if (o < .96) {
      if (!pointer.moved && !calm) { pointer.x = .5 + Math.sin(ms / 2600) * .28; pointer.y = .42 + Math.sin(ms / 1900) * .14; }
      pointer.sx = lerp(pointer.sx, pointer.x, .06); pointer.sy = lerp(pointer.sy, pointer.y, .06);
      velvet.draw({ width: W, height: H, mx: pointer.sx, my: pointer.sy, logoW, logoH, logoY, time: calm ? 8 : ms / 1000, fade: stage.fade, sweep: stage.sweep, foil: stage.foil * gone });
    }
  }
  return { render, loaded: velvet.loaded };
}
