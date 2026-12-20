/* VRM concept app: small flat illustrations used inside the views (people, a portal screen, spot drawings).
   Everything is inline SVG, drawn in the same soft blues as the rest of the app. The people and numbers are made up. */
window.VRM = window.VRM || { pages: {} };
(function () {
  'use strict';
  var uid = 0;

  /* a head-and-shoulders portrait on a soft disc. kind: 'umesh' (the example customer) or 'exec' (a service executive on a headset) */
  function avatar(kind, size) {
    var k = ++uid, c = 'avc' + k, g = 'avg' + k, s = size || 56, body;
    if (kind === 'exec') {
      body =
        '<path d="M16 36c-3-14 4-25 16-25s19 11 16 25c-.5 4-2 8-4.500 11H20.500c-2.500-3-4-7-4.500-11z" fill="#2A2233"/>' +
        '<path d="M6 66c0-12 11-19 26-19s26 7 26 19z" fill="url(#' + g + ')"/>' +
        '<path d="M25 48l7 9 7-9z" fill="#fff"/><path d="M25 48l7 9 7-9" fill="none" stroke="#D5DFEE" stroke-width="1"/>' +
        '<rect x="27.500" y="37" width="9" height="11" rx="4" fill="#C98E69"/>' +
        '<ellipse cx="32" cy="28" rx="10.500" ry="12" fill="#D9A27C"/>' +
        '<path d="M21 26c0-8 4.500-12.500 11-12.500S43 18 43 26c-3-4.500-6.500-6.500-11-6.500S24 21.500 21 26z" fill="#2A2233"/>' +
        '<path d="M26 26.500c1-.8 2.200-.8 3.200-.1M34.800 26.400c1-.7 2.200-.7 3.200.1" fill="none" stroke="#2A2233" stroke-width="1.300" stroke-linecap="round"/>' +
        '<circle cx="27.800" cy="29" r="1.200" fill="#2A2233"/><circle cx="36.200" cy="29" r="1.200" fill="#2A2233"/>' +
        '<path d="M28.500 34.500q3.500 2.800 7 0" fill="none" stroke="#9A4D3A" stroke-width="1.400" stroke-linecap="round"/>' +
        '<path d="M20.500 29c0-9 4-14.500 11.500-14.500S43.500 20 43.500 29" fill="none" stroke="#D93A8C" stroke-width="2.600" stroke-linecap="round"/>' +
        '<rect x="17.500" y="26.500" width="5" height="9" rx="2.500" fill="#D93A8C"/><rect x="41.500" y="26.500" width="5" height="9" rx="2.500" fill="#D93A8C"/>' +
        '<path d="M43.500 33c0 7-5 10.500-11 10.500" fill="none" stroke="#D93A8C" stroke-width="2" stroke-linecap="round"/><circle cx="31.500" cy="43.500" r="2.200" fill="#D93A8C"/>';
      return '<svg class="art-av" width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="' + c + '"><circle cx="32" cy="32" r="32"/></clipPath>' +
        '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0F3F8F"/><stop offset="1" stop-color="#0A2F6E"/></linearGradient></defs>' +
        '<circle cx="32" cy="32" r="32" fill="#FCE6F1"/><g clip-path="url(#' + c + ')">' + body + '</g></svg>';
    }
    /* umesh: short dark hair, a blue polo */
    body =
      '<path d="M6 66c0-13 11-20 26-20s26 7 26 20z" fill="url(#' + g + ')"/>' +
      '<path d="M24.500 47l7.500 8 7.500-8z" fill="#EAF1FB"/><path d="M24 46.500l8 9 8-9" fill="none" stroke="#1B4C99" stroke-width="1.600" stroke-linejoin="round"/>' +
      '<rect x="27" y="36" width="10" height="12" rx="4.500" fill="#B87A54"/>' +
      '<path d="M27 43.500q5 3 10 0v-3q-5 2.500-10 0z" fill="#000" opacity=".1"/>' +
      '<circle cx="21.200" cy="28.500" r="2.600" fill="#B87A54"/><circle cx="42.800" cy="28.500" r="2.600" fill="#B87A54"/>' +
      '<ellipse cx="32" cy="27.500" rx="10.800" ry="12.300" fill="#C98E63"/>' +
      '<path d="M20.800 26c-1.200-9.500 5-15 11.500-15 7 0 12.800 5.500 10.800 15-1-4.200-3-6.800-6.200-7.600-3.600 1.800-9.600 1.800-13.300-.1-3 .9-4.200 3.400-2.800 7.700z" fill="#1F2A44"/>' +
      '<path d="M25.500 26.200q2-1.200 4 0M34.500 26.200q2-1.200 4 0" fill="none" stroke="#1F2A44" stroke-width="1.500" stroke-linecap="round"/>' +
      '<circle cx="27.500" cy="29" r="1.250" fill="#1F2A44"/><circle cx="36.500" cy="29" r="1.250" fill="#1F2A44"/>' +
      '<path d="M32 29.500v3.600q-1.300.7-2.200 0" fill="none" stroke="#A66A45" stroke-width="1.200" stroke-linecap="round"/>' +
      '<path d="M28 35.200q4 2.800 8 0" fill="none" stroke="#7E4430" stroke-width="1.500" stroke-linecap="round"/>';
    return '<svg class="art-av" width="' + s + '" height="' + s + '" viewBox="0 0 64 64" aria-hidden="true"><defs><clipPath id="' + c + '"><circle cx="32" cy="32" r="32"/></clipPath>' +
      '<linearGradient id="' + g + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3B86F0"/><stop offset="1" stop-color="#1F5FC4"/></linearGradient></defs>' +
      '<circle cx="32" cy="32" r="32" fill="#E3F1FD"/><g clip-path="url(#' + c + ')">' + body + '</g></svg>';
  }

  /* a policy-portal screen with a surrender value and "viewed three times": the quiet signal behind the main example.
     It is a generic drawing, not any real portal. */
  function portal(w) {
    var bars = [14, 20, 17, 26, 31, 29, 38], x = 178, bs = bars.map(function (h, i) {
      return '<rect x="' + (x + i * 15) + '" y="' + (92 - h) + '" width="9" height="' + h + '" rx="3" fill="' + (i === 6 ? '#2E7BEA' : '#D3E3F8') + '"/>';
    }).join('');
    var days = [0, 1, 2, 3, 4].map(function (i) { return '<circle cx="' + (214 + i * 13) + '" cy="132" r="3.800" fill="' + (i === 0 || i === 2 || i === 4 ? '#2E7BEA' : '#D3E3F8') + '"/>'; }).join('');
    return '<svg class="art-portal" viewBox="0 0 300 150" width="' + (w || 280) + '" aria-hidden="true">' +
      '<rect x="1" y="1" width="298" height="148" rx="14" fill="#fff" stroke="#D5E0F0"/>' +
      '<path d="M1 24V15a14 14 0 0 1 14-14h270a14 14 0 0 1 14 14v9z" fill="#F0F5FC"/>' +
      '<circle cx="15" cy="12.500" r="3" fill="#D5E0F0"/><circle cx="26" cy="12.500" r="3" fill="#D5E0F0"/><circle cx="37" cy="12.500" r="3" fill="#D5E0F0"/>' +
      '<rect x="54" y="6" width="150" height="13" rx="6.500" fill="#fff" stroke="#E1E9F5"/><text x="64" y="15.200" font-size="7.500" fill="#8A97B0" style="font-family:inherit">policy portal  /  surrender value</text>' +
      '<text x="16" y="46" font-size="9" fill="#6B7A99" style="font-family:inherit">Surrender value today</text>' +
      '<text x="16" y="72" font-size="23" font-weight="600" fill="#0A2F6E" style="font-family:inherit;letter-spacing:-.5px">₹ 4,86,000</text>' +
      '<text x="16" y="86" font-size="8" fill="#8A97B0" style="font-family:inherit">Illustrative figure</text>' + bs +
      '<rect x="16" y="104" width="268" height="34" rx="11" fill="#EAF1FB"/>' +
      '<g transform="translate(25 112) scale(.75)" fill="none" stroke="#1F5FC4" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></g>' +
      '<text x="50" y="125.500" font-size="9.500" font-weight="600" fill="#0A2F6E" style="font-family:inherit">Viewed 3 times in 5 days</text>' + days + '</svg>';
  }

  /* a small square drawing for a step: call, desk, kept */
  function spot(kind, size) {
    var s = size || 52, inner;
    if (kind === 'call') {
      inner = '<rect width="52" height="52" rx="16" fill="#E3F1FD"/>' +
        '<rect x="16" y="9" width="20" height="34" rx="5" fill="#fff" stroke="#1E88E5" stroke-width="2"/><path d="M23 13h6" stroke="#9CC7F5" stroke-width="2" stroke-linecap="round"/>' +
        '<g fill="#1E88E5"><rect x="19.500" y="25" width="2.400" height="6" rx="1.200"/><rect x="23.500" y="21" width="2.400" height="14" rx="1.200"/><rect x="27.500" y="24" width="2.400" height="8" rx="1.200"/><rect x="31.500" y="27" width="2.400" height="3" rx="1.200"/></g>' +
        '<circle cx="40" cy="38" r="8.500" fill="#E31E24" stroke="#fff" stroke-width="2"/><path d="M36.500 36.500c2-1.800 5-1.800 7 0" stroke="#fff" stroke-width="2" stroke-linecap="round" fill="none"/>';
    } else if (kind === 'kept') {
      inner = '<rect width="52" height="52" rx="16" fill="#E4F6EB"/>' +
        '<rect x="13" y="9" width="24" height="31" rx="5" fill="#fff" stroke="#1FAF5A" stroke-width="2"/><path d="M18 17h14M18 22h14M18 27h8" stroke="#A9DDBE" stroke-width="2" stroke-linecap="round"/>' +
        '<circle cx="37" cy="37" r="9.500" fill="#1FAF5A" stroke="#fff" stroke-width="2"/><path d="M32.500 37l3 3 5-5.500" stroke="#fff" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" fill="none"/>';
    } else if (kind === 'held') {
      inner = '<rect width="52" height="52" rx="16" fill="#FDE7E8"/>' +
        '<path d="M26 9l13 5v10c0 9-5.500 15-13 18-7.500-3-13-9-13-18V14z" fill="#fff" stroke="#E31E24" stroke-width="2" stroke-linejoin="round"/><path d="M21.500 21.500l9 9M30.500 21.500l-9 9" stroke="#E31E24" stroke-width="2.400" stroke-linecap="round"/>';
    } else {
      inner = '<rect width="52" height="52" rx="16" fill="#EAF1FB"/>';
    }
    return '<svg class="art-spot" width="' + s + '" height="' + s + '" viewBox="0 0 52 52" aria-hidden="true">' + inner + '</svg>';
  }

  VRM.art = { avatar: avatar, portal: portal, spot: spot };
})();
