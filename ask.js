// The assistant: a floating button on every page. It answers from everything on this site, and it can see
// the page that is open (level, code, live preview, quiz question). Nothing is sent anywhere.
// answer(question) returns { html, more: [next questions], ctx: text for Chrome's own AI, sure: true | false }.
{
const T = window.tagQuest, { fmt, esc, colour, factTable, LESSONS, CARDS, WT, WP, propInfo, classInfo } = T, $ = s => document.querySelector(s);
const plain = s => String(s).replace(/(^|[^\\])\*/g, '$1').replace(/\\\*/g, '*');
const lines = s => s.trim().split('\n');
const EXACT = Object.fromEntries(lines(KNOW.prop).map(l => { const i = l.indexOf('='); return [l.slice(0, i), l.slice(i + 1)]; }));
const ATTR = Object.fromEntries(lines(KNOW.attr).map(l => { const i = l.indexOf(': '); return [l.slice(0, i), l.slice(i + 2).split('; ').map(a => { const j = a.indexOf('='); return [a.slice(0, j), a.slice(j + 1)]; })]; }));
const ATTRS = {}; for (const t in ATTR) for (const [a, m] of ATTR[t]) (ATTRS[a] ||= []).push([t, m]); KNOW.global.forEach(([a, m]) => { if (/^[a-z]+$/.test(a)) (ATTRS[a] ||= []).push(['every tag', m]); });
const FAQ = KNOW.faq.split(/^# /m).slice(1).map(b => { const [h, text, ...code] = b.trim().split('\n'), [words, title] = h.split(' | '); return { words, title, text, code: code.join('\n') }; });
const PROPS = new Map(REF.css.map(r => [r[0], r])), CLASSES = new Map(REF.tw.map(r => [r[0], r]));
const says = p => { if (EXACT[p]) return EXACT[p]; if (WP[p]) return WP[p].what; const s = Object.keys(EXACT).find(k => k.endsWith('*') && p.startsWith(k.slice(0, -1))); return s ? EXACT[s] : propInfo(p)?.what || ''; };

// ---------- words ----------
const STOP = new Set('a an the is are was be do does did i me my you your we it its this that these those of to in on at for from with and or as by if then so can could should would will shall what whats which who when where why how tell explain show give please want need know about there here have has had not no yes use used using uses get got make makes mean means meaning into out just only also any some all more most very much many one thing things like work works explain define definition example examples between them they his her am im design css html tailwind website web page site write put difference vs versus compare better happen happens happening add create build write change set choose apply show new called called kya hai kaise kare karna ka ki ke ko hota hoti matlab batao mujhe aur mein se'.split(' '));
const SAME = { colour: 'color', colours: 'color', colors: 'color', centre: 'center', centring: 'center', centering: 'center', centered: 'center', middle: 'center', picture: 'image', pictures: 'image', photo: 'image', photos: 'image', img: 'image', images: 'image', pic: 'image', button: 'button', btn: 'button', letters: 'font', text: 'text', gray: 'grey', rounded: 'round', corners: 'round', corner: 'round', links: 'link', hyperlink: 'link', anchor: 'link', animations: 'animation', animate: 'animation', animated: 'animation', animating: 'animation', transitions: 'transition', shadows: 'shadow', borders: 'border', lists: 'list', tables: 'table', forms: 'form', selectors: 'selector', priority: 'specificity', precedence: 'specificity', stronger: 'specificity', strongest: 'specificity', order: 'order', screens: 'screen', mobile: 'phone', phones: 'phone', responsive: 'responsive', navigation: 'nav', navbar: 'nav', menu: 'nav', film: 'video', movie: 'video', sound: 'audio', music: 'audio', headings: 'heading', titles: 'title', units: 'unit', variables: 'variable', gradients: 'gradient', backgrounds: 'background', columns: 'column', rows: 'row', gaps: 'gap', spacing: 'space' };
const stem = w => { w = SAME[w] || w; if (w.length > 4) w = w.replace(/(sses)$/, 'ss').replace(/([^s])s$/, '$1').replace(/(..[^aeiou])ing$/, '$1'); return SAME[w] || w; };
const words = s => (plain(s).toLowerCase().replace(/[’']s\b/g, '').match(/[a-z][a-z0-9]*|\d+/g) || []);
const keys = s => words(s).filter(w => !STOP.has(w)).map(stem);

// ---------- everything the site knows, ready to search ----------
const DOCS = [];
const put = (kind, ref, title, body, boost = 1) => { const t = keys(title), b = keys(body), tf = new Map(); t.forEach(w => tf.set(w, (tf.get(w) || 0) + 4)); b.forEach(w => tf.set(w, (tf.get(w) || 0) + 1)); DOCS.push({ kind, ref, tf, len: b.length + t.length * 4, title: new Set(t), boost }); };
FAQ.forEach(f => put('faq', f, f.words + ' ' + f.title, f.text, 1.25));
CARDS.forEach(c => put('card', c, c.name, `${c.desc} ${c.lesson.title} ${(c.facts || []).flat().join(' ')} ${c.why || ''}`, c.lesson.world.id === 'design' ? .8 : 1));
LESSONS.forEach(l => put('level', l, l.title, l.intro, .8));
for (const t in WT) put('tag', t, t, `${WT[t].what} ${WT[t].why} ${WT[t].when}`, .9);
PROPS.forEach((r, p) => put('prop', p, p, says(p) + ' ' + (propInfo(p)?.when || ''), .85));
LESSONS.forEach(l => l.quiz.forEach(q => put('quiz', { ...q, l }, '', q.q + ' ' + q.opts[0], .75)));
const DF = new Map(); DOCS.forEach(d => d.tf.forEach((_, w) => DF.set(w, (DF.get(w) || 0) + 1)));
const AVG = DOCS.reduce((a, d) => a + d.len, 0) / DOCS.length, idf = w => Math.log(1 + (DOCS.length - (DF.get(w) || 0) + .5) / ((DF.get(w) || 0) + .5));
function search(q, n = 5) {
  const ks = [...new Set(keys(q))]; if (!ks.length) return []; const total = ks.reduce((a, w) => a + idf(w), 0);
  return DOCS.map(d => { let s = 0, got = 0; for (const w of ks) { const f = d.tf.get(w); if (!f) continue; const i = idf(w); s += i * f * 2.2 / (f + 1.2 * (.4 + .6 * d.len / AVG)); got += i; } return { ...d, score: s * d.boost * (.4 + got / total), cover: got / total }; }).filter(d => d.score > 0).sort((a, b) => b.score - a.score).slice(0, n);
}

// ---------- small pieces of an answer ----------
const P = s => `<p>${s}</p>`, C = s => `<code>${esc(s)}</code>`;
const block = (code, tw) => `<div class="abit" data-tw="${tw ? 1 : ''}"><pre>${colour(code)}</pre><div class="arow"><button type="button" data-do="see">See the result</button><button type="button" data-do="copy">Copy</button></div></div>`;
const go = c => `<a class="ago" href="#${c.lesson.id}" data-card="${esc(c.id)}">Open the card: ${esc(c.name)}</a>`;
const goLevel = l => `<a class="ago" href="#${l.id}">Open the level: ${esc(l.title)}</a>`;
const rowsOf = (rows, n = 9) => { const r = ([v, m]) => `<tr><th scope="row"><code>${esc(v)}</code></th><td>${esc(m)}</td></tr>`; return `<table>${rows.slice(0, n).map(r).join('')}</table>${rows.length > n ? `<details><summary>${rows.length - n} more</summary><table>${rows.slice(n).map(r).join('')}</table></details>` : ''}`; };
const cardOf = (w, test) => CARDS.find(c => c.lesson.world.id === w && test(c));
const tagCard = t => cardOf('html', c => c.name.startsWith(`<${t}>`)) || cardOf('html', c => c.name.split(/[ ,]+/).includes(`<${t}>`)) || (/^h[2-6]$/.test(t) && cardOf('html', c => c.name.startsWith('<h1>')));
const propCard = p => cardOf('css', c => T.cssNames(c).includes(p) && c.name.startsWith(p)) || cardOf('css', c => T.cssNames(c).includes(p)) || cardOf('css', c => new RegExp(`(^|[^\\w-])${p}($|[^\\w-])`).test(c.name));

// ---------- find the thing the question is about ----------
// everyday words that are also tags or properties: only a tag when the question says so, or is very short
const PLAINWORD = new Set('a b i s p q u address area article aside audio base body button canvas caption cite code data details form footer head header image input label legend link main map mark menu meter object option output picture progress search section select slot small source span strong style summary table template time title track var video all animation appearance bottom clear clip color columns contain content cursor direction display fill filter flex float font grid height isolation left margin mask offset opacity order outline overflow padding page perspective position quotes r resize right rotate scale speak stroke top transform transition translate visibility width x y zoom d'.split(' '));
function entities(q) {
  const out = [], add = (kind, name) => { if (!out.some(e => e.kind === kind && e.name === name)) out.push({ kind, name }); }, low = q.toLowerCase().replace(/colour/g, 'color').replace(/\bcent(re|er)ed\b/g, 'center');
  const few = keys(q).length <= 3, twish = /tailwind|class(es)?\b/.test(low) || (T.tw && T.now.view === 'lesson');
  for (const m of low.matchAll(/<\/?([a-z][a-z0-9]*)/g)) if (WT[m[1]]) add('tag', m[1]);
  for (const m of low.matchAll(/\b([a-z][a-z0-9]*) (?:tag|element)s?\b/g)) if (WT[m[1]]) add('tag', m[1]);
  for (const m of low.matchAll(/\b(?:tag|element) ([a-z][a-z0-9]*)\b/g)) if (WT[m[1]]) add('tag', m[1]);
  const toks = low.replace(/<[^>]*>/g, ' ').match(/::?[a-z-]+|@[a-z-]+|-?[a-z][\w:/.[\]%#()-]*/g)?.map(t => t.replace(/[.:,)]+$/, '').replace(/\($/, '')) || [];
  toks.forEach((t, i) => {
    if (STOP.has(t) && !/tag|element|attribute|propert/.test(low)) return;
    const pair = t + '-' + (toks[i + 1] || ''), three = pair + '-' + (toks[i + 2] || '');
    if (PROPS.has(three)) return add('prop', three); if (PROPS.has(pair) && !/^(flex-flow|grid-row)$/.test(pair)) return add('prop', pair);
    if (i && PROPS.has(toks[i - 1] + '-' + t)) return;
    if (/^[:@]/.test(t)) { const c = CARDS.find(c => c.name.toLowerCase().split(/[\s,]+/).includes(t)) || CARDS.find(c => c.name.toLowerCase().includes(t)); if (c) add('card', c); return; }
    if (PROPS.has(t) && !(twish && CLASSES.has(t))) { if (t.includes('-') || !PLAINWORD.has(t) || few || /propert/.test(low)) return add('prop', t); }
    if ((t.includes('-') || t.includes(':') || twish) && t !== 'class' && (twish || !Object.values(VALUES.css).some(v => v.some(x => x.v === t))) && (CLASSES.has(t) || (/^([a-z-]+:)+[a-z]+$/.test(t) && CLASSES.has(t.split(':').pop())) || (/^(?:[a-z-]+:)*-?[a-z]+(-[\w./[\]%#()]+)+$/.test(t) && /\d|:|\[/.test(t) && classInfo(t)))) return add('class', t);
    if (t === 'link' && few && !/file|stylesheet|<link/.test(low)) return add('tag', 'a');
    if (WT[t] && (!PLAINWORD.has(t) || few)) return add('tag', t);
    if (ATTRS[t] && (few || /attribute/.test(low))) return add('attr', t);
    if (t.length > 3 && (t.includes('-') || few)) { const p = Object.keys(VALUES.css).find(p => VALUES.css[p].some(x => x.v === t)); if (p) add('value', t); }
  });
  return out;
}
function about(e) { // one thing explained
  if (e.kind === 'tag') { const i = WT[e.name], c = tagCard(e.name), a = ATTR[e.name] || []; return { html: P(`${C(`<${e.name}>`)} ${esc(i.what)}`) + P(`<b>Why:</b> ${esc(i.why)}`) + P(`<b>When:</b> ${esc(i.when)}`) + (a.length ? `<h4>Attributes</h4>${rowsOf(a, 5)}` : '') + (c ? block(c.code) + go(c) : ''), more: a.length ? [`Quiz me on ${c ? c.lesson.title : 'HTML'}`] : [] }; }
  if (e.kind === 'prop') {
    const c = propCard(e.name), w = propInfo(e.name)?.when, v = VALUES.css[e.name], r = PROPS.get(e.name);
    return { html: P(`${C(e.name)} ${esc(says(e.name))}`) + (w && (WP[e.name] || !EXACT[e.name]) ? P(`<b>When:</b> ${esc(w)}`) : '') + (v ? `<h4>Values</h4>${rowsOf(v.map(x => [x.v, x.m]), 6)}` : r?.[1].length ? P(`<b>Values:</b> ${r[1].map(C).join(' ')}`) : '') + (c ? block(c.code) + go(c) : ''), more: c ? [`Quiz me on ${c.lesson.title}`] : [] };
  }
  if (e.kind === 'class') { const i = classInfo(e.name), pre = e.name.split(':').slice(0, -1), fam = CARDS.find(c => c.own?.split(/\s+/).includes(e.name.split(':').pop())); return { html: P(`${C(e.name)} is a Tailwind class. ${esc(i?.what || (i ? says(i.prop) : ''))}`) + (i ? P(`<b>In CSS:</b> ${C(i.css || i.prop)}`) : '') + (pre.length ? P(`The part before the colon (${pre.map(C).join(', ')}) says when it works.`) : '') + block(`<div class="bg-teal-100 p-4 ${esc(e.name)}">Look at me</div>`.replace(/&#39;/g, "'"), true) + (fam ? go(fam) : ''), more: i ? [`What is ${i.prop}?`] : [] }; }
  if (e.kind === 'attr') return { html: P(`${C(e.name)} is an attribute. It goes inside the opening tag: ${C(`${e.name}="…"`)}.`) + rowsOf(ATTRS[e.name].map(([t, m]) => [t === 'every tag' ? t : `<${t}>`, m]), 6) + (VALUES.html[e.name] ? `<h4>Values</h4>${rowsOf(VALUES.html[e.name].map(x => [x.v, x.m]))}` : ''), more: [] };
  if (e.kind === 'value') { const ps = Object.keys(VALUES.css).filter(p => VALUES.css[p].some(x => x.v === e.name)); return { html: P(`${C(e.name)} is a value. What it does:`) + rowsOf(ps.map(p => [p, VALUES.css[p].find(x => x.v === e.name).m])) + (propCard(ps[0]) ? go(propCard(ps[0])) : ''), more: [`Values of ${ps[0]}`] }; }
  return cardSay(e.name);
}
const nameOf = e => e.kind === 'tag' ? `<${e.name}>` : e.kind === 'card' ? e.name.name : e.name;
const cardSay = c => ({ html: P(`<b>${esc(c.name)}</b>. ${fmt(c.desc)}`) + (c.why ? P(`<b>Why it works:</b> ${fmt(c.why)}`) : '') + (c.facts?.length ? factTable(c.facts) : '') + block(c.code, c.lesson.world.id === 'tw') + go(c), more: [`Quiz me on ${c.lesson.title}`] });
const faqSay = f => ({ html: P(`<b>${esc(f.title)}</b>`) + P(fmt(f.text)) + (f.code ? block(f.code) : ''), more: [] });
function docSay(d) {
  if (d.kind === 'faq') return faqSay(d.ref); if (d.kind === 'card') return cardSay(d.ref);
  if (d.kind === 'level') return { html: P(`<b>${esc(d.ref.title)}</b>. ${fmt(d.ref.intro)}`) + P(`In this level: ${d.ref.cards.map(c => esc(c.name)).join(', ')}.`) + goLevel(d.ref), more: [`Quiz me on ${d.ref.title}`] };
  if (d.kind === 'quiz') return { html: P(`<b>${esc(d.ref.q)}</b>`) + P(`Answer: ${C(d.ref.opts[0])}`) + goLevel(d.ref.l), more: [] };
  return about({ kind: d.kind, name: d.ref });
}
const textOf = html => { const d = document.createElement('div'); d.innerHTML = html.replace(/<\/(p|tr|h4|pre|div)>/g, '$&\n').replace(/<\/th>/g, ': '); d.querySelectorAll('button,.ago').forEach(x => x.remove()); return d.textContent.replace(/\n\s*\n+/g, '\n').trim(); };

// ---------- seeing the screen ----------
let lookId = 0; const waits = {};
const look = () => new Promise(ok => { if ($('#work').hidden || !$('#work').offsetParent || !$('#frame').offsetParent) return ok(null); const id = ++lookId; waits[id] = ok; T.toFrame({ t: 'look', id }); setTimeout(() => { delete waits[id]; ok(null); }, 1500); });
addEventListener('message', e => {
  if (e.source !== T.frame.contentWindow) return;
  if (e.data.t === 'looked') { waits[e.data.id]?.(e.data.snap); delete waits[e.data.id]; }
  if (e.data.t === 'pointed') { pointing(false); open(); said(P(`You chose ${C(`<${e.data.tag}>`)}${e.data.text ? ` "${esc(e.data.text)}"` : ''}. What do you want to know about it?`), ['Why does it look like this?', 'Why this colour?', 'Why this size?', 'Why is it here?']); }
});
const rgb = c => { const m = /rgba?\(([\d.]+),? ([\d.]+),? ([\d.]+)(?:[,/ ]+([\d.]+))?/.exec(c); if (m) return [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]]; paint.fillStyle = '#000'; try { paint.clearRect(0, 0, 1, 1); paint.fillStyle = c; paint.fillRect(0, 0, 1, 1); const d = paint.getImageData(0, 0, 1, 1).data; return [d[0], d[1], d[2], d[3] / 255]; } catch { return [0, 0, 0, 1]; } };
const paint = document.createElement('canvas').getContext('2d', { willReadFrequently: true });
function colourName(c) {
  const [r, g, b, a] = rgb(c); if (a < .05) return 'see-through'; const mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 510, s = mx - mn;
  if (s < 22) return l > .93 ? 'white' : l < .12 ? 'black' : 'grey';
  const h = (mx === r ? (g - b) / s % 6 : mx === g ? (b - r) / s + 2 : (r - g) / s + 4) * 60, H = h < 0 ? h + 360 : h;
  if (H > 14 && H < 45 && l < .35) return 'brown'; if ((H < 14 || H > 320) && l > .72) return 'pink';
  return H < 14 || H >= 346 ? 'red' : H < 42 ? 'orange' : H < 68 ? 'yellow' : H < 160 ? 'green' : H < 195 ? 'teal' : H < 255 ? 'blue' : H < 292 ? 'purple' : 'pink';
}
const NEAR = { green: ['green', 'teal'], blue: ['blue', 'teal'], teal: ['teal', 'green', 'blue'], red: ['red', 'pink', 'orange'], orange: ['orange', 'red', 'yellow'], yellow: ['yellow', 'orange'], pink: ['pink', 'red', 'purple'], purple: ['purple', 'blue', 'pink'], white: ['white'], black: ['black'], grey: ['grey'], brown: ['brown', 'orange'] }, isHue = (c, h) => NEAR[h].includes(colourName(c));
const HUES = { red: 'red', tomato: 'red', crimson: 'red', orange: 'orange', gold: 'yellow', yellow: 'yellow', green: 'green', lime: 'green', teal: 'teal', cyan: 'teal', turquoise: 'teal', blue: 'blue', navy: 'blue', skyblue: 'blue', purple: 'purple', violet: 'purple', pink: 'pink', magenta: 'pink', white: 'white', black: 'black', grey: 'grey', gray: 'grey', brown: 'brown' };
const INHERIT = new Set(['color', 'font-size', 'font-weight', 'font-style', 'font-family', 'line-height', 'letter-spacing', 'text-align', 'text-transform', 'visibility', 'cursor', 'list-style-type', 'white-space-collapse']);
// words in a question, and the properties that can be the reason
const TOPICS = [
  [/\b(gap|space|spacing|distance|far|apart|padding|margin|empty|room|touch\w*|close|tight)\b/, ['row-gap', 'column-gap', 'margin-top', 'margin-bottom', 'margin-left', 'padding-top', 'padding-left', 'justify-content']],
  [/\b(behind|front|overlap\w*|on top of|cover\w*|above|z-?index|layer)\b/, ['z-index', 'position', 'top', 'left', 'margin-top', 'transform', 'translate']],
  [/\b(shadow)\b/, ['box-shadow', 'text-shadow', 'filter']],
  [/\b(move|moves|moving|animat\w*|spin\w*|bounc\w*|shak\w*|jump\w*|turning|blink\w*)\b/, ['animation-name', 'transition-property', 'animation-duration', 'animation-iteration-count']],
  [/\b(smooth\w*|slow\w*|fast|hover\w*)\b/, ['transition-duration', 'transition-property', 'animation-duration']],
  [/\b(tilt\w*|rotat\w*|turned|slanted|bigger on)\b/, ['rotate', 'transform', 'font-style']],
  [/\b(underlin\w*|line under|crossed)\b/, ['text-decoration-line', 'border-bottom-width']],
  [/\b(bold|thick|thin|heavy)\b/, ['font-weight', 'border-top-width']],
  [/\b(italic|slant\w*)\b/, ['font-style']],
  [/\b(capital\w*|uppercase|lowercase)\b/, ['text-transform']],
  [/\b(font|typeface|letters look)\b/, ['font-family', 'font-size', 'font-weight']],
  [/\b(round\w*|circle|corners?|pill)\b/, ['border-top-left-radius']],
  [/\b(border|outline|frame|line around)\b/, ['border-top-width', 'border-left-width', 'box-shadow']],
  [/\b(transparent|see.?through|faded?|pale|washed|opacity)\b/, ['opacity', 'background-color', 'color']],
  [/\b(side by side|next to|beside|same line|in a row|one line|inline|sideways)\b/, ['display', 'flex-direction', 'float', 'grid-template-columns']],
  [/\b(new line|own line|below each|under each|stack\w*|vertical\w*|column|each other)\b/, ['display', 'flex-direction', 'grid-template-columns']],
  [/\b(cent(er|re)\w*|middle|align\w*|right side|left side|on the (right|left)|to the (right|left))\b/, ['justify-content', 'align-items', 'place-items', 'justify-items', 'text-align', 'margin-left', 'position', 'right', 'left', 'float']],
  [/\b(corner|top|bottom|stuck|stays?|here|there|place\w*|position\w*|location|move[sd]?)\b/, ['position', 'top', 'right', 'bottom', 'left', 'transform', 'translate', 'margin-top', 'margin-left', 'justify-content', 'align-items', 'float', 'display']],
  [/\b(cut|cropped|scroll\w*|overflow\w*|hidden|disappear\w*|invisible|gone|missing|not (visible|showing|shown)|(can.?t|cannot) see|sticks? out|outside)\b/, ['display', 'visibility', 'opacity', 'overflow-x', 'overflow-y', 'height', 'width', 'position', 'color']],
  [/\b(backgrounds?|fill\w*|behind the text)\b/, ['background-color', 'background-image']],
  [/\b(colou?r\w*)\b/, ['color', 'background-color', 'background-image']],
  [/\b(big\w*|small\w*|large\w*|tiny|huge|size|wide|wider|narrow|width|tall|short|height|full|stretch\w*|squash\w*|long)\b/, ['font-size', 'width', 'height', 'max-width', 'padding-top', 'padding-left', 'display', 'object-fit', 'flex-grow', 'scale']],
];
const sideName = p => p.replace('border-top-left-radius', 'border-radius').replace(/^border-(top|left)-width$/, 'border').replace(/^border-top-color$/, 'border-color').replace(/^overflow-[xy]$/, 'overflow').replace(/^(margin|padding)-(top|left|right|bottom)$/, '$1');
const nice = v => v.replace(/\d+\.\d{3,}/g, x => (+x).toFixed(1)).slice(0, 70);
const quote = e => `${C(`<${e.tag}>`)}${e.text || e.full ? ` "${esc((e.text || e.full).slice(0, 32))}"` : ''}`;
function because(a, b) { // why rule a beats rule b
  if (a.imp && !b.imp) return 'it has !important'; if (a.inline) return 'it is written in the style attribute, which is stronger than any selector';
  if (a.lay !== b.lay) return b.layer ? `${b.sel} is in a weaker @layer` : 'its layer is stronger';
  const n = ['an id is stronger than classes and tags', 'a class is stronger than a tag', 'its selector has more tags']; for (let i = 0; i < 3; i++) if (a.sp[i] !== b.sp[i]) return a.sp[i] && !b.sp[i] ? n[i] : `its selector is stronger (${a.sp.join('-')} against ${b.sp.join('-')})`;
  return 'both are equally strong, and the later one wins';
}
const UA = { ...Object.fromEntries([1, 2, 3, 4, 5, 6].map(n => ['h' + n, 'headings are bold, have space around them, and h1 is the biggest'])), a: 'links are blue and underlined', b: 'this tag is bold', strong: 'this tag is bold', em: 'this tag is italic', i: 'this tag is italic', cite: 'this tag is italic', u: 'this tag is underlined', small: 'this tag is smaller', mark: 'this tag has a yellow background', button: 'buttons have a grey box and small letters', input: 'fields have a border and their own size', p: 'paragraphs have space above and below', ul: 'lists have bullets and space on the left', ol: 'lists have numbers and space on the left', code: 'code uses letters of equal width', pre: 'this tag keeps spaces and uses letters of equal width', th: 'table headings are bold and centred', blockquote: 'quotes have space around them', figure: 'figures have space around them', del: 'removed text has a line through it', s: 'this tag has a line through it', hr: 'this tag draws a line', body: 'the page has 8px of space around it' };
function reason(snap, e, p) { // which rule gave element e its value of p
  let at = e, up = 0; while (at && !at.decl[p]?.length && INHERIT.has(p) && at.up >= 0) { at = snap.els[at.up]; up++; }
  const d = at?.decl[p]; if (!d?.length) return null;
  const [w, ...rest] = d, lost = rest.find(x => x.v !== w.v && !/^\*/.test(x.sel)), P0 = sideName(p);
  let s = `${C(`${w.inline ? 'style="…"' : w.sel} { ${P0}: ${nice(w.v === '(a variable)' ? e.st[p] : w.v)}${w.imp ? ' !important' : ''} }`)}`;
  if (up) s += `. The rule is on ${quote(at)}, and ${C(P0)} passes down to the elements inside`;
  if (lost) s += `. It beats ${C(`${lost.sel} { ${P0}: ${nice(lost.v)} }`)}, because ${esc(because(w, lost))}`;
  return { text: s + '.', w, up, p, lost };
}
const authored = e => Object.keys(e.decl);
const clear = v => rgb(v)[3] < .05;
// problems that beginners meet: a style that is written but can do nothing
function troubles(snap) {
  const out = [], push = (e, t) => { if (!out.some(x => x.t === t)) out.push({ e, t }); }, m = T.mistake(T.code()); if (m) push(null, esc(m));
  if (!snap) return out;
  snap.errs.forEach(x => push(null, `JavaScript stopped with this error: ${C(x)}`));
  for (const e of snap.els) {
    const s = e.st, up = snap.els[e.up]?.st || {}, has = p => e.decl[p]?.length, inParent = /flex|grid/.test(up.display || '');
    if (e.broken) push(e, `The picture ${C(e.src || '')} was not found. Check the name and the folder in ${C('src')}.`);
    if (e.tag === 'img' && e.alt === null) push(e, `The picture has no ${C('alt')}. Add words for people who cannot see it.`);
    if (has('z-index') && s['z-index'] !== 'auto' && s.position === 'static' && !inParent) push(e, `${C('z-index')} does nothing on ${quote(e)}, because its position is static. Add ${C('position: relative')}.`);
    if (['top', 'left', 'right', 'bottom'].some(p => has(p) && e.decl[p][0].v !== 'auto') && s.position === 'static') push(e, `${C('top')}, ${C('left')} and the others do nothing on ${quote(e)}, because its position is static. Add ${C('position: relative')} or ${C('absolute')}.`);
    if (s.display === 'inline' && !/^(img|input|button|svg|video|canvas|iframe|select|textarea|audio|object|embed|meter|progress)$/.test(e.tag) && ['width', 'height'].some(p => has(p) && e.decl[p][0].v !== 'auto')) push(e, `${C('width')} and ${C('height')} do nothing on ${quote(e)}, because it is inline. Add ${C('display: inline-block')} or ${C('block')}.`);
    if (!/flex|grid/.test(s.display) && s.display !== 'none') for (const p of ['justify-content', 'align-items', 'flex-direction', 'row-gap', 'place-items']) if (has(p) && !/^(normal|auto)$/.test(e.decl[p][0].v) && !(p === 'row-gap' && /multicol|block/.test(s.display) && has('column-count'))) { push(e, `${C(p === 'row-gap' ? 'gap' : p)} needs ${C('display: flex')} or ${C('grid')} on the same element, and ${quote(e)} has ${C('display: ' + s.display)}.`); break; }
    if (e.text && !clear(s.color)) { let b = e; while (b && clear(b.st['background-color']) && b.st['background-image'] === 'none') b = snap.els[b.up]; if (b && b.st['background-image'] === 'none' || !b) { const x = rgb(s.color), y = b ? rgb(b.st['background-color']) : [255, 255, 255]; if (Math.abs(x[0] - y[0]) + Math.abs(x[1] - y[1]) + Math.abs(x[2] - y[2]) < 40) push(e, `The text of ${quote(e)} has nearly the same colour as what is behind it, so you cannot see it.`); } }
    if (s.display !== 'none' && e.box[3] === 0 && !e.full && (has('background-color') || has('background-image')) && s.position !== 'absolute') push(e, `${quote(e)} is empty and has no height, so its background cannot be seen. Give it a ${C('height')} or some content.`);
    if (e.up >= 0 && s.position === 'static' && s.display === 'block' && has('margin-left') && e.decl['margin-left'][0].v === 'auto' && !has('width') && !has('max-width') && !inParent) push(e, `${C('margin: auto')} cannot centre ${quote(e)}, because it already fills the whole width. Give it a ${C('width')}.`);
    if (T.tw) for (const k of e.cls.split(/\s+/)) if (/^[a-z]+(-[a-z]+)*-\d+px$/.test(k)) push(e, `${C(k)} is not a Tailwind class. Write ${C(k.replace(/(\d+px)$/, '[$1]'))}.`);
  }
  const ids = snap.els.map(e => e.id).filter(Boolean), dup = ids.find((x, i) => ids.indexOf(x) !== i); if (dup) push(null, `The id ${C(dup)} is used twice. An id must be used once. Use a class for many elements.`);
  if (snap.wide) push(null, `Something is wider than the preview, so it scrolls sideways. Try ${C('max-width: 100%')}.`);
  return out;
}
function target(snap, q, props, hue) { // the element the question is about
  const low = ' ' + q.toLowerCase() + ' ', body = snap.els[0], els = snap.els.filter(e => e.tag !== 'body' || props.some(p => e.decl[p]));
  const names = { heading: /^h[1-6]$/, title: /^h[1-6]$/, paragraph: /^p$/, image: /^(img|svg|picture)$/, picture: /^(img|svg|picture)$/, cat: /^img$/, link: /^a$/, item: /^li$/, list: /^[uo]l$/, field: /^input$/, box: /^div$/, card: /^(div|article|section)$/, quote: /^(blockquote|q)$/, table: /^table$/, menu: /^nav$/ };
  const score = e => {
    let s = 0; if (e.picked) s += 60;
    if (new RegExp(`<${e.tag}[ >]`).test(low) || (e.tag.length > 1 && new RegExp(`\\b${e.tag}\\b`).test(low))) s += 30;
    for (const n in names) if (new RegExp(`\\b${n}s?\\b`).test(low) && names[n].test(e.tag)) s += 24;
    if (e.id && low.includes(e.id.toLowerCase())) s += 30; for (const k of e.cls.toLowerCase().split(/\s+/)) if (k.length > 2 && !k.includes('-') && new RegExp(`\\b${k}\\b`).test(low)) s += 28;
    const tx = e.text.toLowerCase(); if (tx.length > 2 && low.includes(tx)) s += 45; else s += Math.min(18, words(e.text).filter(w => w.length > 3 && !STOP.has(w) && low.includes(` ${w}`)).length * 9);
    if (hue) { if (isHue(e.st.color, hue) && e.text && props.includes('color')) s += 22; if (isHue(e.st['background-color'], hue)) s += 22; }
    const first = props.findIndex(p => e.decl[p]?.length); if (first >= 0) s += 14 - Math.min(first, 10); if (e.text) s += 1; return s;
  };
  return els.map(e => [score(e), e]).sort((a, b) => b[0] - a[0])[0]?.[1] || body;
}
function why(q, snap) {
  const low = q.toLowerCase(), hue = Object.entries(HUES).find(([k]) => new RegExp(`\\b${k}\\b`).test(low))?.[1], bad = troubles(snap);
  let props = hue ? (/background|box|fill/.test(low) ? ['background-color', 'background-image'] : ['color', 'background-color', 'background-image', 'border-top-color']) : null;
  for (const e of entities(q)) if (e.kind === 'prop') { const k = Object.keys(snap.els[0].st).filter(p => p === e.name || p.startsWith(e.name + '-') || sideName(p) === e.name || (e.name === 'gap' && /-gap$/.test(p)) || (e.name === 'background' && /^background/.test(p)) || (e.name === 'animation' && /^animation/.test(p)) || (e.name === 'transition' && /^transition/.test(p))); if (k.length) props = [...(props || []), ...k]; }
  props ||= TOPICS.find(([re]) => re.test(low))?.[1]; if (hue && /shadow/.test(low)) props = ['box-shadow', 'text-shadow'];
  const e = target(snap, q, props || [], hue), html = []; let shown = [];
  const mine = bad.filter(b => !b.e || b.e === e), own = mine.length || !/\b(not|n['’]?t|wrong|problem|broken|fail)\b/.test(low) ? mine : bad;
  if (props) {
    let list = props.map(p => [p, reason(snap, e, p)]).filter(x => x[1] && !/^\*/.test(x[1].w.sel));
    if (hue) { const hit = list.filter(([p]) => isHue(e.st[p], hue)); if (hit.length) list = hit; }
    else list = list.filter(([p, r]) => !/^(auto|none|normal|static|0px|visible)$/.test(e.st[p]) || r.lost).sort((a, b) => a[1].up - b[1].up);
    const parent = snap.els[e.up], lay = ['justify-content', 'align-items', 'place-items', 'justify-items', 'flex-direction', 'row-gap', 'column-gap', 'grid-template-columns', 'display'];
    const fromUp = parent && /flex|grid/.test(parent.st.display) ? props.filter(p => lay.includes(p)).map(p => [p, reason(snap, parent, p)]).filter(x => x[1] && !x[1].up && !/^(normal|auto)$/.test(x[1].w.v)) : [];
    const seen = new Set(), uniq = l => l.filter(([p]) => !seen.has(sideName(p)) && seen.add(sideName(p)));
    list = uniq(list).slice(0, 3); const pl = uniq(fromUp).slice(0, 3);
    if (list.length) html.push(P(`You mean ${quote(e)}. The reason is ${list.length > 1 ? 'these rules' : 'this rule'}:`) + `<ul>${list.map(([p, r]) => `<li>${r.text} ${esc(says(sideName(p)))}</li>`).join('')}</ul>`);
    if (pl.length) html.push(P(`${list.length ? 'Its' : `You mean ${quote(e)}. Its`} parent ${quote(parent)} also decides:`) + `<ul>${pl.map(([p, r]) => `<li>${r.text} ${esc(says(sideName(p)))}</li>`).join('')}</ul>`);
    shown = [...list, ...pl].map(x => sideName(x[0]));
    if (!list.length && !pl.length) { const now = props.map(p => [sideName(p), e.st[p]]).filter((x, i, a) => a.findIndex(y => y[0] === x[0]) === i).slice(0, 3); html.push(P(`You mean ${quote(e)}. No CSS here sets this, so the browser uses its own style${UA[e.tag] ? `: ${UA[e.tag]}` : ''}.`) + P(`Now: ${now.map(([p, v]) => C(`${p}: ${nice(v)}`)).join(' ')}`)); }
    if (/\b(wide|width|full|size|tall|height|big\w*|small\w*)\b/.test(low) && !/\b(text|letters?|font|words?)\b/.test(low) && (/wide|width|tall|height|full/.test(low) || !e.text)) { html.push(P(`Its size on the screen is ${e.box[2]} × ${e.box[3]} px.${e.st.display === 'block' && !e.decl.width ? ' A block is as wide as its parent when you set no width.' : ''}`)); }
    if (hue && !list.some(([p]) => isHue(e.st[p], hue))) html.push(P(`I looked for ${hue}, but this element is ${colourName(e.st.color)} on ${colourName(e.st['background-color'])}.`));
  } else { // a general "why": say what every written style of the element does
    const ps = authored(e).filter(p => { const r = reason(snap, e, p); return r && !r.up && !/^\*/.test(r.w.sel) && !/^(none|initial|auto|normal|currentcolor|repeat)$/i.test(r.w.v); }), seen = new Set(), rows = [];
    for (const p of ps) { const n = sideName(p); if (seen.has(n) || rows.length > 6) continue; seen.add(n); rows.push([`${n}: ${nice(e.decl[p][0].v === '(a variable)' ? e.st[p] : e.decl[p][0].v)}`, says(n)]); }
    const c = T.now.card; if (c && !e.picked && !T.now.writing) html.push(P(`<b>${esc(c.name)}</b>. ${fmt(c.desc)}`) + (c.why ? P(fmt(c.why)) : ''));
    if (rows.length) html.push(P(`This is what makes ${quote(e)} look like that:`) + rowsOf(rows, 7)); else if (e.tag !== 'body') html.push(P(`${quote(e)} has no CSS of its own. ${WT[e.tag] ? esc(WT[e.tag].what) : ''}${UA[e.tag] ? ` In every browser, ${UA[e.tag]}.` : ''}`));
    shown = [...seen];
  }
  if (own.length) html.unshift(`<div class="awarn"><b>${own.length > 1 ? 'I see problems' : 'I see a problem'}</b><ul>${own.slice(0, 3).map(b => `<li>${b.t}</li>`).join('')}</ul></div>`);
  const pc = shown.map(propCard).find(Boolean); if (pc) html.push(go(pc));
  return { html: html.join(''), more: [...shown.slice(0, 2).map(p => `What is ${p}?`), 'Check my code'], sure: true };
}
function check(snap) {
  const bad = troubles(snap), now = T.now; let html = bad.length ? `<div class="awarn"><b>${bad.length > 1 ? 'I see problems' : 'I see a problem'}</b><ul>${bad.slice(0, 6).map(b => `<li>${b.t}</li>`).join('')}</ul></div>` : P('I looked at your code and at the preview. I found no mistakes.');
  const left = [...document.querySelectorAll('.goals li')].filter(li => li.offsetParent && li.className !== 'ok').map(li => li.textContent.trim());
  if (left.length) html += P('These goals are still open:') + `<ul>${left.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`; else if (document.querySelector('.goals li')) html += P('Every goal is done.');
  if (snap) { const wars = []; for (const e of snap.els) for (const p in e.decl) { const r = reason(snap, e, p); if (r && !r.up && r.lost && !r.lost.layer && r.lost.sel !== r.w.sel && !wars.some(w => w.includes(r.lost.sel) && w.includes(sideName(p)))) wars.push(`${C(r.lost.sel)} wants another ${C(sideName(p))}, but loses: ${esc(because(r.w, r.lost))}.`); } if (wars.length) html += P('Rules that lose:') + `<ul>${wars.slice(0, 3).map(w => `<li>${w}</li>`).join('')}</ul>`; }
  return { html, more: left.length ? ['Give me a hint'] : ['Explain this code'], sure: true };
}
function explain(code) {
  const tags = [...new Set([...code.replace(/<!--[\s\S]*?-->/g, '').matchAll(/<([a-z][a-z0-9]*)/gi)].map(m => m[1].toLowerCase()))].filter(t => WT[t] && t !== 'style').slice(0, 9), css = /<style/.test(code) ? code.split(/<style[^>]*>/).slice(1).map(x => x.split('</style>')[0]).join('\n') : /\{/.test(code) || !tags.length ? code : [...code.matchAll(/style="([^"]*)"/g)].map(m => `x{${m[1]}}`).join('');
  const props = [...new Set([...css.replace(/\/\*[\s\S]*?\*\//g, '').matchAll(/(?:^|[{;\s])([a-z-]+)\s*:\s*[^;{}]+(?:[;}]|$)/g)].map(m => m[1]))].filter(p => PROPS.has(p)).slice(0, 12), cls = T.tw || /class="[^"]*\b(p|m|bg|text|flex|grid|w|h)-/.test(code) ? [...new Set([...code.matchAll(/class="([^"]*)"/g)].flatMap(m => m[1].split(/\s+/)))].map(k => [k, classInfo(k)]).filter(x => x[1]).slice(0, 12) : [];
  const bad = T.mistake(code); if (!tags.length && !props.length && !cls.length) return null;
  return { html: (bad ? `<div class="awarn"><b>I see a problem</b><p>${esc(bad)}</p></div>` : '') + (tags.length ? `<h4>Tags</h4>${rowsOf(tags.map(t => [`<${t}>`, WT[t].what]), 9)}` : '') + (props.length ? `<h4>CSS</h4>${rowsOf(props.map(p => [p, says(p)]), 12)}` : '') + (cls.length ? `<h4>Classes</h4>${rowsOf(cls.map(([k, i]) => [k, i.what || says(i.prop)]), 12)}` : ''), more: ['Check my code'], sure: true };
}
function solve() { // the quiz question on the screen
  const q = T.now.asked; if (!q) return null; const right = q.opts[0], e = entities(right).concat(entities(q.q)).filter(x => x.kind !== 'value')[0], hit = search(q.q + ' ' + right, 3).find(d => d.kind === 'card' || d.kind === 'faq');
  const a = hit && hit.cover > .45 ? P(`<b>Why:</b> ${fmt(hit.ref.desc || hit.ref.text)}`) + (hit.kind === 'card' ? go(hit.ref) : '') : e ? P(`<b>Why:</b> ${esc(e.kind === 'tag' ? WT[e.name].what : e.kind === 'prop' ? says(e.name) : '')}`) : '';
  return { html: P(`<b>${esc(q.q)}</b>`) + P(`The answer is ${C(right)}.`) + a, more: [], sure: true };
}
function hint() {
  const n = T.now, li = [...document.querySelectorAll('.goals li')].filter(x => x.offsetParent && x.className !== 'ok')[0]; if (!li) return null; const goal = li.textContent.trim();
  const g = n.card && n.writing ? T.drill(n.card)?.goals.find(g => plain(g.label) === goal) : null, m = T.mistake(T.code()), f = search(goal, 1)[0];
  return { html: (m ? `<div class="awarn"><b>First fix this</b><p>${esc(m)}</p></div>` : '') + P(`Next goal: <b>${esc(goal)}</b>`) + (g?.hint ? P(`Try this: ${C(plain(g.hint))}`) : f && f.kind === 'card' ? P(fmt(f.ref.desc)) + go(f.ref) : ''), more: ['Check my code'], sure: true };
}

// ---------- the brain ----------
let topic = null, asking = null;
function levelFor(q) { const w = words(q), k = keys(q); if (!k.length && T.now.lesson) return [T.now.lesson]; const by = LESSONS.map(l => [k.filter(x => keys(l.title).includes(x)).length, l]).filter(x => x[0]).sort((a, b) => b[0] - a[0]); if (by.length) return [by[0][1]]; const id = w.includes('html') ? 'html' : w.includes('css') ? 'css' : w.includes('tailwind') ? 'tw' : w.includes('design') ? 'design' : ''; return LESSONS.filter(l => !id ? !T.now.lesson || l === T.now.lesson : l.world.id === id); }
function quizMe(q) {
  const ls = levelFor(q.replace(/quiz|test|question\w*|ask|me/gi, ' ')).filter(l => l.quiz.length), l = ls[Math.random() * ls.length | 0]; if (!l) return null; const x = l.quiz[Math.random() * l.quiz.length | 0], opts = x.opts.map((o, i) => [Math.random(), o, !i]).sort((a, b) => a[0] - b[0]);
  asking = { x, l, again: q }; return { html: P(`<small>${esc(l.world.name)}: ${esc(l.title)}</small>`) + P(`<b>${esc(x.q)}</b>`) + `<div class="aopts">${opts.map(([, o, ok]) => `<button type="button" data-ok="${ok ? 1 : ''}">${esc(o)}</button>`).join('')}</div>`, more: [], sure: true };
}
async function answer(q) {
  q = q.replace(/\bky(u|un|on|o)\b/gi, 'why').replace(/\b(.+?) kya (hai|hota hai|h)\b/i, 'what is $1').replace(/\bkya (hai|h)\b/gi, 'what is').replace(/\bkaise\b/gi, 'how').replace(/\b(antar|farak|fark)\b/gi, 'difference');
  const low = q.toLowerCase().trim(), n = T.now;
  if (/^(hi|hii+|hello|hey|namaste|good (morning|evening|afternoon))\b[\s!.]*$/.test(low)) return { html: P('Hello! Ask me anything about HTML, CSS, Tailwind or design. I can also see your page, so you can ask "Why is this red?".'), more: starters(), sure: true };
  if (/^(thanks?|thank you|ok|okay|great|nice|cool|perfect)\b[\s\w!.]{0,14}$/.test(low)) return { html: P('You are welcome. Keep going!'), more: ['Quiz me'], sure: true };
  if (/who are you|what can you do|help me$|^help$|are you (an? )?(ai|human|robot|real)/.test(low)) return { html: P('I am Divvy, the helper of this site. I know all levels, tags, properties and classes here, and I can see your page: the level, your code, the preview and the quiz question.') + `<ul><li>Ask what something is, or the difference between two things.</li><li>Ask why something looks the way it does. Press <b>Point at it</b> to choose one element.</li><li>Paste code, and I explain it.</li><li>Say "quiz me on flexbox".</li></ul>`, more: starters(), sure: true };
  if (/\b(quiz|test) me\b|ask me (a |some )?question/.test(low)) { const r = quizMe(low); if (r) return r; }
  if (/\n|<\w[^>]*>[\s\S]*<\/|[{][^}]*:|class="/.test(q) && !/^what('s| is)/i.test(q)) { const r = explain(q); if (r) return r; }
  const screen = await look(), mine = /\b(my|this|the|here|it)\b/.test(low), wrong = /\b(not|n['’]?t|cannot|wrong|error|mistake|problem|broken|fail\w*|bug)\b/.test(low);
  if (n.asked && !$('#q .opts, .opts')?.querySelector('.right-a') && /\b(solve|answer|which|correct|right one|this question|help|hint|explain this)\b/.test(low) && keys(q).length < 4) return solve();
  if (/\b(hint|stuck|what (should|do) i (do|write) (now|next|here)|help me (with|do) this|solve (this|it))\b/.test(low)) { const r = hint(); if (r) return r; if (n.asked) return solve(); }
  if (/\b(check|review|correct|fix|debug|find)\b.*\b(code|mistakes?|errors?|bugs?|problem|this|it)\b|what('s| is) wrong|any (mistakes?|errors?)/.test(low)) { if (!screen) return { html: P('Open a level or the Playground, and I can check the code there. You can also paste code here.'), more: [], sure: true }; return check(screen); }
  if (/\bexplain\b.*\b(code|this)\b|what does (this|the|my) code/.test(low) && keys(q.replace(/code/gi, '')).length < 2) { const c = n.card && !n.writing ? cardSay(n.card) : null, r = screen && explain(T.code()); if (r) { if (c) r.html = P(`<b>${esc(n.card.name)}</b>. ${fmt(n.card.desc)}`) + r.html; return r; } }
  if (/where am i|what is (on )?(my|the|this) (screen|page|level)|what am i (looking|seeing)|see my screen/.test(low)) return seen(screen);
  if (/what (should|do) i (learn|do) next|continue|next level|my progress/.test(low)) { const l = T.nextLesson(); return { html: P(l ? `Your next level is <b>${esc(l.title)}</b>. It has ${T.stars(l)} of 3 stars.` : 'You finished every level!') + (l ? goLevel(l) : ''), more: ['Quiz me'], sure: true }; }
  if (/project/.test(low) && /lock|open|why|when/.test(low)) { const f = FAQ.find(f => /locked/.test(f.words)), r = faqSay(f); if (!T.openProject()) { const l = LESSONS.filter(l => l.world.id !== 'design' && !l.extra && T.stars(l) < 3); r.html += P(`You still need ${l.length} level${l.length > 1 ? 's' : ''}. The next one: ${esc(l[0].title)}.`) + goLevel(l[0]); } return { ...r, sure: true }; }

  const stuck = /\b(not|n['’]?t)\b.*\b(work\w*|appl\w*|load\w*|connect\w*)/.test(low) && (/\bcss\b/.test(low) ? 0 : /tailwind/.test(low) ? 1 : -1); if (stuck !== false && stuck >= 0 && !screen) return { ...faqSay(FAQ.find(f => [/^css not working/, /^tailwind not working/][stuck].test(f.words))), more: ['How do I find a mistake?'], sure: true };

  // follow-ups about the last thing
  if (topic && keys(q).length === 0 && /\b(it|that|example|more|why|when|values?|use)\b/.test(low) && !(screen && /^why/.test(low) && /this|happen/.test(low))) { const r = about(topic); return { ...r, sure: true }; }
  const bare = !keys(q).length && /\b(html|css|tailwind|design)\b/.exec(low);
  if (bare) { if (/\bhtml\b/.test(low) && /\bcss\b/.test(low)) return { ...faqSay(FAQ.find(f => /^HTML, CSS/.test(f.title))), more: ['What is Tailwind?'], sure: true }; if (/tailwind/.test(low) && /\bcss\b/.test(low) && /or|differ|vs|better/.test(low)) return { ...faqSay(FAQ.find(f => f.title === 'CSS or Tailwind')), more: [], sure: true }; const w = WORLDS.find(w => w.id === (/tailwind/.test(low) ? 'tw' : bare[1])), f = FAQ.find(f => f.title.startsWith('What is ' + w.name)), l = w.lessons[0]; return { html: P(`<b>${esc(w.name)}</b>. ${esc(w.about)}`) + (f ? P(fmt(f.text)) + (f.code ? block(f.code, w.id === 'tw') : '') : '') + goLevel(l), more: ['Difference between HTML and CSS', `Quiz me on ${l.title}`], sure: true }; }
  const units = low.match(/\b(px|r?em|vh|vw|fr|ch|dvh)\b/g); if (units && !/<|tag|element/.test(low) && (units[0] !== 'em' || units.length > 1)) { const c = CARDS.find(c => c.lesson.world.id === 'css' && units.every(u => words(c.name).includes(u))) || CARDS.find(c => c.lesson.world.id === 'css' && words(c.name).includes(units.find(u => u !== 'px') || 'px')); if (c && keys(q).filter(k => !units.includes(k) && k !== 'unit').length < 2) { topic = { kind: 'card', name: c }; return { ...cardSay(c), sure: true }; } }
  const es = entities(q), general = /^(what|define|meaning|difference|how (do|can|to)|when|which)\b/.test(low) && !/\b(my|this)\b/.test(low), isWhat = /^(what('s| is| are)|define|explain|tell me about|meaning)\b/.test(low) && !wrong, hits = search(q, 9).filter(h => !(h.kind === 'faq' && (isWhat && !/^(What|HTML, CSS|How to find|How stars|How your|Six|Margins)/.test(h.ref.title) || !wrong && /^My | does not work$/.test(h.ref.title)))).slice(0, 6), top = hits[0];
  const defn = FAQ.find(f => f.title.toLowerCase() === low.replace(/[?.!]+$/, '').replace(/^what('s| are) /, 'what is ').replace(/^what is (a|an|the) /, 'what is ').replace(/^(explain|define) /, 'what is ').replace(/^what is (flex|grid layout)$/, (m, x) => x === 'flex' ? 'what is flexbox' : 'what is grid')); if (defn) return { ...faqSay(defn), more: near(hits, hits.find(h => h.ref === defn)), sure: true };
  // comparisons
  const cmp = /difference|differ|\bvs\b|versus|\bor\b|compare|better|instead of|\band\b/.test(low);
  if (cmp && es.length !== 1 || /difference|\bvs\b|versus|compare/.test(low)) {
    const names = es.slice(0, 2).map(e => nameOf(e).toLowerCase().replace(/[<>]/g, '')), k = keys(q), has = (c, x) => words(c.name).map(stem).includes(stem(x.replace(/^[:@]+/, '').split('-')[0])) || c.name.toLowerCase().includes(x) && x.length > 2;
    const c = names.length === 2 ? CARDS.find(c => c.facts?.length && names.every(x => has(c, x))) || CARDS.find(c => names.every(x => has(c, x)) && c.name.length < 60) : k.length >= 2 ? CARDS.find(c => c.facts?.length && k.filter(x => words(c.name).map(stem).includes(x)).length >= 2) || CARDS.find(c => k.every(x => words(c.name).map(stem).includes(x))) : null;
    if (names.length === 2 && es[0].kind !== 'card' && es[1].kind !== 'card' && /difference|\bvs\b|versus|\bor\b|compare|better/.test(low)) {
      const w = e => e.kind === 'tag' ? [WT[e.name].what, WT[e.name].when] : e.kind === 'prop' ? [says(e.name), propInfo(e.name)?.when || ''] : e.kind === 'class' ? [`${classInfo(e.name)?.what || ''} ${classInfo(e.name)?.css || ''}`, ''] : e.kind === 'value' ? [VALUES.css[Object.keys(VALUES.css).find(p => VALUES.css[p].some(x => x.v === e.name))].find(x => x.v === e.name).m, ''] : [ATTRS[e.name][0][1], ''], [a, b] = es, A = w(a), B = w(b);
      topic = a; return { html: `<table><tr><td></td><th scope="col">${C(nameOf(a))}</th><th scope="col">${C(nameOf(b))}</th></tr><tr><th scope="row">What</th><td>${esc(A[0])}</td><td>${esc(B[0])}</td></tr>${A[1] || B[1] ? `<tr><th scope="row">When</th><td>${esc(A[1])}</td><td>${esc(B[1])}</td></tr>` : ''}</table>` + (c ? P(`<b>${esc(c.name)}</b> ${fmt(c.desc)}`) + (c.facts?.length ? factTable(c.facts) : '') + go(c) : ''), more: [`What is ${nameOf(a)}?`, `What is ${nameOf(b)}?`], sure: true };
    }
    if (c) { topic = { kind: 'card', name: c }; return { ...cardSay(c), sure: true }; }
  }
  // why does the screen look like this
  const whyish = /^(but |and |so )?why\b|reason|how come|happen/.test(low), known = top && top.kind === 'faq' && top.cover > .75 && wrong;
  if (screen && (whyish || (wrong && mine) || /^(how|what).*\b(this|here)\b/.test(low)) && !(whyish && /\b(do we|should|use|need|people|important)\b/.test(low))) {
    const r = why(q, screen); if (known || (wrong && top?.kind === 'faq' && top.cover > .5)) r.html += `<details><summary>${esc(top.ref.title)}</summary>${faqSay(top.ref).html}</details>`; if (r.html) return r;
  }
  // every value of something
  if (/\b(values?|options?|types?|kinds?|list|all)\b/.test(low)) { const p = es.find(e => e.kind === 'prop' && VALUES.css[e.name]), a = es.find(e => e.kind === 'attr' && VALUES.html[e.name]), t = /input types?|types? of inputs?/.test(low) ? 'input:type' : a?.name; if (t) return { html: `<h4>Values of ${C(t.split(':').pop())}</h4>` + rowsOf(VALUES.html[t].map(x => [x.v, x.m]), 25), more: [], sure: true }; if (p) { topic = p; const c = propCard(p.name); return { html: `<h4>Values of ${C(p.name)}</h4>` + rowsOf(VALUES.css[p.name].map(x => [x.v, x.m]), 25) + (c ? go(c) : ''), more: [`What is ${p.name}?`], sure: true }; } }
  const howto = /^(how|can i|i want|make|create|build)\b/.test(low);
  if (top && top.kind === 'faq' && top.cover > (howto || wrong ? .55 : .7) && !(es.length === 1 && keys(q).length === 1)) { return { ...faqSay(top.ref), more: near(hits, top), sure: true }; }
  // one value of a property, such as "absolute position"
  const pv = es.find(e => e.kind === 'prop' && VALUES.css[e.name]), val = pv && VALUES.css[pv.name].find(x => /^[a-z-]+$/.test(x.v) && x.v !== pv.name && low.replace(/[?.!]/g, '').split(/\s+/).includes(x.v) && !STOP.has(x.v));
  if (val && !howto) { const c = CARDS.find(c => c.lesson.world.id === 'css' && c.name.startsWith(`${pv.name}: ${val.v}`)) || CARDS.find(c => c.lesson.world.id === 'css' && c.name.includes(val.v) && T.cssNames(c).includes(pv.name)); topic = pv; return { html: P(`${C(`${pv.name}: ${val.v}`)} ${esc(val.m)}`) + (c ? P(fmt(c.desc)) + (c.facts?.length ? factTable(c.facts) : '') + block(c.code) + go(c) : ''), more: [`Values of ${pv.name}`, ...near(hits)].slice(0, 3), sure: true }; }
  // the main thing in the question
  const exact = CARDS.find(c => c.name.toLowerCase() === low.replace(/^(what is|what are|explain|define|tell me about)\s+(the |an? )?/, '').replace(/[?.!]+$/, ''));
  if (exact && !es.some(e => e.kind === 'tag' || e.kind === 'prop')) { topic = { kind: 'card', name: exact }; return { ...cardSay(exact), sure: true }; }
  const strongE = es.find(e => /^(attr|value)$/.test(e.kind) && !/[<:@-]/.test(nameOf(e)) ? keys(q).length <= 1 : keys(q).length <= 2 || /[<:@-]/.test(nameOf(e)) || general); if (strongE && !(howto && top?.cover > .8 && top.kind === 'card')) { topic = strongE; const r = about(strongE); return { ...r, more: [...r.more, ...near(hits)].slice(0, 3), sure: true }; }
  if (top && top.cover >= .5) { if (top.kind === 'card') topic = { kind: 'card', name: top.ref }; else if (top.kind === 'prop' || top.kind === 'tag') topic = { kind: top.kind, name: top.ref }; const r = docSay(top); return { ...r, more: [...near(hits, top), ...r.more].slice(0, 3), sure: top.cover > .7 }; }
  if (screen && mine && /^(what|how|which|where)\b/.test(low) && keys(q).length < 3) return why(q, screen);
  return { html: P('I could not find this on the site. I only know HTML, CSS, Tailwind, design and this game.') + (top && top.cover > .3 ? P('Did you mean one of these?') : ''), more: top && top.cover > .3 ? near(hits) : starters(), sure: false };
}
const near = (hits, not) => hits.filter(h => h !== not && h.kind !== 'quiz').map(h => h.kind === 'faq' ? h.ref.title : h.kind === 'card' ? h.ref.name : h.kind === 'level' ? h.ref.title : h.kind === 'tag' ? `What is <${h.ref}>?` : `What is ${h.ref}?`).filter((x, i, a) => a.indexOf(x) === i).slice(0, 3);
function seen(snap) {
  const n = T.now, l = n.lesson; let h = l ? P(`You are in <b>${esc(l.world.name)}, level ${l.n}: ${esc(l.title)}</b>${n.card ? `, at the card <b>${esc(n.card.name)}</b>` : n.step === 'quiz' ? ', in the quiz' : ', in the challenge'}.`) : P(`You are on the page <b>${esc(n.view[0].toUpperCase() + n.view.slice(1))}</b>.`);
  if (snap) { const t = {}; snap.els.slice(1).forEach(e => { t[e.tag] = (t[e.tag] || 0) + 1; }); const bad = troubles(snap); h += P(`In the preview I see: ${Object.entries(t).slice(0, 9).map(([k, c]) => `${c} ${C(`<${k}>`)}`).join(', ') || 'nothing yet'}.`) + (bad.length ? P(`${bad.length} thing${bad.length > 1 ? 's' : ''} to fix. Ask me to check your code.`) : ''); }
  return { html: h, more: snap ? ['Explain this code', 'Check my code'] : starters(), sure: true };
}
function starters() {
  const n = T.now; if (n.asked && document.querySelector('.opts')) return ['Solve this question', 'Quiz me'];
  if (document.querySelector('.goals li')?.offsetParent) return ['Give me a hint', 'Check my code'];
  if (n.card) return ['Why does it look like this?', 'Explain this code', `Quiz me on ${n.lesson.title}`];
  if (n.view === 'playground') return ['Check my code', 'Explain this code', 'How do I centre a div?'];
  return ['What should I learn next?', 'Which CSS wins?', 'Difference between flexbox and grid', 'Quiz me'];
}

// ---------- the window ----------
const face = '<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#divvy"/></svg>';
document.body.insertAdjacentHTML('beforeend', `<button type="button" id="askb" aria-expanded="false" aria-controls="ask">${face}<span>Ask Divvy</span></button>
<section id="ask" role="dialog" aria-label="Ask Divvy" hidden><header>${face}<div><b>Ask Divvy</b><small>Sees this page. Stays on your computer.</small></div><button type="button" id="askx" aria-label="Close">✕</button></header>
<div id="alog" aria-live="polite" tabindex="0"></div><div id="asmart" hidden></div>
<form id="aform"><div class="arow"><button type="button" id="apoint" aria-pressed="false">Point at it</button><button type="button" id="aclear">Clear</button></div><div class="ain"><textarea id="aq" rows="1" aria-label="Your question" placeholder="Why is this red?"></textarea><button class="go" aria-label="Send">Ask</button></div></form></section>`);
FX.dress(); // gives the two new robots their face
const box = $('#ask'), log = $('#alog'), input = $('#aq');
const chips = m => m?.length ? `<div class="amore">${m.map(x => `<button type="button" data-ask="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : '';
const add = (cls, html) => { log.insertAdjacentHTML('beforeend', `<div class="${cls}">${html}</div>`); const d = log.lastElementChild; log.scrollTop = Math.min(log.scrollHeight, d.offsetTop - (cls === 'me' ? 8 : 60)); return d; };
function said(html, more) { log.querySelectorAll('.amore').forEach(x => x.remove()); return add('bot', html + chips(more)); }
function open() { box.hidden = false; $('#askb').setAttribute('aria-expanded', 'true'); document.body.classList.add('asking'); if (!log.children.length) said(P('Hi! I know everything on this site, and I can see your page. What do you want to know?'), starters()); if (matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true }); }
function close() { box.hidden = true; $('#askb').setAttribute('aria-expanded', 'false'); document.body.classList.remove('asking'); pointing(false); $('#askb').focus({ preventScroll: true }); }
let pointOn = false;
function pointing(on) { if (on === pointOn) return; pointOn = on; $('#apoint').setAttribute('aria-pressed', on); T.toFrame({ t: 'point', on }); }
$('#askb').onclick = () => box.hidden ? open() : close(); $('#askx').onclick = close;
$('#aclear').onclick = () => { log.innerHTML = ''; topic = null; T.toFrame({ t: 'forget' }); said(P('What do you want to know?'), starters()); };
$('#apoint').onclick = () => { if ($('#work').hidden || !$('#frame').offsetParent) return said(P('Open a level or the Playground first. Then I can look at its preview.'), ['What should I learn next?']); pointing(!pointOn); if (pointOn) { said(P('Now click something in the preview.')); if (innerWidth <= 680) { box.hidden = true; $('#askb').setAttribute('aria-expanded', 'false'); document.body.classList.remove('asking'); } $('#stage').scrollIntoView({ block: 'nearest' }); } };
box.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
input.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); $('#aform').requestSubmit(); } };
input.oninput = () => { input.style.height = 'auto'; input.style.height = Math.min(130, input.scrollHeight + 4) + 'px'; };
$('#aform').onsubmit = e => { e.preventDefault(); const q = input.value.trim(); if (!q) return; input.value = ''; input.oninput(); ask(q); };
let turn = 0;
async function ask(q) {
  const id = ++turn; log.querySelectorAll('.amore').forEach(x => x.remove()); add('me', esc(q)); let r; if (!box.hidden && matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true });
  try { r = await answer(q); } catch (err) { console.error(err); r = { html: P('Something went wrong with this question. Try other words.'), more: starters() }; }
  if (id !== turn) return; const d = said(r.html, r.more); if (smart.on && !asking) await smart.say(q, r, d); asking = asking && log.contains($('.aopts button:not(:disabled)')) ? asking : null;
}
log.onclick = e => {
  const b = e.target.closest('button'); if (!b) { if (e.target.closest('.ago') && innerWidth <= 680) close(); return; }
  if (b.dataset.ask) return ask(b.dataset.ask);
  if (b.dataset.ok !== undefined) { const all = b.parentElement.querySelectorAll('button'); all.forEach(x => { x.disabled = true; if (x.dataset.ok) x.classList.add('right-a'); }); const ok = !!b.dataset.ok; if (!ok) b.classList.add('wrong-a'); const l = asking?.l, again = asking?.again || 'Quiz me'; asking = null; return said(P(ok ? 'Correct!' : 'Not quite. The green one is right.') + (l ? goLevel(l) : ''), [again === 'quiz me' ? 'Quiz me' : again[0].toUpperCase() + again.slice(1)]); }
  const bit = b.closest('.abit'); if (!bit) return; const code = bit.querySelector('pre').textContent;
  if (b.dataset.do === 'copy') return navigator.clipboard.writeText(code).then(() => { b.textContent = 'Copied'; }, () => { b.textContent = 'Copying was blocked'; });
  const old = bit.querySelector('iframe'); if (old) { old.remove(); b.textContent = 'See the result'; return; }
  const f = document.createElement('iframe'); f.title = 'Result'; f.setAttribute('sandbox', 'allow-scripts'); f.srcdoc = '<!DOCTYPE html><meta charset="utf-8">' + (bit.dataset.tw ? `<script>${TW_ENGINE.replace(/<\/script/gi, '<\\/script')}<\/script>` : '') + T.withFiles(code); bit.append(f); b.textContent = 'Hide the result'; f.scrollIntoView({ block: 'nearest' });
};
new ResizeObserver(() => document.documentElement.style.setProperty('--moves', ($('#work').hidden || !$('#moves').children.length ? 0 : $('#moves').offsetHeight) + 'px')).observe($('#moves')); new MutationObserver(() => document.documentElement.style.setProperty('--moves', ($('#work').hidden || !$('#moves').children.length ? 0 : $('#moves').offsetHeight) + 'px')).observe($('#work'), { attributes: true, childList: true, subtree: true });
addEventListener('hashchange', () => { pointOn = false; $('#apoint').setAttribute('aria-pressed', 'false'); const m = log.querySelector('.amore'); if (m) m.outerHTML = chips(starters()); });

// ---------- Chrome's own AI, if the computer has it: it writes the answer in its own words, from what was found above ----------
const smart = {
  on: false, s: null,
  opts: { expectedInputs: [{ type: 'text', languages: ['en'] }], expectedOutputs: [{ type: 'text', languages: ['en'] }] },
  async start() {
    if (!('LanguageModel' in window)) return; let a = 'unavailable'; try { a = await LanguageModel.availability(this.opts); } catch {} if (a === 'unavailable') return;
    const el = $('#asmart'); el.hidden = false; let want = false; try { want = localStorage.getItem('tagquest-smart') === '1'; } catch {}
    el.innerHTML = `<label><input type="checkbox" id="asw"> Smart answers</label><small>${a === 'available' ? 'Written by the AI inside Chrome. It can make mistakes.' : 'Free AI inside Chrome. The first time, Chrome downloads a big file (several GB).'}</small>`;
    const sw = $('#asw'), note = el.querySelector('small');
    sw.onchange = async () => {
      try { localStorage.setItem('tagquest-smart', sw.checked ? '1' : ''); } catch {} if (!sw.checked) { this.on = false; return; }
      note.textContent = 'Getting ready…';
      try { this.s ||= await LanguageModel.create({ ...this.opts, initialPrompts: [{ role: 'system', content: 'You are Divvy, a kind teacher inside Tag Quest, a site that teaches HTML, CSS, Tailwind CSS version 4 and web design to beginners. Use short, simple sentences. Answer the question first, then the reason. Trust the NOTES and the SCREEN more than your memory. If you do not know, say so. If the question is not about web pages or this site, say that you only help with those. Put code in ``` blocks and keep it short.' }], monitor: m => m.addEventListener('downloadprogress', e => { note.textContent = `Downloading: ${Math.round(e.loaded * 100)}%. You can go on asking.`; }) }); this.on = sw.checked; note.textContent = 'Written by the AI inside Chrome. It can make mistakes.'; }
      catch { sw.checked = false; note.textContent = 'Chrome could not start its AI here. The normal answers still work.'; }
    };
    if (want && a === 'available') { sw.checked = true; sw.onchange(); }
  },
  async say(q, r, d) {
    const old = d.innerHTML; let s;
    try {
      s = await this.s.clone(); d.innerHTML = '<div class="asay">Thinking…</div>'; const out = d.firstChild, n = T.now, screen = $('#work').hidden ? `The page ${n.view}` : `${n.lesson ? `Level "${n.lesson.title}"${n.card ? `, card "${n.card.name}": ${plain(n.card.desc)}` : ''}` : n.view}\nCode on the screen:\n${T.code().slice(0, 2200)}`, more = search(q, 3).map(h => textOf(docSay(h).html).slice(0, 700)).join('\n---\n');
      const st = s.promptStreaming(`SCREEN\n${screen}\n\nNOTES\n${textOf(r.html).slice(0, 1800)}\n---\n${more}\n\nQUESTION\n${q}`); let all = ''; for await (const c of st) { all += c; out.innerHTML = this.show(all); }
      if (!all.trim()) throw 0; d.innerHTML = `<div class="asay">${this.show(all)}</div>${r.sure === false ? '' : `<details><summary>From the site</summary>${old.replace(/<div class="amore">[\s\S]*$/, '')}</details>`}${chips(r.more)}`;
    } catch { d.innerHTML = old; } finally { s?.destroy?.(); }
  },
  show: t => t.split(/```\w*\n?/).map((x, i) => i % 2 ? `<pre>${colour(x.trimEnd())}</pre>` : x.trim().split(/\n{2,}|\n(?=[-*\d])/).filter(Boolean).map(p => P(esc(p.replace(/^#+ /, '').replace(/^[-*] /, '• ')).replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>'))).join('')).join(''),
};
smart.start();
window.askDivvy = { answer, ask, open, close, look, troubles, smart, textOf };
}
