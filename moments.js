/* Page 2: the 34 moments and the path, on one screen. Three stage cards on top (VSM, VEM, VRM), every moment below by life stage,
   and a strip at the bottom that says what the picked moment needs to go live. */
(function () {
  'use strict';
  var $ = VRM.$, $$ = VRM.$$, ic = VRM.ic, esc = VRM.esc;
  var M = VRM.MOMENTS, FAMS = VRM.FAMS, STAGES = VRM.STAGES, TIERS = VRM.TIERS;

  var PATH = [
    { t: 1, name: 'Prove it',           line: 'Auto-debit off and welcome calling. A pilot of about 1,000 cases, with a control group.' },
    { t: 2, name: 'Date-driven',        line: 'Reminders, renewals and service rules that follow the calendar.' },
    { t: 3, name: 'Behaviour and asks', line: 'What customers do and ask, and what happens in the world.' }
  ];

  /* what a moment needs before it can go live: its channels, its kind, and its stage */
  var CHN = { voice: 'Approved call script', wa: 'WhatsApp consent on file', sms: 'Approved SMS template', mail: 'Approved email template', human: 'A desk with capacity' };
  var FAMN = { signal: 'MyAccount events in hours', world: 'An outside event feed', ask: 'Answers from approved content', grow: 'Customer consent to be offered', policy: 'Policy dates in Customer 360', service: 'Request tracking with a TAT', personal: 'Her goal captured in Customer 360', ai: 'A scoped, consented customer AI' };
  var TIERN = { 1: 'A control group', 2: 'One contact ledger', 3: 'A decision log' };
  function needs(m) {
    var out = [], seen = {};
    m.ch.slice(0, 2).map(function (c) { return CHN[c]; }).concat([FAMN[m.f], TIERN[m.t]]).forEach(function (n) { if (n && !seen[n]) { seen[n] = 1; out.push(n); } });
    return out;
  }
  function dots(m) { return m.ch.map(function (c) { return '<b style="background:' + VRM.CH[c].color + '" title="' + esc(VRM.CH[c].short) + '"></b>'; }).join(''); }

  /* ten cells: the eight life stages, then the moments the customer starts, then the ones that wait for her own AI */
  function cells() {
    var out = STAGES.map(function (s, i) { return { h: s, n: String(i + 1), list: M.filter(function (m) { return m.st === i; }) }; });
    out.push({ h: 'Customer asks', n: '', ico: 'chat', sub: 'any time', list: M.filter(function (m) { return m.f === 'ask'; }) });
    out.push({ h: 'Her own AI asks', n: '', ico: 'link', sub: 'later', fut: true, list: M.filter(function (m) { return m.f === 'ai'; }) });
    return out;
  }

  VRM.pages.moments = {
    nav: 'Moments and path', icon: 'features', title: 'Moments and path', noHead: true,
    mount: function (el) {
      var total = M.length, cum = 0, k = 0;
      var own = {};
      PATH.forEach(function (p) { own[p.t] = M.filter(function (m) { return m.t === p.t; }); });

      var stages = PATH.map(function (p) {
        var n = own[p.t].length, later = own[p.t].filter(function (m) { return m.fut; }).length;
        cum += n;
        var T = TIERS[p.t];
        return '<button type="button" class="mm-st" data-t="' + p.t + '" style="--tc:' + T.c + ';--w:' + (cum / total * 100).toFixed(1) + '%" aria-pressed="false">' +
          '<span class="mm-sh"><b>' + T.code + '</b><em>' + esc(p.name) + '</em></span>' +
          '<span class="mm-sl">' + esc(p.line) + '</span>' +
          '<span class="mm-sf"><span class="mm-bar"><i></i></span><span><b>' + n + '</b> new' + (later ? ' (' + later + ' later)' : '') + ' · ' + cum + ' of ' + total + '</span></span>' +
        '</button>';
      }).join('<span class="mm-ar" aria-hidden="true">' + ic('next', 16) + '</span>');

      var grid = cells().map(function (c) {
        return '<section class="mm-c' + (c.fut ? ' fut' : '') + '"><h5>' + (c.n ? '<i>' + c.n + '</i>' : ic(c.ico, 13)) + '<span>' + esc(c.h) + '</span>' + (c.sub ? '<em>' + c.sub + '</em>' : '') + '</h5>' +
          c.list.map(function (m) {
            return '<button type="button" class="mm-p" data-id="' + m.id + '" data-t="' + m.t + '" style="--tc:' + TIERS[m.t].c + ';--d:' + (k++ * 26) + 'ms" title="' + esc(m.n) + '">' +
              '<i class="mm-m"></i><span class="mm-n">' + esc(m.s) + '</span><span class="mm-d">' + dots(m) + '</span></button>';
          }).join('') + '</section>';
      }).join('');

      var chkey = ['voice', 'wa', 'sms', 'mail', 'human'].map(function (c) { return '<li><b style="background:' + VRM.CH[c].color + '"></b>' + esc(VRM.CH[c].short) + '</li>'; }).join('');
      var DEF = '<div class="mm-dd"><p>Pick a stage or a moment.</p><span>Each moment is a trigger and a playbook. The dots show the channels it can use.</span></div><ul class="mm-key">' + chkey + '</ul>';

      el.innerHTML =
        '<div class="mm" id="mm">' +
          '<header class="mm-h"><div><p class="mm-e">Moments and path</p><h1>34 moments, going live in three stages</h1></div>' +
          '<p class="mm-s">VSM proves one. VEM adds the calendar. VRM adds behaviour.</p></header>' +
          '<div class="mm-path">' + stages + '</div>' +
          '<div class="mm-grid" data-hot="">' + grid + '</div>' +
          '<footer class="mm-f" id="mmf" aria-live="polite">' + DEF + '</footer>' +
        '</div>';

      var root = $('#mm', el), gridEl = $('.mm-grid', el), foot = $('#mmf', el), sts = $$('.mm-st', el), pills = $$('.mm-p', el), selP = null, hot = '';
      function setHot(t) {
        hot = t || '';
        gridEl.setAttribute('data-hot', hot);
        sts.forEach(function (b) { var on = b.getAttribute('data-t') === hot; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
      }
      function detail(m) {
        var T = TIERS[m.t], st = m.st >= 0 ? STAGES[m.st] : (m.fut ? 'Later' : 'Any time');
        foot.innerHTML =
          '<div class="mm-dt"><span class="mm-tag" data-t="' + m.t + '" style="--tc:' + T.c + '">' + T.code + '</span><div><h3>' + esc(m.n) + '</h3><p>' + esc(FAMS[m.f].n) + ' · ' + esc(st) + (m.fut ? ' · not live today' : '') + '</p></div></div>' +
          (m.ch.length ? '<div class="mm-dc"><h5>Reaches by</h5><ul>' + m.ch.map(function (c) { return '<li><b style="background:' + VRM.CH[c].color + '"></b>' + esc(VRM.CH[c].short) + '</li>'; }).join('') + '</ul></div>' : '') +
          '<div class="mm-dn"><h5>Needs to go live</h5><ul>' + needs(m).map(function (n) { return '<li>' + esc(n) + '</li>'; }).join('') + '</ul></div>';
      }
      function pick(p) {
        if (selP) selP.classList.remove('sel');
        if (selP === p) { selP = null; foot.innerHTML = DEF; return; }
        selP = p; p.classList.add('sel');
        detail(M.filter(function (x) { return x.id === p.getAttribute('data-id'); })[0]);
      }
      pills.forEach(function (p) { p.addEventListener('click', function () { pick(p); }); });
      sts.forEach(function (b) { b.addEventListener('click', function () { var t = b.getAttribute('data-t'); setHot(t === hot ? '' : t); }); });
      function key(e) { if (e.key === 'Escape') { setHot(''); if (selP) pick(selP); } }
      document.addEventListener('keydown', key);
      return function () { document.removeEventListener('keydown', key); };
    }
  };
})();
