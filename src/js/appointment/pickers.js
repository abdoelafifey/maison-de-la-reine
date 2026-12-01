// The form's own drop-downs: the interest list, the calendar and the times.
// Each keeps its value in a hidden form control, and opens beside its field,
// or as a sheet from the bottom of a small screen.
import { $, $$ } from '../util.js';
import { scroller } from '../scroll.js';

const small = matchMedia('(max-width:600px),(max-height:500px)');
const ICON = {
  close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>',
  prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m15 18-6-6 6-6"/></svg>',
  next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 18 6-6-6-6"/></svg>',
};
const el = (tag, attrs = {}, ...children) => {
  const node = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => { if (v !== undefined) node.setAttribute(k, v); });
  node.append(...children);
  return node;
};

// the shared panel. build(body, close) fills it and returns what should take the focus
function panel(trigger, { kind, title, width, build }) {
  const open = () => {
    const sheet = small.matches;
    const close = el('button', { type: 'button', class: 'pop-close', 'aria-label': 'Close' });
    close.innerHTML = ICON.close;
    const body = el('div', { class: 'pop-body' });
    const dialog = el('dialog', { class: `pop pop-${kind}${sheet ? ' as-sheet' : ''}`, 'aria-label': title, 'data-lenis-prevent': '' },
      el('div', { class: 'pop-head' }, el('p', {}, title), close), body);
    const shut = () => dialog.close();
    const first = build(body, shut);
    document.body.append(dialog);

    const place = () => {
      if (sheet) return;
      const r = trigger.getBoundingClientRect(), view = document.documentElement.clientWidth;
      const w = Math.min(width(r), view - 24);
      dialog.style.width = `${w}px`;
      dialog.style.maxHeight = '';
      const wanted = dialog.offsetHeight, below = innerHeight - r.bottom - 20, above = r.top - 20;
      const down = below >= wanted || below >= above;
      // a list may scroll; the calendar and the times stay whole, covering the field if they must
      const h = Math.min(wanted, kind === 'list' ? Math.max(220, down ? below : above) : innerHeight - 16);
      dialog.style.maxHeight = `${h}px`;
      dialog.style.left = `${Math.max(12, Math.min(r.left, view - w - 12))}px`;
      dialog.style.top = `${Math.max(8, Math.min(down ? r.bottom + 8 : r.top - h - 8, innerHeight - h - 8))}px`;
      dialog.classList.toggle('up', !down);
    };
    const moved = (e) => { if (!dialog.contains(e.target)) place(); };
    const resized = () => { if (small.matches !== sheet) shut(); else place(); };

    close.onclick = shut;
    // a press outside the panel closes it
    dialog.addEventListener('pointerdown', (e) => {
      const r = dialog.getBoundingClientRect();
      if (e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) { e.preventDefault(); shut(); }
    });
    dialog.addEventListener('close', () => {
      removeEventListener('scroll', moved, true); removeEventListener('resize', resized);
      if (sheet) { scroller.start(); document.documentElement.classList.remove('picking'); }
      trigger.setAttribute('aria-expanded', 'false');
      dialog.remove();
      trigger.focus({ preventScroll: true });
    });

    trigger.setAttribute('aria-expanded', 'true');
    if (sheet) { scroller.stop(); document.documentElement.classList.add('picking'); }
    dialog.showModal();
    place();
    addEventListener('scroll', moved, true); addEventListener('resize', resized);
    const target = first();
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: 'nearest' });
  };
  trigger.addEventListener('click', open);
  trigger.addEventListener('keydown', (e) => { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
}

const say = (trigger, text, empty) => { $('span', trigger).textContent = text; trigger.classList.toggle('empty', !!empty); };

// arrows move between options; one of them is in the tab order
function roving(box, options, step) {
  const go = (i) => {
    const k = Math.max(0, Math.min(options.length - 1, i));
    options.forEach((o, n) => { o.tabIndex = n === k ? 0 : -1; });
    options[k].focus({ preventScroll: true }); options[k].scrollIntoView({ block: 'nearest' });
  };
  box.addEventListener('keydown', (e) => {
    const i = options.indexOf(document.activeElement);
    if (i < 0) return;
    const to = { ArrowDown: i + step(), ArrowUp: i - step(), ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: options.length - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); go(to); }
  });
}

