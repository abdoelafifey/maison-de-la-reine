(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const hd = $('#hd');

  // header turns solid once the page leaves the hero
  const onScroll = () => hd.classList.toggle('is-solid', window.scrollY > 40 || hd.classList.contains('hd--solid'));
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // full menu: version A on every size, version B on tablet and mobile
  const dw = $('#dw');
  if (dw) {
    const openers = [...document.querySelectorAll('[aria-controls="dw"]')];
    const p2 = $('.dw__p2', dw);
    const small = () => window.matchMedia('(max-width:760px)').matches;
    let opener = null, hideT;
    const setSub = (k) => {
      clearTimeout(hideT);
      dw.classList.toggle('has-sub', !!k);
      p2.setAttribute('aria-hidden', String(!k));
      dw.querySelectorAll('[data-sub]').forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.sub === k)));
      const show = () => dw.querySelectorAll('.dw__sub').forEach((s) => { s.hidden = s.dataset.panel !== k; });
      if (k) { show(); p2.scrollTop = 0; } else hideT = setTimeout(show, 650);
    };
    const setDw = (open, from) => {
      if (open === dw.classList.contains('is-open')) return;
      dw.classList.toggle('is-open', open);
      dw.setAttribute('aria-hidden', String(!open));
      openers.forEach((b) => b.setAttribute('aria-expanded', String(open)));
      document.body.classList.toggle('menu-open', open);
      if (open) {
        opener = from || null; setSub(null);
        setTimeout(() => $('.dw__close', dw).focus({ preventScroll: true }), 60);
      } else {
        setSub(null);
        if (opener) opener.focus({ preventScroll: true });
      }
    };
    openers.forEach((b) => b.addEventListener('click', () => setDw(!dw.classList.contains('is-open'), b)));
    dw.addEventListener('click', (e) => {
      if (e.target.closest('[data-dw-close]')) return setDw(false);
      const back = e.target.closest('[data-dw-back]');
      if (back) {
        const k = back.closest('.dw__sub').dataset.panel;
        setSub(null);
        const t = dw.querySelector(`.dw__p1 [data-sub="${k}"]`); if (t) t.focus({ preventScroll: true });
        return;
      }
      const it = e.target.closest('[data-sub]');
      if (it) {
        const k = it.dataset.sub, on = it.getAttribute('aria-expanded') === 'true';
        setSub(on && !small() ? null : k);
        if (small() && !on) setTimeout(() => $(`#dw-${k} .dw__back`).focus({ preventScroll: true }), 60);
        return;
      }
      if (e.target.closest('a')) setDw(false);
    });
    dw.addEventListener('keydown', (e) => {
      if (e.key !== 'Tab') return;
      const f = [...dw.querySelectorAll('a,button')].filter((el) => el.offsetParent !== null && !el.closest('[hidden]') && !(el.closest('.dw__p2') && !dw.classList.contains('has-sub')));
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !dw.classList.contains('is-open')) return;
      if (small() && dw.classList.contains('has-sub')) { const b = $('.dw__sub:not([hidden]) .dw__back', dw); if (b) b.click(); }
      else setDw(false);
    });
    window.addEventListener('resize', () => { if (!window.matchMedia('(max-width:1100px)').matches && (hd.classList.contains('hd--b') || hd.classList.contains('hd--d'))) setDw(false); });
  }

  // category mega menus (version B, desktop)
  const mmBtns = [...document.querySelectorAll('.mm__t')];
  if (mmBtns.length) {
    const wrap = $('.mm__panels'), panels = [...document.querySelectorAll('.mm__p')], scrim = $('#mmScrim');
    let cur = null, tOpen, tClose, tHide;
    const show = (k) => {
      clearTimeout(tClose); clearTimeout(tOpen); clearTimeout(tHide);
      if (k === cur) return;
      cur = k;
      mmBtns.forEach((b) => b.setAttribute('aria-expanded', String(b.dataset.mm === k)));
      panels.forEach((p) => { p.hidden = p.dataset.panel !== k; });
      if (!wrap.classList.contains('is-open')) y0 = window.scrollY;
      wrap.classList.add('is-open');
      document.documentElement.classList.add('mm-on');
    };
    const close = () => {
      clearTimeout(tOpen); clearTimeout(tClose);
      if (!cur) return;
      cur = null;
      mmBtns.forEach((b) => b.setAttribute('aria-expanded', 'false'));
      wrap.classList.remove('is-open');
      document.documentElement.classList.remove('mm-on');
      tHide = setTimeout(() => { if (!cur) panels.forEach((p) => { p.hidden = true; }); }, 460);
    };
    const later = () => { clearTimeout(tClose); tClose = setTimeout(close, 220); };
    mmBtns.forEach((b) => {
      b.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse') return;
        clearTimeout(tOpen); clearTimeout(tClose);
        tOpen = setTimeout(() => show(b.dataset.mm), cur ? 40 : 110);
      });
      b.addEventListener('pointerleave', () => clearTimeout(tOpen));
      b.addEventListener('click', () => (cur === b.dataset.mm ? close() : show(b.dataset.mm)));
    });
    hd.addEventListener('pointerover', (e) => {
      if (e.pointerType !== 'mouse') return;
      if (e.target.closest('.mm__t, .mm__panels')) clearTimeout(tClose); else if (cur) later();
    });
    hd.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && cur) later(); });
    scrim.addEventListener('click', close);
    wrap.addEventListener('click', (e) => { if (e.target.closest('a')) close(); });
    hd.addEventListener('focusout', (e) => { if (cur && !hd.contains(e.relatedTarget)) close(); });
    window.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !cur) return;
      const b = mmBtns.find((x) => x.dataset.mm === cur); close(); if (b) b.focus();
    });
    window.addEventListener('resize', () => { if (window.matchMedia('(max-width:1100px)').matches) close(); });
    let y0 = 0;
    window.addEventListener('scroll', () => { if (cur && Math.abs(window.scrollY - y0) > 12) close(); }, { passive: true });
  }

  // jewellery categories in the menu: the vitrine follows the form under the pointer
  document.querySelectorAll('.dwk').forEach((k) => {
    const imgs = k.querySelectorAll('.dwk__stage img'), cap = k.querySelector('.dwk__cap');
    const links = k.querySelectorAll('.dwk__a');
    let cur = links[0] && links[0].dataset.k, t;
    const show = (a) => {
      if (!a || a.dataset.k === cur) return;
      cur = a.dataset.k;
      links.forEach((l) => l.classList.toggle('is-on', l === a));
      imgs.forEach((i) => i.classList.toggle('is-on', i.dataset.k === cur));
      cap.classList.add('is-swap'); clearTimeout(t);
      t = setTimeout(() => { cap.textContent = a.dataset.piece; cap.classList.remove('is-swap'); }, 220);
    };
    links.forEach((a) => { a.addEventListener('mouseenter', () => show(a)); a.addEventListener('focus', () => show(a)); });
  });

  // everything below belongs to the home page only
  if (!document.getElementById('sigRail')) return;

  // slider helpers: native scroll-snap rail, step = one card
  const step = (rail) => {
    const first = rail.firstElementChild, gap = parseFloat(getComputedStyle(rail).columnGap) || 0;
    return first.getBoundingClientRect().width + gap;
  };

  // signature creations: position indicator
  const sig = $('#sigRail'), pager = $('#sigPager');
  const pages = () => Math.max(1, Math.round((sig.scrollWidth - sig.clientWidth) / step(sig)) + 1);
  const buildPager = () => {
    pager.innerHTML = '';
    for (let i = 0; i < pages(); i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.setAttribute('aria-label', `Go to position ${i + 1}`);
      b.addEventListener('click', () => sig.scrollTo({ left: i * step(sig), behavior: 'smooth' }));
      pager.appendChild(b);
    }
    markPager();
  };
  const markPager = () => {
    const i = Math.round(sig.scrollLeft / step(sig));
    [...pager.children].forEach((b, n) => b.setAttribute('aria-current', String(n === i)));
  };
  sig.addEventListener('scroll', markPager, { passive: true });
  sig.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') sig.scrollBy({ left: step(sig), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') sig.scrollBy({ left: -step(sig), behavior: 'smooth' });
  });
  buildPager();

  // collections: arrow buttons
  const col = $('#colRail'), prev = $('#colPrev'), next = $('#colNext');
  const markArrows = () => {
    prev.disabled = col.scrollLeft < 4;
    next.disabled = col.scrollLeft > col.scrollWidth - col.clientWidth - 4;
  };
  prev.addEventListener('click', () => col.scrollBy({ left: -step(col), behavior: 'smooth' }));
  next.addEventListener('click', () => col.scrollBy({ left: step(col), behavior: 'smooth' }));
  col.addEventListener('scroll', markArrows, { passive: true });
  col.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') col.scrollBy({ left: step(col), behavior: 'smooth' });
    if (e.key === 'ArrowLeft') col.scrollBy({ left: -step(col), behavior: 'smooth' });
  });
  markArrows();

  /* ---------- the whole card opens its piece's page (its dots and arrows keep their own job) ---------- */
  document.querySelectorAll('.card[data-href]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('button, a')) return;
      if (Date.now() - (+card.dataset.sw || 0) < 500) return; // a swipe between views is not a tap
      window.location.href = card.dataset.href;
    });
  });

  // signature creations: each card holds a few views of its piece (dots, arrows, swipe)
  document.querySelectorAll('[data-gal]').forEach((gal) => {
    const card = gal.closest('.card'), track = gal.querySelector('.card__track');
    const n = track.children.length, dots = [...card.querySelectorAll('.card__dots button')];
    const prevB = gal.querySelector('.card__nav--prev'), nextB = gal.querySelector('.card__nav--next');
    // one view only: no dots, no arrows
    if (n < 2) { const d = card.querySelector('.card__dots'); if (d) d.hidden = true; if (prevB) prevB.hidden = true; if (nextB) nextB.hidden = true; return; }
    let i = 0;
    const go = (to) => {
      i = Math.max(0, Math.min(n - 1, to));
      track.style.transform = `translateX(${-i * 100}%)`;
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      prevB.disabled = i === 0; nextB.disabled = i === n - 1;
    };
    // keep these taps away from the rail's mouse drag
    [prevB, nextB, ...dots].forEach((b) => b.addEventListener('pointerdown', (e) => e.stopPropagation()));
    prevB.addEventListener('click', () => go(i - 1));
    nextB.addEventListener('click', () => go(i + 1));
    dots.forEach((d, k) => {
      d.addEventListener('click', () => go(k));
      d.addEventListener('keydown', (e) => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault(); e.stopPropagation();
        go(i + (e.key === 'ArrowRight' ? 1 : -1)); dots[i].focus();
      });
    });
    // touch: follow the finger; past the first or last view, move the rail instead
    let x0 = 0, y0 = 0, dx = 0, on = false, axis = null;
    gal.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' || n < 2) return;
      on = true; axis = null; dx = 0; x0 = e.clientX; y0 = e.clientY;
    });
    gal.addEventListener('pointermove', (e) => {
      if (!on) return;
      dx = e.clientX - x0;
      if (!axis) { if (Math.abs(dx) < 6 && Math.abs(e.clientY - y0) < 6) return; axis = Math.abs(dx) > Math.abs(e.clientY - y0) ? 'x' : 'y'; }
      if (axis !== 'x') { on = false; return; }
      const edge = (i === 0 && dx > 0) || (i === n - 1 && dx < 0);
      track.classList.add('is-drag');
      track.style.transform = `translateX(calc(${-i * 100}% + ${edge ? dx * 0.3 : dx}px))`;
    });
    const end = () => {
      if (!on) return; on = false;
      track.classList.remove('is-drag');
      if (axis === 'x') card.dataset.sw = Date.now();
      if (axis === 'x' && Math.abs(dx) > 40) {
        const dir = dx < 0 ? 1 : -1;
        if ((dir > 0 && i < n - 1) || (dir < 0 && i > 0)) return go(i + dir);
        sig.scrollBy({ left: dir * step(sig), behavior: 'smooth' });
      }
      go(i);
    };
    gal.addEventListener('pointerup', end);
    gal.addEventListener('pointercancel', end);
    go(0);
  });
  // load the extra views once the rail is close, so they are ready before the first tap
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => {
      if (!es.some((x) => x.isIntersecting)) return;
      sig.querySelectorAll('.card__sl img').forEach((im) => { im.loading = 'eager'; });
      io.disconnect();
    }, { rootMargin: '600px 0px' });
    io.observe(sig);
  }

  window.addEventListener('resize', () => { buildPager(); markArrows(); });
})();
