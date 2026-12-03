// About the Maison: the brand text sits in the page. The pictures, the craft notes and every
// movement on scroll are set here, so the markup stays plain text a CMS can fill.
import { $, $$, clamp, calm } from '../util.js';
import I from '../images.js';
import { craftStops } from '../data.js';
import { door } from '../collections/door.js';

export function initAbout() {
  $('#leadImg').src = I.queen;
  $('#kingdomImg').src = I.crown;
  $('#storyDoor').innerHTML = door({ image: I.column, focus: '50% 40%' });
  $('#makingList').innerHTML = craftStops.map((s) => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`).join('');
  [I['d-band'], I['d-seal']].forEach((src, i) => { $$('#making .shot img')[i].src = src; });

  // the promise: one picture for each line, shown as the line lights
  const picks = [{ image: I.ruby, focus: '50% 30%' }, { image: I.curtain, focus: '50% 30%' }, { image: I.mono, focus: '30% 50%' }];
  $('#promiseDoor').innerHTML = `<span class="door"><span class="pane">${picks.map((c) => `<img src="${c.image}" alt="" style="object-position:${c.focus}">`).join('')}</span><svg class="rim" viewBox="0 0 100 133.2" aria-hidden="true"><path d="M50 0L85.9 35.165C94.9 43.823 100 55.278 100 66.6C100 78.322 94.9 89.377 85.9 97.902L50 133.2L14.1 97.902C5.1 89.377 0 78.322 0 66.6C0 55.278 5.1 43.823 14.1 35.165Z"/></svg></span>`;
  const aims = [{ image: I.veil, focus: '50% 55%' }, { image: I['regent-crown'], focus: '50% 40%' }, { image: I['emerald-pair'], focus: '50% 40%' }];
  $$('[data-door]').forEach((el) => { el.innerHTML = door(aims[+el.dataset.door]); });

  // the closing sentence arrives word by word
  const say = $('#kingdomText');
  say.innerHTML = say.textContent.split(/\s+/).map((w) => `<span>${w}</span>`).join(' ');
  const words = $$('span', say);

  const lead = $('#lead'), leadBg = $('.bg', lead), words1 = $('.words', lead);
  const promise = $('#promise'), pimgs = $$('#promiseDoor img'), lines = $$('.lines li', promise);
  const paras = $$('#story .texts p');
  const kingdom = $('#kingdom'), kbg = $('.bg', kingdom);
  const shots = $$('#making .shot');
  addEventListener('load', () => lead.classList.add('in'));
  requestAnimationFrame(() => lead.classList.add('in'));

  return () => {
    if (calm) { words.forEach((w) => w.classList.add('on')); lines.forEach((l) => l.classList.add('on')); pimgs[0].classList.add('on'); paras.forEach((p) => { p.style.opacity = 1; }); return; }
    // the opening picture drifts upward more slowly than the page; the words leave first
    const y = clamp(scrollY / innerHeight, 0, 1.2);
    leadBg.style.transform = `translate3d(0,${y * 12}svh,0)`;
    words1.style.transform = `translate3d(0,${-y * 8}svh,0)`;
    words1.style.opacity = clamp(1.25 - y * 1.5);

    // the story: the sentence nearest the middle of the screen is the one that reads
    paras.forEach((p) => {
      const r = p.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - innerHeight * .5) / innerHeight;
      p.style.opacity = clamp(1.3 - d * 2.4, .18, 1).toFixed(3);
    });

    // the promise: the section is tall, the scene stays still while the lines change
    const pr = promise.getBoundingClientRect(), q = clamp(-pr.top / (pr.height - innerHeight));
    const at = Math.min(lines.length - 1, Math.floor(q * lines.length * .999));
    lines.forEach((l, i) => l.classList.toggle('on', i === at));
    pimgs.forEach((m, i) => m.classList.toggle('on', i === at));

    // the two craft pictures move at different speeds
    shots.forEach((s, i) => {
      const r = s.parentElement.getBoundingClientRect(), p = (r.top + r.height / 2 - innerHeight / 2) / innerHeight;
      s.style.transform = `translate3d(0,${p * (i ? -90 : 60)}px,0)`;
    });

    // the closing: a slow push into the picture, and the sentence lights word by word
    const kr = kingdom.getBoundingClientRect(), kp = clamp((innerHeight - kr.top) / (kr.height + innerHeight));
    kbg.style.transform = `translate3d(0,${(kp - .5) * 14}svh,0) scale(${1.08 + (kp) * .08})`;
    const lit = clamp((innerHeight * .8 - say.getBoundingClientRect().top) / (innerHeight * .5));
    words.forEach((w, i) => w.classList.toggle('on', i < lit * words.length));
  };
}
