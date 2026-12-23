/* Tense training screen: two model sentences show how the verb changes, the third has a gap. Choose a form, then check it.
   A sentence answered wrongly comes back at the end of the round. Uses the shared helpers from game.js (window.App) and tenses.js. */
(function () {
  var A = window.App, T = window.Tenses, V = window.Vocab, S = window.Speech;
  var $ = function (id) { return document.getElementById(id); };
  var ROUND = 10;
  // texts of the game screen: English, German
  var TXT = {
    title: ['Choose the missing word', 'Wähle das fehlende Wort'], check: ['Check', 'Überprüfen'], next: ['Continue', 'Weiter'],
    ok: ['Correct!', 'Richtig!'], bad: ['Correct answer:', 'Richtige Antwort:'], again: ['Once more', 'Noch einmal']
  };

  function cfg() {
    var save = A.save(), c = save.tenses || (save.tenses = {});
    if (!T.LANGS[c.lang]) c.lang = T.LANGS[save.target] ? save.target : 'fr';
    c.on = c.on || {};
    c.stats = c.stats || {};
    return c;
  }
  /** The chosen tenses of the current language; all of them at first. */
  function chosen() {
    var c = cfg(), all = T.tenses(c.lang).map(function (t) { return t.id; });
    var on = (c.on[c.lang] || all).filter(function (x) { return all.indexOf(x) >= 0; });
    return on.length ? on : all;
  }
  function stats() {
    var c = cfg();
    return c.stats[c.lang] || (c.stats[c.lang] = { rounds: 0, first: 0, total: 0, items: {} });
  }
  function txt(k) { return TXT[k][T.ui(A.save().native)]; }

  /* ---------- home ---------- */

  function weakItems() {
    var st = stats(), on = chosen();
    return Object.keys(st.items).filter(function (k) { return st.items[k].miss > 0; })
      .sort(function (a, b) { return st.items[b].miss - st.items[a].miss; })
      .map(T.byKey).filter(function (q) { return q && on.indexOf(q.tense) >= 0; });
  }

  function home() {
    var c = cfg(), st = stats(), on = chosen(), all = T.tenses(c.lang);
    A.setLangButton($('tpick-native'), A.save().native);
    A.setLangButton($('tpick-lang'), c.lang);
    var box = $('t-tenses'); box.innerHTML = '';
    all.forEach(function (t) {
      var sel = on.indexOf(t.id) >= 0, b = document.createElement('button');
      b.className = 'chip' + (sel ? ' on' : '');
      b.setAttribute('aria-pressed', sel ? 'true' : 'false');
      b.textContent = t.label;
      b.onclick = function () {
        var next = sel ? on.filter(function (x) { return x !== t.id; }) : on.concat([t.id]);
        if (!next.length) return; // at least one tense
        c.on[c.lang] = next; A.persist(); home();
      };
      box.appendChild(b);
    });
    $('t-info').textContent = T.items(c.lang, on).length + ' sentences' +
      (st.total ? ' · ' + st.total + ' answered, ' + Math.round(100 * st.first / st.total) + '% right at the first try' : '');
    var weak = weakItems().length;
    $('btn-tenses-weak').textContent = 'Practice mistakes (' + weak + ')';
    $('btn-tenses-weak').disabled = weak === 0;
    A.show('screen-tenses');
  }

  /* ---------- a round ---------- */

  var r = null;

  function start(weak) {
    var qs = weak ? weakItems().slice(0, ROUND).map(function (q) { return T.prepare(q); }) : T.round(cfg().lang, chosen(), ROUND, stats().items);
    if (!qs.length) { home(); return; }
    r = { queue: qs, n: qs.length, done: 0, right: 0, missed: [], sel: null, checked: false };
    A.hideOverlay();
    A.show('screen-tense-game');
    question();
  }

  /** One line of the box; the gap is left empty when `gap` is set. */
  function line(el, sentence, gap) {
    el.innerHTML = '';
    T.pieces(sentence).forEach(function (p) {
      var s = document.createElement('span');
      if (gap && p.gap) { s.id = 'tq-blank'; s.className = 'tq-blank'; s.setAttribute('aria-label', '…'); }
      else { s.textContent = p.text; if (p.verb && !gap) s.className = 'tq-verb'; }
      el.appendChild(s);
    });
  }

  function question() {
    var q = r.queue[0], n = A.save().native;
    r.sel = null; r.checked = false;
    $('tbar-fill').style.width = (100 * r.done / r.n) + '%';
    $('tq-tense').textContent = T.tense(q.lang, q.tense).label + (q.again ? ' · ' + txt('again') : '');
    $('tq-title').textContent = txt('title');
    ['tq-model1', 'tq-model2', 'tq-ask'].forEach(function (id) { $(id).lang = q.lang; });
    line($('tq-model1'), q.model[0]);
    line($('tq-model2'), q.model[1]);
    line($('tq-ask'), q.sentence, true);
    $('tq-tr').textContent = n === q.lang ? '' : q.tr[T.ui(n)];
    var box = $('tq-options'); box.innerHTML = '';
    q.options.forEach(function (o) {
      var b = document.createElement('button');
      b.textContent = o; b.lang = q.lang; b.setAttribute('aria-pressed', 'false');
      b.onclick = function () { select(o, b); };
      box.appendChild(b);
    });
    $('tq-foot').className = 'tq-foot';
    $('tq-result').classList.add('hidden');
    $('tq-check').textContent = txt('check');
    $('tq-check').disabled = true;
    window.scrollTo(0, 0);
  }

  function select(o, b) {
    if (r.checked) return;
    r.sel = o;
    Array.prototype.forEach.call($('tq-options').children, function (x) {
      x.classList.toggle('sel', x === b); x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
    });
    $('tq-check').disabled = false;
  }

  function check() {
    var q = r.queue[0], st = stats(), k = T.itemKey(q), ok = r.sel === q.answer;
    var it = st.items[k] || (st.items[k] = { ok: 0, miss: 0 });
    r.checked = true;
    if (ok) {
      it.ok++; r.done++;
      if (!q.again) { r.right++; st.first++; if (it.miss > 0) it.miss--; } // right at the first try: one mistake paid off
    } else {
      it.miss = Math.min(5, it.miss + 1);
      if (!q.again) r.missed.push(q);
    }
    if (!q.again) st.total++;
    A.persist();
    Array.prototype.forEach.call($('tq-options').children, function (x) {
      x.disabled = true; x.classList.remove('sel');
      if (x.textContent === q.answer) x.classList.add('done');
      else if (x.textContent === r.sel) x.classList.add('bad');
    });
    $('tq-blank').textContent = q.answer; $('tq-blank').removeAttribute('aria-label'); $('tq-blank').classList.add('done');
    $('tbar-fill').style.width = (100 * r.done / r.n) + '%';
    $('tq-foot').classList.add(ok ? 'ok' : 'bad');
    $('tq-verdict').textContent = ok ? '✓ ' + txt('ok') : '✗ ' + txt('bad') + ' ' + q.answer;
    $('tq-note').textContent = q.note[T.ui(A.save().native)];
    $('tq-result').classList.remove('hidden');
    $('tq-check').textContent = txt('next');
    if (S.canSpeak(q.lang)) S.speak(T.plain(q.sentence), q.lang);
  }

  function next() {
    var q = r.queue.shift();
    if (r.sel !== q.answer) { q.again = true; r.queue.push(T.prepare(q)); } // comes back until it is right
    if (r.queue.length) question(); else finish();
  }

  function finish() {
    var st = stats(); st.rounds++; A.persist();
    var weak = weakItems().length, list = r.missed.map(function (q) { return T.plain(q.sentence); });
    A.overlay(r.right === r.n ? 'Perfect round!' : 'Round done',
      r.right + ' of ' + r.n + ' right at the first try.' + (list.length ? ' The right sentences:' : ''),
      'Next round', function () { start(false); },
      weak ? [{ label: 'Practice mistakes (' + weak + ')', fn: function () { start(true); } }] : [],
      list);
  }

  /* ---------- wiring ---------- */

  $('tpick-native').onclick = function () {
    var save = A.save();
    A.openPicker('I speak', Object.keys(V.LANGUAGES), save.native, null, function (c) { save.native = c; if (save.target === c) save.target = save.native === 'fr' ? 'en' : 'fr'; A.persist(); home(); });
  };
  $('tpick-lang').onclick = function () {
    var c = cfg();
    A.openPicker('Tenses in', T.languages(), c.lang, null, function (x) { c.lang = x; A.persist(); home(); });
  };
  $('tq-check').onclick = function () { if (!r) return; if (r.checked) next(); else if (r.sel) check(); };
  $('btn-tenses-start').onclick = function () { start(false); };
  $('btn-tenses-weak').onclick = function () { start(true); };
  $('btn-tquit').onclick = function () { r = null; A.toMenu(); };

  A.addMode('tenses', home);
})();
