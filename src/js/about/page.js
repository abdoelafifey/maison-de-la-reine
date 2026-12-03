// About the Maison: the brand text sits in the page. The pictures, the craft notes and every
// movement on scroll are set here, so the markup stays plain text a CMS can fill.
// Each part moves in its own way: the opening drifts, the vision floats, the promise travels
// sideways, the aims read in turn, the craft rises at three speeds, and the emblem opens on the crown.
import { $, $$, clamp, smooth, lerp, calm, FRAME } from '../util.js';
import I from '../images.js';
import { craftStops } from '../data.js';

// the emblem frame as numbers, so it can be redrawn at any size around any point
const frameNums = FRAME.match(/[MLCZ]|-?[\d.]+/g);
function framePath(cx, cy, h) {
  const k = h / 133.2; let n = 0;
  return frameNums.map((t) => {
    if (/[MLCZ]/.test(t)) return t;
    const v = +t, axis = n++ % 2;
    return +(axis ? cy + (v - 66.6) * k : cx + (v - 50) * k).toFixed(1);
  }).join(' ');
}

export function initAbout() {
  $('#leadImg').src = I.queen;
  $('#kingdomImg').src = I.crown;
  $('#note .a img').src = I.column; $('#note .a img').style.objectPosition = '80% 40%';
  $('#note .b img').src = I['spiral-pendant'];
  [I.curtain, I.veil, I.mono].forEach((src, i) => { $$('#promise .photo img')[i].src = src; });
  const macro = [I['d-emerald'], I['d-band'], I['d-dome']];
  $('#makingList').innerHTML = craftStops.map((s, i) => `<li><figure><img src="${macro[i]}" alt=""></figure><h3>${s.title}</h3><p>${s.text}</p></li>`).join('');

  // the closing sentence arrives word by word
  const say = $('#kingdomText');
  say.innerHTML = say.textContent.split(/\s+/).map((w) => `<span>${w}</span>`).join(' ');
  const words = $$('span', say);

  const lead = $('#lead'), leadBg = $('.bg', lead), words1 = $('.words', lead);
  const note = $('#note'), figs = $$('.fig', note), paras = $$('#note .texts p');
  const promise = $('#promise'), track = $('.track', promise), panels = $$('.panel', promise), pphotos = $$('.photo img', promise), bar = $('.bar i', promise);
  const aims = $$('#aims .aim');
  const making = $$('#makingList li');
  const kingdom = $('#kingdom'), kbg = $('.bg', kingdom), kimg = $('img', kbg), ring = $('.ring path', kingdom), row = $('.row', kingdom), shade = $('.shade', kingdom), close = $('.close', kingdom);
  addEventListener('load', () => lead.classList.add('in'));
  requestAnimationFrame(() => lead.classList.add('in'));

  return () => {
    const W = innerWidth, H = innerHeight, stacked = W <= 900;
    if (calm) {
      words.forEach((w) => w.classList.add('on')); panels.forEach((p) => p.classList.add('on'));
      [...paras, ...aims].forEach((p) => { p.style.opacity = 1; }); kbg.style.clipPath = 'none'; ring.removeAttribute('d'); return;
    }
    // the opening picture drifts upward more slowly than the page; the words leave first
    const y = clamp(scrollY / H, 0, 1.2);
    leadBg.style.transform = `translate3d(0,${y * 12}svh,0)`;
    words1.style.transform = `translate3d(0,${-y * 8}svh,0)`;
    words1.style.opacity = clamp(1.25 - y * 1.5);

    // the vision: the sentence nearest the middle reads, the two pictures float at their own pace
    paras.forEach((p) => {
      const r = p.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - H * .5) / H;
      p.style.opacity = clamp(1.3 - d * 2.4, .14, 1).toFixed(3);
    });
    const nr = note.getBoundingClientRect(), np = (nr.top + nr.height / 2 - H / 2) / H;
    figs.forEach((f, i) => { f.style.transform = stacked ? '' : `translate3d(0,${np * (i ? -240 : 130)}px,0)`; });

    // the promise: the page scrolls, the row of pictures travels sideways
    const pr = promise.getBoundingClientRect(), q = clamp(-pr.top / (pr.height - H));
    if (stacked) {
      track.style.transform = ''; pphotos.forEach((m) => { m.style.transform = ''; });
      panels.forEach((p) => { const r = p.getBoundingClientRect(); p.classList.toggle('on', r.top < H * .62 && r.bottom > H * .3); });
    } else {
      track.style.transform = `translate3d(${-q * 200}vw,0,0)`;
      pphotos.forEach((m, i) => { m.style.transform = `translate3d(${(i - q * 2) * 6}vw,0,0)`; });
      panels.forEach((p, i) => p.classList.toggle('on', Math.abs(i - q * 2) < .55));
      bar.style.transform = `scaleX(${q})`;
    }

    // purpose, vision, mission: the one in the middle is the one that reads
    aims.forEach((a) => {
      const r = a.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - H * .5) / H;
      a.style.opacity = clamp(1.45 - d * 2.2, .16, 1).toFixed(3);
    });

    // the craft: three close pictures climb at three speeds
    making.forEach((m, i) => {
      const r = m.getBoundingClientRect(), p = (r.top + r.height / 2 - H / 2) / H;
      m.style.transform = stacked ? '' : `translate3d(0,${p * [-40, 70, -110][i]}px,0)`;
    });

    // the closing: the emblem opens until the crown fills the screen, then the sentence lights
    const kr = kingdom.getBoundingClientRect(), kq = clamp(-kr.top / (kr.height - H));
    const open = smooth(0, .55, kq);
    if (open >= 1) { kbg.style.clipPath = 'none'; ring.setAttribute('d', ''); }
    else {
      const d = framePath(W / 2, H / 2, lerp(H * .56, H * 4.6, open));
      kbg.style.clipPath = `path('${d}')`; ring.setAttribute('d', d); ring.style.opacity = clamp(1 - open * 1.6);
    }
    shade.style.opacity = open.toFixed(3);
    kimg.style.transform = `scale(${lerp(1.3, 1.02, open)})`;
    close.style.opacity = clamp((kq - .5) / .12);
    const lit = clamp((kq - .56) / .3);
    words.forEach((w, i) => w.classList.toggle('on', i < lit * words.length));
    row.classList.toggle('on', kq > .9);
  };
}
