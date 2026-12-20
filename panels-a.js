/* Panels 1 and 2: the live profile, and every moment on one board.
   Each runs once, slowly, and then rests. Nothing here moves the slide on. */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc, P = VRM.pnx, D = VRM.panelDefs;
  var M = VRM.MOMENTS, FAMS = VRM.FAMS, STAGES = VRM.STAGES;
  function $$(s, r) { return VRM.$$(s, r); }

  /* =====================================================================
     1. Customer 360: one live profile
     ===================================================================== */
  D.c360 = function (ctx) {
    var TL = [
      ['voice', 'Day 1', 'Welcome call', 'Answered. Her goal is noted: her daughter\'s education.'],
      ['wa', 'Month 3', 'Premium reminder', 'Paid the same day.'],
      ['wa', 'Month 6', 'Birthday greeting', 'She wrote back: thank you.']
    ];
    function tli(x, cls, id) {
      var c = VRM.CH[x[0]];
      return '<li class="tl ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + ' style="--c:' + c.color + ';--t:' + c.tint + '"><i class="tl-d">' + VRM.ic(c.icon, 13) + '</i><div><b>' + x[2] + '</b><span>' + x[3] + '</span></div><em>' + x[1] + '</em></li>';
    }
    var html =
      '<header class="pn-h"><span class="pn-k">Customer 360 · one live profile</span><span class="pn-r"><span class="pn-live"><i></i><span id="c3up">Live</span></span><button class="pn-rp" type="button" aria-label="Replay this view">' + ic('replay', 13) + 'Replay</button></span></header>' +
      '<div class="c3">' +
        '<div class="c3-l">' +
          '<div class="c3-id">' + VRM.art.avatar('customer', 58) + '<div><b>Madhuri Dixit</b><span>34 · Mumbai · Hindi and English</span><em class="c3-ph" id="c3ph">Month 12 · Renewal</em></div></div>' +
          '<section class="c3-s"><h4><em class="tg tg-f">Fact</em>From our systems</h4>' +
            '<div class="kv"><span>Plan</span><b>Savings with life cover</b></div>' +
            '<div class="kv"><span>Premium</span><b>₹12,500 every quarter</b></div>' +
            '<div class="kv" id="c3ma"><span>MyAccount</span><b>Last visit 2 months ago</b></div>' +
          '</section>' +
          '<section class="c3-s"><h4><em class="tg tg-s">Said</em>She told us</h4>' +
            '<div class="kv"><span>Best time</span><b>After 7 pm</b></div>' +
            '<div class="kv"><span>Goal</span><b>Her daughter\'s education</b></div>' +
            '<div class="kv"><span>Consent</span><b class="cs">' + ['voice', 'wa', 'sms'].map(function (k) { return '<span class="cs-i" style="--c:' + VRM.CH[k].color + '">' + VRM.ic(VRM.CH[k].icon, 12) + '</span>'; }).join('') + '<span class="cs-i no">' + VRM.ic('mail', 12) + '</span></b></div>' +
          '</section>' +
          '<section class="c3-s"><h4><em class="tg tg-i">Inferred</em>VRM works out</h4>' +
            '<div class="mt"><span>Lapse risk</span><div class="mt-b"><i id="c3r" style="width:14%"></i></div><b id="c3rt">Low</b></div>' +
            '<div class="kv" id="c3nd"><span>Needs</span><b>Nothing yet</b></div>' +
            '<div class="kv"><span>Touches this week</span><b class="pips"><i class="on"></i><i></i><i></i><em>1 of 3 allowed</em></b></div>' +
          '</section>' +
        '</div>' +
        '<div class="c3-r"><h4>Everything that has happened</h4><ol class="tls" id="c3tl">' +
          TL.map(function (x) { return tli(x); }).join('') +
          '<li class="tl ev" id="c3e1"><i class="tl-d">' + ic('vision', 13) + '</i><div><b>Checked her surrender value</b><span>On MyAccount, three times in five days.</span><div class="ev-art">' + VRM.art.portal(250) + '</div></div><em>Month 13</em></li>' +
          tli(['voice', 'Today', 'VRM decides', 'A friendly call at 7:10 pm, in Hindi, from a senior service executive. Not a sales call.'], 'plan', 'c3e2') +
        '</ol></div>' +
      '</div>';

    return {
      html: html,
      start: function (root) {
        var e1 = $('#c3e1', root), e2 = $('#c3e2', root), ma = $('#c3ma b', root), nd = $('#c3nd b', root), r = $('#c3r', root), rt = $('#c3rt', root), up = $('#c3up', root), ph = $('#c3ph', root);
        function flash(el) { el.classList.remove('fl'); void el.offsetWidth; el.classList.add('fl'); }
        var pl = VRM.player(ctx, 1, function (k, at) {
          at(0, function () {
            e1.classList.remove('in'); e2.classList.remove('in');
            ma.textContent = 'Last visit 2 months ago'; ma.classList.remove('bad'); nd.textContent = 'Nothing yet'; nd.classList.remove('bad');
            r.style.width = '14%'; r.classList.remove('hot'); rt.textContent = 'Low'; rt.classList.remove('bad');
            up.textContent = 'Live'; ph.textContent = 'Month 12 · Renewal';
          });
          at(1800, function () { e1.classList.add('in'); up.textContent = 'Updating'; ph.textContent = 'Month 13 · Renewal'; });
          at(3800, function () { ma.textContent = 'Surrender value, 3 times in 5 days'; ma.classList.add('bad'); flash(ma); });
          at(5600, function () { r.style.width = '52%'; r.classList.add('hot'); rt.textContent = 'Rising'; rt.classList.add('bad'); flash(rt); });
          at(6800, function () { nd.textContent = 'Reassurance, not a sale'; nd.classList.add('bad'); flash(nd); });
          at(8200, function () { e2.classList.add('in'); });
          at(10200, function () { up.textContent = 'Updated just now'; });
          return 10600;
        }, { hold: 0, rest: true });
        $('.pn-rp', root).addEventListener('click', function () { pl.select(0); });
      }
    };
  };

  /* =====================================================================
     2. Every moment on one board
     ===================================================================== */
  D.board = function (ctx) {
    var fk = ['policy', 'service', 'signal', 'personal', 'world', 'ask', 'grow', 'ai'], n = 0;
    var DEFAULT = '<b>Each moment is a trigger and a playbook.</b> The dots show the channels it may use. Pick a kind to light it up.';
    function pill(m) {
      var d = (n++ * 46);
      return '<div class="mp" data-f="' + m.f + '" style="--d:' + d + 'ms"><span class="mp-i">' + ic(FAMS[m.f].i, 12) + '</span><span class="mp-n">' + esc(m.s) + '</span><span class="mp-c">' + m.ch.map(P.dot).join('') + '</span></div>';
    }
    var cols = STAGES.map(function (s, i) {
      return '<section class="bd-c"><h5><b>' + (i + 1) + '</b>' + s + '</h5>' + M.filter(function (m) { return m.st === i; }).map(pill).join('') + '</section>';
    }).join('');
    var asks = M.filter(function (m) { return m.f === 'ask'; }), ais = M.filter(function (m) { return m.f === 'ai'; });
    var html =
      '<header class="pn-h"><span class="pn-k">Every moment that matters</span><span class="pn-n">' + M.length + ' moments · 8 stages of a customer\'s life with us</span></header>' +
      '<div class="bd" data-hot="">' +
        '<div class="bd-g">' + cols + '</div>' +
        '<div class="bd-bands">' +
          '<section class="bd-b"><h5>' + ic('chat', 13) + 'The customer starts it, any time</h5><div class="bd-r">' + asks.map(pill).join('') + '</div></section>' +
          '<section class="bd-b fut"><h5>' + ic('link', 13) + 'Customer\'s own AI asks · future</h5><div class="bd-r">' + ais.map(pill).join('') + '</div></section>' +
        '</div>' +
        '<footer class="bd-f"><div class="bd-lg">' + fk.map(function (f) { return '<button type="button" class="lgd" data-f="' + f + '">' + ic(FAMS[f].i, 13) + FAMS[f].n + '</button>'; }).join('') + '</div>' +
          '<p class="bd-cap" id="bdcap">' + DEFAULT + '</p></footer>' +
      '</div>';
    return {
      html: html,
      start: function (root) {
        var bd = $('.bd', root), cap = $('#bdcap', root), lg = $$('.lgd', root), cur = '', touched = false;
        function hot(f) {
          cur = f || '';
          bd.setAttribute('data-hot', cur);
          lg.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-f') === cur); });
          cap.innerHTML = f ? '<b>' + FAMS[f].n + '.</b> ' + FAMS[f].r + '.' : DEFAULT;
        }
        /* once the moments have settled, the behaviour signals light up on their own: they are the point of this slide */
        VRM.player(ctx, 1, function (k, at) {
          at(0, function () { hot(null); });
          at(3600, function () { if (!touched) hot('signal'); });
          return 4000;
        }, { hold: 0, rest: true });
        lg.forEach(function (b) { b.addEventListener('click', function () { touched = true; var f = b.getAttribute('data-f'); hot(f === cur ? null : f); }); });
      }
    };
  };
})();
