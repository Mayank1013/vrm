/* Panels 7 to 9: learning and control, the path from VSM to VRM, the decision. */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc, P = VRM.pnx, D = VRM.panelDefs, M = VRM.MOMENTS;
  function $$(s, r) { return VRM.$$(s, r); }
  var CHX = ['voice', 'wa', 'sms', 'mail'].map(function (k) { return VRM.CH[k].color; }).concat([VRM.CH.human.color]);

  /* =====================================================================
     7. It learns, and people hold the dial
     ===================================================================== */
  var MOM = ['Auto-debit off', 'Premium due', 'Surrender signal', 'Birthday', 'Bereavement'];
  var SEG = ['Answers calls', 'Lives on WhatsApp', 'Rarely reachable', 'Needs a person'];
  var CHN = ['Voice', 'WhatsApp', 'SMS', 'Email', 'Human'];
  /* the default first channel for every moment and customer type: this is the policy grid */
  var DEF = [[1, 1, 1, 4], [1, 1, 2, 4], [1, 1, 3, 4], [1, 1, 2, 1], [4, 4, 4, 4]];
  var FIT = [[.9, .8, .4, .2], [.5, .9, .6, .3], [.2, .9, .2, .5], [.2, .9, .3, .6], [.1, .1, .05, .1]];
  var ALLOW = [[1, 1, 1, 0], [0, 1, 1, 1], [0, 1, 1, 1], [0, 0, 0, 0]];
  var STEPS = [
    { m: 0, s: 2, c: 1, t: 'WhatsApp first, a call after 48 hours. At most two touches in seven days.', loop: 0 },
    { m: 1, s: 0, c: 1, t: 'WhatsApp at D-7. A call only if it is still unpaid at D-3.', loop: 1 },
    { m: 4, s: 1, c: 4, t: 'A human specialist. Every offer and reminder is off.', loop: 1 },
    { m: 0, s: 0, c: 0, t: 'Learned: this group answers a 7 pm call better than a message. The grid changes once the moment owner approves.', loop: 2, learn: 1 }
  ];
  var LOOP = [['Decide', 'every touch'], ['Record', 'what it saw and did'], ['Learn', 'against the control group'], ['Review', 'people approve']];
  var DIALS = ['Suggest', 'Approve', 'Sample', 'Auto'];

  D.learn = function (ctx) {
    var c = 30, ox = 128, oy = 166, nX = 5, nY = 4, nZ = 4, K = 0.866;
    function Q(x, y, z) { return [ox + (x - y) * K * c, oy + (x + y) * 0.5 * c - z * c]; }
    function pt(p) { return p[0].toFixed(1) + ',' + p[1].toFixed(1); }
    function quad(a, cls, attrs) { return '<polygon class="' + cls + '" points="' + a.map(pt).join(' ') + '" ' + (attrs || '') + '/>'; }
    var cells = '';
    var x, y, z;
    for (x = 0; x < nX; x++) for (y = 0; y < nY; y++) cells += quad([Q(x, y, nZ), Q(x + 1, y, nZ), Q(x + 1, y + 1, nZ), Q(x, y + 1, nZ)], 'cl ct', 'data-m="' + x + '" data-s="' + y + '" style="fill:' + CHX[DEF[x][y]] + ';fill-opacity:.62"');
    for (x = 0; x < nX; x++) for (z = 0; z < 4; z++) cells += quad([Q(x, nY, z), Q(x + 1, nY, z), Q(x + 1, nY, z + 1), Q(x, nY, z + 1)], 'cl cf', 'style="fill:' + CHX[z] + ';fill-opacity:' + (0.1 + FIT[x][z] * 0.6).toFixed(2) + '"');
    for (y = 0; y < nY; y++) for (z = 0; z < 4; z++) cells += quad([Q(nX, y, z), Q(nX, y + 1, z), Q(nX, y + 1, z + 1), Q(nX, y, z + 1)], 'cl cr' + (ALLOW[y][z] ? '' : ' no'), 'style="' + (ALLOW[y][z] ? 'fill:' + CHX[z] + ';fill-opacity:.5' : '') + '"');
    function lbl(t, p, rot, dx, dy) { return '<text class="ax" transform="translate(' + (p[0] + dx).toFixed(1) + ' ' + (p[1] + dy).toFixed(1) + ') rotate(' + rot + ')" text-anchor="middle">' + t + '</text>'; }
    var cube =
      '<svg class="cb" viewBox="0 0 300 330" role="img" aria-label="The policy grid: moment, customer type and channel">' +
        '<ellipse cx="' + Q(2.5, 2, 0)[0] + '" cy="' + (Q(2.5, 2, 0)[1] + 22) + '" rx="108" ry="26" fill="#17386F" opacity=".07"/>' +
        '<g id="cbg">' + cells + '</g>' +
        '<g id="cbh"><polygon class="ho" id="hT"/><polygon class="ho" id="hF"/><polygon class="ho" id="hR"/><g id="hC"></g></g>' +
        lbl('Moment', Q(2.5, 4, 0), 30, -8, 20) + lbl('Customer type', Q(5, 2, 0), -30, 10, 20) + lbl('Channel', Q(5, 0, 2), -90, 17, 0) +
      '</svg>';
    var html =
      '<header class="pn-h"><span class="pn-k">It learns · people hold the dial</span></header>' +
      '<div class="lr">' +
        '<div class="lr-l"><div class="lr-rd"><small id="lrk">Policy cell</small><b id="lrn"></b><p id="lrt"></p></div>' + cube +
          '<div class="lr-lg">' + CHN.map(function (n, i) { return '<span><i style="background:' + CHX[i] + '"></i>' + n + '</span>'; }).join('') + '</div></div>' +
        '<div class="lr-r">' +
          '<div class="lr-lp" id="lrl">' + LOOP.map(function (l, i) { return '<div class="lp"><b>' + l[0] + '</b><span>' + l[1] + '</span></div>'; }).join('<i class="ar"></i>') + '</div>' +
          '<div class="lr-dl"><h5>Who decides how much it does alone</h5>' +
            '<div class="dh"><span></span><div class="nl">' + DIALS.map(function (d) { return '<em>' + d + '</em>'; }).join('') + '</div><span></span></div>' +
            '<div id="lrd"></div></div>' +
          '<ul class="lr-ow"><li>' + ic('shield', 14) + '<b>Compliance</b>Can we</li><li>' + ic('users', 14) + '<b>Business</b>Should we, scripts</li><li>' + ic('cube', 14) + '<b>Data science</b>Models, inside the rules</li></ul>' +
        '</div>' +
      '</div>';
    return {
      html: html,
      start: function (root) {
        var lv = [1, 3, 0, -1], paused = [false, false, false, false];
        var dl = $('#lrd', root), lp = $$('.lp', root), cbg = $('#cbg', root);
        function drawDials() {
          dl.innerHTML = MOM.slice(0, 3).concat(['Bereavement']).map(function (n, i) {
            var l = lv[i];
            return '<div class="dr' + (paused[i] ? ' ps' : '') + (l < 0 ? ' lk' : '') + '" data-i="' + i + '"><b>' + n + '</b><div class="nt">' +
              DIALS.map(function (d, j) { return '<button type="button" class="n' + (l >= j ? ' f' : '') + (l === j ? ' c' : '') + '" data-j="' + j + '" aria-label="' + n + ': ' + d + '"' + (l < 0 ? ' disabled' : '') + '></button>'; }).join('') +
              '</div>' + (l < 0 ? '<span class="lkt">' + ic('lock', 12) + 'People only</span>' : '<button type="button" class="ks" aria-pressed="' + paused[i] + '">' + (paused[i] ? 'Paused' : 'Pause') + '</button>') + '</div>';
          }).join('');
        }
        dl.addEventListener('click', function (e) {
          var n = e.target.closest('.n'), k = e.target.closest('.ks'), r = e.target.closest('.dr');
          if (!r) return;
          var i = +r.getAttribute('data-i');
          if (ctx.hold) ctx.hold();
          if (n && !n.disabled) { lv[i] = +n.getAttribute('data-j'); drawDials(); }
          else if (k) { paused[i] = !paused[i]; drawDials(); }
        });
        function setCell(s) {
          var m = s.m, sg = s.s, ch = s.c;
          function poly(id, pts) { $(id, root).setAttribute('points', pts.map(pt).join(' ')); }
          poly('#hT', [Q(m, sg, nZ), Q(m + 1, sg, nZ), Q(m + 1, sg + 1, nZ), Q(m, sg + 1, nZ)]);
          var z = Math.min(3, ch);
          poly('#hF', [Q(m, nY, z), Q(m + 1, nY, z), Q(m + 1, nY, z + 1), Q(m, nY, z + 1)]);
          poly('#hR', [Q(nX, sg, z), Q(nX, sg + 1, z), Q(nX, sg + 1, z + 1), Q(nX, sg, z + 1)]);
          var a = 0.24, b = 0.76, zz = Math.min(3, ch) + 0.5, cx = m + 0.5, cy = sg + 0.5, h = 0.26;
          var top = [Q(cx - h, cy - h, zz + h), Q(cx + h, cy - h, zz + h), Q(cx + h, cy + h, zz + h), Q(cx - h, cy + h, zz + h)];
          var lf = [Q(cx - h, cy + h, zz + h), Q(cx + h, cy + h, zz + h), Q(cx + h, cy + h, zz - h), Q(cx - h, cy + h, zz - h)];
          var rt = [Q(cx + h, cy - h, zz + h), Q(cx + h, cy + h, zz + h), Q(cx + h, cy + h, zz - h), Q(cx + h, cy - h, zz - h)];
          $('#hC', root).innerHTML = quad(lf, 'mc l') + quad(rt, 'mc r') + quad(top, 'mc t');
          $('#lrn', root).innerHTML = MOM[m] + ' <i>×</i> ' + SEG[sg] + ' <i>×</i> ' + CHN[s.learn ? 0 : ch];
        }
        VRM.player(ctx, 1, function (k, at) {
          at(0, function () {
            lv = [1, 3, 0, -1]; drawDials(); lp.forEach(function (x) { x.classList.remove('on'); });
            $$('.ct', cbg).forEach(function (el) { el.style.fill = CHX[DEF[+el.getAttribute('data-m')][+el.getAttribute('data-s')]]; });
            $('#lrk', root).textContent = 'Policy cell'; $('#lrk', root).classList.remove('lrn');
          });
          STEPS.forEach(function (s, i) {
            at(600 + i * 3300, function () {
              setCell(s); $('#lrt', root).textContent = s.t;
              lp.forEach(function (x, j) { x.classList.toggle('on', j === s.loop); });
              if (s.learn) {
                $('#lrk', root).textContent = 'Proposed change'; $('#lrk', root).classList.add('lrn');
                var cell = $('.ct[data-m="0"][data-s="0"]', cbg); if (cell) cell.style.fill = CHX[0];
              }
            });
          });
          at(600 + 3 * 3300 + 1700, function () { $('#lrk', root).textContent = 'Approved by the moment owner'; lp.forEach(function (x, j) { x.classList.toggle('on', j === 3); }); lv[0] = 2; drawDials(); });
          return 600 + 4 * 3300 + 1800;
        }, { hold: 500 });
      }
    };
  };

  /* =====================================================================
     8. The path: VSM, VEM, VRM, with what must be true first
     ===================================================================== */
  var cnt = { 1: 0, 2: 0, 3: 0 };
  M.forEach(function (m) { cnt[m.t]++; });
  var LD = [
    { code: 'VSM', t: 1, name: 'Prove one moment', unlock: 'Auto-debit switched off, from trigger to result.',
      need: ['Cohort types, and a script for each', 'About 1,000 cases with a control group', 'Voice and a WhatsApp link live', 'A short list of call outcomes'] },
    { code: 'VEM', t: 2, name: 'Add the date-driven moments', unlock: 'Welcome, premium due, birthday, maturity. Today\'s bots join in.',
      need: ['Rules for who goes first, and fatigue limits', 'A playbook tool the business can edit', 'One channel layer for voice, WhatsApp, SMS, email', 'Outcomes routed to the next owner', 'Script review by QA and the AI Council'] },
    { code: 'VRM', t: 3, name: 'Every moment, including the ones she starts', unlock: 'Signals, claims, inbound, growth, her own AI.',
      need: ['Customer 360, fresh and scored', 'A decision log and a feature store', 'Models that learn from the control group', 'Answers from approved product content', 'An autonomy dial, kill switches, a council', 'A named owner for every moment'] }
  ];
  var FOUND = [['shield', 'Consent and call classification'], ['link', 'One contact ledger for every team'], ['bolt', 'Trigger data in hours, not days'], ['users', 'A human desk with capacity'], ['flask', 'Success measured against a control group']];

  D.ladder = function (ctx) {
    var order = M.slice().sort(function (a, b) { return a.t - b.t; });
    function dots(upTo) {
      return '<div class="ld-d">' + order.map(function (m, i) { return '<i class="' + (m.t <= upTo ? 'on' : '') + '" style="--c:' + VRM.TIERS[m.t].c + ';--i:' + i + '"></i>'; }).join('') + '</div>';
    }
    var acc = 0;
    var cols = LD.map(function (l, k) {
      acc += cnt[l.t];
      return '<article class="ld-s s' + l.t + '" style="--tc:' + VRM.TIERS[l.t].c + ';--k:' + k + '"><header><b class="ld-c">' + l.code + '</b><span>' + l.name + '</span></header>' +
        '<div class="ld-n"><b>' + acc + '</b><span>of ' + M.length + ' moments live</span></div>' + dots(l.t) +
        '<p class="ld-u">' + l.unlock + '</p><h5>Must be true first</h5><ul>' + l.need.map(function (n) { return '<li>' + ic('tick', 11) + n + '</li>'; }).join('') + '</ul></article>';
    }).join('');
    var html =
      '<header class="pn-h"><span class="pn-k">The path · a stage earns its name by the moments it has live</span></header>' +
      '<div class="ld"><div class="ld-st">' + cols + '</div>' +
        '<div class="ld-f"><h5>Underneath all three</h5><ul>' + FOUND.map(function (f) { return '<li>' + ic(f[0], 15) + f[1] + '</li>'; }).join('') + '</ul></div></div>';
    return { html: html, start: function () {} };
  };

  /* =====================================================================
     9. The decision
     ===================================================================== */
  D.ask = function (ctx) {
    var rows = [
      ['users', 'Scope', 'Customers in month 13 who switched off auto-debit. About 1,000 cases first.'],
      ['flask', 'Proof', 'Save rate against a control group we do not contact.'],
      ['person', 'People', 'A business sponsor, and a business owner for cohorts and scripts.'],
      ['db', 'From technology', 'Fresh mandate events, one contact ledger, call results written to Customer 360.'],
      ['shield', 'From compliance', 'Consent and call-class sign-off before the first call.']
    ];
    var html =
      '<header class="pn-h"><span class="pn-k">The decision</span></header>' +
      '<div class="ak"><h3>Approve one pilot.</h3><ol>' + rows.map(function (r, i) { return '<li style="--i:' + i + '"><span class="ak-i">' + ic(r[0], 18) + '</span><div><b>' + r[1] + '</b><p>' + r[2] + '</p></div></li>'; }).join('') + '</ol>' +
        '<p class="ak-no"><b>Not asking for:</b> a new platform, a full roll-out, or any change to today\'s bots. The pilot reuses the voice bot already live.</p></div>';
    return { html: html, start: function () {} };
  };
})();
