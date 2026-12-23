const test = require('node:test');
const assert = require('node:assert');
const T = require('../src/js/tenses.js');

test('French, German and English each have past and future tenses, with notes in English and German', () => {
  assert.deepStrictEqual(T.languages().sort(), ['de', 'en', 'fr']);
  for (const lang of T.languages()) {
    const ts = T.tenses(lang);
    assert.ok(ts.length >= 4, lang);
    assert.strictEqual(new Set(ts.map(t => t.id)).size, ts.length);
    for (const t of ts) {
      assert.strictEqual(new Set(t.patterns.map(p => p.id)).size, t.patterns.length);
      for (const p of t.patterns) {
        assert.ok(p.note[0] && p.note[1], lang + ' ' + t.id + ' ' + p.id);
        assert.ok(p.items.length >= 4, lang + ' ' + t.id + ' ' + p.id);
      }
    }
  }
});

test('every sentence has one gap, a marked verb in the present, two different wrong forms and its translations', () => {
  for (const lang of T.languages()) {
    const keys = new Set();
    for (const q of T.items(lang)) {
      const where = lang + ' ' + q.tense + ': ' + q.sentence;
      assert.strictEqual(T.pieces(q.sentence).filter(p => p.gap).length, 1, where);
      assert.ok(T.pieces(q.present).some(p => p.verb), where);
      assert.ok(!/[*[\]]/.test(T.plain(q.sentence) + T.plain(q.present)), where);
      assert.ok(/[.!?]$/.test(q.sentence) && /[.!?]$/.test(q.present), where);
      assert.strictEqual(q.wrong.length, 2, where);
      assert.strictEqual(new Set(q.wrong.concat(q.answer)).size, 3, where);
      assert.strictEqual(!!q.tr[0], lang !== 'en', where);
      assert.strictEqual(!!q.tr[1], lang !== 'de', where);
      assert.ok(!keys.has(T.itemKey(q)), where); keys.add(T.itemKey(q));
      assert.strictEqual(T.byKey(T.itemKey(q)).answer, q.answer);
    }
  }
});

test('a round has 10 different questions, each with a model of the same pattern', () => {
  for (const lang of T.languages()) {
    const all = T.items(lang);
    const ids = T.tenses(lang).slice(0, 2).map(t => t.id);
    const r = T.round(lang, ids, 10, {});
    assert.strictEqual(new Set(r.map(T.itemKey)).size, 10);
    for (const q of r) {
      assert.ok(ids.includes(q.tense));
      assert.strictEqual(q.options.filter(o => o === q.answer).length, 1);
      const m = all.find(x => x.present === q.model[0] && x.sentence === q.model[1]);
      assert.strictEqual(m.tense + m.pattern, q.tense + q.pattern);
      assert.notStrictEqual(m.sentence, q.sentence);
    }
  }
});

test('questions answered wrongly before come up more often', () => {
  const miss = T.items('de', ['praet'])[0], known = { [T.itemKey(miss)]: { ok: 0, miss: 5 } };
  const count = k => { let c = 0; for (let i = 0; i < 300; i++) if (T.round('de', ['praet'], 5, k).some(q => T.itemKey(q) === T.itemKey(miss))) c++; return c; };
  assert.ok(count(known) > count({}) * 1.5);
});