// choices: [{ value, label, under, image, focus, group }]
export function listPicker(trigger, store, choices, title) {
  const show = () => { const o = choices.find((c) => c.value === store.value) || choices[0]; say(trigger, o.label); };
  panel(trigger, {
    kind: 'list', title, width: (r) => Math.min(Math.max(r.width, 320), 560),
    build(body, close) {
      const box = el('div', { role: 'listbox', 'aria-label': title });
      let group = null, name = '';
      const options = choices.map((c) => {
        const img = el('img', { src: c.image, alt: '' });
        if (c.focus) img.style.objectPosition = c.focus;
        const option = el('button', { type: 'button', role: 'option', class: 'option', tabindex: -1, 'aria-selected': c.value === store.value },
          el('span', { class: 'thumb', 'aria-hidden': 'true' }, el('span', {}, img)),
          el('span', { class: 'words' }, el('span', {}, c.label), ...(c.under ? [el('small', {}, c.under)] : [])));
        option.onclick = () => { store.value = c.value; show(); store.dispatchEvent(new Event('change')); close(); };
        if (!c.group) box.append(option);
        else {
          if (c.group !== name) { name = c.group; group = el('div', { role: 'group', 'aria-label': name }, el('p', { 'aria-hidden': 'true' }, name)); box.append(group); }
          group.append(option);
        }
        return option;
      });
      roving(box, options, () => 1);
      // typing a name jumps to it
      let typed = '', timer;
      box.addEventListener('keydown', (e) => {
        // a space belongs to the name while one is being typed; otherwise it chooses
        if (e.key.length !== 1 || (e.key === ' ' && !typed) || e.ctrlKey || e.metaKey || e.altKey) return;
        e.preventDefault();
        clearTimeout(timer); typed += e.key.toLowerCase(); timer = setTimeout(() => { typed = ''; }, 700);
        const hit = choices.findIndex((c) => c.label.toLowerCase().replace(/^the (house of )?/, '').startsWith(typed) || c.label.toLowerCase().startsWith(typed));
        if (hit >= 0) { options.forEach((o, n) => { o.tabIndex = n === hit ? 0 : -1; }); options[hit].focus(); }
      });
      body.append(box);
      return () => { const o = options[Math.max(0, choices.findIndex((c) => c.value === store.value))]; o.tabIndex = 0; return o; };
    },
  });
  show();
}

const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
export const longDate = (s) => parse(s).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

