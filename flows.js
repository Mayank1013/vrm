/* How it works: seven animated data flows across the VRM architecture.
   Four bands: Sense, Decide, Act, Learn. VRM decides; agents carry out records; the gateway is the only door to a customer. */
(function () {
  'use strict';
  var $ = VRM.$, $$ = VRM.$$, ic = VRM.ic, esc = VRM.esc, el = VRM.svgEl;

  var VW = 1200, VH = 578;
  var BANDC = { sense: '#2E7BEA', decide: '#0A2F6E', act: '#E31E24', learn: '#168A5B', cust: '#2E7BEA' };
  var BANDN = { sense: 'Sense', decide: 'Decide', act: 'Act', learn: 'Learn', cust: 'Act' };

  /* ---------------- geometry (one 8-point-ish grid; 24px outer margin) ---------------- */
  var RY = function (i) { return 58 + 49 * i; }, RH = 40;
  var N = {};
  function node(id, x, y, w, h, t, s, i, k, o) { N[id] = Object.assign({ id: id, x: x, y: y, w: w, h: h, t: t, s: s, i: i, k: k, band: 'act' }, o || {}); }

  /* SENSE */
  var SRC = [['pol', 'Policy admin', 'issue · dates', 'doc'], ['pay', 'Payments', 'eNACH · UPI', 'wallet'], ['col', 'Collections', 'dues · grace', 'clock'],
    ['grv', 'Grievance', 'complaints', 'alert'], ['tel', 'Telephony', 'call outcomes', 'phone']];
  SRC.forEach(function (s, i) { node(s[0], 32, 73 + 66 * i, 136, RH, s[1], s[2], s[3], 'src', { band: 'sense' }); });
  node('bus', 202, 58, 28, 334, 'Event bus', '', 'bolt', 'bus', { tall: true, band: 'sense' });

  /* DECIDE */
  node('brain', 258, 40, 372, 370, 'VRM · intelligence layer', '', 'cube', 'brain', { band: 'decide' });
  node('gov', 272, 80, 344, 26, 'Governance · audit log · consent ledger · human override', '', 'doc', 'gov', { band: 'decide' });
  node('c36', 272, 120, 108, 62, 'Customer 360', 'read model', 'db', 'mod', { band: 'decide' });
  node('risk', 390, 120, 108, 62, 'Risk & intent', 'models', 'filter', 'mod', { band: 'decide' });
  node('play', 508, 120, 108, 62, 'Playbooks', 'per moment', 'doc', 'mod', { band: 'decide' });
  node('dec', 272, 196, 344, 76, 'Decision engine', 'picks the action with the best expected save', 'cube', 'dec', { band: 'decide' });
  node('rec', 272, 286, 344, 32, 'Decision record', 'one record per decision', 'doc', 'rec', { band: 'decide' });
  node('elig', 272, 332, 108, 62, 'Eligibility', 'consent · caps', 'shield', 'mod', { band: 'decide' });
  node('arb', 390, 332, 108, 62, 'Arbiter', 'one voice each', 'scale', 'mod', { band: 'decide' });
  node('orc', 508, 332, 108, 62, 'Orchestrator', 're-check · retry', 'flow', 'mod', { band: 'decide' });

  /* ACT */
  var AG = [['a_vsm', 'VSM detag', 'saves auto-debit'], ['a_wel', 'Welcome', 'first 30 days'], ['a_ren', 'Renewal', 'due-date nudges'], ['a_bday', 'Birthday', 'greetings'],
    ['a_con', 'Contactability', 'finds a channel'], ['a_cmp', 'Recovery', 'severe cases'], ['a_per', 'Persistency', 'via adapter']];
  AG.forEach(function (a, i) { node(a[0], 664, RY(i), 148, RH, a[1], a[2], 'bot', 'agent', { ghost: a[0] === 'a_per' }); });
  node('gw', 840, 58, 28, 334, 'Policy gateway', '', 'lock', 'gw', { tall: true });
  var CHN = [['ch_voice', 'voice', 'then a person'], ['ch_wa', 'wa', 'templates'], ['ch_sms', 'sms', 'registered'], ['ch_mail', 'mail', 'policy kits'],
    ['ch_push', 'push', 'in-app inbox'], ['ch_human', 'human', 'senior desk'], ['ch_alert', 'alert', 'severe cases']];
  CHN.forEach(function (c, i) { node(c[0], 896, RY(i), 128, RH, VRM.CH[c[1]].short, c[2], VRM.CH[c[1]].icon, 'ch', { ch: c[1] }); });
  node('cust', 1064, 155, 112, 140, 'Customer', 'Madhuri D. · ••4821', 'person', 'cust', { tall: true, band: 'cust' });

  /* bottom band: LEARN (left) and the next owner (right) */
  node('rsp', 40, 488, 170, 40, 'Outcome ledger', 'replies · results', 'tick', 'learn', { band: 'learn' });
  node('exp', 226, 488, 170, 40, 'Experiments', 'holdout groups', 'flask', 'learn', { band: 'learn' });
  node('shd', 412, 488, 170, 40, 'Shadow compare', 'VRM vs the team', 'vision', 'learn', { band: 'learn' });
  node('f_sr', 638, 488, 164, 40, 'Service request', 'contact updates', 'doc', 'ful');
  node('f_mdt', 818, 488, 164, 40, 'Mandate', 'eNACH · UPI AutoPay', 'wallet', 'ful');
  node('f_pay', 998, 488, 164, 40, 'Payment link', 'secure · expiring', 'link', 'ful');

  var cx = function (id) { return N[id].x + N[id].w / 2; }, cy = function (id) { return N[id].y + N[id].h / 2; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var LANE_OF = 428, LANE_FG = 438, LANE_RET = 448;

  /* special routes */
  function ptsRet() { var c = N.cust, x = c.x + c.w / 2; return [[x, c.y + c.h], [x, LANE_RET], [N.rsp.x + 44, LANE_RET], [N.rsp.x + 44, N.rsp.y]]; }
  function ptsOF(f) { var o = N.orc, b = N[f], x = b.x + b.w - 30, ox = o.x + o.w / 2; return [[ox, o.y + o.h], [ox, LANE_OF], [x, LANE_OF], [x, b.y]]; }
  function ptsFG(f) {
    var b = N[f], g = N.gw, gx = g.x + g.w / 2, top = g.y + g.h;
    if (b.x < gx && gx < b.x + b.w) return [[gx, b.y], [gx, top]];
    var x = b.x + 30; return [[x, b.y], [x, LANE_FG], [gx, LANE_FG], [gx, top]];
  }
  function ptsGV() { var o = N.orc, g = N.gov, rx = o.x + o.w, ox = rx + 6; return [[rx, cy('orc')], [ox, cy('orc')], [ox, cy('gov')], [g.x + g.w, cy('gov')]]; }

  function autoPts(a, b) {
    var A = N[a], B = N[b], ay, by, mx;
    if (B.x >= A.x + A.w - 1) {
      by = B.tall ? clamp(cy(a), B.y + 8, B.y + B.h - 8) : cy(b);
      ay = A.tall ? clamp(cy(b), A.y + 8, A.y + A.h - 8) : cy(a);
      mx = (A.x + A.w + B.x) / 2;
      return Math.abs(ay - by) < 1 ? [[A.x + A.w, ay], [B.x, by]] : [[A.x + A.w, ay], [mx, ay], [mx, by], [B.x, by]];
    }
    if (B.x + B.w <= A.x + 1) {
      by = cy(b); ay = cy(a);
      mx = (A.x + B.x + B.w) / 2;
      return Math.abs(ay - by) < 1 ? [[A.x, ay], [B.x + B.w, by]] : [[A.x, ay], [mx, ay], [mx, by], [B.x + B.w, by]];
    }
    var lo = Math.max(A.x, B.x), hi = Math.min(A.x + A.w, B.x + B.w), ox = (lo + hi) / 2;
    return B.y > A.y ? [[ox, A.y + A.h], [ox, B.y]] : [[ox, A.y], [ox, B.y + B.h]];
  }

  /* ---------------- the flows ---------------- */
  function H(a, b, t, d, p, c, o) { return Object.assign({ a: a, b: b, t: t, d: d, p: p, c: c || [], pts: null }, o || {}); }

  var REC_CHIPS = [['Written to the audit log', 'ok'], ['Idempotency key set: no double sends', 'ok']];
  function REC(p, t, d) { return H('dec', 'rec', t || 'Write the decision record', d || 'Every decision becomes one record: whom, how, what, when and why. Agents only carry out records, so each action can be audited and retried safely.', p, REC_CHIPS); }
  function PRE(d, p, c) { return H('rec', 'elig', 'Pre-flight: consent and policy', d, p, c); }
  function ARB(d, p, c, o) { return H('elig', 'arb', 'One voice per customer', d, p, c, o); }
  function PLAN(d, p) { return H('arb', 'orc', 'Build the plan', d, p, [], { also: ['play'] }); }
  function GATE(ag, d, p, c) { return H('orc', ag, 'Re-check, then hand over', d, p, c, { also: ['c36'], gate: true }); }
  function ASK(ag, d, p) { return H(ag, 'gw', 'Ask the policy gateway', d, p, [['Decision record attached', 'ok']]); }
  function SEND(ch, t, d, p, c, o) { return H('gw', ch, t, d, p, c, Object.assign({ gwok: true }, o || {})); }

  function LEARN(c) {
    return [
      H('cust', 'rsp', c.t || 'The outcome is recorded', 'Whatever the customer does is written to the outcome ledger.', c.out, [], { pts: 'ret', col: c.col, band: 'learn' }),
      H('rsp', 'bus', 'Back into the event stream', 'Results re-enter the same stream as every other signal, so nothing waits for someone to update a record.', { event: c.ev, source: c.src || 'customer' }),
      H('bus', 'c36', c.wt || 'Write back to Customer 360', c.wd || 'The timeline, preferences and next best action are updated for every team.', c.wp, [], { col: 'blue', band: 'learn' }),
      H('rsp', 'exp', 'Compare with the holdout group', 'A few customers are deliberately left alone. The gap between the two groups is the proof that the playbook works.', { playbook: c.pb, treated: c.treated, holdout: c.holdout, result: c.lift }, [['Holdout kept out of this contact', 'ok'], ['Result measured against the holdout', 'ok']]),
      H('exp', 'brain', 'Improve models and playbooks', 'What worked flows back into the risk models and the playbook. A person approves every change.', { proposal: c.prop, status: 'for review', approver: 'product owner' }, [], { also: ['risk', 'play'], col: 'blue' })
    ];
  }

  var FL = [
    { id: 'debit', name: 'Auto-debit off', tag: 'VSM', ch: 'voice', lat: ['Real time', 'minutes after the event'],
      sh: { would: 'Call 11:20, WhatsApp link after', team: 'Call next day, 15:40', note: 'VRM acts about a day earlier' },
      hops: [
        H('pay', 'bus', 'Mandate detagged', 'The payments system reports that a customer\'s auto-debit mandate was switched off.', { event: 'mandate.detagged', policy: '••4821', reason: 'bank changed', at: '11:18' }),
        H('bus', 'c36', 'Enrich with history', 'The event is matched to one customer and enriched from Customer 360, which VRM reads but does not own.', { customer: 'Madhuri D.', policy_age_months: 12, annual_premium: '₹30,000', last_touch_days: 9 }),
        H('c36', 'risk', 'Score the risk', 'A lapse-risk model scores how likely this policy is to lapse.', { lapse_risk: 0.82, band: 'high', drivers: ['mandate off', 'no app login in 45 days'] }),
        H('risk', 'dec', 'Choose the action', 'The decision engine picks the action with the best expected save, using the playbook for this moment.', { candidates: ['restore_mandate', 'payment_link'], chosen: 'restore_mandate' }, [], { also: ['play'] }),
        REC({ decision_id: 'D-90214', customer: 'Madhuri D.', whom: 'policy ••4821', how: ['voice', 'whatsapp'], what: 'restore auto-debit', when: 'today 11:20', why: ['lapse risk 0.82', 'mandate off'], valid_until: '11:50' }),
        PRE('Consent is checked for each channel and purpose. Caps and quiet hours are checked here to plan well, and again at the gateway to enforce.', { voice: true, whatsapp: true, email: false, touches_this_week: 1, cap: 3, window: '09:00–21:00' },
          [['Voice consent', 'ok'], ['WhatsApp opted in', 'ok'], ['Not on the DND list', 'ok'], ['Email consent', 'no'], ['1 of 3 weekly touches used', 'ok']]),
        ARB('Many teams want to talk to the same customer. The arbiter lets one voice through at a time, ranked by priority.', { queue: ['mandate restore'], other_pending: 0, winner: 'mandate restore' }, [['Nothing else queued for Madhuri', 'ok'], ['Payment at risk ranks first', 'ok']]),
        PLAN('The orchestrator sequences the touches and their fallbacks.', { plan: ['voice now', 'WhatsApp link right after the call', 'SMS reminder at T+24 h if still open'], owner: 'vsm-detag-v1' }),
        GATE('a_vsm', 'Just before acting, VRM checks that the trigger still holds. If Madhuri fixed the mandate an hour ago, the call is dropped.', { recheck: 'mandate still detagged', state_age: '2 s', playbook: 'detag-v1', step: 'call' }, [['Mandate still detagged', 'ok'], ['Decision record still valid', 'ok']]),
        ASK('a_vsm', 'The VSM agent never calls on its own. It asks the gateway to send, with the decision record attached.', { ask: 'send', decision_id: 'D-90214', channel: 'voice', script: 'restore-mandate', language: 'en-IN' }),
        SEND('ch_voice', 'Gateway approves, the call goes out', 'The gateway checks consent, the call window and the weekly cap once more, then issues a one-time token.', { approval_token: 'T-5517', expires: '15 min', fallback: 'whatsapp' }, [['Consent on file', 'ok'], ['11:20 is inside 09:00–21:00', 'ok'], ['Weekly cap not exceeded', 'ok']]),
        H('ch_voice', 'cust', 'The customer answers', 'The call connects. The agent hears the reason and offers to restore the mandate.', { answered: true, duration: '74 s', reason: 'changed bank', intent: 'will restore' }),
        H('orc', 'f_mdt', 'Hand off to the next owner', 'VRM passes the job on with the context. The caller does not need to know how a mandate is registered. Today a person or a system does it; later an agent can.', { request: 'mandate.register', method: 'eNACH', amount: '₹30,000 a year' }, [], { pts: 'of' }),
        H('f_mdt', 'gw', 'The link goes through the gateway too', 'A bot that sends a link needs a token as well. No path to the customer skips the policy check.', { ask: 'send', channel: 'whatsapp', template: 'mandate_link', decision_id: 'D-90214' }, [['Same gateway, same rules', 'ok']], { pts: 'fg' }),
        SEND('ch_wa', 'Gateway approves, link sent on WhatsApp', 'A secure link, expiring in 24 hours, goes to the customer.', { approval_token: 'T-5518', link_expiry: '24 h', status: 'sent' }, [['WhatsApp opted in', 'ok'], ['Inside the window', 'ok'], ['2 of 3 weekly touches used', 'ok']])
      ].concat(LEARN({ col: 'wa', ev: 'mandate.registered', src: 'next owner', out: { event: 'mandate.registered', saved: true }, wp: { timeline_added: 3, reason: 'changed bank', next_best_action: 'none' },
        pb: 'detag-v1', treated: '9,400', holdout: '600', lift: 'mandate restored: +9 pts vs holdout', prop: 'ask for the reason earlier in the call' })) },

    { id: 'policy', name: 'New policy', tag: 'Welcome', ch: 'wa', lat: ['Near real time', 'within the hour'],
      sh: { would: 'WhatsApp welcome 09:30, email kit', team: 'Welcome call after 3 days', note: 'The customer hears from us 3 days sooner' },
      hops: [
        H('pol', 'bus', 'Policy issued', 'The policy system announces a new policy.', { event: 'policy.issued', policy: '••7730', product: 'Term plan', sold: 'online' }),
        H('bus', 'c36', 'Enrich with history', 'Customer 360 knows this is a first-time customer with WhatsApp consent.', { first_time_customer: true, language: 'unknown', whatsapp_consent: true }),
        H('c36', 'dec', 'Decide without a risk score', 'A welcome does not need a risk model. The playbook is enough.', { moment: 'welcome', playbook: 'welcome-v2' }, [], { also: ['play'] }),
        REC({ decision_id: 'D-90377', customer: 'new', whom: 'policy ••7730', how: ['whatsapp', 'email'], what: 'welcome and policy kit', when: 'today 09:30', why: ['first 30 days', 'first-time customer'] }),
        PRE('Consent is checked for each channel and purpose.', { whatsapp: true, email: true, voice: true, touches_this_week: 0, cap: 3 }, [['WhatsApp opted in', 'ok'], ['Email consent', 'ok'], ['Voice consent', 'ok'], ['0 of 3 weekly touches used', 'ok']]),
        ARB('A new customer has nothing else in the queue, so the welcome goes first.', { queue: ['welcome'], other_pending: 0 }, [['Nothing else queued', 'ok'], ['The first 30 days belong to the Welcome agent', 'ok']]),
        PLAN('WhatsApp first, the policy kit by email, a call only if the message goes unread.', { plan: ['WhatsApp welcome now', 'Email policy kit now', 'Voice call at T+1 d if unread'], owner: 'welcome-v2' }),
        GATE('a_wel', 'Just before sending, VRM checks that the policy is still in force and that no complaint has been raised.', { recheck: 'policy active, no open complaint', state_age: '1 s' }, [['Policy still in force', 'ok'], ['No open complaint', 'ok']]),
        ASK('a_wel', 'The Welcome agent owns the first 30 days, but it still has to ask the gateway to send.', { ask: 'send', channel: 'whatsapp', template: 'welcome_01', decision_id: 'D-90377' }),
        SEND('ch_wa', 'Gateway approves, the welcome goes out', 'An approved template opens the conversation, with buttons so the answer is one tap.', { approval_token: 'T-5601', template: 'welcome_01 (approved)', buttons: ['English', 'हिन्दी'] }, [['WhatsApp opted in', 'ok'], ['09:30 is inside the window', 'ok']]),
        H('ch_wa', 'cust', 'The customer replies', 'The reply opens a 24-hour window, so follow-ups can be free-form.', { delivered: true, read: true, reply: 'हिन्दी, evenings' })
      ].concat(LEARN({ col: 'wa', ev: 'preference.set', out: { event: 'preference.set', language: 'hi', best_time: 'evening' }, wp: { preferences_saved: 2, other_teams_ask_again: false },
        pb: 'welcome-v2', treated: '12,000', holdout: '800', lift: 'first-month engagement: +6 pts', prop: 'offer Hindi first in this region' })) },

    { id: 'renewal', name: 'Renewal due', tag: 'Renewal', ch: 'sms', lat: ['Daily batch', 'seven days ahead'],
      sh: { would: 'SMS with pay link at 10:00', team: 'Reminder call at T+5 d', note: 'A cheaper channel, five days earlier' },
      hops: [
        H('col', 'bus', 'Premium due soon', 'Collections reports a premium due in seven days with no mandate.', { event: 'premium.due', due_in_days: 7, amount: '₹30,000', mode: 'manual' }),
        H('bus', 'c36', 'Enrich with history', 'Twelve on-time payments and a preference for WhatsApp.', { pays_on_time: '12 of 12', preferred_channel: 'WhatsApp' }),
        H('c36', 'risk', 'Score the risk', 'A reliable payer, so the risk is moderate.', { lapse_risk: 0.31, band: 'medium' }),
        H('risk', 'dec', 'Choose the action', 'A light reminder with a payment link is enough.', { action: 'remind_with_pay_link' }, [], { also: ['play'] }),
        REC({ decision_id: 'D-90412', whom: 'policy ••4821', how: ['sms', 'whatsapp', 'voice'], what: 'renewal reminder with pay link', when: 'today 10:00', why: ['due in 7 days', 'reliable payer'] }),
        PRE('Consent is checked for each channel and purpose.', { sms: true, whatsapp: true, voice: true, touches_this_week: 0, cap: 3 }, [['SMS consent', 'ok'], ['WhatsApp opted in', 'ok'], ['Voice consent', 'ok'], ['0 of 3 weekly touches used', 'ok']]),
        ARB('Nothing else is queued for this customer, so the reminder goes through.', { queue: ['renewal reminder'], other_pending: 0 }, [['Nothing else queued', 'ok']]),
        PLAN('Cheap and wide first, then escalate only if unpaid.', { plan: ['SMS with pay link now', 'WhatsApp reminder at T+3 d', 'Voice at T+5 d if unpaid'] }),
        GATE('a_ren', 'Just before sending, VRM checks that the premium is still unpaid.', { recheck: 'premium still unpaid', state_age: '3 s' }, [['Premium still unpaid', 'ok'], ['Decision record still valid', 'ok']]),
        H('orc', 'f_pay', 'Create the payment link', 'The next owner creates a secure, expiring link for this premium.', { request: 'pay.link', amount: '₹30,000', expiry: '7 d' }, [], { pts: 'of' }),
        ASK('a_ren', 'The Renewal agent asks the gateway to send the SMS that carries the link.', { ask: 'send', channel: 'sms', template: 'renewal_due', link: 'secure pay link', decision_id: 'D-90412' }),
        SEND('ch_sms', 'Gateway approves, the SMS goes out', 'Only a registered template can go out over SMS, and the gateway knows which are registered.', { approval_token: 'T-5702', template: 'renewal_due (DLT-registered)' }, [['SMS consent', 'ok'], ['Registered template', 'ok'], ['Inside the window', 'ok']]),
        H('ch_sms', 'cust', 'The customer pays', 'The customer opens the link and pays by UPI.', { delivered: true, opened: true, paid_after: '2 h' })
      ].concat(LEARN({ col: 'sms', ev: 'premium.received', src: 'collections', out: { event: 'premium.received', via: 'UPI' }, wt: 'Write back, stop the reminders',
        wd: 'The rest of the plan is cancelled, so nobody reminds a customer who has already paid.', wp: { reminders_cancelled: 2, timeline_added: 2 },
        pb: 'renewal-v1', treated: '48,000', holdout: '2,500', lift: 'paid on time: +4 pts', prop: 'send the SMS one day later' })) },

    { id: 'complaint', name: 'Complaint', tag: 'Escalation', ch: 'alert', lat: ['Real time', 'seconds'],
      sh: { would: 'Person calls within 30 min, leadership told', team: 'Ticket picked up next morning', note: 'Shows the delay VRM would remove' },
      hops: [
        H('grv', 'bus', 'Complaint raised', 'The grievance desk logs a complaint.', { event: 'complaint.raised', severity: 'high', category: 'service delay', sentiment: -0.8 }),
        H('bus', 'c36', 'Enrich with history', 'This is a six-year, high-value customer with no open case.', { segment: 'high value', tenure_years: 6, open_cases: 0 }),
        H('c36', 'risk', 'Score the risk', 'High risk of escalating to the regulator.', { complaint_risk: 0.91, regulator_escalation_risk: 'high' }),
        H('risk', 'dec', 'Skip the bot', 'For a severe case the right first touch is a person.', { action: 'escalate_to_person', bot: false }, [], { also: ['play'] }),
        REC({ decision_id: 'D-90530', whom: 'complaint C-4471', how: ['human', 'alert'], what: 'person calls, leadership told', when: 'within 30 min', why: ['severity high', 'regulator risk 0.91'] }),
        PRE('A service-critical call is allowed, even for a number on the DND list. Quiet hours still apply.', { phone_consent: true, service_critical: true, cap: 'bypassed', window: '09:00–21:00' },
          [['Phone consent on file', 'ok'], ['Service-critical contact', 'ok'], ['Cap bypassed for service-critical', 'ok']]),
        ARB('With a severe complaint open, a person leads. The arbiter freezes every other nudge for this customer, so no cheerful reminder lands on an angry customer.',
          { frozen: ['renewal nudges', 'birthday greeting', 'cross-sell'], for: '14 days or until closed' }, [['Renewal nudges frozen', 'warn'], ['Birthday greeting frozen', 'warn'], ['A named person owns the case', 'ok']], { held: ['a_ren', 'a_bday'] }),
        PLAN('A person calls fast, leadership is told now, and a written note follows.', { plan: ['Person calls within 30 min', 'Leadership alert now', 'Written follow-up at T+24 h'] }),
        GATE('a_cmp', 'The recovery agent routes the case. It does not try to talk to the customer itself.', { playbook: 'recovery-severe-v1', recheck: 'case still open', state_age: '2 s' }, [['Case still open', 'ok'], ['No resolution logged yet', 'ok']]),
        ASK('a_cmp', 'Even a person-to-customer call is requested through the gateway, so the audit trail is complete.', { ask: 'send', channels: ['human', 'alert'], decision_id: 'D-90530' }),
        SEND('ch_human', 'Gateway approves, a person is queued', 'The case goes to the senior service desk with the full history attached.', { approval_token: 'T-5810', queue: 'senior service desk', sla: '30 min', context: 'full history attached' }, [['Inside the call window', 'ok'], ['Service-critical: cap bypassed', 'ok']]),
        SEND('ch_alert', 'Leadership is alerted', 'A short alert reaches the service head: high value, high severity.', { to: 'Service head', why: 'high value and high severity' }, [['Internal contact: no customer consent needed', 'ok']], { col: 'alert' }),
        H('ch_human', 'cust', 'A person calls', 'The customer does not have to repeat the story.', { call: 'connected', owner: 'named person', next_step: 'written summary' })
      ].concat(LEARN({ col: 'human', ev: 'case.progress', src: 'service desk', out: { event: 'case.progress', status: 'owned' }, wt: 'Write back, track to closure',
        wd: 'The case owner, the SLA clock and the leadership alert are visible to every team.', wp: { case_owner: 'named', sla_clock: 'running', leadership_notified: true },
        pb: 'recovery-severe-v1', treated: 'all severe cases', holdout: 'none: severe cases are never held out', lift: 'tracked as time to resolve', prop: 'alert leadership at 20 min, not 30' })) },

    { id: 'unreach', name: 'Unreachable', tag: 'Contactability', ch: 'wa', lat: ['Hourly batch', 'within the day'],
      sh: { would: 'WhatsApp confirm-number at 10:30', team: 'Fourth call attempt', note: 'A different channel instead of more calls' },
      hops: [
        H('tel', 'bus', 'Three calls unanswered', 'Telephony reports repeated failed attempts.', { event: 'call.failed', attempts: 3, last_outcome: 'no answer' }),
        H('bus', 'c36', 'Enrich with history', 'One number on file, last verified long ago.', { numbers_on_file: 1, last_verified: '14 months ago' }),
        H('c36', 'risk', 'Score the risk', 'The customer may simply never answer unknown numbers.', { contactability_risk: 'high', voice_answered: '0 of 3' }),
        H('risk', 'dec', 'Change the channel', 'Another call will not help. Try a channel the customer already uses.', { action: 'switch_channel', from: 'voice', to: 'whatsapp' }, [], { also: ['play'] }),
        REC({ decision_id: 'D-90618', whom: 'policy ••5520', how: ['whatsapp', 'sms'], what: 'confirm contact details', when: 'today 10:30', why: ['0 of 3 calls answered', 'one number on file'] }),
        PRE('Consent is checked for each channel and purpose.', { whatsapp: true, sms: true, voice: 'consent, never answers', touches_this_week: 2, cap: 3 },
          [['WhatsApp opted in', 'ok'], ['SMS consent', 'ok'], ['Voice: consent but never answers', 'warn'], ['2 of 3 weekly touches used', 'ok']]),
        ARB('Two touches are already used this week. The arbiter lets the most useful one through and parks the rest.', { queue: ['confirm number', 'cross-sell'], winner: 'confirm number', parked: ['cross-sell'] }, [['Confirm-number outranks cross-sell', 'ok'], ['Cross-sell parked until next week', 'warn']]),
        PLAN('One WhatsApp question now, an SMS nudge later.', { plan: ['WhatsApp confirm-number now', 'SMS nudge at T+2 d', 'Email at T+2 d'] }),
        GATE('a_con', 'The agent\'s only job is to find a working channel.', { playbook: 'contactability-v1', recheck: 'still unreachable', state_age: '4 s' }, [['Still unreachable', 'ok'], ['No new number since', 'ok']]),
        ASK('a_con', 'The Contactability agent asks the gateway to send one short question.', { ask: 'send', channel: 'whatsapp', template: 'confirm_contact', decision_id: 'D-90618' }),
        SEND('ch_wa', 'Gateway approves, the question goes out', 'A short question with a one-tap answer.', { approval_token: 'T-5933', question: 'Is this still your best number?' }, [['WhatsApp opted in', 'ok'], ['Inside the window', 'ok'], ['3 of 3 weekly touches used', 'warn']]),
        H('ch_wa', 'cust', 'The customer replies', 'The customer sends a new number and verifies it with a code.', { reply: 'new number', verified: 'OTP' }),
        H('orc', 'f_sr', 'Update the contact details', 'The next owner saves the verified number to every system that holds one.', { request: 'contact.update', systems_updated: 4 }, [], { pts: 'of' })
      ].concat(LEARN({ col: 'wa', ev: 'contact.updated', src: 'service request', out: { event: 'contact.updated', verified: true }, wp: { best_channel: 'whatsapp', voice_attempts_paused: true },
        pb: 'contactability-v1', treated: '7,000', holdout: '500', lift: 'customers reached: +22 pts', prop: 'ask on WhatsApp after the 2nd missed call' })) },

    { id: 'bday', name: 'Birthday', tag: 'Engagement', ch: 'wa', lat: ['Daily batch', 'ready by 10:00'],
      sh: { would: 'WhatsApp greeting at 10:00', team: 'No greeting sent', note: 'A moment the team never reaches' },
      hops: [
        H('pol', 'bus', 'A birthday', 'The policy system emits a date-based moment.', { event: 'customer.birthday', date_match: true }),
        H('bus', 'c36', 'Enrich with history', 'No open complaint and nothing sent for a month.', { open_complaint: false, last_touch_days: 34, tone: 'warm' }),
        H('c36', 'dec', 'Check the moment is welcome', 'This is an engagement moment, so the rules are stricter.', { eligible: true, kind: 'engagement' }, [], { also: ['play'] }),
        REC({ decision_id: 'D-90702', whom: 'customer', how: ['whatsapp'], what: 'birthday greeting', when: 'today 10:00', why: ['engagement moment', 'opted in'] }),
        PRE('An engagement message needs opt-in, and a number on the DND list cannot be called.', { whatsapp: true, voice: false, reason: 'DND (engagement)', touches_this_week: 1, cap: 3 },
          [['WhatsApp opted in', 'ok'], ['Voice: number on DND list', 'no'], ['1 of 3 weekly touches used', 'ok']]),
        ARB('One short message fits well inside the limits. The blocked call is recorded, not retried.', { queue: ['birthday greeting'], suppressed: ['voice: DND'] }, [['Nothing else queued', 'ok'], ['Voice recorded as suppressed', 'warn']]),
        PLAN('One WhatsApp line at 10:00.', { plan: ['WhatsApp greeting at 10:00'], suppressed: ['voice: DND'] }),
        GATE('a_bday', 'The agent owns the tone: personal, no sales push. VRM checks nothing has changed.', { playbook: 'birthday-v1', recheck: 'no open complaint', state_age: '2 s' }, [['No open complaint', 'ok'], ['Policy still active', 'ok']]),
        ASK('a_bday', 'The Birthday agent asks the gateway to send one line.', { ask: 'send', channel: 'whatsapp', template: 'birthday_01', decision_id: 'D-90702' }),
        SEND('ch_wa', 'Gateway approves, the greeting goes out', 'An approved template, one line, no sales push.', { approval_token: 'T-6011', template: 'birthday_01', sales_push: false }, [['WhatsApp opted in', 'ok'], ['10:00 is inside the window', 'ok']]),
        H('ch_wa', 'cust', 'The customer reads it', 'The message is read within minutes.', { read: true, reaction: 'thanks' })
      ].concat(LEARN({ col: 'wa', ev: 'touch.completed', out: { event: 'touch.completed', kind: 'greeting' }, wd: 'The touch is logged and counts toward the weekly cap.', wp: { touch_logged: true, counts_toward_cap: true },
        pb: 'birthday-v1', treated: '20,000', holdout: '1,000', lift: 'later renewal: +3 pts', prop: 'send at 09:00 to working customers' })) },

    { id: 'clash', name: 'Same-day clash', tag: 'Arbiter', ch: 'sms', lat: ['Real time', 'seconds'],
      sh: { would: 'Renewal SMS now, greeting tomorrow', team: 'Both sent within minutes', note: 'Two messages on one morning, avoided' },
      hops: [
        H('col', 'bus', 'Premium due in seven days', 'Collections reports a premium due soon.', { event: 'premium.due', due_in_days: 7, amount: '₹30,000' }),
        H('pol', 'bus', 'A birthday, the same morning', 'A second system reports something for the same customer within a minute.', { event: 'customer.birthday', date_match: true }),
        H('bus', 'c36', 'Merge by customer', 'Both events are matched to one customer. Teams that work alone would each send their own message.', { customer: 'Madhuri D.', events: ['premium.due', 'customer.birthday'], merged: true }, [['Two events, one customer', 'warn']]),
        H('c36', 'risk', 'Score the risk', 'The renewal matters more than a greeting, and the model knows it.', { renewal_risk: 0.31, greeting_value: 'low' }),
        H('risk', 'dec', 'Two candidate actions', 'The engine proposes both, each with its expected value.', { candidates: [{ action: 'renewal_reminder', value: 'high' }, { action: 'birthday_greeting', value: 'low' }] }, [], { also: ['play'] }),
        REC({ decision_ids: ['D-91010', 'D-91011'], whom: 'Madhuri D.', what: ['renewal reminder', 'birthday greeting'], note: 'two records, one customer' }, 'Write both decision records', 'Each candidate becomes its own record, so the arbiter can rank them and each can be audited.'),
        PRE('Consent covers both messages.', { sms: true, whatsapp: true, touches_this_week: 1, cap: 3 }, [['Consent on file for both', 'ok'], ['1 of 3 weekly touches used', 'ok']]),
        ARB('One voice, not two. The renewal outranks a greeting, so the greeting waits a day instead of landing on top of it.',
          { ranked: [{ id: 'D-91010', priority: 1 }, { id: 'D-91011', priority: 2 }], winner: 'D-91010', release: 'tomorrow 10:00' },
          [['Renewal outranks a greeting', 'ok'], ['Birthday held until tomorrow, 10:00', 'warn'], ['Only 1 of 2 goes out today', 'ok']], { held: ['a_bday'] }),
        PLAN('The renewal plan goes ahead. The greeting stays in the queue with its release time.', { plan: ['SMS with pay link now'], queued: ['WhatsApp greeting tomorrow 10:00'] }),
        GATE('a_ren', 'Just before sending, VRM checks that the premium is still unpaid.', { recheck: 'premium still unpaid', state_age: '2 s' }, [['Premium still unpaid', 'ok'], ['Decision record still valid', 'ok']]),
        ASK('a_ren', 'The Renewal agent asks the gateway to send. The Birthday agent is waiting its turn.', { ask: 'send', channel: 'sms', template: 'renewal_due', decision_id: 'D-91010' }),
        SEND('ch_sms', 'Gateway approves, the SMS goes out', 'The gateway checks the rules again and issues a token.', { approval_token: 'T-6120', template: 'renewal_due (DLT-registered)' }, [['SMS consent', 'ok'], ['Registered template', 'ok'], ['Inside the window', 'ok']]),
        H('ch_sms', 'cust', 'The customer pays', 'One clear message, one clear action.', { delivered: true, opened: true, paid_after: '1 h' })
      ].concat(LEARN({ col: 'sms', ev: 'premium.received', src: 'collections', out: { event: 'premium.received', via: 'UPI' }, wt: 'Write back, release the greeting', wd: 'The payment is recorded and the held birthday greeting is released for tomorrow.', wp: { reminders_cancelled: 2, greeting_release: 'tomorrow 10:00' },
        pb: 'arbiter-priority-v1', treated: '5,000', holdout: '500', lift: 'messages stopped within a day of each other: down by half', prop: 'rank a payment above any greeting, always' })) }
  ];
  VRM.flows = FL;

  /* the two other modes: suggest (a person approves) and shadow (record, send nothing) */
  var SUGGEST = H('orc', 'gov', 'A person approves the plan', 'In suggest mode VRM proposes and a person approves each plan, with the reasons in front of them. Only then does it go on.',
    { mode: 'suggest', approver: 'service desk lead', decision: 'approved', waited: '4 min' }, [['Plan shown with reasons', 'ok'], ['Approved by a named person', 'ok']], { pts: 'gv', col: 'human', band: 'decide' });
  function shadowTail(f) {
    return [
      H('orc', 'shd', 'Stop here: record, send nothing', 'In shadow mode VRM decides as usual but sends nothing. Its plan is stored next to what the team really did.', { mode: 'shadow', would_do: f.sh.would, sent: false }, [['Nothing reaches the customer', 'ok'], ['Decision record kept', 'ok']], { col: 'blue' }),
      H('shd', 'exp', 'Compare with what the team did', 'After a few weeks the shadow decisions are compared with the real results. This is how trust is earned cheaply.', { vrm_would: f.sh.would, team_did: f.sh.team, finding: f.sh.note }, [['Compared on real cases', 'ok'], ['No customer was touched', 'ok']], { col: 'blue' }),
      H('exp', 'brain', 'Learn from the differences', 'The gaps show where the rules or the models need to change, before anyone is contacted.', { next: 'move to suggest mode for this playbook', condition: 'agreement above the agreed bar', approver: 'product owner' }, [], { also: ['risk', 'play'], col: 'blue' })
    ];
  }
  function build(f, mode) {
    if (mode === 'act') return f.hops;
    var gi = 0; f.hops.some(function (h, i) { if (h.gate) { gi = i; return true; } return false; });
    var pre = f.hops.slice(0, gi);
    return mode === 'suggest' ? pre.concat([SUGGEST], f.hops.slice(gi)) : pre.concat(shadowTail(f));
  }

  /* ---------------- hop helpers ---------------- */
  function hopPts(h) {
    if (h.pts === 'ret') return ptsRet();
    if (h.pts === 'of') return ptsOF(h.b);
    if (h.pts === 'fg') return ptsFG(h.a);
    if (h.pts === 'gv') return ptsGV();
    return autoPts(h.a, h.b);
  }
  function hopColor(h) {
    if (h.col === 'blue') return '#1D5FD0';
    if (h.col && VRM.CH[h.col]) return VRM.CH[h.col].color;
    var A = N[h.a], B = N[h.b];
    if (B.ch) return VRM.CH[B.ch].color;
    if (A.ch) return VRM.CH[A.ch].color;
    return '#1D5FD0';
  }
  function hopBand(h) {
    if (h.band) return h.band;
    var A = N[h.a], B = N[h.b];
    if (A.band === 'sense') return 'sense';
    if (A.band === 'learn' || B.band === 'learn') return 'learn';
    return B.band === 'cust' ? 'act' : B.band;
  }
  function rounded(p, r) {
    var q = [p[0]];
    for (var i = 1; i < p.length; i++) if (Math.hypot(p[i][0] - q[q.length - 1][0], p[i][1] - q[q.length - 1][1]) > 0.5) q.push(p[i]);
    var d = 'M' + q[0][0] + ' ' + q[0][1];
    for (i = 1; i < q.length - 1; i++) {
      var a = q[i - 1], b = q[i], c = q[i + 1];
      var l1 = Math.hypot(b[0] - a[0], b[1] - a[1]), l2 = Math.hypot(c[0] - b[0], c[1] - b[1]), rr = Math.min(r, l1 / 2, l2 / 2);
      d += ' L' + (b[0] - (b[0] - a[0]) / l1 * rr) + ' ' + (b[1] - (b[1] - a[1]) / l1 * rr) + ' Q' + b[0] + ' ' + b[1] + ' ' + (b[0] + (c[0] - b[0]) / l2 * rr) + ' ' + (b[1] + (c[1] - b[1]) / l2 * rr);
    }
    return d + ' L' + q[q.length - 1][0] + ' ' + q[q.length - 1][1];
  }

  /* ---------------- payload as coloured JSON ---------------- */
  function jv(v) {
    if (Array.isArray(v)) return '<span class="j-p">[</span>' + v.map(jv).join('<span class="j-p">, </span>') + '<span class="j-p">]</span>';
    if (v && typeof v === 'object') return '<span class="j-p">{ </span>' + Object.keys(v).map(function (k) { return '<span class="j-k">' + esc(k) + '</span><span class="j-p">: </span>' + jv(v[k]); }).join('<span class="j-p">, </span>') + '<span class="j-p"> }</span>';
    if (typeof v === 'string') return '<span class="j-s">"' + esc(v) + '"</span>';
    if (typeof v === 'number') return '<span class="j-n">' + v + '</span>';
    return '<span class="j-b">' + v + '</span>';
  }
  function json(o) {
    return Object.keys(o).map(function (k) { return '<div><span class="j-k">' + esc(k) + '</span><span class="j-p">: </span>' + jv(o[k]) + '</div>'; }).join('');
  }

  /* ---------------- page ---------------- */
  var MODES = {
    act: '', shadow: 'Shadow mode: VRM decides, nothing is sent',
    suggest: 'Suggest mode: a person approves each plan'
  };

  VRM.pages.flows = {
    nav: 'How it works', icon: 'flow', title: 'How it works: seven real data flows', noHead: true,
    sub: 'Pick a moment and follow the data. Each step shows what moves, what is checked and what is decided.',
    mount: function (page, act) {
      var dead = false, raf = 0;
      page.innerHTML =
        '<div class="fl">' +
          '<div class="fl-bar">' +
            '<div class="seg" id="fsel" role="group" aria-label="Choose a flow">' +
              FL.map(function (f, i) { return '<button type="button" data-i="' + i + '"><i style="background:' + VRM.CH[f.ch].color + '"></i>' + f.name + '</button>'; }).join('') +
            '</div>' +
            '<div class="fl-mode"><span class="fl-lbl">Autonomy</span><div class="seg sm" id="fmode" role="group" aria-label="How much VRM does on its own">' +
              '<button type="button" data-m="shadow" title="VRM decides, nothing is sent. Compare with the team.">Shadow</button>' +
              '<button type="button" data-m="suggest" title="VRM proposes, a person approves each plan.">Suggest</button>' +
              '<button type="button" data-m="act" class="on" title="VRM acts, inside the rules, and everything is logged.">Act</button>' +
            '</div></div>' +
          '</div>' +
          '<div class="fl-dia card" id="fdia"><svg id="fsvg" viewBox="0 0 ' + VW + ' ' + VH + '" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Architecture diagram in four bands: sense, decide, act and learn"></svg></div>' +
          '<div class="fl-info card">' +
            '<div class="fl-top">' +
              '<div class="fl-ctl">' +
                '<button class="icon-btn" id="fprev" type="button" aria-label="Previous step" title="Previous step (←)">' + ic('prev', 18) + '</button>' +
                '<button class="icon-btn pri" id="fplay" type="button" aria-label="Pause" title="Play or pause (space)"></button>' +
                '<button class="icon-btn" id="fnext" type="button" aria-label="Next step" title="Next step (→)">' + ic('next', 18) + '</button>' +
                '<div class="seg sm" id="fspd" role="group" aria-label="Speed"><button data-s="0.5" type="button">0.5×</button><button data-s="1" class="on" type="button">1×</button><button data-s="2" type="button">2×</button></div>' +
                '<div class="seg sm" id="fauto" role="group" aria-label="Playback style"><button data-a="1" class="on" type="button">Auto</button><button data-a="0" type="button" title="Step by step: nothing moves until you press next">Step</button></div>' +
              '</div>' +
              '<div class="fl-steps" id="fsteps" role="tablist" aria-label="Steps"></div>' +
            '</div>' +
            '<div class="fl-det">' +
              '<div class="fl-txt"><div class="fl-n" id="fn"></div><h3 id="ft"></h3><p id="fd"></p><div class="fl-chk" id="fc"></div></div>' +
              '<div class="fl-pay"><div class="fl-ph"><span><i></i><i></i><i></i>Data at this step</span><em>illustrative</em></div><div class="json mono" id="fj"></div></div>' +
            '</div>' +
          '</div>' +
        '</div>';

      var svg = $('#fsvg', page), dia = $('#fdia', page);
      var gBand = el('g', {}, svg), gWire = el('g', {}, svg), gHot = el('g', {}, svg), gNode = el('g', {}, svg), gTop = el('g', {}, svg);

      /* ---------- static drawing ---------- */
      function tip(path, color, cls, parent) {
        var L = path.getTotalLength(), e = path.getPointAtLength(L), p = path.getPointAtLength(Math.max(0, L - 5));
        var ang = Math.atan2(e.y - p.y, e.x - p.x) * 180 / Math.PI;
        return el('path', { d: 'M-7.5 -4.4 L0.5 0 L-7.5 4.4 Z', fill: color, 'class': cls, transform: 'translate(' + e.x + ' ' + e.y + ') rotate(' + ang + ')' }, parent);
      }
      function bandHead(x, band, num, label) {
        var g = el('g', { 'class': 'bh' }, gBand);
        el('circle', { cx: x + 9, cy: 22, r: 9, fill: BANDC[band] }, g);
        var n = el('text', { x: x + 9, y: 25.4, 'text-anchor': 'middle', 'class': 'bh-n' }, g); n.textContent = num;
        var t = el('text', { x: x + 25, y: 26, 'class': 'col-t' }, g); t.textContent = label;
      }
      function zone(x, y, w, h, band, num, label) {
        el('rect', { x: x, y: y, width: w, height: h, rx: 16, 'class': 'zone' }, gBand);
        el('circle', { cx: x + 24, cy: y + h - 18, r: 7.5, fill: BANDC[band] }, gBand);
        var n = el('text', { x: x + 24, y: y + h - 15, 'text-anchor': 'middle', 'class': 'bh-n sm' }, gBand); n.textContent = num;
        var t = el('text', { x: x + 38, y: y + h - 14.5, 'class': 'col-t' }, gBand); t.textContent = label;
      }
      function drawBands() {
        el('rect', { x: 24, y: 40, width: 152, height: 370, rx: 20, 'class': 'panel' }, gBand);
        el('rect', { x: 652, y: 40, width: 172, height: 370, rx: 20, 'class': 'panel' }, gBand);
        el('rect', { x: 884, y: 40, width: 152, height: 370, rx: 20, 'class': 'panel' }, gBand);
        bandHead(24, 'sense', '1', 'SENSE');
        bandHead(258, 'decide', '2', 'DECIDE');
        bandHead(664, 'act', '3', 'ACT');
        var ct = el('text', { x: 1064, y: 26, 'class': 'col-t' }, gBand); ct.textContent = 'CUSTOMER';
        zone(24, 466, 582, 100, 'learn', '4', 'LEARN · close the loop');
        zone(622, 466, 554, 100, 'act', '3', 'ACT · next owners');
        var ft = el('text', { x: 1160, y: 551.5, 'text-anchor': 'end', 'class': 'foot-t' }, gBand);
        ft.textContent = 'Illustrative boxes, not HDFC Life\'s actual systems';
      }
      function chipIco(g, x, y, name) {
        el('rect', { x: x, y: y, width: 24, height: 24, rx: 7, 'class': 'chip' }, g);
        var ig = el('g', { transform: 'translate(' + (x + 4.5) + ' ' + (y + 4.5) + ') scale(.625)', 'class': 'ico' }, g);
        ig.innerHTML = VRM.icons[name] || '';
      }
      function badges(g, n) {
        var t = el('g', { 'class': 'tk', transform: 'translate(' + (n.x + n.w - 3) + ' ' + (n.y + 3) + ')' }, g);
        el('circle', { r: 7.5 }, t); el('path', { d: 'M-3.3 .3L-1 2.6L3.5 -2.1', 'class': 'tkp' }, t);
        var hb = el('g', { 'class': 'hb', transform: 'translate(' + (n.x + n.w - 6) + ' ' + (n.y - 2) + ')' }, g);
        el('rect', { x: -44, y: -9, width: 48, height: 17, rx: 8.5 }, hb);
        var tx = el('text', { x: -20, y: 3, 'text-anchor': 'middle' }, hb); tx.textContent = 'held';
      }
      function box(g, n, rx) {
        el('rect', { x: n.x, y: n.y + 2.5, width: n.w, height: n.h, rx: rx, 'class': 'sh' }, g);
        el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: rx, 'class': 'box' }, g);
      }

      var nEl = {};
      function drawNodes() {
        var B = N.brain, bg = el('g', { 'class': 'nd brain', 'data-id': 'brain' }, gNode);
        el('rect', { x: B.x, y: B.y + 2.5, width: B.w, height: B.h, rx: 20, 'class': 'sh' }, bg);
        el('rect', { x: B.x, y: B.y, width: B.w, height: B.h, rx: 20, 'class': 'brain-box' }, bg);
        var bt = el('text', { x: B.x + 14, y: B.y + 24, 'class': 'brain-t' }, bg); bt.textContent = 'VRM · INTELLIGENCE LAYER';
        var br = el('text', { x: B.x + B.w - 12, y: B.y + 24, 'text-anchor': 'end', 'class': 'brain-r' }, bg); br.textContent = 'decides · never sends';
        nEl.brain = bg;

        Object.keys(N).forEach(function (id) {
          var n = N[id]; if (id === 'brain') return;
          var g = el('g', { 'class': 'nd ' + n.k + (n.ghost ? ' ghost' : ''), 'data-id': id }, gNode);
          if (n.ch) g.setAttribute('style', '--c:' + VRM.CH[n.ch].color + ';--t:' + VRM.CH[n.ch].tint);
          if (n.k === 'bus' || n.k === 'gw') {
            box(g, n, 12);
            if (n.k === 'gw') { var lg = el('g', { transform: 'translate(' + (n.x + 8) + ' ' + (n.y + 9) + ') scale(.67)', 'class': 'ico gwico' }, g); lg.innerHTML = VRM.icons.lock; }
            var vt = el('text', { 'class': 'bus-t', transform: 'translate(' + (n.x + n.w / 2 + 3.6) + ' ' + (n.y + n.h / 2 + (n.k === 'gw' ? 16 : 0)) + ') rotate(-90)', 'text-anchor': 'middle' }, g);
            vt.textContent = n.k === 'bus' ? 'EVENT BUS · normalise · dedupe · enrich' : 'POLICY GATEWAY · consent · caps · token';
          } else if (n.k === 'gov') {
            box(g, n, 8);
            var gt = el('text', { x: n.x + n.w / 2, y: n.y + n.h / 2 + 3.4, 'text-anchor': 'middle', 'class': 'gov-t' }, g); gt.textContent = n.t;
          } else if (n.k === 'rec') {
            box(g, n, 9);
            el('rect', { x: n.x, y: n.y + 6, width: 4, height: n.h - 12, rx: 2, 'class': 'bar' }, g);
            chipIco(g, n.x + 12, n.y + 3, n.i);
            var rt = el('text', { x: n.x + 46, y: n.y + 19.5, 'class': 'n-t' }, g); rt.textContent = n.t;
            var rs = el('text', { x: n.x + n.w - 12, y: n.y + 19.5, 'text-anchor': 'end', 'class': 'n-s' }, g); rs.textContent = n.s;
          } else if (n.k === 'dec') {
            box(g, n, 12);
            chipIco(g, n.x + 12, n.y + 11, n.i);
            var t1 = el('text', { x: n.x + 46, y: n.y + 26, 'class': 'n-t big' }, g); t1.textContent = n.t;
            var t2 = el('text', { x: n.x + 46, y: n.y + 39, 'class': 'n-s' }, g); t2.textContent = n.s;
            ['Whom', 'How', 'What', 'When', 'Why'].forEach(function (w, i) {
              var px = n.x + 15 + i * 64;
              el('rect', { x: px, y: n.y + 49, width: 58, height: 20, rx: 10, 'class': 'dpill' }, g);
              var pt = el('text', { x: px + 29, y: n.y + 62.6, 'text-anchor': 'middle', 'class': 'dpill-t' }, g); pt.textContent = w;
            });
          } else if (n.k === 'mod') {
            box(g, n, 11);
            chipIco(g, n.x + 10, n.y + 7, n.i);
            var m1 = el('text', { x: n.x + 11, y: n.y + 44.5, 'class': 'n-t' }, g); m1.textContent = n.t;
            var m2 = el('text', { x: n.x + 11, y: n.y + 56, 'class': 'n-s' }, g); m2.textContent = n.s;
            badges(g, n);
          } else if (n.k === 'cust') {
            box(g, n, 18);
            el('circle', { cx: n.x + n.w / 2, cy: n.y + 44, r: 26, 'class': 'avatar' }, g);
            var ia = el('g', { transform: 'translate(' + (n.x + n.w / 2 - 15) + ' ' + (n.y + 29) + ') scale(1.25)', 'class': 'ico' }, g); ia.innerHTML = VRM.icons.person;
            var ct = el('text', { x: n.x + n.w / 2, y: n.y + 96, 'text-anchor': 'middle', 'class': 'n-t big' }, g); ct.textContent = n.t;
            var cs = el('text', { x: n.x + n.w / 2, y: n.y + 113, 'text-anchor': 'middle', 'class': 'n-s' }, g); cs.textContent = n.s;
          } else {
            box(g, n, 11);
            if (n.ch) el('rect', { x: n.x, y: n.y + 7, width: 4, height: n.h - 14, rx: 2, 'class': 'bar' }, g);
            chipIco(g, n.x + 11, n.y + 7, n.i);
            var a = el('text', { x: n.x + 44, y: n.y + 17, 'class': 'n-t' }, g); a.textContent = n.t;
            var b = el('text', { x: n.x + 44, y: n.y + 30, 'class': 'n-s' }, g); b.textContent = n.s;
            badges(g, n);
          }
          nEl[id] = g;
        });
      }
      drawBands();
      drawNodes();

      /* base wiring: union of every hop path in every flow and mode */
      var seen = {}, wires = {};
      var wkey = function (h) { return h.a + '>' + h.b + (h.pts || ''); };
      FL.reduce(function (acc, f) { return acc.concat(f.hops); }, [SUGGEST].concat(shadowTail(FL[0]))).forEach(function (h) {
        var key = wkey(h); if (seen[key]) return; seen[key] = 1;
        var wp = el('path', { d: rounded(hopPts(h), 9), 'class': 'wire' }, gWire);
        wires[key] = [wp, tip(wp, '#CBD5E6', 'wtip', gWire)];
      });
      /* only the wires this flow uses stay visible, so the picture is never a tangle */
      function syncWires() {
        var on = {}; hops.forEach(function (h) { on[wkey(h)] = 1; });
        Object.keys(wires).forEach(function (k) { wires[k].forEach(function (p) { p.classList.toggle('off', !on[k]); }); });
      }

      /* ---------- clock ---------- */
      var vt = 0, last = performance.now(), playing = !VRM.reduced, auto = true, speed = 1, tok = 0, waiters = [], inflight = 0;
      function frame(t) {
        var dt = Math.min(64, t - last); last = t;
        if (playing) vt += dt * speed;
        for (var i = waiters.length - 1; i >= 0; i--) {
          var w = waiters[i], cancelled = w.tok !== tok;
          var p = cancelled ? 1 : Math.min(1, w.dur <= 0 ? 1 : (vt - w.start) / w.dur);
          if (!cancelled && w.fn) w.fn(p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
          if (p >= 1) { waiters.splice(i, 1); w.res(); }
        }
        if (!dead) raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      function tween(dur, fn) { return new Promise(function (res) { waiters.push({ start: vt, dur: dur, fn: fn, res: res, tok: tok, forced: false }); }); }
      /* a step the person asked for runs even while paused */
      function tweenForced(dur, fn) {
        return new Promise(function (res) {
          var s = performance.now(), my = tok;
          (function tick(now) {
            if (dead || my !== tok) { res(); return; }
            var p = Math.min(1, (now - s) / (dur / speed));
            fn && fn(p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2);
            if (p >= 1) res(); else requestAnimationFrame(tick);
          })(s);
        });
      }

      /* ---------- state ---------- */
      var fi = 0, hi = -1, mode = 'act', flow = FL[0], hops = build(flow, mode), packet = null;

      function members() { var s = { brain: 1 }; hops.forEach(function (h) { s[h.a] = 1; s[h.b] = 1; (h.also || []).forEach(function (x) { s[x] = 1; }); (h.held || []).forEach(function (x) { s[x] = 1; }); }); return s; }
      var wasAct = {};
      /* phase 'go': the sender is lit while the packet travels; 'end': the receiver lights as it arrives */
      function setNodes(upTo, phase, pulseIt) {
        var mem = members(), used = {}, actv = {}, held = {}, now = {};
        hops.forEach(function (h, i) {
          if (i < upTo) { used[h.a] = 1; used[h.b] = 1; (h.also || []).forEach(function (x) { used[x] = 1; }); }
          if (i === upTo) { actv[h.a] = 1; if (phase !== 'go') actv[h.b] = 1; (h.also || []).forEach(function (x) { actv[x] = 1; }); }
          if (i <= upTo) (h.held || []).forEach(function (x) { held[x] = 1; });
        });
        Object.keys(nEl).forEach(function (id) {
          var g = nEl[id];
          g.classList.toggle('dim', !mem[id]);
          g.classList.toggle('held', !!held[id]);
          g.classList.toggle('used', !!used[id] && !actv[id] && !held[id]);
          g.classList.toggle('act', !!actv[id] && id !== 'brain');
          if (actv[id] && id !== 'brain') now[id] = 1;
        });
        if (pulseIt) Object.keys(now).forEach(function (id) { if (!wasAct[id]) pulse(id); });
        wasAct = now;
        nEl.brain.classList.toggle('act', !!(actv.c36 || actv.risk || actv.dec || actv.rec || actv.elig || actv.arb || actv.pcy || actv.orc || actv.gov || actv.play || (hops[upTo] && hops[upTo].b === 'brain')));
        nEl.gw.classList.toggle('ok', !!(hops[upTo] && hops[upTo].gwok));
      }
      function clearHot() { gHot.innerHTML = ''; gTop.innerHTML = ''; packet = null; wasAct = {}; }
      function pulse(id) {
        var n = N[id]; if (!n || n.tall || id === 'brain') return;
        var r = el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: n.k === 'cust' ? 18 : 12, 'class': 'pulse', stroke: n.ch ? VRM.CH[n.ch].color : '#2E7BEA' }, gTop);
        r.addEventListener('animationend', function () { if (r.parentNode) r.parentNode.removeChild(r); });
      }
      /* older trails fade, so the picture shows where the data is now, not everywhere it has been */
      function ageTrails(cur) {
        gHot.querySelectorAll('.trail').forEach(function (g) {
          var d = cur - (+g.getAttribute('data-i'));
          g.classList.toggle('done', d >= 1); g.classList.toggle('old', d >= 4);
        });
      }
      function drawTrail(i, full, animated) {
        var h = hops[i], c = hopColor(h);
        var g = el('g', { 'class': 'trail' + (full ? ' done' : ''), 'data-i': i }, gHot);
        var d = rounded(hopPts(h), 9);
        var halo = el('path', { d: d, 'class': 'halo', stroke: c }, g);
        var path = el('path', { d: d, 'class': 'hot', stroke: c }, g);
        var len = path.getTotalLength();
        [path, halo].forEach(function (p) { p.style.strokeDasharray = len; p.style.strokeDashoffset = animated ? len : 0; });
        path._len = len; path._halo = halo; path._g = g; path._c = c;
        if (!animated) tip(path, c, 'tip', g);
        return path;
      }
      function renderStatic(i) {
        clearHot();
        for (var k = 0; k < i; k++) drawTrail(k, true, false);
        var cur = drawTrail(i, false, false);
        ageTrails(i); setNodes(i, 'end'); setInfo(i); followScroll(i);
        var pt = cur.getPointAtLength(cur._len); placePacket(hops[i], pt.x, pt.y);
      }
      function placePacket(h, x, y) {
        if (!packet) { packet = el('g', {}, gTop); el('circle', { r: 12, 'class': 'pk-halo' }, packet); el('circle', { r: 5.5, 'class': 'pk-core' }, packet); }
        var c = hopColor(h);
        packet.firstChild.setAttribute('fill', c); packet.lastChild.setAttribute('fill', c);
        packet.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
      }

      var DWELL = 1700;
      async function playHop(i, forced) {
        hi = i; var h = hops[i], my = tok, run = forced ? tweenForced : tween;
        ageTrails(i);
        gTop.innerHTML = ''; packet = null;
        setNodes(i, 'go', true); setInfo(i); followScroll(i);
        var p = drawTrail(i, false, true), L = p._len;
        var dur = Math.max(900, L / 160 * 1000);
        await run(dur, function (e) {
          var pt = p.getPointAtLength(L * e);
          p.style.strokeDashoffset = L * (1 - e); p._halo.style.strokeDashoffset = L * (1 - e);
          placePacket(h, pt.x, pt.y);
        });
        if (my !== tok) return;
        tip(p, p._c, 'tip', p._g);
        setNodes(i, 'end', true);
        if (!forced) await tween(DWELL);
      }
      async function runFrom(from) {
        var my = ++tok; inflight = my;
        for (var i = from; i < hops.length; i++) {
          if (my !== tok) return;
          await playHop(i, false);
          if (my !== tok) return;
        }
        if (my === tok) { inflight = 0; playing = false; syncPlay(); }
      }

      /* ---------- UI ---------- */
      var fsteps = $('#fsteps', page), fn = $('#fn', page), ft = $('#ft', page), fd = $('#fd', page), fc = $('#fc', page), fj = $('#fj', page);
      function buildSteps() {
        var out = '', i = 0;
        while (i < hops.length) {
          var b = hopBand(hops[i]), j = i, btn = '';
          while (j < hops.length && hopBand(hops[j]) === b) {
            btn += '<button type="button" role="tab" data-i="' + j + '" aria-label="Step ' + (j + 1) + ': ' + esc(hops[j].t) + '"><span>' + (j + 1) + '</span></button>'; j++;
          }
          out += '<div class="sg" style="--b:' + BANDC[b] + '"><span class="sg-l">' + BANDN[b] + '</span><div class="sg-b">' + btn + '</div></div>';
          i = j;
        }
        fsteps.innerHTML = out;
      }
      var lastTxt = -1;
      function nm(id) { return N[id].t.split(' · ')[0].replace('Eligibility', 'Pre-flight'); }
      function setInfo(i) {
        var h = hops[i], b = hopBand(h), c = hopColor(h);
        $$('button', fsteps).forEach(function (bt, k) { bt.classList.toggle('on', k === i); bt.classList.toggle('done', k < i); bt.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        fn.innerHTML = '<span class="fl-bd" style="--b:' + BANDC[b] + '"><i></i>' + BANDN[b] + '</span>' +
          '<span class="fl-st">Step ' + (i + 1) + ' of ' + hops.length + '</span>' +
          '<span class="chip-ch" style="--c:' + c + ';--t:' + c + '1f">' + esc(nm(h.a)) + ' → ' + esc(nm(h.b)) + '</span>' +
          (mode !== 'act' ? '<span class="fl-md">' + MODES[mode] + '</span>' : '');
        ft.textContent = h.t; fd.textContent = h.d;
        fc.innerHTML = (h.c || []).map(function (k) { return '<span class="ck ' + k[1] + '">' + ic(k[1] === 'no' ? 'cross' : k[1] === 'ok' ? 'tick' : 'alert', 12) + esc(k[0]) + '</span>'; }).join('');
        fj.innerHTML = json(h.p);
        if (lastTxt !== i) { lastTxt = i; [fd, fj].forEach(function (e) { e.classList.remove('swap'); void e.offsetWidth; e.classList.add('swap'); }); }
      }
      function followScroll(i) {
        if (dia.scrollWidth <= dia.clientWidth + 4) return;
        var h = hops[i], r = svg.getBoundingClientRect(), k = r.width / VW;
        dia.scrollTo({ left: Math.max(0, cx(h.b) * k - dia.clientWidth / 2), behavior: VRM.reduced ? 'auto' : 'smooth' });
      }
      var playBtn = $('#fplay', page);
      function syncPlay() {
        playBtn.innerHTML = ic(playing ? 'pause' : 'play', 18);
        playBtn.setAttribute('aria-label', playing ? 'Pause' : (hi >= hops.length - 1 ? 'Replay' : 'Play'));
        $$('#fauto button', page).forEach(function (b) { b.classList.toggle('on', (b.getAttribute('data-a') === '1') === playing); });
      }
      function select(i) {
        tok++; fi = i; flow = FL[i]; hops = build(flow, mode); hi = -1; lastTxt = -1; inflight = 0;
        $$('#fsel button', page).forEach(function (b, k) { b.classList.toggle('on', k === i); });
        buildSteps(); clearHot(); waiters.length = 0; syncWires();
        if (VRM.reduced || !auto) { playing = false; hi = 0; renderStatic(0); syncPlay(); return; }
        playing = true; syncPlay(); runFrom(0);
      }
      /* jump to a step: fully drawn up to it, then wait */
      function goStep(i, animate) {
        i = Math.max(0, Math.min(hops.length - 1, i));
        var prev = hi;
        tok++; waiters.length = 0; playing = false; inflight = 0;
        if (animate && !VRM.reduced && i === prev + 1) {
          if (prev >= 0) renderStatic(prev); else clearHot();
          var my = tok; playHop(i, true).then(function () { if (my === tok) { hi = i; syncPlay(); } });
        } else { hi = i; renderStatic(i); }
        syncPlay();
      }
      function play() {
        if (playing) return;
        var atEnd = hi >= hops.length - 1;
        playing = true; auto = true; syncPlay();
        if (inflight === tok && inflight) return;      /* paused mid-run: just carry on */
        if (atEnd) { clearHot(); runFrom(0); } else { runFrom(hi + 1); }
      }
      function pause() { playing = false; auto = false; syncPlay(); }

      $('#fsel', page).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) select(+b.getAttribute('data-i')); });
      $('#fmode', page).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        mode = b.getAttribute('data-m');
        $$('#fmode button', page).forEach(function (x) { x.classList.toggle('on', x === b); });
        select(fi);
      });
      fsteps.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) goStep(+b.getAttribute('data-i'), false); });
      $('#fprev', page).addEventListener('click', function () { auto = false; goStep(hi - 1, false); });
      $('#fnext', page).addEventListener('click', function () { auto = false; goStep(hi + 1, true); });
      playBtn.addEventListener('click', function () { if (playing) pause(); else play(); });
      $('#fauto', page).addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.getAttribute('data-a') === '1') play(); else pause(); });
      $('#fspd', page).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; speed = +b.getAttribute('data-s');
        $$('#fspd button', page).forEach(function (x) { x.classList.toggle('on', x === b); });
      });
      function onKey(e) {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target && e.target.tagName; if (/INPUT|SELECT|TEXTAREA/.test(t)) return;
        if (e.key === 'ArrowRight') { auto = false; goStep(hi + 1, true); e.preventDefault(); }
        else if (e.key === 'ArrowLeft') { auto = false; goStep(hi - 1, false); e.preventDefault(); }
        else if (e.key === ' ' && !/BUTTON/.test(t)) { if (playing) pause(); else play(); e.preventDefault(); }
      }
      document.addEventListener('keydown', onKey);
      /* pause when the diagram is off-screen (phone scroll, hidden tab) */
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting && playing) { playing = false; syncPlay(); } }, { threshold: 0.05 });
        io.observe(dia); var ioStop = function () { io.disconnect(); };
      }
      window.__vrmFlows = {
        select: select, step: function (i) { goStep(i, false); }, count: function () { return hops.length; },
        mode: function (m) { var b = $('#fmode [data-m="' + m + '"]', page); if (b) b.click(); },
        speed: function (s) { var b = $('#fspd [data-s="' + s + '"]', page); if (b) b.click(); },
        state: function () { return { mode: mode, hi: hi, n: hops.length, playing: playing, speed: speed }; }
      };
      function boot() { if (!dead) select(0); }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot); else boot();
      return function () { dead = true; tok++; cancelAnimationFrame(raf); document.removeEventListener('keydown', onKey); if (ioStop) ioStop(); };
    }
  };
})();
