// Collections overview: every published collection, each with its picture, introduction and way in
import { $ } from '../util.js';
import { collections } from '../data.js';
import { door, collectionUrl } from './door.js';

export function initOverview() {
  const count = ['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][collections.length - 1] || collections.length;
  $('#clLead').textContent = `${count} ${collections.length === 1 ? 'house' : 'houses'}, each with its own language. Choose one to see its creations.`;
  // the velvet alternates from one house to the next, as it does on the walk
  $('main').insertAdjacentHTML('beforeend', collections.map((c, i) => `<section class="house dark ${i % 2 ? 'wine' : 'green'}" data-head="dark" aria-labelledby="h${i}">
  <a class="portrait" href="${collectionUrl(c)}" tabindex="-1" aria-hidden="true">${door(c, i > 0)}</a>
  <div class="words"><h2 id="h${i}">${c.name}</h2><p class="lead">${c.intro}</p><a class="btn" href="${collectionUrl(c)}">Explore the collection<span class="sr-only"> ${c.name}</span></a></div>
</section>`).join(''));
}
