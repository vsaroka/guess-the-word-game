/* Pronunciation help: a Latin-letter reading for words in Cyrillic and Greek script, and reading a word aloud
   with a voice of the device (Web Speech API), when the device has one for that language. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Speech = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var CYR = {
    ru: { а: 'a', б: 'b', в: 'v', г: 'g', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', и: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
          п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ъ: '', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya' },
    uk: { а: 'a', б: 'b', в: 'v', г: 'h', ґ: 'g', д: 'd', е: 'e', є: 'ye', ж: 'zh', з: 'z', и: 'y', і: 'i', ї: 'yi', й: 'y', к: 'k', л: 'l', м: 'm',
          н: 'n', о: 'o', п: 'p', р: 'r', с: 's', т: 't', у: 'u', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', щ: 'shch', ь: '', ю: 'yu', я: 'ya', "'": '', 'ʼ': '' },
    be: { а: 'a', б: 'b', в: 'v', г: 'h', д: 'd', е: 'e', ё: 'yo', ж: 'zh', з: 'z', і: 'i', й: 'y', к: 'k', л: 'l', м: 'm', н: 'n', о: 'o',
          п: 'p', р: 'r', с: 's', т: 't', у: 'u', ў: 'w', ф: 'f', х: 'kh', ц: 'ts', ч: 'ch', ш: 'sh', ы: 'y', ь: '', э: 'e', ю: 'yu', я: 'ya', "'": '', 'ʼ': '' }
  };
  var VOWELS = 'аеёиоуыэюяіїєў';

  function cyrillic(text, map, lang) {
    var out = '', lower = text.toLowerCase();
    for (var i = 0; i < lower.length; i++) {
      var c = lower[i], prev = i ? lower[i - 1] : ' ', r;
      if (!(c in map)) { out += text[i]; continue; }
      r = map[c];
      // е/ё sound "ye"/"yo" at the start of a word and after a vowel or a soft/hard sign (Russian, Belarusian)
      if (lang !== 'uk' && (c === 'е') && (!/[а-яёіўєї'ʼ]/.test(prev) || VOWELS.indexOf(prev) >= 0 || prev === 'ь' || prev === 'ъ' || prev === "'" || prev === 'ʼ')) r = 'ye';
      out += text[i] !== c && r ? r[0].toUpperCase() + r.slice(1) : r;
    }
    return out;
  }

  // Greek is read as it sounds today: digraphs first, stressed vowels keep their accent
  var GR2 = { 'ου': 'ou', 'ού': 'oú', 'αι': 'e', 'αί': 'é', 'ει': 'i', 'εί': 'í', 'οι': 'i', 'οί': 'í', 'υι': 'i', 'γγ': 'ng', 'τσ': 'ts', 'τζ': 'dz' };
  var GR1 = { α: 'a', ά: 'á', β: 'v', γ: 'g', δ: 'dh', ε: 'e', έ: 'é', ζ: 'z', η: 'i', ή: 'í', θ: 'th', ι: 'i', ί: 'í', ϊ: 'i', ΐ: 'í', κ: 'k',
              λ: 'l', μ: 'm', ν: 'n', ξ: 'ks', ο: 'o', ό: 'ó', π: 'p', ρ: 'r', σ: 's', ς: 's', τ: 't', υ: 'i', ύ: 'í', ϋ: 'i', ΰ: 'í', φ: 'f',
              χ: 'h', ψ: 'ps', ω: 'o', ώ: 'ó', ';': '?', ';': '?' };
  var GR_FRONT = 'εέιίηήυύϊΐ', GR_VOICELESS = 'θκξπσςτφχψ';
  function greek(text) {
    var s = text.toLowerCase(), out = '', i = 0;
    while (i < s.length) {
      var two = s.substr(i, 2), start = !i || !/[α-ωάέήίόύώϊϋΐΰς]/.test(s[i - 1]), next = s[i + 2] || ' ', r = null, n = 2;
      if (GR2[two]) r = GR2[two];
      else if (/^[αε][υύ]$/.test(two)) r = (two[0] === 'α' ? 'a' : 'e') + (two[1] === 'ύ' ? '́' : '') + (GR_VOICELESS.indexOf(next) >= 0 || !/[α-ωάέήίόύώ]/.test(next) ? 'f' : 'v');
      else if (two === 'μπ') r = start ? 'b' : 'mb';
      else if (two === 'ντ') r = start ? 'd' : 'nd';
      else if (two === 'γκ') r = start ? 'g' : 'ng';
      if (r == null) {
        n = 1; var c = s[i];
        if (c === 'γ' && GR_FRONT.indexOf(s[i + 1] || '') >= 0) r = 'y';
        else r = c in GR1 ? GR1[c] : text[i];
      }
      if (r && text[i] !== s[i] && r[0] !== text[i]) r = r[0].toUpperCase() + r.slice(1); // keep a capital first letter
      out += r; i += n;
    }
    return out.normalize ? out.normalize('NFC') : out;
  }

  /** Latin-letter reading of a word, or '' for languages already written in Latin letters. */
  function translit(text, lang) {
    if (lang === 'el') return greek(text);
    if (CYR[lang]) return cyrillic(text, CYR[lang], lang);
    return '';
  }

  /* ---------- reading aloud ---------- */

  var LOCALE = { de: 'de', fr: 'fr', en: 'en', es: 'es', ru: 'ru', it: 'it', nl: 'nl', pl: 'pl', be: 'be', uk: 'uk', cs: 'cs', el: 'el' }; // Bavarian has no voice
  var synth = typeof speechSynthesis !== 'undefined' ? speechSynthesis : null;
  var voices = [], listeners = [];
  function loadVoices() {
    voices = synth ? synth.getVoices() : [];
    listeners.forEach(function (f) { f(); });
  }
  if (synth) { loadVoices(); if (synth.addEventListener) synth.addEventListener('voiceschanged', loadVoices); else synth.onvoiceschanged = loadVoices; }

  function voiceFor(lang) {
    var loc = LOCALE[lang]; if (!loc || !voices.length) return null;
    var match = voices.filter(function (v) { return (v.lang || '').toLowerCase().replace('_', '-').split('-')[0] === loc; });
    if (!match.length) return null;
    return match.filter(function (v) { return v.localService; })[0] || match[0];
  }
  function canSpeak(lang) { return !!voiceFor(lang); }
  function speak(text, lang) {
    var v = voiceFor(lang); if (!v) return false;
    synth.cancel();
    var u = new SpeechSynthesisUtterance(text.replace(/…/g, '').trim());
    u.voice = v; u.lang = v.lang; u.rate = 0.85;
    synth.speak(u);
    return true;
  }
  function onVoices(f) { listeners.push(f); }

  return { translit: translit, canSpeak: canSpeak, speak: speak, onVoices: onVoices };
});
