// Collections overview: one large frame beside a list of names. As the list scrolls, the frame
// shows the picture of the collection in view, and the velvet behind it changes with it.
import { $, $$ } from '../util.js';
import { FRAME } from '../util.js';
import { collections } from '../data.js';
import { door, collectionUrl } from './door.js';

export function initOverview() {
  const count = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][collections.length - 1] || collections.length;
  $('#clLead').textContent = `${count} ${collections.length === 1 ? 'house' : 'houses'}, each with its own language. Choose one to see its creations.`;
  const velvet = (i) => (i % 2 ? 'wine' : 'green');
  $('main').insertAdjacentHTML('beforeend', `<section id="houses" class="dark" data-head="dark" aria-label="All collections">
  <div class="bg wine" aria-hidden="true"></div><div class="bg green" aria-hidden="true"></div>
  <a class="stage" href="${collectionUrl(collections[0])}" tabindex="-1" aria-hidden="true"><span class="door"><span class="pane">${collections.map((c, i) => `<img src="${c.image}" alt="" style="object-position:${c.focus || '50% 40%'}"${i ? ' loading="lazy"' : ''}>`).join('')}</span><svg class="rim" viewBox="0 0 100 133.2" aria-hidden="true"><path d="${FRAME}"/></svg></span></a>
  <ol class="list">${collections.map((c, i) => `<li class="house ${velvet(i)}">
    <a class="portrait" href="${collectionUrl(c)}" tabindex="-1" aria-hidden="true">${door(c, i > 0)}</a>
    <div class="words"><h2>${c.name}</h2><p class="lead">${c.intro}</p><a class="btn" href="${collectionUrl(c)}">Explore the collection<span class="sr-only"> ${c.name}</span></a></div>
  </li>`).join('')}</ol>
</section>`);

  const section = $('#houses'), stage = $('.stage', section), images = $$('.stage img', section), items = $$('.house', section);
  const show = (i) => {
    items.forEach((li, k) => li.classList.toggle('on', k === i));
    images.forEach((img, k) => img.classList.toggle('on', k === i));
    section.dataset.velvet = velvet(i);
    stage.href = collectionUrl(collections[i]);
  };
  show(0);
  // the collection nearest the middle of the screen is the one in view
  const watch = new IntersectionObserver((seen) => {
    seen.forEach((e) => { if (e.isIntersecting) show(items.indexOf(e.target)); });
  }, { rootMargin: '-45% 0px -45% 0px' });
  items.forEach((li) => watch.observe(li));
}
