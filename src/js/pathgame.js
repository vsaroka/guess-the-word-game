/* Learning path screen, Duolingo style: one section per topic (topics.js), each a winding path of 5 stages.
   Stages are played with the word game (game.js, window.App.startStage); progress is kept per language pair. */
(function () {
  var A = window.App, T = window.Topics;
  var $ = function (id) { return document.getElementById(id); };
  // the path winds left and right; every other section mirrors it
  var OFFSETS = [0, 44, 66, 44, 0];
  var COLORS = ['#58cc02', '#1cb0f6', '#ce82ff', '#ff9600', '#ff4b4b', '#2b70c9', '#00b8a9', '#e5a000'];

  function ui(en, de) { var n = A.save().native; return n === 'de' || n === 'bar' ? de : en; }

  function learned(t) { return t.words.filter(A.isGuessed).length; }

  /** The section to scroll to: the last one with progress that is not finished, else the first not finished. */
  function focusTopic(done) {
    var open = T.TOPICS.filter(function (t) { return (done[t.id] || 0) < T.STAGES; });
    var started = open.filter(function (t) { return done[t.id] > 0; });
    return (started[started.length - 1] || open[0] || T.TOPICS[0]).id;
  }

  function node(t, stage, state, side, color) {
    var b = document.createElement('button');
    var test = stage === T.STAGES;
    b.className = 'pnode ' + state + (test ? ' test' : '');
    b.style.setProperty('--c', color);
    b.style.transform = 'translateX(' + (side * OFFSETS[stage - 1]) + 'px)';
    b.setAttribute('aria-label', T.name(t, A.save().native) + ', ' + (test ? 'test' : 'stage ' + stage) + ', ' + state);
    b.innerHTML = '<span class="pn-icon" aria-hidden="true">' + (test ? '🏆' : state === 'done' ? '✓' : state === 'locked' ? '🔒' : '★') + '</span>';
    if (state === 'current') {
      var tip = document.createElement('span'); tip.className = 'pn-tip';
      tip.textContent = stage === 1 ? ui('Start', 'Start') : ui('Next', 'Weiter');
      b.appendChild(tip);
    }
    b.onclick = function () { openStage(t, stage, state); };
    return b;
  }
  /** A sheet that names the stage and its new words, with a start button. */
  function openStage(t, stage, state) {
    var save = A.save(), name = t.icon + ' ' + T.name(t, save.native), d = A.pathDone()[t.id] || 0;
    if (state === 'locked') {
      var cur = d + 1;
      A.overlay(name, ui('Finish ', 'Schließe zuerst ') + (cur >= T.STAGES ? ui('the test', 'den Test') : ui('stage ', 'Stufe ') + cur) + ui(' first.', ' ab.'),
        cur >= T.STAGES ? ui('Start the test', 'Test starten') : ui('Start stage ', 'Stufe ') + cur + ui('', ' starten'),
        function () { A.startStage(t.id, cur); });
      return;
    }
    var test = stage === T.STAGES, words = T.newWords(t, stage);
    var title = name + ' · ' + (test ? ui('Test', 'Test') : ui('Stage ', 'Stufe ') + stage + ' / ' + (T.STAGES - 1));
    var text = test
      ? ui('Up to 12 words from the whole topic, your mistakes first.', 'Bis zu 12 Wörter aus dem ganzen Thema, deine Fehler zuerst.')
      : words.length + ui(' words in this stage', ' Wörter in dieser Stufe') + (stage > 1 ? ui(', plus two from earlier stages', ', dazu zwei aus früheren Stufen') : '') + ':';
    var list = test ? [] : words.map(function (k) {
      var pic = A.picto(k); if (pic && pic.indexOf('<svg') === 0) pic = '';
      return (pic ? pic + ' ' : '') + A.word(k, save.target) + ' – ' + A.word(k, save.native);
    });
    A.overlay(title, text, state === 'done' ? ui('Play again', 'Nochmal spielen') : ui('Start', 'Start'),
      function () { A.startStage(t.id, stage); }, [], list);
  }

  function home() {
    var save = A.save(), d = A.pathDone(), focus = focusTopic(d);
    A.setLangButton($('ppick-native'), save.native); A.setLangButton($('ppick-target'), save.target);
    var box = $('path-list'); box.innerHTML = '';
    var total = 0, cleared = 0, focusEl = null;
    T.TOPICS.forEach(function (t, i) {
      var color = COLORS[i % COLORS.length], side = i % 2 ? -1 : 1, n = d[t.id] || 0;
      total += T.STAGES; cleared += Math.min(n, T.STAGES);
      var sec = document.createElement('section'); sec.className = 'psec'; sec.style.setProperty('--c', color);
      var head = document.createElement('div'); head.className = 'phead';
      head.innerHTML = '<span class="ph-icon" aria-hidden="true"></span><span class="ph-text"><small></small><strong></strong></span><span class="ph-count"></span>';
      head.querySelector('.ph-icon').textContent = t.icon;
      head.querySelector('small').textContent = ui('Section ', 'Abschnitt ') + (i + 1) + ' · ' + learned(t) + ' / ' + t.words.length + ui(' words', ' Wörter');
      head.querySelector('strong').textContent = T.name(t, save.native);
      head.querySelector('.ph-count').textContent = n >= T.STAGES ? '✓' : n + ' / ' + T.STAGES;
      sec.appendChild(head);
      var path = document.createElement('div'); path.className = 'ppath';
      for (var s = 1; s <= T.STAGES; s++) path.appendChild(node(t, s, T.stageState(d, t.id, s), side, color));
      sec.appendChild(path);
      box.appendChild(sec);
      if (t.id === focus) focusEl = sec;
    });
    $('path-info').textContent = cleared + ' / ' + total + ui(' stages cleared', ' Stufen geschafft');
    var same = save.native === save.target;
    box.classList.toggle('off', same);
    A.show('screen-path');
    if (focusEl && focusEl !== box.firstChild) focusEl.scrollIntoView({ block: 'start' });
    else window.scrollTo(0, 0);
  }

  function init() {
    var codes = Object.keys(window.Vocab.LANGUAGES), save = A.save();
    $('ppick-native').onclick = function () { A.openPicker('I speak', codes, save.native, save.target, function (c) { save.native = c; A.persist(); home(); }); };
    $('ppick-target').onclick = function () { A.openPicker('I want to learn', codes, save.target, save.native, function (c) { save.target = c; A.persist(); home(); }); };
  }

  A.addMode('path', home);
  init();
})();
