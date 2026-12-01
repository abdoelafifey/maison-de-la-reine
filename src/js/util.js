export const $ = (s, c = document) => c.querySelector(s);
export const $$ = (s, c = document) => [...c.querySelectorAll(s)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
/* The emblem's outer frame */
export const FRAME = 'M50 0L85.9 35.165C94.9 43.823 100 55.278 100 66.6C100 78.322 94.9 89.377 85.9 97.902L50 133.2L14.1 97.902C5.1 89.377 0 78.322 0 66.6C0 55.278 5.1 43.823 14.1 35.165Z';
