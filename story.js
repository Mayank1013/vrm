/* Story: nine chapters, one idea each. Copy on the left, one calm animated picture on the right.
   Every picture is drawn here as SVG; motion is CSS (draw, pop, fly) plus a few SMIL travellers. */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc;
  var K = VRM.CH;
  var NAVY = '#0A2F6E', BLUE = '#0B5CC4', INK = '#0F1B33', MUTED = '#5B677D', FAINT = '#8B95A7', LINE = '#DCE5F3';

  /* ---------- tiny SVG helpers ---------- */
  function tx(x, y, size, weight, fill, s, anchor, d, extra) {
    return '<text x="' + x + '" y="' + y + '" font-size="' + size + '" font-weight="' + weight + '" fill="' + fill + '" text-anchor="' + (anchor || 'start') + '"' +
      (d != null ? ' class="fx" style="--d:' + d + 's"' : '') + (extra || '') + '>' + esc(s) + '</text>';
  }
  function at(x, y, inner, cls, d, style) {
    return '<g transform="translate(' + x + ',' + y + ')"><g class="' + (cls || 'fx') + '" style="--d:' + d + 's;' + (style || '') + '">' + inner + '</g></g>';
  }
  function person(s, c) {
    return '<circle cx="0" cy="' + (-s * 0.32) + '" r="' + (s * 0.3) + '" fill="' + c + '"/>' +
      '<path d="M' + (-s * 0.58) + ' ' + (s * 0.6) + 'Q' + (-s * 0.58) + ' ' + (s * 0.06) + ' 0 ' + (s * 0.06) + 'Q' + (s * 0.58) + ' ' + (s * 0.06) + ' ' + (s * 0.58) + ' ' + (s * 0.6) + 'Z" fill="' + c + '"/>';
  }
  function tick(x, y, s, c, d) {
    return '<path class="dr" pathLength="1" style="--d:' + d + 's;--t:.5s" d="M' + (x - s) + ' ' + y + 'l' + (s * 0.7) + ' ' + (s * 0.75) + 'l' + (s * 1.3) + ' ' + (-s * 1.5) + '" fill="none" stroke="' + c + '" stroke-width="' + Math.max(2, s * 0.32) + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function curve(x1, y1, x2, y2, col, d, w, dash) {
    var mx = (x1 + x2) / 2;
    return '<path class="dr" pathLength="1" style="--d:' + d + 's;--t:.9s" d="M' + x1 + ' ' + y1 + ' C' + mx + ' ' + y1 + ' ' + mx + ' ' + y2 + ' ' + x2 + ' ' + y2 + '" fill="none" stroke="' + col + '" stroke-width="' + (w || 2) + '" stroke-linecap="round"' + (dash ? ' stroke-dasharray="' + dash + '"' : '') + '/>';
  }
  function hub(cx, cy, r, d) {
    return '<g transform="translate(' + cx + ',' + cy + ')">' +
      '<circle class="ring" r="' + r + '" style="--d:' + (d || 0) + 's"/><circle class="ring" r="' + r + '" style="--d:' + ((d || 0) + 1.6) + 's"/>' +
      '<g class="pop" style="--d:' + (d || 0) + 's"><circle r="' + r + '" fill="' + NAVY + '"/>' +
      '<text y="' + Math.round(r * 0.14) + '" font-size="' + Math.round(r * 0.36) + '" font-weight="600" fill="#fff" text-anchor="middle" letter-spacing="1">VRM</text></g></g>';
  }
  function svg(inner) {
    return '<svg viewBox="0 0 640 480" preserveAspectRatio="xMidYMid meet" role="img" aria-hidden="true">' + inner + '</svg>';
  }

  /* ---------- 1. the idea ---------- */
  function art0() {
    var cx = 320, cy = 240, pts = [], i, a, g = '', up = '', pulses = '';
    [[10, 124, 96, 0.3], [14, 226, 180, 0]].forEach(function (r) {
      for (i = 0; i < r[0]; i++) { a = r[3] + i / r[0] * 6.2832; pts.push([cx + Math.cos(a) * r[1], cy + Math.sin(a) * r[2]]); }
    });
    pts.forEach(function (p, k) {
      g += '<path class="dr" pathLength="1" style="--d:' + (0.2 + k * 0.045).toFixed(2) + 's;--t:.8s" d="M' + cx + ' ' + cy + ' L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '" fill="none" stroke="#C9D7EC" stroke-width="1.3"/>';
      up += at(p[0].toFixed(1), p[1].toFixed(1), '<circle r="15" fill="#fff" stroke="#D3DEEF"/><g transform="translate(0,1)">' + person(13, '#86A0CC') + '</g>', 'pop', (0.5 + k * 0.045).toFixed(2));
    });
    var cols = [K.wa.color, K.voice.color, K.mail.color, K.wa.color, K.sms.color, K.voice.color, K.push.color, K.wa.color, K.mail.color];
    [1, 4, 7, 9, 12, 15, 18, 20, 23].forEach(function (idx, k) {
      var p = pts[idx], b = (2.4 + k * 0.62).toFixed(2);
      pulses += '<circle r="5" fill="' + cols[k] + '" opacity="0"><animateMotion dur="2.8s" begin="' + b + 's" repeatCount="indefinite" path="M' + cx + ' ' + cy + ' L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + '"/>' +
        '<animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.88;1" dur="2.8s" begin="' + b + 's" repeatCount="indefinite"/></circle>';
    });
    return g + up + pulses + hub(cx, cy, 48, 0);
  }

  /* ---------- 2. the problem: in pieces ---------- */
  function art1() {
    var teams = [['Welcome', 'wa', 'WhatsApp', 'Your welcome kit'], ['Renewals', 'sms', 'SMS', 'Premium due soon'], ['Collections', 'voice', 'Missed call', 'We tried to reach you'], ['Service', 'mail', 'Email', 'About your request'], ['Campaigns', 'push', 'Push', 'An offer for you']];
    var s = '', i;
    s += '<g class="fx" style="--d:.1s"><rect x="404" y="34" width="190" height="412" rx="34" fill="#fff" stroke="' + NAVY + '" stroke-width="5"/><rect x="470" y="46" width="58" height="8" rx="4" fill="#E3E9F2"/></g>';
    s += tx(499, 84, 12, 500, FAINT, 'Tuesday, 4:12 pm', 'middle', 0.2);
    teams.forEach(function (t, k) {
      var y = 100 + k * 64, d = 0.5 + k * 0.8, c = K[t[1]].color;
      s += at(30, y + 4, '<rect width="150" height="46" rx="14" fill="#fff" stroke="#D9E3F3"/><circle cx="22" cy="23" r="5" fill="#B7C3D8"/>' + tx(38, 28, 14, 500, INK, t[0]), 'fx', d - 0.3);
      s += curve(180, y + 27, 418, y + 27, c, d, 2, '1 0');
      s += at(418, y, '<rect width="162" height="54" rx="12" fill="#fff" stroke="#E3E9F2"/><rect width="5" height="54" rx="2.5" fill="' + c + '"/>' +
        tx(18, 22, 12.5, 600, INK, t[2]) + tx(18, 40, 12, 400, MUTED, t[3]), 'pop', d + 0.6);
    });
    s += at(579, 34, '<circle r="17" fill="' + K.alert.color + '"/>' + tx(0, 6, 16, 600, '#fff', '5', 'middle'), 'pop', 4.7);
    s += tx(30, 448, 15, 500, MUTED, 'Five teams. One customer. One afternoon.', 'start', 5.0);
    return s;
  }

  /* ---------- 3. one live picture ---------- */
  function art2() {
    var rows = [['Payment', 'eNACH active', -150, 0, K.voice.color], ['Policy', 'Month 5 of 13', 150, 0, null], ['Last call', 'Missed on Tuesday', -150, 0, K.voice.color], ['Language', 'Hindi, evenings', 150, 0, null], ['Consent', 'WhatsApp, Voice', -150, 0, K.wa.color]];
    var s = '<g class="fx" style="--d:.1s"><rect x="150" y="40" width="340" height="396" rx="26" fill="#fff" stroke="#E0E8F4"/></g>';
    s += at(206, 108, '<circle r="30" fill="#EAF1FC"/><g transform="translate(0,2)">' + person(30, '#86A0CC') + '</g>', 'pop', 0.3);
    s += tx(250, 104, 20, 600, INK, 'Asha K.', 'start', 0.5);
    s += tx(250, 126, 12.5, 400, MUTED, 'Policy ••4821 · Term plan', 'start', 0.6);
    s += '<circle cx="438" cy="98" r="4.5" fill="' + K.wa.color + '" class="blink"/>' + tx(428, 102, 11.5, 500, K.wa.color, 'Live', 'end', 0.7);
    s += '<line x1="180" y1="158" x2="460" y2="158" stroke="#EDF1F7"/>';
    rows.forEach(function (r, k) {
      var y = 178 + k * 50, d = 1.0 + k * 0.55;
      s += at(176, y, '<rect width="288" height="38" rx="12" fill="#F3F6FB"/>' + tx(16, 24.5, 12.5, 400, MUTED, r[0]) +
        (r[4] ? '<circle cx="272" cy="19" r="4.5" fill="' + r[4] + '"/>' : '') + tx(256, 24.5, 13, 500, INK, r[1], 'end'), 'fly', d, '--fx:' + r[2] + 'px;--fy:0px');
    });
    s += tx(320, 462, 14, 500, MUTED, 'One picture, updated with every touch.', 'middle', 4.4);
    return s;
  }

  /* ---------- 4. one decision ---------- */
  function art3() {
    var q = [['WHOM', 'Asha, consent on file', null], ['HOW', 'WhatsApp, in Hindi', K.wa.color], ['WHAT', 'Renewal reminder', null], ['WHEN', 'Today, 5 pm', null]];
    var s = '';
    q.forEach(function (r, k) {
      var y = 62 + k * 94, d = 0.2 + k * 0.7;
      s += at(36, y, tx(0, 12, 12, 600, BLUE, r[0], 'start', null, ' letter-spacing="1.5"'), 'fx', d);
      s += at(36, y + 22, '<rect width="252" height="42" rx="21" fill="#fff" stroke="#D9E3F3"/>' + (r[2] ? '<circle cx="24" cy="21" r="5.5" fill="' + r[2] + '"/>' : '') + tx(r[2] ? 40 : 22, 26.5, 14, 500, INK, r[1]), 'fx', d + 0.1);
      s += curve(288, y + 43, 392, 240, '#B9CBE8', d + 0.5, 1.8);
    });
    s += at(392, 100, '<rect width="212" height="280" rx="24" fill="#fff" stroke="' + NAVY + '" stroke-width="2"/>' +
      '<circle cx="106" cy="52" r="24" fill="#E4F5EC"/>' + tick(106, 54, 9, K.wa.color, 3.7) +
      tx(106, 106, 18, 600, INK, 'Cleared to send', 'middle') +
      '<line x1="24" y1="126" x2="188" y2="126" stroke="#EDF1F7"/>' +
      ['Consent on file', 'Inside quiet hours', 'Under the weekly cap'].map(function (c, k) {
        return '<g class="fx" style="--d:' + (4.1 + k * 0.35) + 's"><circle cx="34" cy="' + (158 + k * 38) + '" r="9" fill="#E4F5EC"/>' + tick(34, 159 + k * 38, 3.6, K.wa.color, 4.2 + k * 0.35) + tx(54, 163 + k * 38, 13, 400, MUTED, c) + '</g>';
      }).join(''), 'pop', 3.3);
    return s;
  }

  /* ---------- 5. the specialist ---------- */
  function art4() {
    var ag = [['Welcome', 'first 30 days', 'wa'], ['Auto-debit', 'saves the mandate', 'voice'], ['Renewal', 'due-date nudges', 'mail'], ['Birthday', 'a short greeting', 'push']];
    var s = '', hx = 82, hy = 216;
    ag.forEach(function (a, k) {
      var y = 52 + k * 82, d = 0.4 + k * 0.25;
      s += curve(hx + 44, hy, 214, y + 30, '#C5D3EA', d, 1.8);
      s += at(214, y, '<rect width="196" height="62" rx="16" fill="#fff" stroke="#D9E3F3"/><circle cx="26" cy="31" r="6" fill="' + K[a[2]].color + '"/>' + tx(44, 28, 14.5, 600, INK, a[0]) + tx(44, 46, 12, 400, MUTED, a[1]), 'pop', d + 0.3);
    });
    s += hub(hx, hy, 42, 0);
    s += at(214, 134, '<rect width="196" height="62" rx="16" fill="none" stroke="' + BLUE + '" stroke-width="2.5"/>', 'pop', 2.5);
    s += curve(410, 165, 448, 165, BLUE, 3.0, 2.5);
    s += at(448, 112, '<rect width="162" height="106" rx="18" fill="#fff" stroke="#D9E3F3"/>' + tx(16, 28, 10.5, 600, FAINT, 'FULFILMENT BOT', 'start', null, ' letter-spacing="1"') +
      tx(16, 56, 14.5, 600, INK, 'Mandate link') + tx(16, 76, 14.5, 600, INK, 'sent and tracked') +
      '<circle cx="136" cy="24" r="11" fill="#E4F5EC"/>' + tick(136, 25, 4, K.wa.color, 4.0), 'pop', 3.4);
    s += tx(214, 408, 14, 500, MUTED, 'Each specialist is a trigger and a playbook.', 'start', 4.6);
    return s;
  }

  /* ---------- 6. a person steps in ---------- */
  function art5() {
    var s = '';
    var tiers = [[40, 330, 180, 90, '#E8EDF5', 'AI agent', MUTED], [230, 250, 180, 170, '#D2E0F5', 'Service desk', NAVY], [420, 170, 180, 250, NAVY, 'Senior team', '#fff']];
    tiers.forEach(function (t, k) {
      s += '<g class="grow" style="--d:' + (0.2 + k * 0.35) + 's"><rect x="' + t[0] + '" y="' + t[1] + '" width="' + t[2] + '" height="' + t[3] + '" rx="16" fill="' + t[4] + '"/></g>';
      s += tx(t[0] + 90, t[1] + 34, 15, 600, t[6], t[5], 'middle', 0.9 + k * 0.35);
    });
    s += tx(510, 228, 13, 400, '#C8D6F0', 'and leadership', 'middle', 1.9);
    s += '<g><g opacity="0"><animateMotion dur="3.2s" begin="2.2s" fill="freeze" path="M130 300 L320 220 L510 140"/>' +
      '<set attributeName="opacity" to="1" begin="2.2s" fill="freeze"/>' +
      '<rect x="-74" y="-17" width="148" height="34" rx="10" fill="#fff" stroke="#F3B9BC"/><rect x="-74" y="-17" width="5" height="34" rx="2.5" fill="' + K.alert.color + '"/>' +
      tx(-58, 5, 12.5, 600, INK, 'Severe complaint') + '</g></g>';
    s += at(510, 82, '<circle r="32" fill="#EAF1FC"/><circle class="ring" r="32" style="--d:0s"/><g transform="translate(0,3)">' + person(32, NAVY) + '</g>', 'pop', 5.5);
    s += at(510, 8, '<rect x="-92" width="184" height="30" rx="15" fill="#fff" stroke="#D9E3F3"/>' + tx(0, 20, 12.5, 500, INK, 'Full history on screen', 'middle'), 'fx', 5.9);
    return s;
  }

  /* ---------- 7. the loop ---------- */
  function art6() {
    var cx = 320, cy = 232, r = 124, s = '';
    s += '<circle class="dr" pathLength="1" style="--d:.2s;--t:1.6s" cx="' + cx + '" cy="' + cy + '" r="' + r + '" fill="none" stroke="#CFDBEE" stroke-width="2.5" transform="rotate(-90 ' + cx + ' ' + cy + ')"/>';
    var path = 'M' + cx + ' ' + (cy - r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx + r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy + r) + ' A' + r + ' ' + r + ' 0 0 1 ' + (cx - r) + ' ' + cy + ' A' + r + ' ' + r + ' 0 0 1 ' + cx + ' ' + (cy - r);
    s += '<g opacity="0"><circle r="14" fill="' + BLUE + '" opacity=".18"/><circle r="7" fill="' + BLUE + '"/>' +
      '<animateMotion dur="7s" begin="2.6s" repeatCount="indefinite" path="' + path + '"/>' +
      '<set attributeName="opacity" to="1" begin="2.6s" fill="freeze"/></g>';
    var nodes = [['Decide', 0, -r], ['Act', r, 0], ['Outcome', 0, r], ['Learn', -r, 0]];
    nodes.forEach(function (n, k) {
      s += at(cx + n[1], cy + n[2], '<circle r="42" fill="#fff" stroke="#D3DEEF" stroke-width="1.5"/>' + tx(0, 5, 14, 600, NAVY, n[0], 'middle'), 'pop', 0.8 + k * 0.4);
    });
    s += tx(cx, cy - 6, 15, 600, INK, 'Every touch', 'middle', 2.2) + tx(cx, cy + 16, 15, 600, INK, 'teaches the next', 'middle', 2.3);
    s += at(cx, 440, '<rect x="-130" width="260" height="32" rx="16" fill="#fff" stroke="#D9E3F3"/>' + tx(0, 21, 12.5, 500, MUTED, 'Proven against a control group', 'middle'), 'fx', 3.4);
    return s;
  }

  /* ---------- 8. one year with Asha ---------- */
  function art7() {
    var N = [[100, 'wa', 'Day 0', 'Welcome on WhatsApp,', 'kit attached'], [190, 'wa', 'Month 5', 'Birthday wish,', 'in Hindi'], [280, 'wa', 'Month 8', 'Missed call, reached', 'on WhatsApp instead'],
      [370, 'human', 'Month 10', 'Complaint to a senior', 'desk the same day'], [460, 'voice', 'Month 12', 'Auto-debit off: call,', 'link, restored'], [550, 'navy', 'Month 13', 'Policy renewed', '']];
    var s = '<path class="dr" pathLength="1" style="--d:.2s;--t:3.4s" d="M48 250 L592 250" stroke="#CBD8EC" stroke-width="3" stroke-linecap="round" fill="none"/>';
    N.forEach(function (n, k) {
      var d = 0.5 + k * 0.6, c = n[1] === 'navy' ? NAVY : K[n[1]].color, up = k % 2 === 0, y0 = up ? 196 : 292;
      var last = k === N.length - 1;
      s += at(n[0], 250, '<circle r="' + (last ? 17 : 12) + '" fill="' + c + '"/><circle r="' + (last ? 17 : 12) + '" fill="none" stroke="#fff" stroke-width="3"/>' + (last ? tick(0, 1, 5, '#fff', d + 0.4) : ''), 'pop', d);
      s += tx(n[0], y0, 12.5, 600, c, n[2], 'middle', d + 0.15);
      s += tx(n[0], y0 + 18, 12, 400, INK, n[3], 'middle', d + 0.2);
      if (n[4]) s += tx(n[0], y0 + 34, 12, 400, INK, n[4], 'middle', d + 0.2);
    });
    s += at(550, 250, '<circle class="ring" r="17" style="--d:4s;stroke:' + NAVY + '"/>', 'fx', 4);
    var lg = [['WhatsApp', K.wa.color], ['Voice', K.voice.color], ['A person', K.human.color]];
    var lgx = [205, 306, 374];
    lg.forEach(function (l, k) { s += at(lgx[k], 410, '<circle r="5" fill="' + l[1] + '"/>' + tx(11, 4.5, 12, 400, MUTED, l[0]), 'fx', 4.6 + k * 0.1); });
    return s;
  }

  /* ---------- 9. start small ---------- */
  function art8() {
    var B = [[44, 292, 170, 118, NAVY, '#fff', 'VSM', 'Prove', 'Auto-debit saves', 0.2], [236, 212, 170, 198, '#D2E0F5', NAVY, 'VEM', 'Scale', 'More moments', 0.55], [428, 132, 170, 278, '#E8EEF8', NAVY, 'VRM', 'Orchestrate', 'Every moment', 0.9]];
    var s = '';
    B.forEach(function (b, k) {
      s += '<g class="grow" style="--d:' + b[9] + 's"><rect x="' + b[0] + '" y="' + b[1] + '" width="' + b[2] + '" height="' + b[3] + '" rx="18" fill="' + b[4] + '"' + (k === 2 ? ' stroke="#B7C8E6" stroke-dasharray="6 5" stroke-width="1.6"' : '') + '/></g>';
      s += tx(b[0] + 22, b[1] + 46, 28, 600, b[5], b[6], 'start', b[9] + 0.5);
      s += tx(b[0] + 22, b[1] + 70, 13.5, 500, b[5], b[7], 'start', b[9] + 0.6, ' opacity=".8"');
      s += tx(b[0] + 85, 440, 13, 400, MUTED, b[8], 'middle', b[9] + 0.8);
    });
    s += at(129, 232, '<rect x="-52" width="104" height="30" rx="15" fill="' + BLUE + '"/>' + tx(0, 20, 12.5, 600, '#fff', 'Start here', 'middle') + '<path d="M-6 30 L0 38 L6 30 Z" fill="' + BLUE + '"/>', 'pop', 1.8, '');
    return s;
  }

  var CH = [
    { e: 'The idea', h: 'Imagine one brain behind every customer conversation.', p: 'Every call, WhatsApp and email we send, decided in one place by something that knows the whole customer.', art: art0 },
    { e: 'The problem', h: 'Today, customers hear from us in pieces.', p: 'Welcome, renewals, collections and service each reach out on their own. Nobody sees the whole picture, least of all the customer.', art: art1 },
    { e: 'The picture', h: 'VRM keeps one live picture of every customer.', p: 'Payments, policy, past calls, language and consent come together in one view that updates with every touch.', art: art2 },
    { e: 'The decision', h: 'Then it makes one decision, for one person.', p: 'Whom to reach, how, about what, and when. Always inside the customer\'s consent and our contact limits.', art: art3 },
    { e: 'The specialists', h: 'The right specialist takes it from there.', p: 'Auto-debit, welcome, renewal, birthday: each is a small agent with its own playbook. Fulfilment bots finish the paperwork.', art: art4 },
    { e: 'The people', h: 'And when it matters, a person steps in.', p: 'Severe or high-value cases go straight to a senior desk or to leadership, with the full history already on screen.', art: art5 },
    { e: 'The loop', h: 'Every conversation makes the next one smarter.', p: 'Outcomes flow back into the picture. What works is repeated, and a control group keeps the proof honest.', art: art6 },
    { e: 'The year', h: 'One customer. One year. One relationship.', p: 'From her welcome to her renewal, Asha hears from one voice that remembers. Nothing collides, nothing repeats, nothing falls through.', art: art7 },
    { e: 'The start', h: 'Start small. Prove it. Then let it grow.', p: 'Begin with one pilot: customers whose auto-debit has switched off. Prove the save rate against a control group, then give the brain more moments.', art: art8, cta: true }
  ];

  /* slide 0: the vision. The live isometric scene, with a short picker and the four steps around it. */
  var HERO = { e: 'Intro' };
  function heroArt() {
    return '<div class="hero-copy">' +
        '<p class="sty-e">HDFC Life · Servicing vision</p>' +
        '<h1 class="v-h1">One relationship.<br><em>Every moment<br>that matters.</em></h1>' +
        '<p class="v-lede">VRM is one brain behind every conversation we have with a customer. It decides whom to reach, how, and about what, then hands each moment to the right agent, channel or person.</p>' +
      '</div>' +
      '<div class="iso-wrap" id="isoWrap"><svg id="vrm" role="img" aria-labelledby="vrm-t vrm-d" viewBox="0 0 912 624" preserveAspectRatio="xMidYMid meet"><title id="vrm-t">How VRM works</title><desc id="vrm-d">An isometric picture. A customer moment enters the VRM tower, which decides whom to reach, how and about what. A sub-agent takes the moment, one or more channels reach the customer, and the outcome is saved to Customer 360.</desc></svg></div>' +
      '<div class="hud-bar">' +
        '<div class="hud-steps">' +
          '<ol class="steps" id="steps"><li data-i="0"><span>1</span>Signal</li><li data-i="1"><span>2</span>Decide</li><li data-i="2"><span>3</span>Act</li><li data-i="3"><span>4</span>Remember</li></ol>' +
          '<p class="stage-text" id="stageText">A customer switches off auto-debit at month 13.</p>' +
        '</div>' +
        '<div class="hud-pick"><div class="hud-row"><span class="hud-k">See it run</span><button class="pp" id="pp" type="button" aria-label="Pause animation"></button></div>' +
          '<div class="chips" role="group" aria-label="Choose a customer moment">' +
            '<button class="chip" data-s="debit" type="button">Auto-debit off</button>' +
            '<button class="chip" data-s="policy" type="button">New policy</button>' +
            '<button class="chip" data-s="bday" type="button">Birthday</button>' +
            '<button class="chip" data-s="complaint" type="button">Severe complaint</button>' +
          '</div>' +
        '</div>' +
      '</div>';
  }

  var N = CH.length + 1;

  VRM.pages.story = {
    nav: 'Story', icon: 'story', title: 'Story', noHead: true,
    mount: function (el) {
      var DUR = 9, last = N - 1, i = 0, playing = true, heroOn = false;
      el.innerHTML =
        '<div class="sty" id="sty">' +
          '<div class="sty-copy" id="scopy" aria-live="polite"></div>' +
          '<div class="sty-art" id="sart"></div>' +
          '<div class="sty-nav">' +
            '<button class="icon-btn" id="sprev" type="button" aria-label="Previous">' + ic('prev', 18) + '</button>' +
            '<button class="icon-btn pri" id="splay" type="button" aria-label="Pause"></button>' +
            '<button class="icon-btn" id="snext" type="button" aria-label="Next">' + ic('next', 18) + '<span class="lbl">Start the story</span></button>' +
            '<div class="sty-prog" id="sprog" role="group" aria-label="Slides"></div>' +
            '<span class="sty-cnt" id="scnt"></span>' +
          '</div>' +
        '</div>';
      var root = $('#sty', el), copy = $('#scopy', el), art = $('#sart', el), prog = $('#sprog', el), play = $('#splay', el), cnt = $('#scnt', el);
      prog.innerHTML = [HERO].concat(CH).map(function (c, k) { return '<button type="button" data-i="' + k + '" aria-label="' + (k === 0 ? 'Intro: the vision' : 'Chapter ' + k + ': ' + esc(c.e)) + '"><i></i></button>'; }).join('');
      prog.style.setProperty('--dur', DUR + 's');
      prog.style.gridTemplateColumns = 'repeat(' + N + ',minmax(0,1fr))';

      function setPlay() {
        play.innerHTML = ic(playing ? 'pause' : 'play', 18);
        play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
        root.classList.toggle('paused', !playing);
      }
      function leaveHero() { if (heroOn) { VRM.iso.unmount(); heroOn = false; } }
      function show(n) {
        i = Math.max(0, Math.min(last, n));
        leaveHero();
        root.classList.toggle('hero', i === 0);
        art.classList.toggle('hero-art', i === 0);
        art.id = 'sart';
        if (i === 0) {
          copy.innerHTML = '';
          art.innerHTML = heroArt();
          art.setAttribute('id', 'stage');
          VRM.iso.mount(); heroOn = true;
        } else {
          var c = CH[i - 1];
          copy.innerHTML = '<p class="sty-e">' + String(i).padStart(2, '0') + ' · ' + esc(c.e) + '</p><h2 class="sty-h">' + esc(c.h) + '</h2><p class="sty-p">' + esc(c.p) + '</p>' +
            (c.cta ? '<div class="sty-cta"><a class="btn primary" href="#/flows">See how it works ' + ic('next', 16) + '</a><a class="link" href="#/roadmap">Roadmap and what it takes ' + ic('next', 14) + '</a></div>' : '');
          art.setAttribute('id', 'sart');
          art.style.aspectRatio = '';
          art.innerHTML = svg(c.art()) + '<span class="tag-ill">Illustration</span>';
        }
        Array.prototype.forEach.call(prog.children, function (b, k) {
          b.classList.remove('on', 'hold'); b.classList.toggle('done', k < i);
          if (k === i) { void b.offsetWidth; b.classList.add('on'); if (i === 0) b.classList.add('hold'); }
        });
        cnt.textContent = i === 0 ? 'Intro' : i + ' / ' + CH.length;
        if (i === last && !playing) setPlay();
      }
      function next() { if (i < last) show(i + 1); }
      function prev() { show(i - 1); }
      prog.addEventListener('animationend', function (e) {
        if (e.animationName !== 'sfill') return;
        if (i < last) show(i + 1); else { playing = false; setPlay(); }
      });
      prog.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.getAttribute('data-i')); });
      $('#snext', el).addEventListener('click', next);
      $('#sprev', el).addEventListener('click', prev);
      play.addEventListener('click', function () {
        if (!playing && i === last && prog.children[last].classList.contains('done')) show(0);
        playing = !playing; setPlay();
        if (playing && i === last) show(last);
      });
      function key(e) {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target && e.target.tagName;
        if (/INPUT|SELECT|TEXTAREA/.test(t)) return;
        if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
        else if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
        else if (e.key === ' ' && t !== 'BUTTON' && t !== 'A') { playing = !playing; setPlay(); e.preventDefault(); }
      }
      document.addEventListener('keydown', key);
      setPlay(); show(0);
      window.__vrmStory = { show: show, count: N, state: function () { return { i: i, playing: playing }; } };
      return function () { document.removeEventListener('keydown', key); leaveHero(); delete window.__vrmStory; };
    }
  };
})();
