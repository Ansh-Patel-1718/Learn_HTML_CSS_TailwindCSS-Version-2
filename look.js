// Runs inside the preview. It tells the assistant what is really on the screen: every element, its size,
// its final styles and which CSS rules fought for them. Sent only to this page, nothing goes online.
window.LOOKER = function () {
  const PROPS = ['color', 'background-color', 'background-image', 'font-size', 'font-weight', 'font-style', 'font-family', 'line-height', 'letter-spacing', 'text-align', 'text-transform', 'text-decoration-line', 'text-shadow', 'display', 'position', 'top', 'right', 'bottom', 'left', 'z-index', 'float', 'width', 'height', 'max-width', 'min-width', 'min-height', 'margin-top', 'margin-right', 'margin-bottom', 'margin-left', 'padding-top', 'padding-right', 'padding-bottom', 'padding-left', 'border-top-width', 'border-left-width', 'border-top-color', 'border-top-left-radius', 'box-shadow', 'opacity', 'visibility', 'overflow-x', 'overflow-y', 'flex-direction', 'flex-wrap', 'flex-grow', 'justify-content', 'align-items', 'place-items', 'justify-items', 'row-gap', 'column-gap', 'grid-template-columns', 'transform', 'translate', 'rotate', 'scale', 'filter', 'animation-name', 'animation-duration', 'animation-iteration-count', 'transition-property', 'transition-duration', 'cursor', 'list-style-type', 'object-fit', 'white-space-collapse'];
  const errs = []; let last = null, pick = false, hot = null;
  addEventListener('error', e => { if (e.message) errs.push(e.message); });
  function strength(sel) { // [ids, classes, tags]
    let a = 0, b = 0, c = 0;
    let s = sel.replace(/:where\((?:[^()]|\([^()]*\))*\)/g, '').replace(/:(?:is|not|has)\(((?:[^()]|\([^()]*\))*)\)/g, (m, x) => { const best = x.split(',').map(strength).sort((p, q) => q[0] - p[0] || q[1] - p[1] || q[2] - p[2])[0]; a += best[0]; b += best[1]; c += best[2]; return ''; });
    s = s.replace(/\\./g, 'x').replace(/\[[^\]]*\]/g, () => (b++, '')).replace(/#[\w-]+/g, () => (a++, '')).replace(/\.[\w-]+/g, () => (b++, '')).replace(/::[\w-]+/g, () => (c++, '')).replace(/:[\w-]+(\([^)]*\))?/g, () => (b++, ''));
    c += (s.match(/[a-z][\w-]*/gi) || []).length; return [a, b, c];
  }
  function rules() {
    const out = [], layers = []; let n = 0;
    const walk = (list, layer, up) => {
      for (const r of list) {
        const kind = r.constructor.name;
        if (kind === 'CSSLayerStatementRule') { for (const x of r.nameList) if (!layers.includes(x)) layers.push(x); continue; }
        if (kind === 'CSSLayerBlockRule') { const x = r.name || 'layer' + n; if (!layers.includes(x)) layers.push(x); walk(r.cssRules, x, up); continue; }
        if (r.media && !matchMedia(r.media.mediaText).matches) continue;
        if (kind === 'CSSSupportsRule' && !CSS.supports(r.conditionText)) continue;
        if (/Keyframes|FontFace|Property|Page/.test(kind)) continue;
        let sel = up;
        if (r.selectorText !== undefined) { sel = up && r.selectorText.includes('&') ? r.selectorText.replaceAll('&', `:is(${up})`) : up ? `:is(${up}) ${r.selectorText}` : r.selectorText; }
        if (r.style && sel) out.push({ sel, show: r.selectorText || up, style: r.style, layer, n: n++ });
        if (r.cssRules) walk(r.cssRules, layer, sel);
      }
    };
    for (const s of document.styleSheets) try { walk(s.cssRules, '', ''); } catch {}
    return { out, layers };
  }
  const parts = sel => { const o = []; let d = 0, s = ''; for (const ch of sel) { if (ch === '(') d++; if (ch === ')') d--; if (ch === ',' && !d) { o.push(s.trim()); s = ''; } else s += ch; } return [...o, s.trim()]; };
  function look() {
    const all = [...document.querySelectorAll('body, body *')].filter(e => !/^(script|style|template|noscript|br|wbr|source|track|option)$/i.test(e.tagName)).slice(0, 90), R = rules(), root = document.documentElement;
    const own = document.querySelectorAll('style');
    const els = all.map(e => {
      const cs = getComputedStyle(e), b = e.getBoundingClientRect(), st = {}, decl = {};
      for (const p of PROPS) st[p] = cs.getPropertyValue(p);
      const add = (p, v, o) => { (decl[p] ||= []).push({ v, ...o }); };
      for (const r of R.out) {
        const hits = parts(r.sel).filter(s => { if (/::|:(before|after|first-l)/.test(s)) return false; try { return e.matches(s); } catch { return false; } }); if (!hits.length) continue;
        const sp = hits.map(strength).sort((p, q) => q[0] - p[0] || q[1] - p[1] || q[2] - p[2])[0], lay = r.layer ? R.layers.indexOf(r.layer) : 1e4;
        for (const p of r.style) if (PROPS.includes(p)) add(p, r.style.getPropertyValue(p) || '(a variable)', { sel: r.show, sp, lay, layer: r.layer, n: r.n, imp: r.style.getPropertyPriority(p) === 'important' });
      }
      for (const p of e.style) if (PROPS.includes(p)) add(p, e.style.getPropertyValue(p), { sel: 'style="…"', inline: true, sp: [9, 0, 0], lay: 2e4, n: 1e6, imp: e.style.getPropertyPriority(p) === 'important' });
      for (const p in decl) decl[p].sort((x, y) => y.imp - x.imp || (x.imp ? x.lay - y.lay : y.lay - x.lay) || y.sp[0] - x.sp[0] || y.sp[1] - x.sp[1] || y.sp[2] - x.sp[2] || y.n - x.n);
      const own = [...e.childNodes].filter(n => n.nodeType === 3).map(n => n.data).join(' ').replace(/\s+/g, ' ').trim();
      return { tag: e.localName, id: e.id, cls: typeof e.className === 'string' ? e.className : '', text: own.slice(0, 60), full: e.textContent.replace(/\s+/g, ' ').trim().slice(0, 60), up: all.indexOf(e.parentElement), kids: e.children.length, box: [b.left, b.top, b.width, b.height].map(Math.round), st, decl, alt: e.getAttribute('alt'), src: e.getAttribute('src')?.slice(0, 60), broken: e.localName === 'img' && e.complete && !e.naturalWidth, picked: e === last };
    });
    return { els, errs: errs.slice(-3), w: innerWidth, h: innerHeight, wide: root.scrollWidth > innerWidth + 2 };
  }
  addEventListener('message', e => {
    if (e.source !== parent || !e.data) return;
    if (e.data.t === 'look') { if (last && !last.isConnected) last = null; let snap = null; try { snap = look(); } catch {} parent.postMessage({ t: 'looked', id: e.data.id, snap }, '*'); }
    if (e.data.t === 'point') { pick = e.data.on; document.documentElement.style.cursor = pick ? 'crosshair' : ''; if (!pick && hot) { hot.style.outline = hot._o; hot = null; } }
    if (e.data.t === 'forget') last = null;
  });
  addEventListener('pointerover', e => { if (!pick) return; if (hot) hot.style.outline = hot._o; hot = e.target; hot._o = hot.style.outline; hot.style.outline = '3px solid #5b8fa8'; }, true);
  addEventListener('click', e => {
    if (!pick) return; e.preventDefault(); e.stopImmediatePropagation();
    if (hot) { hot.style.outline = hot._o; if (!hot.getAttribute('style')) hot.removeAttribute('style'); hot = null; }
    last = e.target; pick = false; document.documentElement.style.cursor = ''; if (!document.documentElement.getAttribute('style')) document.documentElement.removeAttribute('style');
    parent.postMessage({ t: 'pointed', tag: last.localName, text: last.textContent.trim().slice(0, 40) }, '*');
  }, true);
};
