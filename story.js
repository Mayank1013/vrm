/* Vision: one page. Text on the left, one isometric picture of VRM on the right. Slide 0 shows the whole vision
   running on its own; the Next button then rebuilds it piece by piece (see BUILD in iso.js). */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc;

  var SL = [
    { mode: 'intro', b: 7, f: -1, e: 'HDFC Life · Servicing vision', h: 'Imagine one brain behind every customer conversation.', p: 'Every call, WhatsApp and email we send, decided in one place by something that knows the whole customer.' },
    { mode: 'problem', b: 1, f: 0, e: 'The problem', h: 'Today, Asha hears from us four times in one hour.', p: 'Collections, welcome, renewals and service each message her on their own. None of them can see what the others sent.' },
    { mode: 'memory', panel: 'c360', ar: 0.76, b: 2, f: 1, dur: 12, e: 'The memory', h: 'VRM starts from one live picture of Asha.', p: 'Customer 360 already holds her policy, payments and every past touch. VRM makes it decision-ready: fresh within hours, scored after every touch, with her consent and wishes on top.' },
    { mode: 'moments', panel: 'board', ar: 0.9, b: 3, f: 2, dur: 22, e: 'The moments', h: 'Every moment that matters, in one place.', p: 'From her welcome to her maturity, and the moments she starts herself. Each one is a trigger and a playbook. The brain decides which one speaks next.' },
    { mode: 'showcase', panel: 'show', ar: 0.82, b: 3, f: 2, dur: 36, e: 'Four moments, up close', h: 'Same brain. Four very different answers.', p: 'A pilot call, a gentle reminder, a quiet signal and a bereavement. Including the moment it hands over to a person.' },
    { mode: 'brain', panel: 'brain', ar: 0.84, b: 4, f: 3, dur: 28, e: 'Inside the brain', h: 'Four questions, asked in order, every time.', p: 'Can we? Should we? How? Then what? The first is a hard rule owned by Compliance. The rest are scored. Every answer is written down, so anyone can see why.' },
    { mode: 'after', panel: 'after', ar: 0.54, b: 5, f: 4, dur: 30, e: 'After the call', h: 'The result becomes the next move.', p: 'Every call ends with an outcome, a summary and a promise. VRM turns it into a task for the right team, with the context attached. Later, an agent can pick up the same task.' },
    { mode: 'inbound', panel: 'inbound', ar: 0.9, b: 6, f: 5, dur: 20, e: 'When she asks', h: 'She can ask anything. VRM answers first.', p: 'Policy, premium, product, claim, on WhatsApp or a call. Only after she has her answer, and only with her consent, VRM may suggest something useful or invite her to become an advisor.' },
    { mode: 'learn', panel: 'learn', ar: 0.8, b: 7, f: 6, dur: 18, e: 'It learns', h: 'It learns from every outcome. People hold the dial.', p: 'A grid of moment, customer type and channel starts as rules. The control group teaches it what works. Compliance, the business and data science each own a part, and anyone can pause a moment.' },
    { mode: 'path', panel: 'ladder', ar: 0.8, b: 7, f: -1, dur: 18, e: 'The path', h: 'A stage earns its name by how many moments are live.', p: 'VSM proves one. VEM adds the date-driven ones. VRM is every moment, including the ones she starts. All of it stands on five foundations.' },
    { mode: 'start', panel: 'ask', ar: 0.7, b: 7, f: -1, dur: 14, e: 'The decision', h: 'Start small. Prove it. Then let it grow.', p: 'Begin with one pilot: customers whose auto-debit has switched off. Prove the save rate against a control group, then give the brain more moments.', cta: true }
  ];
  var N = SL.length;
  /* the pieces the picture is built from, in the order the chapters add them */
  var LAYERS = ['Channels', 'Customer 360', 'Moments', 'The brain', 'After the call', 'When she asks', 'Learning and control'];

  VRM.pages.vision = {
    nav: 'Vision', icon: 'story', title: 'Vision', noHead: true,
    mount: function (el) {
      var DUR = 10, last = N - 1, i = 0, playing = true;
      el.innerHTML =
        '<div class="sty is-intro" id="sty">' +
          '<div class="sty-left">' +
            '<div class="sty-copy" id="scopy" aria-live="polite"></div>' +
            '<div class="hud-bar">' +
              '<div class="hud-pick"><span class="hud-k">See it run</span>' +
                '<div class="chips" role="group" aria-label="Choose a customer moment">' +
                  '<button class="chip" data-s="debit" type="button">Auto-debit off</button>' +
                  '<button class="chip" data-s="policy" type="button">New policy</button>' +
                  '<button class="chip" data-s="bday" type="button">Birthday</button>' +
                  '<button class="chip" data-s="complaint" type="button">Severe complaint</button>' +
                '</div>' +
              '</div>' +
              '<div class="hud-steps">' +
                '<ol class="steps" id="steps"><li data-i="0"><span>1</span>Signal</li><li data-i="1"><span>2</span>Decide</li><li data-i="2"><span>3</span>Act</li><li data-i="3"><span>4</span>Remember</li></ol>' +
                '<p class="stage-text" id="stageText">A customer switches off auto-debit at month 13.</p>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div class="sty-art" id="stage">' +
            '<div class="iso-wrap" id="isoWrap">' +
              '<svg id="vrm" role="img" aria-labelledby="vrm-t vrm-d" viewBox="-410 -224 900 534" preserveAspectRatio="xMidYMid meet"><title id="vrm-t">How VRM works</title><desc id="vrm-d">An isometric picture. A customer moment enters the VRM tower, which decides whom to reach, how and about what. A sub-agent takes the moment, one or more channels reach the customer, and the outcome is saved to Customer 360.</desc></svg>' +
            '</div>' +
            '<ol class="layers" id="layers" aria-label="What the picture is built from">' + LAYERS.map(function (n, k) { return '<li data-k="' + k + '"><i></i>' + n + '</li>'; }).join('') + '</ol>' +
            '<div class="vpanel" id="vpanel" aria-live="polite"></div>' +
          '</div>' +
          '<div class="sty-nav">' +
            '<button class="icon-btn" id="sprev" type="button" aria-label="Previous">' + ic('prev', 18) + '</button>' +
            '<button class="icon-btn" id="splay" type="button" aria-label="Pause"></button>' +
            '<button class="icon-btn" id="snext" type="button" aria-label="Next">' + ic('next', 18) + '</button>' +
            '<div class="sty-prog" id="sprog" role="group" aria-label="Slides"></div>' +
            '<span class="sty-cnt" id="scnt"></span>' +
            '<button class="mot" id="smot" type="button" hidden></button>' +
          '</div>' +
        '</div>';
      var root = $('#sty', el), copy = $('#scopy', el), layers = $('#layers', el), prog = $('#sprog', el), play = $('#splay', el), cnt = $('#scnt', el);
      prog.innerHTML = SL.map(function (c, k) { return '<button type="button" data-i="' + k + '" aria-label="' + (k === 0 ? 'Intro' : 'Chapter ' + k + ': ' + esc(c.e)) + '"><i></i></button>'; }).join('');
      prog.style.setProperty('--dur', DUR + 's');
      prog.style.gridTemplateColumns = 'repeat(' + N + ',minmax(0,1fr))';

      function setPlay() {
        play.innerHTML = ic(playing ? 'pause' : 'play', 18);
        play.setAttribute('aria-label', playing ? 'Pause' : 'Play');
        root.classList.toggle('paused', !playing);
      }
      function userPlay(v) { playing = v; setPlay(); VRM.iso.pause(!v); }
      var swapT = 0, shown = -1, reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function copyHtml(c) {
        return '<p class="sty-e">' + (i === 0 ? '' : String(i).padStart(2, '0') + ' · ') + esc(c.e) + '</p><h2 class="sty-h">' + esc(c.h) + '</h2><p class="sty-p">' + esc(c.p) + '</p>' +
          (c.cta ? '<div class="sty-cta"><a class="btn primary" href="#/flows">See how it works ' + ic('next', 16) + '</a><a class="link" href="#/roadmap">Roadmap and what it takes ' + ic('next', 14) + '</a></div>' : '');
      }
      /* the old text slides out, the new text slides in; the picture on the right keeps going the whole time */
      function swapCopy(c, dir) {
        var html = copyHtml(c);
        clearTimeout(swapT);
        copy.style.setProperty('--dir', dir);
        shown = i;
        if (reduce || !copy.firstChild) { copy.classList.remove('out'); copy.innerHTML = html; return; }
        copy.classList.add('out');
        swapT = setTimeout(function () { copy.classList.remove('out'); copy.innerHTML = html; }, 250);
      }
      /* the inside views: the art box grows, the world behind it softens, the panel opens over it */
      var art = $('#stage', el), host = $('#vpanel', el), isoWrap = $('#isoWrap', el), navEl = $('.sty-nav', el), panelT = 0;
      var base = { paused: function () { return !playing; }, hold: function () { root.classList.add('held'); }, calm: function () { return !!(VRM.motion && VRM.motion.calm()); } };
      var phone = window.matchMedia ? window.matchMedia('(max-width:900px)') : { matches: false };
      var rowMax = function () { return root.clientHeight - navEl.offsetHeight - 6; };
      /* the panels are drawn for a box about 766px wide; on narrower or wider screens the whole panel is scaled, so it always reads as the same layout */
      var Z = 1;
      function setZ(z) { Z = z; host.style.setProperty('--z', z.toFixed(3)); }
      function sizeArt(on, ar) {
        if (phone.matches) { art.style.height = ''; setZ(1); return; }
        var nat = isoWrap.offsetHeight + layers.offsetHeight;
        if (!on) { art.style.height = ''; return; }
        setZ(Math.max(0.7, Math.min(1.25, (art.clientWidth - 24) / 766)));
        var H = Math.max(nat, Math.min(rowMax(), Math.round(art.clientWidth * (ar || 0.9))));
        if (!art.style.height) { art.style.height = (art.offsetHeight) + 'px'; void art.offsetHeight; }
        art.style.height = H + 'px';
      }
      /* if the content is still taller than the box, grow the box first and, at the row limit, shrink the panel a little */
      function fit() {
        if (phone.matches || !art.classList.contains('has-panel')) return;
        var pn = host.firstChild; if (!pn) return;
        if (pn.scrollHeight - pn.clientHeight <= 3) return;
        var need = Math.ceil(pn.scrollHeight * Z) + 26, cap = rowMax();
        if (need <= cap) art.style.height = need + 'px';
        else { art.style.height = cap + 'px'; setZ(Math.max(0.6, Z * (cap - 26) / (pn.scrollHeight * Z))); }
      }
      var fitT = [];
      function setPanel(id, ar) {
        clearTimeout(panelT); fitT.forEach(clearTimeout); fitT = [];
        var had = art.classList.contains('has-panel');
        if (!id) {
          if (had) {
            VRM.panels.close(host, true);
            art.classList.remove('has-panel');
            if (!phone.matches) { art.style.height = art.offsetHeight + 'px'; void art.offsetHeight; art.style.height = (isoWrap.offsetHeight + layers.offsetHeight) + 'px'; }
            panelT = setTimeout(function () { art.style.height = ''; if (!art.classList.contains('has-panel')) host.innerHTML = ''; }, 950);
          }
          return;
        }
        var open = function () { VRM.panels.open(id, host, base); host.classList.remove('swap'); };
        sizeArt(true, ar);
        fitT = [setTimeout(fit, 1100), setTimeout(fit, 3200), setTimeout(fit, 7000)];
        if (had) { host.classList.add('swap'); VRM.panels.close(host, true); panelT = setTimeout(open, 260); }
        else { art.classList.add('has-panel'); open(); }
      }
      function show(n) {
        var from = i;
        i = Math.max(0, Math.min(last, n));
        var c = SL[i];
        root.classList.toggle('is-intro', i === 0);
        swapCopy(c, i >= from ? 1 : -1);
        Array.prototype.forEach.call(layers.children, function (li, k) { li.classList.toggle('built', k < c.b); li.classList.toggle('now', k === c.f); });
        VRM.iso.pause(false);
        VRM.iso.mode(c.mode);
        root.classList.remove('held');
        setPanel(c.panel || null, c.ar);
        Array.prototype.forEach.call(prog.children, function (b, k) {
          b.classList.remove('on', 'hold'); b.classList.toggle('done', k < i);
          if (k === i) { b.style.setProperty('--dur', (c.dur || DUR) + 's'); void b.offsetWidth; b.classList.add('on'); if (i === 0) b.classList.add('hold'); }
        });
        cnt.textContent = i === 0 ? 'Intro' : i + ' / ' + (N - 1);
        sync();
        if (i === last && !playing) { playing = true; setPlay(); }
      }
      function next() { if (i < last) show(i + 1); }
      function prev() { show(i - 1); }
      var mot = $('#smot', el);
      function setMot() {
        var m = VRM.motion;
        if (!m || !m.os) { mot.hidden = true; return; }
        mot.hidden = false;
        mot.textContent = m.full ? 'Full motion on · use calm' : 'Calm motion · play full motion';
        mot.setAttribute('aria-label', m.full ? 'Full motion is on. Switch to calm motion.' : 'Your system asks for less motion, so movement is calm. Play full motion.');
      }
      mot.addEventListener('click', function () { VRM.motion.set(!VRM.motion.full); setMot(); });
      function sync() { $('#sprev', el).disabled = (i === 0); $('#snext', el).disabled = (i === last); }
      prog.addEventListener('animationend', function (e) {
        if (e.animationName !== 'sfill') return;
        if (i < last) show(i + 1); else { playing = false; setPlay(); }
      });
      prog.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.getAttribute('data-i')); });
      $('#snext', el).addEventListener('click', next);
      $('#sprev', el).addEventListener('click', prev);
      play.addEventListener('click', function () {
        if (!playing && i === last && prog.children[last].classList.contains('done')) { show(0); userPlay(true); return; }
        userPlay(!playing);
      });
      function key(e) {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target && e.target.tagName;
        if (/INPUT|SELECT|TEXTAREA/.test(t)) return;
        if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
        else if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
        else if (e.key === ' ' && t !== 'BUTTON' && t !== 'A') { userPlay(!playing); e.preventDefault(); }
      }
      document.addEventListener('keydown', key);
      setPlay(); setMot();
      VRM.iso.mount();
      show(0);
      window.__vrmStory = { show: show, count: N, state: function () { return { i: i, playing: playing, mode: SL[i].mode, panel: SL[i].panel || null }; } };
      return function () { clearTimeout(swapT); clearTimeout(panelT); fitT.forEach(clearTimeout); VRM.panels.close(host); document.removeEventListener('keydown', key); VRM.iso.unmount(); delete window.__vrmStory; };
    }
  };
})();
