// The questions that come up before a visit, answered on the way to the appointment
import { $ } from '../util.js';
import { faqs } from '../data.js';

export function initQuestions() {
  const section = $('#questions');
  if (!faqs.length) { section.hidden = true; return; }
  $('.faq', section).innerHTML = faqs.slice(0, 3).map((f, i) => `<details name="faq"${i ? '' : ' open'}><summary><h3>${f.q}</h3><i aria-hidden="true"></i></summary><p>${f.a}</p></details>`).join('');
}
