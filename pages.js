/* Pages: Vision, Features, Impact, Roadmap. */
(function () {
  'use strict';
  var $ = VRM.$, $$ = VRM.$$, ic = VRM.ic, esc = VRM.esc;

  /* =====================================================================
     VISION
     ===================================================================== */
  VRM.pages.vision = {
    nav: 'Vision', icon: 'vision', title: 'Vision', noHead: true,
    mount: function (el) {
      el.innerHTML =
        '<div class="vision">' +
        '<div class="v-copy">' +
          '<p class="eyebrow">HDFC Life · Servicing vision</p>' +
          '<h2 class="v-h1">One relationship.<br><em>Every moment that matters.</em></h2>' +
          '<p class="v-lede">VRM is one brain behind every conversation we have with a customer. It decides whom to reach, how, and about what, then hands each moment to the right agent, channel or person.</p>' +
          '<div class="v-cta"><a class="btn primary" href="#/story">Start the story ' + ic('next', 16) + '</a><a class="link" href="#/flows">See how it works ' + ic('next', 14) + '</a></div>' +
        '</div>' +
        '<div class="v-demo"><div class="stage" id="stage">' +
          '<svg id="vrm" role="img" aria-labelledby="vrm-t vrm-d" viewBox="0 0 800 520" preserveAspectRatio="xMidYMid meet"><title id="vrm-t">How VRM works</title><desc id="vrm-d">An isometric diagram. A customer moment enters VRM, which decides whom, how and what. A sub-agent runs the playbook, a channel reaches the customer, a fulfilment bot can finish the job, and the outcome is written back to Customer 360.</desc></svg>' +
          '<div class="player">' +
            '<div class="chips" role="group" aria-label="Choose a customer moment">' +
              '<button class="chip" data-s="debit" type="button">Auto-debit off</button>' +
              '<button class="chip" data-s="policy" type="button">New policy</button>' +
              '<button class="chip" data-s="bday" type="button">Birthday</button>' +
              '<button class="chip" data-s="complaint" type="button">Severe complaint</button>' +
              '<button class="pp" id="pp" type="button" aria-label="Pause animation"></button>' +
            '</div>' +
            '<ol class="steps" id="steps"><li data-i="0"><span>1</span>Signal</li><li data-i="1"><span>2</span>Decide</li><li data-i="2"><span>3</span>Act</li><li data-i="3"><span>4</span>Remember</li></ol>' +
            '<p class="stage-text" id="stageText">A customer switches off auto-debit at month 13.</p>' +
          '</div></div></div>' +
        '</div>';
      VRM.iso.mount();
      return function () { VRM.iso.unmount(); };
    }
  };

  /* =====================================================================
     FEATURES
     ===================================================================== */
  var F = [
    { id: 'sig', name: 'Signals and triggers', icon: 'bolt', items: [
      ['Event ingestion', 'Policy, payment, mandate, service and complaint events in one stream', 1],
      ['Auto-debit detag trigger', 'Fires when a mandate is switched off or fails', 1],
      ['Calendar triggers', 'Welcome, birthday, anniversary and renewal-due moments', 2],
      ['Customer-initiated signals', 'Replies, missed calls, app visits and opt-outs', 2],
      ['Trigger catalogue', 'Every trigger named, owned, versioned and switchable', 2],
      ['List and cohort triggers', 'Batch moments run with the same guardrails', 2],
      ['Risk-score triggers', 'Lapse and complaint risk crossing a threshold', 3]] },
    { id: 'dec', name: 'Decision engine', icon: 'cube', items: [
      ['Whom', 'Eligibility and priority: who is contacted and who is left alone', 1],
      ['How', 'Channel choice from consent, preference and past response', 1],
      ['What', 'The message or offer, taken from the playbook', 1],
      ['When', 'Timing windows, delays and retries', 1],
      ['Explainable trace', 'Every decision shows the rules and data behind it', 2],
      ['Swappable modules', 'Rules first; models slot in later without a rebuild', 2],
      ['Next-best action', 'Ranks competing moments for the same customer', 3],
      ['Learning loop', 'Outcomes tune choices through tests and uplift models', 3]] },
    { id: 'pol', name: 'Contact policy and consent', icon: 'shield', items: [
      ['Consent ledger', 'Consent by channel and purpose, with history', 1],
      ['Do-not-disturb checks', 'Registered numbers; service versus promotional rules', 1],
      ['Quiet hours', 'No calls or messages outside the allowed window', 1],
      ['Suppression lists', 'Open complaint, legal hold, deceased, opted out', 1],
      ['Opt-out in every channel', 'One reply stops a channel everywhere', 1],
      ['Frequency caps', 'One limit across all teams, not one per team', 2],
      ['Arbitration', 'Decides who goes first when two teams want the same customer', 2],
      ['Language and accessibility', 'Honours language, pace and format preference', 2]] },
    { id: 'chn', name: 'Channels', icon: 'chat', items: [
      ['WhatsApp', 'Approved templates, in-window replies, buttons and links', 1],
      ['AI voice call', 'A natural call with hand-over to a person', 1],
      ['Delivery and answer tracking', 'Sent, delivered, read, answered: per touch', 1],
      ['SMS', 'Registered templates for short, high-reach reminders', 2],
      ['Email', 'Longer, document-style messages and policy kits', 2],
      ['Human call-back queue', 'Scheduled or urgent calls by trained people', 2],
      ['Channel fallback', 'Switches channel when one goes unanswered', 2],
      ['App push and inbox', 'Notifications and an in-app message centre', 3]] },
    { id: 'agt', name: 'Sub-agents and playbooks', icon: 'bot', items: [
      ['Playbook framework', 'Trigger, steps, exit rule: one format for every agent', 1],
      ['VSM detag agent', 'Saves customers whose auto-debit is off', 1],
      ['Welcome agent', 'The first 30 days after issue', 2],
      ['Renewal reminder agent', 'Due-date nudges with payment links', 2],
      ['Birthday and anniversary agent', 'Short personal greetings, no sales push', 2],
      ['Contactability agent', 'Finds a working channel for unreachable customers', 2],
      ['Persistency voice bot', 'The existing bot joins as one sub-agent', 2],
      ['Complaint-recovery agent', 'Routes severe cases to people, fast', 3],
      ['Playbook simulator', 'Try a playbook on a cohort before it goes live', 3]] },
    { id: 'ful', name: 'Fulfilment hand-offs', icon: 'link', items: [
      ['Mandate re-registration', 'eNACH or UPI AutoPay link, tracked to completion', 1],
      ['Hand-off contract', 'One standard request format for any fulfilment bot', 2],
      ['Service-request creation', 'Opens the request with details pre-filled', 2],
      ['Payment link', 'Secure link in chat, reconciled on payment', 2],
      ['Contact-detail update', 'New phone or email, verified, saved everywhere', 2],
      ['Document collection', 'Asks for and checks the paper a request needs', 3],
      ['Status back to customer', 'Progress updates until the request closes', 3]] },
    { id: 'ppl', name: 'People and escalation', icon: 'users', items: [
      ['Severity tiers', 'Bot, service desk, senior team, leadership', 2],
      ['Warm hand-off', 'The person gets the full context, not a blank screen', 2],
      ['Call-back scheduling', 'The customer picks the slot', 2],
      ['Leadership alert', 'Very important or very severe cases reach senior leaders', 3],
      ['Agent assist', 'Suggested next step and talking points for the person', 3],
      ['Case tracking', 'Owned until closure, with reminders', 3]] },
    { id: 'c36', name: 'Customer 360 memory', icon: 'db', items: [
      ['Unified timeline', 'Every touch, reply and outcome in one place', 1],
      ['Outcome write-back', 'Result, reason and preference saved after each touch', 1],
      ['Identity resolution', 'One customer across phone, email and WhatsApp', 2],
      ['Lifecycle stage and segments', 'New, active, at risk, loyal', 2],
      ['Sentiment and intent tags', 'What the customer felt and wanted', 3],
      ['Household view', 'Related policies and family members', 3]] },
    { id: 'gov', name: 'Governance and trust', icon: 'doc', items: [
      ['Decision audit log', 'Every decision, message and consent state is recorded', 1],
      ['Human override', 'Pause a playbook or the whole system in one step', 1],
      ['Consent and retention', 'Purpose, consent and retention aligned to DPDP', 1],
      ['Template approval', 'Wording approved before it can be sent', 2],
      ['Role-based access', 'Who can see and change what', 2],
      ['Conversation QA', 'Sampled review of calls and chats', 2],
      ['Model monitoring', 'Drift, bias and failure alerts', 3]] },
    { id: 'mea', name: 'Measure and learn', icon: 'impact', items: [
      ['Built-in control group', 'Every pilot ships with a holdout', 1],
      ['Core measures', 'Save rate, cost per contact, cost per retained policy', 1],
      ['Complaint-rate view', 'Complaints per thousand policies, by journey', 2],
      ['Journey and drop-off view', 'Where customers go quiet or leave', 2],
      ['Leadership dashboard', 'One page for the business case', 2],
      ['Experiment engine', 'A/B tests and holdouts on any playbook', 3]] }
  ];
  VRM.features = F;
  var PH = { 1: 'Phase 1 · VSM', 2: 'Phase 2 · VEM', 3: 'Phase 3 · VRM' };

  VRM.pages.features = {
    nav: 'Features', icon: 'features', title: 'Everything VRM needs',
    sub: 'Every capability, grouped by what it does and tagged with the phase it arrives in.',
    mount: function (el, act) {
      var all = [];
      F.forEach(function (p) { p.items.forEach(function (it) { all.push({ p: p, n: it[0], d: it[1], ph: it[2] }); }); });
      var st = { pillar: 'all', phase: 0, q: '' };

      act.innerHTML = '<label class="search">' + ic('search', 16) + '<input id="fq" type="search" placeholder="Search features" aria-label="Search features"></label>';
      el.innerHTML =
        '<div class="feat">' +
          '<nav class="fcats" id="ftabs" aria-label="Feature areas"></nav>' +
          '<div class="fmain">' +
            '<div class="fmain-h"><h2 id="fh"></h2>' +
              '<div class="seg" id="fph" role="group" aria-label="Filter by phase">' +
                '<button data-ph="0" class="on" type="button">All phases</button>' +
                '<button data-ph="1" type="button">Prove</button>' +
                '<button data-ph="2" type="button">Scale</button>' +
                '<button data-ph="3" type="button">Orchestrate</button>' +
              '</div>' +
            '</div>' +
            '<div class="f-grid" id="fgrid"></div>' +
          '</div>' +
        '</div>';

      var tabs = $('#ftabs', el), grid = $('#fgrid', el), fh = $('#fh', el);
      function match(x) {
        return (!st.phase || x.ph === st.phase) && (!st.q || (x.n + ' ' + x.d + ' ' + x.p.name).toLowerCase().indexOf(st.q) !== -1);
      }
      function draw() {
        var base = all.filter(match);
        var vis = base.filter(function (x) { return st.pillar === 'all' || x.p.id === st.pillar; });
        tabs.innerHTML = '<button class="fcat' + (st.pillar === 'all' ? ' on' : '') + '" data-p="all" type="button">' + ic('features', 18) + 'All features<i>' + base.length + '</i></button>' +
          F.map(function (p) {
            var n = base.filter(function (x) { return x.p === p; }).length;
            return '<button class="fcat' + (st.pillar === p.id ? ' on' : '') + (n ? '' : ' zero') + '" data-p="' + p.id + '" type="button">' + ic(p.icon, 18) + p.name + '<i>' + n + '</i></button>';
          }).join('');
        var cur = F.filter(function (p) { return p.id === st.pillar; })[0];
        fh.innerHTML = (cur ? esc(cur.name) : 'All features') + '<span>' + vis.length + (vis.length === 1 ? ' feature' : ' features') + '</span>';
        grid.innerHTML = vis.length ? vis.map(function (x, i) {
          return '<article class="fc" style="--i:' + i + '"><div class="fc-h"><b>' + esc(x.n) + '</b><span class="ph p' + x.ph + '" title="' + PH[x.ph] + '">P' + x.ph + '</span></div><p>' + esc(x.d) + '</p>' +
            (st.pillar === 'all' ? '<em>' + esc(x.p.name) + '</em>' : '') + '</article>';
        }).join('') : '<p class="f-none">No feature matches. Clear the search or the phase filter.</p>';
      }
      tabs.addEventListener('click', function (e) { var b = e.target.closest('.fcat'); if (!b) return; st.pillar = b.getAttribute('data-p'); draw(); });
      $('#fph', el).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        st.phase = +b.getAttribute('data-ph');
        $$('#fph button', el).forEach(function (x) { x.classList.toggle('on', x === b); });
        draw();
      });
      $('#fq', act).addEventListener('input', function (e) { st.q = e.target.value.trim().toLowerCase(); draw(); });
      draw();
    }
  };

  /* =====================================================================
     IMPACT
     ===================================================================== */
  VRM.pages.impact = {
    nav: 'Impact', icon: 'impact', title: 'Business impact',
    sub: 'A guesstimate to react to. Every input is an assumption; the pilot replaces each with a measured value.',
    mount: function (el) {
      var NB = 13879; /* FY26 regular-premium new business, Rs cr (public) */
      var PRE = { cautious: { a: 20, s: 10 }, base: { a: 30, s: 20 }, stretch: { a: 40, s: 30 } };
      var st = { lapse: 17, a: 30, s: 20, m: 1.0, h: 60, ai: 12, preset: 'base' };

      el.innerHTML =
        '<div class="imp">' +
          '<div class="imp-top">' +
            '<div class="imp-l">' +
              '<div class="seg" id="ipre" role="group" aria-label="Scenario">' +
                '<button data-k="cautious" type="button">Cautious</button><button data-k="base" class="on" type="button">Base</button><button data-k="stretch" type="button">Stretch</button><button data-k="custom" type="button" hidden>Custom</button>' +
              '</div>' +
              slider('lapse', 'Not renewed at month 13', 10, 25, 1) +
              slider('a', 'Addressable by VRM', 5, 50, 1) +
              slider('s', 'Saved when addressed', 5, 40, 1) +
              slider('m', 'Contacts moved from people to AI', 0, 3, 0.1) +
              '<div class="im-cost"><label>Cost per human contact<input id="i-h" type="number" min="1" value="60"><u>₹</u></label><label>Cost per AI contact<input id="i-ai" type="number" min="1" value="12"><u>₹</u></label></div>' +
            '</div>' +
            '<div class="imp-r">' +
              '<div><p class="hero-l">Premium retained in the first year</p><p class="hero-n" id="o1"></p><p class="hero-r" id="orange"></p></div>' +
              '<div class="fun" id="fun"></div>' +
              '<div class="imp-sub">' +
                '<div class="big"><span>13th-month persistency</span><b id="o2"></b><i>points gained</i></div>' +
                '<div class="big"><span>Cost to serve</span><b id="o3"></b><i>saved a year</i></div>' +
              '</div>' +
              '<p class="im-note" id="inote"></p>' +
            '</div>' +
          '</div>' +
          '<div class="levers">' +
            lever('wallet', 'Protect renewals', 'Reach at-risk customers before the policy lapses. Detag saves first.') +
            lever('clock', 'Lower cost to serve', 'AI takes routine contacts. People keep the severe and the sensitive.') +
            lever('shield', 'Fewer complaints', 'Act on the signal before the customer has to complain.') +
            lever('gift', 'Deeper relationships', 'The right moment for the right offer, never a pile-on.') +
          '</div>' +
        '</div>';

      function slider(k, label, min, max, step) {
        return '<div class="sl"><div class="sl-h"><span>' + label + '</span><b id="v-' + k + '"></b></div><input id="r-' + k + '" type="range" min="' + min + '" max="' + max + '" step="' + step + '" value="' + st[k] + '" aria-label="' + label + '"></div>';
      }
      function lever(i, t, d) { return '<div class="lv"><span class="lv-i">' + ic(i, 18) + '</span><b>' + t + '</b><span>' + d + '</span></div>'; }

      function fmt(n) { return n >= 100 ? Math.round(n).toLocaleString('en-IN') : (Math.round(n * 10) / 10).toString(); }
      function calc() {
        var pool = NB * st.lapse / 100, addr = pool * st.a / 100, saved = addr * st.s / 100;
        var pts = saved / NB * 100, cost = st.m * (st.h - st.ai) / 10;
        $('#v-lapse', el).textContent = st.lapse + '%'; $('#v-a', el).textContent = st.a + '%'; $('#v-s', el).textContent = st.s + '%'; $('#v-m', el).textContent = st.m.toFixed(1) + ' M';
        ['lapse', 'a', 's', 'm'].forEach(function (k) { var r = $('#r-' + k, el); r.style.setProperty('--p', ((st[k] - r.min) / (r.max - r.min) * 100) + '%'); });
        $('#fun', el).innerHTML =
          bar('Lapse pool', pool, pool, '#BFD0EA', '₹' + fmt(pool) + ' cr') +
          bar('Addressable', addr, pool, '#4F86D9', '₹' + fmt(addr) + ' cr') +
          bar('Saved', saved, pool, '#0A2F6E', '₹' + fmt(saved) + ' cr');
        var lo = pool * PRE.cautious.a / 100 * PRE.cautious.s / 100, hi = pool * PRE.stretch.a / 100 * PRE.stretch.s / 100;
        $('#o1', el).textContent = '₹' + fmt(saved) + ' cr';
        $('#orange', el).textContent = 'Range at this lapse rate: ₹' + fmt(lo) + ' cr cautious to ₹' + fmt(hi) + ' cr stretch';
        $('#o2', el).textContent = '+' + pts.toFixed(1);
        $('#o3', el).textContent = '₹' + cost.toFixed(1) + ' cr';
        $('#inote', el).innerHTML = 'Saved = ₹13,879 cr FY26 regular-premium new business × ' + st.lapse + '% not renewed × addressable × save rate. Saved premium keeps renewing in later years; that is not counted. Public anchors: 83% 13th-month persistency in H1 FY27, 22.3% total expense ratio. Sources: <a href="https://cafemutual.com/news/insurance/39102-hdfc-life-jul-sep-profit-rises-15-to-rs-540-crore" target="_blank" rel="noopener">Cafemutual</a>, <a href="https://www.indiainfoline.com/company/hdfc-life-insurance-company-ltd/directors-report/21997" target="_blank" rel="noopener">FY26 directors\' report</a>.';
      }
      function bar(l, v, max, c, t) { return '<div class="fb"><span>' + l + '</span><div class="fb-t"><i style="width:' + Math.max(2, v / max * 100) + '%;background:' + c + '"></i></div><b>' + t + '</b></div>'; }

      function setPreset(k) {
        st.preset = k; var pre = PRE[k];
        if (pre) { st.a = pre.a; st.s = pre.s; ['a', 's'].forEach(function (x) { $('#r-' + x, el).value = st[x]; }); }
        $$('#ipre button', el).forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-k') === k); });
        var cu = $('#ipre [data-k=custom]', el); cu.hidden = k !== 'custom';
        calc();
      }
      $('#ipre', el).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b && b.getAttribute('data-k') !== 'custom') setPreset(b.getAttribute('data-k')); });
      ['lapse', 'a', 's', 'm'].forEach(function (k) {
        $('#r-' + k, el).addEventListener('input', function (e) {
          st[k] = k === 'm' ? parseFloat(e.target.value) : parseInt(e.target.value, 10);
          if (k === 'a' || k === 's') { var match = null; Object.keys(PRE).forEach(function (p) { if (PRE[p].a === st.a && PRE[p].s === st.s) match = p; }); setPreset(match || 'custom'); } else calc();
        });
      });
      $('#i-h', el).addEventListener('input', function (e) { st.h = Math.max(1, +e.target.value || 1); calc(); });
      $('#i-ai', el).addEventListener('input', function (e) { st.ai = Math.max(1, +e.target.value || 1); calc(); });
      calc();
    }
  };

  /* =====================================================================
     ROADMAP
     ===================================================================== */
  VRM.pages.roadmap = {
    nav: 'Roadmap', icon: 'roadmap', title: 'Roadmap and what it takes',
    sub: 'Build a thin spine first. Each gate decides whether to go on.',
    mount: function (el) {
      var phases = [
        { k: 'p1', code: 'VSM', tag: 'Prove', when: 'First quarter', t: 'Save customers who detag auto-debit',
          s: 'One trigger, voice and WhatsApp. About 1,000 cases with a control group.', g: 'Save-rate uplift against control, and cost per contact' },
        { k: 'p2', code: 'VEM', tag: 'Scale', when: 'Next two quarters', t: 'Engage across more moments',
          s: 'Welcome, renewal and birthday join. One shared contact policy.', g: 'Fewer contacts per customer while saves hold' },
        { k: 'p3', code: 'VRM', tag: 'Orchestrate', when: 'Year two', t: 'One relationship across the lifecycle',
          s: 'Live signals, a learning decision engine, and escalation to people.', g: 'Cost per retained policy, and complaint rate' }
      ];
      var blocks = [
        ['Event bus and signals', 'bolt', [1, 2, 3]],
        ['Customer 360 write-back', 'db', [1, 2, 3]],
        ['Decision engine', 'cube', [1, 2, 3]],
        ['Contact policy and consent', 'shield', [1, 2, 3]],
        ['Channel gateway', 'chat', [1, 2, 3]],
        ['Playbook framework', 'bot', [1, 2, 3]],
        ['Fulfilment hand-off API', 'link', [0, 1, 3]],
        ['Audit and observability', 'doc', [1, 2, 3]]
      ];
      var LV = ['Not yet', 'Thin', 'Standard', 'Full'];
      var asks = [
        ['One owner for contact policy', 'Someone decides who goes first when teams compete for a customer.'],
        ['A pilot cohort and a holdout', 'The already-detagged cohort, with a control group agreed up front.'],
        ['Data access', 'Mandate and payment events in, and a Customer 360 write-back out.'],
        ['Compliance read-through', 'Consent, do-not-disturb and template approval signed off before launch.']
      ];
      el.innerHTML =
        '<div class="rm">' +
          '<section class="rm-g rm-top">' +
            '<div class="rm-side"><h3>Three phases</h3><p>Each one ends at a gate. The next starts only if the gate is passed.</p></div>' +
            phases.map(function (p, n) {
              return '<article class="rp ' + p.k + '"><div class="rp-top"><span class="rp-n">' + (n + 1) + '</span><span class="rp-tag">' + p.tag + '</span><span class="rp-when">' + p.when + '</span></div>' +
                '<b class="rp-code">' + p.code + '</b><h4>' + p.t + '</h4><p class="rp-s">' + p.s + '</p>' +
                '<p class="gate">' + ic('roadmap', 14) + '<span><em>Gate</em> ' + p.g + '</span></p></article>';
            }).join('') +
          '</section>' +
          '<section class="rm-ramp">' +
            '<div class="rm-g rr rr-h"><div class="rm-side"><h3>What it takes</h3></div>' +
              phases.map(function (p) { return '<span class="rr-c">' + p.code + '</span>'; }).join('') + '</div>' +
            blocks.map(function (b) {
              return '<div class="rm-g rr"><span class="rr-n">' + ic(b[1], 18) + b[0] + '</span>' +
                [0, 1, 2].map(function (i) { var l = b[2][i]; return '<span class="lv l' + l + '"><i></i><em>' + LV[l] + '</em></span>'; }).join('') + '</div>';
            }).join('') +
          '</section>' +
          '<section class="rm-g rm-ask">' +
            '<div class="rm-side"><h3>Decisions to start</h3><p>Four calls to make before build begins.</p></div>' +
            '<ol class="ask">' + asks.map(function (a, i) { return '<li><span>' + (i + 1) + '</span><b>' + a[0] + '</b><em>' + a[1] + '</em></li>'; }).join('') + '</ol>' +
          '</section>' +
        '</div>';
    }
  };
})();
