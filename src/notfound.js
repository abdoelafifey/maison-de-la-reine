import '@fontsource/marcellus/latin-400.css';
import '@fontsource/jost/latin-400.css';
import './styles/main.css';
import './styles/collections.css';
import './styles/info.css';
import gsap from 'gsap';
import I from './js/images.js';
import { initHeader } from './js/header.js';
import { initPages } from './js/pages.js';
import { initFooter } from './js/sections/footer.js';
import './js/scroll.js';

document.querySelector('#lostImg').src = I.veil;
initPages();
const frame = [initHeader({ stay: true }), initFooter()];
gsap.ticker.add((time) => frame.forEach((u) => u(time * 1000)));
document.querySelector('#lost')?.classList.add('in');
