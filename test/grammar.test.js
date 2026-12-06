const test = require('node:test');
const assert = require('node:assert');
const G = require('../src/js/grammar.js');

test('German, French and English each have A1 topics with rules and notes in English and German', () => {
  assert.deepStrictEqual(G.languages().sort(), ['de', 'en', 'fr']);
  for (const lang of G.languages()) {
    const ts = G.topics(lang);
    assert.ok(ts.length >= 7, lang);
    assert.strictEqual(new Set(ts.map(t => t.id)).size, ts.length);
    for (const t of ts) {
      assert.ok(t.name[0] && t.name[1] && t.rule[0] && t.rule[1], lang + ' ' + t.id);
      assert.ok(t.items.length >= 8, lang + ' ' + t.id);
      for (const n of Object.values(t.notes)) assert.ok(n[0] && n[1], lang + ' ' + t.id);
    }
  }
});

test('every question has one gap, a known note, 3-4 different options and the answer exactly once', () => {
  for (const lang of G.languages()) {
    for (const q of G.items(lang)) {
      const where = lang + ' ' + q.topic + ': ' + q.sentence;
      assert.strictEqual(q.sentence.split('___').length, 2, where);
      assert.ok(G.topic(lang, q.topic).notes[q.note], where + ' note ' + q.note);
      const o = G.options(q);
      assert.ok(o.length >= 3 && o.length <= 4, where);
      assert.strictEqual(new Set(o).size, o.length, where);
      assert.strictEqual(o.filter(x => x === q.answer).length, 1, where);
      // translations: French has both, German English, English German
      if (lang === 'fr') assert.ok(q.tr[0] && q.tr[1], where);
      if (lang === 'de') assert.ok(q.tr[0], where);
      if (lang === 'en') assert.ok(q.tr[1], where);
      assert.strictEqual(G.byKey(G.itemKey(q)).answer, q.answer);
    }
  }
});

test('filled sentences read right', () => {
  const find = (lang, s) => G.items(lang).find(q => q.sentence === s);
  assert.strictEqual(G.fill(find('fr', '___ école commence à huit heures.')), 'L\'école commence à huit heures.');
  assert.strictEqual(G.fill(find('fr', 'Elle n\'a pas ___ animaux.')), 'Elle n\'a pas d\'animaux.');
  assert.strictEqual(G.fill(find('en', 'I like ___ music.')), 'I like music.');
  assert.strictEqual(G.fill(find('de', 'Heute ___.')), 'Heute gehe ich ins Kino.');
});

test('a round has 10 different questions from the chosen topics, spread over them', () => {
  const r = G.round('fr', ['def', 'neg'], 10, {});
  assert.strictEqual(r.length, 10);
  assert.strictEqual(new Set(r.map(G.itemKey)).size, 10);
  r.forEach(q => assert.ok(['def', 'neg'].includes(q.topic)));
  assert.ok(r.filter(q => q.topic === 'def').length >= 3);
});
