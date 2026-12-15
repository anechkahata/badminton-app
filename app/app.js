/* Badminton Space Bratislava — installable demo app (PWA).
   All data lives in localStorage on this device: it is a clickable prototype,
   a real version needs a shared backend so Masha and members see the same data. */
(function () {
  'use strict';

  const KEY = 'bsb-demo-v1';
  const PRICES = { game: 10, train: 15, combo: 20, ind: 50, pair: 60 };
  const KIND = { game: 'Игра', train: 'Тренировка', combo: 'Тренировка + игра' };
  const DUR = { game: '1 ч', train: '1 ч', combo: '1,5 ч' };
  const DOW = ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const DOW_LONG = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
  const PLACE = 'Národné tenisové centrum (NTC), Príkopova 6';
  const MAP = 'https://www.google.com/maps/search/?api=1&query=Pr%C3%ADkopova+6+Bratislava';
  const TG = 'https://t.me/+AA39mXEMmfhhZTUy';
  const IG = 'https://www.instagram.com/masha.diptan/';
  const MASHA = 'https://t.me/masha_diptan';
  const PRODUCTS = [
    { id: 'g5', name: '5 игр', kind: 'game', n: 5, price: 45, months: 2 },
    { id: 'g10', name: '10 игр', kind: 'game', n: 10, price: 85, months: 3 },
    { id: 't4', name: '4 тренировки', kind: 'train', n: 4, price: 56, months: 1 },
    { id: 't8', name: '8 тренировок', kind: 'train', n: 8, price: 108, months: 2 }
  ];
  const SINGLES = [
    { id: 's-game', name: 'Разовая игра', price: 10 },
    { id: 's-train', name: 'Разовая тренировка', price: 15 }
  ];
  const LEVELS = ['Новичок', 'Любитель', 'Средний', 'Продвинутый'];

  /* ---------- icons (inline, stroke) ---------- */
  const I = {
    shuttle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g transform="rotate(-35 12 12)"><path d="M6.5 2.5h11l-2.8 11.5H9.3z"/><path d="M10.4 3 11 14M13.6 3 13 14M7.6 7.5h8.8" opacity=".55"/><path d="M9 14h6v1.2a3 3 0 0 1-6 0z"/></g></svg>',
    racket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><ellipse cx="14.5" cy="9.5" rx="5.5" ry="6.5" transform="rotate(45 14.5 9.5)"/><path d="m10.6 13.4-6.8 6.8"/><path d="M12 7l5 5M10.5 9.5l4 4M14.5 5.5l4 4" opacity=".5"/></svg>',
    ticket: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a2 2 0 0 0 0 4v0a2 2 0 0 0 0 4v2h18v-2a2 2 0 0 1 0-4 2 2 0 0 1 0-4V6H3z"/><path d="M14 6v12" stroke-dasharray="2 2"/></svg>',
    news: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10v4h3l6 4V6L7 10z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
    bell: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/></svg>',
    wallet: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="6" width="18" height="13" rx="2.5"/><path d="M16 12.5h5M3 9.5h18"/></svg>',
    people: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17" cy="9" r="2.5"/><path d="M17 14c2.5 0 4 1.5 4.7 4"/></svg>',
    court: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="4" y="3" width="16" height="18" rx="1"/><path d="M4 12h16M12 3v6.5M12 14.5V21M4 9.5h16M4 14.5h16" opacity=".6"/></svg>',
    chev: '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>',
    more: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h10"/></svg>',
    pin: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M12 21s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
    cal: '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    swap: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M4 8h13l-3-3M20 16H7l3 3"/></svg>'
  };
  // filled shuttle used as "pips" on the pass card and as seat markers
  const SH = (on) => `<svg class="sh ${on ? 'on' : ''}" viewBox="0 0 20 26" aria-hidden="true"><path d="M3 2h14l-3.2 13H6.2z" fill="${on ? '#fff' : 'none'}" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 2.5 9 15M12 2.5 11 15M4.4 7.5h11.2" stroke="${on ? '#B3261E' : '#fff'}" stroke-width="1" opacity=".55"/><circle cx="10" cy="19.5" r="4.6" fill="${on ? '#fff' : 'none'}" stroke="#fff" stroke-width="1.6"/></svg>`;

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const uid = () => Math.random().toString(36).slice(2, 9);
  const pad = (n) => String(n).padStart(2, '0');
  const dmy = (d) => pad(d.getDate()) + '.' + pad(d.getMonth() + 1);
  const dayLabel = (d) => DOW[d.getDay()] + ' ' + dmy(d);
  const hm = (d) => pad(d.getHours()) + ':' + pad(d.getMinutes());
  const addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  const startOfDay = (d) => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x; };
  const eur = (n) => (n < 0 ? '−' : '') + Math.abs(n) + ' €';
  const hoursUntil = (s) => (new Date(s.start) - Date.now()) / 36e5;

  /* ---------- seed data ---------- */
  function seed() {
    const today = startOfDay(new Date());
    const template = [
      { id: 'tp2', dow: 3, time: '08:00', kind: 'train', cap: 12, on: true },
      { id: 'tp3', dow: 4, time: '09:00', kind: 'train', cap: 12, on: true },
      { id: 'tp4', dow: 6, time: '10:00', kind: 'game', cap: 24, on: true },
      { id: 'tp5', dow: 0, time: '10:00', kind: 'game', cap: 20, on: true },
      { id: 'tp6', dow: 0, time: '11:00', kind: 'game', cap: 24, on: true }
    ];
    const members = [
      { id: 'anya', name: 'Аня', level: 'Любитель', pass: { kind: 'game', name: '10 игр', left: 7, total: 10, until: addDays(today, 62).toISOString(), frozen: false }, balance: 0, last: 2, phone: '+421 900 000 001' },
      { id: 'oleg', name: 'Олег', level: 'Средний', pass: { kind: 'train', name: '8 тренировок', left: 2, total: 8, until: addDays(today, 13).toISOString() }, balance: 0, last: 1 },
      { id: 'katya', name: 'Катя', level: 'Любитель', pass: { kind: 'train', name: '8 тренировок', left: 6, total: 8, until: addDays(today, 46).toISOString() }, balance: 0, last: 3 },
      { id: 'dima', name: 'Дима', level: 'Продвинутый', pass: null, balance: -15, last: 5 },
      { id: 'max', name: 'Максим', level: 'Средний', pass: { kind: 'train', name: '8 тренировок', left: 1, total: 8, until: addDays(today, 26).toISOString() }, balance: 0, last: 2 },
      { id: 'lena', name: 'Лена', level: 'Новичок', pass: { kind: 'game', name: '5 игр', left: 4, total: 5, until: addDays(today, 4).toISOString() }, balance: 0, last: 9 },
      { id: 'yevhenii', name: 'Евгений', level: 'Новичок', pass: null, balance: 0, last: null, isNew: true },
      { id: 'ira', name: 'Ира', level: 'Средний', pass: { kind: 'game', name: '10 игр', left: 9, total: 10, until: addDays(today, 80).toISOString() }, balance: 0, last: 26 },
      { id: 'pavel', name: 'Павел', level: 'Любитель', pass: null, balance: 10, last: 34 },
      { id: 'nadia', name: 'Надя', level: 'Средний', pass: { kind: 'game', name: '5 игр', left: 0, total: 5, until: addDays(today, 20).toISOString() }, balance: 0, last: 6 },
      { id: 'viktor', name: 'Виктор', level: 'Продвинутый', pass: null, balance: 0, last: 41 },
      { id: 'sasha', name: 'Саша', level: 'Любитель', pass: { kind: 'train', name: '8 тренировок', left: 5, total: 8, until: addDays(today, 30).toISOString() }, balance: 0, last: 4 }
    ];
    const sessions = [];
    for (let i = 0; i < 14; i++) {
      const d = addDays(today, i);
      template.filter((t) => t.dow === d.getDay()).forEach((t) => {
        const [h, m] = t.time.split(':').map(Number);
        const start = new Date(d); start.setHours(h, m, 0, 0);
        sessions.push({ id: uid(), tpl: t.id, start: start.toISOString(), kind: t.kind, cap: t.cap, coach: t.kind === 'game' ? 'Групповая игра' : 'Маша и Андрей', booked: [], pay: {}, guests: [], waitlist: [], extra: 0, att: {}, closed: false, cancelled: false });
      });
    }
    const find = (dow, time, week = 0) => sessions.filter((s) => { const d = new Date(s.start); return d.getDay() === dow && hm(d) === time; })[week];
    const put = (s, ids, extra) => { if (!s) return; ids.forEach((id) => { const m = members.find((x) => x.id === id); s.booked.push(id); s.pay[id] = m.pass && m.pass.kind === s.kind ? 'pass' : 'single'; }); s.extra = extra; };
    // counts as in the club bot on 2026-12-15: Wed 3/12, Thu 3/12, Sat 2/24, Sun 10:00 0/20, Sun 11:00 1/24 (Anya adds one each)
    put(find(3, '08:00'), ['oleg', 'katya', 'max'], 0);
    put(find(4, '09:00'), ['oleg', 'max'], 0);
    put(find(6, '10:00'), ['ira'], 0);
    put(find(0, '10:00'), [], 0);
    put(find(0, '11:00'), [], 0);
    // Anya's bookings
    const thu = find(4, '09:00'); if (thu) { thu.booked.push('anya'); thu.pay.anya = 'single'; }
    const sat = find(6, '10:00'); if (sat) { sat.booked.push('anya'); sat.pay.anya = 'pass'; }
    const sun = find(0, '11:00'); if (sun) { sun.booked.push('anya'); sun.pay.anya = 'pass'; }
    members[0].balance = thu ? -15 : 0;

    const firstMine = [thu, sat, sun].filter(Boolean).sort((a, b) => new Date(a.start) - new Date(b.start))[0];
    return {
      v: 5, seededAt: today.toISOString(), role: null, me: 'anya', tab: 'book', ttab: 'sessions', filter: 'all',
      template, members, sessions,
      recurring: [],
      remind: true,
      installHidden: false,
      payments: [
        { id: uid(), who: 'anya', what: 'Абонемент «10 игр»', sum: 85, method: 'наличными', at: addDays(today, -30).toISOString() },
        { id: uid(), who: 'anya', what: 'Разовая тренировка', sum: 15, method: 'переводом', at: addDays(today, -42).toISOString() },
        { id: uid(), who: 'oleg', what: 'Разовая тренировка', sum: 15, method: 'наличными', at: new Date().toISOString() },
        { id: uid(), who: 'katya', what: 'Абонемент «8 тренировок»', sum: 108, method: 'переводом', at: addDays(today, -3).toISOString() }
      ],
      chats: {
        anya: [{ from: 'coach', text: 'Аня, привет! В субботу на игре будет много новичков — поможешь мне с разминкой? 🙂', at: addDays(today, -1).toISOString(), read: false }],
        lena: [{ from: 'member', text: 'Маша, привет! Деньги за абонемент отдам в четверг на тренировке, ок?', at: new Date().toISOString(), read: false }]
      },
      requests: [{ id: uid(), who: 'lena', product: 'g10', at: new Date().toISOString() }],
      inbox: firstMine ? [{ id: uid(), at: new Date().toISOString(), text: 'Напоминание: ' + dayLabel(new Date(firstMine.start)) + ' в ' + hm(new Date(firstMine.start)) + ' — ' + KIND[firstMine.kind].toLowerCase() + '. Ты идёшь?', ask: firstMine.id, read: false }] : [],
      news: [
        { id: 'n1', at: today.toISOString(), title: 'Расписание на неделю открыто', text: 'Тренировки в среду и четверг утром, игры в субботу и воскресенье. Записывайтесь заранее.', pinned: false }
      ],
      tournament: { title: 'Новогодний турнир пар', date: '28 декабря, 12:00', fee: '', registered: { oleg: { level: 'Средний', partner: 'katya' }, katya: { level: 'Любитель', partner: 'oleg' }, dima: { level: 'Продвинутый', seeking: true }, ira: { level: 'Средний', seeking: true } } }
    };
  }

  let S;
  function load() {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw);
        if (s.v === 5 && (Date.now() - new Date(s.seededAt)) / 864e5 < 6) return s;
      }
    } catch (e) { /* ignore */ }
    return seed();
  }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) { /* ignore */ } };
  const PRICES0 = Object.assign({}, PRICES);
  const PRODUCTS0 = PRODUCTS.map((p) => Object.assign({}, p));
  function plural(n, kind) {
    const f = kind === 'game' ? ['игра', 'игры', 'игр'] : ['тренировка', 'тренировки', 'тренировок'];
    const a = n % 10, b = n % 100;
    return n + ' ' + (a === 1 && b !== 11 ? f[0] : a >= 2 && a <= 4 && (b < 12 || b > 14) ? f[1] : f[2]);
  }
  function applyPrices() {
    Object.assign(PRICES, PRICES0, S.prices || {});
    PRODUCTS.splice(0, PRODUCTS.length, ...(S.products || PRODUCTS0).map((p) => Object.assign({}, p, { name: plural(p.n, p.kind) })));
    SINGLES[0].price = PRICES.game; SINGLES[1].price = PRICES.train;
  }
  S = load();
  applyPrices();

  /* ---------- model helpers ---------- */
  const member = (id) => S.members.find((m) => m.id === id);
  const me = () => member(S.me);
  const sess = (id) => S.sessions.find((s) => s.id === id);
  const taken = (s) => s.booked.length + s.guests.length + s.extra;
  const isFull = (s) => taken(s) >= s.cap;
  const upcoming = () => S.sessions.filter((s) => new Date(s.start) > Date.now() - 2 * 36e5 && !s.cancelled).sort((a, b) => new Date(a.start) - new Date(b.start));
  const passValid = (m) => m.pass && m.pass.left > 0 && new Date(m.pass.until) > Date.now();
  const passFits = (m, kind) => passValid(m) && m.pass.kind === kind;
  const sessTitle = (s) => { const d = new Date(s.start); return dayLabel(d) + ' · ' + hm(d); };
  const daysLeft = (iso) => Math.ceil((new Date(iso) - Date.now()) / 864e5);
  const needsRenew = (m) => m.pass && (m.pass.left <= 2 || daysLeft(m.pass.until) <= 7);
  function notify(text, extra) { S.inbox.unshift(Object.assign({ id: uid(), at: new Date().toISOString(), text, read: false }, extra || {})); }

  function book(s, who, opts) {
    const m = member(who);
    if (s.booked.includes(who)) return;
    if (m.pass && m.pass.frozen) { m.pass.frozen = false; }
    if (passFits(m, s.kind)) { m.pass.left -= 1; s.pay[who] = 'pass'; }
    else { m.balance -= PRICES[s.kind]; s.pay[who] = 'single'; }
    s.booked.push(who);
    s.waitlist = s.waitlist.filter((x) => x !== who);
    if (!(opts && opts.quiet)) return s.pay[who];
  }
  function unbook(s, who) {
    const m = member(who);
    const late = hoursUntil(s) < 24;
    s.booked = s.booked.filter((x) => x !== who);
    const how = s.pay[who]; delete s.pay[who];
    if (!late) {
      if (how === 'pass' && m.pass) m.pass.left = Math.min(m.pass.total, m.pass.left + 1);
      if (how === 'single') m.balance += PRICES[s.kind];
    }
    return { late, how };
  }

  /* ---------- toast & sheet ---------- */
  let toastT;
  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 3600);
  }
  let sheetFn = null;
  function openSheet(fn) { const fresh = sheetFn !== fn; sheetFn = fn; if (fresh) $('#sheet-root').innerHTML = ''; renderSheet(); }
  function closeSheet() { sheetFn = null; $('#sheet-root').innerHTML = ''; }
  function renderSheet() {
    if (!sheetFn) return;
    const keep = document.activeElement && document.activeElement.id;
    const existing = $('#sheet-root .sheet');
    if (existing) { const st = existing.scrollTop; existing.innerHTML = '<div class="grab"></div>' + sheetFn(); existing.scrollTop = st; }
    else $('#sheet-root').innerHTML = `<div class="backdrop" data-a="close-bg"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${sheetFn()}</div></div>`;
    if (keep && document.getElementById(keep)) document.getElementById(keep).focus();
  }

  let landing = null;
  function flyToSeat(fromEl, sid, idx) {
    const seat = document.querySelector(`[data-sid="${sid}"] .seat:nth-child(${idx + 1})`);
    if (!seat || !fromEl || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const a = fromEl.getBoundingClientRect(), b = seat.getBoundingClientRect();
    const x0 = a.left + a.width / 2 - 9, y0 = a.top + a.height / 2 - 12, x1 = b.left + b.width / 2 - 9, y1 = b.top + b.height / 2 - 12;
    const el = document.createElement('div');
    el.className = 'fly-to';
    el.innerHTML = '<svg viewBox="0 0 20 26" width="18" height="24" aria-hidden="true"><path d="M3 2h14l-3.2 13H6.2z" fill="#78D3A9" stroke="#187354" stroke-width="1.6" stroke-linejoin="round"/><circle cx="10" cy="19.5" r="4.6" fill="#C34D3C" stroke="#187354" stroke-width="1.4"/></svg>';
    document.body.appendChild(el);
    landing = { sid, idx }; seat.classList.add('landing');
    const mid = { x: (x0 + x1) / 2, y: Math.min(y0, y1) - 90 };
    el.animate([
      { transform: `translate(${x0}px,${y0}px) rotate(160deg) scale(1.4)` },
      { transform: `translate(${mid.x}px,${mid.y}px) rotate(60deg) scale(1.2)`, offset: .5 },
      { transform: `translate(${x1}px,${y1}px) rotate(0deg) scale(1)` }
    ], { duration: 650, easing: 'cubic-bezier(.3,.5,.4,1)' }).onfinish = () => { el.remove(); landing = null; const t = document.querySelector(`[data-sid="${sid}"] .seat:nth-child(${idx + 1})`); if (t) { t.classList.remove('landing'); t.classList.add('pop'); } };
  }
  function flyShuttle() {
    const el = document.createElement('div');
    el.className = 'fly';
    el.innerHTML = '<svg viewBox="0 0 20 26" width="26" height="34" aria-hidden="true"><path d="M3 2h14l-3.2 13H6.2z" fill="#fff" stroke="#2B1A17" stroke-width="1.4" stroke-linejoin="round"/><path d="M8 2.5 9 15M12 2.5 11 15M4.4 7.5h11.2" stroke="#2B1A17" stroke-width=".9" opacity=".5"/><circle cx="10" cy="19.5" r="4.6" fill="#B3261E" stroke="#2B1A17" stroke-width="1.2"/></svg>';
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 1000);
  }

  /* ---------- views: shared ---------- */
  function render() {
    const app = $('#app');
    if (!S.role) { app.innerHTML = welcome(); document.body.classList.add('no-tabs'); return; }
    document.body.classList.remove('no-tabs');
    app.innerHTML = S.role === 'member' ? memberView() : trainerView();
    renderSheet();
  }

  function welcome() {
    const inst = isStandalone() ? '' : `<div class="w-install"><div class="grow"><b>Сначала поставьте на телефон</b><span>Будет иконка на экране и откроется как обычное приложение — так удобнее смотреть.</span></div><button class="btn lime small" data-a="install">Как?</button></div>`;
    return `<div class="welcome">
      <header class="w-top">${HEAD_ART}<div class="brand"><b>BADMINTON</b><span>SPACE BRATISLAVA</span></div></header>
      <div class="w-body">
        <div class="w-hi">
          <div class="kicker">Демо для Маши и Андрея</div>
          <h1>Привет! Это приложение вашего клуба</h1>
          <p>Зайдите как участник или как тренер. Внутри можно переключаться и смотреть, как это видят все. Данные выдуманы и хранятся только на этом телефоне.</p>
        </div>
        ${inst}
        <button class="role" data-a="role" data-v="member"><span class="r-ic">${I.racket}</span><span class="grow"><b>Я участник</b><span>Запись на игры и тренировки, абонемент, турнир, чат с тренером.</span></span>${I.chev}</button>
        <button class="role" data-a="role" data-v="trainer"><span class="r-ic coach">${I.people}</span><span class="grow"><b>Я тренер</b><span>Отметить пришедших, принять наличные, расписание, объявления.</span></span>${I.chev}</button>
      </div>
    </div>`;
  }
  function logoSvg(size) {
    return `<svg width="${size}" height="${size}" viewBox="0 0 120 120" aria-hidden="true">
      <path d="M14 78 C 30 20, 90 14, 108 50" fill="none" stroke="#2B1A17" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 7"/>
      <g transform="translate(14 74) rotate(-130)"><path d="M-9 -2h18l-4 22h-10z" fill="#fff" stroke="#2B1A17" stroke-width="2.4" stroke-linejoin="round"/><path d="M-3 -1 -2 19M3 -1 2 19M-7.5 7h15" stroke="#2B1A17" stroke-width="1.3" opacity=".5"/><circle cx="0" cy="26" r="6.5" fill="#B3261E" stroke="#2B1A17" stroke-width="2"/></g>
      <g transform="translate(86 70) rotate(40)"><ellipse cx="0" cy="-14" rx="15" ry="19" fill="none" stroke="#2B1A17" stroke-width="4"/><path d="M-11 -14h22M0 -32v36M-8 -27l16 26M8 -27l-16 26" stroke="#2B1A17" stroke-width="1.2" opacity=".4"/><rect x="-2.5" y="5" width="5" height="30" rx="2.5" fill="#2B1A17"/></g>
    </svg>`;
  }
  const HEAD_ART = `<svg class="head-art" viewBox="0 0 400 120" preserveAspectRatio="xMaxYMax slice" aria-hidden="true">
      <path d="M-10 112 L410 96 M250 120 L300 92 M330 120 L360 94" stroke="#fff" stroke-width="2.5" opacity=".55" fill="none"/>
      <path d="M140 30 Q 232 2 318 30" fill="none" stroke="#fff" stroke-width="1.4" stroke-dasharray="2 7" stroke-linecap="round" opacity=".45"/>
      <g transform="translate(126 44) rotate(48) scale(.5)" opacity=".92"><g><ellipse cx="0" cy="-22" rx="22" ry="29" fill="none" stroke="#fff" stroke-width="3.4"/><path d="M-16 -42 16 -2 M16 -42 -16 -2 M-21 -22h42 M0 -50v56" stroke="#fff" stroke-width="1.2" opacity=".5"/><rect x="-2.6" y="7" width="5.2" height="34" rx="2" fill="#fff"/><rect x="-3.8" y="30" width="7.6" height="22" rx="3" fill="#E0483A"/><animateTransform class="anim" attributeName="transform" type="rotate" values="-22;0;0;-22" keyTimes="0;.16;.84;1" dur="2.6s" repeatCount="indefinite"/></g></g>
      <g transform="translate(332 44) rotate(-48) scale(.5)" opacity=".92"><g><ellipse cx="0" cy="-22" rx="22" ry="29" fill="none" stroke="#fff" stroke-width="3.4"/><path d="M-16 -42 16 -2 M16 -42 -16 -2 M-21 -22h42 M0 -50v56" stroke="#fff" stroke-width="1.2" opacity=".5"/><rect x="-2.6" y="7" width="5.2" height="34" rx="2" fill="#fff"/><rect x="-3.8" y="30" width="7.6" height="22" rx="3" fill="#E0483A"/><animateTransform class="anim" attributeName="transform" type="rotate" values="0;0;22;0;0" keyTimes="0;.34;.5;.66;1" dur="2.6s" repeatCount="indefinite"/></g></g>
      <g class="shuttle-fly"><g><path d="M-15 -6.5 L-15 6.5 L-3 3.2 L-3 -3.2 Z" fill="#fff"/><path d="M-15 -2.2 L-3 -1 M-15 2.2 L-3 1" stroke="#0F6B57" stroke-width=".8" opacity=".5"/><circle cx="0.5" cy="0" r="4.3" fill="#E0483A"/></g>
        <animateMotion path="M140 30 Q 232 2 318 30 Q 232 2 140 30" keyPoints="0;.5;1" keyTimes="0;.5;1" calcMode="spline" keySplines=".35 0 .65 1;.35 0 .65 1" dur="2.6s" rotate="auto" repeatCount="indefinite"/></g>
    </svg>`;
  function av(m, size) {
    const st = size ? ` style="width:${size}px;height:${size}px;font-size:${Math.round(size * .4)}px"` : '';
    return m.photo ? `<img class="avatar" src="${m.photo}" alt=""${st}>` : `<div class="avatar"${st}>${esc(m.name[0])}</div>`;
  }
  const chatOf = (id) => (S.chats[id] = S.chats[id] || []);
  const unreadFor = (id, side) => chatOf(id).filter((x) => x.from !== side && !x.read).length;
  const coachUnread = () => S.members.reduce((a, m) => a + unreadFor(m.id, 'coach'), 0);
  function chatSheet(id, side) {
    return () => {
      const m = member(id);
      const msgs = chatOf(id);
      const quick = side === 'coach'
        ? [needsRenew(m) && 'Привет! Абонемент почти закончился — продлеваем? Можно отдать на тренировке.', m.balance < 0 && 'Привет! За тобой ' + Math.abs(m.balance) + ' € за разовые занятия, отдай, пожалуйста, на корте 🙂', 'Давно не виделись! В воскресенье есть места — приходи на игру.'].filter(Boolean)
        : ['Не смогу прийти, отменила запись.', 'Можно индивидуальную тренировку?', 'Отдам деньги на тренировке.'];
      return `<div class="row chat-head">${side === 'coach' ? av(m, 40) : '<div class="avatar coach" style="width:40px;height:40px">М</div>'}<div class="grow"><h2 style="margin:0">${side === 'coach' ? esc(m.name) : 'Маша · тренер'}</h2><div class="meta">переписка в приложении</div></div></div>
        <div class="chat">${msgs.length ? msgs.map((x) => `<div class="msg ${x.from === side ? 'out' : 'in'}">${esc(x.text)}<small>${dmy(new Date(x.at))} ${hm(new Date(x.at))}</small></div>`).join('') : '<div class="meta" style="text-align:center;padding:18px 0">Сообщений пока нет</div>'}</div>
        <div class="quick">${quick.map((q) => `<button class="chip" data-a="chat-quick" data-v="${esc(q)}">${esc(q.length > 38 ? q.slice(0, 36) + '…' : q)}</button>`).join('')}</div>
        <div class="chat-in"><textarea id="chat-text" rows="2" placeholder="Сообщение…"></textarea><button class="btn" data-a="chat-send" data-v="${id}" data-side="${side}" aria-label="Отправить">➤</button></div>
        ${side === 'member' ? `<a class="btn ghost block" href="${MASHA}" target="_blank" rel="noopener">Или написать в Telegram</a>` : ''}
        <button class="btn ghost block" data-a="close">Закрыть</button>`;
    };
  }
  let chatCtx = null;
  function openChat(id, side) {
    chatOf(id).forEach((x) => { if (x.from !== side) x.read = true; });
    chatCtx = { id, side }; save(); openSheet(chatSheet(id, side));
    setTimeout(() => { const c = document.querySelector('.chat'); if (c) c.scrollTop = c.scrollHeight; }, 30);
  }
  function sendChat(id, side, text) {
    text = (text || '').trim(); if (!text) return;
    chatOf(id).push({ from: side, text, at: new Date().toISOString(), read: false });
    save(); render(); renderSheet();
    const c = document.querySelector('.chat'); if (c) c.scrollTop = c.scrollHeight;
    toast(side === 'coach' ? 'Отправлено — ' + member(id).name + ' увидит в приложении.' : 'Отправлено Маше.');
  }
  function seatDots(s) {
    const busy = Math.min(s.cap, taken(s));
    let out = '';
    for (let i = 0; i < s.cap; i++) out += `<i class="seat ${i < busy ? 'on' : ''} ${landing && landing.sid === s.id && landing.idx === i ? 'landing' : ''}"></i>`;
    return `<div class="seats" aria-hidden="true">${out}</div>`;
  }
  const KIND_TAG = { game: ['Игра', 'k-game'], train: ['С тренером', 'k-train'], combo: ['Тренировка + игра', 'k-combo'] };
  function header(extraRight) {
    const unread = S.inbox.filter((n) => !n.read).length + unreadFor(S.me, 'member');
    const tr = S.role === 'trainer';
    return `<header class="top ${tr ? 'trainer' : ''}">
      <div class="brand"><b>BADMINTON</b><span>${tr ? 'РЕЖИМ ТРЕНЕРА' : 'SPACE BRATISLAVA'}</span></div>
      ${extraRight || ''}
      ${tr ? '' : `<button class="icon-btn" data-a="inbox" aria-label="Уведомления">${I.bell}${unread ? `<span class="dot">${unread}</span>` : ''}</button>`}
      ${tr ? '' : HEAD_ART}
      <svg class="swoosh" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 34 C 120 4, 280 4, 400 30" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="2 8" stroke-linecap="round"/></svg>
    </header>`;
  }
  function tabbar(items, cur, action) {
    return `<nav class="tabs" style="--n:${items.length}"><div class="tabs-in">${items.map(([id, label, icon]) =>
      `<button class="tab ${cur === id ? 'on' : ''}" data-a="${action}" data-v="${id}" aria-current="${cur === id ? 'page' : 'false'}">${icon}<span>${label}</span></button>`).join('')}</div></nav>`;
  }

  /* ---------- member ---------- */
  function memberView() {
    const m = me();
    const passPill = m.pass ? `<button class="pill" data-a="tab" data-v="pass">${I.shuttle.replace('<svg', '<svg width="18" height="18" style="color:#B3261E"')}${m.pass.frozen ? 'пауза' : m.pass.left + ' / ' + m.pass.total}</button>` : '';
    let body = '';
    if (S.tab === 'book') body = viewBook();
    if (S.tab === 'pass') body = viewPass();
    if (S.tab === 'news') body = viewNews();
    if (S.tab === 'me') body = viewMe();
    return header(passPill) + `<main>${body}</main>` + tabbar([
      ['book', 'Запись', I.shuttle], ['pass', 'Абонемент', I.ticket], ['news', 'Анонсы', I.news], ['me', 'Кабинет', I.racket]
    ], S.tab, 'tab');
  }

  function installBanner(coach) {
    if ((coach ? S.installHiddenCoach : S.installHidden) || isStandalone()) return '';
    return `<div class="notice blue"><div class="grow"><b>Поставь приложение на телефон</b><br>${coach ? 'Будет иконка на экране — занятия, касса и люди в одно касание.' : 'Будет иконка на экране и напоминания о занятиях.'}</div>
      <div style="display:flex;flex-direction:column;gap:6px"><button class="btn small" data-a="install">Как?</button><button class="btn small ghost" data-a="install-hide" data-v="${coach ? 'coach' : ''}" aria-label="Скрыть">Позже</button></div></div>`;
  }

  function sessionCard(s) {
    const m = me();
    const mine = s.booked.includes(m.id);
    const waiting = s.waitlist.includes(m.id);
    const full = isFull(s);
    const pct = Math.min(100, Math.round(taken(s) / s.cap * 100));
    const left = s.cap - taken(s);
    const h = hoursUntil(s);
    const price = passFits(m, s.kind) ? '1 занятие с абонемента' : PRICES[s.kind] + ' €';
    const myGuests = s.guests.filter((g) => g.by === m.id).length;
    let btn;
    if (mine) btn = `<button class="btn outline block" data-a="cancel" data-id="${s.id}">Отменить запись${h > 0 ? `<small class="btn-sub">${h >= 24 ? 'бесплатно ещё ' + fmtLeft(h - 24) : 'меньше 24 ч — занятие спишется'}</small>` : ''}</button>`;
    else if (waiting) btn = `<button class="btn ghost block" data-a="unwait" data-id="${s.id}">Вы в листе ожидания · выйти</button>`;
    else if (full) btn = `<button class="btn ghost block" data-a="wait" data-id="${s.id}">Мест нет · в лист ожидания</button>`;
    else btn = `<button class="btn lime block" data-a="book" data-id="${s.id}">Записаться</button>`;
    const d = new Date(s.start);
    return `<article class="card session ${mine ? 'mine' : ''}" data-sid="${s.id}">
      <button class="card-head" data-a="session" data-id="${s.id}" aria-label="Подробнее: ${esc(KIND[s.kind])} ${esc(sessTitle(s))}">
        <div class="time">${hm(d)}<small>${DUR[s.kind]}</small></div>
        <div class="grow sess-info">
          <div class="title">${KIND[s.kind]}</div>
          <div class="meta">${s.kind === 'game' ? 'Играем между собой, пары по уровню · ' : esc(s.coach) + ' · '}${price}</div>
        </div>
      </button>
      <div class="row between"><span class="seats-label ${full ? 'none' : left <= 2 ? 'few' : ''}">${full ? 'мест нет' : 'свободно ' + left + ' из ' + s.cap}</span>${mine ? `<span class="tag mine-tag">✓ Вы записаны${myGuests ? ' +' + myGuests : ''}</span>` : ''}</div>
      ${seatDots(s)}
      ${btn}
    </article>`;
  }
  function fmtLeft(h) {
    if (h >= 48) return Math.floor(h / 24) + ' дн. ' + Math.floor(h % 24) + ' ч';
    if (h >= 1) return Math.floor(h) + ' ч';
    return Math.max(1, Math.round(h * 60)) + ' мин';
  }

  function viewBook() {
    const list = upcoming().filter((s) => new Date(s.start) > Date.now()).filter((s) => S.filter === 'all' || (S.filter === 'mine' ? s.booked.includes(S.me) : S.filter === 'train' ? s.kind !== 'game' : s.kind === 'game'));
    let html = installBanner();
    html += `<h1 class="page">Запись</h1>
      <div class="chips">${[['all', 'Все'], ['game', 'Игры'], ['train', 'Тренировки'], ['mine', 'Мои']].map(([id, l]) => `<button class="chip ${S.filter === id ? 'on' : ''}" data-a="filter" data-v="${id}">${l}</button>`).join('')}</div>`;
    let lastDay = '';
    list.forEach((s) => {
      const d = new Date(s.start);
      const key = d.toDateString();
      if (key !== lastDay) {
        lastDay = key;
        const isToday = key === new Date().toDateString();
        const isTom = key === addDays(new Date(), 1).toDateString();
        html += `<div class="section">${isToday ? 'Сегодня' : isTom ? 'Завтра' : DOW_LONG[d.getDay()][0].toUpperCase() + DOW_LONG[d.getDay()].slice(1)}<small>${dmy(d)}</small></div>`;
      }
      html += sessionCard(s);
    });
    if (!list.length) html += emptyState('Здесь пока пусто', S.filter === 'mine' ? 'Вы ещё никуда не записаны.' : 'Новых занятий нет.');
    html += `<button class="place" data-a="place">${I.pin}<span>${PLACE} · как добраться и парковка</span></button>`;
    return html;
  }
  function emptyState(t, sub) {
    return `<div class="empty"><div class="empty-art">${logoSvg(72)}</div><b>${t}</b><br>${sub}</div>`;
  }

  function sessionSheet(id) {
    return () => {
      const s = sess(id); const m = me();
      const mine = s.booked.includes(m.id);
      const d = new Date(s.start);
      const rec = S.recurring.find((r) => r.dow === d.getDay() && r.time === hm(d) && r.kind === s.kind);
      const myGuests = s.guests.filter((g) => g.by === m.id);
      const names = s.booked.map((x) => member(x).name);
      return `<h2>${KIND[s.kind]}</h2>
        <div class="meta">${esc(sessTitle(s))} · ${DUR[s.kind]}${s.kind === 'game' ? ' · без тренера, Маша расставляет по уровню' : ' · тренер ' + esc(s.coach)}</div>
        <div class="card">
          <div class="row between"><span>Цена</span><b>${passFits(m, s.kind) ? '1 занятие с абонемента' : PRICES[s.kind] + ' €'}</b></div>
          <div class="row between"><span>Мест</span><b>${taken(s)} из ${s.cap}</b></div>
          <div class="meta">Идут: ${esc(names.slice(0, 8).join(', ') || 'пока никого из знакомых')}${s.extra ? ' и ещё ' + s.extra : ''}</div>
        </div>
        ${mine ? `
          <div class="card">
            <div class="row between"><div class="grow"><b>Записывать меня каждую неделю</b><div class="meta">${DOW_LONG[d.getDay()]}, ${hm(d)} — место будет держаться за вами</div></div>
            <button class="switch ${rec ? 'on' : ''}" data-a="recurring" data-id="${s.id}" aria-label="Каждую неделю" aria-pressed="${!!rec}"></button></div>
          </div>
          <div class="card">
            <div class="row between"><div class="grow"><b>Привести друга</b><div class="meta">${myGuests.length ? 'Записаны: ' + esc(myGuests.map((g) => g.name).join(', ')) : 'Запишу на своё имя, оплата ' + PRICES[s.kind] + ' € на месте'}</div></div></div>
            <div class="row"><div class="field grow"><label for="guest-name">Имя друга</label><input id="guest-name" placeholder="Например, Петя" autocomplete="off"></div></div>
            <button class="btn light" data-a="guest" data-id="${s.id}" ${isFull(s) ? 'disabled' : ''}>+ Записать друга</button>
          </div>
          <div class="btns"><button class="btn light" data-a="ics" data-id="${s.id}">${I.cal} В календарь</button><button class="btn light" data-a="place">${I.pin} Дорога и парковка</button></div>
          <button class="btn danger block" data-a="cancel" data-id="${s.id}">Отменить запись</button>` :
        isFull(s) ? `<button class="btn ghost block" data-a="wait" data-id="${s.id}">В лист ожидания</button>` : `<button class="btn lime block" data-a="book" data-id="${s.id}">Записаться</button>`}
        <button class="btn light block" data-a="chat" data-v="${S.me}" data-side="member">Вопрос по занятию — написать Маше</button>
        <button class="btn ghost block" data-a="close">Закрыть</button>`;
    };
  }

  function viewPass() {
    const m = me();
    let html = `<h1 class="page">Абонемент</h1>`;
    const pend = S.requests.filter((r) => r.who === m.id);
    if (m.pass) {
      const dl = daysLeft(m.pass.until);
      html += `<div class="card court pass-card">
        <div class="row between"><span style="font-weight:600;opacity:.9">Мой абонемент</span><span style="font-size:12.5px;opacity:.9">${m.pass.frozen ? 'на паузе' : 'до ' + dmy(new Date(m.pass.until))}</span></div>
        <div class="display" style="font-size:21px;font-weight:800">${esc(m.pass.name)}</div>
        <div class="row" style="align-items:baseline;gap:8px"><span class="display" style="font-size:46px;font-weight:800;line-height:1">${m.pass.left}</span><span>из ${m.pass.total} осталось</span></div>
        <div class="shuttles">${Array.from({ length: m.pass.total }, (_, i) => SH(i < m.pass.left)).join('')}</div>
      </div>`;
      if (!m.pass.frozen && (m.pass.left <= 2 || dl <= 7)) html += `<div class="notice amber">${m.pass.left <= 2 ? 'Осталось ' + m.pass.left + ' — пора продлить.' : 'Абонемент закончится через ' + dl + ' дн. Неиспользованные занятия сгорят.'}</div>`;
      html += `<div class="card"><div class="row between"><div class="grow"><b>Пауза абонемента</b><div class="meta">Заболели или уехали — срок замораживается до 30 дней. Снимается сама при записи.</div></div>
        <button class="switch ${m.pass.frozen ? 'on' : ''}" data-a="freeze" aria-label="Пауза абонемента" aria-pressed="${!!m.pass.frozen}"></button></div></div>`;
    } else {
      html += `<div class="card"><b>Абонемента пока нет</b><div class="meta">Разово: игра 10 €, тренировка 15 €. С абонементом дешевле и занятия списываются сами.</div></div>`;
    }
    if (m.balance !== 0) html += balanceNotice(m);
    pend.forEach((r) => { const p = PRODUCTS.find((x) => x.id === r.product); html += `<div class="notice blue"><div class="grow"><b>${esc(p.name)} — ждёт Машу</b><br>Отдайте ${p.price} € наличными на корте, Маша отметит — и абонемент появится здесь.</div></div>`; });
    html += `<div class="section">Купить пакет<small>предложение, Маша поправит</small></div>`;
    html += PRODUCTS.map((p) => {
      const full = p.n * PRICES[p.kind];
      return `<div class="card"><div class="row"><div class="grow"><div class="title">${esc(p.name)}</div><div class="meta">${p.price} € вместо ${full} € · ${p.months} мес.</div></div>
        <button class="btn lime" data-a="buy" data-v="${p.id}" style="min-width:86px">${p.price} €</button></div></div>`;
    }).join('');
    html += `<div class="card"><div class="row"><div class="grow"><div class="title">Индивидуально с Машей</div><div class="meta">Одна — ${PRICES.ind} €/ч, вдвоём — ${PRICES.pair} €/ч. Время договариваем в личке.</div></div></div>
      <button class="btn light block" data-a="chat" data-v="${S.me}" data-side="member">Написать Маше</button></div>`;
    return html;
  }
  function balanceNotice(m) {
    return m.balance < 0 ? `<div class="notice amber"><div class="grow"><b>К оплате Маше: ${Math.abs(m.balance)} €</b><br>Разовые занятия и поздние отмены. Отдайте на корте — Маша отметит.</div></div>`
      : `<div class="notice green"><div class="grow"><b>На счету: ${m.balance} €</b><br>Спишется за следующие разовые занятия.</div></div>`;
  }
  function buySheet(pid) {
    return () => {
      const p = PRODUCTS.find((x) => x.id === pid);
      return `<h2>Абонемент «${esc(p.name)}»</h2>
        <div class="meta">${p.price} € · действует ${p.months} мес. с первой покупки</div>
        <div class="list">
          <button class="opt on" data-a="buy-cash" data-v="${p.id}"><span class="radio"></span><span class="grow"><b>Наличными Маше</b><div class="meta">Отдаёте на корте, она подтверждает в приложении</div></span></button>
          <button class="opt" data-a="buy-card" data-v="${p.id}"><span class="radio"></span><span class="grow"><b>Картой / Apple Pay / Google Pay</b><div class="meta">Сразу, без Маши — появится в полной версии</div></span></button>
        </div>
        <button class="btn lime block" data-a="buy-cash" data-v="${p.id}">Оплачу наличными</button>
        <button class="btn ghost block" data-a="close">Отмена</button>`;
    };
  }

  function viewNews() {
    const t = S.tournament;
    const myReg = t.registered[S.me];
    const seekers = Object.entries(t.registered).filter(([id, r]) => r.seeking && id !== S.me);
    let html = `<h1 class="page">Анонсы</h1>
      <div class="card dark tourney">
        <img class="tourney-img" src="img/tournament.jpg" alt="" loading="lazy" onerror="this.remove()">
        <div class="kicker" style="color:var(--lime)">Турнир</div>
        <div class="display" style="font-size:23px;font-weight:800;line-height:1.2">${esc(t.title)}</div>
        <div style="font-size:14px;line-height:1.5;color:#D3EDE2">${esc(t.date)}${t.fee ? ' · взнос ' + esc(t.fee) : ''} · пары подбираем по уровню. Зарегистрировано: ${Object.keys(t.registered).length}.</div>
        ${myReg ? `<span class="tag green" style="align-self:flex-start">Вы участвуете${myReg.seeking ? ' · ищете пару' : myReg.partner ? ' · пара: ' + esc(member(myReg.partner).name) : ''}</span>` : ''}
        <button class="btn lime" data-a="tourney">${myReg ? 'Изменить регистрацию' : 'Зарегистрироваться'}</button>
        ${seekers.length ? `<div style="font-size:13px;color:#E8DEDC">Ищут пару: ${seekers.map(([id, r]) => esc(member(id).name) + ' (' + esc(r.level.toLowerCase()) + ')').join(', ')}</div>` : ''}
      </div>`;
    html += `<div class="card media-card">
        <div class="row"><div class="grow"><b style="font-size:15.5px">Фото и видео с игр</b><div class="meta">Всё живое — в нашем Telegram: тема «Фото/видео», болталка, обучающие видео.</div></div></div>
        <div class="btns"><a class="btn" href="${TG}" target="_blank" rel="noopener">Telegram</a><a class="btn light" href="${IG}" target="_blank" rel="noopener">Instagram</a></div>
      </div>`;
    const sorted = S.news.slice().sort((a, b) => (b.pinned - a.pinned) || (new Date(b.at) - new Date(a.at)));
    html += sorted.map((n) => `<div class="card"><div class="meta">${n.pinned ? 'Закреплено' : dayLabel(new Date(n.at)) + ' · Маша'}${n.to ? ' · для записанных' : ''}</div><b style="font-size:15.5px">${esc(n.title)}</b><div style="font-size:14px;line-height:1.5;color:#4A3A36">${esc(n.text)}</div></div>`).join('');
    return html;
  }
  function tourneySheet() {
    return () => {
      const t = S.tournament; const r = tCur();
      const seekers = Object.entries(t.registered).filter(([id, x]) => x.seeking && id !== S.me);
      return `<h2>${esc(t.title)}</h2>
        <div class="field"><label>Мой уровень</label><div class="chips wrap">${LEVELS.map((l) => `<button class="chip ${r.level === l ? 'on' : ''}" data-a="t-level" data-v="${l}">${l}</button>`).join('')}</div></div>
        <div class="field"><label>Пара</label>
          <div class="list">
            <button class="opt ${r.seeking ? 'on' : ''}" data-a="t-seek"><span class="radio"></span><span class="grow"><b>Ищу пару</b><div class="meta">Вас увидят другие, Маша поможет подобрать по уровню</div></span></button>
            ${seekers.map(([id, x]) => `<button class="opt ${r.partner === id ? 'on' : ''}" data-a="t-partner" data-v="${id}"><span class="radio"></span><span class="grow"><b>Играть с: ${esc(member(id).name)}</b><div class="meta">${esc(x.level)} · тоже ищет пару</div></span></button>`).join('')}
          </div></div>
        <button class="btn lime block" data-a="t-save">${t.registered[S.me] ? 'Сохранить' : 'Зарегистрироваться'}</button>
        ${t.registered[S.me] ? '<button class="btn danger block" data-a="t-leave">Отменить участие</button>' : ''}
        <button class="btn ghost block" data-a="close">Закрыть</button>`;
    };
  }

  function viewMe() {
    const m = me();
    const mine = upcoming().filter((s) => s.booked.includes(m.id) && new Date(s.start) > Date.now());
    const pays = S.payments.filter((p) => p.who === m.id).sort((a, b) => new Date(b.at) - new Date(a.at));
    let html = `<h1 class="page">Мой кабинет</h1>
      <div class="card"><div class="row">
        <label class="photo-up" aria-label="Загрузить фото">${av(m, 64)}<span class="photo-badge">${m.photo ? 'сменить' : '+ фото'}</span><input type="file" accept="image/*" data-input="photo" hidden></label>
        <div class="grow"><div class="title">${esc(m.name)}</div><div class="meta">Уровень: ${esc(m.level.toLowerCase())}</div></div>
        <button class="btn small light" data-a="level">Уровень</button></div></div>
      <div class="card masha-card"><div class="row"><div class="avatar coach">М</div><div class="grow"><b>Маша · тренер</b><div class="meta">Вопрос, перенос, индивидуальная тренировка</div></div></div>
        ${chatOf(m.id).length ? `<div class="last-msg">${esc(chatOf(m.id)[chatOf(m.id).length - 1].text)}</div>` : ''}
        <button class="btn block" data-a="chat" data-v="${m.id}" data-side="member">Написать Маше${unreadFor(m.id, 'member') ? ` <span class="badge">${unreadFor(m.id, 'member')}</span>` : ''}</button></div>`;
    if (m.balance !== 0) html += balanceNotice(m);
    html += `<div class="section">Мои записи<small>${mine.length}</small></div>`;
    html += mine.length ? `<div class="list">${mine.map((s) => `<button class="li" data-a="session" data-id="${s.id}"><span class="grow"><b>${KIND[s.kind]}</b><div class="meta">${esc(sessTitle(s))}${s.pay[m.id] === 'pass' ? ' · с абонемента' : ' · ' + PRICES[s.kind] + ' €'}</div></span><span class="tag green">Иду</span></button>`).join('')}</div>` : emptyState('Записей нет', 'Загляните во вкладку «Запись».');
    if (S.recurring.length) {
      html += `<div class="section">Постоянная запись</div><div class="list">${S.recurring.map((r, i) => `<div class="li"><span class="grow"><b>${KIND[r.kind]}</b><div class="meta">каждый ${DOW_LONG[r.dow]}, ${r.time}</div></span><button class="btn small danger" data-a="rec-del" data-v="${i}">Убрать</button></div>`).join('')}</div>`;
    }
    html += `<div class="section">Оплаты</div>`;
    html += pays.length ? `<div class="list">${pays.map((p) => `<div class="li"><span class="grow"><b>${esc(p.what)}</b><div class="meta">${dmy(new Date(p.at))} · ${esc(p.method)} · приняла Маша</div></span><b>${p.sum} €</b></div>`).join('')}</div>` : '<div class="sub">Пока оплат нет.</div>';
    html += `<div class="section">Настройки</div>
      <div class="list">
        <div class="li"><span class="grow"><b>Напоминать за 3 часа</b><div class="meta">«Ты идёшь?» с кнопками Иду / Не смогу</div></span><button class="switch ${S.remind ? 'on' : ''}" data-a="remind" aria-label="Напоминания" aria-pressed="${S.remind}"></button></div>
        <a class="li" href="${TG}" target="_blank" rel="noopener" style="color:inherit;text-decoration:none"><span class="grow"><b>Сообщество в Telegram</b><div class="meta">Фото, видео, болталка</div></span>${I.chev}</a>
        <button class="li" data-a="invite"><span class="grow"><b>Позвать друга</b><div class="meta">Первое занятие — ракетка и воланы наши</div></span>${I.chev}</button>
        <button class="li" data-a="install"><span class="grow"><b>Установить на телефон</b><div class="meta">Иконка на экране, как обычное приложение</div></span>${I.chev}</button>
        <button class="li" data-a="rules"><span class="grow"><b>Правила клуба</b><div class="meta">Отмена за 24 часа, что взять с собой</div></span>${I.chev}</button>
        <button class="li" data-a="place"><span class="grow"><b>Как добраться и парковка</b><div class="meta">Бесплатно 2 часа в подземном паркинге NTC</div></span>${I.chev}</button>
      </div>
      <div class="section">Демо</div>
      <div class="btns"><button class="btn light" data-a="role" data-v="trainer">${I.swap} Режим Маши</button><button class="btn ghost" data-a="reset">Сбросить демо</button></div>`;
    return html;
  }

  function inboxSheet() {
    return () => {
      const items = S.inbox;
      return `<h2>Уведомления</h2>
        ${items.length ? `<div class="list">${items.map((n) => {
          const s = n.ask && sess(n.ask);
          const offer = n.offer && sess(n.offer);
          let actions = '';
          if (s && !n.done && s.booked.includes(S.me)) actions = `<div class="btns" style="margin-top:8px"><button class="btn small green" data-a="ask-yes" data-v="${n.id}">Иду</button><button class="btn small danger" data-a="ask-no" data-v="${n.id}">Не смогу</button></div>`;
          if (n.week) actions = `<div class="btns" style="margin-top:8px"><button class="btn small lime" data-a="goto-book">Открыть запись</button></div>`;
          if (offer && !n.done) actions = `<div class="btns" style="margin-top:8px"><button class="btn small green" data-a="offer-yes" data-v="${n.id}">Беру место</button><button class="btn small light" data-a="offer-no" data-v="${n.id}">Не надо</button></div>`;
          return `<div class="li" style="align-items:flex-start;flex-direction:column;gap:2px"><div class="meta">${dayLabel(new Date(n.at))} · ${hm(new Date(n.at))}</div><div style="font-size:14.5px;line-height:1.45;${n.read ? '' : 'font-weight:600'}">${esc(n.text)}</div>${n.doneText ? `<div class="meta">${esc(n.doneText)}</div>` : ''}${actions}</div>`;
        }).join('')}</div>` : emptyState('Тишина', 'Уведомлений пока нет.')}
        <button class="btn ghost block" data-a="close">Закрыть</button>`;
    };
  }

  function rulesSheet() {
    return `<h2>Правила клуба</h2>
      <div class="card"><b>Запись и отмена</b><ol class="steps">
        <li>Записывайтесь на любой день и время, пока есть места.</li>
        <li>Отмена бесплатно — не позже чем за 24 часа до начала.</li>
        <li>Позже — занятие оплачивается: корты бронируются заранее под число записавшихся.</li></ol></div>
      <div class="card"><b>Первый раз у нас?</b><ol class="steps">
        <li>Спортивная одежда и обувь для зала.</li>
        <li>Приходите за 10–15 минут, чтобы переодеться и размяться.</li>
        <li>Ракетку и воланы дадим, если нужно — аренда корта, воланы и ракетка уже в цене.</li></ol></div>
      <div class="card"><b>Главное</b><div class="meta" style="font-size:15px">Вежливость и уважение друг к другу.</div></div>
      <button class="btn ghost block" data-a="close">Понятно</button>`;
  }
  function placeSheet() {
    return () => `<h2>Как добраться и парковка</h2>
      <div class="card">
        <div class="kicker">Где играем</div>
        <div class="title">Národné tenisové centrum (NTC)</div>
        <div class="meta">Príkopova 6, Bratislava</div>
        <a class="btn block" href="${MAP}" target="_blank" rel="noopener">${I.pin} Открыть в картах</a>
      </div>
      <div class="card park-best">
        <div class="row"><span class="park-p">P</span><div class="grow"><div class="title">2 часа бесплатно в подземном паркинге</div><div class="meta">Лучший вариант</div></div></div>
        <ol class="steps">
          <li>Зайдите на рецепцию Národné tenisové centrum.</li>
          <li>Попросите парковочную карту.</li>
          <li>Внесите на неё депозит 5 €.</li>
          <li>На въезде в подземный паркинг NTC приложите карту — 2 часа бесплатно.</li>
        </ol>
        <div class="meta">Подробности — на рецепции NTC.</div>
      </div>
      <div class="card">
        <div class="row"><span class="park-p gray">P</span><div class="grow"><div class="title">На улице вокруг</div><div class="meta">Платная парковка, примерно 1,5–2 € в час</div></div></div>
      </div>
      <div class="notice amber">Во время больших турниров и концертов в NTC подземный паркинг могут закрывать для посетителей — тогда только улица.</div>
      <button class="btn ghost block" data-a="close">Понятно</button>`;
  }

  function installSheet() {
    return () => {
      const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
      return `<h2>Поставить на телефон</h2>
        ${deferredPrompt ? '<button class="btn lime block" data-a="install-now">Установить</button>' : ''}
        <div class="card"><b>iPhone (Safari)</b><div class="meta" style="line-height:1.6">1. Нажмите «Поделиться» (квадрат со стрелкой вверх). Он внизу экрана или вверху слева — зависит от iPhone и настроек Safari.<br>2. В открывшемся меню пролистайте вниз и нажмите «Ещё» / «Показать больше».<br>3. «На экран “Домой”».<br>4. «Добавить» — появится иконка с воланом.</div></div>
        <div class="card"><b>Android (Chrome)</b><div class="meta" style="line-height:1.6">1. Меню ⋮ справа сверху.<br>2. «Установить приложение» или «Добавить на главный экран».</div></div>
        ${ios ? '<div class="sub">Вы на iPhone: откройте эту ссылку именно в Safari.</div>' : ''}
        <button class="btn ghost block" data-a="close">Понятно</button>`;
    };
  }

  /* ---------- trainer ---------- */
  let kassa = { who: null, item: 'g10', method: 'наличными' };
  let peopleFilter = 'all';
  let peopleQuery = '';
  let annTo = 'all';

  function trainerView() {
    let body = '';
    if (S.ttab === 'sessions') body = tSessions();
    if (S.ttab === 'kassa') body = tKassa();
    if (S.ttab === 'people') body = tPeople();
    if (S.ttab === 'more') body = tMore();
    return header(`<button class="pill" data-a="role" data-v="member">${I.swap} Я участник</button>`) + `<main>${body}</main>` + tabbar([
      ['sessions', 'Занятия', I.court], ['kassa', 'Касса', I.wallet], ['people', 'Люди' + (coachUnread() ? ' •' : ''), I.people], ['more', 'Ещё', I.more]
    ], S.ttab, 'ttab');
  }

  function tSessions() {
    const list = upcoming().filter((s) => new Date(s.start) < addDays(new Date(), 7));
    let html = installBanner(true) + `<div class="row between"><h1 class="page">Занятия</h1><button class="btn small" data-a="t-add">+ Занятие</button></div>
      <div class="sub">Нажмите на занятие: список, отметка «пришёл», отмена, сообщение записанным.</div>`;
    let lastDay = '';
    list.forEach((s) => {
      const d = new Date(s.start);
      if (d.toDateString() !== lastDay) { lastDay = d.toDateString(); html += `<div class="section">${d.toDateString() === new Date().toDateString() ? 'Сегодня' : DOW_LONG[d.getDay()][0].toUpperCase() + DOW_LONG[d.getDay()].slice(1)}<small>${dmy(d)}</small></div>`; }
      const pct = Math.min(100, Math.round(taken(s) / s.cap * 100));
      const st = s.closed ? '<span class="tag green">закрыто</span>' : hoursUntil(s) < 0 ? '<span class="tag amber">отметить</span>' : '';
      html += `<button class="card tap" data-a="t-roster" data-id="${s.id}"><div class="row"><div class="grow"><div class="kicker">${hm(d)} · ${DUR[s.kind]}</div><div class="title">${KIND[s.kind]}</div></div>${st}<b>${taken(s)}/${s.cap}</b></div>
        <div class="row"><div class="bar ${isFull(s) ? 'full' : ''}"><i style="width:${pct}%"></i></div>${s.waitlist.length ? `<span class="meta">ждут: ${s.waitlist.length}</span>` : ''}</div></button>`;
    });
    return html;
  }
  const ATT = { none: ['Не отмечен', 'gray'], came: ['Пришёл', 'green'], late: ['Поздняя отмена', 'amber'], noshow: ['Не пришёл', 'red'] };
  function rosterSheet(id) {
    return () => {
      const s = sess(id);
      const rows = s.booked.map((mid) => {
        const m = member(mid); const st = s.att[mid] || 'none';
        const how = s.pay[mid] === 'pass' ? 'по абонементу' : 'разово ' + PRICES[s.kind] + ' €';
        return `<div class="li">${av(m)}<span class="grow"><b>${esc(m.name)}</b><div class="meta">${how}${m.balance < 0 ? ' · долг ' + Math.abs(m.balance) + ' €' : ''}</div></span>
          <button class="att tag ${ATT[st][1]}" data-a="t-att" data-id="${s.id}" data-v="${mid}" ${s.closed ? 'disabled' : ''}>${ATT[st][0]}</button></div>`;
      }).join('');
      const guests = s.guests.map((g) => `<div class="li"><div class="avatar" style="background:#FDEBD3">+</div><span class="grow"><b>${esc(g.name)}</b><div class="meta">гость ${esc(member(g.by).name)}</div></span></div>`).join('');
      return `<h2>${KIND[s.kind]} · ${esc(sessTitle(s))}</h2>
        <div class="meta">${taken(s)} из ${s.cap} мест${s.extra ? ' · ещё ' + s.extra + ' человек в списке (демо)' : ''}${s.waitlist.length ? ' · в ожидании: ' + s.waitlist.map((x) => member(x).name).join(', ') : ''}</div>
        <div class="list">${rows || '<div class="li"><span class="meta">Пока никто не записан</span></div>'}${guests}</div>
        <div class="sub">Нажимайте на статус: Пришёл → Поздняя отмена → Не пришёл.</div>
        ${s.closed ? '<div class="notice green">Занятие закрыто. Посещения записаны.</div>' : `<button class="btn red block" data-a="t-close" data-id="${s.id}">Закрыть занятие</button>`}
        <div class="btns"><button class="btn light" data-a="t-msg" data-id="${s.id}">Написать записанным</button><button class="btn danger" data-a="t-cancel" data-id="${s.id}">Отменить занятие</button></div>
        <button class="btn ghost block" data-a="close">Закрыть</button>`;
    };
  }

  function tKassa() {
    const todayStr = new Date().toDateString();
    const todays = S.payments.filter((p) => new Date(p.at).toDateString() === todayStr);
    const cash = todays.filter((p) => p.method === 'наличными').reduce((a, p) => a + p.sum, 0);
    const other = todays.filter((p) => p.method !== 'наличными').reduce((a, p) => a + p.sum, 0);
    const who = kassa.who ? member(kassa.who) : null;
    const items = [];
    if (who && who.balance < 0) items.push({ id: 'debt', name: 'Погасить долг', note: 'разовые и поздние отмены', price: -who.balance });
    SINGLES.forEach((x) => items.push({ id: x.id, name: x.name, note: 'спишется с баланса за запись', price: x.price }));
    PRODUCTS.forEach((p) => items.push({ id: p.id, name: 'Абонемент «' + p.name + '»', note: p.months + ' мес. · предложение', price: p.price }));
    if (!items.find((x) => x.id === kassa.item)) kassa.item = items[0].id;
    const it = items.find((x) => x.id === kassa.item);
    let html = `<h1 class="page">Касса</h1>
      <div class="grid2"><div class="stat"><span>Наличные сегодня</span><b>${cash} €</b></div><div class="stat"><span>Карта и перевод</span><b>${other} €</b></div></div>`;
    const reqs = S.requests;
    if (reqs.length) {
      html += `<div class="section">Ждут подтверждения<small>${reqs.length}</small></div><div class="list">${reqs.map((r) => {
        const p = PRODUCTS.find((x) => x.id === r.product);
        return `<div class="li">${av(member(r.who))}<span class="grow"><b>${esc(member(r.who).name)}</b><div class="meta">«${esc(p.name)}» · ${p.price} € наличными</div></span><button class="btn small green" data-a="k-confirm" data-v="${r.id}">Получила</button></div>`;
      }).join('')}</div>`;
    }
    html += `<div class="section">Принять оплату</div>
      <div class="field"><label>1 · Кто платит</label><div class="chips wrap">${S.members.map((m) => `<button class="chip ${kassa.who === m.id ? 'on' : ''}" data-a="k-who" data-v="${m.id}">${esc(m.name)}</button>`).join('')}</div></div>
      ${who ? `<div class="card" style="padding:10px 12px"><div class="meta" style="color:#4A3A36">${who.pass ? 'Абонемент «' + esc(who.pass.name) + '»: ' + who.pass.left + ' из ' + who.pass.total + ', до ' + dmy(new Date(who.pass.until)) : 'Абонемента нет'}${who.balance < 0 ? ' · долг ' + Math.abs(who.balance) + ' €' : who.balance > 0 ? ' · на счету ' + who.balance + ' €' : ''}</div></div>` : ''}
      <div class="field"><label>2 · За что</label><div class="list">${items.map((x) => `<button class="opt ${x.id === kassa.item ? 'on' : ''}" data-a="k-item" data-v="${x.id}"><span class="radio"></span><span class="grow"><b>${esc(x.name)}</b><div class="meta">${esc(x.note)}</div></span><b>${x.price} €</b></button>`).join('')}</div></div>
      <div class="field"><label>3 · Как</label><div class="grid3">${['наличными', 'картой', 'переводом'].map((x) => `<button class="chip ${kassa.method === x ? 'on' : ''}" data-a="k-method" data-v="${x}" style="width:100%">${{ 'наличными': 'Наличные', 'картой': 'Карта', 'переводом': 'Перевод' }[x]}</button>`).join('')}</div></div>
      <button class="btn red block" data-a="k-save" ${who ? '' : 'disabled'}>${who ? 'Записать ' + it.price + ' € ' + kassa.method : 'Выберите, кто платит'}</button>`;
    html += `<div class="section">Сегодня</div>`;
    html += todays.length ? `<div class="list">${todays.slice().reverse().map((p) => `<div class="li"><span class="grow"><b>${esc(member(p.who).name)}</b><div class="meta">${esc(p.what)} · ${esc(p.method)}</div></span><b>${p.sum} €</b></div>`).join('')}</div>
      <div class="notice green">Сверка: наличными на руках должно быть ${cash} €.</div>` : '<div class="sub">Сегодня оплат ещё не было.</div>';
    return html;
  }

  function tPeople() {
    const q = peopleQuery.trim().toLowerCase();
    let list = S.members.filter((m) => !q || m.name.toLowerCase().includes(q));
    if (peopleFilter === 'renew') list = list.filter(needsRenew);
    if (peopleFilter === 'debt') list = list.filter((m) => m.balance < 0);
    if (peopleFilter === 'msg') list = list.filter((m) => unreadFor(m.id, 'coach'));
    if (peopleFilter === 'gone') list = list.filter((m) => m.last != null && m.last > 21);
    const cnt = { renew: S.members.filter(needsRenew).length, debt: S.members.filter((m) => m.balance < 0).length, gone: S.members.filter((m) => m.last != null && m.last > 21).length };
    let html = `<h1 class="page">Люди</h1>
      <div class="field"><label for="pq" class="sr">Поиск</label><input id="pq" data-input="pq" placeholder="Поиск по имени" value="${esc(peopleQuery)}"></div>
      <div class="chips">${[['all', 'Все ' + S.members.length], ...(coachUnread() ? [['msg', '💬 Новые сообщения ' + coachUnread()]] : []), ['renew', 'Пора продлить ' + cnt.renew], ['debt', 'Долги ' + cnt.debt], ['gone', 'Давно не были ' + cnt.gone]].map(([id, l]) => `<button class="chip ${peopleFilter === id ? 'on' : ''}" data-a="p-filter" data-v="${id}">${l}</button>`).join('')}</div>`;
    html += `<div class="list">${list.map((m) => {
      const tags = [];
      if (m.isNew) tags.push('<span class="tag blue">новичок</span>');
      if (needsRenew(m)) tags.push('<span class="tag amber">продлить</span>');
      if (m.balance < 0) tags.push(`<span class="tag red">${Math.abs(m.balance)} €</span>`);
      if (m.last != null && m.last > 21) tags.push('<span class="tag gray">' + m.last + ' дн.</span>');
      if (unreadFor(m.id, 'coach')) tags.unshift(`<span class="tag mine-tag">💬 ${unreadFor(m.id, 'coach')}</span>`);
      return `<button class="li" data-a="p-open" data-v="${m.id}">${av(m)}<span class="grow"><b>${esc(m.name)}</b><div class="meta">${m.pass ? esc(m.pass.name) + ': ' + m.pass.left + '/' + m.pass.total : 'без абонемента'} · ${esc(m.level.toLowerCase())}</div></span><span style="display:flex;gap:4px;flex-wrap:wrap;justify-content:flex-end">${tags.join('')}</span></button>`;
    }).join('') || '<div class="li"><span class="meta">Никого не нашлось</span></div>'}</div>`;
    return html;
  }
  function personSheet(id) {
    return () => {
      const m = member(id);
      return `<h2>${esc(m.name)}</h2>
        <div class="meta">${esc(m.level)} · ${m.last == null ? 'ещё не был(а)' : 'последний раз ' + m.last + ' дн. назад'}</div>
        <div class="card">
          <div class="row between"><span>Абонемент</span><b>${m.pass ? esc(m.pass.name) : '—'}</b></div>
          ${m.pass ? `<div class="row between"><span>Осталось</span><b>${m.pass.left} из ${m.pass.total}</b></div><div class="row between"><span>Действует до</span><b>${dmy(new Date(m.pass.until))}${m.pass.frozen ? ' · пауза' : ''}</b></div>` : ''}
          <div class="row between"><span>Баланс</span><b style="color:${m.balance < 0 ? '#B3261E' : 'inherit'}">${eur(m.balance)}</b></div>
        </div>
        <div class="btns">
          <button class="btn" data-a="p-pay" data-v="${m.id}">Принять оплату</button>
          <button class="btn light" data-a="chat" data-v="${m.id}" data-side="coach">Написать${unreadFor(m.id, 'coach') ? ` <span class="badge">${unreadFor(m.id, 'coach')}</span>` : ''}</button>
        </div>
        <div class="btns">
          ${needsRenew(m) ? `<button class="btn light" data-a="p-ping" data-v="renew" data-id="${m.id}">Напомнить продлить</button>` : ''}
          ${m.last != null && m.last > 21 ? `<button class="btn light" data-a="p-ping" data-v="back" data-id="${m.id}">Позвать на игру</button>` : ''}
          ${m.balance < 0 ? `<button class="btn light" data-a="p-ping" data-v="debt" data-id="${m.id}">Напомнить про долг</button>` : ''}
        </div>
        <button class="btn ghost block" data-a="close">Закрыть</button>`;
    };
  }

  let priceDraft = null;
  function pricesSheet() {
    if (!priceDraft) priceDraft = { game: PRICES.game, train: PRICES.train, ind: PRICES.ind, pair: PRICES.pair, products: PRODUCTS.map((p) => ({ id: p.id, kind: p.kind, n: p.n, price: p.price, months: p.months })) };
    const d = priceDraft;
    const num = (k, v, i, label) => `<label class="pf"><span>${label}</span><input type="number" inputmode="decimal" min="0" value="${v}" data-input="price" data-k="${k}" data-i="${i}"></label>`;
    return `<h2>Цены</h2>
      <div class="sub">Меняются сразу у всех: в записи, кассе и абонементах. Уже купленные абонементы не меняются.</div>
      <div class="section">Разовые занятия, € за час</div>
      <div class="card"><div class="pf-row">${num('game', d.game, -1, 'Игра')}${num('train', d.train, -1, 'Тренировка')}</div>
        <div class="pf-row">${num('ind', d.ind, -1, 'Индивидуально')}${num('pair', d.pair, -1, 'Вдвоём с тренером')}</div></div>
      <div class="section">Абонементы</div>
      ${d.products.map((p, i) => {
        const full = p.n * (p.kind === 'game' ? d.game : d.train);
        const save = full ? Math.round((1 - p.price / full) * 100) : 0;
        return `<div class="card">
          <div class="row between"><b>${plural(+p.n || 0, p.kind)}</b><button class="btn small ghost" data-a="price-del" data-v="${i}">Убрать</button></div>
          <div class="pf-row">${num('n', p.n, i, 'Занятий')}${num('price', p.price, i, 'Цена, €')}${num('months', p.months, i, 'Срок, мес.')}</div>
          <div class="meta">${(p.price / (p.n || 1)).toFixed(2).replace('.', ',')} € за занятие · ${save > 0 ? 'скидка ' + save + ' %' : 'без скидки'} к разовой цене</div></div>`;
      }).join('')}
      <div class="btns"><button class="btn light" data-a="price-add" data-v="game">+ Абонемент на игры</button><button class="btn light" data-a="price-add" data-v="train">+ На тренировки</button></div>
      <button class="btn lime block" data-a="price-save">Сохранить цены</button>
      <button class="btn ghost block" data-a="price-cancel">Отмена</button>`;
  }
  function tMore() {
    const month = S.payments.filter((p) => new Date(p.at).getMonth() === new Date().getMonth());
    const revenue = month.reduce((a, p) => a + p.sum, 0);
    const passesSold = month.filter((p) => p.what.startsWith('Абонемент')).length;
    const week = upcoming().filter((s) => new Date(s.start) < addDays(new Date(), 7));
    const fill = week.length ? Math.round(week.reduce((a, s) => a + taken(s) / s.cap, 0) / week.length * 100) : 0;
    return `<h1 class="page">Ещё</h1>
      <div class="section">Сводка</div>
      <div class="grid2">
        <div class="stat"><span>Выручка за месяц</span><b>${revenue} €</b></div>
        <div class="stat"><span>Абонементов продано</span><b>${passesSold}</b></div>
        <div class="stat"><span>Заполненность недели</span><b>${fill}%</b></div>
        <div class="stat"><span>Долги участников</span><b>${-S.members.reduce((a, m) => a + Math.min(0, m.balance), 0)} €</b></div>
      </div>
      <div class="section">Объявление</div>
      <div class="card">
        <div class="field"><label for="ann-title">Заголовок</label><input id="ann-title" placeholder="Например: сегодня корт 3"></div>
        <div class="field"><label for="ann-text">Текст</label><textarea id="ann-text" placeholder="Что важно знать"></textarea></div>
        <div class="field"><label>Кому</label><div class="chips wrap"><button class="chip ${annTo === 'all' ? 'on' : ''}" data-a="ann-to" data-v="all">Всем</button><button class="chip ${annTo === 'renew' ? 'on' : ''}" data-a="ann-to" data-v="renew">Кому пора продлить</button><button class="chip ${annTo === 'new' ? 'on' : ''}" data-a="ann-to" data-v="new">Новичкам</button></div></div>
        <button class="btn red" data-a="ann-send">Отправить</button>
      </div>
      <div class="section">Шаблон недели</div>
      <div class="sub">Расписание повторяется само каждую неделю. Меняйте только исключения.</div>
      <div class="list">${S.template.map((t) => `<div class="li"><span class="grow"><b>${DOW_LONG[t.dow][0].toUpperCase() + DOW_LONG[t.dow].slice(1)}, ${t.time}</b><div class="meta">${KIND[t.kind]} · ${t.cap} мест</div></span><button class="switch ${t.on ? 'on' : ''}" data-a="tpl" data-v="${t.id}" aria-label="Включить" aria-pressed="${t.on}"></button></div>`).join('')}</div>
      <button class="btn block" data-a="tpl-publish">Открыть запись на следующую неделю</button><div class="sub">Всем участникам придёт уведомление «Запись открыта» — и тем, у кого абонемент: им тоже нужно выбрать занятия.</div>
      <div class="section">Цены</div>
      <div class="list"><button class="li" data-a="prices"><span class="grow"><b>Цены на занятия и абонементы</b><div class="meta">Игра ${PRICES.game} € · тренировка ${PRICES.train} € · абонементов: ${PRODUCTS.length}</div></span>${I.chev}</button></div>
      <div class="section">Приложение</div>
      <div class="list"><button class="li" data-a="install"><span class="grow"><b>Установить на телефон</b><div class="meta">Иконка на экране, как обычное приложение</div></span>${I.chev}</button></div>
      <div class="section">Демо</div>
      <div class="btns"><button class="btn light" data-a="role" data-v="member">${I.swap} Режим участника</button><button class="btn ghost" data-a="reset">Сбросить демо</button></div>`;
  }
  function addSheet() {
    return () => {
      const days = Array.from({ length: 7 }, (_, i) => addDays(startOfDay(new Date()), i));
      return `<h2>Новое занятие</h2>
        <div class="field"><label for="na-day">День</label><select id="na-day">${days.map((d, i) => `<option value="${i}">${dayLabel(d)}</option>`).join('')}</select></div>
        <div class="field"><label for="na-time">Время</label><input id="na-time" type="time" value="18:00"></div>
        <div class="field"><label for="na-kind">Формат</label><select id="na-kind"><option value="game">Игра · 10 €</option><option value="train">Тренировка · 15 €</option></select></div>
        <div class="field"><label for="na-cap">Мест</label><input id="na-cap" type="number" min="2" max="40" value="12"></div>
        <button class="btn red block" data-a="t-add-save">Добавить в расписание</button>
        <button class="btn ghost block" data-a="close">Отмена</button>`;
    };
  }
  function msgSheet(id) {
    return () => `<h2>Сообщение записанным</h2><div class="meta">${esc(KIND[sess(id).kind])} · ${esc(sessTitle(sess(id)))}</div>
      <div class="field"><label for="msg-text">Текст</label><textarea id="msg-text">Сегодня играем на корте 3, не на 2.</textarea></div>
      <button class="btn red block" data-a="t-msg-send" data-id="${id}">Отправить</button><button class="btn ghost block" data-a="close">Отмена</button>`;
  }

  /* ---------- actions ---------- */
  const A = {
    'close': closeSheet,
    'close-bg': (el, ev) => { if (ev.target === el) closeSheet(); },
    'role': (el) => { S.role = el.dataset.v; closeSheet(); window.scrollTo(0, 0); },
    'reset': () => { if (confirm('Сбросить демо-данные?')) { const r = S.role; S = seed(); S.role = r; applyPrices(); closeSheet(); toast('Демо сброшено'); } },
    'tab': (el) => { S.tab = el.dataset.v; window.scrollTo(0, 0); },
    'ttab': (el) => { S.ttab = el.dataset.v; window.scrollTo(0, 0); },
    'filter': (el) => { S.filter = el.dataset.v; },
    'session': (el) => openSheet(sessionSheet(el.dataset.id)),
    'book': (el) => {
      const s = sess(el.dataset.id);
      if (isFull(s)) return A.wait(el);
      const idx = Math.min(s.cap - 1, taken(s));
      const btnRect = el;
      const how = book(s, S.me);
      if (!sheetFn) { const y = window.scrollY; render(); window.scrollTo(0, y); flyToSeat(document.querySelector(`[data-sid="${s.id}"] [data-a=cancel]`) || btnRect, s.id, idx); }
      else flyShuttle();
      toast(how === 'pass' ? 'Готово! Списано 1 занятие, осталось ' + me().pass.left + '.' : 'Готово! ' + PRICES[s.kind] + ' € — наличными Маше на корте.');
      if (sheetFn) openSheet(sessionSheet(s.id));
    },
    'cancel': (el) => {
      const s = sess(el.dataset.id);
      const late = hoursUntil(s) < 24;
      if (late && !confirm('До начала меньше 24 часов. Корт уже оплачен — занятие спишется. Всё равно отменить?')) return;
      const r = unbook(s, S.me);
      s.guests = s.guests.filter((g) => g.by !== S.me);
      if (s.waitlist.length) offerSpot(s);
      closeSheet();
      toast(r.late ? 'Запись отменена. Занятие списано (меньше 24 ч).' : 'Запись отменена' + (r.how === 'pass' ? ', занятие вернулось на абонемент.' : ', 15 € не спишутся.'.replace('15', PRICES[s.kind])));
    },
    'wait': (el) => {
      const s = sess(el.dataset.id);
      if (!s.waitlist.includes(S.me)) s.waitlist.push(S.me);
      toast('Вы в листе ожидания. Как только место освободится — пришлём уведомление.');
      closeSheet();
      // demo: someone cancels a few seconds later
      setTimeout(() => {
        const x = sess(s.id);
        if (x && x.waitlist.includes(S.me) && x.extra > 0) { x.extra -= 1; offerSpot(x); save(); render(); toast('Освободилось место! Смотрите уведомления.'); }
      }, 6000);
    },
    'unwait': (el) => { const s = sess(el.dataset.id); s.waitlist = s.waitlist.filter((x) => x !== S.me); toast('Вы вышли из листа ожидания.'); },
    'recurring': (el) => {
      const s = sess(el.dataset.id); const d = new Date(s.start);
      const i = S.recurring.findIndex((r) => r.dow === d.getDay() && r.time === hm(d) && r.kind === s.kind);
      if (i >= 0) { S.recurring.splice(i, 1); toast('Постоянная запись выключена.'); }
      else {
        S.recurring.push({ dow: d.getDay(), time: hm(d), kind: s.kind });
        let n = 0;
        S.sessions.forEach((x) => { const xd = new Date(x.start); if (x !== s && xd > d && xd.getDay() === d.getDay() && hm(xd) === hm(d) && x.kind === s.kind && !x.booked.includes(S.me) && !isFull(x)) { book(x, S.me, { quiet: true }); n++; } });
        toast('Теперь вы записаны на каждый ' + DOW_LONG[d.getDay()] + ' в ' + hm(d) + (n ? '. Уже добавлено: ' + n + '.' : '.'));
      }
    },
    'rec-del': (el) => { S.recurring.splice(+el.dataset.v, 1); toast('Постоянная запись убрана.'); },
    'guest': (el) => {
      const s = sess(el.dataset.id); const inp = $('#guest-name'); const name = inp && inp.value.trim();
      if (!name) { toast('Напишите имя друга.'); return; }
      if (isFull(s)) { toast('Мест уже нет.'); return; }
      s.guests.push({ by: S.me, name }); me().balance -= PRICES[s.kind];
      toast(name + ' записан(а). ' + PRICES[s.kind] + ' € — на месте.');
    },
    'ics': (el) => {
      const s = sess(el.dataset.id); const d = new Date(s.start);
      const end = new Date(d.getTime() + (s.kind === 'combo' ? 90 : 60) * 6e4);
      const f = (x) => x.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
      const ics = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Badminton Space Bratislava//RU', 'BEGIN:VEVENT', 'UID:' + s.id + '@bsb', 'DTSTAMP:' + f(new Date()), 'DTSTART:' + f(d), 'DTEND:' + f(end), 'SUMMARY:Бадминтон — ' + KIND[s.kind], 'LOCATION:' + PLACE, 'BEGIN:VALARM', 'TRIGGER:-PT3H', 'ACTION:DISPLAY', 'DESCRIPTION:Бадминтон', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
      const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([ics], { type: 'text/calendar' })); a.download = 'badminton.ics'; a.click();
    },
    'buy': (el) => openSheet(buySheet(el.dataset.v)),
    'buy-cash': (el) => {
      S.requests = S.requests.filter((r) => r.who !== S.me);
      S.requests.push({ id: uid(), who: S.me, product: el.dataset.v, at: new Date().toISOString() });
      closeSheet(); toast('Маша увидит заявку. Отдайте деньги на корте — она нажмёт «Получила».');
    },
    'buy-card': () => toast('Оплата картой появится в полной версии. Пока — наличными Маше.'),
    'freeze': () => { const p = me().pass; p.frozen = !p.frozen; if (p.frozen) { p.until = addDays(new Date(p.until), 14).toISOString(); toast('Абонемент на паузе. Срок продлён на время паузы.'); } else toast('Пауза снята.'); },
    'tourney': () => { delete S.tournament.draft; openSheet(tourneySheet()); },
    't-level': (el) => { S.tournament.draft = Object.assign({}, tCur(), { level: el.dataset.v }); },
    't-seek': () => { S.tournament.draft = Object.assign({}, tCur(), { seeking: true, partner: null }); },
    't-partner': (el) => { S.tournament.draft = Object.assign({}, tCur(), { seeking: false, partner: el.dataset.v }); },
    't-save': () => {
      const t = S.tournament; const r = tCur(); delete t.draft;
      t.registered[S.me] = r;
      if (r.partner && t.registered[r.partner]) { t.registered[r.partner].seeking = false; t.registered[r.partner].partner = S.me; }
      closeSheet(); toast(r.partner ? 'Ваша пара: ' + member(r.partner).name + '!' : 'Вы зарегистрированы и ищете пару.');
    },
    't-leave': () => { const t = S.tournament; const r = t.registered[S.me]; if (r && r.partner && t.registered[r.partner]) { t.registered[r.partner].partner = null; t.registered[r.partner].seeking = true; } delete t.registered[S.me]; closeSheet(); toast('Участие отменено.'); },
    'inbox': () => { openSheet(inboxSheet()); S.inbox.forEach((n) => { n.read = true; }); save(); },
    'ask-yes': (el) => { const n = S.inbox.find((x) => x.id === el.dataset.v); n.done = true; n.doneText = 'Вы ответили: иду'; toast('Отлично, ждём!'); },
    'ask-no': (el) => { const n = S.inbox.find((x) => x.id === el.dataset.v); const s = sess(n.ask); const r = unbook(s, S.me); if (s.waitlist.length) offerSpot(s); n.done = true; n.doneText = r.late ? 'Отменено, занятие списано (меньше 24 ч)' : 'Отменено, без списания'; toast('Запись отменена. Место отдадим тем, кто ждёт.'); },
    'offer-yes': (el) => { const n = S.inbox.find((x) => x.id === el.dataset.v); const s = sess(n.offer); n.done = true; if (isFull(s)) { n.doneText = 'Место уже заняли'; toast('Увы, место уже заняли.'); return; } book(s, S.me); n.doneText = 'Вы записаны'; flyShuttle(); toast('Место ваше!'); },
    'offer-no': (el) => { const n = S.inbox.find((x) => x.id === el.dataset.v); const s = sess(n.offer); s.waitlist = s.waitlist.filter((x) => x !== S.me); n.done = true; n.doneText = 'Вы отказались'; },
    'remind': () => { S.remind = !S.remind; if (S.remind && 'Notification' in window && Notification.permission === 'default') Notification.requestPermission(); },
    'level': () => { const m = me(); m.level = LEVELS[(LEVELS.indexOf(m.level) + 1) % LEVELS.length]; },
    'invite': async () => {
      const data = { title: 'Badminton Space Bratislava', text: 'Пойдём на бадминтон! Ракетку и воланы дадут.', url: location.href };
      try { if (navigator.share) await navigator.share(data); else { await navigator.clipboard.writeText(data.text + ' ' + data.url); toast('Ссылка скопирована.'); } } catch (e) { /* cancelled */ }
    },
    'place': () => openSheet(placeSheet()),
    'rules': () => openSheet(rulesSheet),
    'install': () => openSheet(installSheet()),
    'install-now': async () => { if (deferredPrompt) { deferredPrompt.prompt(); await deferredPrompt.userChoice; deferredPrompt = null; closeSheet(); } },
    'install-hide': (el) => { if (el.dataset.v === 'coach') S.installHiddenCoach = true; else S.installHidden = true; },

    // trainer
    't-roster': (el) => openSheet(rosterSheet(el.dataset.id)),
    't-att': (el) => { const s = sess(el.dataset.id); const order = ['none', 'came', 'late', 'noshow']; const cur = s.att[el.dataset.v] || 'none'; s.att[el.dataset.v] = order[(order.indexOf(cur) + 1) % order.length]; },
    't-close': (el) => {
      const s = sess(el.dataset.id); let came = 0;
      s.booked.forEach((id) => { if (s.att[id] === 'came') { member(id).last = 0; came++; } });
      s.closed = true; toast('Занятие закрыто: пришли ' + came + ' из ' + s.booked.length + '.');
    },
    't-cancel': (el) => {
      const s = sess(el.dataset.id);
      if (!confirm('Отменить занятие? Всем записанным придёт сообщение, абонементы и деньги вернутся.')) return;
      s.booked.slice().forEach((id) => { const m = member(id); if (s.pay[id] === 'pass' && m.pass) m.pass.left = Math.min(m.pass.total, m.pass.left + 1); if (s.pay[id] === 'single') m.balance += PRICES[s.kind]; if (id === S.me) notify('Маша отменила занятие ' + sessTitle(s) + '. Занятие вернулось вам.'); });
      s.cancelled = true; closeSheet(); toast('Занятие отменено, записанным отправлено сообщение.');
    },
    't-msg': (el) => openSheet(msgSheet(el.dataset.id)),
    't-msg-send': (el) => { const s = sess(el.dataset.id); const text = ($('#msg-text').value || '').trim(); if (!text) return; if (s.booked.includes(S.me)) notify('Маша · ' + KIND[s.kind] + ' ' + sessTitle(s) + ': ' + text); closeSheet(); toast('Отправлено ' + s.booked.length + ' записанным.'); },
    't-add': () => openSheet(addSheet()),
    't-add-save': () => {
      const day = addDays(startOfDay(new Date()), +$('#na-day').value); const [h, mi] = ($('#na-time').value || '18:00').split(':').map(Number); day.setHours(h, mi, 0, 0);
      const kind = $('#na-kind').value; const cap = Math.max(2, Math.min(40, +$('#na-cap').value || 12));
      S.sessions.push({ id: uid(), start: day.toISOString(), kind, cap, coach: kind === 'game' ? 'Групповая игра' : 'Маша и Андрей', booked: [], pay: {}, guests: [], waitlist: [], extra: 0, att: {}, closed: false, cancelled: false });
      closeSheet(); toast('Занятие добавлено — участники уже видят его.');
    },
    'k-who': (el) => { kassa.who = el.dataset.v; },
    'k-item': (el) => { kassa.item = el.dataset.v; },
    'k-method': (el) => { kassa.method = el.dataset.v; },
    'k-save': () => {
      const m = member(kassa.who); if (!m) return;
      const prod = PRODUCTS.find((p) => p.id === kassa.item);
      let what, sum;
      if (prod) { activatePass(m, prod); what = 'Абонемент «' + prod.name + '»'; sum = prod.price; S.requests = S.requests.filter((r) => r.who !== m.id); }
      else if (kassa.item === 'debt') { sum = -m.balance; m.balance = 0; what = 'Погашение долга'; }
      else { const s = SINGLES.find((x) => x.id === kassa.item); sum = s.price; m.balance += sum; what = s.name; }
      S.payments.push({ id: uid(), who: m.id, what, sum, method: kassa.method, at: new Date().toISOString() });
      if (m.id === S.me) notify('Маша приняла ' + sum + ' € ' + kassa.method + ' — ' + what + '.');
      toast('Записано. ' + m.name + ' видит у себя: «' + what + ', ' + sum + ' € ' + kassa.method + '».');
      kassa.who = null;
    },
    'k-confirm': (el) => {
      const r = S.requests.find((x) => x.id === el.dataset.v); const p = PRODUCTS.find((x) => x.id === r.product); const m = member(r.who);
      activatePass(m, p);
      S.payments.push({ id: uid(), who: m.id, what: 'Абонемент «' + p.name + '»', sum: p.price, method: 'наличными', at: new Date().toISOString() });
      S.requests = S.requests.filter((x) => x.id !== r.id);
      if (m.id === S.me) notify('Маша подтвердила оплату: абонемент «' + p.name + '» активен.');
      toast(m.name + ': абонемент «' + p.name + '» активирован.');
    },
    'p-filter': (el) => { peopleFilter = el.dataset.v; },
    'p-open': (el) => openSheet(personSheet(el.dataset.v)),
    'p-pay': (el) => { kassa.who = el.dataset.v; S.ttab = 'kassa'; closeSheet(); window.scrollTo(0, 0); },
    'p-ping': (el) => {
      const m = member(el.dataset.id);
      const text = { renew: 'Привет! Абонемент почти закончился — продлеваем? Можно отдать на тренировке.', back: 'Давно не виделись! В воскресенье есть места — приходи на игру.', debt: 'Привет! За тобой ' + Math.abs(m.balance) + ' € за разовые занятия, отдай, пожалуйста, на корте 🙂' }[el.dataset.v];
      chatOf(m.id).push({ from: 'coach', text, at: new Date().toISOString(), read: false }); save();
      openChat(m.id, 'coach'); toast('Напоминание отправлено — ' + m.name + ' увидит его в приложении.');
    },
    'chat': (el) => openChat(el.dataset.v, el.dataset.side),
    'chat-send': (el) => { const t = $('#chat-text'); sendChat(el.dataset.v, el.dataset.side, t.value); },
    'chat-quick': (el) => { const t = $('#chat-text'); t.value = el.dataset.v; t.focus(); },
    'ann-to': (el) => { annTo = el.dataset.v; keepAnn(); },
    'ann-send': () => {
      const title = $('#ann-title').value.trim(); const text = $('#ann-text').value.trim();
      if (!title) { toast('Добавьте заголовок.'); return; }
      S.news.push({ id: uid(), at: new Date().toISOString(), title, text, pinned: false });
      notify('Маша: ' + title);
      const who = { all: 'всем ' + S.members.length, renew: 'тем, кому пора продлить', new: 'новичкам' }[annTo];
      $('#ann-title').value = ''; $('#ann-text').value = ''; toast('Отправлено ' + who + '. Появилось в «Анонсах».');
    },
    'tpl': (el) => { const t = S.template.find((x) => x.id === el.dataset.v); t.on = !t.on; },
    'tpl-publish': () => {
      const n = S.template.filter((t) => t.on).length;
      const from = addDays(startOfDay(new Date()), 7 - ((new Date().getDay() + 6) % 7));
      const m = me();
      notify('Открыта запись на неделю с ' + dmy(from) + ': ' + n + ' занятий.' + (m.pass ? ' По абонементу тоже выберите, куда идёте, — занятие спишется при записи.' : ' Записывайтесь, пока есть места.'), { week: true });
      toast('Неделя с ' + dmy(from) + ' опубликована. Уведомление ушло всем участникам: ' + S.members.length + '.');
    },
    'prices': () => { priceDraft = null; openSheet(pricesSheet); },
    'price-add': (el) => { priceDraft.products.push({ id: 'p' + uid(), kind: el.dataset.v, n: 5, price: 5 * (el.dataset.v === 'game' ? priceDraft.game : priceDraft.train), months: 2 }); },
    'price-del': (el) => { priceDraft.products.splice(+el.dataset.v, 1); },
    'price-cancel': () => { priceDraft = null; closeSheet(); },
    'price-save': () => {
      const d = priceDraft, pos = (v) => Math.max(0, Number(v) || 0);
      S.prices = { game: pos(d.game), train: pos(d.train), ind: pos(d.ind), pair: pos(d.pair) };
      S.products = d.products.filter((p) => pos(p.n) > 0 && pos(p.price) > 0).map((p) => ({ id: p.id, kind: p.kind, n: Math.round(pos(p.n)), price: pos(p.price), months: Math.max(1, Math.round(pos(p.months))) }));
      applyPrices(); priceDraft = null; closeSheet(); toast('Цены сохранены — участники видят новые.');
    },
    'goto-book': () => { S.role = 'member'; S.tab = 'book'; closeSheet(); window.scrollTo(0, 0); },
  };

  let annDraft = null;
  function keepAnn() { const t = $('#ann-title'); const x = $('#ann-text'); if (t) annDraft = { t: t.value, x: x.value }; }
  function restoreAnn() { if (annDraft && $('#ann-title')) { $('#ann-title').value = annDraft.t; $('#ann-text').value = annDraft.x; } }
  function tCur() { const t = S.tournament; return t.draft || t.registered[S.me] || { level: me().level, seeking: true }; }
  function tourneyDraftApply_unused() { /* re-render the sheet with the draft as current */ const t = S.tournament; const saved = t.registered[S.me]; t.registered[S.me] = Object.assign({}, saved, t.draft); const html = tourneySheet()(); if (saved) t.registered[S.me] = saved; else delete t.registered[S.me]; $('#sheet-root .sheet').innerHTML = '<div class="grab"></div>' + html.replace(saved ? '' : 'Сохранить', 'Сохранить'); }

  function activatePass(m, p) {
    const carry = m.pass && m.pass.kind === p.kind && new Date(m.pass.until) > Date.now() ? m.pass.left : 0;
    const until = new Date(); until.setMonth(until.getMonth() + p.months);
    m.pass = { kind: p.kind, name: p.name, left: p.n + carry, total: p.n + carry, until: until.toISOString(), frozen: false };
  }
  function offerSpot(s) {
    const next = s.waitlist[0];
    if (next === S.me) notify('Освободилось место: ' + KIND[s.kind] + ' ' + sessTitle(s) + '. Берёте?', { offer: s.id });
  }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-a]');
    if (!el) return;
    const fn = A[el.dataset.a];
    if (!fn) return;
    if (el.tagName === 'A') return;
    const r = fn(el, ev);
    if (el.dataset.a === 'close-bg' && ev.target !== el) return;
    Promise.resolve(r).then(() => {
      save();
      const ann = S.ttab === 'more' && S.role === 'trainer' ? (keepAnn(), true) : false;
      render();
      if (ann) restoreAnn();
    });
  });
  document.addEventListener('change', (ev) => {
    if (ev.target.dataset.input !== 'photo' || !ev.target.files[0]) return;
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); const n = 240; c.width = n; c.height = n;
      const k = Math.min(img.width, img.height);
      c.getContext('2d').drawImage(img, (img.width - k) / 2, (img.height - k) / 2, k, k, 0, 0, n, n);
      me().photo = c.toDataURL('image/jpeg', 0.85); URL.revokeObjectURL(img.src);
      save(); render(); toast('Фото обновлено. Маша видит его в списке участников.');
    };
    img.src = URL.createObjectURL(ev.target.files[0]);
  });
  document.addEventListener('input', (ev) => {
    if (ev.target.dataset.input === 'price' && priceDraft) {
      const k = ev.target.dataset.k, i = +ev.target.dataset.i;
      if (i < 0) priceDraft[k] = ev.target.value; else priceDraft.products[i][k] = ev.target.value;
      return;
    }
    if (ev.target.dataset.input === 'pq') {
      peopleQuery = ev.target.value;
      const pos = ev.target.selectionStart;
      render();
      const inp = $('#pq'); if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    }
  });

  /* ---------- install / sw ---------- */
  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => { e.preventDefault(); deferredPrompt = e; });
  function isStandalone() { return window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true; }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    // auto-update: check for a new version whenever the app comes to the foreground, reload once it is active
    const hadController = !!navigator.serviceWorker.controller;
    navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then((reg) => {
      document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
    }).catch(() => {});
    let reloaded = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => { if (hadController && !reloaded) { reloaded = true; save(); location.reload(); } });
  }

  // refresh countdowns every minute
  setInterval(() => { if (!sheetFn && document.visibilityState === 'visible' && !document.activeElement.matches('input,textarea,select')) render(); }, 60000);

  render();
})();
