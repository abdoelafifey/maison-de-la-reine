// One creation: its pictures, its description and specifications, and the two ways to ask for it
import { $, $$, calm } from '../util.js';
import { products, slug } from '../data.js';

export function initCreation(viewer) {
  const wanted = new URLSearchParams(location.search).get('c');
  const product = products.find((p) => slug(p.name) === wanted) || products[0];
  const { name, house, reference, description, materials, stones, gallery } = product;

  document.title = `${name} | Maison de La Reine`;
  $('meta[name=description]').content = `${name}, from The House of ${house}. ${description}`;
  $('#pName').textContent = name;
  $('#pText').textContent = description;
  $('#pMaterials').textContent = materials;
  $('#pStones').textContent = stones;
  $('#pRef').textContent = reference;
  $('#pRefRow').hidden = !reference;
  const houseLink = $('.house');
  houseLink.textContent = `The House of ${house}`;
  houseLink.dataset.page = `Collection details: ${house}`;
  // the creation travels with the request, so the saved record names it
  const about = reference && reference !== 'To be supplied' ? `${name} (${reference})` : name;
  $('#ask').dataset.page = `General inquiry, subject: ${about}`;
  $('#visitPiece').dataset.page = `Request an appointment, with ${about} selected`;

  const slides = $('.slides'), thumbs = $('.thumbs');
  slides.innerHTML = gallery.map((g, i) => `<button class="slide" style="--bg:${g.bg || '#000'}" aria-label="Enlarge: ${g.alt}"><img src="${g.image}" alt="${g.alt}" ${i ? ' loading="lazy"' : ''}></button>`).join('');
  thumbs.innerHTML = gallery.map((g, i) => `<button aria-label="Picture ${i + 1} of ${gallery.length}"><svg class="rim" viewBox="0 0 100 133.2" aria-hidden="true"><use href="#shape"/></svg><span><img src="${g.image}" alt=""></span></button>`).join('');
  const items = $$('.slide', slides), picks = $$('button', thumbs);
  let current = 0;

  const mark = (i) => {
    current = i;
    picks.forEach((b, k) => b.setAttribute('aria-current', k === i));
    items.forEach((s, k) => { s.classList.toggle('on', k === i); s.tabIndex = k === i ? 0 : -1; s.setAttribute('aria-hidden', k !== i); });
  };
  const swiping = () => slides.scrollWidth > slides.clientWidth + 4;
  const show = (i) => {
    const k = (i + gallery.length) % gallery.length;
    if (swiping()) slides.scrollTo({ left: k * slides.clientWidth, behavior: calm ? 'instant' : 'smooth' });
    mark(k);
  };
  picks.forEach((b, i) => { b.onclick = () => show(i); });
  items.forEach((s, i) => { s.onclick = () => viewer.open(gallery, i, show); });
  $('.enlarge').onclick = () => viewer.open(gallery, current, show);
  slides.addEventListener('scroll', () => {
    if (!swiping()) return;
    const i = Math.round(slides.scrollLeft / slides.clientWidth);
    if (i !== current) mark(i);
  }, { passive: true });
  $('.gallery').addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') show(current - 1); if (e.key === 'ArrowRight') show(current + 1); });
  addEventListener('resize', () => show(current));
  mark(0);
  // the enlarge button rides on a corner of the picture, wherever the frame ends
  const button = $('.enlarge');
  const corner = () => {
    button.style.translate = '';
    if (!button.offsetParent) return;
    const style = getComputedStyle(button), frame = slides.getBoundingClientRect(), own = button.getBoundingClientRect();
    const x = frame.right - parseFloat(style.marginRight) - own.right;
    const y = style.alignSelf === 'start' ? frame.top + parseFloat(style.marginTop) - own.top : frame.bottom - parseFloat(style.marginBottom) - own.bottom;
    button.style.translate = `${x}px ${y}px`;
  };
  new ResizeObserver(corner).observe(slides);
  addEventListener('resize', corner);

  $('#more ul').innerHTML = products.filter((p) => p !== product).map((p) => `<li><a href="creation.html?c=${slug(p.name)}"><span class="shot"><img src="${p.gallery[0].image}" alt="${p.gallery[0].alt}" loading="lazy"></span><h3>${p.name}</h3><p>The House of ${p.house}</p></a></li>`).join('');
}
