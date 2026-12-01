// Prototype only: links to pages that are not designed yet say so
import { $ } from './util.js';

export function initPages() {
  const toast = $('#toast');
  let timer;
  document.addEventListener('click', (e) => {
    const link = e.target.closest('[data-page]');
    if (!link) return;
    e.preventDefault();
    toast.textContent = `Next to be designed: ${link.dataset.page}`;
    toast.classList.add('on');
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove('on'), 2800);
  });
}
