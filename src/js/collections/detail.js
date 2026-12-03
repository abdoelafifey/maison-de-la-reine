// One collection: its description, its creations, and the next collection to walk into
import { $ } from '../util.js';
import { collections, products, piecesOf, slug } from '../data.js';
import { plate, collectionUrl } from './door.js';

export function initDetail() {
  const wanted = new URLSearchParams(location.search).get('c');
  const at = Math.max(0, collections.findIndex((c) => slug(c.name) === wanted));
  const c = collections[at], pieces = piecesOf(c);

  document.title = `${c.name} | Maison de La Reine`;
  $('meta[name=description]').content = `${c.name}, a collection of Maison de La Reine. ${c.intro}`;
  $('#hName').textContent = c.name;
  $('#hIntro').textContent = c.intro;
  $('#hText').textContent = c.description;
  $('#hDoor').innerHTML = plate(c);
  $('#hVisit').href = `appointment.html?house=${slug(c.name)}`;
  $('#hSee').hidden = !pieces.length;

  $('#crTitle').textContent = `The creations of ${c.name}`;
  $('#crTitle').hidden = !pieces.length;
  $('.empty p').textContent = `The creations of ${c.name} will be shown here soon.`;
  $('.pieces').innerHTML = pieces.map((p) => {
    const [still, other] = p.gallery;
    return `<li><a href="creation.html?c=${slug(p.name)}"><span class="shot"><img src="${still.image}" alt="${still.alt}" loading="lazy">${other ? `<img class="alt" src="${other.image}" alt="" loading="lazy">` : ''}</span><h3>${p.name}</h3><p>${p.materials}</p></a></li>`;
  }).join('');
  $('.empty').hidden = !!pieces.length;
  $('#hAsk').href = 'contact.html';
  if (!pieces.length) $('#works').classList.add('bare');

  // after the last collection the walk returns to the first
  const next = collections[(at + 1) % collections.length];
  $('#next').hidden = collections.length < 2;
  $('#nextLink').href = collectionUrl(next);
  $('#nextName').textContent = next.name;
  $('#nextDoor').innerHTML = plate(next, true);
}
