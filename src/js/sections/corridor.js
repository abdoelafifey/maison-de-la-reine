// The walk: a pair of doors in the shape of the emblem's frame for each featured collection
import { $, $$, clamp, smooth, lerp, calm } from '../util.js';
import { shape } from '../shape.js';
import { collections, slug } from '../data.js';
import { scroller } from '../scroll.js';
import images from '../images.js';

const N = collections.length, LAST = N - 1;
const GAP = 1, FIRST = 1.35, END = FIRST + LAST * GAP, TRAVEL = END + .75, RATIO = 1 / .7506;
// velvets alternate; more collections simply repeat the cycle
const walls = [
  ['velvet-wine', 'rgba(24,8,4,.55)'],
  ['velvet-green', 'rgba(0,0,0,.12)'],
  ['velvet-wine', 'rgba(30,0,8,.2)'],
  ['velvet-green', 'rgba(0,6,4,.34)'],
  ['velvet-wine', 'rgba(60,0,10,.08)'],
];

export function initCorridor() {
  const section = $('#corridor'), canvas = $('canvas', section), g = canvas.getContext('2d'),
    sign = $('#sign'), rail = $('#rail');
  const load = (key) => Object.assign(new Image(), { src: images[key] });
  const textures = { 'velvet-wine': load('velvet-wine'), 'velvet-green': load('velvet-green') };
  // the representative image of each collection hangs beside its doorway;
  // the last one is also what waits at the end of the walk
  const pictures = collections.map((c) => Object.assign(new Image(), { src: c.image }));
  const arrival = pictures[LAST];
  section.style.height = `${N * 50 + 80}vh`;
  const count = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][N - 1] || N;
  $('#arrive h2').textContent = `${count} ${N === 1 ? 'house' : 'houses'}, one Maison.`;
  const arrival_ = $('#arrive'), thumb = $('img', sign);
  // the same houses, reachable by keyboard without walking
  $('.sr', section).innerHTML = collections.map((c) => `<li><a href="collection.html?c=${slug(c.name)}">The House of ${c.name}</a></li>`).join('');
  // the emblem, struck on the doors
  const emblem = $$('#draw path').map((p) => new Path2D(p.getAttribute('d')));
  const dust = Array.from({ length: 80 }, () => [Math.random(), Math.random(), Math.random() * 1.4 + .3, Math.random() * 6.28]);
  let W = 0, H = 0, shown = 0, current = -1;

  function size() {
    W = canvas.clientWidth; H = canvas.clientHeight;
    const d = Math.min(devicePixelRatio || 1, W < 900 ? 1.25 : 1.5);
    canvas.width = Math.round(W * d); canvas.height = Math.round(H * d);
    g.setTransform(d, 0, 0, d, 0, 0);
  }
  addEventListener('resize', size);
  size();

  collections.forEach((c, i) => {
    const b = document.createElement('button');
    b.innerHTML = '<i></i>';
    b.setAttribute('aria-label', 'The House of ' + c.name);
    b.onclick = () => scroller.to(section.offsetTop + (i * GAP + .25) / TRAVEL * (section.offsetHeight - H));
    rail.append(b);
  });

  // adds the frame outline to the current path
  function trace(cx, cy, w) {
    const h = w * RATIO;
    shape.forEach(([x, y], n) => g[n ? 'lineTo' : 'moveTo'](cx + (x - .5) * w, cy + (y - .5) * h));
    g.closePath();
  }
  function cover(img, cx, cy, w, h, focus = .5) {
    if (!img.complete || !img.naturalWidth) return;
    const r = Math.max(w / img.naturalWidth, h / img.naturalHeight), dw = img.naturalWidth * r, dh = img.naturalHeight * r;
    g.drawImage(img, cx - dw / 2, cy - dh * focus, dw, dh);
  }

  // two leaves that swing open as you reach them
  function doorLeaves(i, depth, cx, cy, w, near) {
    const open = 1 - smooth(.62, 1.22, depth);
    if (open >= .995) return;
    const hw = w / 2, hh = w * RATIO / 2, turn = Math.cos(open * Math.PI / 2);
    const [texture, tint] = walls[(i + 1) % walls.length];
    for (const side of [-1, 1]) {
      const hinge = cx + side * hw;
      g.save();
      g.globalAlpha = clamp((depth - .12) / .3);
      g.beginPath(); trace(cx, cy, w); g.clip();
      g.translate(hinge, 0); g.scale(turn, 1); g.translate(-hinge, 0);
      g.beginPath(); g.rect(side < 0 ? cx - hw : cx, cy - hh, hw, hh * 2); g.clip();
      g.beginPath(); trace(cx, cy, w); g.clip();
      cover(textures[texture], cx, cy, w * 1.5, hh * 2.4);
      g.fillStyle = tint; g.fillRect(cx - hw, cy - hh, w, hh * 2);
      const light = g.createLinearGradient(hinge, 0, cx, 0);
      light.addColorStop(0, `rgba(0,0,0,${.78 - near * .25})`); light.addColorStop(1, `rgba(0,0,0,${.38 - near * .22 + open * .45})`);
      g.fillStyle = light; g.fillRect(cx - hw, cy - hh, w, hh * 2);
      // raised panels following the frame
      g.strokeStyle = `rgba(222,184,168,${.75 * near})`;
      for (const [scale, line] of [[.9, 1.2], [.84, .6], [.56, .8]]) { g.beginPath(); trace(cx, cy, w * scale); g.lineWidth = line; g.stroke(); }
      const k = hh * .8 / 216;
      g.save(); g.translate(cx, cy); g.scale(k, k); g.translate(-1328.9, -478);
      const foil = g.createLinearGradient(1245, 372, 1412, 584);
      [[0, '#9a6c5f'], [.35, '#f6ddd0'], [.55, '#a9786a'], [.8, '#ebcabc'], [1, '#7f5649']].forEach(([at, c]) => foil.addColorStop(at, c));
      g.fillStyle = foil; g.globalAlpha *= near;
      emblem.forEach((p) => g.fill(p));
      g.restore();
      g.fillStyle = `rgba(255,224,208,${(.5 + open * .4) * near})`;
      g.fillRect(cx + (side < 0 ? -1.6 : .4), cy - hh, 1.2, hh * 2);
      g.restore();
    }
  }

  function draw(t) {
    const cam = shown * TRAVEL, cx = W / 2, narrow = W < 600;
    // on phones the doorway sits higher and smaller, clear of the caption
    const low = H < 500 && W > H;      // a phone turned on its side
    const squat = !narrow && H < 820;  // a laptop screen: lift the doorway clear of its caption
    const cy = H * (low ? .37 : narrow ? .34 : squat ? .43 : .47), base = low ? H * .42 : narrow ? Math.min(W * .5, H * .26) : Math.min(W * .66, H * (squat ? .45 : .52));
    g.fillStyle = '#070102';
    g.fillRect(0, 0, W, H);

    // destination: the Crown, seen through the last doorway
    const arrive = smooth(END - .55, END + .4, cam);
    const lastDepth = Math.max(FIRST + LAST * GAP - cam, .12), open = base / lastDepth;
    const far = Math.max(FIRST + LAST * GAP + .9 - cam, .55);
    const iw = Math.max(base * 1.5 / far, Math.min(open * 1.06, W * 1.08), W * arrive * 1.04);
    const ih = Math.max(base * 2 / far, Math.min(open * RATIO * 1.04, H * 1.15), H * arrive * 1.04);
    cover(arrival, cx, lerp(cy, H / 2, arrive), iw, ih);

    // floor lines fade as we arrive
    g.globalAlpha = (1 - arrive) ** 3;
    const floor = g.createLinearGradient(0, cy + base * .25, 0, H);
    floor.addColorStop(0, 'rgba(10,2,3,0)'); floor.addColorStop(.4, 'rgba(12,2,4,.8)'); floor.addColorStop(1, '#000');
    g.fillStyle = floor; g.fillRect(0, cy + base * .25, W, H);
    g.lineWidth = 1; g.strokeStyle = 'rgba(217,179,165,.2)'; g.beginPath();
    for (let i = -6; i <= 6; i++) { g.moveTo(cx + i * base * .045, cy + base * .27); g.lineTo(cx + i * base * .85, cy + base * 2.4); }
    for (let i = 0; i < 14; i++) {
      const y = cy + base * .95 / (i * .5 + .5 - (cam % .5));
      if (y < H && y > cy + base * .27) { g.moveTo(0, y); g.lineTo(W, y); }
    }
    g.stroke();
    g.globalAlpha = 1;

    // walls, far to near
    for (let i = LAST; i >= 0; i--) {
      const depth = FIRST + i * GAP - cam;
      if (depth < .12) continue;
      const w = base / depth, hw = w / 2;
      if (w > W * 3.4 && w * RATIO > H * 3.4) continue;
      const near = clamp(1.25 - depth * .2, .28, 1);
      g.save();
      g.globalAlpha = clamp((depth - .12) / .3);
      g.beginPath(); g.rect(-10, -10, W + 20, H + 20); trace(cx, cy, w); g.clip('evenodd');
      const [texture, tint] = walls[i % walls.length], zoom = 1.08 + .5 / (depth + .4);
      cover(textures[texture], cx, H / 2, W * zoom, H * zoom);
      g.fillStyle = tint; g.fillRect(0, 0, W, H);
      const shade = g.createRadialGradient(cx, cy, hw * .6, cx, cy, hw * 3 + W * .28);
      shade.addColorStop(0, `rgba(0,0,0,${(1 - near) * .75})`); shade.addColorStop(1, `rgba(0,0,0,${.92 - near * .34})`);
      g.fillStyle = shade; g.fillRect(0, 0, W, H);

      // a light above each side, and the collection's picture beneath it (wide screens)
      for (const side of [-1, 1]) {
        const x = cx + side * hw * 2.12, ly = cy - hw * .98;
        const flicker = calm ? 1 : 1 + Math.sin(t / 190 + i * 3 + side) * .06;
        const glow = g.createRadialGradient(x, ly, 0, x, ly, hw * 1.25 * flicker);
        glow.addColorStop(0, `rgba(255,200,140,${.5 * near})`); glow.addColorStop(.12, `rgba(255,165,100,${.18 * near})`); glow.addColorStop(1, 'rgba(255,140,70,0)');
        g.fillStyle = glow; g.fillRect(x - hw * 1.3, ly - hw * 1.3, hw * 2.6, hw * 2.6);

        if (W > 900 && H > 500) {
          const pw = hw * .86, ph = hw * 1.16, px = x - pw / 2, py = cy - hw * .72;
          g.fillStyle = `rgba(0,0,0,${.45 * near})`; g.fillRect(px - pw * .02, py + ph * .05, pw * 1.1, ph * 1.04);
          g.save(); g.beginPath(); g.rect(px, py, pw, ph); g.clip();
          g.fillStyle = '#120406'; g.fillRect(px, py, pw, ph);
          cover(pictures[i], x, py + ph / 2, pw, ph);
          g.fillStyle = `rgba(0,0,0,${(1 - near) * .65})`; g.fillRect(px, py, pw, ph);
          g.restore();
          g.strokeStyle = `rgba(222,184,168,${near})`;
          g.lineWidth = Math.max(1, hw * .012); g.strokeRect(px, py, pw, ph);
          g.lineWidth = .8; g.strokeRect(px - hw * .055, py - hw * .055, pw + hw * .11, ph + hw * .11);
        }
        // fluted column between the picture and the edge of the room
        for (let j = 0; j < 6; j++) {
          const fx = cx + side * hw * (2.86 + j * .07);
          g.beginPath(); g.moveTo(fx, cy - hw * .9); g.lineTo(fx, H + 20);
          g.strokeStyle = j % 2 ? `rgba(0,0,0,${.42 * near})` : `rgba(255,220,205,${.13 * near})`;
          g.lineWidth = Math.max(1, hw * .022); g.stroke();
        }
      }
      g.restore();
      doorLeaves(i, depth, cx, cy, w, near);

      // the doorway: a shadowed reveal, a rose-gold moulding with a lit edge, and fine rules
      g.globalAlpha = clamp((depth - .12) / .3);
      for (const [scale, width, alpha] of [[1.075, .09, .2], [1.045, .07, .3], [1.02, .05, .4]]) {
        g.beginPath(); trace(cx, cy, w * scale); g.lineWidth = hw * width; g.strokeStyle = `rgba(0,0,0,${alpha})`; g.stroke();
      }
      const foil = g.createLinearGradient(cx - hw, cy - hw * 1.3, cx + hw, cy + hw * 1.3);
      [[0, '154,108,95'], [.24, '248,222,210'], [.42, '150,101,87'], [.62, '240,208,194'], [.8, '169,120,106'], [1, '120,80,68']]
        .forEach(([at, c]) => foil.addColorStop(at, `rgba(${c},${near})`));
      g.strokeStyle = foil;
      for (const [scale, line] of [[1.012, Math.max(1.6, hw * .026)], [1.09, 1], [1.125, .6], [1.27, .8]]) {
        g.beginPath(); trace(cx, cy, w * scale); g.lineWidth = line; g.stroke();
      }
      g.beginPath(); trace(cx, cy, w); g.lineWidth = 1; g.strokeStyle = `rgba(255,240,232,${.7 * near})`; g.stroke();
      g.globalAlpha = 1;
    }

    g.fillStyle = '#ffd6be';
    for (const [px, py, s, phase] of dust) {
      const x = px * W + (calm ? 0 : Math.sin(t / 3000 + phase) * 18);
      const y = ((py * H - (calm ? 0 : t * .006 * s) - shown * H * .5) % H + H) % H;
      g.globalAlpha = .13 + (calm ? 0 : .12 * Math.sin(t / 900 + phase));
      g.fillRect(x, y, s, s);
    }
    g.globalAlpha = 1;
    const dusk = g.createLinearGradient(0, H * (W < 600 ? .46 : .58), 0, H);
    dusk.addColorStop(0, 'rgba(0,0,0,0)'); dusk.addColorStop(.55, 'rgba(0,0,0,.72)'); dusk.addColorStop(1, 'rgba(0,0,0,.9)');
    g.fillStyle = dusk; g.fillRect(0, H * .46, W, H * .54);
  }

  return (t) => {
    const r = section.getBoundingClientRect();
    const target = clamp(-r.top / (r.height - H));
    if (r.bottom <= 0 || r.top >= innerHeight) { shown = target; return; }
    shown = calm ? target : lerp(shown, target, .12);
    draw(t);
    const i = clamp(Math.ceil(shown * TRAVEL - FIRST + .6), 0, LAST);
    if (i !== current) {
      current = i;
      $('h2', sign).textContent = 'The House of ' + collections[i].name;
      $('p', sign).textContent = collections[i].intro;
      thumb.src = collections[i].image;
      $('a', sign).href = `collection.html?c=${slug(collections[i].name)}`;
      [...rail.children].forEach((b, j) => b.setAttribute('aria-current', i === j));
      if (!calm) sign.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
    }
    const cam = shown * TRAVEL, fade = 1 - smooth(END - .5, END - .15, cam), end = smooth(END + .1, END + .5, cam);
    sign.style.visibility = fade > .01 ? 'visible' : 'hidden';
    sign.style.opacity = fade;
    rail.style.opacity = fade;
    arrival_.style.opacity = end;
    arrival_.style.visibility = end > .01 ? 'visible' : 'hidden';
  };
}
