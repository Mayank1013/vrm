/* Scroll reveal and count-up. Everything is visible at rest; items are hidden only
   when they start below the fold, and revealed as they scroll into view. */
(function () {
  'use strict';
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = Array.prototype.slice.call(document.querySelectorAll('.reveal, .srow:not(.head)'));

  items.forEach(function (n) {
    var i = Array.prototype.indexOf.call(n.parentNode.children, n);
    n.style.setProperty('--d', (i % 4) * 0.08 + 's');
  });

  function countUp(root) {
    root.querySelectorAll('.num[data-to]').forEach(function (n) {
      var to = parseFloat(n.getAttribute('data-to')), t0 = null;
      function step(t) {
        if (t0 === null) t0 = t;
        var p = Math.min(1, (t - t0) / 1000), e = 1 - Math.pow(1 - p, 3);
        n.textContent = Math.round(to * e);
        if (p < 1) requestAnimationFrame(step);
      }
      n.textContent = '0';
      requestAnimationFrame(step);
    });
  }

  if (reduce || !('IntersectionObserver' in window)) return;

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      var was = e.target.classList.contains('pre');
      e.target.classList.remove('pre');
      if (was) countUp(e.target);
      io.unobserve(e.target);
    });
  }, { threshold: 0.15 });

  items.forEach(function (n) {
    if (n.getBoundingClientRect().top > window.innerHeight * 0.9) n.classList.add('pre');
    io.observe(n);
  });
})();
