const test = require('node:test');
const assert = require('node:assert');
const V = require('../src/js/vocab.js');
const T = require('../src/js/topics.js');

const ids = new Set(V.ENTRIES.map((e) => e.en));

test('every topic word is in the vocabulary, and in only one topic', () => {
  const seen = {};
  T.TOPICS.forEach((t) => t.words.forEach((k) => {
    assert.ok(ids.has(k), t.id + ': unknown word ' + k);
    assert.ok(!seen[k], k + ' is in ' + seen[k] + ' and ' + t.id);
    seen[k] = t.id;
  }));
});

test('topics have names, an icon and enough words for 4 stages', () => {
  T.TOPICS.forEach((t) => {
    assert.ok(t.name.en && t.name.de && t.icon, t.id);
    assert.ok(t.words.length >= 12, t.id + ' has only ' + t.words.length + ' words');
  });
  assert.ok(T.byId.health && T.byId.work && T.byId.holiday);
});

test('stages 1-4 cover every word exactly once', () => {
  T.TOPICS.forEach((t) => {
    const all = [];
    for (let s = 1; s < T.STAGES; s++) all.push(...T.newWords(t, s));
    assert.deepStrictEqual(all.slice().sort(), t.words.slice().sort(), t.id);
  });
});

test('stage words: new words plus up to two earlier ones; the test takes weak words first', () => {
  const t = T.byId.health;
  const s1 = T.stageWords(t, 1);
  assert.deepStrictEqual(s1.slice().sort(), T.newWords(t, 1).slice().sort());
  const s3 = T.stageWords(t, 3);
  assert.strictEqual(s3.length, T.newWords(t, 3).length + 2);
  const weak = [t.words[0], t.words[1]];
  const exam = T.stageWords(t, 5, null, weak);
  assert.ok(exam.length <= 12 && exam.length > 0);
  weak.forEach((k) => assert.ok(exam.includes(k)));
});

test('stage state: stages open one after the other within a section', () => {
  const done = { health: 2 };
  assert.strictEqual(T.stageState(done, 'health', 2), 'done');
  assert.strictEqual(T.stageState(done, 'health', 3), 'current');
  assert.strictEqual(T.stageState(done, 'health', 4), 'locked');
  assert.strictEqual(T.stageState(done, 'work', 1), 'current');
});
