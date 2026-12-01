// The appointment request (BRD-C1-040 to 045). What the visitor chooses is shown beside the form.
import { $, $$ } from '../util.js';
import images from '../images.js';
import { collections, products, slug, visit } from '../data.js';
import { listPicker, datePicker, timePicker, longDate } from './pickers.js';
import { wireForm, rules, required, value } from '../forms.js';

export function initRequest() {
  const select = $('#fInterest');

  // every choice carries its picture and, for a creation, the name that is saved with the request (AP-021)
  const houses = [...collections].reverse().map((c) => ({ value: `house:${slug(c.name)}`, label: `The House of ${c.name}`, under: '', image: c.image, focus: c.focus }));
  const pieces = products.map((p) => ({ value: `creation:${slug(p.name)}`, label: p.name, under: `The House of ${p.house}`, image: p.gallery[0].image,
    saved: p.reference && p.reference !== 'To be supplied' ? `${p.name} (${p.reference})` : p.name }));
  const any = { value: '', label: 'Not sure yet', under: '', image: images.curtain, focus: '60% 30%' };
  const group = (label, list) => {
    const g = document.createElement('optgroup');
    g.label = label;
    list.forEach((o) => g.append(new Option(o.label, o.value)));
    select.append(g);
  };
  group('Creations', pieces); group('Collections', houses);

  // arriving from a creation (?c=) or a collection (?house=) fills the choice in
  const query = new URLSearchParams(location.search);
  const asked = query.get('c') ? `creation:${query.get('c')}` : query.get('house') ? `house:${query.get('house')}` : '';
  const choices = [any, ...pieces, ...houses];
  if (choices.some((o) => o.value === asked)) select.value = asked;

  const shots = $('.shots'), caption = $('.scene figcaption'), medal = $('.medal img');
  const picture = (instant) => {
    const o = choices.find((c) => c.value === select.value) || any;
    let img = $$('img', shots).find((i) => i.dataset.value === o.value);
    if (!img) {
      img = new Image();
      img.src = o.image; img.dataset.value = o.value; img.alt = o.value ? o.label : 'A woman wearing diamonds before green velvet';
      if (o.focus) img.style.objectPosition = o.focus;
      shots.append(img);
      if (!instant) img.offsetWidth;
    }
    $$('img', shots).forEach((i) => { i.classList.toggle('on', i === img); i.setAttribute('aria-hidden', i !== img); });
    caption.hidden = !o.value;
    $('span', caption).textContent = o.label;
    $('small', caption).textContent = o.under;
    medal.src = o.image; medal.style.objectPosition = o.focus || '50% 50%';
  };
  select.addEventListener('change', () => picture());
  picture(true);

  // the drop-downs are the Maison's own
  const grouped = (list, group) => list.map((o) => ({ ...o, group }));
  listPicker($('#bInterest'), select, [any, ...grouped(pieces, 'Creations'), ...grouped(houses, 'Collections')], 'Creation or collection of interest');
  datePicker($('#bDate'), $('#fDate'), 'Preferred date');
  timePicker($('#bTime'), $('#fTime'), 'Preferred time', visit.hours);

  wireForm({
    checks: { fName: rules.name, fEmail: rules.email, fPhone: required('Enter your phone number.', rules.phone) },
    failed: 'Your request was not sent. Check your connection and try again.',
    rows: () => {
      const o = choices.find((c) => c.value === select.value) || any;
      const day = value('fDate') ? longDate(value('fDate')) : '';
      return [['Name', value('fName')], ['Phone', value('fPhone')], ['Interest', o.saved || o.label],
        ['Preferred time', [day, value('fTime')].filter(Boolean).join(', ')], ['Message', value('fMessage')]];
    },
  });
}
