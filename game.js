{
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fmt = s => esc(s).replace(/\*((?:\\\*|[^*])+)\*/g, '<code>$1</code>').replace(/\\\*/g, '*');
const plain = s => s.replace(/(^|[^\\])\*/g, '$1').replace(/\\\*/g, '*');
const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const shuffle = a => { a = [...a]; for (let i = a.length; i-- > 1;) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a, n) => shuffle(a).slice(0, n);
const COLORS = { html: '#4b7566', css: '#4b6b8a', tw: '#6f6489', design: '#85616b' };

// ---------- read the lesson text ----------
const LESSONS = [], CARDS = [];
for (const w of WORLDS) {
  w.lessons = [];
  let L, tpl = {}, cur;
  const blocks = [];
  for (const line of w.text.split('\n')) {
    const m = /^(@\+|[#@?!~])(?: (.*))?$/.exec(line); // "@+" is a card added later: it can stand anywhere and is not needed for the star
    if (m) blocks.push(cur = { k: m[1], h: (m[2] || '').split(' | '), b: [] }); else if (cur) cur.b.push(line);
  }
  for (const { k, h, b } of blocks) {
    const facts = k[0] === '@' ? b.splice(0, Math.max(b.findIndex(l => !l.startsWith('| ')), 0)).map(l => l.slice(2).split(' | ')) : []; // lines that start with | are a small table
    const body = b.join('\n').replace(/^\n+|\s+$/g, '');
    if (k === '#') { L = { extra: h[3] === 'extra', id: w.id + '-' + (h[2] || slug(h[0])), // a third part keeps the old address when a level gets a new name
       title: h[0], intro: h[1], world: w, cards: [], quiz: [], n: w.lessons.length + 1 }; w.lessons.push(L); LESSONS.push(L); tpl = {}; }
    if (k === '~') { const [css, html] = body.includes('\n---\n') ? body.split('\n---\n') : ['', body]; tpl = { sel: h[0], css, html }; }
    if (k === '@' && w.id === 'design') { const c = designCard(L, h, body); L.cards.push(c); CARDS.push(c); }
    else if (k[0] === '@') {
      const extra = k === '@+', c = { extra, facts, id: L.id + '/' + slug(h[0]) + '-' + (extra ? 'x' : L.cards.filter(c => !c.extra).length), name: h[0], desc: h.slice(1).join(' | '), code: expand(w.id, body, tpl), own: w.id === 'tw' && !body.startsWith('<') ? body : '', tpl, parts: w.id === 'css' ? partsOf(body, tpl) : null, lesson: L };
      L.cards.push(c); CARDS.push(c);
    }
    if (k === '?') L.quiz.push({ q: h[0], opts: h.slice(1) });
    if (k === '!') {
      const [start, solution, goals] = b.join('\n').split('\n---\n');
      L.build = { title: h[0], task: h[1], start: start.trim() ? start.trimEnd() : '', solution: solution.trim(), goals: goals.trim().split('\n').map(g => { const i = g.indexOf(' => '); return { label: g.slice(0, i), test: g.slice(i + 4) }; }) };
    }
  }
}
// a design card has a weak version, a better version and checks that measure the page
function designCard(L, [name, desc, why], body) {
  const parts = body.split('\n---\n'), goals = parts.pop(), [bad, good] = parts[0].split('\n===\n'), look = 'body { font: 16px/1.5 system-ui, sans-serif; color: #26323a; margin: 24px; }';
  const whole = s => s.startsWith('<head') ? s : s.startsWith('<') ? `<style>${look}</style>\n\n${s}` : `<style>\n  ${look}\n  ${s.replace(/\n/g, '\n  ')}\n</style>\n\n${parts[1]}`;
  const c = { id: `${L.id}/${slug(name)}-${L.cards.length}`, name, desc, why, code: whole(good), bad: whole(bad), own: '', tpl: {}, parts: null, lesson: L };
  c.fix = { live: true, start: c.bad, model: c.code, note: 'This is the weak version. Fix it until every box is ticked. Your own values are welcome.', goals: goals.split('\n').map(g => { const [label, test, hint] = g.split(' => '); return { label, test, hint }; }) };
  return c;
}
function partsOf(code, t) { // the pieces of a CSS card, for the writing task
  if (code.startsWith('<')) return null;
  const [css, html = t.html] = code.split('\n---\n'), bare = !css.includes('{');
  return { css: bare ? `${t.sel} {\n  ${css.replace(/\n/g, '\n  ')}\n}` : css, base: t.css, html, sel: bare ? t.sel : '' };
}
function expand(w, code, t) {
  if (w === 'html' || code.startsWith('<')) return code;
  if (w === 'tw') return t.html.split('$').join(code);
  let [css, html = t.html] = code.split('\n---\n');
  if (!css.includes('{')) css = `${t.sel} {\n  ${css.replace(/\n/g, '\n  ')}\n}`;
  return `<style>\n${t.css ? t.css + '\n\n/* new */\n' : ''}${css}\n</style>\n\n${html}`;
}

// ---------- saved progress ----------
const KEY = 'tagquest1';
const blank = { xp: 0, seen: {}, wrote: {}, quiz: {}, built: {}, days: [], best: {}, badges: {}, sound: true, last: '', play: '', playTw: false, proj: null };
let S = { ...blank };
try { S = { ...blank, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch {}
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch {} };
const day = (d = new Date()) => `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
const streak = () => { let n = 0; const d = new Date(); if (!S.days.includes(day(d))) d.setDate(d.getDate() - 1); while (S.days.includes(day(d))) { n++; d.setDate(d.getDate() - 1); } return n; };
const levelAt = x => Math.floor(Math.sqrt(x / 60)) + 1;
const seenIn = L => L.cards.filter(c => S.seen[c.id]).length;
const stars = L => L.cards.every(c => c.extra || S.seen[c.id]) + !!S.quiz[L.id] + !!S.built[L.id];
const worldPct = w => Math.round(w.lessons.reduce((a, L) => a + stars(L), 0) / w.lessons.length / 3 * 100);
const nextLesson = () => LESSONS.find(L => stars(L) < 3);
const BADGES = [
  ['First step', 'Open your first card', () => Object.keys(S.seen).length > 0],
  ['Curious', 'Open 50 cards', () => Object.keys(S.seen).length >= 50],
  ['Explorer', 'Open 250 cards', () => Object.keys(S.seen).length >= 250],
  ['Seen it all', 'Open every card', () => CARDS.every(c => S.seen[c.id])],
  ['First words', 'Write your first tag', () => Object.keys(S.wrote).length > 0],
  ['Typist', 'Write 50 cards yourself', () => Object.keys(S.wrote).length >= 50],
  ['Code writer', 'Write 300 cards yourself', () => Object.keys(S.wrote).length >= 300],
  ['Builder', 'Finish your first build', () => Object.keys(S.built).length > 0],
  ['Architect', 'Finish 20 builds', () => Object.keys(S.built).length >= 20],
  ['Quiz brain', 'Pass 10 quizzes', () => Object.keys(S.quiz).length >= 10],
  ['Tag Canyon', 'Every star in HTML', () => worldPct(WORLDS[0]) === 100],
  ['Paint Bay', 'Every star in CSS', () => worldPct(WORLDS[1]) === 100],
  ['Windy Peaks', 'Every star in Tailwind', () => worldPct(WORLDS[2]) === 100],
  ['Gallery Hill', 'Every star in Design', () => worldPct(WORLDS[3]) === 100],
  ['Three in a row', 'Play 3 days in a row', () => streak() >= 3],
  ['Full week', 'Play 7 days in a row', () => streak() >= 7],
  ['Website builder', 'Finish the final project', () => !!S.proj?.done],
  ['Fast fingers', '15 right in Tag rush', () => (S.best.rush || 0) >= 15],
  ['Exterminator', 'Fix 10 bugs in one hunt', () => (S.best.bugs || 0) >= 10],
  ['Sharp eyes', '10 right in What made this?', () => (S.best.look || 0) >= 10],
];
function gain(n, msg) {
  const before = levelAt(S.xp);
  S.xp += n; if (!S.days.includes(day())) S.days.push(day());
  let text = msg ? `${msg} +${n} XP` : '';
  if (levelAt(S.xp) > before) { text = `Level ${levelAt(S.xp)}! ${text}`; confetti(`Level ${levelAt(S.xp)}`); beep('win'); }
  for (const [b, , ok] of BADGES) if (!S.badges[b] && ok()) { S.badges[b] = 1; text = `New badge: ${b}. ${text}`; confetti('New badge'); }
  save(); hud(); if (text) toast(text); FX.xp(n);
}
function hud() {
  const l = levelAt(S.xp), a = (l - 1) ** 2 * 60, b = l ** 2 * 60;
  $('#level').textContent = `Level ${l}`; $('#xpbar').setAttribute('aria-label', `${S.xp} XP, next level at ${b}`);
  $('#xpbar i').style.width = (S.xp - a) / (b - a) * 100 + '%';
  $('#sound').textContent = S.sound ? 'Sound on' : 'Sound off';
}
$('#sound').onclick = () => { S.sound = !S.sound; save(); hud(); beep('ok'); };
let tt; const toast = m => { const t = $('#toast'); t.textContent = m; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2800); };
let ac;
function beep(k) {
  FX.on(k);
  if (!S.sound) return;
  try {
    ac ||= new AudioContext();
    ({ ok: [660, 880], bad: [200, 150], win: [523, 659, 784, 1047], tick: [740] })[k].forEach((f, i) => {
      const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .09;
      o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.09, t); g.gain.exponentialRampToValueAtTime(.001, t + .16);
      o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .17);
    });
  } catch {}
}
const confetti = word => FX.big(word);

// ---------- practice files ----------
const svg = s => 'data:image/svg+xml;base64,' + btoa(s);
const FILES = {
  'cat.jpg': svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 300" width="300" height="300"><rect width="300" height="300" fill="#8fd6ff"/><path d="M60 300c0-70 40-100 90-100s90 30 90 100z" fill="#e8772e"/><path d="M75 60l50 40-55 45zM225 60l-50 40 55 45z" fill="#e8772e"/><path d="M86 82l24 20-26 20zM214 82l-24 20 26 20z" fill="#ffc2b0"/><ellipse cx="150" cy="150" rx="86" ry="74" fill="#f58b3c"/><path d="M150 78v34M122 82l6 28M178 82l-6 28" stroke="#c9571b" stroke-width="9" stroke-linecap="round"/><ellipse cx="116" cy="146" rx="15" ry="18" fill="#fff"/><ellipse cx="184" cy="146" rx="15" ry="18" fill="#fff"/><circle cx="118" cy="149" r="9" fill="#23152b"/><circle cx="182" cy="149" r="9" fill="#23152b"/><path d="M141 172h18l-9 10z" fill="#23152b"/><path d="M150 182c-4 14-22 14-26 4M150 182c4 14 22 14 26 4" fill="none" stroke="#23152b" stroke-width="5" stroke-linecap="round"/><path d="M40 160l44 8M40 188l44-6M260 160l-44 8M260 188l-44-6" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>'),
  'beach.jpg': svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 200" width="600" height="400"><defs><linearGradient id="a" x2="0" y2="1"><stop stop-color="#5cc2ff"/><stop offset="1" stop-color="#d9f3ff"/></linearGradient></defs><rect width="300" height="110" fill="url(#a)"/><circle cx="225" cy="50" r="28" fill="#ffd93b"/><path d="M0 100c50-34 90-24 130 0z" fill="#5aa86b"/><path d="M0 98h300v60H0z" fill="#1f86d8"/><path d="M0 128c40-10 70 10 110 0s70-10 110 0 50 6 80 0v72H0z" fill="#57b6ee"/><path d="M0 152c60-16 110 8 170 0s90-8 130 2v46H0z" fill="#fff"/><path d="M0 158c60-16 110 8 170 0s90-8 130 2v40H0z" fill="#f7d58a"/><path d="M62 190c4-40 0-60-8-84" stroke="#8a5a2b" stroke-width="7" fill="none"/><path d="M54 106c-30-14-44 0-50 12 20-8 34-8 50-12zM54 106c-10-26-30-28-42-22 18 4 30 10 42 22zM54 106c30-18 46-4 52 10-20-10-34-10-52-10zM54 106c8-28 26-30 40-24-18 4-28 12-40 24z" fill="#2f8f4e"/><path d="M190 186l34-60 34 60z" fill="#ff5c5c"/><path d="M212 146l12-20 12 20-12 40z" fill="#fff"/></svg>'),
  'logo.png': svg('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="100" height="100"><rect x="6" y="6" width="88" height="88" rx="24" fill="#ff6b4a"/><path d="M38 30L20 50l18 20M62 30l18 20-18 20" fill="none" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/></svg>'),
  'captions.vtt': 'data:text/vtt;base64,' + btoa('WEBVTT\n\n00:00.000 --> 00:01.000\nHello!\n\n00:01.000 --> 00:03.000\nA bouncing ball.\n'),
  get 'song.mp3'() { return this._s ||= song(); }, get 'movie.mp4'() { return this._m || (movie(), 'data:video/mp4;base64,'); },
};
function song() { // a small WAV tune
  const r = 8000, notes = [523, 659, 784, 659, 698, 880, 784, 1047], n = r * notes.length / 4, b = new Uint8Array(44 + n), v = new DataView(b.buffer);
  const t = (o, s) => [...s].forEach((c, i) => b[o + i] = c.charCodeAt());
  t(0, 'RIFF'); v.setUint32(4, 36 + n, true); t(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, r, true); v.setUint32(28, r, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); t(36, 'data'); v.setUint32(40, n, true);
  for (let i = 0; i < n; i++) { const k = i / (r / 4) | 0, p = i % (r / 4) / (r / 4); b[44 + i] = 128 + 60 * (1 - p) * Math.sin(i / r * 6.283 * notes[k]); }
  let s = ''; b.forEach(x => s += String.fromCharCode(x)); return 'data:audio/wav;base64,' + btoa(s);
}
let filming;
function movie() { // records a two-second clip from a canvas
  if (filming || !window.MediaRecorder) return; filming = true;
  try {
    const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = 320; c.height = 200;
    const rec = new MediaRecorder(c.captureStream(24)), parts = [], t0 = performance.now();
    rec.ondataavailable = e => parts.push(e.data);
    rec.onstop = () => { const f = new FileReader(); f.onload = () => { FILES._m = f.result; if (code().includes('movie.mp4')) render(); }; f.readAsDataURL(new Blob(parts, { type: rec.mimeType.split(';')[0] })); };
    const draw = () => { const t = (performance.now() - t0) / 1000; x.fillStyle = '#1d5fd1'; x.fillRect(0, 0, 320, 200); x.fillStyle = '#ffd93b'; x.fillRect(0, 170, 320, 30); x.fillStyle = '#ff6b4a'; x.beginPath(); x.arc(30 + t * 130, 145 - Math.abs(Math.sin(t * 5)) * 100, 24, 0, 7); x.fill(); t < 2 ? requestAnimationFrame(draw) : rec.stop(); };
    rec.start(); draw();
  } catch {}
}

// ---------- the preview frame ----------
const HELPER = `(() => {
  let added = [], insp = false, hot;
  const SHEETS = { 'tomato.css': 'p { color: tomato; }', 'teal.css': 'p { color: teal; }' }; // two practice files for <link>
  const send = m => parent.postMessage(m, '*');
  const run = s => { const n = document.createElement('script'); for (const a of s.attributes) n.setAttribute(a.name, a.value); n.textContent = s.type === 'module' ? s.textContent : '{' + s.textContent + '\\n}'; return n; };
  const attrs = (to, from) => { for (const a of [...to.attributes]) to.removeAttribute(a.name); for (const a of from.attributes) to.setAttribute(a.name, a.value); };
  function render(html, fresh) {
    const d = new DOMParser().parseFromString(html, 'text/html');
    attrs(document.documentElement, d.documentElement); attrs(document.body, d.body);
    added.forEach(n => n.remove()); added = [];
    for (let n of [...d.head.children]) { const file = n.tagName === 'LINK' && SHEETS[n.getAttribute('href')]; if (file && n.rel === 'stylesheet') { n = d.createElement('style'); n.textContent = file; } if (/^(BASE|LINK)$/.test(n.tagName) || n.httpEquiv || (n.tagName === 'SCRIPT' && n.src)) continue; const c = n.tagName === 'SCRIPT' ? run(n) : document.adoptNode(n); added.push(c); document.head.append(c); }
    document.body.replaceChildren(...[...d.body.childNodes].map(n => document.adoptNode(n)));
    for (const s of document.body.querySelectorAll('script')) if (!s.src) s.replaceWith(run(s));
    if (fresh) { scrollTo(0, 0); const f = document.querySelector('[autofocus]'); if (f) f.focus(); }
    send({ t: 'title', v: d.title });
  }
  const split = s => s.split('|');
  function css(spec) {
    const [sel, prop, want] = split(spec), pe = (/::[a-z-]+$/.exec(sel) || [])[0], el = document.querySelector(pe ? sel.replace(pe, '') : sel);
    if (!el) return null;
    const got = getComputedStyle(el, pe).getPropertyValue(prop);
    const p = el.cloneNode(false); p.style.setProperty('transition', 'none', 'important'); p.style.setProperty(prop, want, 'important'); el.after(p);
    const exp = pe && prop === 'content' ? want : getComputedStyle(p).getPropertyValue(prop); p.remove();
    return got === exp;
  }
  // measuring a design: sizes, colours and contrast as the browser draws them
  const each = (s, f) => { const l = [...document.querySelectorAll(s)]; return l.length > 0 && l.every(f); };
  const size = (e, p) => /^(top|left|width|height)$/.test(p) ? e.getBoundingClientRect()[p] : parseFloat(getComputedStyle(e).getPropertyValue(p));
  const pen = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
  const paint = l => { pen.fillStyle = '#fff'; pen.fillRect(0, 0, 1, 1); for (const c of l) { pen.fillStyle = c; pen.fillRect(0, 0, 1, 1); } return [...pen.getImageData(0, 0, 1, 1).data].slice(0, 3); };
  const behind = e => { const l = []; for (; e; e = e.parentElement) l.unshift(getComputedStyle(e).backgroundColor); return l; };
  const tint = (e, p) => p === 'color' ? paint([getComputedStyle(e).color]) : paint(behind(e));
  const light = c => { const [r, g, b] = c.map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
  const ratio = (a, b) => { const x = light(a), y = light(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const hue = ([r, g, b]) => { const m = Math.max(r, g, b), d = m - Math.min(r, g, b); return !d ? 0 : ((m === r ? (g - b) / d : m === g ? 2 + (b - r) / d : 4 + (r - g) / d) * 60 + 360) % 360; };
  function test(t) {
    const i = t.indexOf(' '), k = t.slice(0, i), a = t.slice(i + 1);
    try {
      if (k === 'has') return !!document.querySelector(a);
      if (k === 'no') return !document.querySelector(a);
      if (k === 'count') { const j = a.lastIndexOf(' '); return document.querySelectorAll(a.slice(0, j)).length >= +a.slice(j + 1); }
      if (k === 'text') { const j = a.indexOf(' '); return [...document.querySelectorAll(a.slice(0, j))].some(e => new RegExp(a.slice(j + 1), 'i').test(e.textContent)); }
      if (k === 'css') return css(a) === true;
      if (k === 'cssnot') return css(a) === false;
      const p = a.split('|'), all = s => [...document.querySelectorAll(s)];
      if (k === 'atleast') return each(p[0], e => size(e, p[1]) >= +p[2] - .5);
      if (k === 'atmost') return each(p[0], e => size(e, p[1]) <= +p[2]);
      if (k === 'times') return size(all(p[0])[0], p[2]) >= size(all(p[1])[0], p[2]) * p[3] - .01;
      if (k === 'lines') return each(p[0], e => { const r = size(e, 'line-height') / size(e, 'font-size'); return r >= p[1] - .01 && r <= +p[2] + .01; });
      if (k === 'step') return each(p[0], e => { const v = size(e, p[1]); return v > 0 && v % p[2] === 0; });
      if (k === 'few') { const n = new Set(all(p[0]).map(e => /^(top|left|width|height)$/.test(p[1]) ? Math.round(size(e, p[1])) : getComputedStyle(e).getPropertyValue(p[1]))).size; return n >= (+p[3] || 1) && n <= +p[2]; }
      if (k === 'near') { const [x, y, z] = p.slice(0, 3).map(s => document.querySelector(s).getBoundingClientRect()); return Math.max(y.top - x.bottom, 1) * p[3] <= z.top - y.bottom; }
      if (k === 'contrast') return each(p[0], e => ratio(paint([...behind(e), getComputedStyle(e).color]), paint(behind(e))) >= +p[1]);
      if (k === 'apart') return each(p[0], e => ratio(paint(behind(e)), paint(behind(document.querySelector(p[1])))) >= +p[2]);
      if (k === 'calm') return each(p[0], e => { const c = tint(e, p[1]); return Math.max(...c) - Math.min(...c) <= +p[2]; });
      if (k === 'hue') { const h = all(p[0]).map(e => hue(tint(e, p[1]))); return h.length > 1 && h.every(x => Math.abs((x - h[0] + 540) % 360 - 180) <= +p[2]); }
      if (k === 'tone') return each(p[0], e => { const c = tint(e, 'color'), h = hue(c); return Math.max(...c) - Math.min(...c) > 30 && (p[1] === 'red' ? h <= 25 || h >= 335 : h >= 80 && h <= 170); });
      if (k === 'most') { const j = a.lastIndexOf(' '); return all(a.slice(0, j)).length <= +a.slice(j + 1); }
      if (k === 'labels') return each(a, e => e.labels && e.labels.length > 0 && e.labels[0].textContent.trim());
      if (k === 'no-text') { const j = a.indexOf(' '); return each(a.slice(0, j), e => !new RegExp(a.slice(j + 1), 'i').test(e.textContent)); }
    } catch (e) { return false; }
  }
  addEventListener('message', e => {
    if (e.source !== parent) return; const m = e.data;
    if (m.t === 'render') render(m.html, m.fresh);
    if (m.t === 'check') send({ t: 'checked', id: m.id, r: m.tests.map(test) });
    if (m.t === 'inspect') { insp = m.on; if (hot) hot.style.outline = ''; hot = null; }
  });
  addEventListener('mouseover', e => { if (!insp) return; if (hot) hot.style.outline = hot._o || ''; hot = e.target; hot._o = hot.style.outline; hot.style.outline = '3px solid #ff2e88'; }, true);
  addEventListener('click', e => {
    const el = e.target;
    if (insp) { e.preventDefault(); e.stopPropagation(); const s = getComputedStyle(el), b = el.getBoundingClientRect(); const path = []; for (let n = el; n && n.tagName; n = n.parentElement) path.unshift(n.tagName.toLowerCase());
      return send({ t: 'picked', tag: el.tagName.toLowerCase(), cls: el.getAttribute('class') || '', path: path.join(' > '), box: Math.round(b.width) + ' × ' + Math.round(b.height) + ' px', st: ['display', 'color', 'background-color', 'font-size', 'padding', 'margin'].map(p => [p, s.getPropertyValue(p)]) }); }
    const a = el.closest && el.closest('a[href],area[href]'); if (!a) return; const h = a.getAttribute('href'); e.preventDefault();
    if (h[0] === '#') { location.hash = h; const x = document.getElementById(h.slice(1)); if (x) x.scrollIntoView(); }
    else send({ t: 'say', v: (a.hasAttribute('download') ? 'This would download ' : 'This link would open ') + (h.startsWith('data:') ? 'the file' : h) });
  }, true);
  addEventListener('submit', e => { if ((e.submitter && e.submitter.formMethod === 'dialog') || e.target.method === 'dialog') return; e.preventDefault(); const f = [...new FormData(e.target, e.submitter)].map(([k, v]) => k + ' = ' + (v.name ?? v)); send({ t: 'say', v: f.length ? 'Sent: ' + f.join(', ') : 'Sent, but no field has a name, so it is empty' }); });
  let pt = 0; addEventListener('pointermove', e => { const n = Date.now(); if (n - pt > 30) { pt = n; send({ t: 'pt', x: e.clientX, y: e.clientY }); } }, { passive: true, capture: true });
  send({ t: 'ready' });
})()`;
const frame = $('#frame'), src = $('#src');
let mode = null, up = false, original = '', onChange = null, timer, typing;
const code = () => src.value;
const toFrame = m => frame.contentWindow?.postMessage(m, '*');
const withFiles = h => h.replace(/(?<![\w-])(cat\.jpg|beach\.jpg|logo\.png|song\.mp3|movie\.mp4|captions\.vtt)\b/g, f => FILES[f]);
function setMode(tw) {
  tw = !!tw; src.dataset.tw = tw ? '1' : ''; if (mode === tw) return; mode = tw; up = false;
  const safe = s => s.replace(/<\/script/gi, '<\\/script');
  frame.srcdoc = '<!DOCTYPE html><meta charset="utf-8"><title>Preview</title>' + (tw ? `<script>${safe(TW_ENGINE)}<\/script>` : '') + `<body><script>(${safe(LOOKER.toString())})();${safe(HELPER)}<\/script></body>`;
}
let pendingFresh = false;
function render(fresh) { if (!up) { pendingFresh ||= fresh; return; } toFrame({ t: 'render', html: withFiles(code()), fresh: !!fresh }); onChange?.(); }
function setCode(c, { tw = false, keep = false } = {}) {
  clearInterval(typing); typing = 0; SUGGEST.hide(); $('#typeit').textContent = 'Type it for me';
  setMode(tw); if (!keep) original = c; src.value = c; paint(); src.scrollTop = src.scrollLeft = 0; $('#info').innerHTML = ''; render(true);
}
const checks = {}; let cid = 0;
const runChecks = tests => new Promise(ok => { const id = ++cid; checks[id] = ok; toFrame({ t: 'check', id, tests }); setTimeout(() => { delete checks[id]; ok(null); }, 1500); });
async function grade(goals) {
  const text = code().replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\//g, '');
  const r = await runChecks(goals.map(g => g.test)); if (!r) return null;
  return goals.map((g, i) => g.test.startsWith('code ') ? new RegExp(g.test.slice(5), 'i').test(text) : r[i]);
}
addEventListener('message', e => {
  if (e.source !== frame.contentWindow) return; const m = e.data;
  if (m.t === 'ready') { up = true; toFrame({ t: 'inspect', on: insp }); render(pendingFresh); pendingFresh = false; }
  if (m.t === 'checked') { checks[m.id]?.(m.r); delete checks[m.id]; }
  if (m.t === 'pt') { const b = frame.getBoundingClientRect(), k = b.width / (frame.offsetWidth || 1); FX.look(b.left + m.x * k, b.top + m.y * k); }
  if (m.t === 'say') toast(m.v.slice(0, 220));
  if (m.t === 'title') $('#tab').textContent = m.v || 'Preview';
  if (m.t === 'picked') {
    const c = tagCard(m.tag), w = WT[m.tag];
    $('#info').innerHTML = `<h3>&lt;${esc(m.tag)}&gt;</h3>${w ? `<p>${esc(w.what)}</p>${WW(w.why, w.when)}` : ''}${c ? `<p><a href="#${c.lesson.id}" data-card="${esc(c.id)}">Open its card</a></p>` : ''}<p>Inside: ${esc(m.path)}</p>${m.cls ? `<p>Classes: <code>${esc(m.cls.replace(/url\(data:[^)]*\)/g, 'url(…)'))}</code></p>` : ''}<p>Size ${esc(m.box)}. ${m.st.map(([k, v]) => `${k}: <code>${esc(v)}</code>`).join(' ')}</p>`;
    beep('tick');
  }
});
let insp = false;
$('#inspect').onclick = e => { insp = !insp; e.target.setAttribute('aria-pressed', insp); toFrame({ t: 'inspect', on: insp }); $('#info').innerHTML = insp ? '<p>Click anything in the preview to see which tag made it.</p>' : ''; };
$('#replay').onclick = () => render(true);

// editor
function colour(t) {
  const span = (c, s) => `<span class="${c}">${esc(s)}</span>`;
  const css = s => s.replace(/(\/\*[\s\S]*?(?:\*\/|$))|("[^"\n]*"?)|(@[\w-]+)|(--?[\w-]+|[a-z][\w-]*)(?=\s*:\s*[^;{}]*[;}\n])|(#[\da-f]{3,8}\b|-?\b\d*\.?\d+(?:[a-z]+|%)?)|([^/"@#\da-z-]+|[\s\S])/gi, (m, c, s, a, p, n) => c ? span('c', c) : s ? span('s', s) : a ? span('t', a) : p ? span('p', p) : n ? span('n', n) : esc(m));
  const html = s => s.replace(/(<!--[\s\S]*?(?:-->|$))|(<\/?[a-z][\w-]*|<!doctype|\/?>)|([\w:@-]+)(=)("[^"]*"?|'[^']*'?)|([^<>\s\w]+|\s+|\w+|[\s\S])/gi, (m, c, t, a, q, v) => c ? span('c', c) : t ? span('t', t) : a ? span('a', a) + q + span('s', v) : esc(m));
  return t.split(/(<style[^>]*>[\s\S]*?(?:<\/style>|$))/i).map((p, i) => i % 2 ? p.replace(/^(<style[^>]*>)([\s\S]*?)(<\/style>)?$/i, (m, a, b, c) => html(a) + css(b) + (c ? html(c) : '')) : html(p)).join('');
}
const hl = $('#hl');
const sync = () => { hl.scrollTop = src.scrollTop; hl.scrollLeft = src.scrollLeft; };
const paint = () => { hl.innerHTML = colour(src.value) + '\n'; sync(); };
src.onscroll = sync;
src.oninput = () => { clearInterval(typing); paint(); clearTimeout(timer); timer = setTimeout(() => render(), 120); if (view === 'playground') { S.play = code(); save(); } };
// "!" and then Enter (or Tab) writes the start of a whole page, as in VS Code
const PAGE = ['<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1.0">\n  <title>Document</title>\n</head>\n<body>\n  ', '\n</body>\n</html>'];
function boilerplate() {
  const at = src.selectionStart, v = src.value, from = v.lastIndexOf('\n', at - 1) + 1, before = v.slice(0, at), nl = v.indexOf('\n', at);
  if (at !== src.selectionEnd || before.slice(from).trim() !== '!' || v.slice(at, nl < 0 ? v.length : nl).trim()) return false;
  if (/<(style|script)\b(?![\s\S]*<\/\1)/i.test(before)) return false; // inside CSS or JavaScript
  src.setSelectionRange(from, at); const text = PAGE.join('');
  if (!document.execCommand('insertText', false, text)) { src.setRangeText(text, from, at, 'end'); src.oninput(); } // the first way keeps Undo working
  const caret = from + PAGE[0].length; src.setSelectionRange(caret, caret); sync(); return true;
}
src.onkeydown = e => { if ((e.key === 'Enter' || e.key === 'Tab') && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey && !e.isComposing && boilerplate()) return e.preventDefault(); if (e.key === 'Enter' && (e.ctrlKey || e.metaKey) && $('#moves #next.go')) { e.preventDefault(); return $('#moves #next').click(); } if (e.key === 'Escape') src.blur(); if (e.key === 'Tab' && !e.shiftKey) { e.preventDefault(); src.setRangeText('  ', src.selectionStart, src.selectionEnd, 'end'); src.oninput(); } };
$('#reset').onclick = () => { src.value = original; paint(); render(true); if (view === 'playground') { S.play = original; save(); } };
$('#copy').onclick = () => navigator.clipboard.writeText(code()).then(() => toast('Code copied'), () => { src.select(); toast('Press Ctrl or Cmd + C to copy'); });
$('#typeit').onclick = e => {
  if (typing) { clearInterval(typing); typing = 0; src.value = original; paint(); render(true); e.target.textContent = 'Type it for me'; return; }
  const full = original, step = Math.max(1, Math.round(full.length / 150)); let i = 0; e.target.textContent = 'Stop';
  typing = setInterval(() => { i = Math.min(full.length, i + step); src.value = full.slice(0, i); paint(); src.scrollTop = 1e6; hl.scrollTop = src.scrollTop; render(); if (i === full.length) { clearInterval(typing); typing = 0; e.target.textContent = 'Type it for me'; } }, 45);
};
// preview size
let vw = 0;
function fit() { const s = $('#stage'), W = s.clientWidth, H = s.clientHeight; if (!vw) { frame.style.cssText = ''; return; } const k = Math.min(1, W / vw); frame.style.cssText = `width:${vw}px;height:${H / k}px;transform:scale(${k})`; if (k === 1) frame.style.marginLeft = (W - vw) / 2 + 'px'; }
const ro = new ResizeObserver(fit); ro.observe($('#stage'));
$('#sizes').onchange = e => { vw = +e.target.value; $('#stage').style.width = ''; fit(); };
$('#twon').onchange = e => { S.playTw = e.target.checked; save(); setMode(S.playTw); };

// ---------- views ----------
let view = '';
const work = (cls = '') => { $('#page').innerHTML = ''; const w = $('#work'); w.hidden = false; w.className = cls; $('#below').innerHTML = ''; $('#side').innerHTML = ''; $('#moves').innerHTML = ''; $('#twlab').hidden = view !== 'playground'; $('#typeit').hidden = false; onChange = null; };
const head = (col, html) => { $('#head').style.background = col; document.documentElement.style.setProperty('--w', col); $('#head').innerHTML = html; };
const page = html => { $('#work').hidden = true; onChange = null; $('#page').innerHTML = html; };

const SCENES = {
  html: `<rect width="1200" height="800" fill="#dbe6e0"/><path d="M0 170h130l20 -60h150l24 90h170l30-110h120l26 120h190l22-80h140l20 70h180v600H0z" fill="#c8d8cf"/><path d="M0 330h90l26-70h200l30 90h250l24-60h170l30 80h180l26-90h200v500H0z" fill="#b0c7bb"/><path d="M0 330h90l26-70h40l-20 70v480H0zM596 350l24-60h40l-16 520h-60z" fill="#9db8ab" opacity=".6"/><path d="M0 520c200-60 400 40 620-10s400-40 580 10v290H0z" fill="#94b1a3"/><path d="M0 660c260-50 500 50 760 0s320-30 440 0v150H0z" fill="#7b9d8e"/><g fill="#5f8575"><path d="M92 640v-90q0-14 14-14t14 14v90zM74 600v-26q0-9 8-9t8 9v14h10v12zM138 590v-26q0-9-8-9t-8 9v14h-10v12z"/><path d="M1096 700v-80q0-13 13-13t13 13v80z"/></g>`,
  css: `<rect width="1200" height="800" fill="#dbe5ec"/><g fill="#fff" opacity=".9"><path d="M140 110c0-30 46-40 60-14 30-10 50 14 40 34H120c-10-8 4-22 20-20zM900 80c0-30 46-40 60-14 30-10 50 14 40 34H880c-10-8 4-22 20-20z"/></g><path d="M0 260c140-110 260-90 400 0s300-120 480-20 220-40 320 0v560H0z" fill="#cdd5e1"/><path d="M0 310c180-90 320 20 520-10s260-90 420-20 180 10 260-10v530H0z" fill="#bccad9"/><path d="M0 370h1200v440H0z" fill="#a6bccf"/><path d="M0 470c100-24 200 24 300 0s200-24 300 0 200 24 300 0 200-24 300 0v340H0z" fill="#91abc2"/><path d="M0 600c100-24 200 24 300 0s200-24 300 0 200 24 300 0 200-24 300 0v210H0z" fill="#7e9ab3"/><path d="M0 740c300-50 700 40 1200-20v90H0z" fill="#d5dbd8"/><g><path d="M980 420l0-120 74 112z" fill="#fff"/><path d="M972 420l0-96-50 90z" fill="#d5dbd8"/><path d="M910 428h160l-24 34H940z" fill="#566b7b"/></g>`,
  design: `<rect width="1200" height="800" fill="#ece2e3"/><circle cx="905" cy="150" r="66" fill="#f7efec"/><path d="M0 300c150-90 300-80 460-10s320 40 460-40 200-20 280 10v540H0z" fill="#dfd0d3"/><path d="M0 430c220-110 420-60 640 0s380 10 560-60v430H0z" fill="#cfbabf"/><g><path d="M770 330l170-78 170 78z" fill="#a98a92"/><path d="M786 330h308v24H786zM780 520h320v22H780z" fill="#f3e9e8"/><path d="M800 354h280v166H800z" fill="#c2a7ad"/><g fill="#f3e9e8"><path d="M812 354h22v166h-22zM872 354h22v166h-22zM986 354h22v166h-22zM1046 354h22v166h-22z"/></g><path d="M914 520v-84q26-34 52 0v84z" fill="#7d5f68"/></g><path d="M0 590c260-90 480 20 720-30s360-40 480 0v240H0z" fill="#b99ea5"/><path d="M0 710c300-60 700 40 1200-20v120H0z" fill="#9c7f88"/><g fill="none" stroke="#7d5f68" stroke-width="8" stroke-linecap="round"><path d="M96 700l34-130 34 130M130 570v110"/><path d="M1050 716l28-104 28 104M1078 612v90"/></g><path d="M84 580h92v66H84z" fill="#f7efec"/><path d="M92 588h76v50H92z" fill="#a9bcc4"/><path d="M92 638l26-28 18 16 14-12 18 24z" fill="#7f9a8e"/><path d="M1040 622h76v52h-76z" fill="#f7efec"/><path d="M1047 629h62v38h-62z" fill="#d9b9a6"/><circle cx="1078" cy="648" r="11" fill="#a3646c"/>`,
  tw: `<rect width="1200" height="800" fill="#e3e1eb"/><path d="M0 330L170 90l120 160 130-190 200 290 150-210 160 200 130-150 140 160v450H0z" fill="#d0ccdd"/><path d="M170 90l50 68-34-8-22 22-34-26zM420 60l56 82-40-14-24 26-42-24zM770 140l48 62-40-8-34 14z" fill="#fff"/><path d="M0 460l210-190 190 170 220-220 230 230 160-140 190 170v330H0z" fill="#b7b1ca"/><path d="M620 220l230 230 60 360H620z" fill="#a59eba" opacity=".6"/><path d="M0 600c240-90 440 20 680-30s380-50 520 0v240H0z" fill="#958daf"/><path d="M0 720c300-50 700 30 1200-20v110H0z" fill="#7b739a"/><g fill="#fff"><path d="M1070 560l10-170h10l10 170z"/><path d="M1085 392l-8-92h16zM1085 392l84 38-8 14zM1085 392l-76 52-8-14z"/></g><g fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".85"><path d="M60 210h150q30 0 30-24t-26-22M90 240h220"/><path d="M640 90h140q28 0 28-22t-24-20"/></g>`,
};
const area = (w, extra = '') => `<section class="world" id="w-${w.id}" style="--w:${COLORS[w.id]}"><svg viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true">${SCENES[w.id]}</svg><div class="in"><div class="sign"><h2>${w.place}: ${w.name}</h2><p>${esc(w.about)}</p><span class="bar"><i style="width:${worldPct(w)}%"></i></span><small>${w.lessons.reduce((a, L) => a + stars(L), 0)} of ${w.lessons.length * 3} stars</small>${extra}</div><div class="trail"></div></div></section>`;
function design() { // the Design world on its own page, opened from the menu
  const w = WORLDS.find(w => w.id === 'design'), nx = w.lessons.find(l => stars(l) < 3) || w.lessons[0];
  page(area(w, `<a class="btn go" style="margin-top:12px" href="#${nx.id}">${w.lessons.some(l => seenIn(l)) ? 'Continue' : 'Start'}: ${esc(nx.title)}</a>`)); $('#w-design').classList.add('alone'); trails();
}
function map() {
  const nx = nextLesson(), started = S.xp > 0;
  page(`<section class="hero"><div class="sun"></div><div class="in"><div class="txt"><h1>Learn HTML, CSS, Tailwind and design by playing</h1><p>Click a tag, watch it work, change it, then build something with it. ${LESSONS.length} levels and ${CARDS.length} live cards, starting from zero.</p><div class="row"><a class="btn go" href="#${nx ? nx.id : 'project'}">${started ? (nx ? `Continue: ${esc(nx.title)}` : 'Build your final project') : 'Start level 1'}</a><a class="btn" href="#library">Look up a tag</a></div></div><svg class="pal" viewBox="0 0 100 100" role="img" aria-label="Divvy, the little code robot"><use href="#divvy"/></svg></div></section>` +
    WORLDS.map(w => area(w)).join('') +
    `<section class="world" style="--w:#56697b"><svg viewBox="0 0 1200 420" preserveAspectRatio="none" aria-hidden="true"><rect width="1200" height="420" fill="#d8dfe5"/><circle cx="880" cy="250" r="120" fill="#e9eeec"/><path d="M0 300c200-70 420 20 640-20s380-30 560 10v130H0z" fill="#b1bdc9"/><path d="M700 330V170h40v-40h30v40h40v-80l50-50 50 50v80h40v-40h30v40h40v160z" fill="#76879a"/><path d="M860 40V6l44 14-44 14" fill="#e9eeec"/><path d="M835 330v-60q25-34 50 0v60zM752 200h18v30h-18zM950 200h18v30h-18zM850 120h20v34h-20z" fill="#e9eeec"/><path d="M0 350c300-50 700 40 1200-20v90H0z" fill="#5f7184"/></svg><div class="in" style="padding-bottom:150px"><div class="sign"><h2>Final project: your own website</h2><p>${openProject() ? (S.proj?.done ? 'Finished! You can still open and change it.' : `It is open. Use everything you learned in ${PJ.length} steps.`) : `Finish the ${CODE.length} HTML, CSS and Tailwind levels to open the castle. Then build a complete website by yourself.`}</p><a class="btn" href="#project">${openProject() ? 'Open the project' : 'See what you will build'}</a></div></div></section>`);
  trails();
}
function trails() {
  const nx = nextLesson();
  WORLDS.forEach(w => {
    const el = $(`#w-${w.id} .trail`); if (!el) return;
    const W = el.clientWidth, n = Math.max(2, Math.min(6, W / 165 | 0)), g = W / n, H = 158, pts = w.lessons.map((_, i) => { const r = i / n | 0, c = i % n; return [(r % 2 ? n - 1 - c : c) * g + g / 2, r * H + 66 + (c % 2 ? 16 : 0)]; });
    el.style.height = Math.ceil(w.lessons.length / n) * H + 40 + 'px';
    const d = pts.map(([x, y], i) => { if (!i) return `M${x} ${y}`; const [a, b] = pts[i - 1]; return Math.abs(a - x) < 2 ? `C${a + (a > W / 2 ? 70 : -70)} ${b + 30} ${x + (a > W / 2 ? 70 : -70)} ${y - 30} ${x} ${y}` : `Q${(a + x) / 2} ${(b + y) / 2 + 24} ${x} ${y}`; }).join('');
    el.innerHTML = `<svg aria-hidden="true"><path d="${d}" fill="none" stroke="#3f565c" stroke-opacity=".28" stroke-width="20" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="2 17" stroke-linecap="round"/></svg>` +
      w.lessons.map((L, i) => { const s = stars(L); return `<a class="node ${s === 3 ? 'done' : s || seenIn(L) ? 'part' : ''}" href="#${L.id}" style="left:${pts[i][0]}px;top:${pts[i][1] - 33}px" aria-label="Level ${L.n}: ${esc(L.title)}, ${s} of 3 stars">${L === nx ? '<svg class="pal" viewBox="0 0 100 100" aria-hidden="true"><use href="#divvy"/></svg>' : ''}<b>${L.n}</b><span>${esc(L.title)}<em>${'★'.repeat(s)}${'☆'.repeat(3 - s)}</em></span></a>`; }).join('');
  });
}
let rz; addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(trails, 120); });

// lesson
let L, step, ci;
function lesson(les, st = 'learn', card) {
  L = les; step = st; S.last = L.id; save();
  if (st === 'learn') { ci = card ?? Math.max(0, L.cards.findIndex(c => !S.seen[c.id])); learn(); }
  if (st === 'quiz') quiz();
  if (st === 'build') build();
}
function lessonHead() {
  const b = (k, n, t, ok) => `<button type="button" data-step="${k}" aria-pressed="${step === k}"><i>${ok ? '✓' : n}</i>${t}</button>`;
  head(COLORS[L.world.id], `<div class="row"><div><a class="back" href="#${L.world.id === 'design' ? 'design' : 'map'}">${L.world.name}</a><h1>${esc(L.title)}</h1></div><div class="steps">${b('learn', 1, `Learn <small>${seenIn(L)}/${L.cards.length}</small>`, seenIn(L) === L.cards.length)}${b('quiz', 2, 'Quiz', S.quiz[L.id])}${b('build', 3, 'Build', S.built[L.id])}</div></div>`);
}
$('#head').onclick = e => { const s = e.target.closest('[data-shelf]'); if (s) { shelf = s.dataset.shelf; return library(); } const b = e.target.closest('[data-step]'); if (b) { lesson(L, b.dataset.step); scrollTo(0, 0); } };
let writing = false; // false: look at the card, true: write it yourself
const leave = () => { if (ci < L.cards.length - 1) { ci++; card(); } else { lesson(L, S.quiz[L.id] ? 'build' : 'quiz'); } scrollTo(0, 0); };
function learn() {
  work('learn');
  $('#side').innerHTML = `<h2>In this level</h2><div class="chips">${L.cards.map((c, i) => `<button type="button" data-i="${i}">${esc(c.name)}</button>`).join('')}</div>`;
  $('#side .chips').onclick = e => { const b = e.target.closest('button'); if (b) { ci = +b.dataset.i; card(); } };
  $('#ctx').innerHTML = '<div class="say"></div>';
  card();
}
const factTable = ([h, ...rows]) => `<div class="facts"><table><thead><tr>${h.map(x => `<th scope="col">${fmt(x)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${fmt(x)}</td>` : `<th scope="row">${fmt(x)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`;
function card(write = false) {
  const c = L.cards[ci], D = drill(c), nextName = ci < L.cards.length - 1 ? 'Next' : S.quiz[L.id] ? 'Go to the build' : 'Take the quiz', w = L.world.id;
  writing = write && !!D; onChange = null; beep('tick');
  if (!S.seen[c.id]) { S.seen[c.id] = 1; const all = seenIn(L) === L.cards.length; gain(all ? 30 : 5, all ? 'Every card opened: star won!' : ''); }
  lessonHead();
  const marks = () => $$('#side .chips button').forEach((b, i) => { const x = L.cards[i].id; b.className = S.wrote[x] ? 'seen wrote' : S.seen[x] ? 'seen' : ''; b.setAttribute('aria-pressed', i === ci); }); marks();
  const on = $$('#side .chips button')[ci], box = on.parentElement; box.scrollTo({ top: on.offsetTop - box.offsetTop - box.clientHeight / 2 + 20, left: on.offsetLeft - box.offsetLeft - 40 });
  const tabs = `<div class="cardtop"><span>${ci + 1} of ${L.cards.length}</span>${D ? `<div class="seg two" role="group" aria-label="Look or write"><button type="button" id="see" aria-pressed="${!writing}">See it</button><button type="button" id="write" aria-pressed="${writing}">${c.fix ? 'Fix it' : 'Write it'}${S.wrote[c.id] ? ' ✓' : ''}</button></div>` : ''}</div>`;
  const wireTabs = () => { if (D) { $('#see').onclick = () => card(); $('#write').onclick = () => card(true); } };
  $('#typeit').hidden = writing;
  if (!writing) {
    const main = mainWhy(c), long = (main.match(/class="www"/g) || []).length > 2;
    $('.say').innerHTML = `${tabs}<div class="two-up"><div><h2>${esc(c.name)}</h2><p>${fmt(c.desc)}</p></div>${long || !main ? '' : `<div class="aside">${main}</div>`}</div>${c.facts?.length ? factTable(c.facts) : ''}`; $('#below').innerHTML = allValues(c) + (long ? `<div class="wide">${main}</div>` : '') + restWhy(c); wireTabs(); setTimeout(markValues);
    const first = D && !S.wrote[c.id];
    $('#moves').innerHTML = `<button type="button" id="prev" ${ci ? '' : 'disabled'}>Back</button><span></span>${first ? `<button type="button" id="next">Skip</button><button type="button" class="go" id="mine">Now ${c.fix ? 'fix' : 'write'} it yourself</button>` : `<button type="button" class="go" id="next">${nextName}</button>`}`;
    $('#prev').onclick = () => { ci--; card(); }; $('#next').onclick = leave; if (first) $('#mine').onclick = () => { card(true); scrollTo(0, 0); };
    if (c.bad) {
      $('.say').insertAdjacentHTML('beforeend', '<div class="seg two" role="group" aria-label="Compare"><button type="button" data-v="bad">Before</button><button type="button" data-v="code">After</button></div>');
      const show = v => { $$('.say [data-v]').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === v)); setCode(c[v]); };
      $$('.say [data-v]').forEach(b => b.onclick = () => show(b.dataset.v)); return show('bad');
    }
    return setCode(c.code, { tw: w === 'tw' });
  }
  // write it yourself
  $('.say').innerHTML = `${tabs}<h2>Your turn: ${esc(c.name)}</h2><p>${fmt(D.note)}</p><ul class="goals turn">${D.goals.map(g => `<li><span>${fmt(g.label)}</span></li>`).join('')}</ul>`; wireTabs();
  $('#moves').innerHTML = `<button type="button" id="help">Hint</button><button type="button" id="peek" aria-expanded="false">Show the example</button><span id="oops" aria-live="polite"></span><button type="button" id="next">Skip</button>`;
  let won = false, slow, wait, last = [];
  $('#next').onclick = () => { if (!won) FX.skip(); leave(); };
  $('#below').innerHTML = `<pre class="css" id="model" hidden></pre>`; $('#model').innerHTML = colour(D.model);
  $('#peek').onclick = e => { const m = $('#model'); m.hidden = !m.hidden; e.target.setAttribute('aria-expanded', !m.hidden); e.target.textContent = m.hidden ? 'Show the example' : 'Hide the example'; if (!m.hidden) m.scrollIntoView({ block: 'center' }); };
  $('#help').onclick = () => { const g = D.goals.find((g, i) => D.live ? !last[i] : !g.ok(code())); toast(g ? 'Try this: ' + g.hint : 'You have everything!'); };
  onChange = () => {
    if (!writing || L.cards[ci] !== c || !$('.turn')) return;
    const text = code(); if (!D.live) return judge(text, D.goals.map(g => { try { return g.ok(text); } catch { return false; } }));
    clearTimeout(wait); wait = setTimeout(async () => { const r = await grade(D.goals); if (r && text === code() && writing && L.cards[ci] === c && $('.turn')) judge(text, last = r); }, 250);
  };
  const judge = (text, r) => {
    const all = r.every(Boolean);
    $$('.turn li').forEach((li, k) => { if (r[k] && !li.className && text !== D.start) { beep('tick'); FX.spark(li); } li.className = r[k] ? 'ok' : ''; });
    clearTimeout(slow); const oops = $('#oops'), slip = text === D.start ? '' : mistake(text);
    if (!slip) oops.textContent = ''; else slow = setTimeout(() => { if (oops.isConnected) oops.textContent = slip; }, 900); // wait until they stop typing
    if (!all || won) return; won = true;
    const fresh = !S.wrote[c.id]; S.wrote[c.id] = 1; gain(fresh ? 10 : 0, fresh ? 'You wrote it!' : ''); FX.win(text, D.start); beep('ok'); save(); marks(); $('#write').textContent = c.fix ? 'Fix it ✓' : 'Write it ✓';
    $('#next').textContent = nextName; $('#next').className = 'go';
  };
  setCode(D.start, { tw: L.world.id === 'tw' });
  const m = D.start.indexOf('/* your turn */'), k = D.start.search(/class="[^"]*"/), pos = D.live ? D.start.indexOf('\n', D.start.indexOf('margin: 24px')) + 1 : m >= 0 ? D.start.indexOf('\n', m) + 1 : k >= 0 && L.world.id === 'tw' ? D.start.indexOf('"', k + 7) : D.start.length;
  if (matchMedia('(pointer:fine)').matches) src.focus({ preventScroll: true });
  const caret = m >= 0 ? pos + (/^ */.exec(D.start.slice(pos))[0].length) : pos; src.setSelectionRange(caret, caret);
}

// questions
const first = d => { const m = /^.*?[.!?](?=\s|$)/.exec(d); return m ? m[0] : d; };
const leaks = c => { const words = c.name.toLowerCase().match(/[a-z]{3,}/g) || []; return words.some(w => plain(first(c.desc)).toLowerCase().includes(w)); };
const goodCards = cs => cs.filter(c => first(c.desc).length > 14 && !leaks(c) && !/^Step \d/.test(c.name));
function askCard(c, pool) { return { q: `Which one is this? ${plain(first(c.desc))}`, opts: [c.name, ...pick(pool.filter(x => x.name !== c.name), 3).map(x => x.name)], after: c.desc }; }
let asked = null; // the question on the screen, for the assistant
function question(el, q, done) {
  asked = q;
  const opts = shuffle(q.opts);
  el.innerHTML = `<h2>${esc(q.q)}</h2><div class="opts">${opts.map((o, i) => `<button type="button" data-i="${i}">${esc(o)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
  el.querySelector('.opts').onclick = e => {
    const b = e.target.closest('button'); if (!b || b.disabled) return;
    const ok = opts[b.dataset.i] === q.opts[0]; beep(ok ? 'ok' : 'bad');
    el.querySelectorAll('.opts button').forEach((x, i) => { x.disabled = true; if (opts[i] === q.opts[0]) x.classList.add('right-a'); }); if (!ok) b.classList.add('wrong-a');
    done(ok, el.querySelector('.fb'));
  };
}
function quiz() {
  work('solo'); lessonHead();
  const good = L.quiz.length > 5 ? [] : goodCards(L.cards); // theory levels bring enough questions of their own
  const qs = shuffle([...L.quiz, ...pick(good, 3).map(c => askCard(c, L.cards.length > 3 ? L.cards : CARDS.filter(x => x.lesson.world === L.world)))]);
  let i = 0, hearts = 3, right = 0;
  const next = () => {
    if (!hearts || i === qs.length) return end();
    $('#ctx').innerHTML = `<div class="quiz"><div class="row" style="justify-content:space-between"><b>Question ${i + 1} of ${qs.length}</b><span class="hearts" aria-label="${hearts} lives left">${'♥'.repeat(hearts)}${'♡'.repeat(3 - hearts)}</span></div><div id="q" class="quiz"></div></div>`;
    question($('#q'), qs[i], (ok, fb) => { ok ? right++ : hearts--; $('.hearts').textContent = '♥'.repeat(hearts) + '♡'.repeat(3 - hearts); fb.innerHTML = `<p style="margin-bottom:12px"><b>${ok ? 'Correct!' : 'Not quite.'}</b> ${qs[i].after ? fmt(qs[i].after) : ''}</p><button type="button" class="go">Next</button>`; i++; const b = fb.querySelector('button'); b.onclick = next; b.focus(); });
  };
  const end = () => {
    if (!hearts) { $('#ctx').innerHTML = `<div class="quiz"><h2>Out of hearts</h2><p>You got ${right} right. Look at the cards again, then have another go.</p><div class="row"><button class="go" id="again">Try again</button><button id="back">Back to the cards</button></div></div>`; $('#again').onclick = quiz; $('#back').onclick = () => lesson(L, 'learn', 0); return; }
    const fresh = !S.quiz[L.id]; S.quiz[L.id] = 1; gain(fresh ? 40 : 10, 'Quiz passed!'); confetti('Quiz passed'); beep('win'); lessonHead();
    $('#ctx').innerHTML = `<div class="win"><p class="big">Quiz passed, ${right} of ${qs.length}</p><p>Now use it: build something real.</p><div class="row"><button class="go" id="tob">Go to the build</button></div></div>`; $('#tob').onclick = () => lesson(L, 'build');
  };
  next();
}
function build() {
  work(); lessonHead(); const B = L.build, i = LESSONS.indexOf(L), nx = LESSONS[i + 1]; let won = false, tm, peek = false;
  $('#typeit').hidden = true;
  $('#ctx').innerHTML = `<div class="say"><h2 style="font-family:Fredoka,sans-serif">${esc(B.title)}</h2><p>${fmt(B.task)}</p><ul class="goals turn">${B.goals.map(g => `<li>${esc(g.label)}</li>`).join('')}</ul></div>`;
  $('#below').innerHTML = `<div id="won"></div>`; $('#moves').innerHTML = '<button type="button" id="hint">Show one answer</button><span></span>';
  $('#hint').onclick = () => { peek = true; setCode(B.solution, { tw: L.world.id === 'tw', keep: true }); toast('One way to do it. Press Reset and write it yourself for full XP.'); };
  $('#reset').addEventListener('click', () => { peek = false; }, { once: true });
  const check = async () => {
    const r = await grade(B.goals); if (!r || step !== 'build' || L.build !== B || !$('.goals')) return;
    $$('.goals li').forEach((li, k) => { if (r[k] && !li.className) { beep('tick'); FX.spark(li); } li.className = r[k] ? 'ok' : ''; });
    if (r.every(Boolean) && !won) {
      if (peek) return; won = true;
      const fresh = !S.built[L.id]; S.built[L.id] = 1; gain(fresh ? 60 : 10, 'Build complete!'); confetti('You built it'); beep('win'); lessonHead();
      $('#won').innerHTML = `<div class="win"><p class="big">You built it!</p><div class="row">${nx ? `<a class="btn go" href="#${nx.id}">Next: ${esc(nx.title)}</a>` : ''}<a class="btn" href="#map">Back to the map</a></div></div>`;
    }
  };
  onChange = () => { clearTimeout(tm); tm = setTimeout(check, 260); };
  setCode(B.start, { tw: L.world.id === 'tw' });
}

// ---------- what, why and when ----------
const WT = {}, WP = {};
WHY.tags.trim().split('\n').forEach(l => { const [n, what, why, when] = l.split(' | '); if (when) WT[n.trim()] = { what, why, when: when.trim() }; });
WHY.props.trim().split('\n').forEach(l => { const [n, what, when] = l.split(' | '); if (when) WP[n.trim()] = { what, when }; });
const propInfo = p => { const a = p.split('-'); while (a.length) { const k = a.join('-'); if (WP[k]) return WP[k]; a.pop(); } };
const tagCard = t => CARDS.find(c => c.lesson.world.id === 'html' && c.name.split(/[ ,]+/).includes(`<${t}>`)) || (/^h[2-6]$/.test(t) && CARDS.find(c => c.name.startsWith('<h1>')));
const ownTags = c => c.name.startsWith('<h1>') ? ['h1'] : [...c.name.matchAll(/<([a-z][a-z0-9]*)/g)].map(m => m[1]).filter(t => WT[t]);
const codeTags = code => [...new Set([...code.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<([a-z][a-z0-9]*)/gi)].map(m => m[1].toLowerCase()))].filter(t => WT[t]);
const row = (n, what, rest, open) => `<details ${open ? 'open' : ''}><summary><code>${esc(n)}</code> ${esc(what)}</summary>${rest}</details>`;
const WW = (w, h) => (w ? `<p><b>Why:</b> ${esc(w)}</p>` : '') + `<p><b>When:</b> ${esc(h)}</p>`;
function classInfo(raw) {
  const cls = raw.replace(/^(?:(?:\[[^\]]*\]|[^:\[\]]|\[[^\]]*\])+:)+(?=[^\]]*(?:\[|$))/, '').replace(/^-/, '').replace(/!$/, '').replace(/\/[\w.%]+$/, '');
  const free = /^\[([\w-]+):/.exec(cls); if (free) return { prop: free[1] };
  const colour = /-(?:[a-z]+-\d{2,3}|black|white|transparent|current|inherit|brand|\[#[^\]]*\]|\(--[^)]*\))$/.test(cls);
  if (colour && /^(from|via|to)-/.test(cls)) return { prop: 'background-image', what: { f: 'The first colour of the gradient.', v: 'The middle colour of the gradient.', t: 'The last colour of the gradient.' }[cls[0]] };
  if (colour && /^(inset-)?(ring|shadow|drop-shadow|text-shadow)-/.test(cls)) return { prop: cls.startsWith('drop') ? 'filter' : cls.startsWith('text') ? 'text-shadow' : 'box-shadow', what: 'The colour of the ' + (cls.includes('ring') ? 'ring.' : 'shadow.') };
  if (cls === 'rounded') return { prop: 'border-radius', css: 'border-radius: 0.25rem' };
  if (/^content-[[(]/.test(cls)) return { prop: 'content' };
  if (cls === 'font-fun') return { prop: 'font-family' };
  if (cls === 'ring-inset') return { prop: 'box-shadow', what: 'Draws the ring inside the box.' };
  const ar = /^(bg|text)-\[(.*)\]$/.exec(cls); if (ar) { const p = ar[1] === 'bg' ? (/^url|gradient/.test(ar[2]) ? 'background-image' : 'background-color') : /^[\d.]/.test(ar[2]) ? 'font-size' : 'color'; return { prop: p, css: `${p}: ${ar[2].replace(/_/g, ' ')}` }; }
  let hit = REF.tw.find(r => r[0] === cls), exact = !!hit;
  if (!hit) { let p = cls.replace(/-[[(].*$/, '-x'); while (!hit && p.includes('-')) { p = p.slice(0, p.lastIndexOf('-')); const want = colour ? 1 : 0; hit = REF.tw.find(r => r[0].startsWith(p + '-') && r[2] === want && /-(\d|orange)/.test(r[0])) || REF.tw.find(r => r[0].startsWith(p + '-')); } }
  if (!hit) return null;
  const d = [...hit[1].matchAll(/^\s*(?!--)([\w-]+):\s*([^;{}]+);/gm)]; if (!d.length) return null;
  return { prop: d[0][1], css: exact ? d.map(m => `${m[1]}: ${m[2]}`).join('; ') : '' };
}
// the short block above the code: this card's own tags or property
function mainWhy(c) {
  if (c.why) return `<div class="www"><p><b>Why it works:</b> ${fmt(c.why)}</p></div>`;
  if (c.lesson.world.id === 'html') return ownTags(c).slice(0, 6).map((t, i, a) => `<div class="www">${a.length > 1 ? `<h3>&lt;${t}&gt;</h3><p>${esc(WT[t].what)}</p>` : ''}${WW(WT[t].why, WT[t].when)}</div>`).join('');
  return '';
}

// ---------- every value of a property, an attribute or a class family: click one to try it ----------
const FN = { transform: /^(translate|rotate|scale|skew|matrix|perspective)/, filter: /^(blur|brightness|contrast|grayscale|sepia|saturate|hue-rotate|invert|drop-shadow)$/ };
const quoteRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const cssPart = code => { const i = code.indexOf('/* new */'), a = i < 0 ? Math.max(code.indexOf('<style>'), 0) : i, z = code.indexOf('</style>', a); return [a, z < 0 ? code.length : z]; };
const declRe = p => new RegExp(`((?:^|[{;\\s])${quoteRe(p)}\\s*:\\s*)((?:"[^"]*"|\\((?:[^()]|\\([^()]*\\))*\\)|[^;{}"()])+)`);
const nowIs = (code, kind, key) => {
  if (kind === 'css') { const [a, z] = cssPart(code); return declRe(key).exec(code.slice(a, z))?.[2].trim(); }
  if (kind === 'html') { const [tag, at] = key.split(':'); return new RegExp(`<${tag}\\b[^>]*?\\s${at}(?:="([^"]*)")?(?=[\\s>/])`).exec(code)?.[1]; }
};
function withValue(code, kind, key, v, old) {
  if (kind === 'html') { const [tag, at] = key.split(':'); return code.replace(new RegExp(`(<${tag}\\b[^>]*?\\s)${at}(="[^"]*")?(?=[\\s>/])`), (m, a) => `${a}${at}="${v}"`); }
  if (kind === 'tw') return code.replace(new RegExp(`(class="(?:[^"]*\\s)?)${quoteRe(old)}(?=[\\s"])`), (m, a) => a + v);
  const [a, z] = cssPart(code), part = code.slice(a, z), re = declRe(key);
  if (re.test(part)) return code.slice(0, a) + part.replace(re, (m, x) => x + v) + code.slice(z);
  const i = part.indexOf('}'); if (i < 0) return code; // not written yet: add it to the first rule
  const line = part.slice(0, i), many = /\n\s*$/.test(line);
  return code.slice(0, a) + line.trimEnd().replace(/([^;{])$/, '$1;') + (many ? `\n  ${key}: ${v};\n` : ` ${key}: ${v}; `) + part.slice(i) + code.slice(z);
}
function valueList(kind, key, items, open) {
  const name = kind === 'tw' ? key : key.split(':').pop(), run = /timing-function/.test(key);
  const tip = /^transition/.test(key) ? 'Click one, then point at the box in the preview.' : 'Click one to try it in the preview.';
  return `<details class="values" data-kind="${kind}" data-key="${esc(key)}" ${open ? 'open' : ''}><summary><code>${esc(name)}</code> ${items.length} ${kind === 'tw' ? 'choices' : 'values'} and what they do</summary><p>${tip}</p><div class="vlist">${items.map(x => `<button type="button" data-v="${esc(x.v)}" aria-pressed="false"><b>${esc(x.v)}</b><span>${esc(x.m)}</span>${run ? `<i style="animation-timing-function:${esc(x.v)}"></i>` : ''}</button>`).join('')}</div></details>`;
}
const cssNames = c => { // the properties a card is about, read from its name
  if (c.facts?.length || /theory|which-css/.test(c.lesson.id)) return [];
  if (/^[:@<.#]/.test(c.name) && !/^@keyframes/.test(c.name)) return [];
  const out = new Set(); if (c.name.startsWith('@keyframes')) out.add('animation');
  for (const [, w, f] of c.name.replace(/\s\([^)]*\)/g, '').matchAll(/(?<![A-Za-z])([a-z][a-z-]*)(\(?)/g)) { const k = f ? Object.keys(FN).find(k => FN[k].test(w)) : w; if (k && VALUES.css[k]) out.add(k); }
  return [...out];
};
const firstDecl = css => /(?:^|[\s{;])([a-z][a-z-]*):\s*([^;]+)/.exec(css) || [];
// Tailwind's own sizes, so a class can be explained in pixels
const zip = (names, vals) => Object.fromEntries(names.split(' ').map((n, i) => [n, vals[i]]));
const TWS = {
  radius: zip('xs sm md lg xl 2xl 3xl 4xl', [2, 4, 6, 8, 12, 16, 24, 32]), text: zip('xs sm base lg xl 2xl 3xl 4xl 5xl 6xl 7xl 8xl 9xl', [12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72, 96, 128]),
  container: zip('3xs 2xs xs sm md lg xl 2xl 3xl 4xl 5xl 6xl 7xl', [256, 288, 320, 384, 448, 512, 576, 672, 768, 896, 1024, 1152, 1280]), blur: zip('xs sm md lg xl 2xl 3xl', [4, 8, 12, 16, 24, 40, 64]),
  'font-weight': zip('thin extralight light normal medium semibold bold extrabold black', [100, 200, 300, 400, 500, 600, 700, 800, 900]), tracking: zip('tighter tight normal wide wider widest', ['-0.05em', '-0.025em', '0', '0.025em', '0.05em', '0.1em']), leading: zip('tight snug normal relaxed loose', [1.25, 1.375, 1.5, 1.625, 2]),
};
const TWSAY = {
  'animate-bounce': 'Jumps up and down.', 'animate-ping': 'Grows and fades like a radar ring.', 'animate-pulse': 'Fades in and out. For loading boxes.', 'animate-spin': 'Turns for ever. For loading signs.', 'animate-none': 'No animation.',
  'aspect-video': 'A video shape, 16 by 9.', 'font-sans': 'Plain letters.', 'font-serif': 'Letters with small feet.', 'font-mono': 'Every letter has the same width.',
  'ease-in': 'Starts slow and gets faster.', 'ease-out': 'Starts fast and slows down.', 'ease-in-out': 'Slow at both ends.', 'ease-linear': 'The same speed all the way.', 'shadow-inner': 'A soft shadow inside.', 'shadow-none': 'No shadow.',
  'contain-size': 'Its size does not depend on what is inside.', 'contain-inline-size': 'Its width does not depend on what is inside.', 'contain-layout': 'The layout stays inside.', 'contain-paint': 'Nothing is drawn outside the box.', 'contain-style': 'Counters stay inside.',
  'touch-pan-x': 'A finger can scroll sideways.', 'touch-pan-y': 'A finger can scroll up and down.', 'touch-pan-up': 'A finger can scroll up.', 'touch-pan-down': 'A finger can scroll down.', 'touch-pan-left': 'A finger can scroll left.', 'touch-pan-right': 'A finger can scroll right.', 'touch-pinch-zoom': 'Two fingers can zoom.',
};
const BIG = { '2xs': 'Almost invisible', xs: 'Tiny', sm: 'Small', md: 'Medium', lg: 'Large', xl: 'Very large', '2xl': 'The largest' }, SIDE = { t: 'top', b: 'bottom', l: 'left', r: 'right', tl: 'top left', tr: 'top right', bl: 'bottom left', br: 'bottom right' };
function twSay(name, p, v = '') {
  if (TWSAY[name]) return TWSAY[name]; const last = name.split('-').pop(); let m;
  if (m = /^bg-(linear|gradient)-to-(\w+)$/.exec(name)) return `The blend goes to the ${SIDE[m[2]]}.`;
  if (m = /^(drop-|inset-|text-)?shadow(?:-(\w+))?$/.exec(name)) return BIG[m[2] || 'sm'] ? `${BIG[m[2] || 'sm']} ${m[1] === 'inset-' ? 'shadow inside' : m[1] === 'text-' ? 'shadow behind the letters' : 'shadow'}.` : 'No shadow.';
  if (m = /^(backdrop-)?blur(?:-(\w+))?$/.exec(name)) { const n = TWS.blur[m[2] || 'sm']; return n ? `Blurs ${m[1] ? 'what is behind ' : ''}by ${n}px.` : 'No blur.'; }
  if (m = /^bg-(conic|linear|radial)(?:-(\d+))?$/.exec(name)) return { conic: 'The blend goes around a circle', linear: 'The blend goes in a straight line', radial: 'The blend goes from the middle out' }[m[1]] + (m[2] ? `, starting at ${m[2]} degrees.` : '.');
  if (m = /^(?:backdrop-)?hue-rotate-(\d+)$/.exec(name)) return `Moves every colour ${m[1]} degrees around the colour circle.`;
  if (m = /^(?:backdrop-)?(contrast|brightness|saturate|grayscale|invert|sepia)(?:-(\d+))?$/.exec(name)) return `${{ contrast: 'Light and dark', brightness: 'Light', saturate: 'Colour strength', grayscale: 'Black and white', invert: 'Opposite colours', sepia: 'Old brown photo' }[m[1]]}: ${m[2] || 100}%.`;
  if (/infinity/.test(v)) return 'As round as possible: a pill or a circle.';
  if (m = /^var\(--(radius|text|container|font-weight|tracking|leading)-(\w+)\)$/.exec(v)) { const n = TWS[m[1]][m[2]]; if (n !== undefined) return `${p}: ${n}${/radius|text|container/.test(m[1]) ? 'px' : ''}`; }
  if (m = /^calc\(var\(--spacing\) \* (-?[\d.]+)\)$/.exec(v)) return `${p}: ${m[1] * 4}px`;
  if (/style$/.test(p) && /^\d+$/.test(last)) return `${last}px thick.`;
  return /var\(|calc\(/.test(v) ? `${name.replace(/-/g, ' ')}.` : `${p}: ${v}`;
}
function twFamilies(c) {
  const out = [], done = new Set();
  for (const k of c.own.split(/\s+/)) {
    const hit = REF.tw.find(r => r[0] === k); if (!hit || hit[2]) continue; const [, p] = firstDecl(hit[1]), stem = k.includes('-') ? k.slice(0, k.lastIndexOf('-') + 1) : ''; if (!p || done.has(p + stem)) continue; done.add(p + stem);
    let all = REF.tw.filter(r => !r[2] && firstDecl(r[1])[1] === p && r[0].startsWith(stem) && !/^-|\[/.test(r[0]));
    if (all.length > 18) { const n = all.length / 18; all = all.filter((r, i) => r[0] === k || (i / n | 0) !== ((i - 1) / n | 0)); }
    if (all.length > 2) out.push({ key: k, items: all.map(r => { const v = firstDecl(r[1])[2]?.trim(), m = VALUES.css[p]?.find(x => x.v === v)?.m; return { v: r[0], m: m || twSay(r[0], p, v) }; }) });
  }
  return out.slice(0, 3);
}
function allValues(c) {
  const w = c.lesson.world.id;
  if (w === 'css') return cssNames(c).map(p => valueList('css', p, VALUES.css[p], true)).join('');
  if (w === 'tw') return twFamilies(c).map(f => valueList('tw', f.key, f.items, true)).join('');
  if (w !== 'html') return '';
  const seen = new Set(), own = ownTags(c), out = [], d = new DOMParser().parseFromString(c.code.replace(/<!--[\s\S]*?-->/g, ''), 'text/html');
  for (const e of d.querySelectorAll('*')) for (const { name: a } of e.attributes) {
    const k = `${e.localName}:${a}`, list = VALUES.html[k] || VALUES.html[a], named = new RegExp(`(^|[^\\w-])${a}($|[^\\w-])`).test(c.name + ' ' + c.desc); if (!list || seen.has(k) || !(named || own.includes(e.localName))) continue; seen.add(k);
    out.push([named, valueList('html', k, list, named && !/^type="/.test(c.name))]);
  }
  return out.sort((a, b) => b[0] - a[0]).map(x => x[1]).join('');
}
function markValues() { $$('.values').forEach(d => { const is = d.dataset.kind === 'tw' ? d.dataset.key : nowIs(code(), d.dataset.kind, d.dataset.key); d.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === is)); }); }
$('#below').addEventListener('click', e => {
  const b = e.target.closest('.vlist button'); if (!b) return; const d = b.closest('.values'), { kind, key } = d.dataset; beep('tick');
  setCode(withValue(code(), kind, key, b.dataset.v, key), { tw: mode, keep: true }); if (kind === 'tw') d.dataset.key = b.dataset.v; markValues();
  const r = $('#stage').getBoundingClientRect(); if (r.top > innerHeight - 120 || r.bottom < 160) $('#right').scrollIntoView({ behavior: 'smooth', block: 'start' });
});
// the block under the code: everything else that appears in it
function restWhy(c) {
  const w = c.lesson.world.id, own = ownTags(c), out = [];
  const tags = codeTags(c.code).filter(t => !own.includes(t));
  if (w === 'html') tags.forEach(t => { const k = tagCard(t); out.push(row(`<${t}>`, WT[t].what, WW(WT[t].why, WT[t].when), !k || !S.seen[k.id] || (!own.length && tags.length < 5))); });
  if (w === 'css' || w === 'design') {
    const css = (c.code.split('/* new */')[1] || c.code).split('</style>')[0], seen = new Set();
    for (const m of css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:^|[{;\s])([a-z-]+)\s*:\s*[^;{}]+[;}]/g)) { const i = propInfo(m[1]); if (i && !seen.has(i)) { seen.add(i); out.push(row(m[1], i.what, WW('', i.when) + (VALUES.css[m[1]] && !(w === 'css' && cssNames(c).includes(m[1])) ? valueList('css', m[1], VALUES.css[m[1]]) : ''), w === 'css')); } }
  }
  if (w === 'tw') {
    const src = c.own || [...c.code.matchAll(/class="([^"]*)"/g)].map(m => m[1]).join(' '), seen = new Set();
    for (const k of src.split(/\s+/)) { if (!k || seen.has(k) || seen.size > 13) continue; const i = classInfo(k); if (!i) continue; seen.add(k); const p = propInfo(i.prop); out.push(row(k, i.what || (p ? p.what : `Sets ${i.prop}.`), `<p><b>In CSS:</b> <code>${esc(i.css || i.prop)}</code></p>${p ? WW('', p.when) : ''}`, !!c.own)); }
  }
  if (!out.length) return '';
  return `<section class="why"><h3>${w === 'html' ? 'Other tags in this code, and why they are there' : w !== 'tw' ? 'What each property does, and when to use it' : 'What each class does'}</h3>${out.join('')}</section>`;
}

const { drill, mistake } = makeDrills({ classInfo, propInfo });

// ---------- the final project ----------
const PJ = PROJECT.trim().split(/^# /m).filter(Boolean).map(b => { const [top, ex] = b.split('\n---\n'), [h, ...g] = top.trim().split('\n'), [title, part, task] = h.split(' | '); return { title, part, task, ex: ex.trim(), goals: g.map(x => { const i = x.indexOf(' => '); return { label: x.slice(0, i), test: x.slice(i + 4) }; }) }; });
const slot = i => PJ[i].part === 'tw' ? 'tw' : 'page';
const PARTS = [['html', 'Part 1: HTML'], ['css', 'Part 2: CSS'], ['tw', 'Part 3: Tailwind']];
const CODE = LESSONS.filter(l => l.world.id !== 'design' && !l.extra); // the project needs the first 58 levels; later additions never lock it again
const openProject = () => CODE.every(l => stars(l) === 3);
function project() {
  const P = S.proj ||= { at: 0, ok: {}, page: '', tw: '' };
  if (!openProject()) {
    const left = CODE.filter(l => stars(l) < 3);
    return page(`<div class="plain"><div><h1>Final project: your own website</h1><p style="margin-top:8px;max-width:70ch">You will build a complete website in ${PJ.length} steps, alone, using everything the game taught you. First by hand with HTML and CSS, then again with Tailwind. It opens when every HTML, CSS and Tailwind level has its three stars.</p></div>
    <div class="wp"><div><span>Levels finished</span><span>${CODE.length - left.length} of ${CODE.length}</span></div><span class="bar"><i style="width:${(CODE.length - left.length) / CODE.length * 100}%"></i></span></div><div class="row"><a class="btn go" href="#${left[0].id}">Next level: ${esc(left[0].title)}</a></div>
    <h2>What you will build</h2><div class="badges">${PARTS.map(([k, t]) => `<div><b>${t}</b><ol>${PJ.filter(s => s.part === k).map(s => `<li>${esc(s.title)}</li>`).join('')}</ol></div>`).join('')}</div>
    <h2>Still to finish</h2><div class="row">${left.map(l => `<a class="btn" href="#${l.id}">${l.world.name} ${l.n}: ${esc(l.title)}, ${stars(l)} of 3 stars</a>`).join('')}</div></div>`);
  }
  const i = P.at, T = PJ[i], k = slot(i), tw = k === 'tw'; let tm, won = false;
  work('learn'); $('#typeit').hidden = true;
  const top = () => head(COLORS[T.part], `<div class="row"><div><h1>Final project: ${esc(T.title)}</h1><p>${PARTS.find(p => p[0] === T.part)[1]}. Step ${i + 1} of ${PJ.length}. Your code is saved as you type.</p></div></div>`); top();
  $('#side').innerHTML = `<h2>Steps</h2><div class="chips">${PJ.map((s, n) => `<button type="button" data-n="${n}" class="${P.ok[n] ? 'seen' : ''}" aria-pressed="${n === i}" ${n && !P.ok[n - 1] && !P.ok[n] ? 'disabled' : ''}>${n + 1}. ${esc(s.title)}</button>`).join('')}</div>`; $('#ctx').innerHTML = `<div class="say"><h2>${esc(T.title)}</h2><p>${fmt(T.task)}</p><ul class="goals turn">${T.goals.map(g => `<li>${esc(g.label)}</li>`).join('')}</ul></div>`;
  $('#side .chips').onclick = e => { const b = e.target.closest('button'); if (b && !b.disabled) { P.at = +b.dataset.n; save(); project(); } };
  $('#below').innerHTML = `<div id="won"></div><details class="hint"><summary>Stuck? See one way to do it</summary><p>${T.part === 'css' ? 'This goes inside your style tag. HTML, if any, goes in main.' : i ? 'Add this to the code you already have.' : 'Read it, then write your own.'}</p><pre class="css">${esc(T.ex.replace(/^=== *$/m, '<!-- and in main: -->'))}</pre></details>`;
  const check = async () => {
    const r = await grade(T.goals); if (!r || view !== 'project' || P.at !== i || !$('.goals')) return;
    $$('.goals li').forEach((li, n) => { li.className = r[n] ? 'ok' : ''; }); if (!r.every(Boolean)) { won = false; $('#won').innerHTML = ''; return; } if (won) return;
    const last = i === PJ.length - 1 || PJ[i + 1].part !== T.part && T.part !== 'html';
    if (last) { // the whole page must still pass
      const broken = []; for (let n = 0; n <= i; n++) if (slot(n) === k) { const a = await grade(PJ[n].goals); a?.forEach((x, m) => { if (!x) broken.push(`Step ${n + 1}: ${PJ[n].goals[m].label}`); }); }
      if (view !== 'project' || P.at !== i || !$('#won')) return;
      if (broken.length) { $('#won').innerHTML = `<div class="win"><p class="big">Almost! These earlier goals broke:</p><p>${broken.map(esc).join('<br>')}</p></div>`; return; }
    }
    won = true; const fresh = !P.ok[i]; P.ok[i] = 1; const done = PJ.every((_, n) => P.ok[n]); if (done) P.done = 1;
    gain(fresh ? 80 : 0, fresh ? 'Step complete!' : ''); if (fresh) { beep('win'); confetti('Step done'); } save();
    $('#won').innerHTML = done && last && tw ? `<div class="win"><p class="big">You built a website. Twice!</p><p>You started with one paragraph. Now you can write HTML, style it with CSS and build with Tailwind. Copy your code, save it as index.html and open it in any browser.</p><div class="row"><button class="go" id="c1">Copy my HTML and CSS site</button><button id="c2">Copy my Tailwind site</button><a class="btn" href="#progress">See my badges</a></div></div>` : `<div class="win"><p class="big">Step ${i + 1} complete</p><div class="row"><button class="go" id="nx">Next: ${esc(PJ[i + 1]?.title || '')}</button></div></div>`;
    if ($('#nx')) $('#nx').onclick = () => { P.at = i + 1; save(); project(); scrollTo(0, 0); };
    const cp = t => navigator.clipboard.writeText(t).then(() => toast('Copied. Save it as index.html'), () => toast('Copying was blocked. Use the Copy button above the code.'));
    if ($('#c1')) { $('#c1').onclick = () => cp(P.page); $('#c2').onclick = () => cp('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="UTF-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>My website</title>\n<script src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4"><\/script>\n</head>\n<body>\n' + P.tw + '\n</body>\n</html>'); }
  };
  onChange = () => { P[k] = code(); save(); clearTimeout(tm); tm = setTimeout(check, 300); };
  setCode(P[k] || (tw ? '<style type="text/tailwindcss">\n\n</style>\n' : ''), { tw });
}

// library: the cards, plus an A to Z made from the official lists
let q = '', shelf = 'cards';
const DEMO = '<div class="demo">\n  <b>One</b> The quick brown fox jumps over the lazy dog. <i>Two</i> Then it sleeps all day in the warm sun.\n</div>';
const cardFor = name => { const parts = name.split('-'); while (parts.length) { const p = parts.join('-').replace(/[^\w-]/g, ''), re = new RegExp('(^|[^\\w-])' + p + '($|[^\\w-])'), here = CARDS.filter(c => c.lesson.world.id === shelf); const c = here.find(c => re.test(c.name)) || here.find(c => re.test(c.desc)); if (c) return c; parts.pop(); } };
const moreLink = c => c ? ` <a href="#${c.lesson.id}" data-card="${esc(c.id)}">Learn it: ${esc(c.name)}</a>` : '';
function library() {
  work('libv'); head('#4d6069', `<div class="row"><div><h1>Library</h1><p>Search, click, and see it live.</p></div><div class="steps">${[['cards', `Cards ${CARDS.length}`], ['css', `CSS A to Z ${REF.css.length}`], ['tw', `Tailwind A to Z ${REF.tw.length}`]].map(([k, t]) => `<button type="button" data-shelf="${k}" aria-pressed="${shelf === k}">${t}</button>`).join('')}</div></div>`);
  $('#side').innerHTML = `<input type="search" id="find" aria-label="Search the library" placeholder="Search: table, shadow, hover"><div class="lib"></div>`; $('#ctx').innerHTML = '<div class="say"></div>';
  const f = $('#find'); f.value = q;
  const list = () => {
    q = f.value; const s = q.trim().toLowerCase(), by = new Map(); let top = -1;
    const put = (k, i, t) => { if (top < 0) top = i; const b = `<button type="button" data-c="${i}">${esc(t)}</button>`; by.has(k) ? by.get(k).push(b) : by.set(k, [b]); };
    if (shelf === 'cards') CARDS.filter(c => !s || (c.name + ' ' + c.desc + ' ' + c.lesson.title).toLowerCase().includes(s)).sort((a, b) => s ? b.name.toLowerCase().includes(s) - a.name.toLowerCase().includes(s) : 0).forEach(c => put(`${c.lesson.world.name}: ${c.lesson.title}`, CARDS.indexOf(c), c.name));
    else REF[shelf].forEach((r, i) => { if (!s || (r[0] + ' ' + [].concat(r[1]).join(' ')).toLowerCase().includes(s)) put(r[0].replace('@', '')[0].toUpperCase(), i, r[0]); });
    $('.lib').innerHTML = by.size ? [...by].map(([k, bs]) => `<div><h3>${esc(k)}</h3><div class="chips">${bs.join('')}</div></div>`).join('') : `<p>Nothing found for "${esc(q)}". Try a shorter word or another list.</p>`;
    return top;
  };
  const open = i => {
    if (i < 0) return; $$('.lib button').forEach(b => b.setAttribute('aria-pressed', +b.dataset.c === i)); $('#below').innerHTML = '';
    if (shelf === 'cards') { const c = CARDS[i]; $('.say').innerHTML = `<h2>${esc(c.name)}</h2><p>${fmt(c.desc)} <a href="#${c.lesson.id}" data-card="${esc(c.id)}">Go to this level</a></p>${mainWhy(c)}`; $('#below').innerHTML = restWhy(c); return setCode(c.code, { tw: c.lesson.world.id === 'tw' }); }
    const [name, x, extra] = REF[shelf][i];
    if (shelf === 'tw') {
      const p = propInfo(classInfo(name)?.prop || '');
      $('.say').innerHTML = `<h2>${esc(name)}</h2><p>${p ? esc(p.what) : ''}${moreLink(cardFor(name))}</p>${p ? `<div class="www">${WW('', p.when)}</div>` : ''}<pre class="css">${esc(x)}</pre>${extra ? '<p>Works with every colour and shade, such as teal-600.</p>' : /-\d/.test(name) ? '<p>Other sizes work too: change the number.</p>' : ''}`;
      return setCode(`<div class="bg-teal-100 border-orange-500 p-4 ${name}">\n  <b>One</b> The quick brown fox jumps over the lazy dog. <i>Two</i> Then it sleeps in the sun.\n</div>`, { tw: true });
    }
    const p = propInfo(name), known = CSS.supports(name, 'inherit'), vals = x.filter(v => CSS.supports(name, v));
    const css = v => `<style>\n.demo {\n  background: lightyellow;\n  border: 2px solid teal;\n  padding: 12px;\n  ${name}: ${v};\n}\n</style>\n\n${DEMO}`;
    $('.say').innerHTML = `<h2>${esc(name)}</h2><p>${p ? esc(p.what) : ''} ${known ? '' : 'Your browser does not support this one yet. '}${moreLink(cardFor(name))}</p>${p ? `<div class="www">${WW('', p.when)}</div>` : ''}${vals.length ? '<p>Click a value to try it.</p>' : ''}<div class="chips vals">${vals.map((v, n) => `<button type="button" aria-pressed="${!n}">${esc(v)}</button>`).join('')}</div>${extra ? `<p>Official syntax: <code>${esc(extra)}${extra.length === 200 ? '…' : ''}</code></p>` : ''}`;
    $('.vals').onclick = e => { const b = e.target.closest('button'); if (!b) return; $$('.vals button').forEach(z => z.setAttribute('aria-pressed', z === b)); beep('tick'); setCode(css(b.textContent)); };
    setCode(css(vals[0] || 'initial'));
  };
  f.oninput = list; $('.lib').onclick = e => { const b = e.target.closest('button'); if (b) { beep('tick'); open(+b.dataset.c); } };
  open(list());
}
// jump straight to a card
let jump = null;
document.addEventListener('click', e => { const a = e.target.closest?.('[data-card]'); if (!a) return; jump = a.dataset.card; if (location.hash === a.getAttribute('href')) route(); });

// playground
const START = { 'Blank page': ['', false], 'HTML and CSS page': [LESSONS.find(l => l.id === 'css-project-profile-card').cards[3].code, false], 'Tailwind page': ['', true], 'Animation': [CARDS.find(c => c.name === 'Bounce').code, false], 'Flexbox': [CARDS.find(c => c.name === 'Perfect centring').code, false] };
START['Blank page'][0] = CARDS.find(c => c.name === 'The perfect head').code; START['Tailwind page'][0] = CARDS.find(c => c.name === 'Product card').code;
function playground() {
  work(); head('#4d6069', `<h1>Playground</h1><p>Write anything. Your code is saved in this browser. Practice files: cat.jpg, beach.jpg, logo.png, song.mp3, movie.mp4.</p>`);
  $('#ctx').innerHTML = `<div class="row"><label for="tpl"><b>Start from</b></label><select id="tpl"><option value="">Choose a starter</option>${Object.keys(START).map(k => `<option>${k}</option>`).join('')}</select></div>`;
  $('#tpl').onchange = e => { const t = START[e.target.value]; if (!t) return; S.play = t[0]; S.playTw = t[1]; save(); $('#twon').checked = t[1]; setCode(t[0], { tw: t[1] }); };
  if (!S.play) { [S.play, S.playTw] = START['HTML and CSS page']; }
  $('#twon').checked = S.playTw; setCode(S.play, { tw: S.playTw });
}

// arcade
const BUGS = [
  ['<h1>Welcome<h1>\n<p>Nice to see you</p>', 0, 'The closing tag needs a slash: </h1>.'],
  ['<ul>\n  <li>Milk</li>\n  <p>Eggs</p>\n</ul>', 2, 'Only <li> may sit directly inside <ul>.'],
  ['<img src="cat.jpg" alt="Cat>\n<p>My cat</p>', 0, 'The quote after Cat is missing.'],
  ['<label for="mail">Email</label>\n<input id="email" type="email">', 1, 'The id must be the same as the label\'s for: mail.'],
  ['<p>\n  I am <strong>very <em>happy</strong></em>\n</p>', 1, 'Close the inner tag first: </em></strong>.'],
  ['<a src="about.html">About</a>\n<a href="shop.html">Shop</a>', 0, 'Links use href, not src.'],
  ['<table>\n  <tr>\n    <li>One</li>\n    <td>Two</td>\n  </tr>\n</table>', 2, 'Table cells are <td> or <th>.'],
  ['<form>\n  <input name="a">\n  <button type="reset">Send my order</button>\n</form>', 2, 'reset clears the form. It should be type="submit".'],
  ['.card {\n  color: white\n  background: teal;\n}', 1, 'The semicolon after white is missing.'],
  ['<style>\n  title { color: red; }\n</style>\n<h1 class="title">Hi</h1>', 1, 'A class selector starts with a dot: .title.'],
  ['.box {\n  width: 200;\n  height: 100px;\n}', 1, 'Lengths need a unit: 200px.'],
  ['.menu {\n  align-items: center;\n  display: block;\n  gap: 10px;\n}', 2, 'align-items and gap need display: flex or grid here.'],
  ['a:hover {\n  colour: red;\n}', 1, 'CSS uses the American spelling: color.'],
  ['.box {\n  animation: spin 1s infinite;\n}\n@keyframes spinning {\n  to { rotate: 360deg; }\n}', 3, 'The names must match: spin.'],
  ['.badge {\n  position: static;\n  top: 0;\n  right: 0;\n}', 1, 'top and right do nothing on a static element. Use absolute.'],
  ['.a {\n  width: calc(100%-20px);\n}', 1, 'calc needs spaces around the minus.'],
  ['@media (max-width: 600px {\n  nav { display: none; }\n}', 0, 'The closing bracket is missing after 600px.'],
  [':root { brand: tomato; }\nh1 { color: var(--brand); }', 0, 'Variables start with two dashes: --brand.'],
  ['p::before {\n  color: red;\n  contents: "Hi";\n}', 2, 'The property is content.'],
  ['<div class="bg-teal-600 text-white p-4px">\n  Hello\n</div>', 0, 'It is p-4, or p-[4px] for exactly 4 pixels.'],
  ['<button\n  class="hover-bg-red-500 p-4">\n  Go\n</button>', 1, 'State prefixes use a colon: hover:bg-red-500.'],
  ['<div class="flex">\n  <div class="group-hover:text-red-500">A</div>\n</div>', 0, 'group-hover needs the class group on the parent.'],
  ['<div class="w-[calc(100% - 2rem)]">\n  Wide\n</div>', 0, 'No spaces inside brackets. Use underscores: w-[calc(100%_-_2rem)].'],
  ['@theme {\n  color-brand: #e11d48;\n}', 1, 'Theme names start with two dashes: --color-brand.'],
];
const LOOK = ['css-animation-gallery', 'css-filters-blends-and-shapes', 'css-transforms', 'css-backgrounds-and-gradients', 'css-flexbox', 'html-headings-and-text', 'html-every-input-type', 'tw-movement', 'tw-backgrounds-filters-and-masks'];
const SKIP = /^(Combine|No transition|Hover|@ |matrix|translate, rotate|background \(|background-color|background-attachment|background-origin|gap|margin auto|display: flex|flex-shrink|flex \(|flex-basis|flex-grow|align-content|transition|duration|ease|delay|origin|Your own|One-time|3D|starting|transform-origin|image-rendering|<span>|<div>|<b>|<i>|<em>|<strong>|<p>|<h1>|type="(text|url|tel|hidden|submit|image|button|email|search)"|bg-|mix-)/;
function arcade() {
  const g = (k, t, d, sym, c) => `<div class="game" style="background:${c}"><div><h2>${t}</h2><p style="margin-top:6px">${d}</p></div><div class="mono" aria-hidden="true">${sym}</div><div class="row"><button class="go" data-g="${k}">Play</button><small>Best: ${S.best[k] || 0}</small></div></div>`;
  page(`<div class="plain"><div><h1>Arcade</h1><p style="margin-top:8px">Quick rounds with everything from all three worlds. Each right answer earns XP.</p></div><div class="games">${g('rush', 'Tag rush', '60 seconds. Read the clue, pick the tag, property or class.', '&lt;?&gt;', COLORS.html)}${g('look', 'What made this?', 'Look at the live preview and name the code behind it. Three hearts.', '{ ◐ }', COLORS.css)}${g('bugs', 'Bug hunt', 'One line is broken. Find it. Three hearts.', '&lt;/oops', COLORS.tw)}</div></div>`);
  $('.games').onclick = e => { const b = e.target.closest('[data-g]'); if (b) ({ rush, look, bugs })[b.dataset.g](); };
}
let clock;
function round(name, k, cls, col, ask, secs) {
  clearInterval(clock); work(cls); head(col, `<div class="row"><h1>${name}</h1><a class="btn" href="#arcade" id="quit">Leave</a></div>`); $('#quit').onclick = e => { e.preventDefault(); clearInterval(clock); arcade(); };
  let score = 0, hearts = 3, left = secs, over = false;
  const stat = () => `<b>${score} right</b><span ${secs ? '' : 'class="hearts"'}>${secs ? left + ' seconds' : '♥'.repeat(hearts) + '♡'.repeat(3 - hearts)}</span>`;
  $('#ctx').innerHTML = `<div class="quiz"><div class="row" id="st" style="justify-content:space-between">${stat()}</div><div id="q" class="quiz"></div></div>`;
  const end = why => {
    if (over) return; over = true; clearInterval(clock); const rec = score > (S.best[k] || 0); if (rec) S.best[k] = score;
    gain(score * 4, `${score} right!`); if (rec && score) { confetti('New record'); beep('win'); }
    $('#work').className = 'solo noed'; $('#ctx').innerHTML = `<div class="win"><p class="big">${why || 'Round over'}: ${score} right</p><p>${rec && score ? 'A new best score!' : `Your best is ${S.best[k] || 0}.`}</p><div class="row"><button class="go" id="again">Play again</button><a class="btn" id="out" href="#arcade">All games</a></div></div>`;
    $('#again').onclick = () => ({ rush, look, bugs })[k](); $('#out').onclick = e => { e.preventDefault(); arcade(); };
  };
  const next = () => { if (over) return; if (ask($('#q'), (ok, fb, why) => {
    if (over) return; ok ? score++ : hearts--; $('#st').innerHTML = stat();
    if (secs) return setTimeout(next, ok ? 350 : 1100);
    fb.innerHTML = `<p style="margin-bottom:12px"><b>${ok ? 'Correct!' : 'Not quite.'}</b> ${why || ''}</p><button class="go">Next</button>`; const b = fb.querySelector('button'); b.onclick = () => hearts ? next() : end(); b.focus();
  }) === false) end('You finished them all'); };
  if (secs) clock = setInterval(() => { if (!$('#st')) return clearInterval(clock); left--; $('#st').innerHTML = stat(); if (left <= 0) end('Time is up'); }, 1000);
  next();
}
function rush() {
  const pool = shuffle(goodCards(CARDS.filter(c => c.lesson.world.id !== 'design'))); let i = 0;
  round('Tag rush', 'rush', 'solo noed', COLORS.html, (el, done) => { if (i >= pool.length) return false; const c = pool[i++]; question(el, askCard(c, CARDS.filter(x => x.lesson.world === c.lesson.world)), ok => done(ok)); }, 60);
}
function look() {
  const pool = shuffle(CARDS.filter(c => LOOK.includes(c.lesson.id) && !SKIP.test(c.name))); let i = 0;
  round('What made this?', 'look', 'noed', COLORS.css, (el, done) => {
    if (i >= pool.length) return false; const c = pool[i++], sib = pool.filter(x => x.lesson === c.lesson && x !== c);
    setCode(c.code, { tw: c.lesson.world.id === 'tw' }); question(el, { q: 'What made this preview?', opts: [c.name, ...pick(sib, 3).map(x => x.name)] }, (ok, fb) => done(ok, fb, fmt(c.desc)));
  });
}
function bugs() {
  const pool = shuffle(BUGS); let i = 0;
  round('Bug hunt', 'bugs', 'solo noed', COLORS.tw, (el, done) => {
    if (i >= pool.length) return false; const [c, bad, why] = pool[i++];
    el.innerHTML = `<h2>Click the broken line</h2><div class="lines">${c.split('\n').map((l, k) => `<button type="button" data-i="${k}">${esc(l)}</button>`).join('')}</div><div class="fb" aria-live="polite"></div>`;
    el.querySelector('.lines').onclick = e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const ok = +b.dataset.i === bad; beep(ok ? 'ok' : 'bad'); el.querySelectorAll('.lines button').forEach((x, k) => { x.disabled = true; if (k === bad) x.classList.add('right-a'); }); if (!ok) b.classList.add('wrong-a'); done(ok, el.querySelector('.fb'), esc(why)); };
  });
}

// progress
function progress() {
  const st = LESSONS.reduce((a, l) => a + stars(l), 0);
  page(`<div class="plain"><h1>Your progress</h1><div class="stats"><div><b>${S.xp}</b>XP</div><div><b>${st}</b>of ${LESSONS.length * 3} stars</div><div><b>${Object.keys(S.seen).length}</b>of ${CARDS.length} cards</div><div><b>${Object.keys(S.wrote).length}</b>written by you</div><div><b>${streak()}</b>day streak</div></div>
  <div class="wp">${WORLDS.map(w => `<div><span>${w.name}</span><span>${worldPct(w)}%</span></div><span class="bar"><i style="width:${worldPct(w)}%;background:${COLORS[w.id]}"></i></span>`).join('')}</div>
  <h2>Badges</h2><div class="badges">${BADGES.map(([b, d]) => `<div class="${S.badges[b] ? 'got' : ''}"><b>${b}</b>${d}</div>`).join('')}</div>
  <h2>Animations</h2><p>The opening flower, drifting tags and soft movement. The bot still watches your cursor when they are off.</p><div class="row"><button type="button" id="calm">${S.calm ? 'Turn effects on' : 'Turn effects off'}</button></div>
  <h2>Move to another computer</h2><p>Progress is kept in this browser. Copy your save code, open the game on the other computer, paste it here and press Load.</p><textarea class="txt-in mono" id="savebox" rows="4" aria-label="Save code"></textarea><div class="row"><button id="cp">Copy save code</button><button id="ld">Load save code</button></div></div>`);
  const enc = () => btoa(unescape(encodeURIComponent(JSON.stringify(S)))), box = $('#savebox');
  $('#calm').onclick = e => { S.calm = !S.calm; save(); FX.setOff(S.calm); e.target.textContent = S.calm ? 'Turn effects on' : 'Turn effects off'; };
  $('#cp').onclick = () => { box.value = enc(); box.select(); navigator.clipboard.writeText(box.value).then(() => toast('Save code copied'), () => toast('Press Ctrl or Cmd + C to copy')); };
  $('#ld').onclick = () => { try { const o = JSON.parse(decodeURIComponent(escape(atob(box.value.trim())))); if (typeof o.xp !== 'number') throw 0; S = { ...blank, ...o }; FX.setOff(S.calm); save(); hud(); progress(); toast('Progress loaded'); } catch { toast('That is not a full save code. Copy it again.'); } };
}

function route() {
  clearInterval(clock); clearInterval(typing); typing = 0; step = '';
  const h = location.hash.slice(1) || 'map', les = LESSONS.find(l => l.id === h); view = les ? 'lesson' : h;
  const nav = les ? (les.world.id === 'design' ? 'design' : 'map') : h; $$('.top nav a').forEach(a => { const on = a.getAttribute('href') === '#' + nav; a.classList.toggle('on', on); on ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  if (les) { const k = les.cards.findIndex(c => c.id === jump); jump = null; lesson(les, 'learn', k < 0 ? undefined : k); }
  else ({ design, library, playground, arcade, progress, project })[h]?.() ?? (view === 'map' || !['design', 'library', 'playground', 'arcade', 'progress', 'project'].includes(h) ? map() : 0);
  scrollTo(0, 0); FX.enter();
}
addEventListener('hashchange', route);
$('.top').addEventListener('click', e => { const a = e.target.closest('a'); if (a && a.getAttribute('href') === (location.hash || '#map')) route(); });
FX.setOff(S.calm); hud(); route();

// used by the automatic test: run every build's answer through the real checker
window.tagQuest = { fmt, esc, colour, code, factTable, toFrame, withFiles, frame, stars, nextLesson, worldPct, openProject, get tw() { return mode; }, get now() { return { view, step, writing, lesson: view === 'lesson' ? L : null, card: view === 'lesson' && step === 'learn' ? L.cards[ci] : null, asked: document.querySelector('.opts') ? asked : null }; }, allValues, withValue, cssNames, twFamilies, drill, mistake, PJ, WT, WP, propInfo, codeTags, restWhy, classInfo, get S() { return S; }, LESSONS, CARDS, BUGS, setCode, grade, goodCards, LOOK, SKIP };
}
