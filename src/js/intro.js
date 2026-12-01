// Entrance: the emblem is drawn, struck in foil, then its frame opens into the Maison.
// It plays by itself when the site is opened, and again on a reload. Coming back to the home page
// within the same visit skips it. A scroll, tap or key press hurries it along.
import gsap from 'gsap';
import { $, $$, calm } from './util.js';
import { stage } from './hero.js';
import { scroller } from './scroll.js';

const SEEN = 'mdlr-entered';

export function createIntro(loaded) {
  const lines = $$('#draw path');
  const behind = () => $$('header, footer, main > section:not(#hero)');
  let timeline;

  function finish() {
    stage.open = 1;
    document.body.classList.remove('intro');
    try { sessionStorage.setItem(SEEN, '1'); } catch { /* private mode: it simply plays again */ }
    behind().forEach((el) => { el.inert = false; });
    scroller.start();
    // arriving from another page at a particular section
    const target = location.hash.length > 1 && document.getElementById(location.hash.slice(1));
    if (target) requestAnimationFrame(() => requestAnimationFrame(() => scroller.to(target.tagName === 'FOOTER' ? document.documentElement.scrollHeight : target.getBoundingClientRect().top + scrollY, true)));
  }

  function play() {
    document.body.classList.add('intro');
    behind().forEach((el) => { el.inert = true; });
    scroller.stop();
    Object.assign(stage, { fade: 0, sweep: 0, foil: 1, open: 0 });
    gsap.set('#draw', { opacity: 1 });
    gsap.set(lines, { strokeDashoffset: 1 });
    timeline?.kill();
    if (calm) {
      // reduced motion: show the logo briefly, then the page, with no movement
      Object.assign(stage, { fade: 1, sweep: 1 });
      gsap.set('#draw', { opacity: 0 });
      timeline = gsap.timeline({ onComplete: finish }).to({}, { duration: 1.2 });
      return;
    }
    timeline = gsap.timeline({ onComplete: finish })
      .to(stage, { fade: 1, duration: 1.2, ease: 'power1.out' }, 0)
      .to(lines, { strokeDashoffset: 0, duration: 1.6, stagger: .09, ease: 'power2.inOut' }, .25)
      .to(stage, { sweep: 1, duration: 1.7, ease: 'none' }, 1.6)
      .to('#draw', { opacity: 0, duration: .8 }, 2.1)
      .addLabel('open', 3.7)          // a short pause on the finished logo
      .to(stage, { open: 1, duration: 2.4, ease: 'power2.inOut' }, 'open');
  }

  const hurry = () => {
    if (document.body.classList.contains('intro')) timeline?.timeScale(3.5);
  };
  ['wheel', 'touchstart', 'pointerdown', 'keydown'].forEach((type) => addEventListener(type, hurry, { passive: true }));

  history.scrollRestoration = 'manual';
  scrollTo(0, 0);

  // once per visit, unless the visitor reloads the page
  let seen = false;
  try {
    const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload';
    // someone heading to a section from another page has already arrived: no entrance in their way
    seen = !reloaded && (location.hash.length > 1 || sessionStorage.getItem(SEEN) === '1');
  } catch { /* storage unavailable */ }
  if (seen) {
    Object.assign(stage, { fade: 1, sweep: 1, open: 1 });
    finish();
    return;
  }
  play();
  timeline.pause();
  Promise.race([loaded, new Promise((done) => setTimeout(done, 2500))]).then(() => timeline.play());
}
