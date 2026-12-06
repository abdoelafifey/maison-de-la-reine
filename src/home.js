import './styles/home.css';

const hd = document.getElementById('hd');
const hero = document.getElementById('hero');
const burger = document.getElementById('burger');
const menu = document.getElementById('menu');

// header: clear over the hero, solid once the page moves on
const onScroll = () => hd.classList.toggle('top', scrollY < hero.offsetHeight - 120);
addEventListener('scroll', onScroll, { passive: true });
onScroll();

burger.addEventListener('click', () => {
  const open = burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', open);
  menu.hidden = !open;
  document.body.classList.toggle('menu-open', open);
});
menu.addEventListener('click', (e) => { if (e.target.closest('a')) { menu.hidden = true; burger.setAttribute('aria-expanded', false); document.body.classList.remove('menu-open'); } });
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !menu.hidden) burger.click(); });

// one calm moment: the hero settles as the page loads
requestAnimationFrame(() => hero.classList.add('in'));
