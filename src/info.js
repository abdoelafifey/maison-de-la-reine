import '@fontsource/marcellus/latin-400.css';
import '@fontsource/jost/latin-400.css';
import './styles/main.css';
import './styles/collections.css';
import './styles/info.css';
import gsap from 'gsap';
import { initHeader } from './js/header.js';
import { initPages } from './js/pages.js';
import { initFooter } from './js/sections/footer.js';
import { initInfo } from './js/info/page.js';
import './js/scroll.js';

const update = initInfo();
initPages();
const frame = [initHeader({ stay: true }), initFooter(), update];
gsap.ticker.add((time) => frame.forEach((u) => u(time * 1000)));
document.querySelector('#opening')?.classList.add('in');
