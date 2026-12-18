const test = require('node:test');
const assert = require('node:assert');
const A = require('../src/js/articles.js');
const V = require('../src/js/vocab.js');

test('German and French have hundreds of nouns, every gender word is in the word list', () => {
  for (const lang of A.LANGS) {
    assert.ok(A.nouns(lang).length > 700, lang);
    const words = new Set(V.ENTRIES.map(e => e[lang]));
    for (const w of Object.keys(A.GENDER[lang])) assert.ok(words.has(w), lang + ' ' + w);
  }
});

test('known articles are right', () => {
  const de = w => A.answer('de', w);
  assert.deepStrictEqual(['Hund', 'Katze', 'Haus', 'Mädchen', 'Zeitung', 'See'].map(de), ['der', 'die', 'das', 'das', 'die', 'der']);
  const fr = w => A.answer('fr', w);
  assert.deepStrictEqual(['chien', 'maison', 'arbre', 'eau', 'haricot', 'hôtel'].map(fr), ['le', 'la', 'un', 'une', 'le', 'un']);
  assert.strictEqual(A.withArticle('fr', 'arbre'), 'l\'arbre (un arbre)');
  assert.strictEqual(A.withArticle('de', 'Buch'), 'das Buch');
});

test('the answer is always one of the choices, and hints never contradict the gender', () => {
  for (const lang of A.LANGS) {
    for (const x of A.nouns(lang)) {
      assert.ok(A.choices(lang, x.word).includes(A.answer(lang, x.word)), lang + ' ' + x.word);
      const h = A.hint(lang, x.word);
      if (h) assert.ok(h[0] && h[1]);
    }
  }
  assert.strictEqual(A.hint('de', 'Junge'), null); // -e but masculine: no misleading hint
});

test('a round has 10 different nouns; common words come from the start of the word list', () => {
  const r = A.round('de', 'common', 10, {});
  assert.strictEqual(r.length, 10);
  assert.strictEqual(new Set(r.map(x => x.word)).size, 10);
  r.forEach(x => assert.ok(x.idx < A.COMMON));
});

test('the word game shows nouns with their article', () => {
  assert.deepStrictEqual(A.article('de', 'Hund'), { art: 'der', sep: '\u00a0' });
  assert.deepStrictEqual(A.article('fr', 'maison'), { art: 'la', sep: '\u00a0' });
  assert.deepStrictEqual(A.article('fr', 'arbre'), { art: 'l\u2019', sep: '' });
  assert.strictEqual(A.article('fr', 'hibou').art, 'le');
  assert.strictEqual(A.article('de', 'gehen'), null);
  assert.strictEqual(A.article('en', 'dog'), null);
});
