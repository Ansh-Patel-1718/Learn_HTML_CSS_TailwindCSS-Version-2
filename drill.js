// "Your turn": makes a writing task out of any card, and finds common mistakes in what the learner types.
// makeDrills(tools) returns { drill(card), mistake(code, isTailwind) }.
window.makeDrills = ({ classInfo, propInfo }) => {
  const VOID = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
  const LOOSE = /^(p|li|dt|dd|tr|td|th|thead|tbody|tfoot|option|optgroup|colgroup|rt|rp|html|head|body)$/; // closing is optional in HTML
  const uniq = a => [...new Set(a)], squash = s => s.replace(/\s+/g, ' ').trim();
  const noComments = s => s.replace(/<!--[\s\S]*?(-->|$)/g, '').replace(/\/\*[\s\S]*?(\*\/|$)/g, '');
  const STYLE = /<style[^>]*>([\s\S]*?)(<\/style>|$)/gi, BLOCKS = /<(style|script)\b[^>]*>[\s\S]*?(<\/\1>|$)/gi;
  const cssOf = s => [...s.matchAll(STYLE)].map(m => m[1]).join('\n');
  const tagsIn = s => [...s.matchAll(/<([a-z][\w-]*)(?=[\s>/])/gi)].map(m => m[1]);
  const words = s => s.toLowerCase().match(/[a-z@-][\w@-]*/g) || [];

  // ---------- a small CSS reader ----------
  function readCss(text, path = [], out = []) {
    let i = 0, start = 0, quote = '', depth = 0;
    const decls = {}, says = [];
    const line = s => { s = s.trim(); if (!s) return; if (s[0] === '@') { says.push(s); return; } const k = s.indexOf(':'); if (k > 0) decls[s.slice(0, k).trim().toLowerCase().replace(/^--.*/, () => s.slice(0, k).trim())] = squash(s.slice(k + 1).replace(/!important/, '')); };
    for (; i < text.length; i++) {
      const c = text[i];
      if (quote) { if (c === '\\') i++; else if (c === quote) quote = ''; continue; }
      if (c === '"' || c === "'") { quote = c; continue; }
      if (c === '(') depth++; if (c === ')') depth--;
      if (depth > 0) continue;
      if (c === ';') { line(text.slice(start, i)); start = i + 1; }
      if (c === '{') {
        const sel = squash(text.slice(start, i)); let d = 1, j = i + 1, q = '';
        for (; j < text.length && d; j++) { const x = text[j]; if (q) { if (x === '\\') j++; else if (x === q) q = ''; } else if (x === '"' || x === "'") q = x; else if (x === '{') d++; else if (x === '}') d--; }
        const kid = { sel, path }; out.push(kid); Object.assign(kid, readCss(text.slice(i + 1, d ? j : j - 1), [...path, sel], out)); i = j - 1; start = j;
      }
    }
    line(text.slice(start));
    return path.length ? { decls, says } : { rules: out, says };
  }
  const flat = s => s.toLowerCase().replace(/\s*([>+~,:()])\s*/g, '$1').replace(/::(?=before|after|first-l)/g, ':').replace(/["']/g, '').trim();
  const at = r => /^@[\w-]+/.exec(r.sel)?.[0];
  const known = p => p.startsWith('--') || CSS.supports(p, 'inherit');
  const fine = (p, v, model) => !!v && (p.startsWith('--') || !known(p) || /var\(|env\(|attr\(|--[a-z]+\(/.test(v) || squash(v) === squash(model || '') || CSS.supports(p, v));

  function cssGoals(card, model, base, tw) {
    const name = card.name.toLowerCase(), nw = words(name), { rules, says } = readCss(noComments(model)), goals = [];
    const get = code => { let s = cssOf(code); if (base) s = s.split(base).join(''); return readCss(noComments(s)); };
    for (const s of says) { const a = /^@[\w-]+/.exec(s)[0]; goals.push({ rank: nw.includes(a) ? 0 : 3, label: `Write a *${a}* line that ends with *;*`, hint: s + ';', ok: c => get(c).says.some(x => x.startsWith(a)) }); }
    for (const r of rules) {
      const a = at(r), step = r.path.some(p => p.startsWith('@keyframes'));
      if (a) {
        const own = Object.keys(r.decls);
        goals.push({ rank: 0, label: a === '@keyframes' ? 'Write *@keyframes* with a name and at least one step' : `Write *${a}${/^@(media|container|supports|scope|custom-variant|utility|layer|variant)$/.test(a) ? ' …' : ''} { }* with something inside`, hint: `${r.sel} { … }`,
          ok: c => { const u = get(c).rules; return u.some(x => at(x) === a && (Object.keys(x.decls).length || x.says.length || u.some(k => k.path.includes(x.sel) && (Object.keys(k.decls).length || k.says.length)))); } });
        if (tw) for (const p of own.filter(p => p.startsWith('--')).slice(0, 3)) goals.push({ rank: 1, label: `Make the theme value *${p}*`, hint: `${p}: ${r.decls[p]};`, ok: c => get(c).rules.some(x => at(x) === a && x.decls[p]) });
        continue;
      }
      if (step) continue;
      const sel = flat(r.sel);
      for (const s of r.says) { const w = /^@[\w-]+/.exec(s)[0]; goals.push({ rank: 0, label: `Use *${w}* inside *${r.sel}*`, hint: s + ';', ok: c => get(c).rules.some(x => flat(x.sel) === sel && x.says.some(y => y.startsWith(w + ' '))) }); }
      for (const [p, v] of Object.entries(r.decls)) {
        const free = p.startsWith('--') && !tw, named = nw.includes(p) || nw.some(w => p.startsWith(w + '-') && w.length > 3);
        const fns = uniq((v.match(/[a-z][\w-]*(?=\()/gi) || []).filter(f => f === 'var' || name.includes(f.toLowerCase() + '(')));
        const unit = /^-?[\d.]+([a-z%]+)$/i.exec(v)?.[1], needUnit = unit && nw.concat(name.split(/[\s,]+/)).includes(unit) ? unit : '';
        const word = /^[a-z][a-z-]*$/i.test(v) && known(p) && !CSS.supports('color', v), exact = word && (!named || name.includes(`${p}: ${v}`)), hash = v[0] === '#' && /hex/.test(name);
        const need = exact ? ` to *${v}*` : fns.length ? ` using *${fns.join('()* and *')}()*` : needUnit ? ` in *${needUnit}*` : hash ? ' with a *#* colour' : '';
        goals.push({ rank: named || fns.length ? 1 : 2, label: free ? `In *${r.sel}*, make a variable that starts with *--*` : `In *${r.sel}*, set *${p}*${need}`, hint: `${p}: ${v};`,
          ok: c => get(c).rules.some(x => flat(x.sel) === sel && (free ? Object.keys(x.decls).some(k => /^--./.test(k)) : fine(p, x.decls[p], v) && (!exact || x.decls[p].toLowerCase() === v.toLowerCase()) && fns.every(f => x.decls[p].includes(f + '(')) && (!needUnit || x.decls[p].includes(needUnit)) && (!hash || x.decls[p][0] === '#'))) });
      }
    }
    return top(goals, 5);
  }
  // keep the most important goals, in the order they appear in the example
  const top = (goals, n) => { const seen = new Set(), list = goals.filter(g => !seen.has(g.label) && seen.add(g.label)); const keep = new Set([...list].sort((a, b) => a.rank - b.rank).slice(0, n)); return list.filter(g => keep.has(g)); };

  // ---------- HTML ----------
  const dom = s => new DOMParser().parseFromString(s, 'text/html');
  const REF_ATTRS = ['for', 'list', 'popovertarget', 'commandfor', 'interestfor', 'form', 'headers', 'usemap', 'aria-labelledby'];
  const broken = d => { for (const a of REF_ATTRS) for (const e of d.querySelectorAll(`[${a}]`)) for (const id of e.getAttribute(a).replace('#', '').split(' ')) if (a === 'usemap' ? !d.querySelector(`map[name="${CSS.escape(id)}"]`) : !d.getElementById(id)) return [a, id];
    for (const e of d.querySelectorAll('[href^="#"]')) { const id = e.getAttribute('href').slice(1); if (id && !d.getElementById(id)) return ['href', id]; } return null; };
  function htmlDrill(card) {
    const name = card.name, code = noComments(card.code), own = uniq([...name.matchAll(/<([a-z][a-z0-9-]*)/gi)].map(m => m[1])).filter(t => tagsIn(code).includes(t));
    const given = own.some(t => /^(style|script)$/.test(t)) || /style|attribute|CSS/i.test(name) && !/<script/.test(code) ? '' : (card.code.replace(/<!--[\s\S]*?-->/g, '').match(BLOCKS) || []).join('\n').trim(), scripted = /<script/.test(given);
    const body = given ? code.replace(BLOCKS, '') : code, d = dom(body), goals = [], lower = name.toLowerCase();
    if (/<!--/.test(name)) goals.push({ rank: 0, label: 'Write a comment: starts with *<!--* and ends with *-->*', hint: '<!-- my note -->', ok: c => /<!--[\s\S]*?\S[\s\S]*?-->/.test(c) });
    if (/doctype/i.test(code) && (/doctype/i.test(name) || /head$/.test(name))) goals.push({ rank: 0, label: 'Start with *<!DOCTYPE html>*', hint: '<!DOCTYPE html>', ok: c => /^\s*<!doctype html>/i.test(noComments(c)) });
    if (/entit/i.test(name)) goals.push({ rank: 0, label: 'Use 3 different entities, such as *&lt;* or *&copy;*', hint: '&lt; &amp; &copy;', ok: c => uniq(c.match(/&[a-z]+;|&#\d+;/gi) || []).length >= 3 });
    const tags = tagsIn(body), order = uniq(tags);
    order.forEach(t => { const n = Math.min(tags.filter(x => x === t).length, 2); goals.push({ rank: own.includes(t) ? 0 : 2, label: n > 1 ? `Write *<${t}>* at least twice` : `Write *<${t}>*`, hint: VOID.test(t) ? `<${t}>` : `<${t}> … </${t}>`, ok: c => tagsIn(noComments(c)).filter(x => x === t).length >= n }); });
    const dull = /^(style|class|width|height|border|cellpadding|x|y|x1|x2|y1|y2|cx|cy|r|rx|ry|fill|stroke|stroke-width|d|points|font-size|font-weight|viewbox|xmlns|id|offset)$/i, picked = [];
    for (const e of d.querySelectorAll('*')) for (const { name: a, value: v } of e.attributes) {
      const t = e.localName, first = lower.includes(a.toLowerCase()) && new RegExp(`(^|[^\\w-])${a.replace(/[^\w-]/g, '')}($|[^\\w-])`, 'i').test(name), mine = own.includes(t), full = lower.includes(`${a}="${v}"`.toLowerCase()) ;
      if (dull.test(a) && !first && !(scripted && a === 'id') && !(a === 'style' && /inline/i.test(name))) continue;
      if (picked.includes(a + t + (full ? v : ''))) continue; picked.push(a + t + (full ? v : ''));
      const val = full || a === 'type' && t === 'input' || /^(command|popover|shadowrootmode)$/.test(a) && v || scripted && a === 'id' ? v : null;
      goals.push({ rank: first || full ? 0 : mine ? 1 : /^on/.test(a) ? 3 : 2, label: `Add *${a}${val ? `="${val}"` : ''}* to *<${t}>*`, hint: v ? `${a}="${v}"` : a,
        ok: c => [...dom(noComments(c)).querySelectorAll('*')].some(x => x.localName === t && x.hasAttribute(a) && (val === null || x.getAttribute(a) === val) && (!v || x.getAttribute(a) !== '' || a === 'alt')) });
    }
    const pairs = uniq([...d.body.querySelectorAll('* > *')].filter(e => e.parentElement !== d.body && e.parentElement.localName !== 'tbody' && !/^t(body|r|d|h)$/.test(e.localName)).map(e => e.parentElement.localName + ' ' + e.localName)).slice(0, 2);
    pairs.forEach(p => { const [a, b] = p.split(' '); goals.push({ rank: own.length && !own.includes(a) && !own.includes(b) ? 3 : 1, label: `Put *<${b}>* inside *<${a}>*`, hint: `<${a}> <${b}> … </${a}>`, ok: c => [...dom(noComments(c)).querySelectorAll('*')].some(e => e.localName === b && e.parentElement?.closest(CSS.escape(a))) }); });
    const list = top(goals, 6);
    if (!broken(d) && (d.querySelector(REF_ATTRS.map(a => `[${a}]`).join()) || d.querySelector('[href^="#"]:not([href="#"])'))) list.push({ label: 'Names match: what points to an *id* finds that id', hint: 'for="city" needs id="city"', ok: c => { const u = dom(noComments(c)); return !!u.querySelector(REF_ATTRS.map(a => `[${a}]`).join() + ',[href^="#"]') && !broken(u); } });
    if (tags.some(t => !VOID.test(t) && !LOOSE.test(t)) || tags.some(t => !VOID.test(t))) list.push({ label: 'Every tag that opens is closed', hint: '</p>', ok: c => tagsIn(noComments(c)).length > 0 && !unclosed(c) });
    return { start: given ? given + '\n\n' : '', goals: list, model: card.code, note: given ? 'The style or script is already there. You write the HTML.' : 'Write it from nothing. Use your own words.' };
  }

  // ---------- Tailwind ----------
  const cut = c => { let d = 0, k = 0; for (let i = 0; i < c.length; i++) { if (/[[(]/.test(c[i])) d++; else if (/[\])]/.test(c[i])) d--; else if (c[i] === ':' && !d) k = i + 1; } return [c.slice(0, k), c.slice(k)]; };
  const fam = c => c.replace(/^-|!$/g, '').replace(/\/[\w.%[\]]+$/, '').replace(/-(\[.*\]|\(.*\)|\d[\d./]*%?|px|full|xs|sm|base|md|lg|xl|\dx[sl]|(?:[a-z]+-\d{2,3})|black|white|transparent|tight|snug|normal|relaxed|loose|tighter|wide|wider|widest|none)$/, '');
  const same = (a, b) => { if (a === b) return true; const [va, ca] = cut(a), [vb, cb] = cut(b); return va === vb && fam(ca) === fam(cb) && fam(ca) !== ca && classInfo(b)?.prop === classInfo(a)?.prop; };
  const classes = code => [...noComments(code).matchAll(/class\s*=\s*"([^"]*)"/g)].flatMap(m => m[1].split(/\s+/).filter(Boolean));
  const classGoals = list => { const seen = new Set(); return uniq(list).map(goalFor).filter(g => !seen.has(g.label) && seen.add(g.label)).slice(0, 6); };
  const goalFor = k => {
    const [v, c] = cut(k), f = fam(c), i = classInfo(k), p = i && propInfo(i.prop), what = i?.what || p?.what;
    return { label: `*${v}${f !== c.replace(/^-|!$/g, '').replace(/\/[\w.%[\]]+$/, '') ? f + '-…' : c}*${what ? ' ' + what : ''}`, hint: k, ok: code => classes(code).some(u => same(k, u)) };
  };
  function twDrill(card) {
    if (card.own) return { start: card.tpl.html.split('$').join(''), goals: classGoals(card.own.split(/\s+/)), model: card.code, note: 'Write the classes inside *class=""*. The … means you choose the size or colour.' };
    if (/<style/.test(card.code)) {
      const model = cssOf(card.code), goals = cssGoals(card, model, '', true);
      return goals.length ? { start: card.code.replace(/(<style[^>]*>)[\s\S]*?(<\/style>)/, '$1\n  /* your turn */\n  \n$2'), goals, model: card.code, note: 'Write the CSS inside the *style* tag. The HTML below already uses it.' } : null;
    }
    if (/^\s*<pre/.test(card.code)) return null;
    const all = [...card.code.matchAll(/class="([^"]*)"/g)].map(m => m[1].split(/\s+/)), keys = card.name.toLowerCase().replace(/\{[^}]*\}/g, '').match(/[@a-z*][\w@*-]*/g) || [];
    let focus = uniq(all.flat()).filter(c => { const [v, b] = cut(c), f = b.replace(/^-/, ''); return keys.some(k => k.length > 1 && (f === k || f.startsWith(k.replace(/-$/, '') + '-') && !/^(text|bg|flex|and|a|p|w|h)$/.test(k) || v.split(':').some(x => x && (x === k || x.startsWith(k.replace(/-$/, '') + '-') || x.startsWith(k.replace(/-$/, '') + '['))))); }).slice(0, 6);
    if (!focus.length) focus = uniq([...all].sort((a, b) => b.length - a.length)[0] || []).filter(c => classInfo(c)).slice(0, 6);
    if (!focus.length) return null;
    return { start: card.code.replace(/class="([^"]*)"/g, (m, c) => `class="${c.split(/\s+/).filter(k => !focus.includes(k)).join(' ')}"`), goals: classGoals(focus), model: card.code, note: 'Some classes were taken out. Put them back where they belong. The … means you choose.' };
  }

  // ---------- pick the right kind ----------
  const memo = new Map();
  function drill(card) {
    if (memo.has(card.id)) return memo.get(card.id);
    let d = null; const w = card.lesson.world.id;
    if (w === 'design') return card.fix; // checked in the preview, see game.js
    if (w === 'html') d = htmlDrill(card);
    if (w === 'tw') d = twDrill(card);
    if (w === 'css') {
      if (card.parts) {
        const { css, base, html, sel } = card.parts;
        d = { start: `<style>\n${base ? base + '\n\n' : ''}${sel ? `${sel} {\n  /* your turn */\n  \n}` : '/* your turn */\n'}\n</style>\n\n${html}`, goals: cssGoals(card, css, base), model: card.code, note: sel ? `Write inside *${sel} { }*. Try your own values.` : 'Write the CSS rules in the empty place. Try your own values.' };
      } else if (/<style/.test(card.code)) d = { start: card.code.replace(/(<style[^>]*>)[\s\S]*?(<\/style>)/, '$1\n  /* your turn */\n  \n$2'), goals: cssGoals(card, cssOf(card.code), ''), model: card.code, note: 'Write the CSS inside the *style* tag. Try your own values.' };
      else d = htmlDrill(card);
    }
    if (d && (!d.goals.length || d.goals.every(g => g.ok(d.start)))) d = null;
    memo.set(card.id, d); return d;
  }

  // ---------- friendly mistakes ----------
  function unclosed(code) {
    const s = noComments(code).replace(BLOCKS, (m, t) => new RegExp(`</${t}>$`, 'i').test(m) ? '' : m), open = [];
    for (const m of s.matchAll(/<(\/?)([a-z][\w-]*)((?:"[^"]*"|'[^']*'|[^"'>])*)>/gi)) {
      const t = m[2]; if (VOID.test(t) || t === 'option' || /\/$/.test(m[3])) continue;
      if (!m[1]) open.push(t); else { const k = open.lastIndexOf(t); if (k < 0) return `</${t}> closes a tag that was never opened.`; if (k < open.length - 1) return `Close <${open.at(-1)}> before you close <${t}>. The inside one closes first.`; open.pop(); }
    }
    return open.length ? `<${open.at(-1)}> is still open. Add </${open.at(-1)}>.` : '';
  }
  function mistake(code) {
    const raw = noComments(code), html = raw.replace(BLOCKS, '');
    const cut2 = /<\/?[a-z][\w-]*(?:"[^"]*"|'[^']*'|[^"'<>])*(?=<|$)/i.exec(html); if (cut2) return `This tag has no closing > yet: ${squash(cut2[0]).slice(0, 40)}`;
    if (/<[a-z][^<>]*="[^"<>]*>/i.test(html.replace(/<\/?[a-z][\w-]*(?:"[^"]*"|'[^']*'|[^"'<>])*>/gi, ''))) return 'A quote mark is missing. Values go between two quotes: name="value".';
    if (/<\s+[a-z]/i.test(html)) return 'No space after <. Write <p>, not < p>.';
    const css = cssOf(raw); if (css.trim()) {
      const a = (css.match(/\{/g) || []).length, b = (css.match(/\}/g) || []).length; if (a > b) return 'A } is missing at the end of a rule.'; if (b > a) return 'There is one } too many.';
      const semi = /(?:^|[{;])\s*([\w-]+)\s*:\s*([^;{}]*?)\n\s*([\w-]+)\s*:(?!:)[^;{}]*[;}]/.exec(css); if (semi && !/,\s*$/.test(semi[2]) && known(semi[1]) && known(semi[3])) return `Add a ; at the end of the ${semi[1]} line.`;
      for (const r of readCss(css).rules) if (!at(r) || Object.keys(r.decls).length === 0) for (const [p, v] of Object.entries(r.decls)) {
        if (r.path.some(x => /^@(property|font|theme|page|counter|position)/.test(x))) continue;
        if (!known(p) && !document.querySelector('x') && !(window.REF?.css || []).some(x => x[0] === p) && !/^-/.test(p)) return `"${p}" is not a CSS property. Check the spelling.`;
        if (known(p) && !fine(p, v)) return v ? `"${v}" does not work for ${p}. Check the value, and units such as px.` : `${p} needs a value after the colon.`;
      }
    }
    return unclosed(code);
  }
  return { drill, mistake, unclosed };
};
