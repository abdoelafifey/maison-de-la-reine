// What the Maison's two request forms share: checking, sending and the confirmation.
// Prototype: nothing is sent or saved. The CMS record and the emails belong to the build.
import { $, $$ } from './util.js';

export const rules = {
  name: (v) => (v ? '' : 'Enter your full name.'),
  email: (v) => (!v ? 'Enter your email address.' : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? '' : 'Enter an email address in the form name@example.com.'),
  phone: (v) => (!v ? '' : /^\+?[\d\s().-]+$/.test(v) && v.replace(/\D/g, '').length >= 7 ? '' : 'Enter a phone number with at least 7 digits. You can start with + and the country code.'),
};
export const required = (message, rule) => (v) => (!v ? message : rule ? rule(v) : '');
export const value = (id) => $(`#${id}`).value.trim();

// checks: { fieldId: (value) => message or '' }. rows: () => the [term, text] pairs shown back to the visitor
export function wireForm({ checks, rows, failed }) {
  const form = $('#request'), done = $('#received'), problem = $('#problem');
  const check = (input) => {
    const message = checks[input.id](input.value.trim());
    $(`#${input.getAttribute('aria-describedby')}`).textContent = message;
    input.setAttribute('aria-invalid', !!message);
    input.closest('.field').classList.toggle('bad', !!message);
    return !message;
  };
  const checked = Object.keys(checks).map((id) => $(`#${id}`));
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
    if (!navigator.onLine) { problem.textContent = failed; return; }
    problem.textContent = '';
    sending = true;
    const button = $('button[type=submit]', form);
    button.disabled = true; button.textContent = 'Sending';
    setTimeout(() => {
      $('dl', done).replaceChildren(...rows().filter(([, v]) => v).map(([k, v]) => {
        const row = document.createElement('div'), term = document.createElement('dt'), text = document.createElement('dd');
        term.textContent = k; text.textContent = v; row.append(term, text);
        return row;
      }));
      $('#rcEmail').textContent = value('fEmail');
      $$('[data-before]').forEach((el) => { el.hidden = true; });
      form.hidden = true; done.hidden = false;
      document.body.classList.add('sent');
      $('.mark', done).innerHTML = $$('header .mk path').map((p) => `<path d="${p.getAttribute('d')}"/>`).join('');
      done.focus({ preventScroll: true });
      scrollTo({ top: 0 });
    }, 900);
  });
}
