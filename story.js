/* Story: one customer, thirteen months, eight moments. Each step has its own animated illustration. */
(function () {
  'use strict';
  var $ = VRM.$, $$ = VRM.$$, ic = VRM.ic, esc = VRM.esc, CH = VRM.CH, ICONS = VRM.icons;
  var NAVY = '#0A2F6E', BLUE = '#0B5CC4', RED = '#E31E24', INK = '#0B1426', MUTED = '#68758E';

  /* ---------------- svg helpers (640 x 360 scene) ---------------- */
  function T(x, y, txt, o) {
    o = o || {};
    return '<text x="' + x + '" y="' + y + '" font-size="' + (o.s || 10) + '" fill="' + (o.c || INK) + '" font-weight="' + (o.w || 500) + '" text-anchor="' + (o.a || 'start') + '"' + (o.cls ? ' class="' + o.cls + '"' : '') + (o.d !== undefined ? ' style="--d:' + o.d + 's"' : '') + '>' + esc(txt) + '</text>';
  }
  function I(name, x, y, size, col, w) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (size / 24) + ')" fill="none" stroke="' + col + '" stroke-width="' + (w || 1.9) + '" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[name] || '') + '</g>';
  }
  function grp(cls, d, inner, extra) { return '<g class="' + cls + '" style="--d:' + d + 's"' + (extra || '') + '>' + inner + '</g>'; }
  function badge(x, y, r, col, icon, d) {
    return grp('a-pop', d, '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + col + '"/>' + I(icon, x - r * 0.52, y - r * 0.52, r * 1.04, '#fff', 2));
  }
  function pill(x, y, txt, col, tint, d, o) {
    o = o || {}; var w = Math.round(txt.length * (o.cw || 5.6) + 16);
    return grp('a-in', d, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="19" rx="9.5" fill="' + tint + '"/>' + T(x + w / 2, y + 12.6, txt, { s: 9.2, c: col, w: 600, a: 'middle' }));
  }
  function hub() {
    return '<g transform="translate(96 200)"><circle class="a-ring" r="46" fill="none" stroke="' + BLUE + '" stroke-width="2"/><circle class="a-ring" r="46" fill="none" stroke="' + BLUE + '" stroke-width="2" style="--d:.9s"/>' +
      '<rect x="-44" y="-44" width="88" height="88" rx="22" fill="' + NAVY + '"/><path d="M-44 -22 L-44 -22 Q-44 -44 -22 -44 L-8 -44 L-44 -8 Z" fill="' + RED + '"/>' +
      '<text y="7" text-anchor="middle" fill="#fff" font-size="21" font-weight="600" letter-spacing="-.4">VRM</text></g>' +
      T(96, 262, 'decides', { s: 9.5, c: MUTED, a: 'middle', w: 500 });
  }
  function avatar(mood) {
    var mouth = { smile: 'M-9 12 Q0 21 9 12', happy: 'M-11 11 Q0 25 11 11 Z', worry: 'M-8 17 Q0 11 8 17', upset: 'M-9 18 Q0 9 9 18' }[mood] || 'M-9 12 Q0 21 9 12';
    var brows = (mood === 'upset') ? '<path d="M-17 -11 L-6 -7 M17 -11 L6 -7" stroke="#1B2B4A" stroke-width="2.4" stroke-linecap="round"/>' :
      (mood === 'worry') ? '<path d="M-17 -8 L-6 -11 M17 -8 L6 -11" stroke="#1B2B4A" stroke-width="2.2" stroke-linecap="round"/>' : '';
    return '<g transform="translate(572 212)"><path d="M-50 86 C-50 44 -28 30 0 30 C28 30 50 44 50 86 Z" fill="' + BLUE + '"/><path d="M-9 30 L0 46 L9 30 Z" fill="#fff"/>' +
      '<rect x="-8" y="16" width="16" height="18" rx="6" fill="#C98F66"/><circle cx="0" cy="-6" r="30" fill="#D9A47E"/>' +
      '<path d="M-31 -4 C-36 -36 -8 -44 8 -40 C28 -36 36 -20 31 -2 C24 -22 6 -26 -31 -4 Z" fill="#1B2B4A"/>' +
      '<circle cx="-11" cy="-3" r="2.5" fill="#1B2B4A"/><circle cx="11" cy="-3" r="2.5" fill="#1B2B4A"/>' + brows +
      '<path d="' + mouth + '" fill="' + (mood === 'happy' ? '#fff' : 'none') + '" stroke="#7A3B2B" stroke-width="2.2" stroke-linecap="round"/></g>' +
      T(572, 330, 'Asha K.', { s: 11, c: INK, w: 600, a: 'middle' }) + T(572, 344, 'policy ••4821', { s: 9, c: MUTED, a: 'middle' });
  }
  var PX = 352, PY = 62, PW = 140, PH = 226;
  function phone(headCol, title, sub, hd, hdCls) {
    return '<g><rect x="' + PX + '" y="' + PY + '" width="' + PW + '" height="' + PH + '" rx="20" fill="#fff" stroke="' + NAVY + '" stroke-width="4"/>' +
      '<rect x="' + (PX + 52) + '" y="' + (PY + 5) + '" width="36" height="5" rx="2.5" fill="' + NAVY + '" opacity=".25"/></g>' +
      head(headCol, title, sub, hd || 0, hdCls || '');
  }
  function head(col, title, sub, d, cls) {
    return grp(cls || 'a-in', d, '<path d="M' + (PX + 3) + ' ' + (PY + 34) + ' L' + (PX + 3) + ' ' + (PY + 22) + ' Q' + (PX + 3) + ' ' + (PY + 12) + ' ' + (PX + 13) + ' ' + (PY + 12) + ' L' + (PX + PW - 13) + ' ' + (PY + 12) + ' Q' + (PX + PW - 3) + ' ' + (PY + 12) + ' ' + (PX + PW - 3) + ' ' + (PY + 22) + ' L' + (PX + PW - 3) + ' ' + (PY + 34) + ' Z" fill="' + col + '"/>' +
      T(PX + 14, PY + 28, title, { s: 10, c: '#fff', w: 600 }) + (sub ? T(PX + PW - 12, PY + 28, sub, { s: 8, c: '#fff', a: 'end', w: 500 }) : ''));
  }
  /* chat bubble: lines are pre-split so they fit */
  function bub(y, lines, d, o) {
    o = o || {}; var s = o.s || 9.6, h = 12 + lines.length * (s * 1.38), right = o.r, w = o.w || 120;
    var x = right ? PX + PW - 8 - w : PX + 8;
    var fill = o.fill || (right ? '#DCF5E4' : '#EEF2F8'), col = o.c || INK;
    var t = lines.map(function (l, i) { return T(x + 8, y + 13 + i * s * 1.38, l, { s: s, c: col, w: o.w2 || 500 }); }).join('');
    return grp(o.cls || 'a-in', d, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="9" fill="' + fill + '"/>' + t) + '';
  }
  function btn(x, y, w, txt, col, d, filled) {
    return grp('a-in', d, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="21" rx="10.5" fill="' + (filled ? col : '#fff') + '" stroke="' + col + '" stroke-width="1.4"/>' + T(x + w / 2, y + 14, txt, { s: 9.4, c: filled ? '#fff' : col, w: 600, a: 'middle' }));
  }
  function line(x1, y1, x2, y2, col, d, o) {
    o = o || {}; var mx = (x1 + x2) / 2, p = o.straight ? 'M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 : 'M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2;
    var dot = VRM.reduced ? '' : '<circle r="4.2" fill="' + col + '" opacity="0"><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.1;.85;1" dur="1.3s" begin="' + (d + 0.5) + 's" fill="freeze"/><animateMotion dur="1.3s" begin="' + (d + 0.5) + 's" path="' + p + '" fill="freeze" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .2 1"/></circle>';
    return '<path d="' + p + '" pathLength="1" fill="none" stroke="' + col + '" stroke-width="2.4" stroke-linecap="round" opacity=".85" class="a-draw" style="--d:' + d + 's"/>' + dot;
  }
  function card(x, y, w, h, d, inner, o) {
    o = o || {};
    return grp('a-in', d, '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="' + (o.stroke || '#D3DCEB') + '" stroke-width="1.2" filter="url(#sh)"/>' + inner);
  }
  function toggle(x, y, d, from, to, tgl) {
    /* tgl: second at which the switch flips; from/to: 'on'|'off' */
    var on = '#1FAF5A', off = RED, a = from === 'on' ? on : off, b = to === 'on' ? on : off;
    var x0 = from === 'on' ? 21 : 3, x1 = to === 'on' ? 21 : 3;
    return '<g transform="translate(' + x + ' ' + y + ')"><rect width="42" height="24" rx="12" fill="' + a + '"/><rect class="a-fade" width="42" height="24" rx="12" fill="' + b + '" style="--d:' + tgl + 's"/>' +
      '<circle class="a-knob" cx="12" cy="12" r="9" fill="#fff" style="--x0:' + (x0 - 3) + 'px;--x1:' + (x1 - 3) + 'px;--d:' + tgl + 's;transform:translateX(' + (x0 - 3) + 'px)"/></g>';
  }
  function waves(cx, y, d, col) {
    var s = ''; for (var i = 0; i < 13; i++) s += '<rect class="a-wv" x="' + (cx - 45 + i * 7.2) + '" y="' + (y - 14) + '" width="3.4" height="28" rx="1.7" fill="' + col + '" style="--d:' + ((i % 5) * 0.13 + d) + 's"/>';
    return s;
  }
  function confetti(d) {
    var cols = ['#E31E24', '#0B5CC4', '#E39A00', '#1FAF5A', '#7C5CFF', '#D93A8C'], s = '';
    for (var i = 0; i < 16; i++) s += '<rect class="a-fall" x="' + (330 + i * 19) + '" y="-10" width="6" height="9" rx="1.5" fill="' + cols[i % 6] + '" style="--d:' + (d + (i % 7) * 0.22) + 's;--r:' + (i * 47 % 360) + 'deg"/>';
    return s;
  }
  function defs() {
    return '<defs><filter id="sh" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#0A2F6E" flood-opacity=".14"/></filter>' +
      '</defs>';
  }
  function when(txt) {
    var w = txt.length * 6.6 + 22;
    return '<g><rect x="16" y="16" width="' + w + '" height="26" rx="13" fill="' + NAVY + '"/>' + T(16 + w / 2, 33, txt, { s: 11.5, c: '#fff', w: 600, a: 'middle' }) + '</g>';
  }
  function s360(x, y, w, rows, d0, title) {
    var h = 34 + rows.length * 24;
    var inner = I('db', x + 12, y + 10, 16, NAVY, 2) + T(x + 34, y + 22, title || 'Customer 360', { s: 10.5, w: 600, c: NAVY });
    rows.forEach(function (r, i) {
      inner += grp('a-in', d0 + i * 0.4, T(x + 12, y + 47 + i * 24, r[0], { s: 9.2, c: MUTED }) + T(x + w - 12, y + 47 + i * 24, r[1], { s: 9.6, c: r[2] || INK, w: 600, a: 'end' }) +
        '<path d="M' + (x + 12) + ' ' + (y + 53 + i * 24) + ' H' + (x + w - 12) + '" stroke="#E6ECF5" stroke-width="1"/>');
    });
    return card(x, y, w, h, d0 - 0.3, inner);
  }

  /* ---------------- the eight scenes ---------------- */
  var G = CH.wa.color, V = CH.voice.color, E = CH.mail.color, HM = CH.human.color;
  var SC = [
    /* 1 · Day 0 */ function () {
      return when('Day 0') + hub() + avatar('smile') + phone(G, 'HDFC Life', 'WhatsApp', 1.0) +
        card(30, 62, 120, 58, 0.1, I('doc', 42, 76, 18, NAVY, 2) + T(66, 84, 'Policy ••4821', { s: 10, w: 600 }) + T(66, 97, 'issued today', { s: 8.8, c: MUTED }) + grp('a-pop', 0.9, '<circle cx="132" cy="106" r="9" fill="#1FAF5A"/>' + I('tick', 126, 100, 12, '#fff', 3))) +
        line(96, 120, 96, 154, NAVY, 0.5, { straight: 1 }) +
        line(140, 192, PX, 150, G, 1.0) + bub(PY + 46, ['Welcome to', 'HDFC Life, Asha.'], 1.9) +
        grp('a-in', 2.5, '<rect x="' + (PX + 8) + '" y="' + (PY + 94) + '" width="124" height="38" rx="9" fill="#fff" stroke="#D3DCEB"/>' + I('doc', PX + 16, PY + 102, 20, NAVY, 1.8) + T(PX + 42, PY + 117, 'Your policy kit', { s: 9.6, w: 600 }) + T(PX + 42, PY + 128, 'PDF · 1.2 MB', { s: 8, c: MUTED })) +
        line(134, 232, 252, 292, E, 1.4) + badge(266, 296, 17, E, 'mail', 2.1) + T(266, 332, 'Kit by email', { s: 9, c: MUTED, a: 'middle' }) +
        pill(PX + 10, PY + 150, 'No sales pitch', G, CH.wa.tint, 3.1);
    },
    /* 2 · Day 2 */ function () {
      return when('Day 2') + hub() + avatar('smile') + phone(G, 'HDFC Life', 'WhatsApp', 0.2) +
        line(140, 190, PX, 140, G, 0.4) + bub(PY + 44, ['How would you like', 'us to reach you?'], 1.1) +
        btn(PX + 10, PY + 90, 56, 'English', G, 1.8) + btn(PX + 72, PY + 90, 58, 'हिन्दी', G, 1.9) +
        grp('a-pop', 2.6, '<rect x="' + (PX + 72) + '" y="' + (PY + 90) + '" width="58" height="21" rx="10.5" fill="' + G + '"/>' + T(PX + 101, PY + 104, 'हिन्दी', { s: 9.4, c: '#fff', w: 600, a: 'middle' })) +
        bub(PY + 124, ['Hindi, evenings', 'on WhatsApp'], 3.2, { r: 1, w: 96 }) +
        line(PX, 232, 322, 232, BLUE, 3.6) +
        s360(176, 64, 156, [['Language', 'Hindi'], ['Best time', 'Evenings'], ['WhatsApp', 'on', '#14724B'], ['Voice calls', 'on', '#14724B'], ['Email', 'off', '#B3161C']], 4.0);
    },
    /* 3 · Month 5 */ function () {
      var rows = ['Consent on file', 'Not on the register', 'No open complaint', 'Under the weekly cap'], s = '';
      rows.forEach(function (r, i) { s += grp('a-in', 0.5 + i * 0.5, '<circle cx="196" cy="' + (104 + i * 28) + '" r="9" fill="#E3F5EC"/>' + I('tick', 191, 99 + i * 28, 10, '#14724B', 3) + T(212, 108 + i * 28, r, { s: 9.6, w: 500 })); });
      return when('Month 5') + hub() + avatar('happy') +
        line(140, 196, PX, 160, G, 2.4) + card(176, 64, 164, 158, 0.2, T(190, 86, 'Checked first', { s: 10.5, w: 600, c: NAVY })) + s +
        phone(G, 'HDFC Life', 'WhatsApp', 2.3) +
        bub(PY + 46, ['जन्मदिन मुबारक,', 'आशा जी!'], 3.2, { s: 10.4 }) + bub(PY + 94, ['Happy birthday!', 'Stay healthy.'], 3.6, { w: 100 }) +
        grp('a-pop', 4.0, '<rect x="' + (PX + 40) + '" y="' + (PY + 150) + '" width="60" height="36" rx="5" fill="#F5C26B"/><rect x="' + (PX + 40) + '" y="' + (PY + 150) + '" width="60" height="12" rx="5" fill="#E31E24"/><rect x="' + (PX + 68) + '" y="' + (PY + 136) + '" width="4" height="14" fill="#7C5CFF"/><path d="M' + (PX + 70) + ' ' + (PY + 128) + ' q-4 6 0 9 q4 -3 0 -9z" fill="#E39A00"/>') +
        confetti(3.6);
    },
    /* 4 · Month 8 */ function () {
      var miss = '';
      for (var i = 0; i < 3; i++) miss += grp('a-pop', 0.9 + i * 0.8, '<circle cx="' + (PX + 46 + i * 24) + '" cy="' + (PY + 158) + '" r="9" fill="#FDE7E8"/>' + I('cross', PX + 40.5 + i * 24, PY + 152.5, 11, RED, 3));
      return when('Month 8') + hub() + avatar('worry') + phone(V, 'AI voice call', 'Calling', 0.2) +
        grp('a-out', 3.2, line(140, 190, PX, 150, V, 0.3) + '<circle class="a-ring" cx="' + (PX + 70) + '" cy="' + (PY + 92) + '" r="30" fill="none" stroke="' + V + '" stroke-width="2"/><circle class="a-ring" cx="' + (PX + 70) + '" cy="' + (PY + 92) + '" r="30" fill="none" stroke="' + V + '" stroke-width="2" style="--d:.7s"/><circle cx="' + (PX + 70) + '" cy="' + (PY + 92) + '" r="22" fill="' + V + '"/>' + I('phone', PX + 59, PY + 81, 22, '#fff', 2) + T(PX + 70, PY + 138, 'Not answered', { s: 9.4, c: RED, a: 'middle', w: 600 }) + miss) +
        '<g class="a-late" style="--d:3.3s">' + head(G, 'HDFC Life', 'WhatsApp', 3.3, 'a-in') + line(140, 214, PX, 170, G, 3.4) + bub(PY + 46, ['What time suits', 'you best to talk?'], 4.0) + btn(PX + 10, PY + 92, 62, 'Morning', G, 4.5) + btn(PX + 78, PY + 92, 52, 'Evening', G, 4.5) +
        grp('a-pop', 5.2, '<rect x="' + (PX + 78) + '" y="' + (PY + 92) + '" width="52" height="21" rx="10.5" fill="' + G + '"/>' + T(PX + 104, PY + 106, 'Evening', { s: 9.4, c: '#fff', w: 600, a: 'middle' })) + '</g>' +
        grp('a-in', 5.6, card(176, 232, 160, 62, 0, I('clock', 190, 244, 16, NAVY, 2) + T(212, 256, 'Learned', { s: 10, w: 600, c: NAVY }) + T(190, 276, 'Best time: evenings', { s: 9.6 }) + T(190, 288, 'Voice paused for now', { s: 8.8, c: MUTED })));
    },
    /* 5 · Month 10 */ function () {
      return when('Month 10') + hub() + avatar('upset') +
        '<circle class="a-ring" cx="572" cy="206" r="56" fill="none" stroke="' + RED + '" stroke-width="2.5"/><circle class="a-ring" cx="572" cy="206" r="56" fill="none" stroke="' + RED + '" stroke-width="2.5" style="--d:.8s"/>' +
        grp('a-in', 0.2, '<g transform="translate(96 288)"><circle r="14" fill="#F1F3F8" stroke="#C5CEDD"/>' + I('mic', -8, -8, 16, '#9AA7BD', 2) + '<path d="M-12 12 L12 -12" stroke="' + RED + '" stroke-width="2.4" stroke-linecap="round"/></g>' + T(118, 292, 'AI voice held back', { s: 9, c: MUTED })) +
        line(140, 186, 226, 100, HM, 0.6) + badge(246, 96, 19, HM, 'person', 1.2) + T(272, 92, 'Senior desk', { s: 10.5, w: 600 }) + T(272, 105, 'calls in 30 min', { s: 9, c: MUTED }) +
        pill(200, 126, 'Full history attached', HM, CH.human.tint, 1.8) +
        line(140, 214, 226, 290, RED, 1.0) + badge(246, 294, 19, RED, 'bell', 1.6) + T(272, 290, 'Service head', { s: 10.5, w: 600 }) + T(272, 303, 'alerted now', { s: 9, c: MUTED }) +
        phone(G, 'HDFC Life', 'WhatsApp', 2.2) + bub(PY + 46, ['We are sorry, Asha.', 'A senior colleague', 'will call within', '30 minutes.'], 2.8) +
        grp('a-in', 3.5, '<rect x="' + (PX + 8) + '" y="' + (PY + 122) + '" width="124" height="28" rx="9" fill="#FFF2D6"/>' + T(PX + 70, PY + 140, 'Ref SR-4821', { s: 9.8, c: '#8A5A00', w: 600, a: 'middle' })) +
        line(140, 200, PX, 160, G, 2.2);
    },
    /* 6 · Month 12 (a) */ function () {
      var chipV = '<rect x="260" y="188" width="52" height="19" rx="9.5" fill="' + CH.voice.tint + '"/>' + I('mic', 265, 191, 12, V, 2.2) + T(282, 201, 'Voice', { s: 9, c: V, w: 600 });
      var chipW = '<rect x="318" y="188" width="76" height="19" rx="9.5" fill="' + CH.wa.tint + '"/>' + I('chat', 323, 191, 12, G, 2.2) + T(340, 201, 'WhatsApp next', { s: 9, c: '#14724B', w: 600 });
      return when('Month 12') + hub() + avatar('worry') +
        card(30, 62, 142, 70, 0.1, T(44, 82, 'Auto-debit', { s: 11, w: 600 }) + T(44, 96, 'eNACH · ••4821', { s: 9, c: MUTED }) + toggle(44, 104, 0.1, 'on', 'off', 1.0) + T(94, 120, 'switched off', { s: 9, c: RED, w: 600, cls: 'a-late', d: 1.0 })) +
        line(100, 132, 100, 154, RED, 1.5, { straight: 1 }) +
        line(140, 196, 244, 170, BLUE, 2.0) +
        card(248, 62, 252, 232, 2.2, I('cube', 262, 76, 18, NAVY, 2) + T(286, 90, 'Decision engine', { s: 11, w: 600, c: NAVY }) + '<path d="M262 104 H486" stroke="#E6ECF5"/>') +
        grp('a-in', 2.9, T(262, 124, 'WHOM', { s: 8.6, c: '#8CA0C4', w: 600 }) + T(262, 140, 'Asha · consented', { s: 10.4, w: 600 }) + T(262, 154, 'Not contacted this week', { s: 9.2, c: MUTED })) +
        grp('a-in', 3.7, T(262, 184 - 4, 'HOW', { s: 8.6, c: '#8CA0C4', w: 600 }) + chipV + chipW) +
        grp('a-in', 4.5, T(262, 232, 'WHAT', { s: 8.6, c: '#8CA0C4', w: 600 }) + T(262, 248, 'The auto-debit playbook', { s: 10.4, w: 600 }) + T(262, 262, 'In Hindi, in the evening', { s: 9.2, c: MUTED })) +
        grp('a-pop', 5.2, '<rect x="394" y="76" width="92" height="20" rx="10" fill="#E3F5EC"/>' + T(440, 90, 'Within minutes', { s: 9, c: '#14724B', w: 600, a: 'middle' }));
    },
    /* 7 · Month 12 (b) */ function () {
      return when('Month 12') + hub() + avatar('smile') + phone(V, 'AI voice call', 'Hindi', 0.2) +
        grp('a-out', 3.8, line(140, 190, PX, 140, V, 0.3) + waves(PX + 70, PY + 52, 0.4, V) + bub(PY + 74, ['Your auto-debit was', 'switched off. Shall', 'we restore it?'], 1.0) + bub(PY + 138, ['Yes, please.'], 2.2, { r: 1, w: 80 })) +
        line(140, 214, 226, 110, BLUE, 2.6) + badge(246, 106, 19, NAVY, 'wallet', 3.0) + T(272, 102, 'Mandate bot', { s: 10.5, w: 600 }) + T(272, 115, 'paperwork', { s: 9, c: MUTED }) +
        '<g>' + head(G, 'HDFC Life', 'WhatsApp', 3.8, 'a-in') + line(246, 125, PX, 150, G, 3.7) + bub(PY + 46, ['Secure link to', 'restore auto-debit'], 4.3) + btn(PX + 26, PY + 92, 88, 'Approve', G, 4.9, true) +
        grp('a-pop', 5.7, '<circle cx="' + (PX + 70) + '" cy="' + (PY + 154) + '" r="16" fill="#1FAF5A"/>' + I('tick', PX + 60, PY + 144, 20, '#fff', 3) + T(PX + 70, PY + 188, 'Approved', { s: 10, c: '#14724B', w: 600, a: 'middle' })) + '</g>' +
        card(176, 236, 150, 58, 5.2, T(190, 256, 'Auto-debit', { s: 10.5, w: 600 }) + toggle(190, 264, 0, 'off', 'on', 5.6) + T(240, 281, 'back on', { s: 9, c: '#14724B', w: 600, cls: 'a-late', d: 5.6 }));
    },
    /* 8 · Month 13 */ function () {
      var cols = [G, G, G, G, HM, V, V, G], dots = '<path class="a-draw" pathLength="1" d="M150 326 H520" stroke="#C5D3EA" stroke-width="3" stroke-linecap="round" fill="none" style="--d:2.2s"/>';
      cols.forEach(function (c, i) { dots += grp('a-pop', 2.6 + i * 0.18, '<circle cx="' + (150 + i * 52.8) + '" cy="326" r="7" fill="' + c + '" stroke="#fff" stroke-width="2"/>'); });
      return when('Month 13') + hub() + avatar('happy') + phone(G, 'HDFC Life', 'WhatsApp', 0.9) +
        grp('a-flip', 0.2, '<rect x="30" y="62" width="104" height="92" rx="12" fill="#fff" stroke="#D3DCEB" filter="url(#sh)"/><path d="M30 74 Q30 62 42 62 H122 Q134 62 134 74 V86 H30 Z" fill="' + RED + '"/>' + T(82, 80, 'MONTH', { s: 9.5, c: '#fff', w: 600, a: 'middle' }) + T(82, 132, '13', { s: 36, c: NAVY, w: 600, a: 'middle' })) +
        grp('a-pop', 1.4, '<rect x="146" y="92" width="108" height="22" rx="11" fill="#E3F5EC"/>' + I('tick', 154, 96, 14, '#14724B', 3) + T(174, 107, 'Premium paid', { s: 9.6, c: '#14724B', w: 600 })) +
        line(140, 196, PX, 150, G, 1.0) + bub(PY + 46, ['Thank you, Asha.', 'Your policy has', 'renewed on time.'], 1.8) +
        pill(PX + 12, PY + 112, 'Customer 360 updated', NAVY, '#E3EBFA', 3.0) +
        dots + T(335, 350, 'One thread, every moment', { s: 9.6, c: MUTED, a: 'middle', w: 500 }) + confetti(3.2);
    }
  ];

  /* ---------------- the words ---------------- */
  var ST = [
    { when: 'Day 0', title: 'Welcome, not a sales call', ch: 'wa',
      narr: 'Asha\'s policy is issued. VRM sees the event and starts a welcome in the channel she is most likely to read.',
      whom: 'Asha, a new customer with consent on file', how: [['wa', 'mail'], 'WhatsApp first, kit by email'], what: 'The welcome playbook: kit, who to call, how to reach us',
      today: 'A welcome call if the team has capacity, or a bulk email.', vrm: 'A welcome in her channel within minutes, kit attached.', th: 'Policy issued · welcome on WhatsApp' },
    { when: 'Day 2', title: 'Ask once, remember forever', ch: 'wa',
      narr: 'A short WhatsApp asks how she likes to be reached. Her answers go straight into Customer 360.',
      whom: 'Asha, two days in', how: [['wa'], 'Quick-reply buttons, no form'], what: 'Language, best time and channels',
      today: 'Preferences sit in separate systems, or nowhere.', vrm: 'One answer, used by every future agent.', th: 'Prefers Hindi, evenings, WhatsApp' },
    { when: 'Month 5', title: 'A greeting, not a pitch', ch: 'wa',
      narr: 'VRM checks consent, the do-not-disturb register, open complaints and the weekly cap before it sends anything.',
      whom: 'Asha, on her birthday, all checks passed', how: [['wa'], 'WhatsApp, in Hindi'], what: 'A warm greeting with nothing to sell',
      today: 'A bulk SMS to everyone, or nothing at all.', vrm: 'One message in her language, sent at a good time.', th: 'Birthday greeting in Hindi' },
    { when: 'Month 8', title: 'Calls go unanswered. VRM adapts.', ch: 'wa',
      narr: 'Three calls are missed. VRM stops calling, tries WhatsApp, and learns that evenings work.',
      whom: 'Asha, three missed calls', how: [['voice', 'wa'], 'Voice, then WhatsApp'], what: 'Ask for a better time, nothing more',
      today: 'The dialler retries the same number at the same hour.', vrm: 'The channel and the time change, and she is reached.', th: 'Calls missed · reached on WhatsApp' },
    { when: 'Month 10', title: 'A serious complaint reaches a person fast', ch: 'human',
      narr: 'Asha raises a serious complaint. VRM keeps the AI out, gets a senior person to call within 30 minutes and alerts the service head.',
      whom: 'Asha, a long-standing and high-value customer', how: [['human', 'alert', 'wa'], 'Senior desk, leadership alert, WhatsApp note'], what: 'The recovery playbook, with the full history attached',
      today: 'The complaint waits in a queue. Leaders hear late.', vrm: 'The right person has the full story before the call.', th: 'Severe complaint · senior desk and alert' },
    { when: 'Month 12', title: 'The moment a policy starts to lapse', ch: 'voice',
      narr: 'The auto-debit is switched off. That is where lapses begin, and the event reaches VRM within minutes.',
      whom: 'Asha: consented and not contacted this week', how: [['voice', 'wa'], 'Voice first, WhatsApp next'], what: 'The auto-debit playbook, in Hindi, in the evening',
      today: 'Found when the premium fails, a month later.', vrm: 'Caught the same day, while a save is still easy.', th: 'Auto-debit off · playbook starts' },
    { when: 'Month 12', title: 'A two-minute fix', ch: 'voice',
      narr: 'The voice agent calls in the evening, in Hindi. She says yes. VRM hands off to the mandate bot, which sends a secure link. She approves it.',
      whom: 'Asha, on the call', how: [['voice', 'wa'], 'Voice call, then a WhatsApp link'], what: 'Restore the mandate. A fulfilment bot does the paperwork',
      today: 'A person calls, fills a form and sends a link by hand.', vrm: 'Two minutes, no form, and the mandate is back.', th: 'Mandate restored · call and link' },
    { when: 'Month 13', title: 'Renewed, and she feels known', ch: 'wa',
      narr: 'The premium debits on time. Every moment so far sits in one thread that the next agent can read.',
      whom: 'Asha, at the 13th month', how: [['wa'], 'A WhatsApp thank-you'], what: 'Close the loop and write the outcome back',
      today: 'Success depends on which team happened to call.', vrm: 'A customer who feels known, and a policy that stays.', th: 'Renewed · policy kept' }
  ];
  var DUR = 8000;

  VRM.pages.story = {
    nav: 'Story', icon: 'story', title: 'One customer, thirteen months',
    sub: 'Follow Asha through eight moments. Each shows who VRM picks, how it reaches her and what it says.',
    mount: function (el, act) {
      var cur = 0, playing = !VRM.reduced, timer = null, alive = true, started = false;

      act.innerHTML = '<div class="fl-ctl"><button class="icon-btn" id="s-prev" type="button" aria-label="Previous moment">' + ic('prev', 18) + '</button>' +
        '<button class="icon-btn pri" id="s-play" type="button" aria-label="Pause autoplay"></button>' +
        '<button class="icon-btn" id="s-next" type="button" aria-label="Next moment">' + ic('next', 18) + '</button></div>';

      el.innerHTML =
        '<div class="sty">' +
          '<div class="st-tl card" id="s-tl" role="tablist" aria-label="Moments"><div class="st-prog"><i id="s-bar"></i></div><i class="st-line"></i><i class="st-fill" id="s-fill"></i>' +
            ST.map(function (s, i) { return '<button class="stp" role="tab" data-i="' + i + '" type="button"><span class="dot">' + (i + 1) + '</span><b>' + s.when + '</b></button>'; }).join('') + '</div>' +
          '<div class="st-main">' +
            '<div class="st-left"><div class="st-scene card"><svg id="s-svg" class="sc" viewBox="0 0 640 360" role="img" aria-label="Illustration of this moment"></svg></div><p class="st-hint dim">Swipe the picture to see all of it</p>' +
              '<div class="st-vs" id="s-vs"></div></div>' +
            '<div class="st-r" id="s-r"></div>' +
          '</div>' +
          '<div class="st-thread card"><div class="th-h"><b>Customer 360 thread</b><span class="dim">What VRM learns at each moment is written here, and the next agent reads it.</span></div><div class="th-row" id="s-th"></div></div>' +
        '</div>';

      var vs = $('#s-vs', el), svg = $('#s-svg', el), right = $('#s-r', el), thread = $('#s-th', el), fill = $('#s-fill', el), bar = $('#s-bar', el), play = $('#s-play', act);

      function setPlay() {
        play.innerHTML = ic(playing ? 'pause' : 'play', 18);
        play.setAttribute('aria-label', playing ? 'Pause autoplay' : 'Play automatically');
      }
      function chipsFor(list) { return list.map(function (c) { return VRM.chip(c); }).join(''); }
      function show(i, fromAuto) {
        cur = Math.max(0, Math.min(ST.length - 1, i));
        var s = ST[cur];
        svg.innerHTML = defs() + SC[cur]();
        svg.setAttribute('aria-label', s.when + ': ' + s.title);
        if (window.innerWidth <= 900) { var box = svg.parentNode; box.scrollLeft = Math.max(0, svg.getBoundingClientRect().width * 0.62 - box.clientWidth / 2); }
        right.innerHTML =
          '<div class="st-when"><span class="tag">' + s.when + '</span><span class="dim">Moment ' + (cur + 1) + ' of ' + ST.length + '</span></div>' +
          '<h2>' + esc(s.title) + '</h2><p class="st-narr">' + esc(s.narr) + '</p>' +
          '<div class="st-wh">' +
            '<div class="wh"><span class="wh-i">' + ic('users', 17) + '</span><div><small>Whom</small><b>' + esc(s.whom) + '</b></div></div>' +
            '<div class="wh"><span class="wh-i">' + ic('flow', 17) + '</span><div><small>How</small><div class="wh-ch">' + chipsFor(s.how[0]) + '</div><b>' + esc(s.how[1]) + '</b></div></div>' +
            '<div class="wh"><span class="wh-i">' + ic('doc', 17) + '</span><div><small>What</small><b>' + esc(s.what) + '</b></div></div>' +
          '</div>';
        vs.innerHTML = '<div class="vs t"><small>Today</small><p>' + esc(s.today) + '</p></div><div class="vs v"><small>With VRM</small><p>' + esc(s.vrm) + '</p></div>';
        right.classList.remove('swap'); void right.offsetWidth; right.classList.add('swap');
        thread.innerHTML = ST.map(function (x, k) {
          var c = CH[x.ch];
          return '<div class="th-c' + (k < cur ? ' on' : k === cur ? ' on now' : '') + '" style="--c:' + c.color + ';--t:' + c.tint + '"><small>' + x.when + '</small><b>' + esc(x.th) + '</b></div>';
        }).join('');
        $$('.stp', el).forEach(function (b, k) { b.classList.toggle('on', k === cur); b.classList.toggle('done', k < cur); b.setAttribute('aria-selected', k === cur); });
        fill.style.width = (cur / (ST.length - 1) * 87.5) + '%';
        restartBar();
      }
      function restartBar() {
        bar.style.transition = 'none'; bar.style.width = '0%'; void bar.offsetWidth;
        if (playing) { bar.style.transition = 'width ' + DUR + 'ms linear'; bar.style.width = '100%'; }
        clearTimeout(timer);
        if (playing) timer = setTimeout(function () { if (!alive) return; if (cur < ST.length - 1) show(cur + 1, true); else { playing = false; setPlay(); restartBar(); } }, DUR);
      }
      function go(i) { show(i); }
      $('#s-prev', act).addEventListener('click', function () { playing = false; setPlay(); go(cur - 1); });
      $('#s-next', act).addEventListener('click', function () { playing = false; setPlay(); go(cur + 1); });
      play.addEventListener('click', function () {
        if (!playing && cur === ST.length - 1) { playing = true; setPlay(); show(0); return; }
        playing = !playing; setPlay(); restartBar();
      });
      $('#s-tl', el).addEventListener('click', function (e) { var b = e.target.closest('.stp'); if (!b) return; playing = false; setPlay(); go(+b.getAttribute('data-i')); });
      function key(e) {
        if (/INPUT|SELECT|TEXTAREA/.test(e.target.tagName) || e.altKey || e.ctrlKey || e.metaKey) return;
        if (e.key === 'ArrowRight') { playing = false; setPlay(); go(cur + 1); }
        if (e.key === 'ArrowLeft') { playing = false; setPlay(); go(cur - 1); }
      }
      document.addEventListener('keydown', key);
      setPlay(); show(0);
      window.__vrmStory = { go: go, steps: ST.length, pause: function () { playing = false; setPlay(); restartBar(); } };
      return function () { alive = false; clearTimeout(timer); document.removeEventListener('keydown', key); };
    }
  };
})();
