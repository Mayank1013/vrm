/* VRM concept app: shared data (channels, icons, helpers). Plain JS, no build step. */
window.VRM = window.VRM || { pages: {} };
(function () {
  'use strict';

  /* One fixed colour per channel, used everywhere in the app. */
  VRM.CH = {
    voice: { name: 'AI voice call', short: 'Voice', color: '#1E88E5', tint: '#E3F1FD', icon: 'mic' },
    wa:    { name: 'WhatsApp', short: 'WhatsApp', color: '#1FAF5A', tint: '#E4F6EB', icon: 'chat' },
    sms:   { name: 'SMS', short: 'SMS', color: '#E39A00', tint: '#FFF2D6', icon: 'sms' },
    mail:  { name: 'Email', short: 'Email', color: '#7C5CFF', tint: '#EEEAFF', icon: 'mail' },
    push:  { name: 'App push', short: 'Push', color: '#0E9F96', tint: '#DCF4F2', icon: 'bell' },
    human: { name: 'Human call-back', short: 'Human', color: '#D93A8C', tint: '#FCE6F1', icon: 'person' },
    alert: { name: 'Leadership alert', short: 'Alert', color: '#E31E24', tint: '#FDE7E8', icon: 'alert' }
  };
  VRM.CH_ORDER = ['voice', 'wa', 'sms', 'mail', 'push', 'human', 'alert'];

  /* 24px stroke icons: just the inner SVG markup. */
  var I = {
    vision: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    flow: '<circle cx="5" cy="6" r="2.2"/><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="12" r="2.2"/><path d="M7.2 6H10a3 3 0 013 3v6a3 3 0 01-3 3H7.2M13 12h3.8"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    story: '<circle cx="5" cy="18" r="2"/><circle cx="19" cy="6" r="2"/><path d="M7 18h6a3 3 0 000-6h-2a3 3 0 010-6h6"/>',
    features: '<rect x="4" y="4" width="7" height="7" rx="1.6"/><rect x="13" y="4" width="7" height="7" rx="1.6"/><rect x="4" y="13" width="7" height="7" rx="1.6"/><rect x="13" y="13" width="7" height="7" rx="1.6"/>',
    impact: '<path d="M3 17l6-6 4 4 8-9"/><path d="M15 6h6v6"/>',
    roadmap: '<path d="M5 21V4M5 5h11l-2 4 2 4H5"/>',
    chat: '<path d="M12 4c4.4 0 8 3.2 8 7.2S16.4 18.4 12 18.4c-1 0-2-.2-2.8-.5L5 19.5l1.2-3.4C4.8 15 4 13.2 4 11.2 4 7.2 7.6 4 12 4z"/>',
    sms: '<path d="M4 5h16v11H8.5L4 20z"/><path d="M8 9.5h8M8 12.5h5"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2.2"/><path d="M3 7.5l9 6 9-6"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
    person: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7"/>',
    bell: '<path d="M6 16v-5a6 6 0 1112 0v5l2 2H4z"/><path d="M10 21h4"/>',
    alert: '<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.4"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    doc: '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/>',
    bot: '<rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 8V4"/><circle cx="9" cy="13.5" r="1" fill="currentColor"/><circle cx="15" cy="13.5" r="1" fill="currentColor"/>',
    tick: '<path d="M5 12.5l5 5L20 7"/>',
    cube: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5l8 4.5 8-4.5M12 12v9"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5L16 9.5"/>',
    db: '<path d="M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6"/>',
    gift: '<rect x="4" y="10" width="16" height="10" rx="1.6"/><path d="M3 7h18v3H3zM12 7v13"/><path d="M12 7c-3 0-4-3-2-3.5S12 6 12 7zM12 7c3 0 4-3 2-3.5S12 6 12 7z"/>',
    wallet: '<rect x="3" y="6" width="18" height="13" rx="2.2"/><path d="M3 10h18M16 14.5h2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    filter: '<path d="M3 5h18l-7 8v6l-4-2v-4z"/>',
    play: '<path d="M7 4.5l12 7.5-12 7.5z" fill="currentColor"/>',
    pause: '<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor"/>',
    prev: '<path d="M15 5l-7 7 7 7"/>',
    next: '<path d="M9 5l7 7-7 7"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    cross: '<path d="M6 6l12 12M18 6L6 18"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-6 6.5-6s6.5 2.4 6.5 6"/><circle cx="17.5" cy="9" r="2.5"/><path d="M17 14.2c2.6.2 4.5 2 4.5 5"/>',
    link: '<path d="M10 14a4 4 0 005.7 0l3-3a4 4 0 00-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 00-5.7 0l-3 3a4 4 0 005.7 5.7l1-1"/>',
    cal: '<rect x="4" y="5" width="16" height="15" rx="2.2"/><path d="M4 10h16M9 3v4M15 3v4"/>',
    scale: '<path d="M12 4v16M7 20h10M5 7h14"/><path d="M5 7l-2.6 6.2a3 3 0 005.2 0zM19 7l-2.6 6.2a3 3 0 005.2 0z"/>',
    flask: '<path d="M9.5 3h5M10.5 3v6L5 18.6A1.7 1.7 0 006.5 21h11a1.7 1.7 0 001.5-2.4L13.5 9V3"/><path d="M7.6 15h8.8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2.2"/><path d="M8 10.5V8a4 4 0 018 0v2.5"/>',
    app: '<rect x="7" y="3" width="10" height="18" rx="2.4"/><path d="M10.5 17.5h3"/>'
  };
  VRM.icons = I;
  VRM.ic = function (name, size, cls) {
    return '<svg class="ic' + (cls ? ' ' + cls : '') + '" width="' + (size || 20) + '" height="' + (size || 20) +
      '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (I[name] || '') + '</svg>';
  };
  VRM.chip = function (ch, label) {
    var c = VRM.CH[ch];
    return '<span class="chip-ch" style="--c:' + c.color + ';--t:' + c.tint + '">' + VRM.ic(c.icon, 13) + (label || c.short) + '</span>';
  };

  /* tiny helpers */
  VRM.$ = function (sel, root) { return (root || document).querySelector(sel); };
  VRM.$$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  VRM.esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  VRM.reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  VRM.NS = 'http://www.w3.org/2000/svg';
  VRM.svgEl = function (tag, attrs, parent) {
    var e = document.createElementNS(VRM.NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  /* seeded random so cohort runs are repeatable */
  VRM.rng = function (seed) {
    var s = seed >>> 0;
    return function () { s = (s + 0x6D2B79F5) >>> 0; var t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  };
})();
