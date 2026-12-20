/* Panels 4 to 6: inside the brain, after the call, when she asks. */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc, P = VRM.pnx, D = VRM.panelDefs;
  function $$(s, r) { return VRM.$$(s, r); }
  var I = VRM.icons;

  /* =====================================================================
     4. Inside the brain: four questions, in order
     ===================================================================== */
  var CX = 330, Y = [124, 224, 324, 424], A = 112, B = 56, T = 12;
  var GATE = [
    { q: 'Can we?', who: 'Compliance owns it', icon: 'shield' },
    { q: 'Should we?', who: 'Business owns it', icon: 'scale' },
    { q: 'How?', who: 'Learned, within the rules', icon: 'sliders' },
    { q: 'Then what?', who: 'The playbook', icon: 'flow' }
  ];
  /* each scenario: the moment, what each gate says (status, line 1, line 2), and where it ends up */
  var BR = [
    { tab: 'Auto-debit switched off', moment: 'Auto-debit switched off · Asha', end: 'Voice call · 7:10 pm · Hindi', endCh: 'voice',
      g: [['ok', 'Passed. Consent, quiet hours.', 'Touches this week: 1 of 3.'],
          ['ok', 'Priority 1 of 3 moments today.', 'Policy at risk, not yet called.'],
          ['ok', 'Voice call, 7:10 pm, in Hindi.', 'Script for "changed bank".'],
          ['ok', 'If restored: thank her.', 'If not: a link. If upset: a human.']] },
    { tab: 'A cross-sell offer', moment: 'Cross-sell offer · a customer with a complaint open', end: 'Held · nothing is sent', endCh: 'alert',
      g: [['bad', 'Held. A complaint is open.', 'No promotional consent either.'],
          ['skip', 'Not reached.', ''],
          ['skip', 'Not reached.', ''],
          ['bad', 'The offer waits. The desk is told.', 'They can see exactly why.']] },
    { tab: 'Bereavement disclosed', moment: 'Bereavement disclosed · on a call today', end: 'Human specialist · within 2 hours', endCh: 'human',
      g: [['ok', 'Passed, for service only.', 'Every offer and reminder is off.'],
          ['ok', 'Top priority, above all else.', 'Nothing outranks this.'],
          ['human', 'A human specialist, in Hindi.', 'Call back in 2 hours, no script.'],
          ['ok', 'Claims help when they are ready.', 'No nudges unless they ask.']] }
  ];

  function slab(i) {
    var y = Y[i], g = GATE[i], ix = CX, iy = y;
    var top = [[CX, y - B], [CX + A, y], [CX, y + B], [CX - A, y]].map(function (p) { return p.join(','); }).join(' ');
    var lf = [[CX - A, y], [CX, y + B], [CX, y + B + T], [CX - A, y + T]].map(function (p) { return p.join(','); }).join(' ');
    var rt = [[CX, y + B], [CX + A, y], [CX + A, y + T], [CX, y + B + T]].map(function (p) { return p.join(','); }).join(' ');
    var s = 0.6, inn = [[CX, y - B * s], [CX + A * s, y], [CX, y + B * s], [CX - A * s, y]].map(function (p) { return p.join(','); }).join(' ');
    return '<g class="sl" data-i="' + i + '"><ellipse class="sh" cx="' + CX + '" cy="' + (y + T + 14) + '" rx="' + (A * 0.8) + '" ry="12"/>' +
      '<polygon class="fl" points="' + lf + '"/><polygon class="fr" points="' + rt + '"/><polygon class="ft" points="' + top + '"/>' +
      '<polygon class="fi" points="' + inn + '"/>' +
      '<g class="fic" transform="translate(' + (ix - 11) + ' ' + (iy - 14) + ') scale(.92)" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + I[g.icon] + '</g>' +
      '<circle class="fb" cx="' + (CX - A + 30) + '" cy="' + (y + 3) + '" r="9"/><text class="fn" x="' + (CX - A + 30) + '" y="' + (y + 3) + '">' + (i + 1) + '</text></g>';
  }
  function card(i) {
    var y = Y[i], g = GATE[i], x = 470, w = 282, h = 84, top = y - 38;
    return '<g class="gc" data-i="' + i + '"><line class="cn" x1="' + (CX + A) + '" y1="' + (y + 4) + '" x2="' + x + '" y2="' + (y + 4) + '"/>' +
      '<rect class="cr" x="' + x + '" y="' + top + '" width="' + w + '" height="' + h + '" rx="14"/>' +
      '<text class="cq" x="' + (x + 16) + '" y="' + (top + 24) + '">' + g.q + '</text>' +
      '<text class="cw" x="' + (x + w - 16) + '" y="' + (top + 24) + '" text-anchor="end">' + g.who + '</text>' +
      '<text class="cv" x="' + (x + 16) + '" y="' + (top + 47) + '"></text><text class="cl" x="' + (x + 16) + '" y="' + (top + 65) + '"></text></g>';
  }

  D.brain = function (ctx) {
    var svg =
      '<svg class="br" viewBox="0 0 760 540" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Inside the VRM brain: four questions, asked in order for every moment">' +
        '<defs>' +
          '<linearGradient id="brT" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#EEF4FC"/></linearGradient>' +
          '<linearGradient id="brTon" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F2F8FF"/><stop offset="1" stop-color="#CFE2FF"/></linearGradient>' +
          '<linearGradient id="brTbad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF5F5"/><stop offset="1" stop-color="#FFD6D8"/></linearGradient>' +
          '<linearGradient id="brThu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF4F9"/><stop offset="1" stop-color="#F9CFE3"/></linearGradient>' +
          '<linearGradient id="brL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#D8E3F4"/><stop offset="1" stop-color="#CBD9EE"/></linearGradient>' +
          '<linearGradient id="brR" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#C5D4EC"/><stop offset="1" stop-color="#B7C9E4"/></linearGradient>' +
          '<linearGradient id="brC" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#E4ECF8"/><stop offset=".5" stop-color="#F8FBFF"/><stop offset="1" stop-color="#D5E1F3"/></linearGradient>' +
          '<radialGradient id="brK" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#9CC4FF"/><stop offset="1" stop-color="#1E6FE0"/></radialGradient>' +
        '</defs>' +
        /* Customer 360 */
        '<g class="c360" transform="translate(54 ' + Y[1] + ')"><path d="M-27 -26v52a27 10 0 0 0 54 0v-52" fill="url(#brC)" stroke="#C9D7EE"/><ellipse cy="-26" rx="27" ry="10" fill="#fff" stroke="#C9D7EE"/><path d="M-27 -8a27 10 0 0 0 54 0M-27 10a27 10 0 0 0 54 0" fill="none" stroke="#C9D7EE"/>' +
          '<text class="lb" y="52" text-anchor="middle" style="font-size:12px">Customer 360</text><text class="ls" y="67" text-anchor="middle" style="font-size:10px">who she is,</text><text class="ls" y="80" text-anchor="middle" style="font-size:10px">and her history</text></g>' +
        '<path class="bus" d="M80 ' + Y[1] + 'H100V' + Y[0] + 'M100 ' + Y[1] + 'V' + Y[3] + '"/>' +
        Y.map(function (y) { return '<path class="bus tick" d="M100 ' + y + 'H' + (CX - A - 6) + '"/>'; }).join('') +
        '<text class="bl" x="108" y="' + (Y[0] - 40) + '">Every gate reads it</text>' +
        /* the four slabs, drawn bottom first so the upper ones sit in front */
        [3, 2, 1, 0].map(slab).join('') +
        [0, 1, 2, 3].map(card).join('') +
        /* the moment, as a token */
        '<text class="mo" id="brmo" x="' + CX + '" y="22" text-anchor="middle"></text>' +
        '<g class="tk" id="brtk"><circle class="tr" r="17"/><circle class="tc" r="8.5"/></g>' +
        /* where it ends */
        '<g class="end" id="brend" transform="translate(' + CX + ' 500)"><rect class="er" x="-120" y="-17" width="240" height="34" rx="17"/><text class="et" id="bret" text-anchor="middle" y="1"></text></g>' +
        '<g class="lgb" id="brlg"><rect x="470" y="478" width="282" height="42" rx="14"/><g transform="translate(486 490) scale(.75)" fill="none" stroke="#2E7BEA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + I.doc + '</g><text x="514" y="496">Saved to the decision log:</text><text x="514" y="511">what it saw, which rule, what it did</text></g>' +
      '</svg>';
    var html =
      '<header class="pn-h"><span class="pn-k">Inside the brain · four questions, always in this order</span></header>' +
      '<div class="sh-tabs sm" role="tablist">' + BR.map(function (b, k) { return '<button type="button" class="sh-t" data-k="' + k + '"><b>' + b.tab + '</b><i></i></button>'; }).join('') + '</div>' +
      '<div class="br-wrap">' + svg + '</div>' +
      '<ol class="br-m" aria-hidden="true">' + GATE.map(function (g, i) { return '<li class="g" data-s=""><span class="g-n">' + (i + 1) + '</span><div><b>' + g.q + ' <em>' + g.who + '</em></b><p class="m1"></p><p class="m2"></p></div></li>'; }).join('') + '</ol>';
    return {
      html: html,
      start: function (root) {
        var ml = $$('.br-m .g', root);
        var tabs = $$('.sh-t', root), sl = $$('.sl', root), cd = $$('.gc', root), tk = $('#brtk', root), mo = $('#brmo', root), end = $('#brend', root), et = $('#bret', root), lg = $('#brlg', root);
        function at(el, x, y) { el.style.transform = 'translate(' + x + 'px,' + y + 'px)'; }
        function setCard(i, g) {
          var c = cd[i], st = g[0];
          c.setAttribute('data-s', st);
          var v = $('.cv', c), l = $('.cl', c);
          v.textContent = g[1]; l.textContent = g[2] || '';
          c.classList.add('on');
          var m = ml[i]; m.classList.add('on'); m.setAttribute('data-s', st); $('.m1', m).textContent = g[1]; $('.m2', m).textContent = g[2] || '';
        }
        var pl = VRM.player(ctx, BR.length, function (k, a) {
          var s = BR[k], blocked = s.g[0][0] === 'bad', len = blocked ? 6200 : 10400;
          a(0, function () {
            tabs.forEach(function (t, i) { t.classList.toggle('on', i === k); if (i === k) { t.style.setProperty('--dur', (len / 1000) + 's'); var b = t.lastChild; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; } });
            sl.forEach(function (x) { x.classList.remove('on', 'bad', 'hu', 'cur'); });
            cd.forEach(function (c) { c.classList.remove('on'); c.removeAttribute('data-s'); $('.cv', c).textContent = ''; $('.cl', c).textContent = ''; });
            ml.forEach(function (m) { m.classList.remove('on'); m.removeAttribute('data-s'); $('.m1', m).textContent = ''; $('.m2', m).textContent = ''; });
            tk.classList.remove('bad', 'hu', 'show'); tk.style.transition = 'none'; at(tk, CX, 54); void tk.getBoundingClientRect(); tk.style.transition = '';
            end.classList.remove('on'); end.setAttribute('data-c', ''); lg.classList.remove('on');
            mo.textContent = s.moment; mo.classList.remove('on');
          });
          a(250, function () { mo.classList.add('on'); tk.classList.add('show'); });
          for (var i = 0; i < 4; i++) (function (i) {
            var t0 = 800 + i * 1900, g = s.g[i], st = g[0];
            if (blocked && i > 0) return;
            a(t0, function () { at(tk, CX, Y[i] - 10); });
            a(t0 + 650, function () {
              sl.forEach(function (x) { x.classList.remove('cur'); });
              sl[i].classList.add('on', 'cur'); if (st === 'bad') { sl[i].classList.add('bad'); tk.classList.add('bad'); } if (st === 'human') { sl[i].classList.add('hu'); tk.classList.add('hu'); }
              setCard(i, g);
            });
          })(i);
          if (blocked) {
            a(1900, function () { setCard(1, s.g[1]); });
            a(2200, function () { setCard(2, s.g[2]); });
            a(2700, function () { at(tk, CX, Y[3] - 10); sl[3].classList.add('bad'); });
            a(3300, function () { sl.forEach(function (x) { x.classList.remove('cur'); }); sl[3].classList.add('cur'); setCard(3, s.g[3]); });
            a(4300, function () { tk.classList.remove('show'); end.setAttribute('data-c', s.endCh); et.textContent = s.end; end.classList.add('on'); lg.classList.add('on'); });
            return len;
          }
          a(8300, function () { at(tk, CX, 478); });
          a(8900, function () { tk.classList.remove('show'); end.setAttribute('data-c', s.endCh); et.textContent = s.end; end.classList.add('on'); lg.classList.add('on'); });
          return len;
        }, { hold: 0 });
        tabs.forEach(function (t) { t.addEventListener('click', function () { pl.select(+t.getAttribute('data-k')); }); });
      }
    };
  };

  /* =====================================================================
     5. After the call: the result becomes the next move
     ===================================================================== */
  var LANES = ['Close and learn', 'Business team', 'Servicing request', 'Senior desk and leaders'];
  var AF = [
    { tab: 'Changed bank', disp: 'New bank account · link sent', sent: 'Positive', said: '"I changed my bank account."', len: '2:14', lane: 2,
      owner: 'Servicing · mandate change', icon: 'doc', sla: 'Within 2 days',
      pack: ['Who she is, and why we called', 'What she said: changed bank', 'Already done: WhatsApp link sent', 'Prefilled: the mandate form', 'Do not call again before day 3'],
      agent: 'An agent can fill the form, then write back.' },
    { tab: 'Wants to stop', disp: 'Wants to stop paying · cost', sent: 'Worried', said: '"Money is tight this year."', len: '3:40', lane: 1,
      owner: 'Retention desk · senior caller', icon: 'users', sla: 'Call back in 4 hours',
      pack: ['Her whole timeline on one screen', 'Her reason, in her own words', 'The options she may be offered', 'What the bot already said', 'Her goal on file: her daughter\'s education'],
      agent: 'An agent can prepare options and a script.' },
    { tab: 'Complaint', disp: 'Complaint · felt mis-sold', sent: 'Angry', said: '"Nobody explained this to me."', len: '1:52', lane: 3, red: 1,
      owner: 'Grievance desk and leadership', icon: 'alert', sla: 'Within 1 hour',
      pack: ['Her exact words, with the recording', 'The sale conversation and papers', 'Every message sent since', 'Nothing promised by the bot', 'Alert sent to the head of servicing'],
      agent: 'Stays with people. An agent only gathers the file.' }
  ];

  D.after = function (ctx) {
    var html =
      '<header class="pn-h"><span class="pn-k">After the call · the result becomes the next move</span></header>' +
      '<div class="sh-tabs sm" role="tablist">' + AF.map(function (b, k) { return '<button type="button" class="sh-t" data-k="' + k + '"><b>' + b.tab + '</b><i></i></button>'; }).join('') + '</div>' +
      '<div class="af" id="af">' +
        '<section class="af-a"><small>The call just ended</small>' +
          '<div class="af-d"><span id="afdisp"></span></div>' +
          '<div class="kv"><span>Length</span><b id="aflen"></b></div>' +
          '<div class="kv"><span>Mood</span><b id="afsent"></b></div>' +
          '<div class="kv"><span>She said</span><b id="afsaid"></b></div>' +
          '<div class="af-w">' + ic('db', 13) + 'Written to Customer 360</div>' +
        '</section>' +
        '<ul class="lanes" id="lanes">' + LANES.map(function (l, i) { return '<li data-l="' + i + '"><i></i>' + l + '</li>'; }).join('') + '</ul>' +
        '<section class="af-c" id="afc"><small>Next owner</small>' +
          '<div class="af-o"><span class="af-oi" id="afoi"></span><div><b id="afown"></b><em id="afsla"></em></div></div>' +
          '<h5>Context packet</h5><ul class="pk" id="afpk"></ul>' +
          '<div class="af-g"><span>Today</span><b>a person does it</b><span>Later</span><b class="gh">' + ic('bot', 13) + '<i id="afag"></i></b></div>' +
        '</section>' +
        '<i class="dot" id="afdot"></i>' +
      '</div>';
    return {
      html: html,
      start: function (root) {
        var tabs = $$('.sh-t', root), lanes = $$('#lanes li', root), af = $('#af', root), a = $('.af-a', root), c = $('#afc', root), dot = $('#afdot', root);
        function rel(el, side) { var r = el.getBoundingClientRect(), b = af.getBoundingClientRect(); return [(side === 'r' ? r.right : r.left) - b.left, r.top + r.height / 2 - b.top]; }
        function mv(p, ms) { dot.style.transition = ms ? 'transform ' + ms + 'ms cubic-bezier(.4,0,.2,1)' : 'none'; dot.style.transform = 'translate(' + (p[0] - 5) + 'px,' + (p[1] - 5) + 'px)'; }
        var pl = VRM.player(ctx, AF.length, function (k, at) {
          var s = AF[k];
          at(0, function () {
            tabs.forEach(function (t, i) { t.classList.toggle('on', i === k); if (i === k) { t.style.setProperty('--dur', '9.6s'); var b = t.lastChild; b.style.animation = 'none'; void b.offsetWidth; b.style.animation = ''; } });
            $('#afdisp', root).textContent = s.disp; $('#aflen', root).textContent = s.len; $('#afsent', root).textContent = s.sent; $('#afsaid', root).textContent = s.said;
            a.classList.remove('on'); c.classList.remove('on', 'red'); lanes.forEach(function (l) { l.classList.remove('on', 'red'); }); dot.classList.remove('on', 'red');
            mv(rel(a, 'r'), 0);
          });
          at(150, function () { a.classList.add('on'); });
          at(1400, function () { dot.classList.add('on'); if (s.red) dot.classList.add('red'); mv(rel(lanes[s.lane], 'l'), 800); });
          at(2300, function () { lanes[s.lane].classList.add('on'); if (s.red) lanes[s.lane].classList.add('red'); });
          at(2700, function () {
            $('#afown', root).textContent = s.owner; $('#afsla', root).textContent = s.sla; $('#afoi', root).innerHTML = ic(s.icon, 18);
            $('#afpk', root).innerHTML = s.pack.map(function (p, i) { return '<li style="--i:' + i + '">' + ic('tick', 12) + p + '</li>'; }).join('');
            $('#afag', root).textContent = s.agent;
            c.classList.add('on'); if (s.red) c.classList.add('red');
            mv(rel(c, 'l'), 700);
          });
          at(3500, function () { dot.classList.remove('on'); });
          return 9600;
        }, { hold: 0 });
        tabs.forEach(function (t) { t.addEventListener('click', function () { pl.select(+t.getAttribute('data-k')); }); });
      }
    };
  };

  /* =====================================================================
     6. When she asks: answer first, then help, then invite
     ===================================================================== */
  var CONV = [
    { at: 400, who: 'her', t: 'When is my next premium due?' },
    { at: 1500, who: 'bot', t: '12 January, ₹12,500. Want a nudge a week before?' },
    { at: 4300, who: 'her', t: 'Can I add some cover for my daughter?' },
    { at: 5800, who: 'bot', t: 'Yes, that is possible. A short check shows what would suit. Shall an advisor call you tomorrow at 7 pm?', btn: 'Yes, call me' },
    { at: 8000, who: 'her', t: 'Yes, call me' },
    { at: 8900, who: 'bot', t: 'Booked for tomorrow, 7 pm. Your policy will be open on their screen.' },
    { at: 11000, who: 'her', t: 'My friends keep asking me about insurance.' },
    { at: 12400, who: 'bot', t: 'That is lovely to hear. Many customers help friends and family as HDFC Life advisors. Want a short note on how it works?', btn: 'Send me the note' },
    { at: 14600, who: 'her', t: 'Send me the note' },
    { at: 15500, who: 'bot', t: 'Sent. It is there whenever you want it. No rush.' }
  ];
  var THINK = [
    { at: 800, n: 'Ask 1', tag: 'A service question', rows: [['Reads', 'Her policy record'], ['Checks', 'Nothing to sell here'], ['Does', 'Answers in one line']], out: 'Answered' },
    { at: 4700, n: 'Ask 2', tag: 'A product question', rows: [['Reads', 'Product guide, and her goal on file'], ['Checks', 'Consent, no complaint, last offer 140 days ago'], ['Does', 'Offers a needs check, with her yes']], out: 'Offer made, with consent' },
    { at: 11400, n: 'Ask 3', tag: 'A signal she may fit', rows: [['Reads', 'Five years with us, two referrals'], ['Checks', 'Only after her question, at most once in 90 days'], ['Does', 'Invites her to become an advisor']], out: 'Invited, with consent' }
  ];
  D.inbound = function (ctx) {
    var html =
      '<header class="pn-h"><span class="pn-k">When she asks · she can ask anything</span><span class="pn-n">WhatsApp or a phone call, the same brain</span></header>' +
      '<div class="ib">' +
        '<div class="sh-dev wa ib-p"><div class="dv-bar"><span class="dv-av">' + ic('chat', 15) + '</span><span class="dv-t"><b>HDFC Life</b><small>Asha is asking</small></span></div><div class="dv-body" id="ibb"></div></div>' +
        '<div class="ib-t" id="ibt">' + THINK.map(function (t, i) {
          return '<section class="ib-c" data-i="' + i + '"><h5><b>' + t.n + '</b>' + t.tag + '</h5>' + t.rows.map(function (r) { return '<div class="kv"><span>' + r[0] + '</span><b>' + r[1] + '</b></div>'; }).join('') +
            '<p class="ib-o">' + ic(i === 0 ? 'tick' : i === 1 ? 'gift' : 'users', 13) + t.out + '</p></section>';
        }).join('') + '</div>' +
      '</div>';
    return {
      html: html,
      start: function (root) {
        var body = $('#ibb', root), cards = $$('.ib-c', root);
        VRM.player(ctx, 1, function (k, at) {
          at(0, function () { body.innerHTML = ''; cards.forEach(function (c) { c.classList.remove('on'); }); });
          CONV.forEach(function (m) {
            at(m.at, function () {
              var d = document.createElement('div');
              d.className = 'bb ' + m.who; d.innerHTML = '<small>' + (m.who === 'bot' ? 'HDFC Life' : 'Asha') + '</small>' + esc(m.t) + (m.btn ? '<span class="bt">' + esc(m.btn) + '</span>' : '');
              body.appendChild(d); void d.offsetWidth; d.classList.add('in');
              while (body.children.length > 6) body.removeChild(body.firstChild);
            });
          });
          THINK.forEach(function (t, i) { at(t.at, function () { cards[i].classList.add('on'); }); });
          return 17800;
        }, { hold: 800 });
      }
    };
  };
})();
