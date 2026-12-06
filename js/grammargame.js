/* Grammar training screen: rounds of 10 fill-the-gap questions on A1 topics, with the rule and a short explanation
   in the player's language (German or English). Uses the shared helpers from game.js (window.App) and grammar.js. */
(function () {
  var A = window.App, G = window.Grammar, V = window.Vocab, S = window.Speech;
  var $ = function (id) { return document.getElementById(id); };
  var ROUND = 10, NEXT_MS = 1600;

  function cfg() {
    var save = A.save();
    var c = save.grammar || (save.grammar = {});
    if (!G.LANGS[c.lang]) c.lang = G.LANGS[save.target] ? save.target : 'fr';
    c.topics = c.topics || {};
    c.stats = c.stats || {};
    return c;
  }
  /** The chosen topics of the current language; all of them at first. */
  function chosen() {
    var c = cfg(), all = G.topics(c.lang).map(function (t) { return t.id; });
    var t = (c.topics[c.lang] || all).filter(function (x) { return all.indexOf(x) >= 0; });
    return t.length ? t : all;
  }
  function stats() {
    var c = cfg();
    return c.stats[c.lang] || (c.stats[c.lang] = { rounds: 0, first: 0, total: 0, items: {} });
  }
  function ui() { return G.ui(A.save().native); }
  /** The translation of a sentence in the player's language, if we have it and it is not the language being learnt. */
  function translation(q) {
    var n = A.save().native;
    if (n === q.lang) return '';
    return n === 'de' ? q.tr[1] : q.tr[0] || '';
  }

  /* ---------- home ---------- */

  function weakItems() {
    var st = stats(), on = chosen();
    return Object.keys(st.items).filter(function (k) { return st.items[k].miss > 0; })
      .map(function (k) { var q = G.byKey(k); if (q) q.miss = st.items[k].miss; return q; })
      .filter(function (q) { return q && q.lang === cfg().lang && on.indexOf(q.topic) >= 0; })
      .sort(function (a, b) { return b.miss - a.miss; });
  }

  function chip(label, on, fn) {
    var b = document.createElement('button');
    b.className = 'chip' + (on ? ' on' : '');
    b.setAttribute('aria-pressed', on ? 'true' : 'false');
    b.textContent = label; b.onclick = fn;
    return b;
  }

  function home() {
    var save = A.save(), c = cfg(), st = stats(), on = chosen(), all = G.topics(c.lang), u = ui();
    A.setLangButton($('gpick-native'), save.native);
    A.setLangButton($('gpick-lang'), c.lang);
    var box = $('g-topics'); box.innerHTML = '';
    function topicChip(t, into) {
      var sel = on.indexOf(t.id) >= 0;
      into.appendChild(chip(t.name[u], sel, function () {
        var next = sel ? on.filter(function (x) { return x !== t.id; }) : on.concat([t.id]);
        if (!next.length) return; // at least one topic
        c.topics[c.lang] = next; A.persist(); home();
      }));
    }
    var books = [];
    all.forEach(function (t) { if (t.book && books.indexOf(t.book) < 0) books.push(t.book); });
    if (!books.length) { box.className = 'chips'; all.forEach(function (t) { topicChip(t, box); }); }
    else {
      // French: one group per Découvertes book, each with its own on/off switch
      box.className = '';
      books.forEach(function (b) {
        var ts = all.filter(function (t) { return t.book === b; }), ids = ts.map(function (t) { return t.id; });
        var full = ids.every(function (id) { return on.indexOf(id) >= 0; });
        var head = document.createElement('p'); head.className = 'field-label book-label';
        head.appendChild(document.createTextNode('Découvertes ' + b + ' '));
        var sw = document.createElement('button'); sw.className = 'link-btn';
        sw.textContent = full ? (u ? 'abwählen' : 'none') : (u ? 'alle' : 'all');
        sw.onclick = function () {
          var next = full ? on.filter(function (x) { return ids.indexOf(x) < 0; }) : on.concat(ids.filter(function (x) { return on.indexOf(x) < 0; }));
          if (!next.length) return;
          c.topics[c.lang] = next; A.persist(); home();
        };
        head.appendChild(sw); box.appendChild(head);
        var row = document.createElement('div'); row.className = 'chips';
        ts.forEach(function (t) { topicChip(t, row); });
        box.appendChild(row);
      });
    }
    var every = on.length === all.length;
    $('g-all').textContent = every ? 'Choose one' : 'Select all';
    $('g-all').onclick = function () { c.topics[c.lang] = every ? [all[0].id] : all.map(function (t) { return t.id; }); A.persist(); home(); };
    var n = G.items(c.lang, on).length;
    $('g-info').textContent = on.length + ' of ' + all.length + ' topics, ' + n + ' questions' +
      (st.total ? ' · ' + st.total + ' answered, ' + Math.round(100 * st.first / st.total) + '% right at the first try' : '');
    var weak = weakItems().length;
    $('btn-grammar-weak').textContent = 'Practice mistakes (' + weak + ')';
    $('btn-grammar-weak').disabled = weak === 0;
    A.show('screen-grammar');
  }

  /* ---------- a round ---------- */

  var r = null;

  function start(weak) {
    var c = cfg(), qs;
    if (weak) qs = weakItems().slice(0, ROUND).map(function (q) { q.options = G.options(q); return q; }).sort(function () { return Math.random() - 0.5; });
    else qs = G.round(c.lang, chosen(), ROUND, stats().items);
    if (!qs.length) { home(); return; }
    r = { qs: qs, i: 0, right: 0, missed: [], miss: false, busy: false, weak: !!weak };
    A.hideOverlay();
    A.show('screen-grammar-game');
    question();
  }

  function setRule(open) {
    $('gq-rule').classList.toggle('hidden', !open);
    $('gq-rule-btn').setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  function question() {
    var q = r.qs[r.i], t = G.topic(q.lang, q.topic), u = ui();
    $('ghud-label').innerHTML = A.flag(q.lang) + ' ' + (r.weak ? 'Mistakes' : 'Grammar');
    $('ghud-score').textContent = r.right + ' / ' + r.qs.length;
    $('gbar-fill').style.width = (100 * r.i / r.qs.length) + '%';
    $('gq-count').textContent = 'Question ' + (r.i + 1) + ' / ' + r.qs.length;
    $('gq-topic').textContent = t.name[u];
    $('gq-rule').textContent = t.rule[u];
    setRule(false);
    var parts = q.sentence.split('___');
    $('gq-before').textContent = parts[0];
    $('gq-after').textContent = parts[1] || '';
    $('gq-blank').textContent = '…'; $('gq-blank').classList.remove('done');
    $('gq-tr').textContent = translation(q);
    $('gq-why').classList.add('hidden'); $('gq-why').classList.remove('ok');
    $('gq-next').classList.add('hidden');
    var box = $('gq-options'); box.innerHTML = '';
    box.classList.toggle('long', q.options.some(function (o) { return o.length > 14; }));
    q.options.forEach(function (o) {
      var b = document.createElement('button');
      b.textContent = o;
      b.onclick = function () { pick(o, b); };
      box.appendChild(b);
    });
    r.miss = false; r.busy = false;
  }

  function why(q, ok) {
    var t = G.topic(q.lang, q.topic), n = t.notes[q.note];
    var el = $('gq-why');
    el.textContent = (ok ? '✓ ' : '✗ ') + (n ? n[ui()] : '');
    el.classList.toggle('ok', ok);
    el.classList.remove('hidden');
  }

  function mark(q, ok) {
    var st = stats(), k = G.itemKey(q), it = st.items[k] || (st.items[k] = { ok: 0, miss: 0 });
    if (ok) { it.ok++; if (!r.miss && it.miss > 0) it.miss--; } // right at the first try: one mistake paid off
    else it.miss = Math.min(5, it.miss + 1);
  }

  function next() {
    r.i++;
    if (r.i >= r.qs.length) finish(); else question();
  }

  function pick(o, b) {
    if (!r || r.busy || b.classList.contains('bad')) return;
    var q = r.qs[r.i], st = stats();
    if (o === q.answer) {
      r.busy = true; b.classList.add('done');
      st.total++;
      if (!r.miss) { st.first++; r.right++; }
      mark(q, true); A.persist();
      $('gq-blank').textContent = o === '—' ? '∅' : o; $('gq-blank').classList.add('done');
      $('ghud-score').textContent = r.right + ' / ' + r.qs.length;
      why(q, true);
      if (S.canSpeak(q.lang)) S.speak(G.fill(q), q.lang);
      if (r.miss) { $('gq-next').classList.remove('hidden'); $('gq-next').focus(); return; } // after a mistake: read, then go on
      var round = r;
      setTimeout(function () { if (r === round) next(); }, NEXT_MS);
    } else {
      b.classList.add('bad');
      if (!r.miss) r.missed.push(q);
      r.miss = true; mark(q, false); A.persist();
      why(q, false);
    }
  }

  function finish() {
    var st = stats(); st.rounds++; A.persist();
    $('gbar-fill').style.width = '100%';
    var n = r.qs.length, weak = weakItems().length;
    var list = r.missed.map(function (q) { return G.fill(q); });
    A.overlay(r.right === n ? 'Perfect round!' : 'Round done',
      r.right + ' of ' + n + ' right at the first try.' + (list.length ? ' The right sentences:' : ''),
      'Next round', function () { start(false); },
      weak ? [{ label: 'Practice mistakes (' + weak + ')', fn: function () { start(true); } }] : [],
      list);
  }

  /* ---------- wiring ---------- */

  $('gpick-native').onclick = function () {
    var save = A.save();
    A.openPicker('I speak', Object.keys(V.LANGUAGES), save.native, null, function (c) { save.native = c; if (save.target === c) save.target = save.native === 'fr' ? 'en' : 'fr'; A.persist(); home(); });
  };
  $('gpick-lang').onclick = function () {
    var c = cfg();
    A.openPicker('Grammar in', G.languages(), c.lang, null, function (x) { c.lang = x; A.persist(); home(); });
  };
  $('gq-rule-btn').onclick = function () { setRule($('gq-rule').classList.contains('hidden')); };
  $('gq-next').onclick = function () { if (r) next(); };
  $('btn-grammar-start').onclick = function () { start(false); };
  $('btn-grammar-weak').onclick = function () { start(true); };
  $('btn-gquit').onclick = function () { r = null; A.toMenu(); };

  A.addMode('grammar', home);
})();
