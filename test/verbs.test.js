const test = require('node:test');
const assert = require('node:assert');
const Verbs = require('../src/js/verbs.js');
const Flags = require('../src/js/flags.js');
const Vocab = require('../src/js/vocab.js');

const allTenses = lang => Verbs.LANGS[lang].tenses.map(t => t.id);

test('known conjugations are right', () => {
  const t = (lang, inf, tense) => Verbs.table(lang, inf, tense).join(', ');
  assert.strictEqual(t('fr', 'aller', 'present'), 'je vais, tu vas, il va, nous allons, vous allez, ils vont');
  assert.strictEqual(t('fr', 'aller', 'perfect'), 'je suis allé, tu es allé, il est allé, nous sommes allés, vous êtes allés, ils sont allés');
  assert.strictEqual(t('fr', 'finir', 'present'), 'je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent');
  assert.strictEqual(t('fr', 'vendre', 'future'), 'je vendrai, tu vendras, il vendra, nous vendrons, vous vendrez, ils vendront');
  assert.strictEqual(t('fr', 'être', 'imperfect'), "j'étais, tu étais, il était, nous étions, vous étiez, ils étaient");
  assert.strictEqual(t('fr', 'avoir', 'perfect').split(', ')[0], "j'ai eu");
  assert.strictEqual(t('en', 'be', 'present'), 'I am, you are, she is, we are, they are');
  assert.strictEqual(t('en', 'go', 'perfect'), 'I have gone, you have gone, she has gone, we have gone, they have gone');
  assert.strictEqual(t('en', 'study', 'present').split(', ')[2], 'she studies');
});

test('every question has the right answer exactly once among 4-5 different options', () => {
  for (const lang of Verbs.languages()) {
    for (const it of Verbs.items(lang, 'all', allTenses(lang))) {
      const o = Verbs.options(it), a = Verbs.answer(it);
      assert.ok(o.length >= 4 && o.length <= Verbs.OPTIONS, lang + ' ' + it.verb + ' ' + o.length);
      assert.strictEqual(new Set(o).size, o.length);
      assert.strictEqual(o.filter(x => x === a).length, 1);
    }
  }
});

test('a round has 10 different questions from the chosen group and tenses', () => {
  const r = Verbs.round('fr', 'irregular', ['present', 'future'], 10, {});
  assert.strictEqual(r.length, 10);
  assert.strictEqual(new Set(r.map(Verbs.itemKey)).size, 10);
  r.forEach(q => {
    assert.strictEqual(Verbs.find('fr', q.verb).group, 'irregular');
    assert.ok(['present', 'future'].includes(q.tense));
  });
});

test('every language in the game has a flag', () => {
  Object.keys(Vocab.LANGUAGES).forEach(l => assert.ok(Flags.svg(l).startsWith('<svg'), l));
});

test('Découvertes 3 verbs come first and change their spelling correctly', () => {
  const t = (inf, tense) => Verbs.table('fr', inf, tense).join(', ');
  assert.strictEqual(Verbs.LANGS.fr.verbs[0].inf, 'chercher');
  assert.strictEqual(Verbs.items('fr', 'book', ['present']).length, 82 * 6 + 2);
  assert.strictEqual(t('acheter', 'present'), "j'achète, tu achètes, il achète, nous achetons, vous achetez, ils achètent");
  assert.strictEqual(t('se lever', 'perfect'), 'je me suis levé, tu t\'es levé, il s\'est levé, nous nous sommes levés, vous vous êtes levés, ils se sont levés');
  assert.strictEqual(t('appeler', 'future').split(', ')[0], "j'appellerai");
  assert.strictEqual(t('envoyer', 'future').split(', ')[0], "j'enverrai");
  assert.strictEqual(t('commencer', 'imperfect'), 'je commençais, tu commençais, il commençait, nous commencions, vous commenciez, ils commençaient');
  assert.strictEqual(t('manger', 'present').split(', ')[3], 'nous mangeons');
  assert.strictEqual(t('répéter', 'present').split(', ')[5], 'ils répètent');
  assert.deepStrictEqual(Verbs.LANGS.fr.verbs.slice(28, 30).map(v => v.inf), ['répondre', 'attendre']);
  assert.strictEqual(Verbs.LANGS.fr.verbs[46].inf, 'réussir');
  assert.strictEqual(t('se perdre', 'perfect').split(', ')[0], 'je me suis perdu');
  assert.strictEqual(Verbs.LANGS.fr.verbs[47].inf, 'accueillir');
  assert.strictEqual(Verbs.LANGS.fr.verbs[71].inf, 'offrir');
  assert.strictEqual(Verbs.LANGS.fr.verbs[83].inf, 'vouloir');
  assert.strictEqual(t('pleuvoir', 'future'), 'il pleuvra');
  assert.strictEqual(t('devenir', 'perfect').split(', ')[0], 'je suis devenu');
  assert.strictEqual(t('se battre', 'perfect').split(', ')[1], "tu t'es battu");
  assert.strictEqual(t('convaincre', 'present').split(', ')[3], 'nous convainquons');
  assert.deepStrictEqual(Verbs.items('fr', 'book', ['future']).filter(i => i.verb === 'falloir').map(i => Verbs.answer(i)), ['faudra']);
  assert.strictEqual(t('parler', 'imperative'), 'Parle !, Parlons !, Parlez !');
  assert.strictEqual(t('se lever', 'imperative'), 'Lève-toi !, Levons-nous !, Levez-vous !');
  assert.strictEqual(t('être', 'imperative'), 'Sois !, Soyons !, Soyez !');
  assert.strictEqual(t('aller', 'imperative'), 'Va !, Allons !, Allez !');
  assert.strictEqual(t('offrir', 'imperative').split(', ')[0], 'Offre !');
  assert.strictEqual(t('finir', 'imperative').split(', ')[0], 'Finis !');
  assert.strictEqual(t('faire', 'imperative'), 'Fais !, Faisons !, Faites !');
  assert.strictEqual(Verbs.items('fr', 'all', ['imperative']).filter(i => ['pouvoir', 'devoir', 'falloir'].includes(i.verb)).length, 0);
  assert.strictEqual(t('mentir', 'present'), 'je mens, tu mens, il ment, nous mentons, vous mentez, ils mentent');
  assert.strictEqual(t('réfléchir', 'present').split(', ')[3], 'nous réfléchissons');
  // "je paye" is also right, so it is never offered as a wrong answer
  for (let i = 0; i < 50; i++) assert.ok(!Verbs.options({ lang: 'fr', verb: 'payer', tense: 'present', p: 0 }).includes('paye'));
});
