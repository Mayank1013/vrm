/* Vision: one page. Text on the left, one isometric picture of VRM on the right. Slide 0 shows the whole vision
   running on its own; the Next button then rebuilds it piece by piece (see BUILD in iso.js). */
(function () {
  'use strict';
  var $ = VRM.$, ic = VRM.ic, esc = VRM.esc;

  var SL = [
    { mode: 'intro', b: 7, f: -1, e: 'HDFC Life · Servicing vision', h: 'Imagine one brain behind every customer conversation.', p: 'Every call, WhatsApp and email we send, decided in one place by something that knows the whole customer.' },
    { mode: 'problem', b: 1, f: 0, e: 'The problem', h: 'Madhuri Dixit gets four messages from us in one hour.', p: 'A collections reminder, a welcome note, a renewal nudge and a survey, each sent by a different team. None can see what the others sent. To Madhuri it is one company, and it feels like noise.' },
    { mode: 'memory', panel: 'c360', b: 2, f: 1, e: 'The memory', h: 'VRM starts from one live picture of Madhuri.', p: 'Customer 360 already holds her policy, payments and every past touch. VRM makes it decision-ready: fresh within hours, with what she does on MyAccount and what she has told us on top.' },
    { mode: 'moments', panel: 'board', b: 3, f: 2, e: 'The moments', h: 'Every moment that matters, in one place.', p: 'From the welcome call to maturity, plus the moments a customer starts. The quiet ones matter most: reading the surrender terms again, late at night, tells us something long before a complaint does.' },
    { mode: 'brain', panel: 'brain', b: 4, f: 3, e: 'Inside the brain', h: 'Four questions, asked in order, every time.', p: 'Madhuri opens her surrender value page three times in a week. Can we call? Should we? How? Then what? The first is a hard rule owned by Compliance. The rest are scored, and every answer is written down.' },
    { mode: 'after', panel: 'after', b: 5, f: 4, e: 'After the call', h: 'The result becomes the next move.', p: 'The call ends with a result and a promise. VRM turns it into a task for the senior service desk, with the context attached, so nobody asks Madhuri to repeat herself. Later, an agent can pick up the same task.' },
    { mode: 'inbound', panel: 'inbound', b: 6, f: 5, e: 'When customers ask', h: 'A customer can ask anything. VRM answers first.', p: 'Madhuri asks on WhatsApp when her next premium is due, or whether she can add cover for her daughter. She gets her answer first. Only after, and only with her consent, VRM may suggest something useful.' },
    { mode: 'learn', panel: 'learn', b: 7, f: 6, e: 'It learns', h: 'It learns from every outcome. People hold the dial.', p: 'Each call and message is compared with a control group, so VRM learns what actually helps. People decide how much it does alone, and anyone can pause a moment.' },
    { mode: 'path', panel: 'bento', b: 7, f: -1, e: 'The path', h: 'Each stage goes live with its own moments.', p: 'Each box shows what must be true first, and the moments that go live with it. VSM proves one. VEM adds the date-driven ones. VRM adds behaviour and the moments the customer starts.' },
    { mode: 'year', b: 7, f: -1, e: 'The whole picture', h: 'One brain behind every conversation.', p: 'Signals come in, the brain decides, the right channel or person acts, and the result teaches the next decision. Everything we zoomed into, working as one.', cta: true }
  ];
  var N = SL.length;
  /* the pieces the picture is built from, in the order the chapters add them */
  var LAYERS = ['Channels', 'Customer 360', 'Moments', 'The brain', 'After the call', 'When customers ask', 'Learning and control'];

  VRM.pages.vision = {
    nav: 'Vision', icon: 'story', title: 'Vision', noHead: true,
    mount: function (el) {
      var last = N - 1, i = 0, playing = true;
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
            '<ol class="layers" id="layers" aria-label="What the picture is built from">' + LAYERS.map(function (n, k) { return '<li data-k="' + k + '" title="' + n + '"><i></i>' + n + '</li>'; }).join('') + '</ol>' +
            '<div class="vpanel" id="vpanel" aria-live="polite"></div>' +
            '<button class="zhint" id="szh" type="button"></button>' +
          '</div>' +
          '<div class="sty-nav">' +
            '<button class="icon-btn" id="sprev" type="button" aria-label="Previous">' + ic('prev', 18) + '</button>' +
            '<button class="icon-btn" id="splay" type="button" aria-label="Pause the animation"></button>' +
            '<button class="icon-btn" id="snext" type="button" aria-label="Next">' + ic('next', 18) + '</button>' +
            '<div class="sty-prog" id="sprog" role="group" aria-label="Slides"></div>' +
            '<span class="sty-cnt" id="scnt"></span>' +
            '<button class="mot" id="smot" type="button" hidden></button>' +
          '</div>' +
        '</div>';
      var root = $('#sty', el), copy = $('#scopy', el), layers = $('#layers', el), prog = $('#sprog', el), play = $('#splay', el), cnt = $('#scnt', el);
      prog.innerHTML = SL.map(function (c, k) { return '<button type="button" data-i="' + k + '" aria-label="' + (k === 0 ? 'Intro' : 'Chapter ' + k + ': ' + esc(c.e)) + '"><i></i></button>'; }).join('');
      prog.style.gridTemplateColumns = 'repeat(' + N + ',minmax(0,1fr))';

      function setPlay() {
        play.innerHTML = ic(playing ? 'pause' : 'play', 18);
        play.setAttribute('aria-label', playing ? 'Pause the animation' : 'Play the animation');
        root.classList.toggle('paused', !playing);
      }
      function userPlay(v) { playing = v; setPlay(); VRM.iso.pause(!v); }
      var swapT = 0, modeT = 0, shown = -1, reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      function copyHtml(c) {
        return '<p class="sty-e">' + (i === 0 ? '' : String(i).padStart(2, '0') + ' · ') + esc(c.e) + '</p><h2 class="sty-h">' + esc(c.h) + '</h2><p class="sty-p">' + esc(c.p) + '</p>' +
          (c.panel && !phone.matches ? '<div class="sty-zoom"><button class="btn zoom" id="szoom" type="button"></button></div>' : '') +
          (c.cta ? '<div class="sty-cta"><a class="btn primary" href="#/flows">See how it works ' + ic('next', 16) + '</a><a class="link" href="#/roadmap">Roadmap and what it takes ' + ic('next', 14) + '</a></div>' : '');
      }
      /* the old text slides out, the new text slides in; the picture on the right keeps going the whole time */
      function swapCopy(c, dir) {
        var html = copyHtml(c);
        clearTimeout(swapT);
        copy.style.setProperty('--dir', dir);
        shown = i;
        if (reduce || !copy.firstChild) { copy.classList.remove('out'); copy.innerHTML = html; zoomUi(); return; }
        copy.classList.add('out');
        swapT = setTimeout(function () { copy.classList.remove('out'); copy.innerHTML = html; zoomUi(); }, 250);
      }
      /* The picture on the right is one canvas. A slide either looks at part of the world (the camera moves), or zooms right into it:
         the world scales up and fades, and the inside view scales up out of the same spot. Leaving does it in reverse. Slides never advance on their own. */
      var art = $('#stage', el), host = $('#vpanel', el), isoWrap = $('#isoWrap', el), navEl = $('.sty-nav', el), panelT = 0, fitT = [];
      var base = { paused: function () { return !playing; }, hold: function () {}, calm: function () { return !!(VRM.motion && VRM.motion.calm()); } };
      var phone = window.matchMedia ? window.matchMedia('(max-width:900px)') : { matches: false };
      var rowMax = function () { return root.clientHeight - navEl.offsetHeight - 6; };
      /* the views are drawn for a box about 766px wide; on narrower or wider screens the whole view is scaled, so it always reads as the same layout */
      var Z = 1;
      function setZ(z) { Z = z; host.style.setProperty('--z', z.toFixed(3)); }
      /* the box keeps one size on every slide, so the picture never jumps */
      function sizeBox() {
        if (phone.matches) { art.style.height = ''; setZ(1); return; }
        var nat = isoWrap.offsetHeight + layers.offsetHeight;
        art.style.height = Math.max(nat, Math.min(rowMax(), Math.round(art.clientWidth * 0.8))) + 'px';
        setZ(Math.max(0.7, Math.min(1.25, (art.clientWidth - 24) / 766)));
      }
      /* if a view is still taller than the box, shrink it until it fits. Entry animations slide things down a little, which would count as overflow,
         so while measuring the panel's children are held still (an !important rule beats a running animation without restarting it) */
      function over(pn) { var o = 0, k; for (k = 0; k < pn.children.length; k++) o += Math.max(0, pn.children[k].scrollHeight - pn.children[k].clientHeight); return o; }
      function fit() {
        if (phone.matches) return;
        var pn = host.firstChild; if (!pn) return;
        pn.classList.add('msr');
        /* the largest scale at which nothing overflows, found by stepping down; if a step does not help, the overflow is not about size, so stop */
        var z = Z, o = over(pn);
        while (o > 3 && z > 0.56) {
          setZ(Math.max(0.55, z - 0.02));
          var o2 = over(pn);
          if (o2 >= o - 1) { setZ(z); break; }
          z -= 0.02; o = o2;
        }
        pn.classList.remove('msr');
      }
      /* The inside view is opened and closed by the person: a button, a click on the picture, and Esc. Nothing zooms on its own. */
      var zoomed = false, clearT = 0;
      function zoomUi() {
        var can = !!SL[i].panel && !phone.matches;
        art.classList.toggle('can-zoom', can);
        var b = $('#szoom', el), h = $('#szh', el);
        var label = zoomed ? 'Zoom out' : 'Zoom in', icon = ic(zoomed ? 'zout' : 'zin', 17);
        if (b) { b.innerHTML = icon + '<span>' + label + '</span>'; b.setAttribute('aria-pressed', zoomed ? 'true' : 'false'); b.setAttribute('aria-label', zoomed ? 'Zoom out to the whole picture' : 'Zoom in to see inside'); }
        h.innerHTML = icon + '<span>' + label + '</span>';
        h.setAttribute('aria-label', zoomed ? 'Zoom out to the whole picture (Esc)' : 'Zoom in to see inside');
        h.tabIndex = can ? 0 : -1;
      }
      function zoomIn() {
        var id = SL[i].panel;
        if (!id || zoomed) return;
        clearTimeout(clearT); fitT.forEach(clearTimeout); fitT = [];
        zoomed = true;
        sizeBox();
        VRM.panels.open(id, host, base);
        fit();
        art.classList.add('has-panel');
        fitT = [1800, 6500].map(function (ms) { return setTimeout(fit, ms); });
        zoomUi();
      }
      function zoomOut(quick) {
        if (!zoomed) return;
        zoomed = false;
        fitT.forEach(clearTimeout); fitT = [];
        art.classList.remove('has-panel');
        VRM.panels.close(host, true);
        clearTimeout(clearT);
        clearT = setTimeout(function () { if (!zoomed) host.innerHTML = ''; }, quick ? 100 : 2000);
        zoomUi();
      }
      function toggleZoom() { if (zoomed) zoomOut(); else zoomIn(); }
      function setPanel(id) {
        /* phones show the view straight away; on a laptop the world is shown first and the person zooms in */
        if (zoomed) zoomOut();
        if (id && phone.matches) { clearTimeout(clearT); setTimeout(function () { sizeBox(); VRM.panels.open(id, host, base); art.classList.add('has-panel'); zoomed = true; }, 40); }
        zoomUi();
      }
      var rzT = 0;
      function onResize() { clearTimeout(rzT); rzT = setTimeout(function () { sizeBox(); fitT.forEach(clearTimeout); fitT = [setTimeout(fit, 250)]; }, 120); }
      window.addEventListener('resize', onResize);
      function show(n) {
        var from = i, wasZoomed = zoomed;
        i = Math.max(0, Math.min(last, n));
        var c = SL[i];
        if (zoomed) zoomOut(); else if (phone.matches && art.classList.contains('has-panel')) { art.classList.remove('has-panel'); VRM.panels.close(host); zoomed = false; }
        root.classList.toggle('is-intro', i === 0);
        swapCopy(c, i >= from ? 1 : -1);
        Array.prototype.forEach.call(layers.children, function (li, k) { li.classList.toggle('built', k < c.b); li.classList.toggle('now', k === c.f); });
        playing = true; setPlay();
        VRM.iso.pause(false);
        /* leaving the inside view: the camera starts to glide as the world fades back in, so the move is seen */
        clearTimeout(modeT);
        if (wasZoomed && !phone.matches && !reduce) modeT = setTimeout(function () { VRM.iso.mode(c.mode); }, 650); else VRM.iso.mode(c.mode);
        setPanel(c.panel || null);
        Array.prototype.forEach.call(prog.children, function (b, k) {
          b.classList.toggle('done', k < i); b.classList.toggle('on', k === i);
          if (k === i) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current');
        });
        cnt.textContent = i === 0 ? 'Intro' : i + ' / ' + (N - 1);
        sync();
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
      prog.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(+b.getAttribute('data-i')); });
      $('#snext', el).addEventListener('click', next);
      $('#sprev', el).addEventListener('click', prev);
      play.addEventListener('click', function () { userPlay(!playing); });
      function key(e) {
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        var t = e.target && e.target.tagName;
        if (/INPUT|SELECT|TEXTAREA/.test(t)) return;
        if (e.key === 'Escape' && zoomed) { zoomOut(); e.preventDefault(); }
        else if (e.key === 'ArrowRight') { next(); e.preventDefault(); }
        else if (e.key === 'ArrowLeft') { prev(); e.preventDefault(); }
        else if (e.key === ' ' && t !== 'BUTTON' && t !== 'A') { userPlay(!playing); e.preventDefault(); }
      }
      copy.addEventListener('click', function (e) { if (e.target.closest('#szoom')) toggleZoom(); });
      $('#szh', el).addEventListener('click', function (e) { e.stopPropagation(); toggleZoom(); });
      art.addEventListener('click', function (e) { if (!zoomed && SL[i].panel && !phone.matches) zoomIn(); });
      document.addEventListener('keydown', key);
      setPlay(); setMot();
      VRM.iso.mount();
      sizeBox();
      show(0);
      setTimeout(sizeBox, 400);
      window.__vrmStory = { show: show, count: N, zoomIn: zoomIn, zoomOut: zoomOut, state: function () { return { i: i, playing: playing, mode: SL[i].mode, panel: SL[i].panel || null, zoomed: zoomed }; } };
      return function () { clearTimeout(swapT); clearTimeout(modeT); clearTimeout(clearT); clearTimeout(panelT); clearTimeout(rzT); fitT.forEach(clearTimeout); VRM.panels.close(host); document.removeEventListener('keydown', key); window.removeEventListener('resize', onResize); VRM.iso.unmount(); delete window.__vrmStory; };
    }
  };
})();
