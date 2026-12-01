// Contact Us: the store's details (BRD-C1-032) and the general inquiry (BRD-C1-033 to 036)
import { $, $$ } from '../util.js';
import { products, slug, visit } from '../data.js';
import { wireForm, rules, required, value } from '../forms.js';

export function initInquiry() {
  // store details come from the CMS; a number or address becomes a link once it is supplied
  const links = { phone: (v) => `tel:${v.replace(/[^\d+]/g, '')}`, email: (v) => `mailto:${v}` };
  $$('[data-store]').forEach((el) => {
    const key = el.dataset.store, v = visit[key];
    if (!v) return;
    if (!links[key]) { el.textContent = v; return; }
    const a = document.createElement('a');
    a.className = 'link'; a.href = links[key](v); a.textContent = v;
    el.replaceChildren(a);
  });
  $('.store .mark').innerHTML = $$('header .mk path').map((p) => `<path d="${p.getAttribute('d')}"/>`).join('');

  // arriving from a creation (?c=): the subject is filled in and the creation stays with the inquiry (AP-021)
  let product = products.find((p) => slug(p.name) === new URLSearchParams(location.search).get('c'));
  const about = $('#about'), subject = $('#fSubject');
  if (product) {
    const filled = `Inquiry about ${product.name}`;
    subject.value = filled;
    $('img', about).src = product.gallery[0].image;
    $('strong', about).textContent = product.name;
    $('small', about).textContent = `The House of ${product.house}`;
    $('#visitStore').href = `appointment.html?c=${slug(product.name)}`;
    about.hidden = false;
    $('button', about).onclick = () => {
      product = null; about.hidden = true; $('#visitStore').href = 'appointment.html';
      if (subject.value === filled) subject.value = '';
      $('#fName').focus();
    };
  }

  wireForm({
    checks: { fName: rules.name, fEmail: rules.email, fPhone: rules.phone, fSubject: required('Enter a subject.'), fMessage: required('Write your message.') },
    failed: 'Your inquiry was not sent. Check your connection and try again.',
    rows: () => {
      const saved = product && (product.reference && product.reference !== 'To be supplied' ? `${product.name} (${product.reference})` : product.name);
      return [['Name', value('fName')], ['Phone', value('fPhone')], ['Creation', saved], ['Subject', value('fSubject')], ['Message', value('fMessage')]];
    },
  });
}
