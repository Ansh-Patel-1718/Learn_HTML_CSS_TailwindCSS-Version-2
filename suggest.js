// The suggestion list in the code editor: tags after "<", attributes, CSS properties, values and colours, Tailwind classes.
'use strict';
window.SUGGEST = (() => {
const src = document.querySelector('#src'), W = s => s.trim().split(/\s+/);
const table = s => Object.fromEntries(s.trim().split('\n').map(l => { const [n, d] = l.split(' | '); return [n.trim(), (d || '').trim()]; }));
const TAGS = table(WHY.tags), PROPS = table(WHY.props);
const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;

// ---------- what can be suggested ----------
const FIRST = W('p h1 h2 h3 h4 h5 h6 a img ul ol li div span button strong em br hr input label form section header nav main footer article table style');
const tagNames = [...new Set([...FIRST, ...Object.keys(TAGS)])];
const START = { a: ' href="|"></a>', img: ' src="|" alt="">', input: ' type="|">', link: ' rel="stylesheet" href="|">', meta: ' name="|" content="">', source: ' src="|">', iframe: ' src="|" title=""></iframe>', label: ' for="|"></label>', option: ' value="|"></option>', audio: ' src="|" controls></audio>', video: ' src="|" controls></video>', style: '>\n  |\n</style>' };
const EVERY = W('class id style title hidden lang');
const ATTR = { a: 'href target rel download', img: 'src alt width height loading', input: 'type name value placeholder required checked disabled min max step maxlength pattern autocomplete list', button: 'type disabled name value', form: 'action method autocomplete', label: 'for', select: 'name multiple required', option: 'value selected disabled', textarea: 'name rows cols placeholder required maxlength', video: 'src controls autoplay muted loop poster width height', audio: 'src controls autoplay muted loop', source: 'src srcset type media', track: 'src kind srclang label default', iframe: 'src title width height loading sandbox allow', link: 'rel href type media', meta: 'charset name content', script: 'src defer async type', ol: 'type start reversed', li: 'value', td: 'colspan rowspan', th: 'scope colspan rowspan', details: 'open name', dialog: 'open', progress: 'value max', meter: 'value min max low high optimum', time: 'datetime', html: 'lang', col: 'span', colgroup: 'span', fieldset: 'disabled', area: 'shape coords href alt', blockquote: 'cite', q: 'cite', abbr: 'title', map: 'name', canvas: 'width height', output: 'for name', base: 'href target' };
const BARE = /^(required|checked|disabled|hidden|controls|autoplay|muted|loop|multiple|selected|defer|async|open|reversed|default|download)$/;
const VALS = { 'input type': 'text email password number checkbox radio date time color range file search tel url submit reset button hidden month week datetime-local', 'button type': 'button submit reset', target: '_blank _self _parent _top', rel: 'stylesheet icon noopener noreferrer nofollow', loading: 'lazy eager', method: 'get post dialog', scope: 'col row', lang: 'en hi gu fr es de', autocomplete: 'on off name email', charset: 'UTF-8', 'meta name': 'viewport description author theme-color', kind: 'captions subtitles descriptions' };
const COMMON = W('color background-color background font-size font-family font-weight text-align margin padding border border-radius width height display gap flex-direction justify-content align-items position box-shadow line-height opacity cursor transition transform animation grid-template-columns max-width overflow');
const MORE = { display: ['flex', 'grid', 'block', 'inline', 'inline-block', 'none'], 'align-items': ['center'], 'justify-content': ['center', 'space-between'], 'text-align': ['center'], cursor: ['pointer'], position: ['relative', 'absolute', 'fixed', 'sticky'], 'font-size': ['16px', '1.5rem', '2rem'], 'font-family': ['system-ui, sans-serif', 'Georgia, serif', 'monospace', 'Arial, sans-serif'], 'font-weight': ['400', '700'], 'line-height': ['1.5'], margin: ['0 auto', '1rem', '10px'], padding: ['1rem', '10px', '10px 20px'], border: ['2px solid teal', '1px solid gray'], 'border-radius': ['8px', '16px', '50%'], width: ['100%', '50%', '200px'], height: ['100%', '100px', '100vh'], 'max-width': ['600px', '100%'], gap: ['1rem', '10px'], opacity: ['0.5'], 'box-shadow': ['0 4px 12px rgb(0 0 0 / 0.2)'], 'text-shadow': ['1px 1px 3px rgb(0 0 0 / 0.4)'], transition: ['all 0.3s ease'], transform: ['rotate(10deg)', 'scale(1.1)', 'translateX(20px)'], 'grid-template-columns': ['1fr 1fr', 'repeat(3, 1fr)'], background: ['linear-gradient(to right, teal, skyblue)'], 'background-image': ['linear-gradient(to right, teal, skyblue)'], 'aspect-ratio': ['16 / 9', '1'], filter: ['blur(4px)', 'grayscale(1)'], 'z-index': ['1', '10'] };
// properties that often take several values, so the cursor stays before the ";"
const MANY = /^(margin|padding|border(-(top|right|bottom|left|radius))?|outline|background|box-shadow|text-shadow|font|flex|grid|grid-area|animation|transition|transform|filter|inset|text-decoration)$/;
const TINTED = /^(background|border(-(top|right|bottom|left|block|inline))?|outline|box-shadow|text-shadow|text-decoration|column-rule|fill|stroke|background-image)$/;
const COLOURS = [...new Set(W(`red orange gold yellow green teal blue skyblue purple pink brown gray black white tomato coral salmon steelblue seagreen slateblue lavender beige
aliceblue antiquewhite aqua aquamarine azure bisque blanchedalmond blueviolet burlywood cadetblue chartreuse chocolate cornflowerblue cornsilk crimson cyan darkblue darkcyan darkgoldenrod darkgray darkgreen darkkhaki darkmagenta darkolivegreen darkorange darkorchid darkred darksalmon darkseagreen darkslateblue darkslategray darkturquoise darkviolet deeppink deepskyblue dimgray dodgerblue firebrick floralwhite forestgreen fuchsia gainsboro ghostwhite goldenrod greenyellow honeydew hotpink indianred indigo ivory khaki lavenderblush lawngreen lemonchiffon lightblue lightcoral lightcyan lightgoldenrodyellow lightgray lightgreen lightpink lightsalmon lightseagreen lightskyblue lightslategray lightsteelblue lightyellow lime limegreen linen magenta maroon mediumaquamarine mediumblue mediumorchid mediumpurple mediumseagreen mediumslateblue mediumspringgreen mediumturquoise mediumvioletred midnightblue mintcream mistyrose moccasin navajowhite navy oldlace olive olivedrab orangered orchid palegoldenrod palegreen paleturquoise palevioletred papayawhip peachpuff peru plum powderblue rebeccapurple rosybrown royalblue saddlebrown sandybrown seashell sienna silver slategray snow springgreen tan thistle turquoise violet wheat whitesmoke yellowgreen`)), 'transparent', 'currentColor'];
const HEX = W('#ffffff #f5f5f5 #cccccc #888888 #333333 #000000 #e57373 #f0a868 #e8d27a #81b29a #4b7566 #6fa8dc #4b6b8a #8e7cc3 #d98cae');
const AT = { '@media': '@media (max-width: 600px) {\n  |\n}', '@keyframes': '@keyframes | {\n  from { }\n  to { }\n}', '@supports': '@supports (|) {\n}', '@container': '@container (min-width: 400px) {\n  |\n}', '@layer': '@layer | {\n}', '@font-face': '@font-face {\n  |\n}' };
const TW = { red: '#ef4444', orange: '#f97316', amber: '#f59e0b', yellow: '#eab308', lime: '#84cc16', green: '#22c55e', emerald: '#10b981', teal: '#14b8a6', cyan: '#06b6d4', sky: '#0ea5e9', blue: '#3b82f6', indigo: '#6366f1', violet: '#8b5cf6', purple: '#a855f7', fuchsia: '#d946ef', pink: '#ec4899', rose: '#f43f5e', slate: '#64748b', gray: '#6b7280' };
const shade = (hex, n) => n === 500 ? hex : n < 500 ? `color-mix(in srgb, ${hex} ${n / 5}%, white)` : `color-mix(in srgb, ${hex} ${(1000 - n) / 5}%, black)`;
let classes;
const twClasses = () => classes ||= REF.tw.flatMap(([n, css, tint]) => tint && n.endsWith('-orange-500')
  ? Object.entries(TW).flatMap(([c, hex]) => [500, 100, 200, 300, 400, 600, 700, 800, 900].map(s => ({ t: n.replace('orange-500', `${c}-${s}`), swatch: shade(hex, s) })))
  : [{ t: n, d: css.replace(/\s+/g, ' ') }]);

const known = new Map(REF.css.map(r => [r[0], r]));
const why = p => { const a = p.split('-'); while (a.length) { const d = PROPS[a.join('-')]; if (d) return d; a.pop(); } return ''; };
const props = [...new Set([...COMMON, ...Object.keys(PROPS), ...known.keys()])].filter(p => known.has(p) && !/^[@-]/.test(p));
const rank = (list, w, max = 60) => { // names that start with the word first, then names that contain it
  w = w.toLowerCase(); const a = [], b = [];
  for (const x of list) { const i = x.t.toLowerCase().indexOf(w); if (i === 0) x.t.length === w.length ? a.unshift(x) : a.push(x); else if (i > 0 && w.length > 1) b.push(x); }
  return [...a, ...b].slice(0, max);
};
function values(prop) {
  const r = known.get(prop); if (!r) return [];
  const ok = v => { try { return CSS.supports(prop, v); } catch { return true; } };
  const said = VALUES.css[prop] || [], out = [...said.map(x => ({ t: x.v, d: x.m, ...(CSS.supports('color', x.v) && { swatch: x.v }) })), ...[...(MORE[prop] || []), ...r[1].filter(v => v !== '20px' && v !== 'tomato' && !/^(transparent|currentColor)$/.test(v) && ok(v))].map(t => ({ t }))];
  const tint = r[2].includes('<color>') || TINTED.test(prop);
  if (tint) out.push(...COLOURS.map(t => ({ t, swatch: t })));
  return { list: out.filter((x, i) => out.findIndex(y => y.t === x.t) === i), tint };
}

// ---------- what is the cursor in? ----------
function css(text, inline) { // text: the CSS up to the cursor
  text = text.replace(/\/\*[\s\S]*?\*\//g, ''); if (text.includes('/*')) return null;
  const stack = []; let from = 0;
  for (let i = 0, q = ''; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === q) q = ''; continue; }
    if (c === '"' || c === "'") q = c;
    else if (c === '{') { stack.push(text.slice(from, i).trim()); from = i + 1; }
    else if (c === '}') { stack.pop(); from = i + 1; } else if (c === ';') from = i + 1;
  }
  const part = text.slice(from), at = /^\s*(@[\w-]*)$/.exec(part);
  if (!inline && at) return { word: at[1], kind: 'at', items: rank(Object.keys(AT).map(t => ({ t })), at[1]) };
  const inside = stack.at(-1); if (!inline && (inside === undefined || /^@(?!font-face|page)/.test(inside))) { // outside a rule: which element to style
    const w = /^\s*([.#]?[\w-]*)$/.exec(part); if (!w || /keyframes/.test(inside || '')) return null;
    const page = new DOMParser().parseFromString(src.value, 'text/html').body, names = new Set();
    for (const e of page.querySelectorAll('*')) { names.add(e.localName); e.classList.forEach(c => names.add('.' + c)); if (e.id) names.add('#' + e.id); }
    ['body', ...FIRST].forEach(t => t !== 'style' && names.add(t)); names.delete('style'); names.delete('script');
    return { word: w[1], kind: 'rule', quiet: !w[1], items: rank([...names].map(t => ({ t, d: TAGS[t] || (t[0] === '.' ? 'Your class' : 'Your id') })), w[1]) };
  }
  const m = /^\s*(-{0,2}[a-z-]*)$/i.exec(part);
  if (m) return { word: m[1], kind: 'prop', quiet: !m[1], items: rank(props.map(t => ({ t, d: why(t) })), m[1]) };
  const v = /^\s*([\w-]+)\s*:([\s\S]*)$/.exec(part); if (!v || /["']/.test(v[2])) return null;
  const prop = v[1].toLowerCase(), word = /[^\s,(/]*$/.exec(v[2])[0], first = !v[2].slice(0, v[2].length - word.length).trim();
  if (/^[\d.+-]/.test(word)) return null;
  const { list = [], tint } = values(prop); if (!list.length) return null;
  const fn = /\([^)]*$/.test(v[2]); if (fn && !tint) return null;
  const pool = word[0] === '#' ? (tint ? HEX.map(t => ({ t, swatch: t })) : []) : fn ? list.filter(x => x.swatch) : first ? list : list.filter(x => !x.t.includes(' '));
  return { word, kind: 'value', prop, tint, quiet: !word && !first, items: rank(pool, word, 170) };
}
function look(force) {
  const at = src.selectionStart; if (at !== src.selectionEnd) return null;
  const v = src.value, b = v.slice(0, at), after = v.slice(at);
  if (/\w/.test(after[0] || '') && !force) return null;
  const line = b.slice(b.lastIndexOf('\n') + 1);
  if (b.lastIndexOf('<!--') > b.lastIndexOf('-->')) return null;
  const block = /<(style|script)\b[^>]*>(?![\s\S]*<\/\1)([\s\S]*)$/i.exec(b);
  if (block && !/<\/[a-z]*$/i.test(b)) return block[1].toLowerCase() === 'style' ? css(block[2]) : null;
  if (line.trim() === '!' && !after.split('\n')[0].trim()) return { word: '!', kind: 'page', items: [{ t: '!', d: 'The start of a whole HTML page' }] };
  let m = /<(\/?)([a-z][a-z0-9]*)?$/i.exec(b);
  if (m && m[1]) { // close the tag that is still open
    const open = []; for (const x of b.slice(0, m.index).replace(/<!--[\s\S]*?-->/g, '').matchAll(/<(\/?)([a-z][a-z0-9]*)\b(?:"[^"]*"|'[^']*'|[^>"'])*>/gi)) { const n = x[2].toLowerCase(); if (VOID.test(n)) continue; if (!x[1]) open.push(n); else { const i = open.lastIndexOf(n); if (i >= 0) open.length = i; } }
    return { word: m[2] || '', kind: 'close', items: rank([...new Set(open.reverse())].map(t => ({ t, d: 'Close this tag' })), m[2] || '') };
  }
  if (m) return { word: m[2] || '', kind: 'tag', items: rank(tagNames.map(t => ({ t, d: TAGS[t] })), m[2] || '', 120) };
  m = /<([a-z][a-z0-9]*)\b((?:\s+[^\s=>"'/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s"'>]+))?)*)\s+(?:([\w-]*)|([\w-]+)\s*=\s*(["'])((?:(?!\5)[^<])*))$/i.exec(b); if (!m) return null;
  const tag = m[1].toLowerCase();
  if (m[4] === undefined) { const used = W(m[2] || '').map(x => x.split('=')[0]), w = m[3]; return { word: w, kind: 'attr', quiet: !w, items: rank([...W(ATTR[tag] || ''), ...EVERY].filter(x => x && !used.includes(x)).map(t => ({ t })), w) }; }
  const name = m[4].toLowerCase(), val = m[6];
  if (name === 'style') return css(val, true);
  if (name === 'class') {
    if (!src.dataset.tw) return null;
    const full = /\S*$/.exec(val)[0], word = full.slice(full.lastIndexOf(':') + 1);
    return { word, kind: 'class', quiet: !word, items: word ? rank(twClasses(), word, 80) : twClasses().slice(0, 60) };
  }
  const list = VALS[`${tag} ${name}`] || (name === 'type' ? '' : VALS[name]) || '';
  return list && !/\s/.test(val) ? { word: val, kind: 'choice', items: rank(W(list).map(t => ({ t, d: (VALUES.html[`${tag}:${name}`] || VALUES.html[name])?.find(x => x.v === t)?.m })), val) } : null;
}

// ---------- the list on screen ----------
const box = document.createElement('div'); box.id = 'suggest'; box.hidden = true;
box.innerHTML = '<div role="listbox" id="suggest-list" aria-label="Suggestions"></div><label class="any"><input type="color" value="#6fa8dc" aria-label="Pick any colour"><span>Pick any colour</span></label>';
document.body.append(box);
const listEl = box.firstChild, any = box.lastChild, wheel = any.firstChild;
src.setAttribute('aria-autocomplete', 'list'); src.setAttribute('aria-controls', 'suggest-list');
let now = null, sel = 0, busy = false, picking = false;
const hide = () => { now = null; box.hidden = true; src.removeAttribute('aria-activedescendant'); };
const mark = i => {
  const o = listEl.children; o[sel]?.setAttribute('aria-selected', 'false'); sel = (i + o.length) % o.length; const el = o[sel]; el.setAttribute('aria-selected', 'true');
  if (el.offsetTop < listEl.scrollTop) listEl.scrollTop = el.offsetTop; else if (el.offsetTop + el.offsetHeight > listEl.scrollTop + listEl.clientHeight) listEl.scrollTop = el.offsetTop + el.offsetHeight - listEl.clientHeight;
  src.setAttribute('aria-activedescendant', el.id);
};
const pen = document.createElement('canvas').getContext('2d');
function place() {
  const s = getComputedStyle(src), r = src.getBoundingClientRect(), up = src.value.slice(0, src.selectionStart - now.word.length), n = up.split('\n'); pen.font = `${s.fontSize} ${s.fontFamily}`;
  const lh = parseFloat(s.lineHeight), pad = parseFloat(s.paddingTop), x = r.left + pad + pen.measureText(n.at(-1).replace(/\t/g, '  ')).width - src.scrollLeft, y = r.top + pad + n.length * lh - src.scrollTop;
  const w = box.offsetWidth, h = box.offsetHeight, bar = document.querySelector('#moves')?.offsetHeight || 0, room = (window.visualViewport?.height || innerHeight) - bar;
  box.style.left = Math.max(8, Math.min(x - 8, document.documentElement.clientWidth - w - 8)) + 'px';
  box.style.top = (y + h + 8 > room && y - lh - h > 4 ? y - lh - h - 4 : y + 4) + 'px';
}
function show(force) {
  const s = look(force); if (!s || !s.items.length || (s.quiet && !force)) return hide();
  if (s.items.length === 1 && s.items[0].t === s.word && /value|choice|class|attr/.test(s.kind)) return hide(); // already written
  now = { ...s, at: src.selectionStart }; sel = 0;
  listEl.replaceChildren(...s.items.map((x, i) => {
    const o = document.createElement('div'); o.id = 'sg' + i; o.setAttribute('role', 'option'); o.setAttribute('aria-selected', 'false'); o.dataset.i = i;
    if (x.swatch) { const c = document.createElement('i'); c.style.setProperty('--c', x.swatch); o.append(c); }
    const b = document.createElement('b'); b.textContent = x.t; o.append(b);
    if (x.d) { const d = document.createElement('span'); d.textContent = x.d; o.append(d); } return o;
  }));
  any.hidden = !s.tint; box.hidden = false; listEl.scrollTop = 0; mark(0); place();
}

// ---------- writing the chosen one ----------
function put(text, from, to) { // "|" shows where the cursor goes
  const i = text.indexOf('|'), t = text.replace('|', ''); busy = true; src.focus({ preventScroll: true }); src.setSelectionRange(from, to);
  if (!document.execCommand('insertText', false, t)) { src.setRangeText(t, from, to, 'end'); src.oninput(); } // the first way keeps Undo working
  if (i >= 0) src.setSelectionRange(from + i, from + i); busy = false;
}
function accept(i, own) {
  const { kind, word, at, prop } = now, t = own || now.items[i].t, from = at - word.length, v = src.value, after = v.slice(at), rest = after.split('\n')[0]; hide();
  const indent = /^\s*/.exec(v.slice(v.lastIndexOf('\n', from - 1) + 1, from))[0], lines = s => s.replace(/\n/g, '\n' + indent);
  if (kind === 'page') return src.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true, cancelable: true }));
  if (kind === 'tag') put(/^\s*(>|\/|[\w-]+=)/.test(rest) ? t : t + lines(START[t] || (VOID.test(t) ? '>|' : `>|</${t}>`)), from, at);
  else if (kind === 'close') put(t + (after[0] === '>' ? '' : '>'), from, at);
  else if (kind === 'attr') put(BARE.test(t) || /^\s*=/.test(rest) ? t : t + '="|"', from, at);
  else if (kind === 'rule') put(rest.trim() ? t : lines(t + ' {\n  |\n}'), from, at);
  else if (kind === 'at') put(lines(AT[t]), from, at);
  else if (kind === 'prop') put(/^\s*:/.test(rest) ? t : `${t}: |${/^\s*;/.test(rest) ? '' : ';'}`, from, at);
  else put(t + (kind === 'value' && !MANY.test(prop) && !rest.trim() && !/\([^)]*$/.test(v.slice(v.lastIndexOf(':', from), from)) ? ';' : ''), from, at);
  if (kind === 'value' && !MANY.test(prop) && src.value[src.selectionStart] === ';' && !/\([^)]*$/.test(v.slice(v.lastIndexOf(':', from), from))) src.setSelectionRange(src.selectionStart + 1, src.selectionStart + 1);
  if (/^(prop|attr|tag|at)$/.test(kind)) show(); // go on with the values
}

src.addEventListener('input', e => { if (!busy && !e.isComposing) /^delete/.test(e.inputType || '') && !now ? hide() : show(); });
src.addEventListener('keydown', e => {
  if (e.isComposing) return; const stop = () => { e.preventDefault(); e.stopImmediatePropagation(); };
  if (e.key === ' ' && e.ctrlKey) { stop(); return show(true); }
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (now) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { stop(); return mark(sel + (e.key === 'ArrowDown' ? 1 : -1)); }
    if (e.key === 'Escape') { stop(); return hide(); }
    if ((e.key === 'Enter' && !e.shiftKey) || (e.key === 'Tab' && !e.shiftKey)) {
      if (now.kind === 'page') return hide(); // the editor writes the page itself
      if (e.key === 'Enter' && /value|choice|class/.test(now.kind) && now.items[sel].t === now.word) hide(); // already written: a normal new line
      else { stop(); return accept(sel); }
    } else if (/^(Arrow(Left|Right)|Home|End|Page)/.test(e.key)) hide();
  }
  const at = src.selectionStart; if (at !== src.selectionEnd || src.value[at] !== ';' || !/<style\b[^>]*>(?![\s\S]*<\/style)|style\s*=\s*["'][^"']*$/i.test(src.value.slice(0, at))) return;
  if (e.key === ';') { stop(); hide(); src.setSelectionRange(at + 1, at + 1); } // type over the ";" that is already there
  else if (e.key === 'Enter') src.setSelectionRange(at + 1, at + 1);
});
src.addEventListener('click', hide);
src.addEventListener('scroll', () => now && place());
src.addEventListener('blur', () => setTimeout(() => { if (!box.contains(document.activeElement) && !picking) hide(); }, 0));
document.addEventListener('pointerdown', e => { if (now && e.target !== src && !box.contains(e.target)) { picking = false; hide(); } });
addEventListener('scroll', () => now && place(), { passive: true }); addEventListener('resize', () => now && place()); addEventListener('hashchange', hide);
listEl.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse') e.preventDefault(); });
listEl.addEventListener('click', e => { const o = e.target.closest('[role=option]'); if (o && now) accept(+o.dataset.i); });
any.addEventListener('pointerdown', () => { picking = true; });
wheel.addEventListener('change', () => { picking = false; if (now) accept(0, wheel.value); });
return { hide };
})();
