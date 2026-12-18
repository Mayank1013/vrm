/* Playground: change one customer and the rules, see what VRM decides and why.
   A second mode runs the same rules over 1,000 synthetic customers. */
(function () {
  'use strict';
  var $ = VRM.$, $$ = VRM.$$, ic = VRM.ic, esc = VRM.esc, CH = VRM.CH;

  /* ---------------- rules ---------------- */
  var CAP = 3, OPEN = 9, CLOSE = 21;
  var COST = { voice: 12, wa: 2, sms: 0.25, mail: 0.1, push: 0.05, human: 60, alert: 0 };
  var CONSENTABLE = ['voice', 'wa', 'sms', 'mail', 'push'];
  var SWAP = { voice: ['wa', 'sms', 'human'], wa: ['sms', 'push', 'mail'], sms: ['wa', 'push', 'mail'], mail: ['wa', 'push'], push: ['wa', 'sms'], human: ['voice'], alert: [] };

  var HIGH = function (s) { return s.risk === 'high' || s.segment === 'hv' || s.segment === 'senior'; };
  var TR = {
    detag: { name: 'Auto-debit switched off', kind: 'service', critical: true, agent: 'VSM detag',
      ful: ['Mandate bot', 'mandate.register · eNACH'],
      plan: [['voice', 0, 'Call to restore the mandate'], ['wa', 3, 'Send the re-registration link'], ['sms', 24, 'Reminder with a secure link'], ['human', 72, 'Person calls back', HIGH]] },
    welcome: { name: 'New policy issued', kind: 'service', critical: false, agent: 'Welcome',
      ful: ['Service-request bot', 'kit.dispatch · preferences'],
      plan: [['wa', 0, 'Welcome and policy kit'], ['mail', 0, 'Policy kit by email'], ['voice', 48, 'Welcome call if the kit is unread'], ['human', 96, 'Person calls back', HIGH]] },
    renewal: { name: 'Renewal due in 7 days', kind: 'service', critical: true, agent: 'Renewal',
      ful: ['Payment link', 'pay.link · UPI'],
      plan: [['wa', 0, 'Due date and a pay link'], ['sms', 24, 'Reminder with a pay link'], ['voice', 72, 'Call to help them pay'], ['human', 120, 'Person calls back', HIGH]] },
    bday: { name: 'Birthday', kind: 'engagement', critical: false, agent: 'Birthday',
      ful: null,
      plan: [['wa', 0, 'Birthday greeting'], ['mail', 0, 'Greeting card by email'], ['voice', 2, 'Greeting call', function (s) { return s.segment === 'hv'; }]] },
    complaint: { name: 'Severe complaint raised', kind: 'service', critical: true, agent: 'Recovery',
      ful: ['Service-request bot', 'case.open · full history'],
      plan: [['alert', 0, 'Alert the service head', function (s) { return s.segment === 'hv' || s.risk === 'high'; }], ['human', 0, 'Senior desk calls back'], ['wa', 0, 'Acknowledge with a reference']] },
    unreach: { name: 'Three calls unanswered', kind: 'service', critical: false, agent: 'Contactability',
      ful: null,
      plan: [['wa', 0, 'Ask for the best time to talk'], ['sms', 4, 'Ask again by SMS'], ['mail', 24, 'Ask by email'], ['human', 72, 'Person tries a different number']] }
  };
  var TR_ORDER = ['detag', 'welcome', 'renewal', 'bday', 'complaint', 'unreach'];

  function timeBound(ch, kind) { return ch === 'voice' || ch === 'human' || (ch === 'sms' && kind === 'engagement'); }

  /* returns a reason code when the channel may not be used, else null */
  function blocked(s, t, ch) {
    if (CONSENTABLE.indexOf(ch) > -1 && !s.consent[ch]) return 'consent';
    if (t.kind === 'engagement' && s.dnd && (ch === 'voice' || ch === 'sms' || ch === 'human')) return 'dnd';
    if (s.complaint && t.kind === 'engagement') return 'complaint';
    if (s.complaint && ch === 'voice' && s.trigger !== 'complaint') return 'complaint';
    return null;
  }
  var WHY = {
    consent: function (ch) { return 'No ' + CH[ch].short + ' consent'; },
    dnd: function () { return 'On the do-not-disturb register'; },
    complaint: function () { return 'Open complaint'; },
    cap: function () { return 'Weekly cap reached'; }
  };

  function clock(at) {
    var d = Math.floor(at / 1440), m = at % 1440, hh = Math.floor(m / 60), mm = m % 60;
    var lab = d === 0 ? 'Today' : d === 1 ? 'Tomorrow' : 'Day ' + (d + 1);
    return lab + ' ' + (hh < 10 ? '0' : '') + hh + ':' + (mm < 10 ? '0' : '') + mm;
  }

  function decide(s) {
    var t = TR[s.trigger];
    var capState = s.touches >= CAP ? (t.critical ? 'exempt' : t.kind === 'engagement' ? 'skip' : 'defer') : 'ok';
    var steps = [], notes = [];
    t.plan.forEach(function (p) {
      if (p[3] && !p[3](s)) return;
      if (steps.length >= 4) return;
      var ch = p[0], delay = p[1] * 60, why = null, code = null, swapped = null;
      if (capState === 'skip') { code = 'cap'; steps.push({ ch: ch, want: ch, status: 'skip', label: p[2], code: code, why: WHY.cap(), at: null }); return; }
      if (capState === 'defer') delay += 7 * 1440;
      var use = ch;
      if (ch !== 'human' && ch !== 'alert') {
        var b = blocked(s, t, ch);
        if (b) {
          code = b; why = WHY[b](ch);
          var alt = SWAP[ch].filter(function (c) { return !blocked(s, t, c); });
          if (alt.length) { use = alt[0]; swapped = ch; } else use = null;
        }
      } else if (ch === 'human') {
        var bh = blocked(s, t, 'human');
        if (bh) { code = bh; why = WHY[bh](ch); use = null; }
      }
      if (!use) { steps.push({ ch: ch, want: ch, status: 'skip', label: p[2], code: code, why: why, at: null }); return; }
      var at = s.hour * 60 + delay, status = swapped ? 'swap' : 'go', held = false;
      if (timeBound(use, t.kind)) {
        var hr = (at % 1440) / 60, d = Math.floor(at / 1440);
        if (hr < OPEN) { at = d * 1440 + OPEN * 60; held = true; }
        else if (hr >= CLOSE) { at = (d + 1) * 1440 + OPEN * 60; held = true; }
      }
      if (capState === 'defer') { held = true; code = code || 'cap'; }
      steps.push({ ch: use, want: ch, status: status, held: held, label: p[2], code: code, why: why, at: at, cond: steps.length > 0 });
    });
    return { t: t, steps: steps, capState: capState, notes: notes };
  }

  /* ---------------- copy for the phone preview ---------------- */
  var MSG = {
    detag: { en: 'Hi Asha, the auto-debit on your policy ••4821 was switched off. Want to restore it in two minutes?', hi: 'नमस्ते आशा जी, आपकी पॉलिसी ••4821 का ऑटो-डेबिट बंद हो गया है। क्या इसे दो मिनट में फिर चालू कर दें?' },
    welcome: { en: 'Welcome to HDFC Life, Asha. Your policy ••4821 is active. Here is your policy kit.', hi: 'एचडीएफसी लाइफ में आपका स्वागत है, आशा जी। आपकी पॉलिसी ••4821 चालू है। यह रही आपकी पॉलिसी किट।' },
    renewal: { en: 'Hi Asha, your premium is due in 7 days. Pay in one tap and keep your cover going.', hi: 'नमस्ते आशा जी, आपका प्रीमियम 7 दिन में देय है। एक टैप में भरें और कवर जारी रखें।' },
    bday: { en: 'Happy birthday, Asha! Wishing you a healthy year ahead.', hi: 'जन्मदिन मुबारक, आशा जी! आपको स्वस्थ और खुशहाल साल की शुभकामनाएँ।' },
    complaint: { en: 'Hi Asha, we are sorry. A senior colleague will call you within 30 minutes. Your reference is SR-4821.', hi: 'आशा जी, हमें खेद है। हमारे वरिष्ठ सहयोगी 30 मिनट में आपको कॉल करेंगे। आपका संदर्भ SR-4821 है।' },
    unreach: { en: 'Hi Asha, we tried to call you. What time suits you best to talk?', hi: 'नमस्ते आशा जी, हमने आपको कॉल करने की कोशिश की। बात करने के लिए कौन सा समय ठीक रहेगा?' }
  };
  var BTN = {
    detag: { en: ['Restore now', 'Call me later'], hi: ['अभी चालू करें', 'बाद में कॉल करें'] },
    welcome: { en: ['View policy kit'], hi: ['पॉलिसी किट देखें'] },
    renewal: { en: ['Pay now', 'Remind me later'], hi: ['अभी भरें', 'बाद में याद दिलाएँ'] },
    bday: { en: [], hi: [] },
    complaint: { en: ['Talk to someone now'], hi: ['अभी बात करें'] },
    unreach: { en: ['Morning', 'Evening'], hi: ['सुबह', 'शाम'] }
  };

  function phone(step, s) {
    var t = TR[s.trigger], lang = s.lang, c = CH[step.ch], body = MSG[s.trigger][lang], inner = '';
    if (step.ch === 'wa') {
      inner = '<div class="ph-top" style="background:' + c.color + '">' + ic('chat', 15) + '<b>HDFC Life</b><span>business</span></div>' +
        '<div class="ph-body wa"><div class="bub in">' + esc(body) + '<i>' + (step.at !== null ? clock(step.at).split(' ').pop() : '') + '</i></div>' +
        BTN[s.trigger][lang].map(function (b) { return '<div class="qr" style="color:' + c.color + '">' + esc(b) + '</div>'; }).join('') + '</div>';
    } else if (step.ch === 'voice') {
      inner = '<div class="ph-top" style="background:' + c.color + '">' + ic('mic', 15) + '<b>AI voice call</b><span>' + (lang === 'hi' ? 'Hindi' : 'English') + '</span></div>' +
        '<div class="ph-body vc"><div class="wave">' + new Array(15).join('<i></i>') + '</div><div class="bub in">' + esc(body) + '</div><div class="cap">Live captions · the call can hand over to a person at any time</div></div>';
    } else if (step.ch === 'sms') {
      inner = '<div class="ph-top" style="background:' + c.color + '">' + ic('sms', 15) + '<b>HDFCLF</b><span>registered sender</span></div>' +
        '<div class="ph-body sm"><div class="bub in">' + esc(body) + ' [secure link]</div><div class="cap">Registered template · opt-out: reply STOP</div></div>';
    } else if (step.ch === 'mail') {
      inner = '<div class="ph-top" style="background:' + c.color + '">' + ic('mail', 15) + '<b>Email</b><span>care@</span></div>' +
        '<div class="ph-body ml"><b>' + esc(t.name) + '</b><p>' + esc(body) + '</p><div class="cap">Footer carries the unsubscribe link</div></div>';
    } else if (step.ch === 'push') {
      inner = '<div class="ph-top" style="background:' + c.color + '">' + ic('bell', 15) + '<b>App push</b><span>HDFC Life app</span></div>' +
        '<div class="ph-body pu"><div class="note"><b>HDFC Life</b>' + esc(body) + '</div></div>';
    } else if (step.ch === 'human') {
      inner = '<div class="ph-top" style="background:' + c.color + '">' + ic('person', 15) + '<b>Case card</b><span>senior desk</span></div>' +
        '<div class="ph-body hu"><dl><dt>Customer</dt><dd>Asha K. · 12 years</dd><dt>Moment</dt><dd>' + esc(t.name) + '</dd><dt>Goal</dt><dd>' + esc(step.label) + '</dd><dt>Context</dt><dd>Full history attached</dd><dt>Language</dt><dd>' + (lang === 'hi' ? 'Hindi' : 'English') + '</dd></dl></div>';
    } else {
      inner = '<div class="ph-top" style="background:' + c.color + '">' + ic('alert', 15) + '<b>Leadership alert</b><span>to the service head</span></div>' +
        '<div class="ph-body hu"><dl><dt>Why</dt><dd>Severe complaint, ' + (s.segment === 'hv' ? 'high-value customer' : 'high risk') + '</dd><dt>Customer</dt><dd>Asha K. · policy ••4821</dd><dt>Status</dt><dd>Senior desk assigned</dd></dl></div>';
    }
    return '<div class="phn"><div class="phn-in">' + inner + '</div></div>';
  }

  /* ---------------- page ---------------- */
  var PRESETS = [
    { k: 'night', t: 'Night-time trigger', f: { hour: 22 } },
    { k: 'novoice', t: 'Voice consent off', f: { consent: { voice: false } } },
    { k: 'dndbday', t: 'Birthday, on the register', f: { trigger: 'bday', dnd: true } },
    { k: 'cmpl', t: 'Renewal, open complaint', f: { trigger: 'renewal', complaint: true } },
    { k: 'cap', t: 'Birthday, cap reached', f: { trigger: 'bday', touches: 3 } }
  ];
  function base() { return { trigger: 'detag', segment: 'std', lang: 'en', hour: 11, consent: { voice: true, wa: true, sms: true, mail: true, push: false }, dnd: false, complaint: false, touches: 1, risk: 'med' }; }

  VRM.pages.playground = {
    nav: 'Playground', icon: 'sliders', title: 'Playground',
    sub: 'Change the customer or the rules. See what VRM decides, and why.',
    mount: function (el, act) {
      var mode = 'one', s = base(), cfg = { trigger: 'detag', cv: 60, cw: 75, cs: 88, cm: 55, dnd: 18, cmp: 4, cap: 12, night: 15, r: 35, seed: 7 };
      var alive = true;

      act.innerHTML = '<div class="seg" id="pmode" role="group" aria-label="Mode"><button data-m="one" class="on" type="button">One customer</button><button data-m="many" type="button">1,000 customers</button></div>';
      $('#pmode', act).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        mode = b.getAttribute('data-m');
        $$('#pmode button', act).forEach(function (x) { x.classList.toggle('on', x === b); });
        build();
      });

      function trigOptions(v) { return TR_ORDER.map(function (k) { return '<option value="' + k + '"' + (k === v ? ' selected' : '') + '>' + TR[k].name + '</option>'; }).join(''); }
      function segBtns(id, list, cur) { return '<div class="seg sm" id="' + id + '" role="group">' + list.map(function (x) { return '<button type="button" data-v="' + x[0] + '" class="' + (String(cur) === String(x[0]) ? 'on' : '') + '">' + x[1] + '</button>'; }).join('') + '</div>'; }

      function build() {
        if (mode === 'one') buildOne(); else buildMany();
      }

      /* ===================== one customer ===================== */
      function buildOne() {
        el.innerHTML =
          '<div class="pgd">' +
            '<aside class="pg-ctl card">' +
              '<div class="pg-pre"><span class="dim">Try a tricky case</span><div>' + PRESETS.map(function (p) { return '<button type="button" class="pre" data-k="' + p.k + '">' + p.t + '</button>'; }).join('') + '<button type="button" class="pre reset" data-k="reset">Reset</button></div></div>' +
              '<label class="f"><span>Moment that fired</span><select id="p-trig">' + trigOptions(s.trigger) + '</select></label>' +
              '<div class="f2"><div class="f"><span>Customer</span>' + segBtns('p-seg', [['std', 'Standard'], ['hv', 'High value'], ['senior', 'Senior']], s.segment) + '</div>' +
              '<div class="f"><span>Language</span>' + segBtns('p-lang', [['en', 'English'], ['hi', 'हिन्दी']], s.lang) + '</div></div>' +
              '<div class="f"><span>Local time <b id="p-hv"></b></span><input id="p-hour" type="range" min="6" max="23" step="1" value="' + s.hour + '" aria-label="Local time"></div>' +
              '<div class="f"><span>Consent given</span><div class="tgs" id="p-cons">' + CONSENTABLE.map(function (c) { return '<button type="button" class="tg' + (s.consent[c] ? ' on' : '') + '" data-ch="' + c + '" style="--c:' + CH[c].color + ';--t:' + CH[c].tint + '" aria-pressed="' + !!s.consent[c] + '">' + ic(CH[c].icon, 14) + CH[c].short + '</button>'; }).join('') + '</div></div>' +
              '<div class="f"><span>Situation</span>' +
                '<label class="sw"><input type="checkbox" id="p-dnd"' + (s.dnd ? ' checked' : '') + '><i></i><span>On the do-not-disturb register</span></label>' +
                '<label class="sw"><input type="checkbox" id="p-cmp"' + (s.complaint ? ' checked' : '') + '><i></i><span>Has an open complaint</span></label></div>' +
              '<div class="f2"><div class="f"><span>Touches this week</span>' + segBtns('p-tch', [[0, '0'], [1, '1'], [2, '2'], [3, '3'], [4, '4']], s.touches) + '</div>' +
              '<div class="f"><span>Lapse risk</span>' + segBtns('p-risk', [['low', 'Low'], ['med', 'Med'], ['high', 'High']], s.risk) + '</div></div>' +
            '</aside>' +
            '<section class="pg-out" id="pout"></section>' +
          '</div>';
        var ctl = $('.pg-ctl', el);
        $('#p-trig', el).addEventListener('change', function (e) { s.trigger = e.target.value; draw(); });
        bindSeg('p-seg', function (v) { s.segment = v; });
        bindSeg('p-lang', function (v) { s.lang = v; });
        bindSeg('p-tch', function (v) { s.touches = +v; });
        bindSeg('p-risk', function (v) { s.risk = v; });
        $('#p-hour', el).addEventListener('input', function (e) { s.hour = +e.target.value; draw(); });
        $('#p-cons', el).addEventListener('click', function (e) {
          var b = e.target.closest('.tg'); if (!b) return;
          var c = b.getAttribute('data-ch'); s.consent[c] = !s.consent[c];
          b.classList.toggle('on', s.consent[c]); b.setAttribute('aria-pressed', s.consent[c]); draw();
        });
        $('#p-dnd', el).addEventListener('change', function (e) { s.dnd = e.target.checked; draw(); });
        $('#p-cmp', el).addEventListener('change', function (e) { s.complaint = e.target.checked; draw(); });
        $('.pg-pre', ctl).addEventListener('click', function (e) {
          var b = e.target.closest('.pre'); if (!b) return;
          var k = b.getAttribute('data-k'), n = base();
          if (k !== 'reset') {
            var p = PRESETS.filter(function (x) { return x.k === k; })[0];
            Object.keys(p.f).forEach(function (key) { if (key === 'consent') Object.keys(p.f.consent).forEach(function (c) { n.consent[c] = p.f.consent[c]; }); else n[key] = p.f[key]; });
          }
          s = n; buildOne();
        });
        draw();
      }
      function bindSeg(id, fn) {
        $('#' + id, el).addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          $$('button', this).forEach(function (x) { x.classList.toggle('on', x === b); });
          fn(b.getAttribute('data-v')); draw();
        });
      }

      function gates(d) {
        var t = d.t, on = CONSENTABLE.filter(function (c) { return s.consent[c]; });
        var g = [];
        g.push(on.length ? { st: on.length >= 3 ? 'ok' : 'warn', n: 'Consent', r: on.map(function (c) { return CH[c].short; }).join(', ') } : { st: 'no', n: 'Consent', r: 'None given' });
        g.push(!s.dnd ? { st: 'ok', n: 'Do not disturb', r: 'Not on the register' } : t.kind === 'service' ? { st: 'warn', n: 'Do not disturb', r: 'On it · service contact is allowed' } : { st: 'no', n: 'Do not disturb', r: 'On it · calls and SMS blocked' });
        var inWin = s.hour >= OPEN && s.hour < CLOSE;
        g.push(inWin ? { st: 'ok', n: 'Quiet hours', r: 'Inside 09:00 to 21:00' } : { st: 'warn', n: 'Quiet hours', r: 'Calls wait until 09:00' });
        g.push(!s.complaint ? { st: 'ok', n: 'Open complaint', r: 'None' } : t.kind === 'engagement' ? { st: 'no', n: 'Open complaint', r: 'Engagement is held back' } : { st: 'warn', n: 'Open complaint', r: s.trigger === 'complaint' ? 'This is the complaint' : 'People lead, not the AI voice' });
        g.push(d.capState === 'ok' ? { st: s.touches === CAP - 1 ? 'warn' : 'ok', n: 'Weekly cap', r: s.touches + ' of ' + CAP + ' used' } : d.capState === 'exempt' ? { st: 'warn', n: 'Weekly cap', r: 'Reached · urgent moment is exempt' } : d.capState === 'defer' ? { st: 'warn', n: 'Weekly cap', r: 'Reached · moved to next week' } : { st: 'no', n: 'Weekly cap', r: 'Reached · not sent' });
        g.push({ st: 'ok', n: 'Language', r: s.lang === 'hi' ? 'Hindi script ready' : 'English' });
        return g;
      }

      function draw() {
        if (!alive) return;
        $('#p-hv', el).textContent = (s.hour < 10 ? '0' : '') + s.hour + ':00';
        $('#p-hour', el).style.setProperty('--p', ((s.hour - 6) / 17 * 100) + '%');
        var d = decide(s), t = d.t, st = d.steps;
        var live = st.filter(function (x) { return x.status !== 'skip'; });
        var head, sub;
        if (!live.length) {
          head = 'Nothing is sent.';
          sub = 'Every step was stopped by a rule. That is the correct outcome: the customer is left alone.';
        } else {
          var f = live[0];
          head = 'Start with ' + CH[f.ch].name + ', ' + clock(f.at).toLowerCase().replace('today', 'today at').replace('tomorrow', 'tomorrow at').replace(/^day (\d+) /, 'on day $1 at ') + '.';
          var held = live.filter(function (x) { return x.held; }).length, sw = live.filter(function (x) { return x.status === 'swap'; }).length, sk = st.length - live.length;
          sub = live.length + ' step' + (live.length > 1 ? 's' : '') + ' planned' + (live.length > 1 ? ', each only if there is no reply' : '') + (sw ? ' · ' + sw + ' swapped to another channel' : '') + (held ? ' · ' + held + ' held for a better time' : '') + (sk ? ' · ' + sk + ' stopped by a rule' : '') + '.';
        }
        var g = gates(d);
        var hand = t.ful && live.length ? '<div class="hd-row"><span class="hd-i">' + ic('link', 18) + '</span><div><b>' + t.ful[0] + '</b><span class="mono">' + t.ful[1] + '</span></div></div><p class="dim">Triggered by the <b>' + t.agent + '</b> agent when the customer says yes.</p>' : '<p class="dim">No fulfilment hand-off for this moment.</p>';

        var trace = [];
        trace.push('<span class="j-p">moment</span> ' + esc(t.name) + ' · <span class="j-p">kind</span> ' + t.kind + ' · <span class="j-p">agent</span> ' + esc(t.agent));
        trace.push('<span class="j-p">consent</span> ' + CONSENTABLE.map(function (c) { return CH[c].short + (s.consent[c] ? ' <span class="j-s">yes</span>' : ' <span class="j-n">no</span>'); }).join(' · '));
        trace.push('<span class="j-p">cap</span> ' + s.touches + '/' + CAP + ' · <span class="j-p">window</span> 09:00 to 21:00 · <span class="j-p">now</span> ' + (s.hour < 10 ? '0' : '') + s.hour + ':00');
        st.forEach(function (x, i) {
          trace.push('<span class="j-p">step ' + (i + 1) + '</span> ' + CH[x.want].short + (x.status === 'swap' ? ' → ' + CH[x.ch].short : '') + ' <span class="' + (x.status === 'skip' ? 'j-n">skipped' : 'j-s">' + (x.held ? 'held to ' : 'go ') + clock(x.at).toLowerCase()) + '</span>' + (x.why ? ' <span class="j-p">(' + esc(x.why.toLowerCase()) + ')</span>' : ''));
        });

        $('#pout', el).innerHTML =
          '<div class="pg-sum card"><div><h2>' + esc(head) + '</h2><p>' + esc(sub) + '</p></div><span class="pg-ag">' + ic('bot', 16) + esc(t.agent) + ' agent</span></div>' +
          '<div class="pg-gates">' + g.map(function (x) { return '<div class="gx ' + x.st + '"><i></i><b>' + x.n + '</b><span>' + esc(x.r) + '</span></div>'; }).join('') + '</div>' +
          '<div class="pg-tl">' + st.map(function (x, i) {
            var c = CH[x.ch], w = CH[x.want];
            var chip = x.status === 'skip' ? '<span class="chip-ch skipc" style="--c:' + w.color + ';--t:' + w.tint + '">' + ic(w.icon, 13) + w.short + '</span>' : VRM.chip(x.ch);
            var stag = x.status === 'skip' ? '<em class="tg-s no">Stopped</em>' : x.held ? '<em class="tg-s warn">Held</em>' : x.status === 'swap' ? '<em class="tg-s swp">Swapped</em>' : '<em class="tg-s ok">Go</em>';
            var line = x.status === 'skip' ? esc(x.why || 'Stopped by a rule') : x.status === 'swap' ? esc(x.why) + '. Using ' + c.short + ' instead.' : x.held ? (x.code === 'cap' ? 'Weekly cap: moved to next week.' : 'Calls only 09:00 to 21:00.') : 'Allowed by every rule.';
            return '<div class="tl-s ' + x.status + (x.held ? ' held' : '') + '" style="--c:' + (x.status === 'skip' ? '#9AA7BD' : c.color) + ';--i:' + i + '">' +
              '<div class="tl-t">' + (x.at !== null ? clock(x.at) : 'Not sent') + (x.cond ? '<small>if no reply</small>' : '<small>first move</small>') + '</div>' +
              '<div class="tl-h">' + chip + stag + '</div><b>' + esc(x.label) + '</b><p>' + line + '</p></div>';
          }).join('') + '</div>' +
          '<div class="pg-low">' +
            '<div class="pg-ph">' + (live.length ? phone(live[0], s) : '<div class="phn off"><div class="phn-in"><p>No message<br>is sent.</p></div></div>') + '<span class="dim">What the customer sees first</span></div>' +
            '<div class="pg-side"><div class="card pg-hd"><h3>Hand-off</h3>' + hand + '</div>' +
            '<div class="pg-trace"><div class="fl-ph">Decision trace <em>illustrative</em></div><div class="tr">' + trace.map(function (x) { return '<div>' + x + '</div>'; }).join('') + '</div></div></div>' +
          '</div>';
      }

      /* ===================== 1,000 customers ===================== */
      function genCohort() {
        var r = VRM.rng(cfg.seed), list = [], N = 1000;
        for (var i = 0; i < N; i++) {
          var u = r(), seg = u < 0.1 ? 'hv' : u < 0.28 ? 'senior' : 'std', u2 = r(), risk = u2 < 0.2 ? 'high' : u2 < 0.6 ? 'med' : 'low';
          var hour = r() < cfg.night / 100 ? (r() < 0.5 ? 6 + Math.floor(r() * 3) : 21 + Math.floor(r() * 3)) : 9 + Math.floor(r() * 12);
          var st = { trigger: cfg.trigger, segment: seg, lang: 'en', hour: hour, risk: risk,
            consent: { voice: r() < cfg.cv / 100, wa: r() < cfg.cw / 100, sms: r() < cfg.cs / 100, mail: r() < cfg.cm / 100, push: r() < 0.4 },
            dnd: r() < cfg.dnd / 100, complaint: r() < cfg.cmp / 100, touches: r() < cfg.cap / 100 ? 3 : Math.floor(r() * 3) };
          list.push(st);
        }
        return list;
      }
      function run() {
        var list = genCohort(), res = { first: {}, none: 0, why: { consent: 0, dnd: 0, held: 0, complaint: 0, cap: 0 }, cost: 0, base: 0, reach: 0, dots: [] }, q = 1 - cfg.r / 100;
        list.forEach(function (st) {
          var d = decide(st), live = d.steps.filter(function (x) { return x.status !== 'skip'; });
          var f = d.steps[0];
          if (f && f.code && res.why[f.code] !== undefined) res.why[f.code]++;
          if (f && f.held && f.code !== 'cap') res.why.held++;
          if (!live.length) { res.none++; res.dots.push('none'); return; }
          res.first[live[0].ch] = (res.first[live[0].ch] || 0) + 1; res.dots.push(live[0].ch);
          var p = 1, n = live.length;
          live.forEach(function (x) { res.cost += p * COST[x.ch]; res.base += p * COST.human; p *= q; });
          res.reach += 1 - Math.pow(q, n);
        });
        return res;
      }
      function buildMany() {
        var sl = function (k, label, min, max, unit) { return '<div class="sl"><div class="sl-h"><span>' + label + '</span><b id="m-v-' + k + '"></b></div><input id="m-r-' + k + '" type="range" min="' + min + '" max="' + max + '" step="1" value="' + cfg[k] + '" aria-label="' + label + '"></div>'; };
        el.innerHTML =
          '<div class="pgd">' +
            '<aside class="pg-ctl card">' +
              '<label class="f"><span>Moment that fired for all 1,000</span><select id="m-trig">' + trigOptions(cfg.trigger) + '</select></label>' +
              '<div class="f"><span class="grp">Customers who have given consent</span>' + sl('cv', 'AI voice call', 10, 95) + sl('cw', 'WhatsApp', 10, 95) + sl('cs', 'SMS', 10, 95) + sl('cm', 'Email', 10, 95) + '</div>' +
              '<div class="f"><span class="grp">Situation across the cohort</span>' + sl('dnd', 'On the do-not-disturb register', 0, 50) + sl('cmp', 'With an open complaint', 0, 20) + sl('cap', 'Already at the weekly cap', 0, 50) + sl('night', 'Triggered outside 09:00 to 21:00', 0, 50) + '</div>' +
              '<div class="f"><span class="grp">Behaviour</span>' + sl('r', 'Replies to each attempt', 10, 70) + '</div>' +
              '<button type="button" class="btn" id="m-seed">' + ic('play', 14) + ' Draw a new 1,000</button>' +
            '</aside>' +
            '<section class="pg-out" id="mout"></section>' +
          '</div>';
        $('#m-trig', el).addEventListener('change', function (e) { cfg.trigger = e.target.value; many(); });
        ['cv', 'cw', 'cs', 'cm', 'dnd', 'cmp', 'cap', 'night', 'r'].forEach(function (k) {
          $('#m-r-' + k, el).addEventListener('input', function (e) { cfg[k] = +e.target.value; many(); });
        });
        $('#m-seed', el).addEventListener('click', function () { cfg.seed = Math.floor(Math.random() * 9999) + 1; many(); });
        many(true);
      }
      var COLS = 40, ROWS = 25;
      function many(first) {
        if (!alive) return;
        ['cv', 'cw', 'cs', 'cm', 'dnd', 'cmp', 'cap', 'night', 'r'].forEach(function (k) {
          var r = $('#m-r-' + k, el), v = $('#m-v-' + k, el); if (!r || !v) return;
          v.textContent = cfg[k] + '%'; r.style.setProperty('--p', ((cfg[k] - r.min) / (r.max - r.min) * 100) + '%');
        });
        var res = run(), N = 1000;
        var order = ['voice', 'wa', 'sms', 'mail', 'push', 'human', 'alert', 'none'];
        var counts = {}; res.dots.forEach(function (c) { counts[c] = (counts[c] || 0) + 1; });
        var sorted = res.dots.slice().sort(function (a, b) { return order.indexOf(a) - order.indexOf(b); });
        var reachPct = res.reach / N * 100, saving = res.base ? (1 - res.cost / res.base) * 100 : 0;
        var rupee = function (n) { return '₹' + Math.round(n).toLocaleString('en-IN'); };
        var dots = '';
        sorted.forEach(function (c, i) {
          var col = c === 'none' ? '#D5DCE8' : CH[c].color;
          dots += '<circle cx="' + (8 + (i % COLS) * 16) + '" cy="' + (8 + Math.floor(i / COLS) * 16) + '" r="6" fill="' + col + '"/>';
        });
        var whyRows = [['consent', 'First-choice channel had no consent'], ['dnd', 'On the do-not-disturb register'], ['held', 'Waited for the 09:00 to 21:00 window'], ['complaint', 'Open complaint, people lead'], ['cap', 'Weekly cap reached']];
        var maxWhy = Math.max.apply(null, whyRows.map(function (w) { return res.why[w[0]]; }).concat([1]));
        var mixRows = order.filter(function (c) { return counts[c]; }).map(function (c) {
          var col = c === 'none' ? '#9AA7BD' : CH[c].color, name = c === 'none' ? 'Not contacted' : CH[c].name;
          return '<div class="mx"><i style="background:' + col + '"></i><span>' + name + '</span><div class="fb-t"><i style="width:' + (counts[c] / N * 100) + '%;background:' + col + '"></i></div><b>' + counts[c] + '</b></div>';
        }).join('');
        $('#mout', el).innerHTML =
          '<div class="pg-kpi">' +
            '<div class="big"><span>Reached by the end of the plan</span><b>' + reachPct.toFixed(0) + '%</b><i>of 1,000 customers</i></div>' +
            '<div class="big"><span>Cost with VRM</span><b>' + rupee(res.cost) + '</b><i>for the whole cohort</i></div>' +
            '<div class="big"><span>Same plan, all by people</span><b>' + rupee(res.base) + '</b><i>' + saving.toFixed(0) + '% higher</i></div>' +
          '</div>' +
          '<div class="pg-cols">' +
            '<div class="card pg-dots"><div class="pg-dh"><h3>First move for each of the 1,000</h3><span class="dim">Each dot is one customer, coloured by the channel VRM chose. Grey: nothing sent.</span></div>' +
              '<svg viewBox="0 0 ' + (COLS * 16) + ' ' + (ROWS * 16) + '" role="img" aria-label="1,000 customers coloured by first channel">' + dots + '</svg></div>' +
            '<div class="card pg-mix"><h3>Channel mix</h3>' + mixRows +
              '<h3 class="gap">Why moves changed</h3>' + whyRows.map(function (w) { return '<div class="mx why"><span>' + w[1] + '</span><div class="fb-t"><i style="width:' + (res.why[w[0]] / maxWhy * 100) + '%"></i></div><b>' + res.why[w[0]] + '</b></div>'; }).join('') +
            '</div>' +
          '</div>' +
          '<p class="fl-note">Synthetic customers drawn from the rates on the left (same draw each time, so changes are comparable). Cost per contact is illustrative: person ₹60, AI voice ₹12, WhatsApp ₹2, SMS ₹0.25, email ₹0.10. Reach assumes the reply rate applies to every attempt.</p>';
      }

      build();
      return function () { alive = false; };
    }
  };
})();
