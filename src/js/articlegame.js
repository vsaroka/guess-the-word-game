/* Article trainer screen: rounds of 10 nouns from the word list with their picture; pick der / die / das or le / la.
   Uses the shared helpers from game.js (window.App), the genders in articles.js and the pictures in pictos.js. */
(function () {
  var A = window.App, AR = window.Articles, V = window.Vocab, P = window.Pictos, S = window.Speech;
  var $ = function (id) { return document.getElementById(id); };
  var ROUND = 10, NEXT_MS = 1100;
  var GROUPS = [['common', 'Common words'], ['all', 'All words']];
  var GENDER_NAME = { m: ['masculine', 'maskulin'], f: ['feminine', 'feminin'], n: ['neuter', 'neutral'] };

  function cfg() {
    var save = A.save();
    var c = save.articles || (save.articles = {});
    if (AR.LANGS.indexOf(c.lang) < 0) c.lang = AR.LANGS.indexOf(save.target) >= 0 ? save.target : 'fr';
    if (!c.group) c.group = 'common';
    c.stats = c.stats || {};
    return c;
  }
  function stats() {
    var c = cfg();
    return c.stats[c.lang] || (c.stats[c.lang] = { rounds: 0, first: 0, total: 0, items: {} });
  }
  function ui() { return A.save().native === 'de' ? 1 : 0; }
  function translation(x) {
    var n = A.save().native;
    return n === x.lang ? '' : V.ENTRIES[x.idx][n] || '';
  }

  /* ---------- home ---------- */

  function weakItems() {
    var c = cfg(), st = stats();
    return AR.nouns(c.lang).filter(function (x) { var k = st.items[x.word]; return k && k.miss > 0; })
      .sort(function (a, b) { return st.items[b.word].miss - st.items[a.word].miss; });
  }

  function chip(label, on, fn) {
    var b = document.createElement('button');
    b.className = 'chip' + (on ? ' on' : '');
    b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', on ? 'true' : 'false');
    b.textContent = label; b.onclick = fn;
    return b;
  }

  function home() {
    var save = A.save(), c = cfg(), st = stats();
    A.setLangButton($('apick-native'), save.native);
    A.setLangButton($('apick-lang'), c.lang);
    var all = AR.nouns(c.lang), common = all.filter(function (x) { return x.idx < AR.COMMON; }).length;
    var g = $('a-groups'); g.innerHTML = '';
    GROUPS.forEach(function (x) {
      var n = x[0] === 'common' ? common : all.length;
      g.appendChild(chip(x[1] + ' (' + n + ')', c.group === x[0], function () { c.group = x[0]; A.persist(); home(); }));
    });
    $('a-info').textContent = st.total ? st.total + ' answered, ' + Math.round(100 * st.first / st.total) + '% right at the first try' : '';
    var weak = weakItems().length;
    $('btn-articles-weak').textContent = 'Practice mistakes (' + weak + ')';
    $('btn-articles-weak').disabled = weak === 0;
    A.show('screen-articles');
  }

  /* ---------- a round ---------- */

  var r = null;

  function start(weak) {
    var c = cfg(), qs;
    if (weak) qs = weakItems().slice(0, ROUND).sort(function () { return Math.random() - 0.5; });
    else qs = AR.round(c.lang, c.group, ROUND, stats().items);
    if (!qs.length) { home(); return; }
    r = { qs: qs, i: 0, right: 0, missed: [], miss: false, busy: false, weak: !!weak };
    A.hideOverlay();
    A.show('screen-article-game');
    question();
  }

  function question() {
    var x = r.qs[r.i];
    $('ahud-label').innerHTML = A.flag(x.lang) + ' ' + (r.weak ? 'Mistakes' : 'Articles');
    $('ahud-score').textContent = r.right + ' / ' + r.qs.length;
    $('abar-fill').style.width = (100 * r.i / r.qs.length) + '%';
    $('aq-count').textContent = 'Word ' + (r.i + 1) + ' / ' + r.qs.length;
    var pic = A.save().picto !== false ? P.forWord(V.ENTRIES[x.idx].en) : '';
    if (pic.indexOf('<svg') === 0) $('aq-pic').innerHTML = pic; else $('aq-pic').textContent = pic;
    $('aq-art').textContent = '…'; $('aq-art').classList.remove('done');
    $('aq-noun').textContent = x.word;
    $('aq-tr').textContent = translation(x);
    $('aq-why').classList.add('hidden'); $('aq-why').classList.remove('ok');
    $('aq-next').classList.add('hidden');
    var box = $('aq-options'); box.innerHTML = '';
    var opts = AR.choices(x.lang, x.word);
    box.classList.toggle('two', opts.length === 2);
    opts.forEach(function (o) {
      var b = document.createElement('button');
      b.textContent = o;
      b.onclick = function () { pick(o, b); };
      box.appendChild(b);
    });
    r.miss = false; r.busy = false;
  }

  function why(x, ok) {
    var u = ui(), h = AR.hint(x.lang, x.word), g = GENDER_NAME[x.gender][u];
    var text = AR.withArticle(x.lang, x.word) + ' · ' + g + (h ? '. ' + h[u] : '');
    $('aq-why').textContent = (ok ? '✓ ' : '✗ ') + text;
    $('aq-why').classList.toggle('ok', ok);
    $('aq-why').classList.remove('hidden');
  }

  function mark(x, ok) {
    var st = stats(), it = st.items[x.word] || (st.items[x.word] = { ok: 0, miss: 0 });
    if (ok) { it.ok++; if (!r.miss && it.miss > 0) it.miss--; }
    else it.miss = Math.min(5, it.miss + 1);
  }

  function next() { r.i++; if (r.i >= r.qs.length) finish(); else question(); }

  function pick(o, b) {
    if (!r || r.busy || b.classList.contains('bad')) return;
    var x = r.qs[r.i], st = stats(), right = AR.answer(x.lang, x.word);
    if (o === right) {
      r.busy = true; b.classList.add('done');
      st.total++;
      if (!r.miss) { st.first++; r.right++; }
      mark(x, true); A.persist();
      $('aq-art').textContent = o; $('aq-art').classList.add('done');
      $('ahud-score').textContent = r.right + ' / ' + r.qs.length;
      why(x, true);
      if (S.canSpeak(x.lang)) S.speak(x.lang === 'fr' && AR.elides(x.word) ? 'l\'' + x.word : right + ' ' + x.word, x.lang);
      if (r.miss) { $('aq-next').classList.remove('hidden'); $('aq-next').focus(); return; }
      var round = r;
      setTimeout(function () { if (r === round) next(); }, NEXT_MS);
    } else {
      b.classList.add('bad');
      if (!r.miss) r.missed.push(x);
      r.miss = true; mark(x, false); A.persist();
    }
  }

  function finish() {
    var st = stats(); st.rounds++; A.persist();
    $('abar-fill').style.width = '100%';
    var n = r.qs.length, weak = weakItems().length;
    var list = r.missed.map(function (x) { return AR.withArticle(x.lang, x.word) + (translation(x) ? '  (' + translation(x) + ')' : ''); });
    A.overlay(r.right === n ? 'Perfect round!' : 'Round done',
      r.right + ' of ' + n + ' right at the first try.' + (list.length ? ' Learn these:' : ''),
      'Next round', function () { start(false); },
      weak ? [{ label: 'Practice mistakes (' + weak + ')', fn: function () { start(true); } }] : [],
      list);
  }

  /* ---------- wiring ---------- */

  $('apick-native').onclick = function () {
    var save = A.save();
    A.openPicker('I speak', Object.keys(V.LANGUAGES), save.native, null, function (c) { save.native = c; if (save.target === c) save.target = save.native === 'fr' ? 'en' : 'fr'; A.persist(); home(); });
  };
  $('apick-lang').onclick = function () {
    var c = cfg();
    A.openPicker('Articles in', AR.LANGS, c.lang, null, function (x) { c.lang = x; A.persist(); home(); });
  };
  $('aq-next').onclick = function () { if (r) next(); };
  $('btn-articles-start').onclick = function () { start(false); };
  $('btn-articles-weak').onclick = function () { start(true); };
  $('btn-aquit').onclick = function () { r = null; A.toMenu(); };

  A.addMode('articles', home);
})();
