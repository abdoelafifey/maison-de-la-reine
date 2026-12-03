// About the Maison: the brand text is written into the page; the pictures and the craft notes come from the shared data
import { $, $$ } from '../util.js';
import I from '../images.js';
import { craftStops } from '../data.js';
import { door } from '../collections/door.js';

export function initAbout() {
  $('#abDoor').innerHTML = door({ image: I.queen, focus: '34% 40%' });
  $('#makingList').innerHTML = craftStops.map((s) => `<li><h3>${s.title}</h3><p>${s.text}</p></li>`).join('');
  const [a, b] = $$('#making .shot img');
  a.src = I['d-band']; b.src = I['d-seal'];
}
