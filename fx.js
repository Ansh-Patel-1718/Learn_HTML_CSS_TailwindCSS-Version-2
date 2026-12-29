// The code bot that watches the cursor, and one calm celebration. Nothing here changes the lessons.
// game.js talks to it through window.FX.
window.FX = (() => {
  const reduce = matchMedia('(prefers-reduced-motion:reduce)'), rnd = (a, b) => a + Math.random() * (b - a);
  const $ = s => document.querySelector(s), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mid = r => [r.left + r.width / 2, r.top + r.height / 2];
  const SOFT = ['#cfe3db', '#cddbe8', '#dad5e8', '#e6d9de', '#d2e1e3', '#dbe2d8'];
  let off = false; const calm = () => off || reduce.matches;
  const setCalm = () => document.documentElement.classList.toggle('calm', calm()); reduce.onchange = setCalm;

  // ---------- the bot ----------
  const BOT = `<ellipse class="b-shadow" cx="50" cy="96" rx="20" ry="3" fill="#2f4046" opacity=".18"/>
    <g class="b-jump"><path d="M35 77q15-6 30 0 2 14-15 15-17-1-15-15z" fill="url(#skin)" stroke="#8fada6" stroke-width="1.2"/><path d="M46 81l-3.500 3 3.500 3M54 81l3.500 3-3.500 3" fill="none" stroke="#5f857b" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
    <g class="b-l"><ellipse class="b-hand" cx="22" cy="80" rx="5.500" ry="6.500" fill="url(#skin)" stroke="#8fada6" stroke-width="1.200"/></g><g class="b-r"><ellipse class="b-hand" cx="78" cy="80" rx="5.500" ry="6.500" fill="url(#skin)" stroke="#8fada6" stroke-width="1.200"/></g>
    <g class="b-tilt"><g class="b-ant"><path d="M50 19v-8" stroke="#8fada6" stroke-width="2.500" stroke-linecap="round"/><circle class="b-bulb" cx="50" cy="8" r="4" fill="#9cc7bb"/></g>
      <rect x="7" y="37" width="10" height="19" rx="5" fill="#8fb3aa"/><rect x="83" y="37" width="10" height="19" rx="5" fill="#8fb3aa"/>
      <rect x="12" y="18" width="76" height="56" rx="27" fill="url(#skin)" stroke="#8fada6" stroke-width="1.200"/><path d="M27 26q9-5 20-5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".8"/>
      <g class="b-visor"><rect x="20" y="27" width="60" height="39" rx="19" fill="#2f4149"/><path d="M29 35q5-4 12-4" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".18"/>
      <g class="b-face"><ellipse cx="31" cy="55" rx="3.600" ry="2.200" fill="#d3aab4" opacity=".55"/><ellipse cx="69" cy="55" rx="3.600" ry="2.200" fill="#d3aab4" opacity=".55"/>
        <g class="b-open"><ellipse cx="39" cy="45" rx="7" ry="8.500" fill="#e4f2ed"/><ellipse cx="61" cy="45" rx="7" ry="8.500" fill="#e4f2ed"/><g class="b-pup"><circle cx="39" cy="45" r="4.200" fill="#2a3c44"/><circle cx="61" cy="45" r="4.200" fill="#2a3c44"/><circle cx="40.500" cy="43.400" r="1.300" fill="#fff"/><circle cx="62.500" cy="43.400" r="1.300" fill="#fff"/></g></g>
        <path class="b-joy" d="M33 47q6-8 12 0M55 47q6-8 12 0" fill="none" stroke="#d3ece3" stroke-width="3.200" stroke-linecap="round"/>
        <g fill="none" stroke="#d3ece3" stroke-width="2.200" stroke-linecap="round"><path class="b-smile" d="M46 57q4 3.500 8 0"/><path class="b-wow" d="M44.500 56q5.500 7 11 0z" fill="#d3ece3"/><path class="b-sad" d="M46 59.500q4-3.500 8 0"/></g></g></g></g></g>`;
  const bots = new Map(), look = { x: innerWidth / 2, y: innerHeight / 2, t: 0 };
  let orbit = [], asleep = false, moodT;
  function dress() {
    document.querySelectorAll('svg > use[href="#divvy"]').forEach(u => { const s = u.parentNode; s.innerHTML = BOT; s.classList.add('bot'); bots.set(s, { x: 0, y: 0, v: 0, q: c => s.querySelector(c) }); });
    for (const s of bots.keys()) if (!s.isConnected) bots.delete(s);
    const pal = $('.hero .in > .pal');
    if (pal) {
      const o = document.createElement('div'); o.className = 'orb'; pal.replaceWith(o); o.append(pal);
      orbit = ['<h1>', '{ }', '<a>', 'flex', '</>', 'grid'].map((t, i, all) => { const e = document.createElement('i'); e.textContent = t; e.setAttribute('aria-hidden', 'true'); e.style.background = SOFT[i]; o.append(e); return { e, a: i / all.length * 6.283, x: 0, y: 0, vx: 0, vy: 0 }; });
    }
    document.querySelectorAll('.world:not([data-fx])').forEach(w => { w.dataset.fx = 1; const d = document.createElement('div'); d.className = 'amb'; d.setAttribute('aria-hidden', 'true'); d.innerHTML = Array.from({ length: 6 }, () => `<i style="left:${rnd(4, 94)}%;top:${rnd(12, 92)}%;--s:${rnd(5, 11)}px;--d:${rnd(14, 24)}s;animation-delay:-${rnd(0, 24)}s"></i>`).join(''); w.append(d); });
    wake();
  }
  function mood(m, ms = 1800) { clearTimeout(moodT); for (const s of bots.keys()) { s.classList.remove('happy', 'sad', 'sleep'); if (m) s.classList.add(m); } if (m && ms) moodT = setTimeout(() => mood(''), ms); }
  const hop = s => { if (!calm()) s.animate([{ transform: 'none' }, { transform: 'translateY(-10%)', offset: .35 }, { transform: 'none', offset: .7 }, { transform: 'translateY(-3%)', offset: .85 }, { transform: 'none' }], { duration: 1000, easing: 'ease-in-out' }); };
  const cheer = () => { mood('happy', 2400); for (const s of bots.keys()) hop(s); };
  const seen = (x, y) => { look.x = x; look.y = y; look.t = performance.now(); if (asleep) { asleep = false; mood(''); } wake(); };
  setInterval(() => { // blink, look around, fall asleep
    if (document.hidden) return; const idle = performance.now() - look.t;
    if (!asleep && Math.random() < .5) for (const s of bots.keys()) { s.classList.add('blink'); setTimeout(() => s.classList.remove('blink'), 150); }
    if (idle > 45000) { if (!asleep) { asleep = true; mood('sleep', 0); } }
    else if (idle > 6000 && Math.random() < .4) { look.x = rnd(0, innerWidth); look.y = rnd(0, innerHeight); wake(); }
  }, 2100);

  let raf = 0, last = 0;
  const wake = () => { if (!raf && !document.hidden) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  document.addEventListener('visibilitychange', wake);
  function tick(now) {
    const dt = clamp((now - last) / 16.7, .3, 4), q = calm(); last = now; let busy = false;
    for (const [s, b] of bots) { // eyes move most, then the face, then the whole head
      if (!s.isConnected) continue; const r = s.getBoundingClientRect(); if (r.bottom < -50 || r.top > innerHeight + 50) continue;
      const [cx, cy] = mid(r), dx = look.x - cx, dy = look.y - cy, far = Math.hypot(dx, dy) || 1, k = Math.min(1, far / (r.width * 1.1)), tx = dx / far * k, ty = dy / far * k, ease = 1 - .87 ** dt;
      b.x += (tx - b.x) * ease; b.y += (ty - b.y) * ease; b.v = (b.v + (tx - b.x) * .16 * dt) * .86 ** dt;
      b.q('.b-pup').setAttribute('transform', `translate(${b.x * 2.7} ${b.y * 4})`);
      if (!q) {
        b.q('.b-face').setAttribute('transform', `translate(${b.x * 4.5} ${b.y * 3})`); b.q('.b-visor').setAttribute('transform', `translate(${b.x * 3} ${b.y * 2.5})`);
        b.q('.b-tilt').setAttribute('transform', `rotate(${b.x * 6} 50 74) translate(${b.x * 2} ${b.y * 2})`); b.q('.b-ant').setAttribute('transform', `rotate(${clamp(b.v * 20, -24, 24)} 50 19)`);
        b.q('.b-l').setAttribute('transform', `translate(${b.x * 2} ${b.y * 3})`); b.q('.b-r').setAttribute('transform', `translate(${b.x * 2} ${b.y * 3})`);
      }
      if (Math.abs(tx - b.x) + Math.abs(ty - b.y) + Math.abs(b.v) > .004) busy = true;
    }
    const pal = orbit.length && $('.orb .pal'); // tags drifting around the big bot, moving aside for the cursor
    if (pal) { const r = pal.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) {
      const o = pal.parentNode.getBoundingClientRect(), [cx, cy] = mid(r), R = Math.min(r.width * .8, o.width * .46); if (!q) busy = true;
      for (const t of orbit) {
        if (!q) t.a += .0032 * dt; const z = Math.sin(t.a), px = cx + Math.cos(t.a) * R, py = cy + r.height * .16 + z * R * .36, dx = px + t.x - look.x, dy = py + t.y - look.y, d = Math.hypot(dx, dy) || 1;
        if (d < 100 && !q) { const f = (100 - d) / 100 * 1.6 * dt; t.vx += dx / d * f; t.vy += dy / d * f; }
        t.vx = (t.vx - t.x * .014 * dt) * .9; t.vy = (t.vy - t.y * .014 * dt) * .9; t.x += t.vx * dt; t.y += t.vy * dt;
        t.e.style.transform = `translate(${px - o.left + t.x}px,${py - o.top + t.y}px) translate(-50%,-50%) scale(${.88 + z * .14})`; t.e.style.opacity = .82 + z * .18; t.e.style.zIndex = z > 0 ? 2 : -1;
      } } }
    raf = busy && !document.hidden ? requestAnimationFrame(tick) : 0;
  }

  // ---------- where the learner is looking ----------
  addEventListener('pointermove', e => seen(e.clientX, e.clientY), { passive: true });
  addEventListener('pointerdown', e => seen(e.clientX, e.clientY), { passive: true });
  document.addEventListener('click', e => { const s = e.target.closest?.('#buddy')?.querySelector('.bot') || e.target.closest?.('.orb .pal'); if (s) { mood('happy'); hop(s); } });
  const src = $('#src'), pen = document.createElement('canvas').getContext('2d');
  src.addEventListener('input', () => { // eyes follow the typing
    pen.font = '16px "JetBrains Mono",monospace'; const cw = pen.measureText('m').width || 9.6, r = src.getBoundingClientRect(), a = src.value.slice(0, src.selectionStart).split('\n');
    seen(clamp(r.left + 14 + a.at(-1).length * cw - src.scrollLeft, r.left, r.right), clamp(r.top + 26 + (a.length - 1) * 24.8 - src.scrollTop, r.top, r.bottom));
  });

  // ---------- the celebration: a flower opens, a tick is drawn, and it fades away ----------
  let lastBig = 0, combo = 0;
  function bloom(title, note, big) {
    document.querySelectorAll('.bloom').forEach(b => b.remove());
    const d = document.createElement('div'); d.className = 'bloom' + (big ? ' big' : ''); d.setAttribute('aria-hidden', 'true');
    const ringOf = (n, cls, path) => `<g class="${cls}">${Array.from({ length: n }, (_, i) => `<g transform="rotate(${i * 360 / n})"><path d="${path}" style="--i:${i}" fill="${SOFT[i % 3]}"/></g>`).join('')}</g>`;
    d.innerHTML = `<div><svg viewBox="-100 -100 200 200">${ringOf(12, 'outer', 'M0-30C17-52 13-82 0-94C-13-82-17-52 0-30Z')}${ringOf(9, 'inner', 'M0-24C13-38 11-58 0-68C-11-58-13-38 0-24Z')}<circle class="halo" r="94"/><circle class="core" r="29"/><path class="tick" pathLength="1" d="M-12 1l8 9 17-19"/></svg><p><b></b><span></span></p></div>`;
    d.querySelector('b').textContent = title; d.querySelector('span').textContent = note;
    if (!big) { const vis = r => r.width && Math.min(r.bottom, innerHeight) - Math.max(r.top, 0) > 200, a = $('#stage').getBoundingClientRect(), r = vis(a) ? a : { left: 0, width: innerWidth, top: 0, bottom: innerHeight }; d.style.left = r.left + r.width / 2 + 'px'; d.style.top = (Math.max(r.top, 0) + Math.min(r.bottom, innerHeight)) / 2 + 'px'; }
    document.body.append(d); setTimeout(() => d.remove(), big ? 3000 : 2300);
  }
  const glow = el => { if (el && !calm()) { el.classList.remove('glow'); void el.offsetWidth; el.classList.add('glow'); setTimeout(() => el.classList.remove('glow'), 1700); } };
  function win() { combo++; cheer(); if (calm()) return; glow($('.code')); if (performance.now() - lastBig > 400) bloom('Well done', combo > 2 ? `${combo} in a row` : 'You wrote it yourself'); }
  function big(word = 'Lovely work') { if (performance.now() - lastBig < 400) return; lastBig = performance.now(); cheer(); if (!calm()) bloom(word, 'Keep going', true); }
  function on(k) { // called with every sound
    if (k === 'bad') { combo = 0; mood('sad'); if (!calm()) ($('#ctx') || $('#page')).animate([0, -4, 4, -2, 0].map(x => ({ transform: `translateX(${x}px)` })), { duration: 320, easing: 'ease-in-out' }); }
    if (k === 'ok') mood('happy', 2400);
  }
  const xp = n => { if (!calm() && n) glow($('#xpbar')); };
  const enter = () => { document.querySelectorAll('.bloom').forEach(b => b.remove()); if (!calm()) for (const s of ['.left', '.right', '.plain']) $(s)?.animate([{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'ease-out' }); };
  new MutationObserver(dress).observe($('#page'), { childList: true, subtree: true }); dress(); setCalm();
  return { win, big, on, xp, enter, dress, spark() {}, skip: () => { combo = 0; }, look: seen, setOff: v => { off = !!v; setCalm(); wake(); } };
})();
