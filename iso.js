/* VRM isometric scene: moments -> VRM tower -> sub-agents -> channels -> customer -> fulfilment -> Customer 360.
   One L-shaped floor: the tower stands at the elbow, on top of the Customer 360 memory.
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
    var T = 2;                                  /* thickness of pads and decals above the floor */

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

    /* view box: fixed, so the HUD can sit in the empty corners of the picture */
    var VB = { x: -420, y: -252, w: 912, h: 624 };
    svg.setAttribute('viewBox', VB.x + ' ' + VB.y + ' ' + VB.w + ' ' + VB.h);
    var stageEl = document.getElementById('stage');
    if (stageEl) stageEl.style.aspectRatio = VB.w + ' / ' + VB.h;

    /* ---------- layout (f, l) ---------- */
    var MF = -255, ML = [-84, -28, 28, 84];               /* moments */
    var AL = 150, AF = [-78, -26, 26, 78];                /* sub-agents */
    var HL = 262, HF = [-88, -44, 0, 44, 88];             /* channels */
    var UL = 360, UF = -40, XF = 44;                      /* customer, fulfilment bot */
    var B1 = -162, B2 = 106, B3 = 206, B4 = 316, RF = -118;
    var TOWER = 46;                                       /* half footprint of the plinth */

    var CHK = ['voice', 'wa', 'sms', 'mail', 'human'];
    var CHC = CHK.map(function (k) { return VRM.CH[k].color; });
    var CHN = ['Voice', 'WhatsApp', 'SMS', 'Email', 'Human desk'];
    var CHI = ['phone', 'chat', 'sms', 'mail', 'person'];
    var mLab = ['New policy', 'Auto-debit off', 'Birthday', 'Complaint'];
    var aLab = ['Welcome', 'VSM detag', 'Birthday', 'Persistency bot'];
    var BLUE = '#2F6BF0', RED = '#E31E24';

    /* ---------- defs ---------- */
    var defs = el('defs', {}, svg);
    function stopsOf(g, list) { list.forEach(function (s) { el('stop', { offset: s[0], 'stop-color': s[1], 'stop-opacity': s[2] == null ? 1 : s[2] }, g); }); }
    function lin(id, x2, y2, list) { var g = el('linearGradient', { id: id, x1: 0, y1: 0, x2: x2, y2: y2 }, defs); stopsOf(g, list); return g; }
    function rad(id, list) { var g = el('radialGradient', { id: id }, defs); stopsOf(g, list); return g; }
    rad('sh', [[0, '#0A2A5E', 0.26], [1, '#0A2A5E', 0]]);
    lin('flr', 1, 1, [[0, '#F6F9FE'], [1, '#E7EEFA']]);
    lin('tl', 0, 1, [[0, '#1C54B0'], [1, '#0F3A82']]);
    lin('tr', 0, 1, [[0, '#0F3C86'], [1, '#092A62']]);
    lin('tt', 1, 1, [[0, '#4A82E2'], [1, '#2B62C6']]);
    lin('hl', 0, 1, [[0, '#4C93FF'], [1, '#2467E0']]);
    lin('hr', 0, 1, [[0, '#2A6BE0'], [1, '#1B49B0']]);
    lin('ht', 1, 1, [[0, '#B5D3FF'], [1, '#7DB0FF']]);
    lin('rl', 0, 1, [[0, '#FF7C84'], [1, '#E3303C']]);
    lin('rr', 0, 1, [[0, '#E8404C'], [1, '#B01A28']]);
    lin('rt', 1, 1, [[0, '#FFC2C6'], [1, '#FF8F98']]);
    lin('beam', 0, 1, [[0, '#4C93FF', 0], [0.55, '#4C93FF', 0.22], [1, '#8FBFFF', 0.7]]);
    lin('beamR', 0, 1, [[0, '#FF5A66', 0], [0.55, '#FF5A66', 0.22], [1, '#FF9AA2', 0.7]]);
    lin('core', 0, 1, [[0, '#6FB0FF'], [1, '#3F86F0']]);
    var haloCache = {}, colCache = {};
    function halo(c) {
      if (haloCache[c]) return haloCache[c];
      var id = 'h' + c.replace('#', ''); rad(id, [[0, c, 0.55], [0.45, c, 0.2], [1, c, 0]]);
      return (haloCache[c] = 'url(#' + id + ')');
    }
    function colGrad(c) {
      if (colCache[c]) return colCache[c];
      var id = 'c' + c.replace('#', ''); lin(id, 0, 1, [[0, c, 0], [1, c, 0.55]]);
      return (colCache[c] = 'url(#' + id + ')');
    }

    /* ---------- layers of the picture ---------- */
    var root = el('g', {}, svg);
    var gFloor = el('g', { 'class': 'floor' }, root);
    var gPads = el('g', {}, root);
    var gPipes = el('g', {}, root);
    var gTrail = el('g', {}, root);
    var gMem = el('g', {}, root);
    var gTower = el('g', {}, root);
    var gTiles = el('g', {}, root);
    var gTop = el('g', {}, root);
    var gHud = el('g', {}, root);

    function prism(parent, cf, cl, hf, hl, z0, h, cls, hot) {
      var g = el('g', { 'class': 'prism ' + (cls || '') }, parent), zt = z0 + h;
      var L = [Q(cf - hf, cl - hl, zt), Q(cf - hf, cl + hl, zt), Q(cf - hf, cl + hl, z0), Q(cf - hf, cl - hl, z0)];
      var R = [Q(cf - hf, cl + hl, zt), Q(cf + hf, cl + hl, zt), Q(cf + hf, cl + hl, z0), Q(cf - hf, cl + hl, z0)];
      var Tp = [Q(cf - hf, cl - hl, zt), Q(cf + hf, cl - hl, zt), Q(cf + hf, cl + hl, zt), Q(cf - hf, cl + hl, zt)];
      el('polygon', { 'class': 'f-left', points: pts(L) }, g);
      el('polygon', { 'class': 'f-right', points: pts(R) }, g);
      el('polygon', { 'class': 'f-top', points: pts(Tp) }, g);
      if (hot) {
        el('polygon', { 'class': 'hot h-left', points: pts(L) }, g);
        el('polygon', { 'class': 'hot h-right', points: pts(R) }, g);
        el('polygon', { 'class': 'hot h-top', points: pts(Tp) }, g);
      }
      return g;
    }
    function ellipseAt(parent, f, l, z, r, attrs) {
      var c = Q(f, l, z);
      var a = { cx: r1(c[0]), cy: r1(c[1]), rx: r1(r * 1.2247), ry: r1(r * 0.7071) };
      for (var k in attrs) a[k] = attrs[k];
      return el('ellipse', a, parent);
    }
    /* icon laid flat on a top face; x runs along f, y along l */
    function decal(parent, name, f, l, z, s, cls) {
      var p = Q(f, l, z);
      var g = el('g', { 'class': 'dec ' + (cls || ''), transform: 'matrix(' + r1(K * s) + ' ' + r1(-0.5 * s) + ' ' + r1(K * s) + ' ' + r1(0.5 * s) + ' ' + r1(p[0]) + ' ' + r1(p[1]) + ')' }, parent);
      var i = el('g', { 'class': 'ico', transform: 'translate(-12 -12)' }, g);
      i.innerHTML = VRM.icons[name] || '';
      return g;
    }

    /* ---------- floor ---------- */
    var FLOOR = [[-350, -110], [130, -110], [130, 416], [-130, 416], [-130, 110], [-350, 110]];
    var FT = 18;
    var topPts = FLOOR.map(function (p) { return Q(p[0], p[1], 0); });
    function side(a, b, cls) {
      el('polygon', { 'class': cls, points: pts([Q(a[0], a[1], 0), Q(b[0], b[1], 0), Q(b[0], b[1], -FT), Q(a[0], a[1], -FT)]) }, gFloor);
    }
    side(FLOOR[2], FLOOR[3], 'fl-r');
    side(FLOOR[3], FLOOR[4], 'fl-l');
    side(FLOOR[4], FLOOR[5], 'fl-r');
    side(FLOOR[5], FLOOR[0], 'fl-l');
    var clip = el('clipPath', { id: 'flclip' }, defs);
    el('polygon', { points: pts(topPts) }, clip);
    el('polygon', { 'class': 'fl-top', points: pts(topPts) }, gFloor);
    var grid = el('g', { 'class': 'grid', 'clip-path': 'url(#flclip)' }, gFloor), gi;
    for (gi = -350; gi <= 130; gi += 40) el('line', { x1: r1(Q(gi, -110)[0]), y1: r1(Q(gi, -110)[1]), x2: r1(Q(gi, 416)[0]), y2: r1(Q(gi, 416)[1]) }, grid);
    for (gi = -110; gi <= 416; gi += 40) el('line', { x1: r1(Q(-350, gi)[0]), y1: r1(Q(-350, gi)[1]), x2: r1(Q(130, gi)[0]), y2: r1(Q(130, gi)[1]) }, grid);
    /* faint light on the floor under the tower */
    ellipseAt(gFloor, 0, 0, 0, 150, { fill: halo('#6FA6FF'), opacity: 0.55 });

    /* floor printing, laid flat */
    function floorText(s, f, l, along) {
      var p = Q(f, l, 0);
      var m = along === 'l' ? 'matrix(' + K + ' 0.5 ' + (-K) + ' 0.5 ' : 'matrix(' + K + ' -0.5 ' + K + ' 0.5 ';
      return txt(gFloor, s, { 'class': 'gt', transform: m + r1(p[0]) + ' ' + r1(p[1]) + ')', 'text-anchor': 'middle' });
    }

    /* ---------- pads under each zone ---------- */
    prism(gPads, MF, 0, 28, 108, 0, T, 'pad');
    prism(gPads, 0, AL, 108, 26, 0, T, 'pad');
    prism(gPads, 0, HL, 110, 26, 0, T, 'pad');
    prism(gPads, 0, UL, 92, 32, 0, T, 'pad');
    floorText('MOMENTS', MF - 44, 0, 'l');
    floorText('SUB-AGENTS', 118, AL + 38, 'f');
    floorText('CHANNELS', 120, HL + 38, 'f');
    floorText('CUSTOMER', 96, UL + 42, 'f');

    /* ---------- Customer 360 memory: the base the tower stands on ---------- */
    var found = el('g', { 'class': 'found' }, gPads);
    ellipseAt(found, 0, 0, T, 96, { 'class': 'fd-a' });
    ellipseAt(found, 0, 0, T, 78, { 'class': 'fd-b' });
    ellipseAt(found, 0, 0, T, 62, { 'class': 'fd-c' });

    /* ---------- pipes ---------- */
    var PZ = T + 0.4;
    function pipe(route, extra) {
      var d = 'M' + route.map(function (p) { var s = Q(p[0], p[1], PZ); return r1(s[0]) + ' ' + r1(s[1]); }).join(' L');
      el('path', { 'class': 'pipe-b', d: d }, gPipes);
      el('path', { 'class': 'pipe-m', d: d }, gPipes);
      el('path', { 'class': 'pipe-f' + (extra ? ' ' + extra : ''), d: d }, gPipes);
    }
    var ED = TOWER + 2;
    ML.forEach(function (l) { pipe([[MF + 24, l], [B1, l]]); });
    pipe([[B1, ML[0]], [B1, ML[3]]]);
    pipe([[B1, 0], [-ED, 0]]);
    pipe([[0, ED], [0, B2]]);
    pipe([[AF[0], B2], [AF[3], B2]]);
    AF.forEach(function (f) { pipe([[f, B2], [f, AL - 24]]); });
    AF.forEach(function (f) { pipe([[f, AL + 24], [f, B3]]); });
    pipe([[HF[0], B3], [HF[4], B3]]);
    HF.forEach(function (f) { pipe([[f, B3], [f, HL - 24]]); });
    HF.forEach(function (f) { pipe([[f, HL + 24], [f, B4]]); });
    pipe([[HF[0], B4], [HF[4], B4]]);
    pipe([[UF, B4], [UF, UL - 30]]);
    pipe([[UF, UL], [XF, UL]]);
    pipe([[UF, UL + 8], [RF, UL + 8], [RF, 70], [-70, 70], [-70, 28]], 'ret');

    /* Customer 360, printed on the base (drawn over the pipes, with a pale halo so it stays readable) */
    (function () {
      var p = Q(-74, -16, T + 0.6);
      txt(gMem, 'CUSTOMER 360', { 'class': 'gt mem', transform: 'matrix(' + K + ' 0.5 ' + (-K) + ' 0.5 ' + r1(p[0]) + ' ' + r1(p[1]) + ')', 'text-anchor': 'middle' });
    })();

    /* ---------- the VRM tower ---------- */
    el('ellipse', { cx: 0, cy: r1(Q(0, 0, T)[1] + 6), rx: 112, ry: 64, fill: 'url(#sh)' }, gTower);
    prism(gTower, 0, 0, TOWER, TOWER, T, 7, 'blk');
    var HW = 38, LH = 28, LG = 6, L0 = T + 10;
    var capZ = L0 + 3 * (LH + LG) - LG;
    var cp = Q(0, 0, capZ + 6);
    var beam = el('path', { 'class': 'beam', d: 'M' + r1(cp[0] - 26) + ' ' + r1(cp[1] + 6) + ' L' + r1(cp[0] - 9) + ' ' + r1(cp[1] - 84) + ' L' + r1(cp[0] + 9) + ' ' + r1(cp[1] - 84) + ' L' + r1(cp[0] + 26) + ' ' + r1(cp[1] + 6) + ' Z' }, gTower);

    var core = prism(gTower, 0, 0, HW - 8, HW - 8, T + 6, L0 + 3 * (LH + LG) - LG - T - 4, 'core');
    var layers = [], layerTxt = [];
    ['WHOM', 'HOW', 'WHAT'].forEach(function (name, i) {
      var z0 = L0 + i * (LH + LG);
      var g = prism(gTower, 0, 0, HW, HW, z0, LH, 'layer', true);
      var zm = z0 + LH / 2;
      var lp = Q(-HW, 0, zm), rp = Q(0, HW, zm);
      var t = txt(g, name, { 'class': 'lt', transform: 'matrix(' + K + ' 0.5 0 1 ' + r1(lp[0]) + ' ' + r1(lp[1]) + ')', 'text-anchor': 'middle', 'dominant-baseline': 'central' });
      var rg = el('g', { transform: 'matrix(' + K + ' -0.5 0 1 ' + r1(rp[0]) + ' ' + r1(rp[1]) + ')' }, g);
      el('rect', { 'class': 'slot', x: -26, y: -1.5, width: 52, height: 3, rx: 1.5 }, rg);
      [-20, -12, -4].forEach(function (x, k) { el('circle', { 'class': 'led', cx: x, cy: 8, r: 1.7, style: 'animation-delay:' + (k * 0.5 + i * 0.3) + 's' }, rg); });
      layers.push(g); layerTxt.push(t);
    });
    var cap = prism(gTower, 0, 0, 32, 32, capZ, 6, 'cap', true);
    var capP = Q(0, 0, capZ + 6.2);
    txt(cap, 'VRM', { 'class': 'cap-t', transform: 'matrix(' + r1(K) + ' -0.5 ' + r1(K) + ' 0.5 ' + r1(capP[0]) + ' ' + r1(capP[1]) + ')', 'text-anchor': 'middle', 'dominant-baseline': 'central' });

    /* the beam, rings and orbiters above it */
    ellipseAt(gTower, 0, 0, capZ + 6, 26, { 'class': 'cap-glow' });
    ellipseAt(gTower, 0, 0, capZ + 30, 44, { 'class': 'ring r1' });
    ellipseAt(gTower, 0, 0, capZ + 52, 58, { 'class': 'ring r2' });
    [[44, capZ + 30, 7.5, 0], [58, capZ + 52, 11, -4]].forEach(function (o) {
      var c = Q(0, 0, o[2] === 7.5 ? o[1] : o[1]), rx = o[0] * 1.2247, ry = o[0] * 0.7071;
      var dd = 'M' + r1(c[0] + rx) + ' ' + r1(c[1]) + ' A' + r1(rx) + ' ' + r1(ry) + ' 0 1 1 ' + r1(c[0] - rx) + ' ' + r1(c[1]) + ' A' + r1(rx) + ' ' + r1(ry) + ' 0 1 1 ' + r1(c[0] + rx) + ' ' + r1(c[1]);
      var dot = el('g', {}, gTower);
      el('circle', { r: 7, fill: halo('#8FBFFF') }, dot);
      el('circle', { r: 2.4, fill: '#fff' }, dot);
      var am = el('animateMotion', { dur: o[2] + 's', repeatCount: 'indefinite', path: dd, begin: o[3] + 's' }, dot);
      am.setAttribute('rotate', '0');
    });
    var caption = el('g', { 'class': 'cap-label' }, gTower);
    txt(caption, 'VRM', { x: 0, y: -222, 'text-anchor': 'middle', 'class': 'hub-name' });
    txt(caption, 'Intelligence layer', { x: 0, y: -204, 'text-anchor': 'middle', 'class': 'hub-sub' });

    /* ---------- tiles ---------- */
    var nodes = {};
    var specs = [];
    function tile(id, f, l, o) { specs.push({ id: id, f: f, l: l, o: o || {} }); }
    ML.forEach(function (l, i) { tile('m' + i, MF, l, { icon: ['doc', 'bolt', 'gift', 'alert'][i], k: 'mom', red: i === 3, c: i === 3 ? RED : BLUE, click: i }); });
    AF.forEach(function (f, i) { tile('a' + i, f, AL, { icon: 'bot', k: 'agt', ghost: i === 3, c: BLUE }); });
    HF.forEach(function (f, i) { tile('c' + i, f, HL, { icon: CHI[i], k: 'chn', c: CHC[i], size: 16 }); });
    specs.sort(function (a, b) { return (a.l - a.f) - (b.l - b.f); });
    specs.forEach(function (s) {
      var o = s.o, hw = o.size || 17;
      var g = el('g', { 'class': 'tile ' + o.k + (o.red ? ' red' : '') + (o.ghost ? ' ghost' : ''), style: '--c:' + o.c }, gTiles);
      var sp = Q(s.f, s.l, T);
      el('ellipse', { cx: r1(sp[0]), cy: r1(sp[1] + 3), rx: 36, ry: 21, fill: 'url(#sh)' }, g);
      el('ellipse', { 'class': 'pool', cx: r1(sp[0]), cy: r1(sp[1] + 2), rx: 58, ry: 33, fill: halo(o.c) }, g);
      var lift = el('g', { 'class': 'lift' }, g);
      prism(lift, s.f, s.l, hw, hw, T, 14, 'blk');
      prism(lift, s.f, s.l, hw - 3, hw - 3, T + 14, 3, 'plate');
      decal(lift, o.icon, s.f, s.l, T + 17.2, o.k === 'chn' ? 0.9 : 0.84);
      var tp = Q(s.f, s.l, T + 17);
      var col = el('path', { 'class': 'col', d: 'M' + r1(tp[0] - 11) + ' ' + r1(tp[1]) + ' L' + r1(tp[0] - 11) + ' ' + r1(tp[1] - 74) + ' L' + r1(tp[0] + 11) + ' ' + r1(tp[1] - 74) + ' L' + r1(tp[0] + 11) + ' ' + r1(tp[1]) + ' Z', fill: colGrad(o.c) }, g);
      nodes[s.id] = { g: g, f: s.f, l: s.l, top: T + 17 };
      if (o.click != null) { g.style.cursor = 'pointer'; g.addEventListener('click', function () { choose(o.click === 0 ? 1 : o.click === 1 ? 0 : o.click); }); }
    });

    /* customer: a phone on a pad */
    var phone = el('g', { 'class': 'tile cust', style: '--c:' + BLUE }, gTiles);
    (function () {
      var sp = Q(UF, UL, T);
      el('ellipse', { cx: r1(sp[0]), cy: r1(sp[1] + 3), rx: 40, ry: 22, fill: 'url(#sh)' }, phone);
      el('ellipse', { 'class': 'pool', cx: r1(sp[0]), cy: r1(sp[1] - 8), rx: 66, ry: 38, fill: halo('#3B7BFF') }, phone);
      var lift = el('g', { 'class': 'lift' }, phone);
      prism(lift, UF, UL, 4, 14, T, 50, 'phn');
      var a = Q(UF - 4, UL - 11, T + 44), b = Q(UF - 4, UL + 11, T + 44), c = Q(UF - 4, UL + 11, T + 9), d = Q(UF - 4, UL - 11, T + 9);
      el('polygon', { 'class': 'scr', points: pts([a, b, c, d]) }, lift);
      var bp = Q(UF - 4.2, UL, T + 28);
      var bub = el('g', { 'class': 'bub', transform: 'matrix(' + K + ' 0.5 0 1 ' + r1(bp[0]) + ' ' + r1(bp[1]) + ')' }, lift);
      el('rect', { 'class': 'bub-r', x: -9, y: -11, width: 18, height: 12, rx: 3 }, bub);
      el('rect', { x: -6, y: -8, width: 12, height: 1.8, rx: 0.9, fill: '#fff' }, bub);
      el('rect', { x: -6, y: -4.6, width: 8, height: 1.8, rx: 0.9, fill: '#fff', 'fill-opacity': 0.7 }, bub);
      el('rect', { x: -9, y: 3, width: 14, height: 6, rx: 2, fill: '#fff', 'fill-opacity': 0.45 }, bub);
      var kp = Q(UF, UL, T + 62);
      var ok = el('g', { 'class': 'ok', transform: 'translate(' + r1(kp[0]) + ' ' + r1(kp[1]) + ')' }, lift);
      el('circle', { r: 10, fill: '#1FAF5A' }, ok);
      el('path', { d: 'M-4.5 0.5L-1.5 3.5L4.5 -3', fill: 'none', stroke: '#fff', 'stroke-width': 2.2, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }, ok);
    })();
    nodes.cust = { g: phone, f: UF, l: UL, top: T + 62 };

    /* fulfilment bot */
    var bot = el('g', { 'class': 'tile bot', style: '--c:' + BLUE }, gTiles);
    (function () {
      var sp = Q(XF, UL, T);
      el('ellipse', { cx: r1(sp[0]), cy: r1(sp[1] + 3), rx: 34, ry: 19, fill: 'url(#sh)' }, bot);
      el('ellipse', { 'class': 'pool', cx: r1(sp[0]), cy: r1(sp[1] - 4), rx: 52, ry: 30, fill: halo('#3B7BFF') }, bot);
      var lift = el('g', { 'class': 'lift' }, bot);
      prism(lift, XF, UL, 14, 14, T, 20, 'blk');
      prism(lift, XF, UL, 11, 11, T + 20, 13, 'blk');
      [-4.5, 4.5].forEach(function (dl) {
        var e = Q(XF - 11.2, UL + dl, T + 26.5);
        el('ellipse', { 'class': 'eye', cx: r1(e[0]), cy: r1(e[1]), rx: 2, ry: 2.8 }, lift);
      });
      var an = Q(XF, UL, T + 33), an2 = Q(XF, UL, T + 43);
      el('line', { 'class': 'ant', x1: r1(an[0]), y1: r1(an[1]), x2: r1(an2[0]), y2: r1(an2[1]) }, lift);
      el('circle', { 'class': 'ant-b', cx: r1(an2[0]), cy: r1(an2[1] - 2), r: 3 }, lift);
      var bp = Q(XF - 14.2, UL, T + 10);
      var pl = el('g', { transform: 'matrix(' + K + ' 0.5 0 1 ' + r1(bp[0]) + ' ' + r1(bp[1]) + ')' }, lift);
      el('rect', { 'class': 'slot', x: -7, y: -3, width: 14, height: 2.4, rx: 1.2 }, pl);
      el('rect', { 'class': 'slot', x: -7, y: 1.4, width: 9, height: 2.4, rx: 1.2 }, pl);
    })();
    nodes.ful = { g: bot, f: XF, l: UL, top: T + 43 };

    /* channel key (top right) */
    (function () {
      var x0 = 276, y0 = -186;
      txt(gHud, 'CHANNELS', { x: x0, y: y0 - 14, 'class': 'gt-h' });
      CHK.forEach(function (k, i) {
        var y = y0 + i * 19;
        el('rect', { x: x0, y: y - 8, width: 16, height: 16, rx: 5, fill: CHC[i] }, gHud);
        var ic = el('g', { transform: 'translate(' + (x0 + 3) + ' ' + (y - 5) + ') scale(.42)', 'class': 'key-ic' }, gHud);
        ic.innerHTML = VRM.icons[CHI[i]];
        txt(gHud, CHN[i], { x: x0 + 25, y: y + 1, 'dominant-baseline': 'central', 'class': 'key-t' });
      });
    })();

    /* ---------- scenarios ---------- */
    var SC = [
      { key: 'debit', m: 1, a: 1, ch: [0], ful: true, out: 'Mandate restored', fulText: 'Request opened', dec: 'Voice · detag playbook',
        t: ['A customer switches off auto-debit at month 13.',
            'Whom: consented, not called this week. How: voice first. What: the detag playbook.',
            'The VSM agent calls, hears the reason and offers to restore. A fulfilment bot re-registers the mandate.',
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
    var rE = function (k) { return [[HF[k], HL + 24], [HF[k], B4], [UF, B4], [UF, UL - 30]]; };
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

    /* ---------- drawing state ---------- */
    var pills = {}, trails = [], extras = [];
    var fast = false;
    var phoneBub = phone.querySelector('.bub-r');

    function reset() {
      Object.keys(nodes).forEach(function (k) { nodes[k].g.classList.remove('on'); });
      layers.forEach(function (l) { l.classList.remove('on', 'red'); });
      cap.classList.remove('on', 'red');
      svg.classList.remove('decide', 'red', 'wrote');
      Object.keys(pills).forEach(function (k) { pills[k].remove(); }); pills = {};
      trails.forEach(function (t) { t.remove(); }); trails = [];
      extras.forEach(function (t) { t.remove(); }); extras = [];
    }
    function ping(f, l, color, z) {
      if (fast) return;
      var e = ellipseAt(gTrail, f, l, z == null ? T + 0.5 : z, 24, { 'class': 'ping', stroke: color });
      e.addEventListener('animationend', function () { e.remove(); });
      extras.push(e);
    }

    function pill(id, text, sx, tipY, o) {
      o = o || {};
      if (pills[id]) pills[id].remove();
      var g = el('g', { 'class': 'pill' + (o.red ? ' red' : '') }, gTop);
      var inner = el('g', { 'class': 'pill-in' }, g);
      var rect = el('rect', { rx: 11, ry: 11 }, inner);
      var t = el('text', { 'text-anchor': 'middle', 'dominant-baseline': 'central', x: o.dot ? 6 : 0 }, inner);
      t.textContent = text;
      var w = t.getComputedTextLength() + 26 + (o.dot ? 12 : 0);
      var fs = parseFloat(getComputedStyle(t).fontSize) || 15;
      var h = fs + 14;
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
    }
    function nodeOn(id, text, o) {
      var n = nodes[id];
      n.g.classList.add('on');
      if (text) {
        o = o || {};
        if (o.below) { var b = Q(n.f, n.l, 0); pill(id, text, b[0], b[1] + 22, o); }
        else { var p = Q(n.f, n.l, n.top + 7); pill(id, text, p[0], p[1] - 16, o); }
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
      var color = o.color || (o.red ? RED : '#3B7BFF');
      var path = 'M' + a.map(function (p) { var s = Q(p[0], p[1], T + 1.2); return r1(s[0]) + ' ' + r1(s[1]); }).join(' L');
      var trail = el('path', { 'class': 'trail', d: path, stroke: color }, gTrail);
      trails.push(trail);
      var len = trail.getTotalLength();
      trail.style.strokeDasharray = len;
      if (fast) { trail.style.strokeDashoffset = 0; return Promise.resolve(); }
      trail.style.strokeDashoffset = len;
      var TAIL = 64;
      var comet = el('path', { 'class': 'comet', d: path, stroke: color }, gTrail);
      comet.style.strokeDasharray = TAIL + ' ' + (len + TAIL);
      comet.style.strokeDashoffset = TAIL;
      var pk = el('g', {}, gTop);
      el('circle', { r: 20, fill: halo(color) }, pk);
      el('ellipse', { cx: 0, cy: 17, rx: 8, ry: 4, fill: '#0A2A5E', 'fill-opacity': 0.18 }, pk);
      el('circle', { r: 6.5, fill: color }, pk);
      el('circle', { cx: -2, cy: -2.2, r: 2.4, fill: '#fff', 'fill-opacity': 0.85 }, pk);
      var dur = Math.max(450, L / (o.speed || 210) * 1000);
      return tween(dur, function (p) {
        var dd = L * p, acc = 0, j = 0;
        while (j < segs.length - 1 && dd > acc + segs[j]) { acc += segs[j]; j++; }
        var t = segs[j] === 0 ? 0 : (dd - acc) / segs[j];
        var gf = a[j][0] + (a[j + 1][0] - a[j][0]) * t, gl = a[j][1] + (a[j + 1][1] - a[j][1]) * t;
        var s = Q(gf, gl, 18);
        pk.setAttribute('transform', 'translate(' + r1(s[0]) + ' ' + r1(s[1]) + ')');
        trail.style.strokeDashoffset = len * (1 - p);
        comet.style.strokeDashoffset = TAIL - dd;
      }, inOut).then(function () { pk.remove(); comet.remove(); });
    }

    /* ---------- HUD (the HTML around the picture) ---------- */
    var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
    var steps = Array.prototype.slice.call(document.querySelectorAll('#steps li'));
    var stageText = document.getElementById('stageText');
    var pp = document.getElementById('pp');
    var curText = '';

    function setChip(key) { chips.forEach(function (c) { c.classList.toggle('on', c.getAttribute('data-s') === key); }); }
    var wrap = document.getElementById('isoWrap');
    /* on a phone the picture is wider than the screen: glide to where the action is */
    function pan(i) {
      if (!wrap || wrap.scrollWidth <= wrap.clientWidth + 4) return;
      var fx = [0.3, 0.46, 0.64, 0.6][i];
      wrap.scrollTo({ left: Math.max(0, fx * wrap.scrollWidth - wrap.clientWidth / 2), behavior: fast ? 'auto' : 'smooth' });
    }
    function setStage(i, s) {
      pan(i);
      steps.forEach(function (li, n) { li.classList.toggle('on', n === i); li.classList.toggle('done', n < i); });
      var tx = s.t[i];
      if (tx === curText) return;
      curText = tx;
      if (fast) { stageText.textContent = tx; return; }
      stageText.classList.add('fade');
      setTimeout(function () { stageText.textContent = tx; stageText.classList.remove('fade'); }, 200);
    }

    /* ---------- one scenario ---------- */
    async function play(s, tok) {
      var alive = function () { return tok === runTok; };
      var W = function (ms) { return fast ? Promise.resolve() : tween(ms); };
      reset(); setChip(s.key);
      var red = !!s.red;

      /* 1 signal */
      setStage(0, s);
      nodeOn('m' + s.m, mLab[s.m], { red: red });
      ping(nodes['m' + s.m].f, nodes['m' + s.m].l, red ? RED : BLUE);
      await W(380); if (!alive()) return;
      await sendRoute(rM(s.m), { red: red, speed: 190 }); if (!alive()) return;
      await W(120); if (!alive()) return;

      /* 2 decide */
      setStage(1, s);
      clearPills();
      svg.classList.add('decide'); if (red) svg.classList.add('red');
      ping(0, 0, '#6FA6FF', T + 0.5);
      await W(420); if (!alive()) return;
      if (red) { ping(0, 0, RED, T + 0.5); }
      for (var i = 0; i < 3; i++) {
        layers[i].classList.add('on'); if (red) layers[i].classList.add('red');
        if (i === 2) { cap.classList.add('on'); if (red) cap.classList.add('red'); }
        await W(460); if (!alive()) return;
      }
      var pd = Q(0, 0, 150);
      pill('dec', s.dec, 126, pd[1] - 12, { red: red });
      if (red) pill('alert', 'Alert leadership', 126, pd[1] + 28, { red: true });
      await W(850); if (!alive()) return;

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
      phoneBub.style.fill = red ? RED : CHC[lastC];
      nodeOn('cust', s.out, { red: red, below: true });
      ping(UF, UL, red ? RED : CHC[lastC]);
      if (s.ful) {
        await W(400); if (!alive()) return;
        clearPills();
        nodeOn('ful', s.fulText, { below: true });
        ping(XF, UL, BLUE);
        await sendRoute(rF, { speed: 150 }); if (!alive()) return;
      }
      await W(400); if (!alive()) return;

      /* 4 remember */
      setStage(3, s);
      clearPills();
      await sendRoute(rW(s.ful ? XF : UF), { red: red, speed: 340 }); if (!alive()) return;
      svg.classList.add('wrote');
      ping(0, 0, red ? RED : BLUE, T + 0.5);
      pill('mem', 'Saved to Customer 360', -150, 34);
      steps.forEach(function (li) { li.classList.add('done'); li.classList.remove('on'); });
      steps[3].classList.remove('done'); steps[3].classList.add('on');
      await W(1900);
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
      if (pp) {
        pp.setAttribute('aria-label', paused ? 'Play animation' : 'Pause animation');
        pp.innerHTML = paused
          ? '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><path d="M3.5 1.8L12 7L3.5 12.2Z" fill="currentColor"/></svg>'
          : '<svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1.5" width="3.4" height="11" rx="1" fill="currentColor"/><rect x="8.6" y="1.5" width="3.4" height="11" rx="1" fill="currentColor"/></svg>';
      }
      svg.classList.toggle('still', paused);
      if (paused) { if (svg.pauseAnimations) svg.pauseAnimations(); } else if (svg.unpauseAnimations) svg.unpauseAnimations();
    }
    if (pp) { pp.addEventListener('click', function () { paused = !paused; syncPause(); }); if (reduce) pp.style.display = 'none'; }
    syncPause();

    if ('IntersectionObserver' in window && stageEl) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; }, { threshold: 0.1 }).observe(stageEl);
    }

    var go = function () { if (dead) return; if (reduce) showFinal(0); else loop(0); };
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(go); else go();

    window.__vrm = { choose: choose, count: SC.length };
    return function () { dead = true; runTok++; cancelAnimationFrame(raf); };
  }
})();
