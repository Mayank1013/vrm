/* How it works: six animated data flows across the VRM architecture. */
(function () {
  'use strict';
  var $ = VRM.$, $$ = VRM.$$, ic = VRM.ic, esc = VRM.esc, el = VRM.svgEl;

  /* ---------------- geometry ---------------- */
  var RY = function (i) { return 40 + 54 * i; }, RH = 42;
  var N = {};
  function node(id, x, y, w, h, t, s, i, k, o) { N[id] = Object.assign({ id: id, x: x, y: y, w: w, h: h, t: t, s: s, i: i, k: k }, o || {}); }

  var SRC = [['pol', 'Policy admin', 'issue · dates', 'doc'], ['pay', 'Payments', 'eNACH · UPI AutoPay', 'wallet'], ['col', 'Collections', 'dues · grace', 'clock'],
    ['grv', 'Grievance desk', 'complaints', 'alert'], ['tel', 'Telephony', 'call outcomes', 'phone'], ['crm', 'CRM', 'requests · contacts', 'users'], ['rsp', 'Outcomes', 'replies · results', 'tick']];
  SRC.forEach(function (s, i) { node(s[0], 10, RY(i), 136, RH, s[1], s[2], s[3], 'src'); });
  node('bus', 158, 40, 36, 366, 'Event bus', '', 'bolt', 'bus', { tall: true });

  node('brain', 208, 28, 342, 334, 'VRM · intelligence layer', '', 'cube', 'brain');
  node('gov', 220, 58, 318, 24, 'Governance · audit log · consent ledger · human override', '', 'doc', 'gov');
  node('c36', 220, 94, 100, 64, 'Customer 360', 'memory', 'db', 'mod');
  node('risk', 331, 94, 100, 64, 'Risk and intent', 'models', 'filter', 'mod');
  node('play', 442, 94, 96, 64, 'Playbook library', '', 'doc', 'mod');
  node('dec', 220, 176, 318, 84, 'Decision engine', 'Whom · How · What · When', 'cube', 'dec');
  node('elig', 220, 278, 100, 64, 'Eligibility and consent', '', 'shield', 'mod');
  node('pcy', 331, 278, 100, 64, 'Contact policy', 'caps · quiet hours · DND', 'clock', 'mod');
  node('orc', 442, 278, 96, 64, 'Orchestrator', 'sequence · retries', 'flow', 'mod');

  var AG = [['a_vsm', 'VSM detag', 'saves auto-debit'], ['a_wel', 'Welcome', 'first 30 days'], ['a_ren', 'Renewal', 'due-date nudges'], ['a_bday', 'Birthday', 'greetings'],
    ['a_con', 'Contactability', 'finds a channel'], ['a_cmp', 'Recovery', 'severe complaints'], ['a_per', 'Persistency bot', 'joins as sub-agent']];
  AG.forEach(function (a, i) { node(a[0], 576, RY(i), 128, RH, a[1], a[2], 'bot', 'agent', { ghost: a[0] === 'a_per' }); });

  var CHN = [['ch_voice', 'voice', 'then a person'], ['ch_wa', 'wa', 'templates · replies'], ['ch_sms', 'sms', 'registered templates'], ['ch_mail', 'mail', 'policy kits'],
    ['ch_push', 'push', 'in-app inbox'], ['ch_human', 'human', 'senior service desk'], ['ch_alert', 'alert', 'severe · high value']];
  CHN.forEach(function (c, i) { node(c[0], 732, RY(i), 128, RH, VRM.CH[c[1]].name, c[2], VRM.CH[c[1]].icon, 'ch', { ch: c[1] }); });

  node('cust', 890, 170, 128, 112, 'Customer', 'Asha K. · policy ••4821', 'person', 'cust', { tall: true });
  node('f_sr', 210, 432, 170, 38, 'Service-request bot', '', 'doc', 'ful');
  node('f_mdt', 398, 432, 170, 38, 'Mandate bot', '', 'wallet', 'ful');
  node('f_pay', 586, 432, 170, 38, 'Payment link', '', 'link', 'ful');

  var cx = function (id) { return N[id].x + N[id].w / 2; }, cy = function (id) { return N[id].y + N[id].h / 2; };
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* the three special routes: outcomes back to the stream, orchestrator to a fulfilment bot, fulfilment bot to customer */
  function ptsRet() { return [[984, 282], [984, 418], [cx('rsp'), 418], [cx('rsp'), N.rsp.y + N.rsp.h]]; }
  function ptsOF(f) { return [[cx('orc'), N.orc.y + N.orc.h], [cx('orc'), 424], [cx(f), 424], [cx(f), 432]]; }
  function ptsFC(f) { return [[cx(f), 470], [cx(f), 477], [930, 477], [930, 282]]; }
  function ptsCF(f) { return ptsFC(f).slice().reverse(); }

  function autoPts(a, b, o) {
    var A = N[a], B = N[b], ay, by, mx;
    if (B.x >= A.x + A.w - 1) {
      by = B.tall ? clamp(cy(a), B.y + 8, B.y + B.h - 8) : cy(b);
      ay = A.tall ? clamp(cy(b), A.y + 8, A.y + A.h - 8) : cy(a);
      mx = (o && o.mx) || (A.x + A.w + B.x) / 2;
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
  var BACK = function (title) { return [
    H('cust', 'rsp', 'The outcome flows back', 'The result returns as an event, so nothing depends on someone remembering to update a record.', title.p, [], { pts: 'ret', col: title.col }),
    H('rsp', 'bus', 'Into the event stream', 'Replies and results re-enter the same stream as every other signal.', { event: 'outcome.recorded', source: title.src || 'customer' }),
    H('bus', 'c36', 'Write back to Customer 360', title.w, title.wp, [], { col: 'blue' })]; };
  var LOG = function (p) { return H('orc', 'gov', 'Log the decision', 'Every decision is written to the audit log with the rules and the consent state it used.', p, [], { light: true }); };

  var FL = [
    { id: 'debit', name: 'Auto-debit off', tag: 'VSM', ch: 'voice', hops: [
      H('pay', 'bus', 'Mandate detagged', 'The payments system reports that a customer\'s auto-debit mandate was switched off.', { event: 'mandate.detagged', policy: '••4821', reason: 'bank changed', at: '11:18' }),
      H('bus', 'c36', 'Enrich with history', 'The event is matched to one customer and enriched from Customer 360.', { customer: 'Asha K.', policy_age_months: 12, annual_premium: '₹30,000', last_touch_days: 9 }),
      H('c36', 'risk', 'Score the risk', 'A lapse-risk model scores how likely this policy is to lapse.', { lapse_risk: 0.82, band: 'high', drivers: ['mandate off', 'no app login in 45 days'] }),
      H('risk', 'dec', 'Choose the action', 'The decision engine picks the action with the best expected save.', { candidates: ['restore_mandate', 'payment_link'], chosen: 'restore_mandate' }, [], { also: ['play'] }),
      H('dec', 'elig', 'Whom can we reach, and how?', 'Consent is checked for each channel and purpose.', { voice: true, whatsapp: true, email: false }, [['Voice consent', 'ok'], ['WhatsApp opted in', 'ok'], ['Not on the DND list', 'ok'], ['Email consent', 'no']]),
      H('elig', 'pcy', 'Apply the contact policy', 'Frequency caps and quiet hours apply across every team, not one team at a time.', { touches_this_week: 1, cap: 3, window: '09:00–21:00' }, [['1 of 3 weekly touches used', 'ok'], ['11:20 is inside the call window', 'ok'], ['No open complaint', 'ok']]),
      H('pcy', 'orc', 'Build the plan', 'The orchestrator sequences the touches and their fallbacks.', { plan: ['voice now', 'WhatsApp link right after the call', 'SMS reminder at T+24 h if still open'], owner: 'vsm-detag-v1' }, [], { also: ['play'] }),
      LOG({ audit_id: 'A-90214', consent_snapshot: 'v7', rules: ['policy-3', 'playbook-detag-1'] }),
      H('orc', 'a_vsm', 'Hand to the VSM agent', 'The sub-agent takes the plan and runs its playbook.', { playbook: 'detag-v1', step: 'call' }),
      H('a_vsm', 'ch_voice', 'Place the voice call', 'The agent calls with the approved script, in the customer\'s language.', { script: 'restore-mandate', language: 'en-IN', fallback: 'whatsapp' }),
      H('ch_voice', 'cust', 'The customer answers', 'The call connects. The agent hears the reason and offers to restore the mandate.', { answered: true, duration: '74 s', reason: 'changed bank', intent: 'will restore' }),
      H('orc', 'f_mdt', 'Hand off to fulfilment', 'VRM passes the job to a fulfilment bot. The calling agent does not need to know how a mandate is registered.', { request: 'mandate.register', method: 'eNACH', amount: '₹30,000 a year' }, [], { pts: 'of' }),
      H('f_mdt', 'cust', 'Link sent on WhatsApp', 'The fulfilment bot sends a secure link and tracks it to completion.', { channel: 'whatsapp', link_expiry: '24 h', status: 'approved' }, [], { pts: 'fc', col: 'wa' })
    ].concat(BACK({ p: { event: 'mandate.registered', saved: true }, col: 'wa', src: 'fulfilment', w: 'Write back to Customer 360', wp: { timeline_added: 3, reason: 'changed bank', next_best_action: 'none' } })) },

    { id: 'policy', name: 'New policy', tag: 'Welcome', ch: 'wa', hops: [
      H('pol', 'bus', 'Policy issued', 'The policy system announces a new policy.', { event: 'policy.issued', policy: '••7730', product: 'Term plan', sold: 'online' }),
      H('bus', 'c36', 'Enrich with history', 'Customer 360 knows this is a first-time customer with WhatsApp consent.', { first_time_customer: true, language: 'unknown', whatsapp_consent: true }),
      H('c36', 'dec', 'Decide without a risk score', 'A welcome does not need a risk model. The playbook is enough.', { moment: 'welcome', playbook: 'welcome-v2' }, [], { also: ['play'] }),
      H('dec', 'elig', 'Whom can we reach, and how?', 'Consent is checked for each channel and purpose.', { whatsapp: true, email: true, voice: true }, [['WhatsApp opted in', 'ok'], ['Email consent', 'ok'], ['Voice consent', 'ok']]),
      H('elig', 'pcy', 'Apply the contact policy', 'A new customer has had no other touches this week.', { touches_this_week: 0, cap: 3, window_ok: true }, [['0 of 3 weekly touches used', 'ok'], ['09:30 is inside the window', 'ok']]),
      H('pcy', 'orc', 'Build the plan', 'WhatsApp first, the policy kit by email, a call only if the message goes unread.', { plan: ['WhatsApp welcome now', 'Email policy kit now', 'Voice call at T+1 d if unread'], owner: 'welcome-v2' }, [], { also: ['play'] }),
      LOG({ audit_id: 'A-90377', consent_snapshot: 'v2', rules: ['policy-3', 'playbook-welcome-2'] }),
      H('orc', 'a_wel', 'Hand to the Welcome agent', 'The sub-agent owns the first 30 days.', { playbook: 'welcome-v2', step: 'greet' }),
      H('a_wel', 'ch_wa', 'Send the WhatsApp welcome', 'An approved template opens the conversation, with buttons so the answer is one tap.', { template: 'welcome_01 (approved)', buttons: ['English', 'हिन्दी'] }),
      H('ch_wa', 'cust', 'The customer replies', 'The reply opens a 24-hour window, so follow-ups can be free-form.', { delivered: true, read: true, reply: 'हिन्दी, evenings' })
    ].concat(BACK({ p: { event: 'preference.set', language: 'hi', best_time: 'evening' }, col: 'wa', w: 'Write back to Customer 360', wp: { preferences_saved: 2, other_teams_ask_again: false } })) },

    { id: 'renewal', name: 'Renewal due', tag: 'Renewal', ch: 'sms', hops: [
      H('col', 'bus', 'Premium due soon', 'Collections reports a premium due in seven days with no mandate.', { event: 'premium.due', due_in_days: 7, amount: '₹30,000', mode: 'manual' }),
      H('bus', 'c36', 'Enrich with history', 'Twelve on-time payments and a preference for WhatsApp.', { pays_on_time: '12 of 12', preferred_channel: 'WhatsApp' }),
      H('c36', 'risk', 'Score the risk', 'A reliable payer, so the risk is moderate.', { lapse_risk: 0.31, band: 'medium' }),
      H('risk', 'dec', 'Choose the action', 'A light reminder with a payment link is enough.', { action: 'remind_with_pay_link' }, [], { also: ['play'] }),
      H('dec', 'elig', 'Whom can we reach, and how?', 'Consent is checked for each channel and purpose.', { sms: true, whatsapp: true, voice: true }, [['SMS consent', 'ok'], ['WhatsApp opted in', 'ok'], ['Voice consent', 'ok']]),
      H('elig', 'pcy', 'Apply the contact policy', 'Nothing else has been sent to this customer this week.', { touches_this_week: 0, cap: 3 }, [['0 of 3 weekly touches used', 'ok'], ['Inside the window', 'ok']]),
      H('pcy', 'orc', 'Build the plan', 'Cheap and wide first, then escalate only if unpaid.', { plan: ['SMS with pay link now', 'WhatsApp reminder at T+3 d', 'Voice at T+5 d if unpaid'] }, [], { also: ['play'] }),
      LOG({ audit_id: 'A-90412', rules: ['policy-3', 'playbook-renewal-1'], template_id: 'DLT-registered' }),
      H('orc', 'a_ren', 'Hand to the Renewal agent', 'The sub-agent runs the renewal playbook.', { playbook: 'renewal-v1' }),
      H('orc', 'f_pay', 'Create the payment link', 'A fulfilment bot creates a secure, expiring link for this premium.', { request: 'pay.link', amount: '₹30,000', expiry: '7 d' }, [], { pts: 'of' }),
      H('a_ren', 'ch_sms', 'Send the SMS', 'A registered template carries the link.', { template: 'renewal_due (registered)', link: 'secure pay link' }),
      H('ch_sms', 'cust', 'The customer pays', 'The customer opens the link and pays by UPI.', { delivered: true, opened: true, paid_after: '2 h' })
    ].concat(BACK({ p: { event: 'premium.received', via: 'UPI' }, col: 'sms', src: 'collections', w: 'Write back, stop the reminders', wp: { reminders_cancelled: 2, timeline_added: 2 } })) },

    { id: 'complaint', name: 'Severe complaint', tag: 'Escalation', ch: 'alert', hops: [
      H('grv', 'bus', 'Complaint raised', 'The grievance desk logs a complaint.', { event: 'complaint.raised', severity: 'high', category: 'service delay', sentiment: -0.8 }),
      H('bus', 'c36', 'Enrich with history', 'This is a six-year, high-value customer with no open case.', { segment: 'high value', tenure_years: 6, open_cases: 0 }),
      H('c36', 'risk', 'Score the risk', 'High risk of escalating to the regulator.', { complaint_risk: 0.91, regulator_escalation_risk: 'high' }),
      H('risk', 'dec', 'Skip the bot', 'For a severe case the right first touch is a person.', { action: 'escalate_to_person', bot: false }, [], { also: ['play'] }),
      H('dec', 'elig', 'Whom can we reach, and how?', 'A service-critical call is allowed, even for a number on the DND list.', { phone_consent: true, service_critical: true }, [['Phone consent on file', 'ok'], ['Service-critical contact', 'ok']]),
      H('elig', 'pcy', 'Apply the contact policy', 'The weekly cap does not block a service-critical call. Quiet hours still do.', { cap: 'bypassed', window: '09:00–21:00' }, [['Cap bypassed for service-critical', 'ok'], ['Inside the call window', 'ok']]),
      H('pcy', 'orc', 'Build the plan', 'A person calls fast, leadership is told now, and a written note follows.', { plan: ['Person calls within 30 min', 'Leadership alert now', 'Written follow-up at T+24 h'] }, [], { also: ['play'] }),
      LOG({ audit_id: 'A-90530', rules: ['policy-7', 'playbook-recovery-severe'] }),
      H('orc', 'a_cmp', 'Hand to the Recovery agent', 'The agent routes the case. It does not try to talk to the customer itself.', { playbook: 'recovery-severe-v1' }),
      H('a_cmp', 'ch_human', 'Queue a person', 'The case goes to the senior service desk with the full history attached.', { queue: 'senior service desk', sla: '30 min', context: 'full history attached' }),
      H('a_cmp', 'ch_alert', 'Alert leadership', 'A short alert reaches the service head: high value, high severity.', { to: 'Service head', why: 'high value and high severity' }, [], { col: 'alert' }),
      H('ch_human', 'cust', 'A person calls', 'The customer does not have to repeat the story.', { call: 'connected', owner: 'named person', next_step: 'written summary' })
    ].concat(BACK({ p: { event: 'case.progress', status: 'owned' }, col: 'human', src: 'service desk', w: 'Write back, track to closure', wp: { case_owner: 'named', sla_clock: 'running', leadership_notified: true } })) },

    { id: 'unreach', name: 'Cannot reach', tag: 'Contactability', ch: 'wa', hops: [
      H('tel', 'bus', 'Three calls unanswered', 'Telephony reports repeated failed attempts.', { event: 'call.failed', attempts: 3, last_outcome: 'no answer' }),
      H('bus', 'c36', 'Enrich with history', 'One number on file, last verified long ago.', { numbers_on_file: 1, last_verified: '14 months ago' }),
      H('c36', 'risk', 'Score the risk', 'The customer may simply never answer unknown numbers.', { contactability_risk: 'high', voice_answered: '0 of 3' }),
      H('risk', 'dec', 'Change the channel', 'Another call will not help. Try a channel the customer already uses.', { action: 'switch_channel', from: 'voice', to: 'whatsapp' }, [], { also: ['play'] }),
      H('dec', 'elig', 'Whom can we reach, and how?', 'Consent is checked for each channel and purpose.', { whatsapp: true, sms: true, voice: 'consent, never answers' }, [['WhatsApp opted in', 'ok'], ['SMS consent', 'ok'], ['Voice: consent but never answers', 'warn']]),
      H('elig', 'pcy', 'Apply the contact policy', 'Two touches already used this week.', { touches_this_week: 2, cap: 3 }, [['2 of 3 weekly touches used', 'ok'], ['Inside the window', 'ok']]),
      H('pcy', 'orc', 'Build the plan', 'One WhatsApp question now, an SMS nudge later.', { plan: ['WhatsApp confirm-number now', 'SMS nudge at T+2 d', 'Email at T+2 d'] }, [], { also: ['play'] }),
      LOG({ audit_id: 'A-90618', rules: ['policy-3', 'playbook-contactability-1'] }),
      H('orc', 'a_con', 'Hand to the Contactability agent', 'The agent\'s only job is to find a working channel.', { playbook: 'contactability-v1' }),
      H('a_con', 'ch_wa', 'Ask on WhatsApp', 'A short question with a one-tap answer.', { template: 'confirm_contact', question: 'Is this still your best number?' }),
      H('ch_wa', 'cust', 'The customer replies', 'The customer sends a new number and verifies it with a code.', { reply: 'new number', verified: 'OTP' }),
      H('cust', 'f_sr', 'Update the contact details', 'A fulfilment bot saves the verified number to every system that holds one.', { request: 'contact.update', systems_updated: 4 }, [], { pts: 'cf', col: 'wa' })
    ].concat(BACK({ p: { event: 'contact.updated', verified: true }, col: 'wa', src: 'service request', w: 'Write back to Customer 360', wp: { best_channel: 'whatsapp', voice_attempts_paused: true } })) },

    { id: 'bday', name: 'Birthday', tag: 'Engagement', ch: 'wa', hops: [
      H('pol', 'bus', 'A birthday', 'The policy system emits a date-based moment.', { event: 'customer.birthday', date_match: true }),
      H('bus', 'c36', 'Enrich with history', 'No open complaint and nothing sent for a month.', { open_complaint: false, last_touch_days: 34, tone: 'warm' }),
      H('c36', 'dec', 'Check the moment is welcome', 'This is an engagement moment, so the rules are stricter.', { eligible: true, kind: 'engagement' }, [], { also: ['play'] }),
      H('dec', 'elig', 'Whom can we reach, and how?', 'An engagement message needs opt-in, and a number on the DND list cannot be called.', { whatsapp: true, voice: false, reason: 'DND (engagement)' }, [['WhatsApp opted in', 'ok'], ['Voice: number on DND list', 'no']]),
      H('elig', 'pcy', 'Apply the contact policy', 'One short message fits well inside the limits.', { touches_this_week: 1, cap: 3, send_at: '10:00' }, [['1 of 3 weekly touches used', 'ok'], ['No open complaint', 'ok'], ['Sends at 10:00', 'ok']]),
      H('pcy', 'orc', 'Build the plan', 'One WhatsApp line. The blocked call is recorded, not retried.', { plan: ['WhatsApp greeting at 10:00'], suppressed: ['voice: DND'] }, [], { also: ['play'] }),
      LOG({ audit_id: 'A-90702', rules: ['policy-3', 'policy-9-engagement'] }),
      H('orc', 'a_bday', 'Hand to the Birthday agent', 'The agent owns the tone: personal, no sales push.', { playbook: 'birthday-v1' }),
      H('a_bday', 'ch_wa', 'Send the greeting', 'An approved template, one line.', { template: 'birthday_01', sales_push: false }),
      H('ch_wa', 'cust', 'The customer reads it', 'The message is read within minutes.', { read: true, reaction: 'thanks' })
    ].concat(BACK({ p: { event: 'touch.completed', kind: 'greeting' }, col: 'wa', w: 'Write back to Customer 360', wp: { touch_logged: true, counts_toward_cap: true } })) }
  ];
  VRM.flows = FL;

  function hopPts(h) {
    if (h.pts === 'ret') return ptsRet();
    if (h.pts === 'of') return ptsOF(h.b);
    if (h.pts === 'fc') return ptsFC(h.a);
    if (h.pts === 'cf') return ptsCF(h.b);
    return autoPts(h.a, h.b, h);
  }
  function hopColor(h) {
    if (h.col === 'blue') return '#1D5FD0';
    if (h.col && VRM.CH[h.col]) return VRM.CH[h.col].color;
    var A = N[h.a], B = N[h.b];
    if (B.ch) return VRM.CH[B.ch].color;
    if (A.ch) return VRM.CH[A.ch].color;
    return '#1D5FD0';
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
    if (typeof v === 'string') return '<span class="j-s">"' + esc(v) + '"</span>';
    if (typeof v === 'number') return '<span class="j-n">' + v + '</span>';
    return '<span class="j-b">' + v + '</span>';
  }
  function json(o) {
    return Object.keys(o).map(function (k) { return '<div><span class="j-k">' + esc(k) + '</span><span class="j-p">: </span>' + jv(o[k]) + '</div>'; }).join('');
  }

  /* ---------------- page ---------------- */
  VRM.pages.flows = {
    nav: 'How it works', icon: 'flow', title: 'How it works: six real data flows',
    sub: 'Pick a moment and follow the data. Each step shows what moves, what is checked and what is decided.',
    mount: function (page, act) {
      var dead = false, raf = 0;
      page.innerHTML =
        '<div class="fl">' +
          '<div class="fl-bar"><div class="seg" id="fsel" role="group" aria-label="Choose a flow">' +
            FL.map(function (f, i) { return '<button type="button" data-i="' + i + '"><i style="background:' + VRM.CH[f.ch].color + '"></i>' + f.name + '</button>'; }).join('') +
          '</div><div class="fl-ctl">' +
            '<button class="icon-btn" id="fprev" type="button" aria-label="Previous step">' + ic('prev', 18) + '</button>' +
            '<button class="icon-btn pri" id="fplay" type="button" aria-label="Pause"></button>' +
            '<button class="icon-btn" id="fnext" type="button" aria-label="Next step">' + ic('next', 18) + '</button>' +
            '<div class="seg sm" id="fspd" role="group" aria-label="Speed"><button data-s="1" class="on" type="button">1×</button><button data-s="2" type="button">2×</button></div>' +
          '</div></div>' +
          '<div class="fl-dia card" id="fdia"><svg id="fsvg" viewBox="0 0 1030 482" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Architecture diagram: signals, event bus, VRM brain, sub-agents, channels, customer and fulfilment bots"></svg></div>' +
          '<div class="fl-info card">' +
            '<div class="fl-steps" id="fsteps" role="tablist" aria-label="Steps"></div>' +
            '<div class="fl-det">' +
              '<div class="fl-txt"><div class="fl-n" id="fn"></div><h3 id="ft"></h3><p id="fd"></p><div class="fl-chk" id="fc"></div></div>' +
              '<div class="fl-pay"><div class="fl-ph"><span>Data at this step</span><em>illustrative</em></div><div class="json mono" id="fj"></div></div>' +
            '</div>' +
          '</div>' +
          '<p class="fl-note">Boxes are illustrative, not HDFC Life\'s actual systems. Rules shown (consent, do-not-disturb, quiet hours, approved message templates) are real-world constraints the design has to respect.</p>' +
        '</div>';

      var svg = $('#fsvg', page), dia = $('#fdia', page);
      var gWire = el('g', {}, svg), gHot = el('g', {}, svg), gNode = el('g', {}, svg), gTop = el('g', {}, svg);

      /* static node drawing */
      var nEl = {};
      function drawNodes() {
        /* brain container first */
        var B = N.brain;
        var bg = el('g', { 'class': 'nd brain', 'data-id': 'brain' }, gNode);
        el('rect', { x: B.x, y: B.y, width: B.w, height: B.h, rx: 18, 'class': 'brain-box' }, bg);
        var bt = el('text', { x: B.x + 14, y: B.y + 20, 'class': 'brain-t' }, bg); bt.textContent = B.t;
        nEl.brain = bg;
        /* column titles */
        [['SIGNALS', 78], ['BUS', 176], ['SUB-AGENTS', 640], ['CHANNELS', 796], ['CUSTOMER', 954]].forEach(function (c) {
          var t = el('text', { x: c[1], y: 24, 'class': 'col-t', 'text-anchor': 'middle' }, gNode); t.textContent = c[0];
        });
        var ft = el('text', { x: 10, y: 455, 'class': 'col-t' }, gNode); ft.textContent = 'FULFILMENT BOTS';
        Object.keys(N).forEach(function (id) {
          var n = N[id]; if (id === 'brain') return;
          var g = el('g', { 'class': 'nd ' + n.k + (n.ghost ? ' ghost' : ''), 'data-id': id }, gNode);
          if (n.ch) g.setAttribute('style', '--c:' + VRM.CH[n.ch].color + ';--t:' + VRM.CH[n.ch].tint);
          if (n.k === 'bus') {
            el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 12, 'class': 'box' }, g);
            var bt2 = el('text', { 'class': 'bus-t', transform: 'translate(' + (n.x + n.w / 2 + 4) + ' ' + (n.y + n.h / 2) + ') rotate(-90)', 'text-anchor': 'middle' }, g);
            bt2.textContent = 'EVENT BUS · normalise · dedupe · enrich';
          } else if (n.k === 'gov') {
            el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 8, 'class': 'box' }, g);
            var gt = el('text', { x: n.x + n.w / 2, y: n.y + n.h / 2 + 3.5, 'text-anchor': 'middle', 'class': 'gov-t' }, g); gt.textContent = n.t;
          } else if (n.k === 'mod' || n.k === 'dec') {
            el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 11, 'class': 'box' }, g);
            var ig = el('g', { transform: 'translate(' + (n.x + 10) + ' ' + (n.y + 9) + ') scale(.6)', 'class': 'ico' }, g); ig.innerHTML = VRM.icons[n.i] || '';
            if (n.k === 'dec') {
              var t1 = el('text', { x: n.x + 36, y: n.y + 24, 'class': 'n-t big' }, g); t1.textContent = n.t;
              var t2 = el('text', { x: n.x + 36, y: n.y + 42, 'class': 'n-s' }, g); t2.textContent = n.s;
              ['Whom', 'How', 'What', 'When'].forEach(function (w, i) {
                var px = n.x + 14 + i * 76; el('rect', { x: px, y: n.y + 54, width: 68, height: 20, rx: 10, 'class': 'dpill' }, g);
                var pt = el('text', { x: px + 34, y: n.y + 67.5, 'text-anchor': 'middle', 'class': 'dpill-t' }, g); pt.textContent = w;
              });
            } else {
              var nl = wrapText(g, n.t, n.x + 12, n.y + (n.s ? 38 : 36), 'n-t sm', 13);
              if (n.s && nl === 1) { var s2 = el('text', { x: n.x + 12, y: n.y + 52, 'class': 'n-s xs' }, g); s2.textContent = n.s; }
            }
          } else if (n.k === 'cust') {
            el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 16, 'class': 'box' }, g);
            el('circle', { cx: n.x + n.w / 2, cy: n.y + 38, r: 22, 'class': 'avatar' }, g);
            var ia = el('g', { transform: 'translate(' + (n.x + n.w / 2 - 13) + ' ' + (n.y + 25) + ') scale(1.08)', 'class': 'ico' }, g); ia.innerHTML = VRM.icons.person;
            var ct = el('text', { x: n.x + n.w / 2, y: n.y + 82, 'text-anchor': 'middle', 'class': 'n-t' }, g); ct.textContent = n.t;
            var cs = el('text', { x: n.x + n.w / 2, y: n.y + 98, 'text-anchor': 'middle', 'class': 'n-s' }, g); cs.textContent = n.s;
          } else {
            el('rect', { x: n.x, y: n.y, width: n.w, height: n.h, rx: 10, 'class': 'box' }, g);
            if (n.ch) el('rect', { x: n.x, y: n.y + 6, width: 4, height: n.h - 12, rx: 2, 'class': 'bar' }, g);
            el('circle', { cx: n.x + 19, cy: n.y + n.h / 2, r: 11, 'class': 'dot' }, g);
            var ig2 = el('g', { transform: 'translate(' + (n.x + 19 - 7.5) + ' ' + (n.y + n.h / 2 - 7.5) + ') scale(.625)', 'class': 'ico' }, g); ig2.innerHTML = VRM.icons[n.i] || '';
            if (n.s) {
              var a = el('text', { x: n.x + 36, y: n.y + 18, 'class': 'n-t' }, g); a.textContent = n.t;
              var b = el('text', { x: n.x + 36, y: n.y + 32, 'class': 'n-s' }, g); b.textContent = n.s;
            } else { var c = el('text', { x: n.x + 36, y: n.y + n.h / 2 + 4, 'class': 'n-t' }, g); c.textContent = n.t; }
          }
          nEl[id] = g;
        });
      }
      function wrapText(g, text, x, y, cls, lh) {
        var words = text.split(' '), lines = [], cur = '';
        words.forEach(function (w) { if ((cur + ' ' + w).trim().length > 13) { lines.push(cur); cur = w; } else cur = (cur + ' ' + w).trim(); });
        lines.push(cur);
        lines.forEach(function (l, i) { var t = el('text', { x: x, y: y + i * lh - (lines.length > 1 ? 4 : 0), 'class': cls }, g); t.textContent = l; });
        return lines.length;
      }
      drawNodes();

      /* base wiring: union of every hop path in every flow */
      var seen = {};
      FL.forEach(function (f) { f.hops.forEach(function (h) {
        if (h.light) return;
        var key = h.a + '>' + h.b + (h.pts || ''); if (seen[key]) return; seen[key] = 1;
        el('path', { d: rounded(hopPts(h), 9), 'class': 'wire' }, gWire);
      }); });

      /* ---------- clock ---------- */
      var vt = 0, last = performance.now(), playing = !VRM.reduced, speed = 1, tok = 0, waiters = [], inflight = 0;
      function frame(t) {
        var dt = Math.min(64, t - last); last = t;
        if (playing) vt += dt * speed;
        for (var i = waiters.length - 1; i >= 0; i--) {
          var w = waiters[i], cancelled = w.tok !== tok;
          var p = cancelled ? 1 : Math.min(1, w.dur <= 0 ? 1 : (vt - w.start) / w.dur);
          if (!cancelled && w.fn) w.fn(p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2);
          if (p >= 1) { waiters.splice(i, 1); w.res(); }
        }
        if (!dead) raf = requestAnimationFrame(frame);
      }
      raf = requestAnimationFrame(frame);
      function tween(dur, fn) { return new Promise(function (res) { waiters.push({ start: vt, dur: dur, fn: fn, res: res, tok: tok }); }); }

      /* ---------- state ---------- */
      var fi = 0, hi = -1, flow = FL[0];
      var packet = null;

      function members(f) { var s = {}; f.hops.forEach(function (h) { s[h.a] = 1; s[h.b] = 1; (h.also || []).forEach(function (x) { s[x] = 1; }); }); s.brain = 1; return s; }
      function setNodes(upTo) {
        var mem = members(flow), used = {}, act = {};
        flow.hops.forEach(function (h, i) {
          if (i < upTo) { used[h.a] = 1; used[h.b] = 1; (h.also || []).forEach(function (x) { used[x] = 1; }); }
          if (i === upTo) { act[h.a] = 1; act[h.b] = 1; (h.also || []).forEach(function (x) { act[x] = 1; }); }
        });
        Object.keys(nEl).forEach(function (id) {
          var g = nEl[id];
          g.classList.toggle('dim', !mem[id]);
          g.classList.toggle('used', !!used[id] && !act[id]);
          g.classList.toggle('act', !!act[id] && id !== 'brain');
        });
        nEl.brain.classList.toggle('act', !!(act.c36 || act.risk || act.dec || act.elig || act.pcy || act.orc || act.gov || act.play));
      }
      function clearHot() { gHot.innerHTML = ''; gTop.innerHTML = ''; packet = null; }
      function drawTrail(i, full, animated) {
        var h = flow.hops[i]; if (h.light) return null;
        var path = el('path', { d: rounded(hopPts(h), 9), 'class': 'hot' + (full ? ' done' : ''), stroke: hopColor(h) }, gHot);
        var len = path.getTotalLength();
        path.style.strokeDasharray = len; path.style.strokeDashoffset = animated ? len : 0;
        path._len = len; return path;
      }
      function renderStatic(i) {
        clearHot();
        for (var k = 0; k < i; k++) drawTrail(k, true, false);
        var cur = drawTrail(i, false, false);
        setNodes(i); setInfo(i);
        if (cur) { var pt = cur.getPointAtLength(cur._len); placePacket(flow.hops[i], pt.x, pt.y); }
        if (flow.hops[i].light) pulseGov(true);
        followScroll(i);
      }
      function placePacket(h, x, y) {
        if (!packet) { packet = el('g', {}, gTop); el('circle', { r: 11, 'class': 'pk-halo' }, packet); el('circle', { r: 5.5, 'class': 'pk-core' }, packet); }
        var c = hopColor(h);
        packet.firstChild.setAttribute('fill', c); packet.lastChild.setAttribute('fill', c);
        packet.setAttribute('transform', 'translate(' + x + ' ' + y + ')');
      }
      function pulseGov(still) {
        var g = nEl.gov; if (!g) return;
        g.classList.add('act');
      }

      async function playHop(i) {
        hi = i; var h = flow.hops[i], my = tok;
        /* previous hop becomes a faint trail */
        gHot.querySelectorAll('.hot:not(.done)').forEach(function (p) { p.classList.add('done'); });
        gTop.innerHTML = ''; packet = null;
        setNodes(i); setInfo(i); followScroll(i);
        if (h.light) { await tween(900); return; }
        var p = drawTrail(i, false, true), L = p._len;
        var dur = Math.max(520, L / 300 * 1000);
        await tween(dur, function (e) {
          var pt = p.getPointAtLength(L * e);
          p.style.strokeDashoffset = L * (1 - e);
          placePacket(h, pt.x, pt.y);
        });
        if (my !== tok) return;
        await tween(760);
      }
      async function run(from) {
        var my = ++tok; inflight = my;
        for (var i = from; i < flow.hops.length; i++) {
          if (my !== tok) return;
          await playHop(i);
          if (my !== tok) return;
        }
        if (my === tok) { inflight = 0; playing = false; syncPlay(); }
      }

      /* ---------- UI ---------- */
      var fsteps = $('#fsteps', page), fn = $('#fn', page), ft = $('#ft', page), fd = $('#fd', page), fc = $('#fc', page), fj = $('#fj', page);
      function buildSteps() {
        fsteps.innerHTML = flow.hops.map(function (h, i) { return '<button type="button" role="tab" data-i="' + i + '" aria-label="Step ' + (i + 1) + ': ' + esc(h.t) + '"><span>' + (i + 1) + '</span></button>'; }).join('');
      }
      var lastTxt = -1;
      function setInfo(i) {
        var h = flow.hops[i];
        $$('button', fsteps).forEach(function (b, k) { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); b.setAttribute('aria-selected', k === i ? 'true' : 'false'); });
        fn.innerHTML = 'Step ' + (i + 1) + ' of ' + flow.hops.length + ' · <span class="chip-ch" style="--c:' + hopColor(h) + ';--t:' + hexTint(hopColor(h)) + '">' + N[h.a].t.split(' · ')[0] + ' → ' + N[h.b].t.split(' · ')[0] + '</span>';
        ft.textContent = h.t; fd.textContent = h.d;
        fc.innerHTML = (h.c || []).map(function (c) { return '<span class="ck ' + c[1] + '">' + ic(c[1] === 'no' ? 'cross' : c[1] === 'ok' ? 'tick' : 'alert', 12) + c[0] + '</span>'; }).join('');
        fj.innerHTML = json(h.p);
        if (lastTxt !== i) { lastTxt = i; [fd, fj].forEach(function (e) { e.classList.remove('swap'); void e.offsetWidth; e.classList.add('swap'); }); }
      }
      function hexTint(hex) { return hex + '22'; }
      function followScroll(i) {
        if (dia.scrollWidth <= dia.clientWidth + 4) return;
        var h = flow.hops[i], r = svg.getBoundingClientRect(), k = r.width / 1030;
        var x = (cx(h.b) || 0) * k;
        dia.scrollTo({ left: Math.max(0, x - dia.clientWidth / 2), behavior: VRM.reduced ? 'auto' : 'smooth' });
      }
      var playBtn = $('#fplay', page);
      function syncPlay() {
        playBtn.innerHTML = ic(playing ? 'pause' : (hi >= flow.hops.length - 1 ? 'play' : 'play'), 18);
        playBtn.setAttribute('aria-label', playing ? 'Pause' : (hi >= flow.hops.length - 1 ? 'Replay' : 'Play'));
      }
      function select(i) {
        tok++; fi = i; flow = FL[i]; hi = -1; lastTxt = -1;
        $$('#fsel button', page).forEach(function (b, k) { b.classList.toggle('on', k === i); });
        buildSteps(); clearHot();
        waiters.length = 0;
        if (VRM.reduced) { playing = false; hi = flow.hops.length - 1; renderStatic(hi); syncPlay(); return; }
        playing = true; syncPlay(); run(0);
      }
      function goStep(i) {
        i = Math.max(0, Math.min(flow.hops.length - 1, i));
        tok++; waiters.length = 0; playing = false; hi = i; renderStatic(i); syncPlay();
      }
      $('#fsel', page).addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) select(+b.getAttribute('data-i')); });
      fsteps.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) goStep(+b.getAttribute('data-i')); });
      $('#fprev', page).addEventListener('click', function () { goStep(hi - 1); });
      $('#fnext', page).addEventListener('click', function () { goStep(hi + 1); });
      playBtn.addEventListener('click', function () {
        if (playing) { playing = false; syncPlay(); return; }
        var atEnd = hi >= flow.hops.length - 1;
        playing = true; syncPlay();
        if (inflight === tok) return;            /* paused mid-run: just carry on */
        if (atEnd) { clearHot(); run(0); } else { run(hi + 1); }
      });
      $('#fspd', page).addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return; speed = +b.getAttribute('data-s');
        $$('#fspd button', page).forEach(function (x) { x.classList.toggle('on', x === b); });
      });
      /* pause when the diagram is off-screen (phone scroll, hidden tab) */
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (es) { if (!es[0].isIntersecting && playing) { playing = false; syncPlay(); } }, { threshold: 0.05 });
        io.observe(dia); var ioStop = function () { io.disconnect(); };
      }
      window.__vrmFlows = { select: select, step: goStep, count: function () { return flow.hops.length; } };
      function boot() { if (!dead) select(0); }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(boot); else boot();
      return function () { dead = true; tok++; cancelAnimationFrame(raf); if (ioStop) ioStop(); };
    }
  };
})();
