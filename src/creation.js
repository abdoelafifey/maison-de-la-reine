import '@fontsource/marcellus/latin-400.css';
import '@fontsource/jost/latin-400.css';
import './styles/main.css';
import './styles/creation.css';
import gsap from 'gsap';
import { initHeader } from './js/header.js';
import { initPages } from './js/pages.js';
import { initFooter } from './js/sections/footer.js';
import { initCreation } from './js/creation/page.js';
import { initViewer } from './js/creation/viewer.js';
import './js/scroll.js';

initPages();
const viewer = initViewer();
initCreation(viewer);
const frame = [initHeader({ stay: true }), initFooter()];
gsap.ticker.add((time) => frame.forEach((update) => update(time * 1000)));
