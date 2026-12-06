/* Verb training screen: rounds of 10 questions, "nous … (aller, présent)" with five forms to choose from.
   Uses the shared helpers from game.js (window.App) and the tables in verbs.js. */
(function () {
  var A = window.App, VB = window.Verbs, V = window.Vocab, S = window.Speech;
  var $ = function (id) { return document.getElementById(id); };
  var ROUND = 10, NEXT_MS = 900;
  var GROUPS = [['book', 'Découvertes 3'], ['regular', 'Regular'], ['irregular', 'Irregular'], ['all', 'All']];
  /** The verb groups a language offers: the Découvertes 3 list only where the language has book verbs. */
  function groups(lang) {
    var book = VB.LANGS[lang].verbs.some(function (v) { return v.book; });
    return GROUPS.filter(function (g) { return book || g[0] !== 'book'; });
  }

  function cfg() {
    var save = A.save();
    var c = save.verb || (save.verb = {});
    if (!VB.LANGS[c.lang]) c.lang = VB.LANGS[save.target] ? save.target : 'fr';
    if (!c.book) { c.book = true; c.group = 'book'; } // once: start on the Découvertes 3 verbs
    c.tenses = c.tenses || {};
    c.stats = c.stats || {};
    return c;
  }
  /** The chosen verb group, or all verbs when this language does not have it (no Découvertes list in English). */
  function group() {
    var c = cfg();
    return groups(c.lang).some(function (g) { return g[0] === c.group; }) ? c.group : 'all';
  }
  function tenses() {
    var c = cfg(), all = VB.LANGS[c.lang].tenses.map(function (t) { return t.id; });
    var t = (c.tenses[c.lang] || [all[0]]).filter(function (x) { return all.indexOf(x) >= 0; });
    return t.length ? t : [all[0]];
  }
  function stats() {
    var c = cfg();
    return c.stats[c.lang] || (c.stats[c.lang] = { rounds: 0, first: 0, total: 0, items: {} });
  }

  // the meaning of a verb in the player's language, from the word list when it has the verb
  var byEn = {};
  V.ENTRIES.forEach(function (e) { byEn[e.en] = e; });
  function gloss(v) {
    var save = A.save(), c = cfg();
    if (save.native === c.lang) return '';
    if (save.native === 'de' && v.de) return v.de;
    var e = byEn[v.gloss];
    return e && e[save.native] ? e[save.native] : v.gloss;
  }

  /* ---------- home ---------- */

  function weakItems() {
    var c = cfg(), st = stats(), ts = tenses();
    return VB.items(c.lang, group(), ts).filter(function (it) { var k = st.items[VB.itemKey(it)]; return k && k.miss > 0; })
      .sort(function (a, b) { return st.items[VB.itemKey(b)].miss - st.items[VB.itemKey(a)].miss; });
  }

  function chip(label, on, fn, radio) {
    var b = document.createElement('button');
    b.className = 'chip' + (on ? ' on' : '');
    b.setAttribute(radio ? 'aria-checked' : 'aria-pressed', on ? 'true' : 'false');
    if (radio) b.setAttribute('role', 'radio');
    b.textContent = label; b.onclick = fn;
    return b;
  }

  function home() {
    var save = A.save(), c = cfg(), L = VB.LANGS[c.lang], st = stats();
    A.setLangButton($('vpick-native'), save.native);
    A.setLangButton($('vpick-lang'), c.lang);
    var g = $('v-groups'); g.innerHTML = '';
    groups(c.lang).forEach(function (x) {
      g.appendChild(chip(x[1], group() === x[0], function () { c.group = x[0]; A.persist(); home(); }, true));
    });
    var tbox = $('v-tenses'), on = tenses(); tbox.innerHTML = '';
    L.tenses.forEach(function (t) {
      var sel = on.indexOf(t.id) >= 0;
      tbox.appendChild(chip(t.label, sel, function () {
        var next = sel ? on.filter(function (x) { return x !== t.id; }) : on.concat([t.id]);
        if (!next.length) return; // at least one tense
        c.tenses[c.lang] = next; A.persist(); home();
      }));
    });
    var book = L.verbs.filter(function (v) { return v.book; }).length;
    var reg = L.verbs.filter(function (v) { return v.group === 'regular' && !v.book; }).length, irr = L.verbs.length - reg - book;
    $('v-info').textContent = (book ? book + ' Découvertes 3 verbs, ' : '') + reg + ' regular and ' + irr + ' irregular verbs' +
      (st.total ? ' · ' + st.total + ' answered, ' + Math.round(100 * st.first / st.total) + '% right at the first try' : '');
    var weak = weakItems().length;
    $('btn-verbs-weak').textContent = 'Practice mistakes (' + weak + ')';
    $('btn-verbs-weak').disabled = weak === 0;
    A.show('screen-verbs');
  }

  /* ---------- a round ---------- */

  var r = null;

  function start(weak) {
    var c = cfg(), qs;
    if (weak) {
      qs = weakItems().slice(0, ROUND).map(function (it) {
        return { lang: it.lang, verb: it.verb, tense: it.tense, p: it.p, answer: VB.answer(it), options: VB.options(it) };
      });
      qs = qs.sort(function () { return Math.random() - 0.5; });
    } else {
      qs = VB.round(c.lang, group(), tenses(), ROUND, stats().items);
    }
    if (!qs.length) { home(); return; }
    r = { qs: qs, i: 0, right: 0, missed: [], miss: false, busy: false, weak: !!weak };
    A.hideOverlay();
    A.show('screen-verb-game');
    question();
  }

  function question() {
    var q = r.qs[r.i], L = VB.LANGS[q.lang], v = VB.find(q.lang, q.verb);
    $('vhud-label').innerHTML = A.flag(q.lang) + ' ' + (r.weak ? 'Mistakes' : 'Verbs');
    $('vhud-score').textContent = r.right + ' / ' + r.qs.length;
    $('vbar-fill').style.width = (100 * r.i / r.qs.length) + '%';
    $('vq-count').textContent = 'Question ' + (r.i + 1) + ' / ' + r.qs.length + ' · ' + (v.book ? 'Découvertes 3' : v.group === 'regular' ? 'regular verb' : 'irregular verb');
    $('vq-tense').textContent = VB.tenseLabel(q.lang, q.tense);
    $('vq-inf').textContent = q.verb;
    var gl = gloss(v);
    $('vq-gloss').textContent = gl ? '(' + gl + ')' : '';
    // impersonal verbs: "il faut"; impératif: the person in brackets, "(nous) … !"
    $('vq-person').textContent = v.only ? 'il' : q.tense === 'imperative' ? '(' + L.persons[q.p] + ')' : L.persons[q.p];
    $('vq-blank').textContent = '…'; $('vq-blank').classList.remove('done');
    var box = $('vq-options'); box.innerHTML = '';
    q.options.forEach(function (o) {
      var b = document.createElement('button');
      b.textContent = o;
      b.onclick = function () { pick(o, b); };
      box.appendChild(b);
    });
    r.miss = false; r.busy = false;
  }

  function mark(q, ok) {
    var st = stats(), k = VB.itemKey(q), it = st.items[k] || (st.items[k] = { ok: 0, miss: 0 });
    if (ok) { it.ok++; if (!r.miss && it.miss > 0) it.miss--; } // right at the first try: one mistake paid off
    else it.miss = Math.min(5, it.miss + 1);
  }

  function pick(o, b) {
    if (!r || r.busy || b.classList.contains('bad')) return;
    var q = r.qs[r.i], st = stats();
    if (o === q.answer) {
      r.busy = true; b.classList.add('done');
      st.total++;
      if (!r.miss) { st.first++; r.right++; }
      mark(q, true); A.persist();
      $('vq-blank').textContent = o; $('vq-blank').classList.add('done');
      $('vhud-score').textContent = r.right + ' / ' + r.qs.length;
      if (S.canSpeak(q.lang)) S.speak(VB.sentence(q, o), q.lang);
      var round = r;
      setTimeout(function () {
        if (r !== round) return;
        r.i++;
        if (r.i >= r.qs.length) finish(); else question();
      }, NEXT_MS);
    } else {
      b.classList.add('bad');
      if (!r.miss) r.missed.push(q);
      r.miss = true; mark(q, false); A.persist();
    }
  }

  function finish() {
    var st = stats(); st.rounds++; A.persist();
    $('vbar-fill').style.width = '100%';
    var n = r.qs.length, weak = weakItems().length;
    var list = r.missed.map(function (q) { return VB.sentence(q, q.answer) + '  (' + q.verb + ', ' + VB.tenseLabel(q.lang, q.tense) + ')'; });
    A.overlay(r.right === n ? 'Perfect round!' : 'Round done',
      r.right + ' of ' + n + ' right at the first try.' + (list.length ? ' The right forms:' : ''),
      'Next round', function () { start(false); },
      weak ? [{ label: 'Practice mistakes (' + weak + ')', fn: function () { start(true); } }] : [],
      list);
  }

  /* ---------- wiring ---------- */

  $('vpick-native').onclick = function () {
    var save = A.save();
    A.openPicker('I speak', Object.keys(V.LANGUAGES), save.native, null, function (c) { save.native = c; if (save.target === c) save.target = save.native === 'fr' ? 'en' : 'fr'; A.persist(); home(); });
  };
  $('vpick-lang').onclick = function () {
    var c = cfg();
    A.openPicker('Verbs in', VB.languages(), c.lang, null, function (x) { c.lang = x; A.persist(); home(); });
  };
  $('btn-verbs-start').onclick = function () { start(false); };
  $('btn-verbs-weak').onclick = function () { start(true); };
  $('btn-vquit').onclick = function () { r = null; A.toMenu(); };

  A.addMode('verbs', home);
})();
