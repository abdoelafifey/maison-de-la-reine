/* Version D, a collection read as a chapter. Everything here is slow and quiet:
   the chapter's name arrives letter by letter, the opening picture opens like a curtain,
   each picture drifts a little in its frame, the stone sheet opens on a thin wine line,
   the line from the atelier is read word by word, a small I to IV marker shows where you are,
   and the next chapter's picture rises to fill the screen before its page opens.
   Without the script the page reads in full; with reduced motion only the stone sheet still folds. */
(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  root.classList.add('cs-js');

  /* ---------- 4. the stone sheet: one line, opened on request ---------- */
  $$('.cs-sh').forEach((sh) => {
    const b = $('.cs-sh__b', sh);
    const set = (open) => { sh.classList.toggle('is-open', open); b.setAttribute('aria-expanded', String(open)); };
    set(false);
    b.addEventListener('click', () => set(!sh.classList.contains('is-open')));
  });

  /* ---------- 3. on a phone, the switch that shows the piece worn ---------- */
  $$('.cs-p__wt').forEach((t) => {
    const p = t.closest('.cs-p');
    t.addEventListener('click', () => {
      const on = !p.classList.contains('is-worn');
      p.classList.toggle('is-worn', on);
      t.setAttribute('aria-pressed', String(on));
      t.textContent = on ? 'Piece' : 'Worn';
      t.setAttribute('aria-label', on ? 'See the piece' : 'See it worn');
    });
  });

  /* ---------- 6. the marker: a click goes to that creation ---------- */
  const rail = $('.cs-rail');
  const marks = rail ? $$('a', rail) : [];
  const pieces = $$('.cs-p');
  marks.forEach((a) => a.addEventListener('click', (e) => {
    const to = document.getElementById(a.hash.slice(1));
    if (!to) return;
    e.preventDefault();
    if (window.__lenis && !reduce) window.__lenis.scrollTo(to, { offset: -72, duration: 1.6 });
    else to.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  }));

  if (reduce) {
    // no motion: the marker still says where you are
    const mark = () => {
      if (!rail || !pieces.length) return;
      const vh = innerHeight, a = pieces[0].getBoundingClientRect(), z = pieces[pieces.length - 1].getBoundingClientRect();
      rail.classList.toggle('is-on', a.top < vh * .6 && z.bottom > vh * .35);
      let cur = 0; pieces.forEach((p, i) => { if (p.getBoundingClientRect().top < vh * .5) cur = i; });
      marks.forEach((m, i) => m.setAttribute('aria-current', String(i === cur)));
    };
    addEventListener('scroll', mark, { passive: true }); mark();
    return;
  }

  /* ---------- arrival: each block rises once as it comes into view ---------- */
  const els = $$('.cs [data-sr]');
  root.classList.add('js-sr');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in'); io.unobserve(e.target);
    }), { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add('is-in'));

  /* ---------- 2. the chapter's name, letter by letter ---------- */
  const t = $('.cs-op__t');
  if (t) {
    const text = t.textContent.trim();
    let i = 0;
    t.setAttribute('aria-label', text);
    t.innerHTML = text.split(' ').map((w) => '<span class="w" aria-hidden="true">' +
      [...w].map((c) => `<span class="l" style="--i:${i++}">${c}</span>`).join('') + '</span>').join(' ');
    t.classList.add('is-split');
  }

  /* ---------- 5. the line from the atelier, word by word ---------- */
  const quotes = $$('.cs-q p').map((p) => {
    const words = p.textContent.trim().split(/\s+/);
    p.setAttribute('aria-label', p.textContent.trim());
    p.innerHTML = words.map((w) => `<span class="qw" aria-hidden="true">${w.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</span>`).join(' ');
    return { box: p.closest('.cs-q'), words: $$('.qw', p) };
  });

  /* ---------- everything that follows the scroll, read once a frame ---------- */
  root.classList.add('cs-cur');
  const art = $('.cs-op__art');
  const stages = $$('.cs-p__stage');
  const cn = $('.cs .cn');
  let artTop = 0;
  const measure = () => { if (art) artTop = art.getBoundingClientRect().top + scrollY; };
  const frame = () => {
    ticking = false;
    const vh = innerHeight, y = scrollY;
    // 1. the curtain: narrow at first, full width by the time it meets the header
    if (art) {
      const hd = innerWidth <= 820 ? 64 : 96;
      const p = clamp(y / Math.max(160, artTop - hd));
      art.style.setProperty('--o', (1 - (1 - Math.pow(1 - p, 2))).toFixed(4));
    }
    // 3. each picture drifts a little against its frame
    stages.forEach((s) => {
      const r = s.getBoundingClientRect();
      if (r.bottom < -50 || r.top > vh + 50) return;
      const c = (r.top + r.height / 2 - vh / 2) / vh;
      s.style.setProperty('--py', clamp(c * 5, -4.5, 4.5).toFixed(3));
    });
    // 5. words light as the line passes through the screen
    quotes.forEach((q) => {
      const r = q.box.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      const pr = clamp((vh * .82 - r.top) / (vh * .55));
      const lit = Math.ceil(pr * q.words.length);
      q.words.forEach((w, i) => w.classList.toggle('is-lit', i < lit));
    });
    // 6. where you are among the four
    if (rail && pieces.length) {
      const a = pieces[0].getBoundingClientRect(), z = pieces[pieces.length - 1].getBoundingClientRect();
      rail.classList.toggle('is-on', a.top < vh * .6 && z.bottom > vh * .35);
      let cur = 0; pieces.forEach((p, i) => { if (p.getBoundingClientRect().top < vh * .5) cur = i; });
      marks.forEach((m, i) => m.setAttribute('aria-current', String(i === cur)));
    }
    // 7. the next chapter's picture rises as its band comes up
    if (cn) {
      const r = cn.getBoundingClientRect();
      if (r.top < vh) cn.style.setProperty('--cy', ((1 - clamp((vh - r.top) / r.height)) * 6).toFixed(3));
    }
  };
  let ticking = false;
  const ask = () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } };
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', () => { measure(); ask(); });
  addEventListener('load', () => { measure(); ask(); });
  measure(); frame();

  /* ---------- 7. the next chapter: its picture takes the screen, then its page opens ---------- */
  if (cn) cn.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    const r = cn.getBoundingClientRect(), img = $('.cn__img', cn);
    const go = document.createElement('div');
    go.className = 'cs-go';
    go.setAttribute('aria-hidden', 'true');
    const pic = document.createElement('img');
    pic.src = img.currentSrc || img.src; pic.alt = '';
    pic.style.objectPosition = img.style.objectPosition;
    go.appendChild(pic);
    const top = Math.max(0, r.top), bottom = Math.max(0, innerHeight - r.bottom);
    go.style.clipPath = `inset(${top}px 0px ${bottom}px 0px)`;
    document.body.appendChild(go);
    go.getBoundingClientRect();
    requestAnimationFrame(() => { go.style.clipPath = 'inset(0px 0px 0px 0px)'; go.classList.add('is-on'); });
    setTimeout(() => { location.href = cn.href; }, 1050);
  });
  // coming back to this page from the next one: no veil left over
  addEventListener('pageshow', (e) => { if (e.persisted) $$('.cs-go').forEach((g) => g.remove()); });
})();
