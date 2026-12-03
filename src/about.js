import '@fontsource/marcellus/latin-400.css';
import '@fontsource/jost/latin-400.css';
import './styles/main.css';
import './styles/collections.css';
import './styles/about.css';
import gsap from 'gsap';
import { initHeader } from './js/header.js';
import { initPages } from './js/pages.js';
import { initFooter } from './js/sections/footer.js';
import { initAbout } from './js/about/page.js';
import './js/scroll.js';

const update = initAbout();
initPages();
const frame = [initHeader({ stay: true }), initFooter(), update];
gsap.ticker.add((time) => frame.forEach((update) => update(time * 1000)));
