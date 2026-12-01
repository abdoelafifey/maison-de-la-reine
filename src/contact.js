import '@fontsource/marcellus/latin-400.css';
import '@fontsource/jost/latin-400.css';
import './styles/main.css';
import './styles/forms.css';
import './styles/contact.css';
import gsap from 'gsap';
import { initHeader } from './js/header.js';
import { initPages } from './js/pages.js';
import { initFooter } from './js/sections/footer.js';
import { initInquiry } from './js/contact/form.js';
import './js/scroll.js';

initPages();
initInquiry();
const frame = [initHeader({ stay: true }), initFooter()];
gsap.ticker.add((time) => frame.forEach((update) => update(time * 1000)));
