// The brand statement arrives word by word, with small framed pictures set inside the sentence.
// Its lines are set in the markup so the pictures stay apart on every screen.
import { $, $$, clamp, calm } from '../util.js';

export function initStatement() {
  const say = $('#say');
  [...say.childNodes].forEach((node) => {
    if (node.nodeType !== 3) return;
    node.replaceWith(...node.textContent.split(/(\s+)/).filter(Boolean).map((t) => {
      if (!t.trim()) return document.createTextNode(' ');
      const span = document.createElement('span');
      span.textContent = t;
      return span;
    }));
  });
  const words = $$(':scope>span, :scope>.pic', say);
  return () => {
    const r = say.getBoundingClientRect();
    const q = calm ? 1 : clamp((innerHeight * .88 - r.top) / (r.height + innerHeight * .24));
    words.forEach((w, i) => w.classList.toggle('on', i < q * words.length));
  };
}
