// A collection's picture in the shape of the emblem's frame, with a rose-gold rim
import { slug } from '../data.js';
import { FRAME } from '../util.js';

export const collectionUrl = (c) => `collection.html?c=${slug(c.name)}`;
export const door = (c, lazy = false) => `<span class="door"><span class="pane"><img src="${c.image}" alt="" style="object-position:${c.focus || '50% 40%'}"${lazy ? ' loading="lazy"' : ''}></span><svg class="rim" viewBox="0 0 100 133.2" aria-hidden="true"><path d="${FRAME}"/></svg></span>`;

// The same picture as a plain plate with a fine rose-gold line set inside it, for the places where the frame would only repeat
export const plate = (c, lazy = false) => `<span class="plate"><img src="${c.image}" alt="" style="object-position:${c.focus || '50% 40%'}"${lazy ? ' loading="lazy"' : ''}></span>`;
