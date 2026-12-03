// FAQs, Privacy Policy and Website Terms: one page template, filled from data.js (the CMS later).
import { $, $$, clamp, calm } from '../util.js';
import { faqs, legal } from '../data.js';

const esc = (t) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function initInfo() {
  const kind = document.body.dataset.info, body = $('#body');
  if (kind === 'faq') {
    const groups = [...new Set(faqs.map((f) => f.group))];
    body.innerHTML = groups.map((g) => `<section class="group" aria-label="${g}"><h2>${g}</h2><div class="faq">${faqs.filter((f) => f.group === g).map((f) => `<details name="faq"><summary><h3>${esc(f.q)}</h3><i aria-hidden="true"></i></summary><p>${esc(f.a)}</p></details>`).join('')}</div></section>`).join('');
    $('details', body)?.setAttribute('open', '');
    return () => {};
  }
  const doc = legal[kind];
  $('#topLead').textContent = doc.lead;
  $('#updated').textContent = `Last updated: ${doc.updated}`;
  body.innerHTML = `<nav class="index" aria-label="On this page"><ul>${doc.sections.map((s, i) => `<li><a href="#s${i}">${s.h}</a></li>`).join('')}</ul></nav><div class="text">${doc.sections.map((s, i) => `<section id="s${i}"><h2>${s.h}</h2>${s.p.map((t) => `<p>${esc(t)}</p>`).join('')}</section>`).join('')}</div>`;
  const links = $$('.index a', body), secs = $$('.text section', body);
  return () => {
    if (calm) return;
    // the heading nearest the upper third of the screen is the one marked in the list
    let at = 0;
    secs.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) at = i; });
    links.forEach((a, i) => a.classList.toggle('on', i === at));
  };
}
