// The appointment request (BRD-C1-040 to 045). What the visitor chooses is shown beside the form.
// Prototype: nothing is sent or saved. The CMS record and the emails belong to the build.
import { $, $$ } from '../util.js';
import images from '../images.js';
import { collections, products, slug, visit } from '../data.js';
import { listPicker, datePicker, timePicker, longDate } from './pickers.js';

export function initRequest() {
  const form = $('#request'), select = $('#fInterest'), done = $('#received');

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

  const rules = {
    fName: (v) => (v ? '' : 'Enter your full name.'),
    fEmail: (v) => (!v ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter an email address in the form name@example.com.'),
    fPhone: (v) => (!v ? 'Enter your phone number.' : /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 ? '' : 'Enter a phone number with at least 7 digits. You can start with + and the country code.'),
  };
  const check = (input) => {
    const message = rules[input.id](input.value.trim(), input);
    $(`#${input.getAttribute('aria-describedby')}`).textContent = message;
    input.setAttribute('aria-invalid', !!message);
    input.closest('.field').classList.toggle('bad', !!message);
    return !message;
  };
  const checked = Object.keys(rules).map((id) => $(`#${id}`));
  const problem = $('#problem');
  checked.forEach((input) => {
    // speak up when the field is left, and clear as soon as it is put right
    input.addEventListener('blur', () => { if (input.value) check(input); });
    input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true' && check(input) && !$('.bad', form)) problem.textContent = ''; });
  });

  let sending = false;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (sending) return;
    const wrong = checked.filter((input) => !check(input));
    if (wrong.length) {
      problem.textContent = wrong.length === 1 ? 'Check the highlighted field.' : `Check the ${wrong.length} highlighted fields.`;
      wrong[0].focus();
      return;
    }
    if (!navigator.onLine) { problem.textContent = 'Your request was not sent. Check your connection and try again.'; return; }
    problem.textContent = '';
    sending = true;
    const button = $('button[type=submit]', form);
    button.disabled = true; button.textContent = 'Sending';
    setTimeout(() => {
      const value = (id) => $(`#${id}`).value.trim();
      const o = choices.find((c) => c.value === select.value) || any;
      const day = value('fDate') ? longDate(value('fDate')) : '';
      const rows = [['Name', value('fName')], ['Phone', value('fPhone')], ['Interest', o.saved || o.label],
        ['Preferred time', [day, value('fTime')].filter(Boolean).join(', ')], ['Message', value('fMessage')]];
      const list = $('dl', done);
      list.replaceChildren(...rows.filter(([, v]) => v).map(([k, v]) => {
        const row = document.createElement('div'), term = document.createElement('dt'), text = document.createElement('dd');
        term.textContent = k; text.textContent = v; row.append(term, text);
        return row;
      }));
      $('#rcEmail').textContent = value('fEmail');
      $$('.sheet>h1, .sheet>.lead, .sheet>.offline').forEach((el) => { el.hidden = true; });
      form.hidden = true; done.hidden = false;
      $('.mark', done).innerHTML = $$('header .mk path').map((p) => `<path d="${p.getAttribute('d')}"/>`).join('');
      done.focus({ preventScroll: true });
      scrollTo({ top: 0 });
    }, 900);
  });
}
