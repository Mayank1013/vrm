/* Panels 1 to 3: the live profile, every moment on one board, four moments up close. */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc, P = VRM.pnx, D = VRM.panelDefs;
  var M = VRM.MOMENTS, FAMS = VRM.FAMS, STAGES = VRM.STAGES;
  function $$(s, r) { return VRM.$$(s, r); }
  function later(fn, ms) { return setTimeout(fn, ms); }

  /* =====================================================================
     1. Customer 360: one live profile
     ===================================================================== */
  D.c360 = function (ctx) {
    var TL = [
      ['voice', 'Day 1', 'Welcome call', 'Answered. Her goal is noted: her daughter\'s education.'],
      ['wa', 'Day 3', 'Policy summary', 'Read within forty minutes.'],
      ['wa', 'Month 3', 'Premium reminder', 'Paid the same day.'],
      ['wa', 'Month 6', 'Birthday greeting', 'She wrote back: thank you.']
    ];
    function tli(x, cls, id) {
      var c = VRM.CH[x[0]];
      return '<li class="tl ' + (cls || '') + '"' + (id ? ' id="' + id + '"' : '') + ' style="--c:' + c.color + ';--t:' + c.tint + '"><i class="tl-d">' + VRM.ic(c.icon, 13) + '</i><div><b>' + x[2] + '</b><span>' + x[3] + '</span></div><em>' + x[1] + '</em></li>';
    }
    var html =
      '<header class="pn-h"><span class="pn-k">Customer 360 · one live profile</span><span class="pn-live"><i></i><span id="c3up">Live</span></span></header>' +
      '<div class="c3">' +
        '<div class="c3-l">' +
          '<div class="c3-id">' + P.person(54) + '<div><b>Asha Menon</b><span>34 · Mumbai · Hindi and English</span><em class="c3-ph" id="c3ph">Month 12 · Early life</em></div></div>' +
          '<section class="c3-s"><h4><em class="tg tg-f">Fact</em>From our systems</h4>' +
            '<div class="kv"><span>Plan</span><b>Savings with life cover</b></div>' +
            '<div class="kv"><span>Premium</span><b>₹12,500 every quarter</b></div>' +
            '<div class="kv" id="c3ad"><span>Auto-debit</span><b>On</b></div>' +
          '</section>' +
          '<section class="c3-s"><h4><em class="tg tg-s">Said</em>She told us</h4>' +
            '<div class="kv"><span>Best time</span><b>After 7 pm</b></div>' +
            '<div class="kv"><span>Goal</span><b>Her daughter\'s education</b></div>' +
            '<div class="kv"><span>Consent</span><b class="cs">' + ['voice', 'wa', 'sms'].map(function (k) { return '<span class="cs-i" style="--c:' + VRM.CH[k].color + '">' + VRM.ic(VRM.CH[k].icon, 12) + '</span>'; }).join('') + '<span class="cs-i no">' + VRM.ic('mail', 12) + '</span></b></div>' +
          '</section>' +
          '<section class="c3-s"><h4><em class="tg tg-i">Inferred</em>VRM works out</h4>' +
            '<div class="mt"><span>Lapse risk</span><div class="mt-b"><i id="c3r" style="width:14%"></i></div><b id="c3rt">Low</b></div>' +
            '<div class="kv"><span>Best channel</span><b>WhatsApp, read within the hour</b></div>' +
            '<div class="kv"><span>Touches this week</span><b class="pips"><i class="on"></i><i></i><i></i><em>1 of 3 allowed</em></b></div>' +
          '</section>' +
        '</div>' +
        '<div class="c3-r"><h4>Everything that has happened</h4><ol class="tls" id="c3tl">' +
          TL.map(function (x) { return tli(x); }).join('') +
          '<li class="tl ev" id="c3e1"><i class="tl-d">' + ic('bolt', 13) + '</i><div><b>Auto-debit switched off</b><span>The bank mandate was cancelled.</span></div><em>Month 13</em></li>' +
          tli(['voice', 'Today', 'VRM decides', 'A call at 7:10 pm, in Hindi, after her usual time.'], 'plan', 'c3e2') +
        '</ol></div>' +
      '</div>';

    return {
      html: html,
      start: function (root) {
        var e1 = $('#c3e1', root), e2 = $('#c3e2', root), ad = $('#c3ad b', root), r = $('#c3r', root), rt = $('#c3rt', root), up = $('#c3up', root), ph = $('#c3ph', root);
        function flash(el) { el.classList.remove('fl'); void el.offsetWidth; el.classList.add('fl'); }
        VRM.player(ctx, 1, function (k, at) {
          at(0, function () {
            e1.classList.remove('in'); e2.classList.remove('in');
            ad.textContent = 'On'; ad.classList.remove('bad'); r.style.width = '14%'; r.classList.remove('hot'); rt.textContent = 'Low'; rt.classList.remove('bad');
            up.textContent = 'Live'; ph.textContent = 'Month 12 · Early life';
          });
          at(1300, function () { e1.classList.add('in'); up.textContent = 'Updating'; ph.textContent = 'Month 13 · Early life'; });
          at(2100, function () { ad.textContent = 'Off'; ad.classList.add('bad'); flash(ad); });
          at(2900, function () { r.style.width = '56%'; r.classList.add('hot'); rt.textContent = 'Rising'; rt.classList.add('bad'); flash(rt); });
          at(4000, function () { e2.classList.add('in'); });
          at(4800, function () { up.textContent = 'Updated just now'; });
          return 8200;
        }, { hold: 600 });
      }
    };
  };

  /* =====================================================================
     2. Every moment on one board
     ===================================================================== */
  D.board = function (ctx) {
    var fk = Object.keys(FAMS), n = 0;
    function pill(m) {
      var d = (n++ * 38);
      return '<div class="mp" data-f="' + m.f + '" style="--d:' + d + 'ms"><span class="mp-i">' + ic(FAMS[m.f].i, 12) + '</span><span class="mp-n">' + esc(m.n) + '</span><span class="mp-c">' + m.ch.map(P.dot).join('') + '</span></div>';
    }
    var cols = STAGES.map(function (s, i) {
      return '<section class="bd-c"><h5><b>' + (i + 1) + '</b>' + s + '</h5>' + M.filter(function (m) { return m.st === i; }).map(pill).join('') + '</section>';
    }).join('');
    var asks = M.filter(function (m) { return m.f === 'ask'; }), ais = M.filter(function (m) { return m.f === 'ai'; });
    var html =
      '<header class="pn-h"><span class="pn-k">Every moment that matters</span><span class="pn-n">' + M.length + ' moments · 8 stages of her life with us</span></header>' +
      '<div class="bd" data-hot="">' +
        '<div class="bd-g">' + cols + '</div>' +
        '<div class="bd-bands">' +
          '<section class="bd-b"><h5>' + ic('chat', 13) + 'She starts it, any time</h5><div class="bd-r">' + asks.map(pill).join('') + '</div></section>' +
          '<section class="bd-b fut"><h5>' + ic('link', 13) + 'Her own AI asks · future</h5><div class="bd-r">' + ais.map(pill).join('') + '</div></section>' +
        '</div>' +
        '<footer class="bd-f"><div class="bd-lg">' + fk.map(function (f) { return '<button type="button" class="lgd" data-f="' + f + '">' + ic(FAMS[f].i, 13) + FAMS[f].n + '</button>'; }).join('') + '</div>' +
          '<p class="bd-cap" id="bdcap"><b>Each moment is a trigger and a playbook.</b> The dots show the channels it may use.</p></footer>' +
      '</div>';
    return {
      html: html,
      start: function (root) {
        var bd = $('.bd', root), cap = $('#bdcap', root), lg = $$('.lgd', root);
        function hot(f) {
          bd.setAttribute('data-hot', f || '');
          lg.forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-f') === f); });
          cap.innerHTML = f ? '<b>' + FAMS[f].n + '.</b> ' + FAMS[f].r + '.' : '<b>Each moment is a trigger and a playbook.</b> The dots show the channels it may use.';
        }
        var pl = VRM.player(ctx, 1 + fk.length, function (k, at) {
          at(0, function () { hot(k === 0 ? null : fk[k - 1]); });
          return k === 0 ? 3000 : 2200;
        }, { hold: 0 });
        lg.forEach(function (b) { b.addEventListener('click', function () { pl.select(fk.indexOf(b.getAttribute('data-f')) + 1); }); });
      }
    };
  };

  /* =====================================================================
     3. Four moments, up close
     ===================================================================== */
  var SHOW = [
    { name: 'Auto-debit switched off', meta: 'Early life', tier: 1, dev: 'call', ch: 'voice', title: 'Calling Asha · Hindi',
      gates: ['Call consent on file. After 7 pm, as she asked.', 'Top priority this week: the policy is at risk.', 'Voice call at 7:10 pm, script for "changed bank".', 'Restored: thank her. Open: WhatsApp link. Upset: human desk.'],
      msgs: [['bot', 'VRM', 'Namaste Asha ji, this is HDFC Life. Your auto-debit was switched off. Is everything alright?'], ['her', 'Asha', 'I changed my bank account.'], ['bot', 'VRM', 'No problem. Shall I WhatsApp you a link to set it up on the new one?'], ['her', 'Asha', 'Yes, please send it.']],
      res: 'Link sent · reason saved: changed bank', next: 'Check again in three days' },
    { name: 'Premium due', meta: 'Renewal', tier: 2, dev: 'wa', ch: 'wa', title: 'HDFC Life',
      gates: ['WhatsApp consent on file. No open complaint.', 'Seven days out: normal priority, one message.', 'WhatsApp, because she answers it within the hour.', 'Paid: stop all reminders. Unpaid at D-3: a call.'],
      msgs: [['bot', 'HDFC Life', 'Hi Asha, your premium of ₹12,500 is due on 12 January. Pay in one tap.', 'Pay now'], ['her', 'Asha', 'Paid ✓'], ['bot', 'HDFC Life', 'Thank you, Asha. Your receipt is on its way.']],
      res: 'Paid on day 5 · the D-3 call is cancelled', next: 'No more reminders this cycle' },
    { name: 'Repeated surrender-calculator visits', meta: 'Renewal · a signal', tier: 3, dev: 'wa', ch: 'wa', title: 'HDFC Life',
      gates: ['WhatsApp consent on file. No complaint open.', 'Three visits in five days: a hypothesis, so a light touch.', 'WhatsApp, no sales ask, never opens with "surrender".', 'Yes: advisor call booked. Not now: quiet for 30 days.'],
      msgs: [['bot', 'HDFC Life', 'Hi Asha, if you are weighing your options on the policy, we can walk you through them. No obligation.', 'Yes, walk me through'], ['her', 'Asha', 'Yes, walk me through'], ['bot', 'HDFC Life', 'Great. An advisor will call tomorrow at 7 pm, with your policy already open.']],
      res: 'Advisor call booked, with the full context', next: 'If she had said "not now": silence for 30 days' },
    { name: 'Bereavement disclosed', meta: 'Claims · a person steps in', tier: 3, dev: 'desk', ch: 'human', title: 'Specialist desk',
      gates: ['Every reminder and offer on this policy is switched off.', 'Top of the queue, above everything else.', 'A human specialist, in Hindi, with no script.', 'Claims guidance, when the family is ready.'],
      msgs: [['row', 'New case · call back within 2 hours'], ['row', 'Family told us the policyholder has passed away'], ['row', 'Nominee on file, claim checklist ready'], ['row', 'Do not ask the family to repeat the story']],
      res: 'Specialist assigned, calling by 6:30 pm', next: 'A weekly check-in, only if the family wants it' }
  ];
  var GL = ['Can we?', 'Should we?', 'How?', 'Then what?'];

  D.show = function (ctx) {
    var html =
      '<header class="pn-h"><span class="pn-k">Four moments, up close</span><span class="pn-n">Same brain, four very different answers</span></header>' +
      '<div class="sh-tabs" role="tablist">' + SHOW.map(function (s, k) {
        return '<button type="button" class="sh-t" role="tab" data-k="' + k + '"><b>' + esc(s.name) + '</b><span>' + s.meta + ' · <em class="tr t' + s.tier + '">' + VRM.TIERS[s.tier].code + '</em></span><i></i></button>';
      }).join('') + '</div>' +
      '<div class="sh-main">' +
        '<div class="sh-dev" id="shdev"><div class="dv-bar" id="dvbar"></div><div class="dv-body" id="dvbody"></div></div>' +
        '<div class="sh-r">' +
          '<ol class="sh-gates" id="shg">' + GL.map(function (g, i) { return '<li class="g"><span class="g-n">' + (i + 1) + '</span><div><b>' + g + '</b><p></p></div></li>'; }).join('') + '</ol>' +
          '<div class="sh-res" id="shres"><div><small>Result</small><b id="shr1"></b></div><div><small>Then</small><b id="shr2"></b></div></div>' +
        '</div>' +
      '</div>';
    return {
      html: html,
      start: function (root) {
        var tabs = $$('.sh-t', root), dev = $('#shdev', root), bar = $('#dvbar', root), body = $('#dvbody', root), gs = $$('.g', root), res = $('#shres', root), r1 = $('#shr1', root), r2 = $('#shr2', root);
        function setBar(s) {
          var c = VRM.CH[s.ch];
          dev.className = 'sh-dev ' + s.dev; dev.style.setProperty('--c', c.color); dev.style.setProperty('--t', c.tint);
          if (s.dev === 'call') bar.innerHTML = '<span class="dv-av">' + ic('mic', 15) + '</span><span class="dv-t"><b>' + s.title + '</b><small id="dvtm">0:00</small></span><span class="wv"><i></i><i></i><i></i><i></i><i></i></span>';
          else if (s.dev === 'wa') bar.innerHTML = '<span class="dv-av">' + ic('chat', 15) + '</span><span class="dv-t"><b>' + s.title + '</b><small>Business account · verified</small></span>';
          else bar.innerHTML = '<span class="dv-av">' + ic('person', 15) + '</span><span class="dv-t"><b>' + s.title + '</b><small>Claims team · priority queue</small></span>';
        }
        function addMsg(m, s) {
          var d = document.createElement('div');
          if (m[0] === 'row') { d.className = 'dk'; d.innerHTML = '<i>' + ic('tick', 12) + '</i><span>' + esc(m[1]) + '</span>'; }
          else {
            d.className = 'bb ' + m[0];
            d.innerHTML = '<small>' + esc(m[1]) + '</small>' + esc(m[2]) + (m[3] ? '<span class="bt">' + esc(m[3]) + '</span>' : '');
          }
          body.appendChild(d); void d.offsetWidth; d.classList.add('in');
          while (body.children.length > 5) body.removeChild(body.firstChild);
        }
        var timer = 0;
        var pl = VRM.player(ctx, SHOW.length, function (k, at) {
          var s = SHOW[k];
          at(0, function () {
            tabs.forEach(function (t, i) { t.classList.toggle('on', i === k); if (i === k) { t.style.setProperty('--dur', ((2300 + s.msgs.length * 1500 + 1800) / 1000) + 's'); var b = t.lastChild; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; } });
            setBar(s); body.innerHTML = '';
            gs.forEach(function (g, i) { g.classList.remove('on'); g.lastChild.lastChild.textContent = s.gates[i]; });
            res.classList.remove('on'); r1.textContent = s.res; r2.textContent = s.next;
            clearInterval(timer); var sec = 0, tm = $('#dvtm', root); if (tm) timer = setInterval(function () { if (!ctx.paused()) { sec++; tm.textContent = Math.floor(sec / 60) + ':' + ('0' + (sec % 60)).slice(-2); } }, 1000);
          });
          for (var i = 0; i < 4; i++) (function (i) { at(300 + i * 500, function () { gs[i].classList.add('on'); }); })(i);
          s.msgs.forEach(function (m, j) { at(2300 + j * 1500, function () { addMsg(m, s); }); });
          at(2300 + s.msgs.length * 1500 + 300, function () { res.classList.add('on'); });
          return 2300 + s.msgs.length * 1500 + 1800;
        }, { hold: 0 });
        tabs.forEach(function (t) { t.addEventListener('click', function () { pl.select(+t.getAttribute('data-k')); }); });
        ctx.tls.push({ stop: function () { clearInterval(timer); } });
      }
    };
  };
})();
