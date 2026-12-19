/* Vision: one page. Text on the left, one isometric picture of VRM on the right. Slide 0 shows the whole vision
   running on its own; the Next button then rebuilds it piece by piece (see BUILD in iso.js). */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc;

  var SL = [
    { mode: 'intro', b: 6, f: -1, e: 'HDFC Life · Servicing vision', h: 'Imagine one brain behind every customer conversation.', p: 'Every call, WhatsApp and email we send, decided in one place by something that knows the whole customer.' },
    { mode: 'problem', b: 1, f: 0, e: 'The problem', h: 'Today, Asha hears from us four times in one hour.', p: 'Collections, welcome, renewals and service each message her on their own. None of them can see what the others sent.' },
    { mode: 'picture', b: 2, f: 1, e: 'The picture', h: 'VRM keeps one live picture of Asha.', p: 'Payments, policy, past calls, language and consent come together in one place, and update after every touch.' },
    { mode: 'decision', b: 3, f: 2, e: 'The decision', h: 'Then it makes one decision, for her.', p: 'Her auto-debit switches off. VRM works out whom to reach, how, and about what, always inside her consent and our contact limits.' },
    { mode: 'agents', b: 4, f: 3, e: 'The specialists', h: 'A specialist takes it from there.', p: 'Welcome, auto-debit, birthday: each is a small agent with one trigger and one playbook. Today\'s voice bot becomes one more of them.' },
    { mode: 'people', b: 5, f: 4, e: 'The people', h: 'And when it matters, a person steps in.', p: 'A severe complaint skips the bot. It goes straight to a senior desk and to leadership, with the full history already on screen.' },
    { mode: 'loop', b: 6, f: 5, e: 'The loop', h: 'Every conversation makes the next one smarter.', p: 'We keep a control group we do not contact. The difference between the two is the proof, and what works is repeated.' },
    { mode: 'year', b: 6, f: -1, e: 'The year', h: 'One customer. One year. One relationship.', p: 'From her welcome to her renewal, Asha hears from one voice that remembers. Nothing collides, nothing repeats, nothing falls through.' },
    { mode: 'start', b: 6, f: -1, e: 'The start', h: 'Start small. Prove it. Then let it grow.', p: 'Begin with one pilot: customers whose auto-debit has switched off. Prove the save rate against a control group, then give the brain more moments.', cta: true }
  ];
  var N = SL.length;
  /* the pieces the picture is built from, in the order the chapters add them */
  var LAYERS = ['Channels', 'Customer 360', 'Moments', 'Specialists', 'People', 'Learning loop'];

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
      function show(n) {
        var from = i;
        i = Math.max(0, Math.min(last, n));
        var c = SL[i];
        root.classList.toggle('is-intro', i === 0);
        swapCopy(c, i >= from ? 1 : -1);
        Array.prototype.forEach.call(layers.children, function (li, k) { li.classList.toggle('built', k < c.b); li.classList.toggle('now', k === c.f); });
        VRM.iso.pause(false);
        VRM.iso.mode(c.mode);
        Array.prototype.forEach.call(prog.children, function (b, k) {
          b.classList.remove('on', 'hold'); b.classList.toggle('done', k < i);
          if (k === i) { void b.offsetWidth; b.classList.add('on'); if (i === 0) b.classList.add('hold'); }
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
      window.__vrmStory = { show: show, count: N, state: function () { return { i: i, playing: playing, mode: SL[i].mode }; } };
      return function () { clearTimeout(swapT); document.removeEventListener('keydown', key); VRM.iso.unmount(); delete window.__vrmStory; };
    }
  };
})();
