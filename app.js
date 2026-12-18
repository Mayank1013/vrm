/* App shell: left navigation, hash routing, page lifecycle. */
(function () {
  'use strict';
  var order = ['vision', 'flows', 'playground', 'story', 'features', 'impact', 'roadmap'];
  var current = null, cleanup = null;

  var nav = VRM.$('#nav'), page = VRM.$('#page'), side = VRM.$('#side');
  var ptitle = VRM.$('#ptitle'), psub = VRM.$('#psub'), pact = VRM.$('#pactions'), tb = VRM.$('#tbTitle');

  VRM.$('#burger').innerHTML = VRM.ic('menu', 22);

  /* nav */
  nav.innerHTML = order.map(function (id) {
    var p = VRM.pages[id];
    return '<a href="#/' + id + '" data-id="' + id + '">' + VRM.ic(p.icon, 20) + '<span>' + p.nav + '</span></a>';
  }).join('');

  /* channel colour key (same colours as everywhere else) */
  VRM.$('#key').innerHTML = VRM.CH_ORDER.map(function (k) {
    var c = VRM.CH[k];
    return '<span class="k" style="--c:' + c.color + '"><i></i>' + c.short + '</span>';
  }).join('');

  function closeMenu() { side.classList.remove('open'); document.body.classList.remove('menu-open'); }
  VRM.$('#burger').addEventListener('click', function () {
    var o = side.classList.toggle('open'); document.body.classList.toggle('menu-open', o);
  });
  VRM.$('#scrim').addEventListener('click', closeMenu);

  function route() {
    var id = (location.hash || '').replace(/^#\/?/, '').split('?')[0];
    if (order.indexOf(id) === -1) id = 'vision';
    if (id === current) return;
    if (cleanup) { try { cleanup(); } catch (e) { /* page was already gone */ } cleanup = null; }
    current = id;
    var p = VRM.pages[id];
    VRM.$$('a', nav).forEach(function (a) { a.classList.toggle('on', a.getAttribute('data-id') === id); if (a.getAttribute('data-id') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    ptitle.textContent = p.title; psub.textContent = p.sub || ''; tb.textContent = p.nav;
    document.title = p.nav + ' · VRM concept';
    pact.innerHTML = '';
    page.className = 'page pg-' + id;
    page.innerHTML = '';
    page.scrollTop = 0;
    cleanup = p.mount(page, pact) || null;
    page.classList.remove('enter'); void page.offsetWidth; page.classList.add('enter');
    document.body.classList.toggle('no-head', !!p.noHead);
    closeMenu();
  }
  window.addEventListener('hashchange', route);

  /* Left/Right arrows page between sections when focus is not in a control */
  document.addEventListener('keydown', function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target && e.target.tagName;
    if (/INPUT|SELECT|TEXTAREA|BUTTON/.test(t)) return;
    if (e.key === 'PageDown' || e.key === 'PageUp') {
      var i = order.indexOf(current) + (e.key === 'PageDown' ? 1 : -1);
      if (i >= 0 && i < order.length) location.hash = '#/' + order[i];
    }
  });

  var go = function () { route(); };
  if (document.fonts && document.fonts.ready) { route(); } else go();
  window.__vrmApp = { order: order, go: function (id) { location.hash = '#/' + id; } };
})();
