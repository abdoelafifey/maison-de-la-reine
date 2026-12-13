/* Version A, product page: the pictures opening and drifting as you scroll, the index beside them,
   the folded rows that open softly, the enlarged view, and the appointment bar on phones.
   Everything on the page can be seen and used without it. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = window.matchMedia('(min-width: 901px)');
  const frames = $$('.pd__v');
  const views = $$('.pd__zoom');
  if (!frames.length) return;

  /* ---------- things rise into place as they arrive ---------- */
  const reveal = [...frames.slice(1), ...$$('[data-rv]'), ...$$('.pr .cg>li')];
  if (!reduce && 'IntersectionObserver' in window) {
    document.documentElement.classList.add('pm-on');
    const io = new IntersectionObserver((list) => list.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }), { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    reveal.forEach((el) => io.observe(el));
  }

  /* ---------- the index beside the pictures ---------- */
  const rb = $$('.pd__rb');
  const top = () => parseFloat(getComputedStyle($('.pp')).getPropertyValue('--pd-top')) || 96;
  const goTo = (k) => {
    const el = frames[k];
    if (!el) return;
    if (window.__lenis) window.__lenis.scrollTo(el, { offset: -top(), duration: 1.4 });
    else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - top(), behavior: reduce ? 'auto' : 'smooth' });
  };
  rb.forEach((b) => b.addEventListener('click', () => goTo(+b.dataset.go)));

  /* ---------- the pictures drift gently against the page; the story and the next collection too ---------- */
  const drift = [
    ...frames.map((f) => ({ box: f, img: $('img', f), k: f.classList.contains('pd__v--photo') ? 0.06 : 0.035 })),
    ...$$('.ped__f').map((f) => ({ box: f, img: $('img', f), k: 0.07 })),
    ...$$('.pp .cn').map((f) => ({ box: f, img: $('.cn__img', f), k: 0.08 })),
  ];
  let cur = -1, ticking = false;
  const frame = () => {
    ticking = false;
    const vh = window.innerHeight;
    if (wide.matches) {
      if (!reduce) drift.forEach(({ box, img, k }) => {
        const r = box.getBoundingClientRect();
        if (r.bottom < -vh * 0.2 || r.top > vh * 1.2) return;
        const p = (r.top + r.height / 2 - vh / 2) / vh; // -1 above the middle of the screen, +1 below
        img.style.translate = `0 ${(-p * k * r.height).toFixed(1)}px`;
      });
      // which picture fills the screen
      let best = 0, bd = Infinity;
      frames.forEach((f, k) => {
        const r = f.getBoundingClientRect(), d = Math.abs(r.top + r.height / 2 - vh / 2);
        if (d < bd) { bd = d; best = k; }
      });
      if (best !== cur) {
        cur = best;
        rb.forEach((b, k) => b.setAttribute('aria-current', String(k === best)));
      }
    } else drift.forEach(({ img }) => { img.style.translate = ''; });
  };
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  window.addEventListener('scroll', ask, { passive: true });
  window.addEventListener('resize', ask);
  ask();

  /* ---------- the words beside the pictures: when the open rows make them taller than the screen,
     they hold by their foot instead of their head, so nothing is ever out of reach ---------- */
  const info = $('.pd__info');
  const fit = () => {
    if (!info) return;
    if (!wide.matches) { info.style.top = ''; return; }
    const t = top(), h = info.offsetHeight, vh = window.innerHeight;
    info.style.top = (h > vh - t ? vh - h : t) + 'px';
  };
  if (info && 'ResizeObserver' in window) new ResizeObserver(fit).observe(info);
  window.addEventListener('resize', fit);
  fit();

  /* ---------- the folded rows open and close softly, one at a time ---------- */
  const folds = $$('.pd__fd');
  const anim = new WeakMap();
  const run = (fd, open) => {
    const body = $('.pd__body', fd);
    const prev = anim.get(fd);
    const from = body.offsetHeight;
    if (prev) prev.cancel();
    if (open) fd.open = true;
    const to = open ? body.scrollHeight : 0;
    if (reduce) { if (!open) fd.open = false; return; }
    const a = body.animate(
      [{ height: from + 'px', opacity: open ? 0 : 1 }, { height: to + 'px', opacity: open ? 1 : 0 }],
      { duration: open ? 620 : 420, easing: 'cubic-bezier(.22,.7,.2,1)' });
    anim.set(fd, a);
    a.onfinish = () => { anim.delete(fd); if (!open) fd.open = false; fit(); };
  };
  folds.forEach((fd) => {
    if (!$('.pd__body', fd)) return;
    $('summary', fd).addEventListener('click', (e) => {
      e.preventDefault();
      const willOpen = !fd.dataset.on;
      if (willOpen) folds.forEach((o) => { if (o !== fd && o.dataset.on) { delete o.dataset.on; run(o, false); } });
      if (willOpen) fd.dataset.on = '1'; else delete fd.dataset.on;
      run(fd, willOpen);
    });
  });

  /* ---------- phones: which picture is showing ---------- */
  const row = $('#pdViews');
  const num = $('.pd__count [data-cur]');
  if (row && num) {
    row.addEventListener('scroll', () => {
      const i = Math.round(row.scrollLeft / Math.max(1, row.clientWidth));
      num.textContent = String(Math.min(views.length, i + 1));
    }, { passive: true });
  }

  /* ---------- phones: the appointment bar, once the buttons are behind you ---------- */
  const bar = $('#psb'), acts = $('#pdActs'), ft = $('#ft');
  if (bar && acts && 'IntersectionObserver' in window) {
    let past = false, end = false;
    const set = () => {
      const on = past && !end;
      bar.classList.toggle('is-on', on);
      bar.setAttribute('aria-hidden', String(!on));
      $$('a', bar).forEach((a) => { a.tabIndex = on ? 0 : -1; });
    };
    new IntersectionObserver(([en]) => { past = !en.isIntersecting && en.boundingClientRect.top < 0; set(); }).observe(acts);
    if (ft) new IntersectionObserver(([en]) => { end = en.isIntersecting; set(); }, { rootMargin: '0px 0px 120px 0px' }).observe(ft);
  }

  /* ---------- the enlarged view ---------- */
  const lb = $('#lb');
  if (!lb || !views.length) return;
  const img = $('.lb__img', lb);
  const prev = $('.lb__nav--prev', lb), next = $('.lb__nav--next', lb);
  const count = $('.lb__n', lb), close = $('.lb__x', lb);
  const n = views.length;
  let i = 0, opener = null;
  const show = (to) => {
    i = Math.max(0, Math.min(n - 1, to));
    const v = views[i], small = $('img', v);
    img.src = v.dataset.full || small.src;
    img.alt = small.alt;
    if (prev) { prev.disabled = i === 0; next.disabled = i === n - 1; }
    if (count) count.textContent = `${i + 1} / ${n}`;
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
      const f = $$('button:not([disabled])', lb);
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  let x0 = null;
  lb.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') x0 = e.clientX; });
  lb.addEventListener('pointerup', (e) => {
    if (x0 === null) return;
    const dx = e.clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(i + (dx < 0 ? 1 : -1));
  });
})();
