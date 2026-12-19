/* VRM isometric diagram: moments -> VRM brain -> sub-agents -> channels -> customer -> fulfilment -> Customer 360.
   Plain SVG + vanilla JS. No dependencies. */
(function () {
  'use strict';
  var stopFn = null;
  VRM.iso = {
    mount: function () { var s = document.getElementById('vrm'); if (s) stopFn = build(s); },
    unmount: function () { if (stopFn) stopFn(); stopFn = null; }
  };
  function build(svg) {
  var dead = false, raf = 0;

  var NS = 'http://www.w3.org/2000/svg';
  var K = 0.8660254;
  function P(x, y, z) { z = z || 0; return [(x - y) * K, (x + y) * 0.5 - z]; }
  function f(n) { return Math.round(n * 10) / 10; }
  function pts(a) { return a.map(function (p) { return f(p[0]) + ',' + f(p[1]); }).join(' '); }
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  /* ---------- geometry ---------- */
  var Y = [-96, -32, 32, 96];
  var MX = -200, AX = 150, CX = 255, EX = 350, YC = -32, YF = 40, PL = 8;

  function prism(parent, cx, cy, hx, hy, z0, h, cls) {
    var g = el('g', { 'class': 'prism ' + (cls || '') }, parent), zt = z0 + h;
    el('polygon', { 'class': 'f-left', points: pts([P(cx - hx, cy + hy, zt), P(cx + hx, cy + hy, zt), P(cx + hx, cy + hy, z0), P(cx - hx, cy + hy, z0)]) }, g);
    el('polygon', { 'class': 'f-right', points: pts([P(cx + hx, cy - hy, zt), P(cx + hx, cy + hy, zt), P(cx + hx, cy + hy, z0), P(cx + hx, cy - hy, z0)]) }, g);
    el('polygon', { 'class': 'f-top', points: pts([P(cx - hx, cy - hy, zt), P(cx + hx, cy - hy, zt), P(cx + hx, cy + hy, zt), P(cx - hx, cy + hy, zt)]) }, g);
    return g;
  }

  var ICONS = {
    doc: [['rect', { x: -6, y: -8, width: 12, height: 16, rx: 2 }], ['path', { d: 'M-3 -2H3M-3 2H3' }]],
    bolt: [['path', { d: 'M2 -9L-5 1H0L-2 9L5 -1H0Z' }]],
    gift: [['rect', { x: -7, y: -2, width: 14, height: 9, rx: 1 }], ['rect', { x: -8, y: -6, width: 16, height: 4, rx: 1 }], ['path', { d: 'M0 -6V7' }]],
    alert: [['path', { d: 'M0 -8L8 6H-8Z' }], ['path', { d: 'M0 -3V1' }], ['circle', { 'class': 'solid', cx: 0, cy: 3.6, r: 0.9 }]],
    bot: [['rect', { x: -7, y: -4, width: 14, height: 11, rx: 3 }], ['path', { d: 'M0 -4V-8' }], ['circle', { 'class': 'solid', cx: -2.6, cy: 1.5, r: 1.2 }], ['circle', { 'class': 'solid', cx: 2.6, cy: 1.5, r: 1.2 }]],
    phone: [['rect', { x: -4.5, y: -8, width: 9, height: 16, rx: 2 }], ['path', { d: 'M-1.5 5H1.5' }]],
    chat: [['path', { d: 'M-8 -6H8V3H1L-3 7V3H-8Z' }]],
    mail: [['rect', { x: -8, y: -6, width: 16, height: 12, rx: 2 }], ['path', { d: 'M-8 -5L0 1L8 -5' }]],
    person: [['circle', { cx: 0, cy: -4, r: 3.6 }], ['path', { d: 'M-7 8C-7 2 7 2 7 8' }]],
    tick: [['rect', { x: -7, y: -8, width: 14, height: 16, rx: 2 }], ['path', { d: 'M-3 0L-1 2L3 -3' }]]
  };

  /* ---------- scene ---------- */
  var root = el('g', {}, svg);
  var gPipes = el('g', {}, root);
  var gScene = el('g', {}, root);
  var gTrail = el('g', {}, root);
  var gTop = el('g', {}, root);

  function pipe(a) {
    el('polyline', { 'class': 'pipe', points: pts(a.map(function (p) { return P(p[0], p[1], 1); })) }, gPipes);
  }
  Y.forEach(function (y) {
    pipe([[MX, y], [-135, y]]);
    pipe([[104, y], [AX, y]]);
    pipe([[AX, y], [202, y]]);
    pipe([[202, y], [CX, y]]);
    pipe([[CX, y], [305, y]]);
  });
  pipe([[-135, Y[0]], [-135, Y[3]]]); pipe([[-135, 0], [-92, 0]]);
  pipe([[92, 0], [104, 0]]); pipe([[104, Y[0]], [104, Y[3]]]);
  pipe([[202, Y[0]], [202, Y[3]]]);
  pipe([[305, Y[0]], [305, Y[3]]]); pipe([[305, YC], [EX, YC]]);
  pipe([[EX, YC], [EX, YF]]);
  pipe([[EX, YC], [396, YC]]); pipe([[EX, YF], [396, YF]]);
  pipe([[396, YC], [396, 155], [0, 155], [0, 92]]);

  var nodes = {};
  function groundTitle(text, cx, yStart) {
    var p = P(cx + 31, yStart, PL + 0.5);
    var t = el('text', { 'class': 'gt', transform: 'matrix(0.866 -0.5 0.866 0.5 ' + f(p[0]) + ' ' + f(p[1]) + ')' }, gScene);
    t.textContent = text;
  }
  function mkNode(id, x, y, icon, label, o) {
    o = o || {};
    var g = el('g', { 'class': 'node' + (o.red ? ' red' : '') + (o.chc ? ' chn' : ''), style: o.chc ? '--c:' + o.chc : '' }, gScene);
    prism(g, x, y, 16, 16, PL, 18, 'ped' + (o.ghost ? ' ghost' : ''));
    var b = P(x, y, PL + 18 + 22);
    var bg = el('g', { transform: 'translate(' + f(b[0]) + ' ' + f(b[1]) + ')' }, g);
    el('circle', { 'class': 'badge', r: 15 }, bg);
    var ic = el('g', { 'class': 'ico' }, bg);
    ICONS[icon].forEach(function (d) { el(d[0], d[1], ic); });
    nodes[id] = { g: g, x: x, y: y, label: label, bx: b[0], by: b[1] };
  }

  var mLab = ['New policy', 'Auto-debit off', 'Birthday', 'Complaint'];
  var aLab = ['Welcome', 'VSM detag', 'Birthday', 'Persistency bot'];
  var cLab = ['Voice', 'WhatsApp', 'SMS', 'Human team'];
  var CHC = ['#1E88E5', '#1FAF5A', '#E39A00', '#D93A8C'];

  prism(gScene, MX, 0, 34, 128, 0, PL, 'platform');
  groundTitle('MOMENTS', MX, 112);
  ['doc', 'bolt', 'gift', 'alert'].forEach(function (ic, i) { mkNode('m' + i, MX, Y[i], ic, mLab[i]); });

  var slab = prism(gScene, 0, 0, 92, 92, 0, 12, 'slab');
  var layers = [0, 1, 2].map(function (i) { return prism(gScene, 0, 0, 40, 40, 16 + i * 24, 20, 'layer'); });
  var hubLabels = [];
  ['Whom', 'How', 'What'].forEach(function (t, i) {
    var sy = P(0, 0, 16 + i * 24 + 10)[1];
    var g = el('g', { 'class': 'hubl' }, gScene);
    el('circle', { cx: 92, cy: f(sy), r: 4 }, g);
    var tx = el('text', { x: 102, y: f(sy), 'dominant-baseline': 'central' }, g);
    tx.textContent = t;
    hubLabels.push(g);
  });
  var hn = el('text', { x: 92, y: -122, 'class': 'hub-name' }, gScene); hn.textContent = 'VRM';
  var hs = el('text', { x: 92, y: -102, 'class': 'hub-sub' }, gScene); hs.textContent = 'Intelligence layer';
  var memo = el('text', { x: -96, y: 98, 'text-anchor': 'end', 'class': 'memo' }, gScene); memo.textContent = 'Customer 360 memory';

  prism(gScene, AX, 0, 34, 128, 0, PL, 'platform');
  groundTitle('SUB-AGENTS', AX, 112);
  ['bot', 'bot', 'bot', 'bot'].forEach(function (ic, i) { mkNode('a' + i, AX, Y[i], ic, aLab[i], { ghost: i === 3 }); });

  prism(gScene, CX, 0, 34, 128, 0, PL, 'platform');
  groundTitle('CHANNELS', CX, 112);
  ['phone', 'chat', 'mail', 'person'].forEach(function (ic, i) { mkNode('c' + i, CX, Y[i], ic, cLab[i], { chc: CHC[i] }); });

  prism(gScene, EX, 0, 34, 80, 0, PL, 'platform');
  groundTitle('CUSTOMER', EX, 70);
  mkNode('cust', EX, YC, 'person', 'Customer');
  mkNode('ful', EX, YF, 'tick', 'Fulfilment bot');

  /* viewBox fitted to the drawn scene */
  var bb = root.getBBox();
  var VB = { x: bb.x - 26, y: bb.y - 66, w: bb.width + 56, h: bb.height + 92 };
  svg.setAttribute('viewBox', f(VB.x) + ' ' + f(VB.y) + ' ' + f(VB.w) + ' ' + f(VB.h));

  /* ---------- scenarios ---------- */
  var SC = [
    { key: 'debit', m: 1, a: 1, ch: [0], ful: true, out: 'Mandate restored', fulText: 'Request opened',
      t: ['A customer switches off auto-debit at month 13.',
          'Whom: consented, not called this week. How: voice first. What: the detag playbook.',
          'The VSM agent calls, hears the reason and offers to restore. A fulfilment bot re-registers the mandate.',
          'Outcome and reason are written back to Customer 360, so the next decision starts smarter.'] },
    { key: 'policy', m: 0, a: 0, ch: [1, 0], out: 'Welcome done',
      t: ['A new policy is issued.',
          'Whom: new customer, consent on file. How: WhatsApp first, voice as the follow-up. What: the welcome playbook.',
          'The welcome agent sends a WhatsApp note and follows up by voice.',
          'Preferences and answers are saved, so no other team asks again.'] },
    { key: 'bday', m: 2, a: 2, ch: [1], out: 'Greeted',
      t: ['It is a customer\'s birthday.',
          'Whom: eligible, no open complaint. How: one WhatsApp line. What: a personal greeting, no sales push.',
          'A short, personal message goes out.',
          'The touch is logged and counts toward contact limits.'] },
    { key: 'complaint', m: 3, a: null, ch: [3], red: true, out: 'Case owned',
      t: ['A complaint signal fires for a high-value customer.',
          'Whom: this customer, now. How: skip the bot and go to a person. What: alert leadership too.',
          'The human team calls straight away, with the full history in hand.',
          'Everything said is written back and the case is tracked to closure.'] }
  ];

  var rM = function (i) { return [[MX, Y[i]], [-135, Y[i]], [-135, 0], [-92, 0]]; };
  var rA = function (j) { return [[92, 0], [104, 0], [104, Y[j]], [AX, Y[j]]]; };
  var rC = function (j, k) { return [[AX, Y[j]], [202, Y[j]], [202, Y[k]], [CX, Y[k]]]; };
  var rH = function (k) { return [[92, 0], [104, 0], [104, 64], [202, 64], [202, Y[k]], [CX, Y[k]]]; };
  var rE = function (k) { return [[CX, Y[k]], [305, Y[k]], [305, YC], [EX, YC]]; };
  var rF = [[EX, YC], [EX, YF]];
  var rW = function (y) { return [[EX, y], [396, y], [396, 155], [0, 155], [0, 92]]; };

  /* ---------- clock and tweens (pausable) ---------- */
  var vt = 0, last = performance.now(), paused = false, visible = true, runTok = 0;
  var waiters = [];
  function frame(t) {
    var dt = Math.min(64, t - last); last = t;
    if (!paused && visible) vt += dt;
    for (var i = waiters.length - 1; i >= 0; i--) {
      var w = waiters[i];
      var cancelled = w.tok !== runTok;
      var p = cancelled ? 1 : Math.min(1, w.dur <= 0 ? 1 : (vt - w.start) / w.dur);
      if (!cancelled && w.fn) w.fn(w.ease(p));
      if (p >= 1) { waiters.splice(i, 1); w.res(); }
    }
    if (!dead) raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  var lin = function (p) { return p; };
  var inOut = function (p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; };
  function tween(dur, fn, ease) {
    return new Promise(function (res) { waiters.push({ start: vt, dur: dur, fn: fn, ease: ease || lin, res: res, tok: runTok }); });
  }

  /* ---------- drawing state ---------- */
  var pills = {}, trails = [], extras = [];
  var fast = false;

  function reset() {
    Object.keys(nodes).forEach(function (k) { nodes[k].g.classList.remove('on'); });
    layers.forEach(function (l) { l.classList.remove('on', 'red'); });
    hubLabels.forEach(function (l) { l.classList.remove('on', 'red'); });
    slab.classList.remove('on');
    Object.keys(pills).forEach(function (k) { pills[k].remove(); }); pills = {};
    trails.forEach(function (t) { t.remove(); }); trails = [];
    extras.forEach(function (t) { t.remove(); }); extras = [];
  }

  function pill(id, text, sx, tipY, red) {
    if (pills[id]) pills[id].remove();
    var g = el('g', { 'class': 'pill' + (red ? ' red' : '') }, gTop);
    var inner = el('g', { 'class': 'pill-in' }, g);
    var rect = el('rect', { rx: 11, ry: 11 }, inner);
    var tx = el('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central' }, inner);
    tx.textContent = text;
    var w = tx.getComputedTextLength() + 26;
    var fs = parseFloat(getComputedStyle(tx).fontSize) || 19;
    var h = fs + 14;
    var cx = Math.max(VB.x + w / 2 + 4, Math.min(VB.x + VB.w - w / 2 - 4, sx));
    rect.setAttribute('x', f(-w / 2)); rect.setAttribute('y', f(-h / 2));
    rect.setAttribute('width', f(w)); rect.setAttribute('height', f(h));
    el('path', { d: 'M-6 ' + f(h / 2 - 1) + ' L0 ' + f(h / 2 + 7) + ' L6 ' + f(h / 2 - 1) + ' Z' }, inner);
    g.setAttribute('transform', 'translate(' + f(cx) + ' ' + f(tipY - 7 - h / 2) + ')');
    pills[id] = g;
  }
  function nodeOn(id, text, red) {
    var n = nodes[id];
    n.g.classList.add('on');
    if (text) pill(id, text, n.bx, n.by - 17, red);
  }
  /* keep the picture calm: only the current step's labels stay on screen */
  function clearPills(keep) {
    Object.keys(pills).forEach(function (k) {
      if (keep && keep.indexOf(k) !== -1) return;
      pills[k].remove(); delete pills[k];
    });
  }

  function sendRoute(a, o) {
    o = o || {};
    var segs = [], L = 0, i;
    for (i = 1; i < a.length; i++) { var d = Math.hypot(a[i][0] - a[i - 1][0], a[i][1] - a[i - 1][1]); segs.push(d); L += d; }
    var trail = el('path', {
      'class': 'trail ' + (o.red ? 'red' : 'blue'),
      d: 'M' + a.map(function (p) { var s = P(p[0], p[1], 2); return f(s[0]) + ' ' + f(s[1]); }).join(' L')
    }, gTrail);
    trails.push(trail);
    var len = trail.getTotalLength();
    trail.style.strokeDasharray = len;
    if (o.color) trail.style.stroke = o.color;
    if (fast) { trail.style.strokeDashoffset = 0; return Promise.resolve(); }
    trail.style.strokeDashoffset = len;
    var color = o.color || (o.red ? '#D7263D' : '#2F6BF0');
    var pk = el('g', {}, gTop);
    el('circle', { r: 15, fill: color, 'fill-opacity': 0.16 }, pk);
    el('ellipse', { cx: 0, cy: 16, rx: 8, ry: 4, fill: '#0A2A5E', 'fill-opacity': 0.16 }, pk);
    el('circle', { r: 8, fill: color }, pk);
    el('circle', { cx: -2.5, cy: -2.5, r: 2.6, fill: '#fff', 'fill-opacity': 0.8 }, pk);
    var dur = Math.max(450, L / (o.speed || 210) * 1000);
    return tween(dur, function (p) {
      var dd = L * p, acc = 0, j = 0;
      while (j < segs.length - 1 && dd > acc + segs[j]) { acc += segs[j]; j++; }
      var t = segs[j] === 0 ? 0 : (dd - acc) / segs[j];
      var gx = a[j][0] + (a[j + 1][0] - a[j][0]) * t, gy = a[j][1] + (a[j + 1][1] - a[j][1]) * t;
      var s = P(gx, gy, 16);
      pk.setAttribute('transform', 'translate(' + f(s[0]) + ' ' + f(s[1]) + ')');
      trail.style.strokeDashoffset = len * (1 - p);
    }, inOut).then(function () { pk.remove(); });
  }

  /* ---------- UI ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var steps = Array.prototype.slice.call(document.querySelectorAll('#steps li'));
  var stageText = document.getElementById('stageText');
  var pp = document.getElementById('pp');
  var curText = '';

  function setChip(key) { chips.forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-s') === key); }); }
  function setStage(i, s) {
    steps.forEach(function (li, n) { li.classList.toggle('on', n === i); li.classList.toggle('done', n < i); });
    var txt = s.t[i];
    if (txt === curText) return;
    curText = txt;
    if (fast) { stageText.textContent = txt; return; }
    stageText.classList.add('fade');
    setTimeout(function () { stageText.textContent = txt; stageText.classList.remove('fade'); }, 200);
  }

  /* ---------- one scenario ---------- */
  async function play(s, tok) {
    var alive = function () { return tok === runTok; };
    var W = function (ms) { return fast ? Promise.resolve() : tween(ms); };
    reset(); setChip(s.key);

    /* 1 signal */
    setStage(0, s);
    nodeOn('m' + s.m, mLab[s.m], s.red);
    await sendRoute(rM(s.m), { red: s.red, speed: 190 }); if (!alive()) return;
    await W(150); if (!alive()) return;

    /* 2 decide */
    setStage(1, s);
    if (s.red) {
      var rp = el('ellipse', { 'class': 'ripple', cx: 0, cy: -12, rx: 130, ry: 75 }, gTop); extras.push(rp);
      pill('alert', 'Alert leadership', 0, -138, true);
    }
    for (var i = 0; i < 3; i++) {
      layers[i].classList.add('on'); if (s.red) layers[i].classList.add('red');
      hubLabels[i].classList.add('on'); if (s.red) hubLabels[i].classList.add('red');
      await W(480); if (!alive()) return;
    }
    await W(250); if (!alive()) return;

    /* 3 act */
    setStage(2, s);
    clearPills(); extras.forEach(function (t) { t.remove(); }); extras = [];
    if (s.a !== null) {
      nodeOn('a' + s.a, aLab[s.a]);
      await sendRoute(rA(s.a)); if (!alive()) return;
      clearPills();
      await Promise.all(s.ch.map(function (k) { nodeOn('c' + k, cLab[k]); return sendRoute(rC(s.a, k), { color: CHC[k] }); })); if (!alive()) return;
    } else {
      nodeOn('c' + s.ch[0], cLab[s.ch[0]], true);
      await sendRoute(rH(s.ch[0]), { red: true, speed: 230 }); if (!alive()) return;
    }
    clearPills();
    await Promise.all(s.ch.map(function (k) { return sendRoute(rE(k), { red: s.red, color: s.red ? null : CHC[k] }); })); if (!alive()) return;
    nodeOn('cust', s.out, s.red);
    if (s.ful) {
      await W(350); if (!alive()) return;
      clearPills();
      nodeOn('ful', s.fulText);
      await sendRoute(rF, { speed: 150 }); if (!alive()) return;
    }
    await W(350); if (!alive()) return;

    /* 4 remember */
    setStage(3, s);
    clearPills();
    await sendRoute(rW(s.ful ? YF : YC), { red: s.red, speed: 340 }); if (!alive()) return;
    slab.classList.add('on');
    pill('mem', 'Saved to Customer 360', -128, 58, false);
    steps.forEach(function (li) { li.classList.add('done'); li.classList.remove('on'); });
    steps[3].classList.remove('done'); steps[3].classList.add('on');
    await W(1700);
  }

  var idx = 0;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  async function loop(start) {
    var tok = ++runTok, i = start;
    while (tok === runTok) {
      idx = i % SC.length;
      fast = false;
      await play(SC[idx], tok);
      if (tok !== runTok) return;
      await tween(500);
      i++;
    }
  }
  async function showFinal(start) {
    var tok = ++runTok;
    idx = start; fast = true;
    await play(SC[idx], tok);
    fast = false;
  }
  function choose(i) {
    paused = false; syncPause();
    if (reduce) showFinal(i); else loop(i);
  }

  chips.forEach(function (c, i) { c.addEventListener('click', function () { choose(i); }); });
  function syncPause() {
    pp.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
    pp.innerHTML = paused
      ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 1.8L12 7L3.5 12.2Z" fill="currentColor"/></svg>'
      : '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1.5" width="3.4" height="11" rx="1" fill="currentColor"/><rect x="8.6" y="1.5" width="3.4" height="11" rx="1" fill="currentColor"/></svg>';
  }
  pp.addEventListener('click', function () { paused = !paused; syncPause(); });
  syncPause();
  if (reduce) pp.style.display = 'none';

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.1 }).observe(document.getElementById('stage'));
  }

  var go = function () { if (dead) return; if (reduce) showFinal(0); else loop(0); };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();

  window.__vrm = { choose: choose, count: SC.length };
  return function () { dead = true; runTok++; cancelAnimationFrame(raf); };
  }
})();
