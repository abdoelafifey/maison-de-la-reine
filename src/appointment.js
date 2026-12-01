import '@fontsource/marcellus/latin-400.css';
import '@fontsource/jost/latin-400.css';
import './styles/main.css';
import './styles/appointment.css';
import gsap from 'gsap';
import { initHeader } from './js/header.js';
import { initPages } from './js/pages.js';
import { initFooter } from './js/sections/footer.js';
import { initRequest } from './js/appointment/form.js';
import './js/scroll.js';

initPages();
initRequest();
const frame = [initHeader({ stay: true }), initFooter()];
gsap.ticker.add((time) => frame.forEach((update) => update(time * 1000)));
