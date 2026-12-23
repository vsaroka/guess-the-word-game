(function () {
  var V = window.Vocab, L = window.Levels, P = window.Pictos, S = window.Speech, F = window.Flags, AR = window.Articles;
  var $ = function (id) { return document.getElementById(id); };
  var STORE = 'guess-the-word-v1';
  var PAIR_FLASH_MS = 500; // a matched pair stays visible (green) this long before it is replaced

  function defaults() { return { native: 'de', target: 'fr', best: {}, score: 0, failed: {}, stats: {}, last: {}, picto: true, mode: 'words' }; }
  function load() {
    try { return Object.assign(defaults(), JSON.parse(localStorage.getItem(STORE))); }
    catch (e) { return defaults(); }
  }
  function persist() { try { localStorage.setItem(STORE, JSON.stringify(save)); } catch (e) {} }

  var save = load();
  var g = null; // current round state

  // vocabulary entries are identified by their English word, stable across language pairs
  var byId = {};
  V.ENTRIES.forEach(function (e, i) { byId[e.en] = i; });
  function id(idx) { return V.ENTRIES[idx].en; }

  // everything is tracked per language pair
  function key() { return save.native + '>' + save.target; }
  function unlocked() { return save.best[key()] || 1; }
  function stats() {
    var s = save.stats[key()];
    if (!s) s = save.stats[key()] = { attempts: 0, wins: 0, losses: 0, matches: 0, misses: 0, practice: 0, levels: {}, words: {} };
    return s;
  }
  function wordStat(idx) { var w = stats().words; return w[id(idx)] || (w[id(idx)] = { ok: 0, miss: 0 }); }
  /** Ids of guessed words in the order they were first guessed (older saves are filled in vocabulary order). */
  function learnedList() {
    var s = stats(), list = s.learned || (s.learned = []), seen = {};
    list.forEach(function (k) { seen[k] = true; });
    var missing = [];
    for (var i = 0; i < V.ENTRIES.length; i++) if (isGuessed(i) && !seen[id(i)]) missing.push(id(i));
    if (missing.length) s.learned = missing.concat(list);
    return s.learned;
  }
  function newestIdx(n) { return learnedList().slice(-n).map(function (k) { return byId[k]; }).filter(function (i) { return i != null; }); }
  /** Records a correct answer; returns true when the word was guessed for the first time. */
  function recordOk(idx) {
    var first = !isGuessed(idx);
    if (first) { learnedList(); stats().learned.push(id(idx)); }
    wordStat(idx).ok++;
    return first;
  }
  function isGuessed(idx) { var w = stats().words[id(idx)]; return !!(w && w.ok > 0); }
  function guessedIdx() { var r = []; for (var i = 0; i < V.ENTRIES.length; i++) if (isGuessed(i)) r.push(i); return r; }
  /** Failure counts per word id. Older saves stored a plain list of ids (one failure each). */
  function failedMap() {
    var f = save.failed[key()];
    if (Array.isArray(f)) { var m = {}; f.forEach(function (i) { m[i] = 1; }); f = m; }
    return save.failed[key()] = f || {};
  }
  /** Word indexes to practice, repeated once per outstanding failure. */
  function failedIdx() {
    var f = failedMap(), r = [];
    Object.keys(f).forEach(function (k) { if (byId[k] != null) for (var n = 0; n < f[k]; n++) r.push(byId[k]); });
    return r;
  }
  function weakIdx() { var f = failedMap(); return Object.keys(f).filter(function (k) { return byId[k] != null && f[k] > 0; }).map(function (k) { return byId[k]; }); }
  function addFailed(idx) { var f = failedMap(); f[id(idx)] = Math.min(5, (f[id(idx)] || 0) + 1); }
  function removeFailed(idx) {
    var f = failedMap(), k = id(idx);
    if (f[k] > 1) f[k]--; else delete f[k];
  }

  /* ---------- language pickers with country flags ---------- */

  function flag(lang) { return F ? F.svg(lang) : ''; }
  /** A language with its flag, as HTML (names come from our own vocabulary file). */
  function langHtml(lang) { return flag(lang) + '<span class="lang-name">' + V.LANGUAGES[lang] + '</span>'; }
  function setLangButton(b, lang) { b.innerHTML = langHtml(lang) + '<span class="caret" aria-hidden="true">▾</span>'; b.dataset.lang = lang; }

  /** Opens the language list. `codes`: the languages offered; `blocked`: one shown greyed out; `pick(code)` on a choice. */
  function openPicker(title, codes, current, blocked, pick) {
    $('picker-title').textContent = title;
    var list = $('picker-list'); list.innerHTML = '';
    codes.forEach(function (c) {
      var b = document.createElement('button');
      b.className = 'lang-opt' + (c === current ? ' sel' : '');
      b.innerHTML = langHtml(c);
      b.disabled = c === blocked;
      b.onclick = function () { closePicker(); pick(c); };
      list.appendChild(b);
    });
    $('picker').classList.remove('hidden');
  }
  function closePicker() { $('picker').classList.add('hidden'); }

  /* ---------- side menu: word training or verb training ---------- */

  var homes = { words: function () {
    setLangButton($('pick-native'), save.native); setLangButton($('pick-target'), save.target);
    refreshStart(); show('screen-start');
  } };
  var TITLES = { path: 'Learning path', words: 'Word training', verbs: 'Verb training', tenses: 'Tense training', grammar: 'Grammar training', articles: 'Article trainer' };
  function setDrawer(open) {
    $('drawer').classList.toggle('open', open);
    $('drawer').setAttribute('aria-hidden', open ? 'false' : 'true');
    $('btn-menu').setAttribute('aria-expanded', open ? 'true' : 'false');
    $('scrim').classList.toggle('hidden', !open);
  }
  function setMode(mode) {
    if (!homes[mode]) mode = 'words';
    save.mode = mode; persist();
    $('topbar-title').textContent = TITLES[mode];
    Array.prototype.forEach.call(document.querySelectorAll('.drawer-item'), function (b) { b.classList.toggle('sel', b.dataset.mode === mode); });
    setDrawer(false);
    homes[mode]();
  }

  function refreshStart() {
    var n = failedIdx().length;
    $('progress-info').innerHTML = 'Next level: ' + unlocked() + ' · ' + flag(save.native) + ' → ' + flag(save.target);
    label($('btn-practice'), 'Practice failed words (' + n + ')');
    $('btn-practice').disabled = n === 0 || save.native === save.target;
    var same = save.native === save.target, last = save.last[key()];
    $('btn-review').disabled = same || newestIdx(REVIEW_WORDS).length === 0;
    label($('btn-repeat'), 'Repeat level ' + (last ? last.level : Math.max(1, unlocked() - 1)));
    showHero();
    $('btn-repeat').disabled = same || (!last && unlocked() <= 1);
  }

  /** Changes a main-screen button's text and keeps its picture. */
  function label(b, text) { var l = b.querySelector('.bl'); if (l) l.textContent = text; else b.textContent = text; }

  /** A row of picture cards on the main screen: words with a picture from the part of the vocabulary the player is at. */
  var HERO_N = 4;
  function showHero() {
    var box = $('hero'); if (!box) return;
    box.innerHTML = '';
    if (save.native === save.target) return;
    var upto = Math.min(V.ENTRIES.length, 40 + unlocked() * 3), pool = [];
    for (var i = 0; i < upto; i++) {
      var p = P.forWord(id(i));
      if (p && p.indexOf('<svg') !== 0 && word(i, save.target) && word(i, save.target).indexOf(' ') < 0) pool.push(i);
    }
    L.shuffle(pool).slice(0, HERO_N).forEach(function (idx) {
      var c = document.createElement('button'), w = shown(idx, save.target);
      c.className = 'hero-card'; c.type = 'button';
      c.setAttribute('aria-label', w + ' – ' + word(idx, save.native));
      var pic = document.createElement('span'); pic.className = 'hero-pic'; pic.setAttribute('aria-hidden', 'true'); pic.textContent = P.forWord(id(idx));
      var t = document.createElement('span'); t.className = 'hero-word'; t.textContent = w;
      c.appendChild(pic); c.appendChild(t);
      c.title = word(idx, save.native);
      if (S.canSpeak(save.target)) c.onclick = function () { S.speak(w, save.target); };
      box.appendChild(c);
    });
  }

  /** The settings page, opened from the side menu: statistics and progress reset for word training. */
  function showSettings() {
    setDrawer(false);
    $('topbar-title').textContent = 'Settings';
    Array.prototype.forEach.call(document.querySelectorAll('.drawer-item'), function (b) { b.classList.toggle('sel', b.dataset.screen === 'settings'); });
    $('settings-pair').innerHTML = flag(save.native) + ' → ' + flag(save.target) + ' · next level ' + unlocked();
    $('settings-note').textContent = '';
    var same = save.native === save.target;
    $('btn-stats').disabled = same; $('btn-reset').disabled = same;
    show('screen-settings');
  }

  function show(screen) {
    ['screen-start', 'screen-path', 'screen-game', 'screen-stats', 'screen-settings', 'screen-verbs', 'screen-verb-game', 'screen-tenses', 'screen-tense-game', 'screen-grammar', 'screen-grammar-game', 'screen-articles', 'screen-article-game'].forEach(function (s) { $(s).classList.toggle('hidden', s !== screen); });
    document.body.classList.toggle('playing', screen === 'screen-game'); // game screen never scrolls
    document.body.classList.toggle('in-game', screen === 'screen-game' || screen === 'screen-verb-game' || screen === 'screen-tense-game' || screen === 'screen-grammar-game' || screen === 'screen-article-game'); // no top bar while playing
  }

  function word(idx, lang) { return V.ENTRIES[idx][lang]; }
  /** The article of a noun in German or French (der, die, das, le, la, l'), or null when off or not a noun. */
  function art(idx, lang) { return save.showArticles !== false && AR && AR.article ? AR.article(lang, word(idx, lang)) : null; }
  /** A word as shown on screen and read aloud: nouns with their article ("der Hund", "l'arbre"). */
  function shown(idx, lang) { var a = art(idx, lang); return (a ? a.art + a.sep : '') + word(idx, lang); }

  /** Sets a button's label: the word, with its pictogram in front when the word is in the learned language. */
  function setLabel(b, idx, lang) {
    b.textContent = '';
    var target = lang === save.target, w = word(idx, lang);
    b.dataset.w = idx; b.dataset.lang = lang;
    var pic = save.picto !== false && target ? P.forWord(id(idx)) : '';
    if (pic) { var i = document.createElement('span'); i.className = 'picto'; i.setAttribute('aria-hidden', 'true'); if (pic.indexOf('<svg') === 0) i.innerHTML = pic; else i.textContent = pic; b.appendChild(i); }
    var t = document.createElement('span'); t.className = 'w';
    var wt = document.createElement('span'); wt.className = 'wt';
    // nouns come with their article, like in Duolingo: "der Hund", "la maison" (the article stays on the noun's line)
    var a = art(idx, lang);
    if (a) { var ar = document.createElement('span'); ar.className = 'art'; ar.textContent = a.art + a.sep; wt.appendChild(ar); }
    wt.appendChild(document.createTextNode(w)); t.appendChild(wt);
    var multi = /\s/.test(w.trim()); // several words; an article does not make a phrase
    if (multi) b.dataset.multi = '1'; else delete b.dataset.multi;
    // phrases (several words, or a picture made of two emoji) may lose their picture when the text needs the room
    if (pic && (multi || glyphs(pic) > 1)) b.dataset.phrase = '1'; else delete b.dataset.phrase;
    b.style.fontSize = ''; b.classList.remove('stack');
    // how to read it, for words in Cyrillic or Greek letters
    var pron = target && save.pron !== false ? S.translit(w, lang) : '';
    if (pron) { var sm = document.createElement('small'); sm.className = 'pron'; sm.textContent = pron; t.appendChild(sm); }
    b.appendChild(t);
    // a small speaker reads the word aloud when the device has a voice for the language
    if (target && S.canSpeak(lang)) {
      var say = document.createElement('span');
      say.className = 'say'; say.setAttribute('role', 'button'); say.setAttribute('aria-label', 'Listen'); say.textContent = '🔊';
      var spoken = shown(idx, lang).replace(/\u00a0/g, ' ').replace(/\u2019/g, "'");
      say.addEventListener('click', function (e) { e.stopPropagation(); e.preventDefault(); S.speak(spoken, lang); });
      b.appendChild(say);
    }
  }
  function glyphs(pic) {
    if (pic.indexOf('<svg') === 0) return 1;
    if (typeof Intl !== 'undefined' && Intl.Segmenter) return Array.from(new Intl.Segmenter().segment(pic)).length;
    return pic.length > 2 ? 2 : 1;
  }
  function lines(el) {
    var tops = {}, n = 0, r = el.getClientRects();
    for (var i = 0; i < r.length; i++) { var k = Math.round(r[i].top); if (!tops[k]) { tops[k] = 1; n++; } }
    return n;
  }
  /**
   * Fits a word into its fixed-height box (the button must be on screen): a phrase drops its picture
   * when it would wrap; a single word shrinks until it fits on one line, a phrase until it fits on two.
   */
  function fitLabel(b) {
    var wt = b.querySelector('.wt'); if (!wt || !b.isConnected) return;
    b.style.height = ''; delete b.dataset.need;
    var pic = b.querySelector('.picto');
    if (pic && b.dataset.phrase && lines(wt) > 1) pic.remove();
    var max = b.dataset.multi ? 2 : 1;
    var start = parseFloat(getComputedStyle(b).fontSize), size = start;
    function shrink(floor) { while (size > floor && (lines(wt) > max || b.scrollHeight > b.clientHeight + 1)) { size -= 1; b.style.fontSize = size + 'px'; } }
    // a long noun: rather than shrink it a lot, its article goes on a small line above it
    var art = wt.querySelector('.art');
    if (art && !b.dataset.multi) {
      shrink(17);
      if (lines(wt) <= max) return;
      b.classList.add('stack'); max = 2; size = start; b.style.fontSize = '';
    }
    shrink(14);
    // still broken inside the word: the picture makes room
    pic = b.querySelector('.picto');
    if (art && pic && lines(wt) > max) { pic.remove(); size = start; b.style.fontSize = ''; shrink(14); }
    needRoom(b);
  }
  /** Notes how tall a word box must be to show all of its text, when the text does not fit even at the smallest size. */
  function needRoom(b) {
    var h = b.offsetHeight; if (!h) return;
    b.style.height = 'auto';
    var need = b.offsetHeight + 10; // a little air above and below the text
    b.style.height = '';
    if (need > h + 1) b.dataset.need = need;
  }
  /** Every word box on the guess screen gets the height of the tallest one, so the rows stay even and no text is cut off. */
  function evenRows() {
    var bs = document.querySelectorAll('#panels li button'), max = 0;
    Array.prototype.forEach.call(bs, function (b) { if (b.dataset.need) max = Math.max(max, +b.dataset.need); });
    Array.prototype.forEach.call(bs, function (b) { b.style.height = max ? max + 'px' : ''; });
  }
  function fitAll() { Array.prototype.forEach.call(document.querySelectorAll('button[data-lang]'), fitLabel); evenRows(); }
  /** Voices often load after the first words are on screen: add the speakers then. */
  S.onVoices(function () {
    Array.prototype.forEach.call(document.querySelectorAll('button[data-lang]'), function (b) {
      if (!b.querySelector('.say') && b.dataset.lang === save.target && S.canSpeak(b.dataset.lang)) { setLabel(b, +b.dataset.w, b.dataset.lang); fitLabel(b); }
    });
    evenRows();
  });
  // a turned or resized screen: lay the words out again
  var refitTimer;
  window.addEventListener('resize', function () {
    clearTimeout(refitTimer);
    refitTimer = setTimeout(function () {
      Array.prototype.forEach.call(document.querySelectorAll('button[data-w]'), function (b) { setLabel(b, +b.dataset.w, b.dataset.lang); });
      fitAll();
    }, 150);
  });
  function hasPron() { return save.pron !== false && S.translit('a', save.target) !== ''; }

  /* ---------- rounds ---------- */

  var REVIEW_WORDS = 10; // the newest words offered in a review session

  /** `run` (optional) continues a marathon: { carry: seconds taken over, streak: levels cleared so far }. */
  function startRound(mode, level, sameWords, run) {
    stopTimer(); hidePop();
    var pick, quiz = mode === 'practice' || mode === 'review';
    if (quiz) {
      pick = L.quizRound(mode === 'review' ? newestIdx(REVIEW_WORDS) : failedIdx(), V.ENTRIES.length);
      if (!pick.pairs.length) { toMenu(); return; }
    } else if (mode === 'repeat') {
      // repeat level: words with mistakes first, then the newest learned words
      pick = L.repeatRound(weakIdx(), newestIdx(24));
      if (!pick.pairs.length) { startLevel(unlocked()); return; }
    } else if (mode === 'topic') {
      // a stage of the learning path: words of one topic (pathgame.js)
      var T = window.Topics, t = T.byId[run.topic], weakIds = weakIdx().map(id);
      var ws = T.stageWords(t, run.stage, null, weakIds).map(function (k) { return byId[k]; }).filter(function (i) { return i != null; });
      pick = { params: T.params(ws.length), pairs: ws, distractors: [] };
    } else if (sameWords) {
      // repeating a level: the same words as last time, to beat the old time and score
      pick = { params: L.params(level), pairs: L.shuffle(sameWords), distractors: [] };
    } else {
      pick = L.pickWords(V.ENTRIES.length, level, null, guessedIdx(), weakIdx());
    }
    var p = pick.params;
    g = { mode: mode, level: level, p: p, left: pick.pairs, queue: pick.pairs.slice(), matched: {}, missed: {}, gained: 0, fresh: 0, fixed: 0, wrong: {},
          strikes: {}, forfeits: 0, sel: null, selR: null, timeLeft: p.time, over: false, options: pick.options, qi: 0, busy: false, same: sameWords,
          run: mode === 'topic' ? null : run || null, stage: mode === 'topic' ? run : null, total: p.time + (run && run.carry ? run.carry : 0) };
    g.timeLeft = g.total;
    $('title-native').innerHTML = langHtml(save.native);
    $('title-target').innerHTML = langHtml(save.target);
    hideOverlay();
    document.body.classList.toggle('with-pron', hasPron()); // rows get room for the reading line
    show('screen-game');
    $('panels').classList.toggle('hidden', quiz);
    $('quiz').classList.toggle('hidden', !quiz);
    if (quiz) {
      showQuestion();
      g.timer = setInterval(tick, 250);
      g.last = Date.now();
      hud();
      return;
    }
    // only as many words as fit on screen are shown; the rest follow as pairs are matched
    var first = g.queue.splice(0, visibleSlots(p.pairs));
    render(first, L.shuffle(first));
    g.timer = setInterval(tick, 250);
    g.last = Date.now();
    hud();
  }
  /* ---------- practice quiz: one word on top, five answers below ---------- */

  function showQuestion() {
    var idx = g.left[g.qi], box = $('quiz-options');
    $('quiz-count').textContent = 'Word ' + (g.qi + 1) + ' / ' + g.left.length;
    $('quiz-prompt').textContent = 'Choose the translation (' + V.LANGUAGES[save.target] + ')';
    $('quiz-word').textContent = shown(idx, save.native);
    box.innerHTML = '';
    g.options[g.qi].forEach(function (o) {
      var b = document.createElement('button');
      setLabel(b, o, save.target);
      b.addEventListener('click', function () { answer(o, b); });
      box.appendChild(b); fitLabel(b);
    });
    g.busy = false; g.qmiss = false;
  }

  function answer(opt, el) {
    if (!g || g.over || g.busy || el.classList.contains('bad')) return;
    var idx = g.left[g.qi], s = stats();
    if (opt === idx) {
      g.busy = true; el.classList.add('done');
      s.matches++; if (recordOk(idx)) g.fresh++;
      if (!g.qmiss) removeFailed(idx); // answered at the first try: one failure paid off
      persist(); hud();
      var round = g;
      setTimeout(function () {
        if (g !== round || round.over) return;
        round.qi++;
        if (round.qi >= round.left.length) win(); else showQuestion();
      }, PAIR_FLASH_MS);
    } else {
      // wrong answer: stays red and cannot be chosen again for this word
      s.misses++; wordStat(idx).miss++; addFailed(idx); g.missed[idx] = true; g.qmiss = true;
      el.classList.add('bad');
      g.timeLeft = Math.max(0, g.timeLeft - g.p.penalty);
      persist(); hud();
      if (g.timeLeft <= 0) lose();
    }
  }

  var MAX_STRIKES = 3, MAX_FORFEITS = 3; // wrong picks per word / given-away words that lose the level

  function startLevel(level) { startRound('level', level); }

  var MAX_ROWS = 6; // word pairs on screen at once

  /** How many rows fit between the top of the lists and the bottom of the screen (no scrolling). */
  function visibleSlots(total) {
    var ul = $('list-native'), panels = $('panels');
    panels.classList.add('measure'); // measured from the top; centred afterwards
    ul.innerHTML = '';
    var probe = document.createElement('li'), b = document.createElement('button');
    b.textContent = 'Mg'; probe.appendChild(b); ul.appendChild(probe);
    if (hasPron()) b.innerHTML = '<span class="w">Mg<small class="pron">Mg</small></span>';
    var rowH = probe.getBoundingClientRect().height;
    var gap = parseFloat(getComputedStyle(ul).rowGap) || 8;
    var avail = window.innerHeight - ul.getBoundingClientRect().top - 28;
    ul.innerHTML = '';
    panels.classList.remove('measure');
    var n = Math.floor((avail + gap) / (rowH + gap));
    return Math.max(3, Math.min(total, n, MAX_ROWS));
  }

  function render(leftIdx, rightIdx) {
    renderList($('list-native'), leftIdx, save.native, 'L');
    renderList($('list-target'), rightIdx, save.target, 'R');
  }
  function renderList(ul, items, lang, side) {
    ul.innerHTML = '';
    items.forEach(function (idx) {
      var li = document.createElement('li');
      li.appendChild(makeButton(idx, lang, side)); ul.appendChild(li);
    });
    Array.prototype.forEach.call(ul.querySelectorAll('button'), fitLabel);
    evenRows();
  }
  function makeButton(idx, lang, side) {
    var b = document.createElement('button');
    setLabel(b, idx, lang); b.dataset.idx = idx; b.dataset.side = side;
    b.addEventListener('click', function () { pick(side, idx, b); });
    return b;
  }

  function btn(side, idx) { return document.querySelector('button[data-side="' + side + '"][data-idx="' + idx + '"]'); }

  // a pair can be picked in either order: the left word first, or its translation first
  function pick(side, idx, el) {
    if (el.classList.contains('bad')) return; // already tried against the selected word
    // a word is read aloud each time it is chosen, on either side (not when it is tapped again to unselect it)
    if (g && !g.over && !g.matched[idx] && (side === 'L' ? g.sel : g.selR) !== idx) sayWord(idx, side === 'L' ? save.native : save.target);
    pickRaw(side, idx, el);
    if (g) refreshBad();
  }
  function sayWord(idx, lang) {
    if (S.canSpeak(lang)) S.speak(shown(idx, lang).replace(/\u00a0/g, ' ').replace(/\u2019/g, "'"), lang);
  }
  /** Words already tried (wrongly) against the currently selected word are marked red and cannot be picked. */
  function refreshBad() {
    var list = document.querySelectorAll('li button');
    for (var i = 0; i < list.length; i++) {
      var b = list[i], idx = +b.dataset.idx, bad = false;
      if (b.dataset.side === 'R' && g.sel != null) bad = !!g.wrong[g.sel + ':' + idx];
      if (b.dataset.side === 'L' && g.selR != null) bad = !!g.wrong[idx + ':' + g.selR];
      b.classList.toggle('bad', bad && !g.matched[idx]);
    }
  }
  function pickRaw(side, idx, el) {
    if (!g || g.over || g.matched[idx]) return;
    if (side === 'L') {
      if (g.selR != null) { attempt(idx, g.selR, el); return; }
      if (g.sel === idx) { el.classList.remove('sel'); g.sel = null; return; } // tap again to unselect
      if (g.sel != null) btn('L', g.sel).classList.remove('sel');
      g.sel = idx; el.classList.add('sel'); return;
    }
    if (g.sel != null) { attempt(g.sel, idx, el); return; }
    if (g.selR === idx) { el.classList.remove('sel'); g.selR = null; return; } // tap again to unselect
    if (g.selR != null) btn('R', g.selR).classList.remove('sel');
    g.selR = idx; el.classList.add('sel');
  }

  /** Compares a left word with a chosen translation. `el` is the button that was clicked second. */
  function attempt(leftIdx, rightIdx, el) {
    var leftBtn = btn('L', leftIdx), rightBtn = btn('R', rightIdx), s = stats();
    if (leftIdx === rightIdx) {
      var idx = leftIdx;
      g.matched[idx] = true;
      [leftBtn, rightBtn].forEach(function (b) { b.classList.remove('sel'); b.classList.add('done'); b.disabled = true; });
      s.matches++; if (recordOk(idx)) g.fresh++;
      g.sel = null; g.selR = null;
      if (g.mode === 'level' || g.mode === 'topic') g.gained += 10;
      if (g.mode === 'repeat' && !g.missed[idx] && failedMap()[id(idx)]) { removeFailed(idx); g.fixed++; } // right at the first try: one mistake paid off
      persist(); hud();
      if (Object.keys(g.matched).length === g.left.length) { win(); return; }
      // after a short flash the matched pair's slots are refilled with the next pair
      var next = g.queue.shift(), round = g, leftSlot = leftBtn.parentNode, rightSlot = rightBtn.parentNode;
      if (next != null) setTimeout(function () {
        if (g !== round || round.over) return;
        leftSlot.replaceChildren(makeButton(next, save.native, 'L'));
        // the new translation goes to a random row (swapping with a waiting word), never predictably next to its partner
        var freshRight = makeButton(next, save.target, 'R');
        var slots = [rightSlot];
        Array.prototype.forEach.call($('list-target').children, function (li) {
          var b = li.firstChild;
          if (li !== rightSlot && b && !b.classList.contains('done') && !b.classList.contains('sel')) slots.push(li);
        });
        var target = slots[Math.floor(Math.random() * slots.length)];
        if (target !== rightSlot) rightSlot.replaceChildren(target.firstChild);
        target.replaceChildren(freshRight);
        fitLabel(leftSlot.firstChild); fitLabel(freshRight); evenRows();
        refreshBad();
      }, PAIR_FLASH_MS);
    } else {
      // wrong pair: it counts as a miss for the left word, whichever column was clicked first
      s.misses++; wordStat(leftIdx).miss++; addFailed(leftIdx); g.missed[leftIdx] = true;
      g.wrong[leftIdx + ':' + rightIdx] = true;
      g.timeLeft = Math.max(0, g.timeLeft - g.p.penalty);
      el.classList.add('wrong'); setTimeout(function () { el.classList.remove('wrong'); }, 320);
      persist(); hud();
      if (g.timeLeft <= 0) { lose(); return; }
      // three wrong picks for one word: it is solved for the player, stays red on screen and costs a life
      g.strikes[leftIdx] = (g.strikes[leftIdx] || 0) + 1;
      if (g.strikes[leftIdx] >= MAX_STRIKES) forfeit(leftIdx);
    }
  }

  function forfeit(idx) {
    g.matched[idx] = true; g.forfeits++;
    [btn('L', idx), btn('R', idx)].forEach(function (b) {
      b.classList.remove('sel', 'bad', 'wrong'); b.classList.add('done', 'forfeit'); b.disabled = true;
    });
    g.sel = null; g.selR = null;
    refreshBad(); hud();
    if (g.forfeits >= MAX_FORFEITS) { lose('Too many mistakes', MAX_FORFEITS + ' words given away ' + (g.mode === 'repeat' ? 'in the repeat level.' : g.mode === 'topic' ? 'in this stage.' : 'on level ' + g.level + '.')); return; }
    if (Object.keys(g.matched).length === g.left.length) win();
  }

  function tick() {
    var now = Date.now(); g.timeLeft = Math.max(0, g.timeLeft - (now - g.last) / 1000); g.last = now;
    hud();
    if (g.timeLeft <= 0) lose();
  }
  function stopTimer() { if (g && g.timer) { clearInterval(g.timer); g.timer = null; } }

  // pause while the app/tab is in the background (e.g. phone call, app switch)
  document.addEventListener('visibilitychange', function () {
    if (!g || g.over) return;
    if (document.hidden) { stopTimer(); }
    else if (!g.timer) { g.last = Date.now(); g.timer = setInterval(tick, 250); }
  });

  function hud() {
    $('hud-label').textContent = g.mode === 'topic' ? stageLabel(g.stage) + (g.forfeits ? ' · ✖' + g.forfeits + '/' + MAX_FORFEITS : '') : g.mode === 'practice' ? 'Practice' : g.mode === 'review' ? 'Review' : g.mode === 'repeat' ? 'Repeat level' + (g.forfeits ? ' · ✖' + g.forfeits + '/' + MAX_FORFEITS : '') : 'Level ' + g.level + ' / ' + L.MAX_LEVEL + (g.run ? ' · Marathon' : '') + (g.forfeits ? ' · ✖' + g.forfeits + '/' + MAX_FORFEITS : '');
    $('hud-score').textContent = save.score + g.gained;
    $('hud-time').textContent = Math.ceil(g.timeLeft);
    var f = $('bar-fill'); f.style.width = (100 * Math.min(1, g.timeLeft / g.total)) + '%';
    f.classList.toggle('low', g.timeLeft <= 15);   // red for the last 15 seconds
    f.classList.toggle('blink', g.timeLeft <= 5);  // blinking for the last 5 seconds
  }

  function win() {
    g.over = true; stopTimer();
    var s = stats();
    if (g.mode === 'review') {
      persist();
      overlay('Review done', 'The newest words are fresh again. Words you missed were added to the practice list.',
        'Next level', function () { startLevel(unlocked()); },
        [{ label: 'Review again', fn: function () { startRound('review'); } }]);
      return;
    }
    if (g.mode === 'repeat') {
      s.repeats = (s.repeats || 0) + 1; persist();
      var open = failedIdx().length;
      overlay('Repeat level done', g.fixed + ' mistake' + (g.fixed === 1 ? '' : 's') + ' fixed · ' + g.left.length + ' words repeated' + (open ? ' · ' + open + ' still to practice' : ''),
        'Next level', function () { startLevel(unlocked()); },
        open ? [{ label: 'Practice failed words (' + open + ')', fn: function () { startRound('practice'); } }] : []);
      return;
    }
    if (g.mode === 'topic') { winStage(); return; }
    if (g.mode === 'practice') {
      s.practice++; persist();
      var left = failedIdx().length;
      overlay('Practice round cleared', left ? left + ' failed word(s) still to practice.' : 'No failed words left. Well done!',
        left ? 'Practice again' : 'Menu', left ? function () { startRound('practice'); } : toMenu);
      return;
    }
    var gained = L.score({ pairs: g.p.pairs - g.forfeits }, Math.min(g.timeLeft, g.p.time)); // carried seconds earn no bonus
    save.score += gained;
    var next = Math.min(L.MAX_LEVEL, g.level + 1);
    if (g.level >= unlocked()) save.best[key()] = next;
    s.attempts++; s.wins++;
    var lv = s.levels[g.level] || (s.levels[g.level] = { wins: 0, losses: 0, best: 0 });
    var prevBest = lv.best, repeat = lv.wins > 0;
    lv.wins++; lv.best = Math.max(lv.best, gained);
    save.last[key()] = { level: g.level, words: g.left.map(id) };
    var used = Math.max(0.1, g.total - g.timeLeft); // seconds spent, wrong-pick penalties included
    if (!g.forfeits && (!lv.fast || used < lv.fast)) { lv.fast = Math.round(used * 10) / 10; lv.words = g.p.pairs; }
    var done = g.level >= L.MAX_LEVEL;
    if (g.run) {
      var streak = g.run.streak + 1;
      s.marathonBest = Math.max(s.marathonBest || 0, streak);
      persist();
      if (!done) { marathonPop(next, g.timeLeft, streak, gained); return; }
    }
    persist();
    if (!done && !g.same && L.repeatDue(g.level) && guessedIdx().length) {
      overlay('Level ' + g.level + ' cleared',
        '+' + gained + ' points · ' + Math.ceil(g.timeLeft) + 's left' + wordsLine() + '. Time for a repeat level: your mistakes and the newest words.',
        'Start repeat level', function () { startRound('repeat'); },
        [{ label: 'Skip to level ' + next, fn: function () { startLevel(next); } }]);
      return;
    }
    overlay(done ? 'You finished all ' + L.MAX_LEVEL + ' levels!' : 'Level ' + g.level + ' cleared',
      '+' + gained + ' points · ' + Math.ceil(g.timeLeft) + 's left' + (repeat && gained > prevBest ? ' · New best!' : repeat ? ' · best ' + prevBest : '') + wordsLine(),
      done ? 'Play again' : 'Next level', function () { startLevel(done ? 1 : next); },
      [{ label: 'Review newest words', fn: function () { startRound('review'); } },
       { label: 'Repeat this level', fn: repeatLast }]);
  }
  /* ---------- learning path: topics with 5 stages each (topics.js, pathgame.js) ---------- */

  /** Stages cleared per topic for the current language pair: { topicId: 0..5 }. */
  function pathDone() { var p = save.path || (save.path = {}); return p[key()] || (p[key()] = {}); }
  function stageLabel(st) {
    var T = window.Topics, t = T.byId[st.topic];
    return t.icon + ' ' + T.name(t, save.native) + ' · ' + (st.stage >= T.STAGES ? 'Test' : st.stage + '/' + (T.STAGES - 1));
  }
  function startStage(topic, stage) { startRound('topic', 0, null, { topic: topic, stage: stage }); }
  function winStage() {
    var T = window.Topics, st = g.stage, t = T.byId[st.topic], done = pathDone();
    var gained = L.score({ pairs: g.p.pairs - g.forfeits }, g.timeLeft);
    save.score += gained;
    var first = (done[st.topic] || 0) < st.stage;
    if (first) done[st.topic] = st.stage;
    persist();
    var finished = st.stage >= T.STAGES, line = '+' + gained + ' points · ' + Math.ceil(g.timeLeft) + 's left' + wordsLine();
    if (finished) {
      overlay(t.icon + ' ' + T.name(t, save.native) + ' complete!', line + '. You know all ' + t.words.length + ' words of this topic.',
        'Back to the path', toPath, [{ label: 'Take the test again', fn: function () { startStage(st.topic, st.stage); } }]);
      return;
    }
    var next = st.stage + 1;
    overlay(stageLabel(st) + ' cleared', line,
      next >= T.STAGES ? 'Start the test' : 'Stage ' + next, function () { startStage(st.topic, next); });
  }
  function toPath() { stopTimer(); hideOverlay(); setMode('path'); }

  /** Plays the last cleared level again with the same words, to improve time and score. */
  function repeatLast() {
    var last = save.last[key()];
    if (last && last.level) {
      var words = last.words.map(function (k) { return byId[k]; }).filter(function (i) { return i != null; });
      if (words.length === last.words.length) { startRound('level', last.level, words); return; }
    }
    startRound('level', Math.max(1, unlocked() - 1));
  }
  function wordsLine() {
    var n = guessedIdx().length, t = V.ENTRIES.length;
    return ' · ' + g.fresh + ' new word' + (g.fresh === 1 ? '' : 's') + ' · ' + n + '/' + t + ' learned';
  }
  function lose(title, text) {
    g.over = true; stopTimer();
    var s = stats();
    // only wrong picks count as misses; words left open at timeout are not recorded as mistakes
    if (g.mode === 'level') {
      s.attempts++; s.losses++;
      var lv = s.levels[g.level] || (s.levels[g.level] = { wins: 0, losses: 0, best: 0 });
      lv.losses++;
    }
    persist();
    if (g.run && g.run.streak) text = (text || 'Level ' + g.level + ' not solved.') + ' Marathon ended after ' + g.run.streak + ' level' + (g.run.streak === 1 ? '' : 's') + '.';
    var stage = g.stage;
    if (stage) { overlay(title || 'Time is up', text || stageLabel(stage) + ' not finished.', 'Retry', function () { startStage(stage.topic, stage.stage); }); return; }
    var retry = g.mode !== 'level' ? function () { startRound(g.mode); } : function () { startRound('level', g.level, g.same); };
    overlay(title || 'Time is up', text || (g.mode !== 'level' ? 'Round not finished.' : 'Level ' + g.level + ' not solved.'), 'Retry', retry);
  }

  /* ---------- marathon: the time left goes on to the next level ---------- */

  var POP_MS = 5000, popTimer = null;
  function startMarathon() { startRound('level', unlocked(), null, { carry: 0, streak: 0 }); }
  /** Small popup after a cleared marathon level: the next level starts by itself after 5 s unless cancelled. */
  function marathonPop(next, carry, streak, gained) {
    var round = g, secs = Math.max(0, Math.floor(carry));
    $('pop-text').textContent = 'Level ' + round.level + ' cleared (+' + gained + ' points). Level ' + next + ' starts with +' + secs + 's carried over.';
    var fill = $('pop-fill'); fill.classList.remove('run'); void fill.offsetWidth; fill.classList.add('run');
    $('marathon-pop').classList.remove('hidden');
    function go() { if (g === round) startRound('level', next, null, { carry: secs, streak: streak }); }
    $('pop-go').onclick = go;
    $('pop-cancel').onclick = function () {
      hidePop();
      overlay('Level ' + round.level + ' cleared', 'Marathon stopped after ' + streak + ' level' + (streak === 1 ? '' : 's') + '. ' + secs + 's were left.' + wordsLine(),
        'Next level', function () { startLevel(next); },
        [{ label: 'New marathon', fn: function () { startRound('level', next, null, { carry: 0, streak: 0 }); } },
         { label: 'Review newest words', fn: function () { startRound('review'); } }]);
    };
    popTimer = setTimeout(go, POP_MS);
  }
  function hidePop() { clearTimeout(popTimer); popTimer = null; $('marathon-pop').classList.add('hidden'); }

  function overlay(title, text, primary, onPrimary, extras, list) {
    var ul = $('ov-list'); ul.innerHTML = ''; ul.classList.toggle('hidden', !(list && list.length));
    (list || []).forEach(function (x) { var li = document.createElement('li'); li.textContent = x; ul.appendChild(li); });
    var box = $('ov-extra'); box.innerHTML = '';
    (extras || []).forEach(function (x) {
      var b = document.createElement('button'); b.className = 'ghost'; b.textContent = x.label; b.onclick = x.fn; box.appendChild(b);
    });
    $('ov-title').textContent = title; $('ov-text').textContent = text;
    $('ov-primary').textContent = primary; $('ov-primary').onclick = onPrimary;
    $('ov-secondary').classList.toggle('hidden', primary === 'Menu'); // no duplicate Menu button
    $('overlay').classList.remove('hidden');
  }
  function hideOverlay() { $('overlay').classList.add('hidden'); }

  function toMenu() { stopTimer(); hidePop(); hideOverlay(); setMode(save.mode); }

  /* ---------- statistics ---------- */

  function pct(a, b) { return b ? Math.round(100 * a / b) + '%' : '–'; }

  function showStats() {
    var s = stats();
    var levelsCleared = Object.keys(s.levels).filter(function (k) { return s.levels[k].wins > 0; }).length;
    // fastest rounds: seconds per word, best first (level wins recorded since this feature existed)
    var fast = Object.keys(s.levels).filter(function (k) { return s.levels[k].fast; }).map(function (k) {
      var lv = s.levels[k];
      return { level: +k, time: lv.fast, words: lv.words, pace: lv.fast / lv.words };
    }).sort(function (a, b) { return a.pace - b.pace; });
    var tiles = [
      ['Highest level reached', unlocked()],
      ['Levels cleared', levelsCleared + ' / ' + L.MAX_LEVEL],
      ['Level attempts', s.attempts],
      ['Win rate', pct(s.wins, s.attempts)],
      ['Match accuracy', pct(s.matches, s.matches + s.misses)],
      ['Practice rounds cleared', s.practice],
      ['Longest marathon', (s.marathonBest || 0) + ' levels'],
      ['Total score', save.score],
      ['Words guessed', guessedIdx().length + ' / ' + V.ENTRIES.length],
      ['Words left to learn', V.ENTRIES.length - guessedIdx().length],
      ['Fastest pace', fast.length ? fast[0].pace.toFixed(1) + ' s / word' : '–'],
      ['Fastest round', fast.length ? fast[0].time + ' s · ' + fast[0].words + ' words' : '–'],
      ['Failed words to practice', failedIdx().length]
    ];
    var box = $('stats-tiles'); box.innerHTML = '';
    tiles.forEach(function (t) {
      var d = document.createElement('div'); d.className = 'tile';
      var v = document.createElement('strong'); v.textContent = t[1];
      var l = document.createElement('span'); l.textContent = t[0];
      d.appendChild(v); d.appendChild(l); box.appendChild(d);
    });

    $('stats-pair').textContent = V.LANGUAGES[save.native] + ' → ' + V.LANGUAGES[save.target];
    var hard = Object.keys(s.words).filter(function (k) { return s.words[k].miss > 0 && byId[k] != null; })
      .sort(function (a, b) { return s.words[b].miss - s.words[a].miss; }).slice(0, 10);
    var ft = $('stats-fast'); ft.innerHTML = '';
    if (!fast.length) {
      var fr0 = document.createElement('tr'), fd0 = document.createElement('td');
      fd0.colSpan = 4; fd0.textContent = 'Clear a level to see your fastest rounds.'; fr0.appendChild(fd0); ft.appendChild(fr0);
    }
    fast.slice(0, 5).forEach(function (r) {
      var tr = document.createElement('tr');
      ['Level ' + r.level, r.words + ' words', r.time + ' s', r.pace.toFixed(1) + ' s / word']
        .forEach(function (txt) { var td = document.createElement('td'); td.textContent = txt; tr.appendChild(td); });
      ft.appendChild(tr);
    });
    var tb = $('stats-hard'); tb.innerHTML = '';
    if (!hard.length) {
      var tr0 = document.createElement('tr'), td0 = document.createElement('td');
      td0.colSpan = 3; td0.textContent = 'No mistakes recorded yet.'; tr0.appendChild(td0); tb.appendChild(tr0);
    }
    hard.forEach(function (k) {
      var idx = byId[k], tr = document.createElement('tr');
      [shown(idx, save.native), shown(idx, save.target), s.words[k].miss + ' miss' + (s.words[k].miss > 1 ? 'es' : '')]
        .forEach(function (txt) { var td = document.createElement('td'); td.textContent = txt; tr.appendChild(td); });
      tb.appendChild(tr);
    });
    show('screen-stats');
  }

  /* ---------- init ---------- */

  function init() {
    if (save.native === save.target) { // repair an invalid saved pair
      save.target = Object.keys(V.LANGUAGES).filter(function (c) { return c !== save.native; })[0];
    }
    function changed() {
      setLangButton($('pick-native'), save.native); setLangButton($('pick-target'), save.target);
      var same = save.native === save.target;
      $('btn-start').disabled = same; $('btn-marathon').disabled = same; 
      persist(); refreshStart();
    }
    // the same language can never be chosen on both sides: it is greyed out in the other list
    var codes = Object.keys(V.LANGUAGES);
    $('pick-native').onclick = function () { openPicker('I speak', codes, save.native, save.target, function (c) { save.native = c; changed(); }); };
    $('pick-target').onclick = function () { openPicker('I want to learn', codes, save.target, save.native, function (c) { save.target = c; changed(); }); };
    $('picker-close').onclick = closePicker;
    $('picker').addEventListener('click', function (e) { if (e.target === $('picker')) closePicker(); });
    $('btn-menu').onclick = function () { setDrawer(!$('drawer').classList.contains('open')); };
    $('scrim').onclick = function () { setDrawer(false); };
    Array.prototype.forEach.call(document.querySelectorAll('.drawer-item'), function (b) { b.onclick = function () { if (b.dataset.screen === 'settings') showSettings(); else setMode(b.dataset.mode); }; });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { setDrawer(false); closePicker(); } });
    $('chk-picto').checked = save.picto !== false;
    $('chk-picto').onchange = function () { save.picto = $('chk-picto').checked; persist(); };
    $('chk-art').checked = save.showArticles !== false;
    $('chk-art').onchange = function () { save.showArticles = $('chk-art').checked; persist(); };
    $('chk-pron').checked = save.pron !== false;
    $('chk-pron').onchange = function () { save.pron = $('chk-pron').checked; persist(); };
    $('btn-start').onclick = function () { startLevel(unlocked()); };
    $('btn-marathon').onclick = startMarathon;
    $('btn-practice').onclick = function () { startRound('practice'); };
    $('btn-review').onclick = function () { startRound('review'); };
    $('btn-repeat').onclick = repeatLast;
    $('btn-stats').onclick = showStats;
    $('btn-stats-back').onclick = showSettings;
    $('btn-settings-back').onclick = toMenu;
    $('btn-stats-reset').onclick = function () {
      if (!confirm('Delete statistics and the failed-words list for this language pair?')) return;
      delete save.stats[key()]; delete save.failed[key()]; persist(); showStats();
    };
    $('btn-reset').onclick = function () {
      if (!confirm('Reset your level progress for this language pair? Statistics are kept.')) return;
      delete save.best[key()]; delete save.last[key()]; persist(); refreshStart(); showSettings();
      $('settings-note').textContent = 'Progress reset. You start again at level 1.';
    };
    $('btn-quit').onclick = toMenu;
    $('ov-secondary').onclick = toMenu;
    var v = window.APP_VERSION;
    if (v) $('version').textContent = $('drawer-version').textContent = 'Version ' + v.version + ' · built ' + v.built + (v.commit ? ' · ' + v.commit : '');
    changed(); setMode(save.mode);
  }

  // shared with the verb trainer (verbgame.js), which adds its own home screen
  window.App = {
    save: function () { return save; }, persist: persist, show: show, overlay: overlay, hideOverlay: hideOverlay, toMenu: toMenu,
    openPicker: openPicker, setLangButton: setLangButton, langHtml: langHtml, flag: flag,
    addMode: function (mode, home) { homes[mode] = home; },
    setLabel: setLabel, fitLabel: fitLabel, // used by the layout check script
    startStage: startStage, pathDone: pathDone, isGuessed: function (k) { return byId[k] != null && isGuessed(byId[k]); },
    word: function (k, lang) { return byId[k] != null ? shown(byId[k], lang) : k; }, picto: function (k) { return P.forWord(k); }
  };
  // starts once every script has loaded, so the verb trainer is registered
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
