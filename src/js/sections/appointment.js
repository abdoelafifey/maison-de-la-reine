// Choosing what to see: the picture follows, and the request starts with it filled in
import { $, $$ } from '../util.js';
import { collections, visit } from '../data.js';

export function initAppointment() {
  const root = $('#appointment'), holder = $('.ph', root), chips = $('.chips', root), book = $('#book');
  const options = [...collections].reverse();
  options.forEach((c) => holder.insertAdjacentHTML('beforeend', `<img src="${c.image}" alt="The House of ${c.name}" aria-hidden="true">`));
  chips.innerHTML = [...options.map((c) => c.name), 'Not sure yet'].map((name, i) => `<label><input type="radio" name="interest" value="${i}"><span>${name}</span></label>`).join('');
  const images = $$('img', holder);
  // the boutique is shown once the client supplies its photograph
  if (visit.photo) { const b = $('#boutique'); $('img', b).src = visit.photo; $('img', b).alt = 'Inside the Maison boutique'; b.hidden = false; }
  chips.addEventListener('change', (e) => {
    const i = +e.target.value, chosen = options[i];
    images.forEach((img, k) => {
      const on = k === (chosen ? i + 1 : 0);
      img.classList.toggle('on', on);
      img.setAttribute('aria-hidden', !on);
    });
    book.dataset.page = chosen ? `Request an appointment, with The House of ${chosen.name} selected` : 'Request an appointment';
  });
}
