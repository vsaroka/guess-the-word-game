/* Country flags for the language pickers, as small inline SVGs (flag emoji do not show on every device).
   Each flag is drawn in a 3:2 box. Defaults: English → United Kingdom, Bairisch → Bavaria. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Flags = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  function h(colors) { // horizontal stripes, top to bottom
    var n = colors.length;
    return colors.map(function (c, i) { return '<rect y="' + (20 * i / n) + '" width="30" height="' + (20 / n + 0.05) + '" fill="' + c + '"/>'; }).join('');
  }
  function v(colors) { // vertical stripes, left to right
    return colors.map(function (c, i) { return '<rect x="' + (10 * i) + '" width="10.05" height="20" fill="' + c + '"/>'; }).join('');
  }
  var greek = (function () {
    var s = '';
    for (var i = 0; i < 9; i++) s += '<rect y="' + (i * 20 / 9) + '" width="30" height="' + (20 / 9 + 0.05) + '" fill="' + (i % 2 ? '#fff' : '#0D5EAF') + '"/>';
    var c = 100 / 9; // the canton is five stripes high
    return s + '<rect width="' + c + '" height="' + c + '" fill="#0D5EAF"/><rect x="' + (c * 2 / 5) + '" width="' + (c / 5) + '" height="' + c + '" fill="#fff"/>' +
      '<rect y="' + (c * 2 / 5) + '" width="' + c + '" height="' + (c / 5) + '" fill="#fff"/>';
  })();
  var DRAW = {
    de: h(['#000', '#DD0000', '#FFCE00']),
    fr: v(['#0055A4', '#fff', '#EF4135']),
    it: v(['#009246', '#fff', '#CE2B37']),
    es: '<rect width="30" height="20" fill="#AA151B"/><rect y="5" width="30" height="10" fill="#F1BF00"/>',
    ru: h(['#fff', '#0039A6', '#D52B1E']),
    nl: h(['#AE1C28', '#fff', '#21468B']),
    pl: h(['#fff', '#DC143C']),
    uk: h(['#0057B7', '#FFD700']),
    cs: h(['#fff', '#D7141A']) + '<path d="M0 0L15 10L0 20Z" fill="#11457E"/>',
    el: greek,
    be: '<rect width="30" height="20" fill="#C8313E"/><rect y="13.33" width="30" height="6.67" fill="#4AA657"/>' +
        '<rect width="3.4" height="20" fill="#fff"/><path d="M1.7 0.6L3 2.5L1.7 4.4L0.4 2.5ZM1.7 5.6L3 7.5L1.7 9.4L0.4 7.5ZM1.7 10.6L3 12.5L1.7 14.4L0.4 12.5ZM1.7 15.6L3 17.5L1.7 19.4L0.4 17.5Z" fill="#C8313E"/>',
    // Bavarian lozenges
    bar: '<defs><pattern id="flag-bar" width="5" height="4" patternUnits="userSpaceOnUse" patternTransform="rotate(-20)">' +
         '<path d="M2.5 0L5 2L2.5 4L0 2Z" fill="#1C9BD8"/></pattern></defs><rect width="30" height="20" fill="#fff"/><rect width="30" height="20" fill="url(#flag-bar)"/>',
    // United Kingdom (Union Jack), its 2:1 design centred in the 3:2 box
    en: '<svg x="-5" width="40" height="20" viewBox="0 0 60 30"><defs><clipPath id="flag-uk-t"><path d="M30,15h30v15zv15h-30zh-30v-15zv-15h30z"/></clipPath></defs>' +
        '<rect width="60" height="30" fill="#012169"/><path d="M0,0L60,30M60,0L0,30" stroke="#fff" stroke-width="6"/>' +
        '<path d="M0,0L60,30M60,0L0,30" clip-path="url(#flag-uk-t)" stroke="#C8102E" stroke-width="4"/>' +
        '<path d="M30,0v30M0,15h60" stroke="#fff" stroke-width="10"/><path d="M30,0v30M0,15h60" stroke="#C8102E" stroke-width="6"/></svg>'
  };
  /** The flag of a language as an SVG string, or '' when there is none. */
  function svg(lang) {
    if (!DRAW[lang]) return '';
    return '<svg class="flag" viewBox="0 0 30 20" aria-hidden="true" focusable="false">' + DRAW[lang] + '</svg>';
  }
  return { svg: svg, has: function (lang) { return !!DRAW[lang]; } };
});
