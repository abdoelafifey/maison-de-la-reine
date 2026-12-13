/* Version A, product page: choosing a view on the stage, the count on phones, the enlarged view
   of each picture, and the appointment bar on phones. Everything on the page can be seen and used without it. */
(() => {
  const views = [...document.querySelectorAll('.pd__zoom')];
  const lb = document.getElementById('lb');
  if (!views.length || !lb) return;
  const n = views.length;

  /* ---------- the stage: small views choose, the row reports which one shows ---------- */
  const row = document.getElementById('pdViews');
  const cur = document.querySelector('.ps__count [data-cur]');
  const thumbs = [...document.querySelectorAll('.ps__tb')];
  const mark = (k) => {
    if (cur) cur.textContent = String(k + 1);
    thumbs.forEach((t, j) => t.setAttribute('aria-current', String(j === k)));
  };
  if (row && n > 1) {
    let tick = 0;
    row.addEventListener('scroll', () => {
      cancelAnimationFrame(tick);
      tick = requestAnimationFrame(() => mark(Math.min(n - 1, Math.round(row.scrollLeft / Math.max(1, row.clientWidth)))));
    }, { passive: true });
    thumbs.forEach((t, k) => t.addEventListener('click', () => {
      row.scrollTo({ left: k * row.clientWidth });
      mark(k);
    }));
  }

  /* ---------- the enlarged view ---------- */
  const img = lb.querySelector('.lb__img');
  const prev = lb.querySelector('.lb__nav--prev'), next = lb.querySelector('.lb__nav--next');
  const num = lb.querySelector('.lb__n'), close = lb.querySelector('.lb__x');
  let i = 0, opener = null;

  const show = (to) => {
    i = Math.max(0, Math.min(n - 1, to));
    const v = views[i], small = v.querySelector('img');
    img.src = v.dataset.full || small.src;
    img.alt = small.alt;
    if (prev) { prev.disabled = i === 0; next.disabled = i === n - 1; }
    if (num) num.textContent = (i + 1) + ' / ' + n;
  };
  const open = (k, from) => {
    opener = from; show(k);
    lb.hidden = false; document.body.classList.add('lb-open');
    requestAnimationFrame(() => lb.classList.add('is-on'));
    close.focus();
  };
  const shut = () => {
    lb.classList.remove('is-on'); document.body.classList.remove('lb-open');
    setTimeout(() => { lb.hidden = true; img.removeAttribute('src'); }, 450);
    if (row && n > 1) { row.scrollTo({ left: i * row.clientWidth }); mark(i); }
    if (opener) opener.focus({ preventScroll: true });
  };

  views.forEach((v, k) => v.addEventListener('click', () => open(k, v)));
  close.addEventListener('click', shut);
  if (prev) { prev.addEventListener('click', () => show(i - 1)); next.addEventListener('click', () => show(i + 1)); }
  lb.addEventListener('click', (e) => { if (e.target === lb || e.target.classList.contains('lb__f')) shut(); });
  document.addEventListener('keydown', (e) => {
    if (lb.hidden) return;
    if (e.key === 'Escape') { e.preventDefault(); shut(); }
    else if (e.key === 'ArrowRight') show(i + 1);
    else if (e.key === 'ArrowLeft') show(i - 1);
    else if (e.key === 'Tab') {
      // keep the keyboard inside the enlarged view
      const f = [...lb.querySelectorAll('button:not([disabled])')];
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  // a swipe on a phone moves between pictures
  let x0 = null;
  lb.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
  lb.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
  });

  /* ---------- phones: the appointment bar, once the page's own buttons have scrolled away ---------- */
  const bar = document.getElementById('psb'), acts = document.getElementById('pdActs'), ft = document.getElementById('ft');
  if (bar && acts && 'IntersectionObserver' in window) {
    let past = false, nearEnd = false;
    const set = () => {
      const on = past && !nearEnd;
      bar.classList.toggle('is-on', on);
      bar.setAttribute('aria-hidden', String(!on));
      bar.querySelectorAll('a').forEach((a) => (on ? a.removeAttribute('tabindex') : a.setAttribute('tabindex', '-1')));
    };
    new IntersectionObserver(([en]) => { past = !en.isIntersecting && en.boundingClientRect.top < 0; set(); }).observe(acts);
    if (ft) new IntersectionObserver(([en]) => { nearEnd = en.isIntersecting; set(); }).observe(ft);
  }
})();
