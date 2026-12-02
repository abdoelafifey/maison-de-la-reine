import '@fontsource/marcellus/latin-400.css';
import '@fontsource/jost/latin-400.css';
import './styles/main.css';
import './styles/collections.css';
import gsap from 'gsap';
import { initHeader } from './js/header.js';
import { initPages } from './js/pages.js';
import { initFooter } from './js/sections/footer.js';
import { initDetail } from './js/collections/detail.js';
import './js/scroll.js';

initDetail();
initPages();
const frame = [initHeader({ stay: true }), initFooter()];
gsap.ticker.add((time) => frame.forEach((update) => update(time * 1000)));
