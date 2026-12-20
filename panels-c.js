/* The path from VSM to VRM: three stages, each with the moments that go live in it. */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc, D = VRM.panelDefs, M = VRM.MOMENTS, FAMS = VRM.FAMS;
  function $$(s, r) { return VRM.$$(s, r); }

  /* =====================================================================
     8. The path: VSM, VEM, VRM as three boxes, each with what must be true first and the moments that go live
     ===================================================================== */
  var BX = [
    { t: 1, name: 'Prove one moment' },
    { t: 2, name: 'Add the date-driven moments' },
    { t: 3, name: 'Add behaviour, and the moments the customer starts' }
  ];

  D.bento = function (ctx) {
    var live = 0;
    function chip(m) { return '<span class="cp" data-f="' + m.f + '">' + ic(FAMS[m.f].i, 11) + esc(m.s) + '</span>'; }
    var boxes = BX.map(function (b, k) {
      var own = M.filter(function (m) { return m.t === b.t; }), now = own.filter(function (m) { return !m.fut; }), fut = own.length - now.length;
      live += own.length;
      return '<article class="bx" style="--tc:' + VRM.TIERS[b.t].c + ';--k:' + k + '">' +
        '<header class="bx-h"><div><b class="bx-c">' + VRM.TIERS[b.t].code + '</b><span>' + b.name + '</span></div><div class="bx-n"><b>' + live + '</b><span>' + (live === 1 ? 'moment live' : 'moments live') + '</span></div></header>' +
        '<div class="bx-m"><h5>Goes live · ' + own.length + (own.length === 1 ? ' moment' : ' moments') + '</h5><div class="cps">' + now.map(chip).join('') + (fut ? '<span class="cp fut">' + ic('link', 11) + 'Customer\'s own AI · ' + fut + ', later</span>' : '') + '</div></div>' +
      '</article>';
    }).join('');
    var html =
      '<header class="pn-h"><span class="pn-k">The path · each stage goes live with its own moments</span><span class="pn-n"><i class="sgd"></i>Behaviour signals</span></header>' +
      '<div class="bnt">' + boxes + '</div>' +
      '<p class="bt-n">What each stage takes is on the <a href="#/roadmap">Roadmap</a>. Pick any moment in the library to see what it needs.</p>';
    return { html: html, start: function () {} };
  };
})();
