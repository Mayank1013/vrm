/* VRM isometric scene, kept deliberately quiet: flat tiles, one tower, thin pipes, a single moving dot.
   One L-shaped floor: moments -> VRM tower (on top of Customer 360) -> sub-agents -> channels -> customer.
   The same picture is re-used by every slide of the Vision page: VRM.iso.mode(key) changes what it shows.
   Plain SVG + vanilla JS. No dependencies. */
(function () {
  'use strict';
  var inst = null;
  VRM.iso = {
    mount: function () { var s = document.getElementById('vrm'); if (s) inst = build(s); },
    unmount: function () { if (inst) inst.stop(); inst = null; },
    mode: function (k) { if (inst) inst.mode(k); },
    pause: function (p) { if (inst) inst.pause(p); }
  };

  function build(svg) {
    var dead = false, raf = 0;
    var NS = 'http://www.w3.org/2000/svg';
    var K = 0.8660254;
    var T = 2;                                  /* thickness of the pads above the floor */

    /* f runs up-right (the flow into the tower), l runs down-right (the flow out of it) */
    function Q(f, l, z) { return [(f + l) * K, (l - f) * 0.5 - (z || 0)]; }
    function r1(n) { return Math.round(n * 10) / 10; }
    function pts(a) { return a.map(function (p) { return r1(p[0]) + ',' + r1(p[1]); }).join(' '); }
    function el(tag, attrs, parent) {
      var e = document.createElementNS(NS, tag);
      for (var k in attrs) e.setAttribute(k, attrs[k]);
      if (parent) parent.appendChild(e);
      return e;
    }
    function txt(parent, s, attrs) { var t = el('text', attrs || {}, parent); t.textContent = s; return t; }

    /* view box: fixed and tight to the scene */
    var VB = { x: -410, y: -224, w: 900, h: 534 };
    svg.setAttribute('viewBox', VB.x + ' ' + VB.y + ' ' + VB.w + ' ' + VB.h);
    var stageEl = svg.parentNode;

    /* ---------- layout (f, l) ---------- */
    var MF = -255, ML = [-84, -28, 28, 84];               /* moments */
    var AL = 150, AF = [-78, -26, 26, 78];                /* sub-agents */
    var HL = 262, HF = [-88, -44, 0, 44, 88];             /* channels */
    var UL = 360, UF = -40, XF = 44;                      /* customer, fulfilment bot */
    var B1 = -162, B2 = 106, B3 = 206, B4 = 316, RF = -118;
    var TOWER = 46;                                       /* half footprint of the plinth */
    var HW = 34, LH = 29, LG = 4, L0 = T + 11;            /* tower slabs */

    var CHK = ['voice', 'wa', 'sms', 'mail', 'human'];
    var CHC = CHK.map(function (k) { return VRM.CH[k].color; });
    var CHN = ['Voice', 'WhatsApp', 'SMS', 'Email', 'Human desk'];
    var CHI = ['phone', 'chat', 'sms', 'mail', 'users'];
    var mLab = ['New policy', 'Auto-debit off', 'Birthday', 'Complaint'];
    var mCap = ['New policy', 'Auto-debit', 'Birthday', 'Complaint'];
    var aLab = ['Welcome', 'Auto-debit', 'Birthday', 'Voice bot'];
    var BLUE = '#2F6BF0', RED = '#E31E24', VIOLET = '#6B54D6';

    var defs = el('defs', {}, svg);
    (function () {
      var g = el('radialGradient', { id: 'sh' }, defs);
      el('stop', { offset: 0, 'stop-color': '#0A2A5E', 'stop-opacity': 0.12 }, g);
      el('stop', { offset: 1, 'stop-color': '#0A2A5E', 'stop-opacity': 0 }, g);
    })();

    /* ---------- layers ---------- */
    var root = el('g', {}, svg);
    var gFloor = el('g', { 'class': 'dz' }, root);
    var gPads = el('g', {}, root);
    var gPipes = el('g', {}, root);
    var gTrail = el('g', {}, root);
    var gMem = el('g', { 'class': 'dz' }, root);
    var gTower = el('g', { 'class': 'dz' }, root);
    var gTiles = el('g', {}, root);
    var gTop = el('g', {}, root);
    var gKeep = el('g', {}, root);
    var gHud = el('g', {}, root);

    function prism(parent, cf, cl, hf, hl, z0, h, cls) {
      var g = el('g', { 'class': 'prism ' + (cls || '') }, parent), zt = z0 + h;
      var L = [Q(cf - hf, cl - hl, zt), Q(cf - hf, cl + hl, zt), Q(cf - hf, cl + hl, z0), Q(cf - hf, cl - hl, z0)];
      var R = [Q(cf - hf, cl + hl, zt), Q(cf + hf, cl + hl, zt), Q(cf + hf, cl + hl, z0), Q(cf - hf, cl + hl, z0)];
      var Tp = [Q(cf - hf, cl - hl, zt), Q(cf + hf, cl - hl, zt), Q(cf + hf, cl + hl, zt), Q(cf - hf, cl + hl, zt)];
      el('polygon', { 'class': 'f-left', points: pts(L) }, g);
      el('polygon', { 'class': 'f-right', points: pts(R) }, g);
      el('polygon', { 'class': 'f-top', points: pts(Tp) }, g);
      return g;
    }
    function ellipseAt(parent, f, l, z, r, attrs) {
      var c = Q(f, l, z);
      var a = { cx: r1(c[0]), cy: r1(c[1]), rx: r1(r * 1.2247), ry: r1(r * 0.7071) };
      for (var k in attrs) a[k] = attrs[k];
      return el('ellipse', a, parent);
    }
    /* icon laid flat on a top face; x runs along f, y along l */
    function decal(parent, name, f, l, z, s) {
      var p = Q(f, l, z);
      var g = el('g', { 'class': 'dec', transform: 'matrix(' + r1(K * s) + ' ' + r1(-0.5 * s) + ' ' + r1(K * s) + ' ' + r1(0.5 * s) + ' ' + r1(p[0]) + ' ' + r1(p[1]) + ')' }, parent);
      var i = el('g', { 'class': 'ico', transform: 'translate(-12 -12)' }, g);
      i.innerHTML = VRM.icons[name] || '';
      return g;
    }

    /* ---------- floor ---------- */
    var FLOOR = [[-350, -110], [130, -110], [130, 416], [-130, 416], [-130, 110], [-350, 110]];
    var FT = 14;
    function side(a, b, cls) {
      el('polygon', { 'class': cls, points: pts([Q(a[0], a[1], 0), Q(b[0], b[1], 0), Q(b[0], b[1], -FT), Q(a[0], a[1], -FT)]) }, gFloor);
    }
    side(FLOOR[2], FLOOR[3], 'fl-r');
    side(FLOOR[3], FLOOR[4], 'fl-l');
    side(FLOOR[4], FLOOR[5], 'fl-r');
    side(FLOOR[5], FLOOR[0], 'fl-l');
    el('polygon', { 'class': 'fl-top', points: pts(FLOOR.map(function (p) { return Q(p[0], p[1], 0); })) }, gFloor);

    function floorText(parent, s, f, l, along, cls) {
      var p = Q(f, l, 0);
      var m = along === 'l' ? 'matrix(' + K + ' 0.5 ' + (-K) + ' 0.5 ' : 'matrix(' + K + ' -0.5 ' + K + ' 0.5 ';
      return txt(parent, s, { 'class': cls || 'gt', transform: m + r1(p[0]) + ' ' + r1(p[1]) + ')', 'text-anchor': 'middle' });
    }

    /* pads under each zone */
    var pd = {};
    ['m', 'a', 'h', 'u'].forEach(function (k) { pd[k] = el('g', { 'class': 'dz' }, gPads); });
    prism(pd.m, MF, 0, 28, 108, 0, T, 'pad');
    prism(pd.a, 0, AL, 108, 26, 0, T, 'pad');
    prism(pd.h, 0, HL, 110, 26, 0, T, 'pad');
    prism(pd.u, 0, UL, 98, 30, 0, T, 'pad');
    floorText(pd.m, 'MOMENTS', MF - 46, 0, 'l');
    floorText(pd.a, 'SUB-AGENTS', 118, AL + 38, 'f');
    floorText(pd.h, 'CHANNELS', 120, HL + 38, 'f');
    floorText(pd.u, 'CUSTOMER', 110, UL + 46, 'f');

    /* Customer 360 memory: the ring the tower stands on */
    var fnd = el('g', { 'class': 'found dz' }, gPads);
    ellipseAt(fnd, 0, 0, T, 98, { 'class': 'fd-a' });
    ellipseAt(fnd, 0, 0, T, 72, { 'class': 'fd-b' });

    /* ---------- pipes, grouped by stage so a slide can fade the ones it does not need ---------- */
    var PZ = T + 0.4;
    var gP = {};
    ['in', 'ag', 'out', 'ch', 'ret', 'hd', 'fu'].forEach(function (k) { gP[k] = el('g', { 'class': 'pz dz' }, gPipes); });
    function pipe(zone, route) {
      var d = 'M' + route.map(function (p) { var s = Q(p[0], p[1], PZ); return r1(s[0]) + ' ' + r1(s[1]); }).join(' L');
      el('path', { 'class': 'pipe', d: d }, gP[zone]);
    }
    var ED = TOWER + 2;
    ML.forEach(function (l) { pipe('in', [[MF + 24, l], [B1, l]]); });
    pipe('in', [[B1, ML[0]], [B1, ML[3]]]);
    pipe('in', [[B1, 0], [-ED, 0]]);
    pipe('ag', [[0, ED], [0, B2]]);
    pipe('ag', [[AF[0], B2], [AF[3], B2]]);
    AF.forEach(function (f) { pipe('ag', [[f, B2], [f, AL - 24]]); });
    AF.forEach(function (f) { pipe('out', [[f, AL + 24], [f, B3]]); });
    pipe('out', [[HF[0], B3], [HF[3], B3]]);
    HF.slice(0, 4).forEach(function (f) { pipe('out', [[f, B3], [f, HL - 24]]); });
    HF.slice(0, 4).forEach(function (f) { pipe('ch', [[f, HL + 24], [f, B4]]); });
    pipe('ch', [[HF[0], B4], [HF[3], B4]]);
    pipe('ch', [[UF, B4], [UF, UL - 24]]);
    pipe('hd', [[HF[3], B3], [HF[4], B3]]);
    pipe('hd', [[HF[4], B3], [HF[4], HL - 24]]);
    pipe('hd', [[HF[4], HL + 24], [HF[4], B4]]);
    pipe('hd', [[HF[3], B4], [HF[4], B4]]);
    pipe('fu', [[UF, UL], [XF, UL]]);
    pipe('ret', [[UF, UL + 8], [RF, UL + 8], [RF, 70], [-70, 70], [-70, 28]]);

    /* "CUSTOMER 360", printed on the ring (drawn over the pipes, with a pale halo so it stays readable) */
    (function () {
      var p = Q(-74, -16, T + 0.6);
      txt(gMem, 'CUSTOMER 360', { 'class': 'gt mem', transform: 'matrix(' + K + ' 0.5 ' + (-K) + ' 0.5 ' + r1(p[0]) + ' ' + r1(p[1]) + ')', 'text-anchor': 'middle' });
    })();

    /* ---------- the VRM tower: three slabs on a plinth ---------- */
    el('ellipse', { cx: 0, cy: r1(Q(0, 0, T)[1] + 8), rx: 98, ry: 56, fill: 'url(#sh)' }, gTower);
    prism(gTower, 0, 0, TOWER, TOWER, T, 6, 'blk');
    var layers = [];
    ['WHOM', 'HOW', 'WHAT'].forEach(function (name, i) {
      var z0 = L0 + i * (LH + LG);
      var g = prism(gTower, 0, 0, HW, HW, z0, LH, 'slab');
      var lp = Q(-HW, 0, z0 + LH / 2);
      txt(g, name, { 'class': 'lt', transform: 'matrix(' + K + ' 0.5 0 1 ' + r1(lp[0]) + ' ' + r1(lp[1]) + ')', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      layers.push(g);
    });
    var topZ = L0 + 3 * LH + 2 * LG;
    var topY = Q(HW, -HW, topZ)[1];
    txt(gTower, 'VRM', { x: 0, y: r1(topY - 30), 'text-anchor': 'middle', 'class': 'hub-name' });
    txt(gTower, 'Intelligence layer', { x: 0, y: r1(topY - 11), 'text-anchor': 'middle', 'class': 'hub-sub' });

    /* ---------- tiles ---------- */
    var nodes = {};
    var specs = [];
    function tile(id, f, l, o) { specs.push({ id: id, f: f, l: l, o: o || {} }); }
    ML.forEach(function (l, i) { tile('m' + i, MF, l, { icon: ['doc', 'bolt', 'gift', 'alert'][i], k: 'mom', label: mCap[i], red: i === 3, c: i === 3 ? RED : BLUE, click: i }); });
    AF.forEach(function (f, i) { tile('a' + i, f, AL, { icon: 'bot', k: 'agt', label: aLab[i], ghost: i === 3, c: BLUE }); });
    HF.forEach(function (f, i) { tile('c' + i, f, HL, { icon: CHI[i], k: 'chn', label: i === 4 ? 'Human' : CHN[i], c: CHC[i] }); });
    tile('cust', UF, UL, { icon: 'person', k: 'cust', label: 'Customer', c: BLUE, size: 18 });
    tile('ful', XF, UL, { icon: 'bot', k: 'ful', label: 'Fulfilment bot', c: VIOLET, size: 16 });
    specs.sort(function (a, b) { return (a.l - a.f) - (b.l - b.f); });
    specs.forEach(function (s) {
      var o = s.o, hw = o.size || 17, BH = 12;
      var g = el('g', { 'class': 'tile dz ' + o.k + (o.red ? ' red' : '') + (o.ghost ? ' ghost' : ''), style: '--c:' + o.c }, gTiles);
      var sp = Q(s.f, s.l, T);
      el('ellipse', { cx: r1(sp[0]), cy: r1(sp[1] + 3), rx: hw * 2.1, ry: hw * 1.2, fill: 'url(#sh)' }, g);
      var lift = el('g', { 'class': 'lift' }, g);
      prism(lift, s.f, s.l, hw, hw, T, BH, 'blk');
      decal(lift, o.icon, s.f, s.l, T + BH + 0.2, o.k === 'chn' ? 0.9 : 0.84);
      if (o.k === 'cust') {
        var kp = Q(s.f, s.l, T + BH + 16);
        var ok = el('g', { 'class': 'ok', transform: 'translate(' + r1(kp[0]) + ' ' + r1(kp[1]) + ')' }, lift);
        el('circle', { r: 9, fill: '#1FAF5A' }, ok);
        el('path', { d: 'M-4 .5L-1.2 3.3L4.2 -2.6', fill: 'none', stroke: '#fff', 'stroke-width': 2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, ok);
      }
      if (o.k === 'cust' || o.k === 'ful') {      /* only the two lone tiles carry a printed name; the rows are named by their pills */
        txt(g, o.label, { 'class': 'cap', x: r1(sp[0]), y: r1(sp[1] + hw + 15), 'text-anchor': 'middle' });
      }
      nodes[s.id] = { g: g, f: s.f, l: s.l, top: T + BH, hw: hw };
      if (o.click != null) {
        g.style.cursor = 'pointer';
        g.addEventListener('click', function () { if (cur === 'intro') choose(o.click === 0 ? 1 : o.click === 1 ? 0 : o.click); });
      }
    });

    /* channel key (top right) */
    (function () {
      var x0 = 286, y0 = -190;
      txt(gHud, 'CHANNELS', { x: x0, y: y0 - 16, 'class': 'gt-h' });
      CHK.forEach(function (k, i) {
        var y = y0 + i * 19;
        el('circle', { cx: x0 + 5, cy: y, r: 4.5, fill: CHC[i] }, gHud);
        txt(gHud, CHN[i], { x: x0 + 18, y: y + 1, 'dominant-baseline': 'central', 'class': 'key-t' });
      });
    })();

    /* things the slides can dim (everything not named in a slide's "lit" list fades back) */
    var dim = { tower: [gTower], found: [fnd, gMem], p_in: [gP['in']], p_ag: [gP.ag], p_out: [gP.out], p_ch: [gP.ch], p_ret: [gP.ret], p_hd: [gP.hd], p_fu: [gP.fu], floor: [gFloor], pad_m: [pd.m], pad_a: [pd.a], pad_h: [pd.h], pad_u: [pd.u] };
    Object.keys(nodes).forEach(function (k) { dim[k] = [nodes[k].g]; });
    /* lit: what the slide is about (full strength). built: what exists by now (the rest is not drawn yet).
       Built but not lit fades back. null means everything. */
    function applyLit(lit, built) {
      Object.keys(dim).forEach(function (k) {
        var off = !!built && built.indexOf(k) === -1;
        var back = !off && !!lit && lit.indexOf(k) === -1 && k.indexOf('pad_') !== 0 && k !== 'floor';
        dim[k].forEach(function (e) { e.classList.toggle('off', off); e.classList.toggle('dim', back); });
      });
    }

    /* ---------- scenarios ---------- */
    var SC = [
      { key: 'debit', m: 1, a: 1, ch: [0], ful: true, out: 'Mandate restored', fulText: 'Request opened', dec: 'Voice · detag playbook',
        t: ['A customer switches off auto-debit at month 13.',
            'Whom: consented, not called this week. How: voice first. What: the detag playbook.',
            'The auto-debit agent calls, hears the reason and offers to restore. A fulfilment bot re-registers the mandate.',
            'Outcome and reason are written back to Customer 360, so the next decision starts smarter.'] },
      { key: 'policy', m: 0, a: 0, ch: [1, 0], out: 'Welcome done', dec: 'WhatsApp, then voice',
        t: ['A new policy is issued.',
            'Whom: new customer, consent on file. How: WhatsApp first, voice as the follow-up. What: the welcome playbook.',
            'The welcome agent sends a WhatsApp note and follows up by voice.',
            'Preferences and answers are saved, so no other team asks again.'] },
      { key: 'bday', m: 2, a: 2, ch: [1], out: 'Greeted', dec: 'One WhatsApp line',
        t: ['It is a customer\'s birthday.',
            'Whom: eligible, no open complaint. How: one WhatsApp line. What: a personal greeting, no sales push.',
            'A short, personal message goes out.',
            'The touch is logged and counts toward contact limits.'] },
      { key: 'complaint', m: 3, a: null, ch: [4], red: true, out: 'Case owned', dec: 'Skip the bot, call a person',
        t: ['A complaint signal fires for a high-value customer.',
            'Whom: this customer, now. How: skip the bot and go to a person. What: alert leadership too.',
            'The human team calls straight away, with the full history in hand.',
            'Everything said is written back and the case is tracked to closure.'] }
    ];

    var rM = function (i) { return [[MF + 24, ML[i]], [B1, ML[i]], [B1, 0], [-ED, 0]]; };
    var rA = function (j) { return [[0, ED], [0, B2], [AF[j], B2], [AF[j], AL - 24]]; };
    var rC = function (j, k) { return [[AF[j], AL + 24], [AF[j], B3], [HF[k], B3], [HF[k], HL - 24]]; };
    var rH = function (k) { return [[0, ED], [0, B3], [HF[k], B3], [HF[k], HL - 24]]; };
    var rE = function (k) { return [[HF[k], HL + 24], [HF[k], B4], [UF, B4], [UF, UL - 24]]; };
    var rF = [[UF, UL], [XF, UL]];
    var rW = function (f) { return [[f, UL + 8], [RF, UL + 8], [RF, 70], [-70, 70], [-70, 28]]; };

    /* ---------- clock and tweens (pausable) ---------- */
    var vt = 0, last = performance.now(), paused = false, visible = true, runTok = 0;
    var waiters = [];
    function frame(t) {
      var dt = Math.min(64, t - last); last = t;
      if (!paused && visible && !document.hidden) vt += dt;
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
    var linear = function (p) { return p; };
    var inOut = function (p) { return p < 0.5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2; };
    function tween(dur, fn, ease) {
      return new Promise(function (res) { waiters.push({ start: vt, dur: dur, fn: fn, ease: ease || linear, res: res, tok: runTok }); });
    }
    function W(ms) { return fast ? Promise.resolve() : tween(ms); }

    /* ---------- drawing state ---------- */
    var pills = {}, trails = [], extras = [], keeps = [];
    var fast = false, cur = 'intro';

    function reset() {
      Object.keys(nodes).forEach(function (k) { nodes[k].g.classList.remove('on', 'warn'); });
      nodes.cust.g.style.setProperty('--c', BLUE);
      layers.forEach(function (l) { l.classList.remove('on', 'red'); });
      svg.classList.remove('wrote');
      Object.keys(pills).forEach(function (k) { pills[k].remove(); }); pills = {};
      trails.forEach(function (t) { t.remove(); }); trails = [];
      extras.forEach(function (t) { t.remove(); }); extras = [];
    }
    function clearKeep() { keeps.forEach(function (k) { k.remove(); }); keeps = []; }
    function ping(f, l, color, z) {
      if (fast) return;
      var e = ellipseAt(gTrail, f, l, z == null ? T + 0.5 : z, 24, { 'class': 'ping', stroke: color });
      e.addEventListener('animationend', function () { e.remove(); });
      extras.push(e);
    }

    /* a navy pill with a small tail, hung above (or below) a point */
    function pill(id, text, sx, tipY, o) {
      o = o || {};
      if (pills[id]) pills[id].remove();
      var g = el('g', { 'class': 'pill' + (o.red ? ' red' : '') + (o.sm ? ' sm' : '') }, gTop);
      var inner = el('g', { 'class': 'pill-in' }, g);
      var rect = el('rect', { rx: 11, ry: 11 }, inner);
      var t = el('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', x: o.dot ? 6 : 0 }, inner);
      t.textContent = text;
      var w = t.getComputedTextLength() + (o.sm ? 20 : 26) + (o.dot ? 12 : 0);
      var fs = parseFloat(getComputedStyle(t).fontSize) || 13;
      var h = fs + (o.sm ? 10 : 14);
      var cx = Math.max(VB.x + w / 2 + 6, Math.min(VB.x + VB.w - w / 2 - 6, sx));
      rect.setAttribute('x', r1(-w / 2)); rect.setAttribute('y', r1(-h / 2));
      rect.setAttribute('width', r1(w)); rect.setAttribute('height', r1(h));
      if (o.dot) el('circle', { cx: r1(-w / 2 + 14), cy: 0, r: 4, fill: o.dot }, inner);
      if (o.below) {
        el('path', { d: 'M-6 ' + r1(-h / 2 + 1) + ' L0 ' + r1(-h / 2 - 7) + ' L6 ' + r1(-h / 2 + 1) + ' Z' }, inner);
        g.setAttribute('transform', 'translate(' + r1(cx) + ' ' + r1(tipY + 7 + h / 2) + ')');
      } else {
        el('path', { d: 'M-6 ' + r1(h / 2 - 1) + ' L0 ' + r1(h / 2 + 7) + ' L6 ' + r1(h / 2 - 1) + ' Z' }, inner);
        g.setAttribute('transform', 'translate(' + r1(cx) + ' ' + r1(tipY - 7 - h / 2) + ')');
      }
      pills[id] = g;
      return g;
    }
    /* a white tag beside a point, joined to it by a short line: for facts that belong to a place, not an event */
    function tag(id, text, ax, ay, dir, keep) {
      if (pills[id]) pills[id].remove();
      var g = el('g', { 'class': 'tagg' }, keep ? gKeep : gTop);
      var inner = el('g', { 'class': 'pill-in' }, g);
      var t = el('text', { 'dominant-baseline': 'central', 'text-anchor': 'middle' }, inner);
      t.textContent = text;
      var w = t.getComputedTextLength() + 24, h = 28, gap = 18;
      var cx = dir > 0 ? gap + w / 2 : -gap - w / 2;
      el('line', { x1: 0, y1: 0, x2: r1(dir * gap), y2: 0 }, inner);
      el('circle', { cx: 0, cy: 0, r: 3 }, inner);
      var rect = el('rect', { x: r1(cx - w / 2), y: -h / 2, width: r1(w), height: h, rx: 14 }, inner);
      inner.insertBefore(rect, t);
      t.setAttribute('x', r1(cx));
      g.setAttribute('transform', 'translate(' + r1(ax) + ' ' + r1(ay) + ')');
      if (keep) keeps.push(g); else pills[id] = g;
      return g;
    }
    function nodeOn(id, text, o) {
      var n = nodes[id];
      n.g.classList.add('on');
      if (text) {
        o = o || {};
        if (o.below) { var b = Q(n.f, n.l, 0); pill(id, text, b[0], b[1] + n.hw + 24, o); }
        else { var p = Q(n.f, n.l, n.top + 7); pill(id, text, p[0], p[1] - 14, o); }
      }
    }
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
      var color = o.color || (o.red ? RED : BLUE);
      var path = 'M' + a.map(function (p) { var s = Q(p[0], p[1], T + 1.2); return r1(s[0]) + ' ' + r1(s[1]); }).join(' L');
      var trail = el('path', { 'class': 'trail', d: path, stroke: color }, gTrail);
      trails.push(trail);
      var len = trail.getTotalLength();
      trail.style.strokeDasharray = len;
      if (fast) { trail.style.strokeDashoffset = 0; return Promise.resolve(); }
      trail.style.strokeDashoffset = len;
      var dot = el('circle', { 'class': 'dot', r: 5.5, fill: color }, gTop);
      var dur = Math.max(450, L / (o.speed || 210) * 1000);
      return tween(dur, function (p) {
        var dd = L * p, acc = 0, j = 0;
        while (j < segs.length - 1 && dd > acc + segs[j]) { acc += segs[j]; j++; }
        var t = segs[j] === 0 ? 0 : (dd - acc) / segs[j];
        var gf = a[j][0] + (a[j + 1][0] - a[j][0]) * t, gl = a[j][1] + (a[j + 1][1] - a[j][1]) * t;
        var s = Q(gf, gl, 10);
        dot.setAttribute('transform', 'translate(' + r1(s[0]) + ' ' + r1(s[1]) + ')');
        trail.style.strokeDashoffset = len * (1 - p);
      }, inOut).then(function () { dot.remove(); });
    }

    /* ---------- HUD on the first slide (the HTML around the picture) ---------- */
    var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
    var steps = Array.prototype.slice.call(document.querySelectorAll('#steps li'));
    var stageText = document.getElementById('stageText');
    var curText = '';
    var wrap = document.getElementById('isoWrap');

    function setChip(key) { chips.forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-s') === key); }); }
    /* on a phone the picture is wider than the screen: glide to where the action is */
    function panTo(fx) {
      if (!wrap || fx == null || wrap.scrollWidth <= wrap.clientWidth + 4) return;
      wrap.scrollTo({ left: Math.max(0, fx * wrap.scrollWidth - wrap.clientWidth / 2), behavior: fast ? 'auto' : 'smooth' });
    }
    function setStage(i, s) {
      if (cur === 'intro') panTo([0.3, 0.46, 0.64, 0.6][i]);
      steps.forEach(function (li, n) { li.classList.toggle('on', n === i); li.classList.toggle('done', n < i); });
      var tx = s.t[i];
      if (!stageText || tx === curText) return;
      curText = tx;
      if (fast) { stageText.textContent = tx; return; }
      stageText.classList.add('fade');
      setTimeout(function () { stageText.textContent = tx; stageText.classList.remove('fade'); }, 200);
    }

    /* ---------- one scenario: signal, decide, act, remember ---------- */
    async function play(s, tok, o) {
      o = o || {};
      var alive = function () { return tok === runTok; };
      var red = !!s.red;
      if (o.chip) setChip(s.key);

      /* 1 signal */
      setStage(0, s);
      nodeOn('m' + s.m, o.when || mLab[s.m], { red: red });
      ping(nodes['m' + s.m].f, nodes['m' + s.m].l, red ? RED : BLUE);
      await W(380); if (!alive()) return;
      await sendRoute(rM(s.m), { red: red, speed: 190 }); if (!alive()) return;
      await W(120); if (!alive()) return;

      /* 2 decide */
      setStage(1, s);
      clearPills();
      ping(0, 0, red ? RED : '#6FA6FF', T + 0.5);
      await W(300); if (!alive()) return;
      for (var i = 0; i < 3; i++) {
        layers[i].classList.add('on'); if (red) layers[i].classList.add('red');
        await W(380); if (!alive()) return;
      }
      var tp = Q(HW, 0, L0 + 3 * LH + 2 * LG);
      var pd = pill('dec', s.dec, 176, tp[1] + 4, { red: red });
      if (red) pill('alert', 'Alert leadership', 176, tp[1] + 44, { red: true });
      await W(800); if (!alive()) return;

      /* 3 act */
      setStage(2, s);
      clearPills();
      if (s.a !== null) {
        nodeOn('a' + s.a, aLab[s.a]);
        ping(nodes['a' + s.a].f, nodes['a' + s.a].l, BLUE);
        await sendRoute(rA(s.a)); if (!alive()) return;
        clearPills();
        await Promise.all(s.ch.map(function (k) {
          nodeOn('c' + k, CHN[k], { dot: CHC[k] });
          ping(nodes['c' + k].f, nodes['c' + k].l, CHC[k]);
          return sendRoute(rC(s.a, k), { color: CHC[k] });
        })); if (!alive()) return;
      } else {
        nodeOn('c' + s.ch[0], CHN[s.ch[0]], { red: true });
        ping(nodes['c' + s.ch[0]].f, nodes['c' + s.ch[0]].l, RED);
        await sendRoute(rH(s.ch[0]), { red: true, speed: 230 }); if (!alive()) return;
      }
      clearPills();
      var lastC = s.ch[s.ch.length - 1];
      await Promise.all(s.ch.map(function (k) { return sendRoute(rE(k), { red: red, color: red ? null : CHC[k] }); })); if (!alive()) return;
      nodes.cust.g.style.setProperty('--c', red ? RED : CHC[lastC]);
      nodeOn('cust', s.out, { red: red, below: true });
      ping(UF, UL, red ? RED : CHC[lastC]);
      if (s.ful) {
        await W(400); if (!alive()) return;
        clearPills();
        nodeOn('ful', s.fulText, { below: true });
        ping(XF, UL, VIOLET);
        await sendRoute(rF, { speed: 150 }); if (!alive()) return;
      }
      await W(400); if (!alive()) return;

      /* 4 remember */
      setStage(3, s);
      clearPills();
      await sendRoute(rW(s.ful ? XF : UF), { red: red, speed: 340 }); if (!alive()) return;
      svg.classList.add('wrote');
      ping(0, 0, red ? RED : BLUE, T + 0.5);
      pill('mem', 'Saved to Customer 360', 0, 72, { below: true });
      steps.forEach(function (li) { li.classList.add('done'); li.classList.remove('on'); });
      if (steps[3]) { steps[3].classList.remove('done'); steps[3].classList.add('on'); }
      await W(1900);
    }

    /* ---------- what each slide shows ---------- */
    var introIdx = 0, introFrom = 0, yearIdx = 0;
    var TEAMS = ['Collections', 'Welcome', 'Renewals', 'Service'];
    var YEAR = [[1, 'Day 1 · New policy'], [2, 'Month 6 · Birthday'], [0, 'Month 13 · Auto-debit off']];

    function iterIntro(tok) { var s = SC[introIdx % SC.length]; introIdx++; return play(s, tok, { chip: true }); }
    function iterPeople(tok) { return play(SC[3], tok); }
    function iterStart(tok) { return play(SC[0], tok); }
    function iterYear(tok) { var y = YEAR[yearIdx % YEAR.length]; yearIdx++; return play(SC[y[0]], tok, { when: y[1] }); }

    /* the problem: four teams, four messages, one customer, nobody co-ordinating */
    async function iterProblem(tok) {
      var alive = function () { return tok === runTok; };
      [0, 1, 2, 3].forEach(function (k) { nodes['c' + k].g.classList.add('on'); pill('t' + k, TEAMS[k], Q(nodes['c' + k].f, nodes['c' + k].l)[0], Q(nodes['c' + k].f, nodes['c' + k].l, nodes['c' + k].top + 7)[1] - 12, { sm: true }); });
      await W(900); if (!alive()) return;
      await Promise.all([0, 1, 2, 3].map(function (k) { return sendRoute(rE(k), { color: CHC[k], speed: 150 + k * 18 }); })); if (!alive()) return;
      nodes.cust.g.classList.add('on', 'warn');
      nodes.cust.g.style.setProperty('--c', RED);
      pill('cust', 'Four messages in one hour', Q(UF, UL)[0], Q(UF, UL)[1] + 18 + 24, { red: true, below: true });
      ping(UF, UL, RED);
      await W(2600);
    }

    /* the picture: what VRM knows about one customer */
    var FACTS = [['Payments', 1, 0], ['Policy', 1, 1], ['Past calls', 1, 2], ['Language', -1, 0], ['Consent', -1, 1]];
    async function iterPicture(tok) {
      var alive = function () { return tok === runTok; };
      var spots = { '1,0': [96, -52], '1,1': [118, -14], '1,2': [104, 28], '-1,0': [-104, 30], '-1,1': [-52, 66] };
      for (var i = 0; i < FACTS.length; i++) {
        var f = FACTS[i], sp = spots[f[1] + ',' + f[2]];
        tag('f' + i, f[0], sp[0], sp[1], f[1]);
        ping(0, 0, '#6FA6FF', T + 0.5);
        await W(620); if (!alive()) return;
      }
      svg.classList.add('wrote');
      await W(2400);
    }

    /* the decision: whom, how, what */
    var DEC = [['Asha, consented', 0], ['Voice first', 1], ['Auto-debit playbook', 2]];
    async function iterDecision(tok) {
      var alive = function () { return tok === runTok; };
      nodes.m1.g.classList.add('on');
      await W(300); if (!alive()) return;
      for (var i = 0; i < 3; i++) {
        layers[i].classList.add('on');
        var ap = Q(0, HW, L0 + i * (LH + LG) + LH / 2);
        tag('d' + i, DEC[i][0], ap[0], ap[1], 1);
        await W(1000); if (!alive()) return;
      }
      await W(2200);
    }

    /* the specialists */
    async function iterAgents(tok) {
      var alive = function () { return tok === runTok; };
      for (var j = 0; j < 3; j++) {
        clearPills();
        nodeOn('a' + j, aLab[j]);
        ping(nodes['a' + j].f, nodes['a' + j].l, BLUE);
        await sendRoute(rA(j), { speed: 260 }); if (!alive()) return;
        await W(380); if (!alive()) return;
      }
      clearPills();
      nodeOn('a3', 'Today\'s voice bot joins here');
      await W(1100); if (!alive()) return;
      clearPills();
      nodeOn('ful', 'Finishes the paperwork', { below: true });
      ping(XF, UL, VIOLET);
      await W(2300);
    }

    /* the loop: outcomes flow back, a control group keeps the proof honest */
    async function iterLoop(tok) {
      var alive = function () { return tok === runTok; };
      nodeOn('cust', 'Outcome', { below: true });
      ping(UF, UL, BLUE);
      await W(600); if (!alive()) return;
      clearPills();
      await sendRoute(rW(UF), { speed: 240 }); if (!alive()) return;
      svg.classList.add('wrote');
      ping(0, 0, BLUE, T + 0.5);
      pill('mem', 'Written back to Customer 360', 0, 72, { below: true });
      await W(1200); if (!alive()) return;
      var ap = Q(0, HW, L0 + 2 * (LH + LG) + LH / 2);
      tag('ctl', 'Control group keeps the proof honest', ap[0], ap[1], 1);
      await W(2600);
    }

    /* the picture is built up over the story: each chapter adds a piece, earlier pieces stay (faded) */
    var BUILD = {
      today:  ['c0', 'c1', 'c2', 'c3', 'cust', 'p_ch', 'pad_h', 'pad_u'],
      brain:  ['tower', 'found', 'floor'],
      moms:   ['m0', 'm1', 'm2', 'm3', 'p_in', 'pad_m'],
      agents: ['a0', 'a1', 'a2', 'a3', 'ful', 'p_ag', 'p_out', 'p_fu', 'pad_a'],
      people: ['c4', 'p_hd'],
      loop:   ['p_ret']
    };
    function upto(n) { return [].concat.apply([], ['today', 'brain', 'moms', 'agents', 'people', 'loop'].slice(0, n).map(function (k) { return BUILD[k]; })); }
    var MODES = {
      intro:    { lit: null, built: null, run: iterIntro, pan: null },
      problem:  { lit: BUILD.today, built: upto(1), run: iterProblem, pan: 0.68 },
      picture:  { lit: ['tower', 'found'], built: upto(2), run: iterPicture, pan: 0.46 },
      decision: { lit: ['tower', 'found'].concat(BUILD.moms), built: upto(3), run: iterDecision, pan: 0.58 },
      agents:   { lit: ['tower'].concat(BUILD.agents), built: upto(4), run: iterAgents, pan: 0.67 },
      people:   { lit: ['tower', 'found', 'm3', 'cust', 'p_in', 'p_out', 'p_ch', 'p_ret', 'c4', 'p_hd'], built: upto(5), run: iterPeople, pan: 0.64 },
      loop:     { lit: ['tower', 'found', 'cust', 'p_ret'], built: upto(6), run: iterLoop, pan: 0.6 },
      year:     { lit: null, built: null, run: iterYear, pan: 0.6 },
      start:    { lit: ['tower', 'found', 'm1', 'a1', 'c0', 'cust', 'ful', 'p_in', 'p_ag', 'p_out', 'p_ch', 'p_ret', 'p_fu'], built: null, run: iterStart, pan: 0.52 }
    };
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    async function repeat(tok, iter, gap) {
      while (tok === runTok) {
        reset();
        await iter(tok);
        if (tok !== runTok || reduce) return;
        await tween(gap == null ? 700 : gap);
      }
    }

    function mode(key) {
      var m = MODES[key] || MODES.intro;
      cur = key;
      var tok = ++runTok;
      svg.setAttribute('data-mode', key);
      reset(); clearKeep(); applyLit(m.lit, m.built);
      curText = '';
      if (key === 'intro') { introIdx = introFrom; introFrom = 0; }
      else { setChip(null); steps.forEach(function (li) { li.classList.remove('on', 'done'); }); }
      fast = !!reduce;
      panTo(m.pan);
      /* decorations that stay for the whole slide */
      if (key === 'start') { var tp = Q(nodes.m1.f, nodes.m1.l, nodes.m1.top + 7); var tg = el('g', { 'class': 'pill soft' }, gKeep); keeps.push(tg); pillTag(tg, 'Pilot', tp[0], tp[1] - 40); }
      var go = function () { if (tok === runTok && !dead) repeat(tok, m.run, key === 'intro' ? 500 : 700); };
      if (document.fonts && document.fonts.status !== 'loaded' && document.fonts.ready) document.fonts.ready.then(go); else go();
    }
    /* a small outlined badge (used for "Pilot") */
    function pillTag(g, text, x, y) {
      var inner = el('g', { 'class': 'pill-in' }, g);
      var t = el('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central' }, inner);
      t.textContent = text;
      var w = t.getComputedTextLength() + 22, h = 24;
      var rect = el('rect', { x: r1(-w / 2), y: -h / 2, width: r1(w), height: h, rx: 12 }, inner);
      inner.insertBefore(rect, t);
      g.setAttribute('transform', 'translate(' + r1(x) + ' ' + r1(y) + ')');
    }

    function choose(i) { introFrom = i; paused = false; syncPause(); mode('intro'); }
    chips.forEach(function (c, i) { c.addEventListener('click', function () { if (cur !== 'intro') return; choose(i); }); });

    function syncPause() {
      svg.classList.toggle('still', paused);
    }
    function pause(p) { paused = !!p; syncPause(); }

    if ('IntersectionObserver' in window && stageEl) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.05 }).observe(stageEl);
    }

    window.__vrm = { choose: choose, count: SC.length, mode: mode };
    return {
      mode: mode,
      pause: pause,
      stop: function () { dead = true; runTok++; cancelAnimationFrame(raf); }
    };
  }
})();