// a visit cannot be asked for in the past, so earlier days cannot be chosen
export function datePicker(trigger, store, title) {
  const show = () => say(trigger, store.value ? longDate(store.value) : 'Choose a date', !store.value);
  panel(trigger, {
    kind: 'date', title, width: () => 372,
    build(body, close) {
      const now = new Date(), today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      let cursor = store.value ? parse(store.value) : today;
      if (cursor < today) cursor = today;
      const month = el('p', { class: 'month', 'aria-live': 'polite' });
      const prev = el('button', { type: 'button', class: 'turn', 'aria-label': 'Previous month' });
      const next = el('button', { type: 'button', class: 'turn', 'aria-label': 'Next month' });
      prev.innerHTML = ICON.prev; next.innerHTML = ICON.next;
      const grid = el('div', { class: 'days' });
      const week = el('div', { class: 'week', 'aria-hidden': 'true' }, ...['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d) => el('span', {}, d)));
      const pick = (value) => { store.value = value; show(); close(); };
      const clear = el('button', { type: 'button', class: 'link clear' }, 'No preferred date');
      clear.onclick = () => pick('');

      const draw = () => {
        const y = cursor.getFullYear(), m = cursor.getMonth();
        month.textContent = cursor.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
        prev.disabled = y === today.getFullYear() && m === today.getMonth();
        const cells = Array.from({ length: (new Date(y, m, 1).getDay() + 6) % 7 }, () => el('span'));
        for (let d = 1; d <= new Date(y, m + 1, 0).getDate(); d++) {
          const date = new Date(y, m, d), value = iso(date);
          const day = el('button', { type: 'button', class: 'day', 'data-date': value, tabindex: value === iso(cursor) ? 0 : -1,
            'aria-label': longDate(value), 'aria-pressed': value === store.value, 'aria-current': value === iso(today) ? 'date' : undefined }, el('span', {}, String(d)));
          day.disabled = date < today;
          day.onclick = () => pick(value);
          cells.push(day);
        }
        // six rows always, so the panel does not change height between months
        while (cells.length < 42) cells.push(el('span'));
        grid.replaceChildren(...cells);
      };
      const focusDay = () => $(`[data-date="${iso(cursor)}"]`, grid);
      const months = (n) => {
        const target = new Date(cursor.getFullYear(), cursor.getMonth() + n, 1);
        const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
        target.setDate(Math.min(cursor.getDate(), last));
        cursor = target < today ? today : target;
        draw();
      };
      prev.onclick = () => { months(-1); if (prev.disabled) next.focus(); };
      next.onclick = () => months(1);
      grid.addEventListener('keydown', (e) => {
        const wd = (cursor.getDay() + 6) % 7;
        const days = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7, Home: -wd, End: 6 - wd }[e.key];
        if (days !== undefined) {
          e.preventDefault();
          const target = new Date(cursor.getFullYear(), cursor.getMonth(), cursor.getDate() + days);
          cursor = target < today ? today : target;
        } else if (e.key === 'PageUp' || e.key === 'PageDown') { e.preventDefault(); months(e.key === 'PageUp' ? -1 : 1); }
        else return;
        draw(); focusDay().focus({ preventScroll: true });
      });
      body.append(el('div', { class: 'calendar' }, el('div', { class: 'turns' }, prev, month, next), week, grid, clear));
      draw();
      return focusDay;
    },
  });
  show();
}

// half-hour times, within the store's hours once the client supplies them
export function timePicker(trigger, store, title, hours) {
  const minutes = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
  const open = hours ? Object.values(hours.days).filter(Boolean) : [];
  const from = open.length ? Math.min(...open.map((d) => minutes(d[0]))) : 600;
  const to = open.length ? Math.max(...open.map((d) => minutes(d[1]))) : 1200;
  const times = [];
  for (let t = from; t <= to; t += 30) times.push(`${pad(Math.floor(t / 60))}:${pad(t % 60)}`);
  const parts = [['Morning', 0, 720], ['Afternoon', 720, 1020], ['Evening', 1020, 1440]];
  const show = () => say(trigger, store.value || 'Choose a time', !store.value);
  panel(trigger, {
    kind: 'time', title, width: (r) => Math.min(Math.max(r.width, 340), 420),
    build(body, close) {
      const box = el('div', { role: 'listbox', 'aria-label': title });
      const options = [];
      const pick = (value) => { store.value = value; show(); close(); };
      parts.forEach(([name, a, b]) => {
        const list = times.filter((t) => minutes(t) >= a && minutes(t) < b);
        if (!list.length) return;
        const chips = list.map((t) => {
          const o = el('button', { type: 'button', role: 'option', class: 'slot', tabindex: -1, 'aria-selected': t === store.value }, t);
          o.onclick = () => pick(t);
          options.push(o);
          return o;
        });
        box.append(el('div', { role: 'group', 'aria-label': name }, el('p', { 'aria-hidden': 'true' }, name), el('div', { class: 'slots' }, ...chips)));
      });
      const clear = el('button', { type: 'button', class: 'link clear' }, 'No preferred time');
      clear.onclick = () => pick('');
      roving(box, options, () => 4);
      body.append(box, clear);
      return () => { const o = options[Math.max(0, times.indexOf(store.value))]; o.tabIndex = 0; return o; };
    },
  });
  show();
}
