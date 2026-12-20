/* Panels 7 and 8: how it learns and who holds the dial, and the path from VSM to VRM as three boxes. */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc, D = VRM.panelDefs, M = VRM.MOMENTS, FAMS = VRM.FAMS;
  function $$(s, r) { return VRM.$$(s, r); }

  /* =====================================================================
     7. It learns, and people hold the dial
     ===================================================================== */
  var LOOP = [
    ['flow', 'Decide', 'It picks the moment, the channel and the time.'],
    ['db', 'Record', 'What it saw and what it did, in the decision log.'],
    ['flask', 'Compare', 'Against a control group we did not contact.'],
    ['users', 'Review', 'People approve every change before it goes live.']
  ];
  var DIALS = ['Suggest', 'Approve', 'Auto'];
  var DIAL_TXT = [
    'VRM only suggests. A person does the work.',
    'VRM prepares it. A person approves each one.',
    'VRM runs it alone, inside the rules.'
  ];
  var ROWS = [
    { n: 'Premium reminders', v: 2 },
    { n: 'Surrender-value check-in', v: 1 },
    { n: 'Cross-sell offers', v: 0 },
    { n: 'Complaint cases', v: -1 }
  ];
  var OWN = [['shield', 'Compliance', 'decides what is allowed'], ['users', 'The business', 'decides which moments run'], ['cube', 'Data science', 'decides which version is live']];

  D.learn = function (ctx) {
    var html =
      '<header class="pn-h"><span class="pn-k">It learns · people hold the dial</span><button class="pn-rp" type="button" aria-label="Replay this view">' + ic('replay', 13) + 'Replay</button></header>' +
      '<div class="lr">' +
        '<section class="lr-a"><h4>It learns from every outcome</h4>' +
          '<ol class="lp">' + LOOP.map(function (l, i) {
            return '<li data-i="' + i + '"><span class="lp-i">' + ic(l[0], 17) + '</span><div><b>' + l[1] + '</b><span>' + l[2] + '</span></div></li>';
          }).join('') + '</ol>' +
        '</section>' +
        '<section class="lr-b"><h4>People hold the dial</h4>' +
          '<div class="dl-h"><span></span><div class="nl">' + DIALS.map(function (d) { return '<em>' + d + '</em>'; }).join('') + '</div><span></span></div>' +
          '<div id="lrd"></div>' +
          '<ul class="dl-k">' + DIALS.map(function (d, j) { return '<li><b>' + d + '</b>' + DIAL_TXT[j] + '</li>'; }).join('') + '</ul>' +
          '<p class="dl-c" id="lrc">Click a dial to change it. Anyone can pause a moment.</p>' +
        '</section>' +
      '</div>' +
      '<ul class="lr-ow">' + OWN.map(function (o) { return '<li>' + ic(o[0], 15) + '<span><b>' + o[1] + '</b> ' + o[2] + '</span></li>'; }).join('') + '</ul>';
    return {
      html: html,
      start: function (root) {
        var lp = $$('.lp li', root), box = $('#lrd', root), cap = $('#lrc', root);
        var lv = ROWS.map(function (r) { return r.v; }), ps = ROWS.map(function () { return false; });
        function draw() {
          box.innerHTML = ROWS.map(function (r, i) {
            var lk = r.v < 0;
            return '<div class="dl-r' + (lk ? ' lk' : '') + (ps[i] ? ' ps' : '') + '" data-i="' + i + '"><b>' + r.n + '</b>' +
              (lk ? '<div class="lkt">' + ic('lock', 13) + 'People only. Locked by Compliance.</div><span></span>' :
                '<div class="nt">' + DIALS.map(function (d, j) { return '<button type="button" class="n' + (j <= lv[i] ? ' f' : '') + (j === lv[i] ? ' c' : '') + '" data-i="' + i + '" data-j="' + j + '" aria-label="' + r.n + ': ' + d + '"></button>'; }).join('') + '</div>' +
                '<button type="button" class="ks" data-i="' + i + '" aria-pressed="' + ps[i] + '">' + (ps[i] ? 'Paused' : 'Pause') + '</button>') +
              '</div>';
          }).join('');
        }
        draw();
        box.addEventListener('click', function (e) {
          var n = e.target.closest('.n'), k = e.target.closest('.ks');
          if (n) { var i = +n.getAttribute('data-i'), j = +n.getAttribute('data-j'); lv[i] = j; draw(); cap.innerHTML = '<b>' + ROWS[i].n + ' · ' + DIALS[j] + '.</b> ' + DIAL_TXT[j]; }
          else if (k) { var q = +k.getAttribute('data-i'); ps[q] = !ps[q]; draw(); cap.innerHTML = ps[q] ? '<b>' + ROWS[q].n + ' · paused.</b> Nothing goes out until a person switches it back on.' : '<b>' + ROWS[q].n + ' · running again.</b>'; }
        });
        /* the loop lights up one step at a time, once, and then stays lit */
        var pl = VRM.player(ctx, 1, function (k, at) {
          at(0, function () { lp.forEach(function (x) { x.classList.remove('on', 'done'); }); });
          lp.forEach(function (x, i) {
            at(900 + i * 2200, function () { lp.forEach(function (y, j) { y.classList.toggle('on', j === i); y.classList.toggle('done', j < i); }); });
          });
          at(900 + 4 * 2200, function () { lp.forEach(function (y) { y.classList.remove('on'); y.classList.add('done'); }); });
          return 900 + 4 * 2200 + 400;
        }, { hold: 0, rest: true });
        $('.pn-rp', root).addEventListener('click', function () { pl.select(0); });
      }
    };
  };

  /* =====================================================================
     8. The path: VSM, VEM, VRM as three boxes, each with what must be true first and the moments that go live
     ===================================================================== */
  var BX = [
    { t: 1, name: 'Prove one moment',
      need: ['A script for each customer type', '1,000 cases plus a control group', 'Voice and a WhatsApp link live', 'Results written to Customer 360'] },
    { t: 2, name: 'Add the date-driven moments',
      need: ['One contact ledger for every team', 'Fatigue limits, and who goes first', 'A playbook tool the business edits', 'Results routed to the next owner', 'Scripts reviewed by QA and AI Council'] },
    { t: 3, name: 'Add behaviour, and the moments the customer starts',
      need: ['MyAccount and app events, live', 'Customer 360, fresh and scored', 'A decision log, and models that learn', 'Answers from approved product content', 'Autonomy dial, kill switch, an owner'] }
  ];
  var FOUND = [['shield', 'Consent and call tags'], ['link', 'One contact ledger'], ['bolt', 'Trigger data in hours'], ['users', 'A human desk with capacity'], ['flask', 'Control groups']];

  D.bento = function (ctx) {
    var live = 0;
    function chip(m) { return '<span class="cp" data-f="' + m.f + '">' + ic(FAMS[m.f].i, 11) + esc(m.s) + '</span>'; }
    var boxes = BX.map(function (b, k) {
      var own = M.filter(function (m) { return m.t === b.t; }), now = own.filter(function (m) { return !m.fut; }), fut = own.length - now.length;
      live += own.length;
      return '<article class="bx" style="--tc:' + VRM.TIERS[b.t].c + ';--k:' + k + '">' +
        '<header class="bx-h"><div><b class="bx-c">' + VRM.TIERS[b.t].code + '</b><span>' + b.name + '</span></div><div class="bx-n"><b>' + live + '</b><span>' + (live === 1 ? 'moment live' : 'moments live') + '</span></div></header>' +
        '<div class="bx-p"><h5>Must be true first</h5><ul>' + b.need.map(function (n) { return '<li>' + ic('tick', 11) + n + '</li>'; }).join('') + '</ul></div>' +
        '<div class="bx-m"><h5>Goes live · ' + own.length + (own.length === 1 ? ' moment' : ' moments') + '</h5><div class="cps">' + now.map(chip).join('') + (fut ? '<span class="cp fut">' + ic('link', 11) + 'Customer\'s own AI · ' + fut + ', later</span>' : '') + '</div></div>' +
      '</article>';
    }).join('');
    var html =
      '<header class="pn-h"><span class="pn-k">The path · each stage goes live with its own moments</span><span class="pn-n"><i class="sgd"></i>Behaviour signals</span></header>' +
      '<div class="bnt">' + boxes + '</div>' +
      '<div class="bt-f"><h5>Underneath all three</h5><ul>' + FOUND.map(function (f) { return '<li>' + ic(f[0], 14) + '<span>' + f[1] + '</span></li>'; }).join('') + '</ul></div>';
    return { html: html, start: function () {} };
  };
})();
