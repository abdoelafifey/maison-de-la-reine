// Presenter switcher: shown with ?present (kept for the session) or by pressing P. Keys 1 and 2 jump between the directions.
const pages = [
  { href: 'home-e.html', label: 'E  Editorial', key: '1' },
  { href: 'home-d.html', label: 'D  Cinematic', key: '2' },
];
const here = location.pathname.split('/').pop() || 'home-e.html';
const q = new URLSearchParams(location.search);
if (q.has('present')) sessionStorage.setItem('mdlr-present', '1');
if (q.get('present') === '0') sessionStorage.removeItem('mdlr-present');

const wipe = document.createElement('div'); wipe.id = 'wipe';
if (sessionStorage.getItem('mdlr-wipe')) { wipe.classList.add('on'); sessionStorage.removeItem('mdlr-wipe'); requestAnimationFrame(() => requestAnimationFrame(() => wipe.classList.remove('on'))); }
document.body.append(wipe);

const go = (href) => {
  if (href === here) return;
  sessionStorage.setItem('mdlr-wipe', '1');
  wipe.classList.add('on');
  setTimeout(() => { location.href = href + '?present'; }, 460);
};

let bar;
const show = () => {
  if (bar) return;
  bar = document.createElement('nav'); bar.id = 'sw'; bar.setAttribute('aria-label', 'Design directions');
  bar.innerHTML = pages.map((p) => `<a href="${p.href}?present" ${here === p.href ? 'aria-current="page"' : ''}>${p.label}<kbd>${p.key}</kbd></a>`).join('');
  bar.addEventListener('click', (e) => { const a = e.target.closest('a'); if (a) { e.preventDefault(); go(a.getAttribute('href').split('?')[0]); } });
  document.body.append(bar);
};
const hide = () => { bar?.remove(); bar = null; };
if (sessionStorage.getItem('mdlr-present')) show();

addEventListener('keydown', (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
  if (e.key === 'p' || e.key === 'P') { if (bar) { sessionStorage.removeItem('mdlr-present'); hide(); } else { sessionStorage.setItem('mdlr-present', '1'); show(); } return; }
  const p = pages.find((x) => x.key === e.key);
  if (p && bar) go(p.href);
});
