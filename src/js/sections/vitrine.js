// The vitrine: one creation forward, the others waiting. Drag, use the arrows, or select one.
import { $, $$ } from '../util.js';
import { creations, slug } from '../data.js';

export function initVitrine() {
  const root = $('#vitrine'), box = $('.case', root), caption = $('.caption>div', root), wear = $('#wear'),
    view = $('#viewPiece', root), n = creations.length;
  box.innerHTML = creations.map((c) => `<figure class="piece"><img src="${c.still}" alt="${c.name}"><img class="worn" src="${c.worn}" alt="${c.name}, worn"></figure>`).join('');
  const pieces = $$('.piece', box);
  let current = 0, start = null, dragged = false;

  function show(i) {
    current = (i + n) % n;
    pieces.forEach((el, k) => {
      let at = (k - current + n) % n;
      if (at > n / 2) at -= n;
      el.dataset.at = Math.max(-2, Math.min(2, at));
      el.style.visibility = Math.abs(at) > 1 ? 'hidden' : '';
      el.setAttribute('aria-hidden', at !== 0);
      el.classList.remove('on');
    });
    $('h3', caption).textContent = creations[current].name;
    $('p', caption).textContent = creations[current].house;
    view.href = `creation.html?c=${slug(creations[current].name)}`;
    worn(false);
  }
  function worn(on) {
    pieces[current].classList.toggle('on', on);
    wear.setAttribute('aria-pressed', on);
    wear.textContent = on ? 'See the creation' : 'See it worn';
  }
  wear.onclick = () => worn(wear.getAttribute('aria-pressed') !== 'true');
  $$('.arrow', root).forEach((b) => { b.onclick = () => show(current + +b.dataset.move); });
  root.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(current - 1); if (e.key === 'ArrowRight') show(current + 1); });
  box.addEventListener('pointerdown', (e) => { start = e.clientX; dragged = false; });
  addEventListener('pointerup', (e) => {
    if (start === null) return;
    const move = e.clientX - start;
    start = null;
    if (Math.abs(move) > 45) { dragged = true; show(current + (move < 0 ? 1 : -1)); }
  });
  addEventListener('pointercancel', () => { start = null; });
  box.addEventListener('click', (e) => {
    const piece = e.target.closest('.piece');
    if (!piece || dragged) return;
    const k = pieces.indexOf(piece);
    k === current ? worn(!piece.classList.contains('on')) : show(k);
  });
  show(0);
}
