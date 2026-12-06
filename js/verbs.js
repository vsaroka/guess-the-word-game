/* Verb training: conjugation tables for regular and irregular verbs (French and English to start with),
   and the logic that builds a round of questions with answer options. Pure functions, usable in the browser
   (window.Verbs) and in Node (tests). To add a language, add an entry to LANGS with persons, tenses and verbs. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Verbs = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  /* ---------- French ---------- */

  var FR_PERSONS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];
  var FR_IMP = ['ais', 'ais', 'ait', 'ions', 'iez', 'aient'];
  var FR_FUT = ['ai', 'as', 'a', 'ons', 'ez', 'ont'];
  var FR_AVOIR = ['ai', 'as', 'a', 'avons', 'avez', 'ont'];
  var FR_ETRE = ['suis', 'es', 'est', 'sommes', 'êtes', 'sont'];

  /** The forms a verb would have if it followed the regular -er / -ir / -re pattern. */
  function frRegular(inf) {
    var end = inf.slice(-2), st = inf.slice(0, -2);
    if (end === 'er') return { pres: [st + 'e', st + 'es', st + 'e', st + 'ons', st + 'ez', st + 'ent'], imp: st, fut: inf, pp: st + 'é' };
    if (end === 'ir') return { pres: [st + 'is', st + 'is', st + 'it', st + 'issons', st + 'issez', st + 'issent'], imp: st + 'iss', fut: inf, pp: st + 'i' };
    return { pres: [st + 's', st + 's', st, st + 'ons', st + 'ez', st + 'ent'], imp: st, fut: inf.slice(0, -1), pp: st + 'u' };
  }

  // regular verbs: [infinitive, English meaning, auxiliary 'ê' for être]
  var FR_REGULAR = [
    ['parler', 'to speak'], ['aimer', 'to love'], ['chanter', 'to sing'], ['danser', 'to dance'], ['jouer', 'to play'],
    ['travailler', 'to work'], ['regarder', 'to watch'], ['écouter', 'to listen'], ['habiter', 'to live'], ['donner', 'to give'],
    ['trouver', 'to find'], ['penser', 'to think'], ['demander', 'to ask'], ['arriver', 'to arrive', 'ê'], ['entrer', 'to enter', 'ê'],
    ['rester', 'to stay', 'ê'], ['tomber', 'to fall', 'ê'], ['pleurer', 'to cry'], ['marcher', 'to walk'], ['fermer', 'to close'],
    ['finir', 'to finish'], ['choisir', 'to choose'], ['réussir', 'to succeed'], ['grandir', 'to grow'], ['remplir', 'to fill'],
    ['vendre', 'to sell'], ['attendre', 'to wait'], ['répondre', 'to answer'], ['entendre', 'to hear'], ['perdre', 'to lose'],
    ['rendre', 'to give back'], ['descendre', 'to go down', 'ê'], ['se perdre', 'to get lost', 'ê'],
    ['avertir', 'to warn'], ['réagir', 'to react'], ['réfléchir', 'to think about']
  ];

  // irregular verbs: infinitive, meaning, présent (6 forms), imparfait stem, futur stem, past participle, auxiliary
  var FR_IRREGULAR = [
    ['être', 'to be', 'suis es est sommes êtes sont', 'ét', 'ser', 'été'],
    ['avoir', 'to have', 'ai as a avons avez ont', 'av', 'aur', 'eu'],
    ['aller', 'to go', 'vais vas va allons allez vont', 'all', 'ir', 'allé', 'ê'],
    ['faire', 'to do', 'fais fais fait faisons faites font', 'fais', 'fer', 'fait'],
    ['pouvoir', 'can', 'peux peux peut pouvons pouvez peuvent', 'pouv', 'pourr', 'pu'],
    ['vouloir', 'to want', 'veux veux veut voulons voulez veulent', 'voul', 'voudr', 'voulu'],
    ['venir', 'to come', 'viens viens vient venons venez viennent', 'ven', 'viendr', 'venu', 'ê'],
    ['prendre', 'to take', 'prends prends prend prenons prenez prennent', 'pren', 'prendr', 'pris'],
    ['dire', 'to say', 'dis dis dit disons dites disent', 'dis', 'dir', 'dit'],
    ['voir', 'to see', 'vois vois voit voyons voyez voient', 'voy', 'verr', 'vu'],
    ['savoir', 'to know', 'sais sais sait savons savez savent', 'sav', 'saur', 'su'],
    ['devoir', 'must', 'dois dois doit devons devez doivent', 'dev', 'devr', 'dû'],
    ['mettre', 'to put', 'mets mets met mettons mettez mettent', 'mett', 'mettr', 'mis'],
    ['partir', 'to leave', 'pars pars part partons partez partent', 'part', 'partir', 'parti', 'ê'],
    ['sortir', 'to go out', 'sors sors sort sortons sortez sortent', 'sort', 'sortir', 'sorti', 'ê'],
    ['dormir', 'to sleep', 'dors dors dort dormons dormez dorment', 'dorm', 'dormir', 'dormi'],
    ['boire', 'to drink', 'bois bois boit buvons buvez boivent', 'buv', 'boir', 'bu'],
    ['lire', 'to read', 'lis lis lit lisons lisez lisent', 'lis', 'lir', 'lu'],
    ['écrire', 'to write', 'écris écris écrit écrivons écrivez écrivent', 'écriv', 'écrir', 'écrit'],
    ['connaître', 'to know (a person)', 'connais connais connaît connaissons connaissez connaissent', 'connaiss', 'connaîtr', 'connu'],
    ['ouvrir', 'to open', 'ouvre ouvres ouvre ouvrons ouvrez ouvrent', 'ouvr', 'ouvrir', 'ouvert'],
    ['courir', 'to run', 'cours cours court courons courez courent', 'cour', 'courr', 'couru'],
    ['recevoir', 'to receive', 'reçois reçois reçoit recevons recevez reçoivent', 'recev', 'recevr', 'reçu'],
    ['croire', 'to believe', 'crois crois croit croyons croyez croient', 'croy', 'croir', 'cru'],
    ['vivre', 'to live', 'vis vis vit vivons vivez vivent', 'viv', 'vivr', 'vécu'],
    ['tenir', 'to hold', 'tiens tiens tient tenons tenez tiennent', 'ten', 'tiendr', 'tenu'],
    ['mourir', 'to die', 'meurs meurs meurt mourons mourez meurent', 'mour', 'mourr', 'mort', 'ê'],
    ['rire', 'to laugh', 'ris ris rit rions riez rient', 'ri', 'rir', 'ri'],
    ['mentir', 'to lie', 'mens mens ment mentons mentez mentent', 'ment', 'mentir', 'menti'],
    ['sentir', 'to feel', 'sens sens sent sentons sentez sentent', 'sent', 'sentir', 'senti'],
    ['servir', 'to serve', 'sers sers sert servons servez servent', 'serv', 'servir', 'servi'],
    ['accueillir', 'to welcome', 'accueille accueilles accueille accueillons accueillez accueillent', 'accueill', 'accueiller', 'accueilli'],
    ['se battre', 'to fight', 'bats bats bat battons battez battent', 'batt', 'battr', 'battu', 'ê'],
    ['disparaître', 'to disappear', 'disparais disparais disparaît disparaissons disparaissez disparaissent', 'disparaiss', 'disparaîtr', 'disparu'],
    ['convaincre', 'to convince', 'convaincs convaincs convainc convainquons convainquez convainquent', 'convainqu', 'convaincr', 'convaincu'],
    ['décrire', 'to describe', 'décris décris décrit décrivons décrivez décrivent', 'décriv', 'décrir', 'décrit'],
    ['inscrire', 'to register', 'inscris inscris inscrit inscrivons inscrivez inscrivent', 'inscriv', 'inscrir', 'inscrit'],
    ['prescrire', 'to prescribe', 'prescris prescris prescrit prescrivons prescrivez prescrivent', 'prescriv', 'prescrir', 'prescrit'],
    // impersonal: only "il faut"
    ['falloir', 'must', 'faut faut faut faut faut faut', 'fall', 'faudr', 'fallu', '', [2]],
    ['découvrir', 'to discover', 'découvre découvres découvre découvrons découvrez découvrent', 'découvr', 'découvrir', 'découvert'],
    ['offrir', 'to offer', 'offre offres offre offrons offrez offrent', 'offr', 'offrir', 'offert'],
    ['plaire', 'to please', 'plais plais plaît plaisons plaisez plaisent', 'plais', 'plair', 'plu'],
    ['pleuvoir', 'to rain', 'pleut pleut pleut pleut pleut pleut', 'pleuv', 'pleuvr', 'plu', '', [2]],
    ['devenir', 'to become', 'deviens deviens devient devenons devenez deviennent', 'deven', 'deviendr', 'devenu', 'ê'],
    ['revenir', 'to come back', 'reviens reviens revient revenons revenez reviennent', 'reven', 'reviendr', 'revenu', 'ê']
  ];

  /* After the -er verbs, the book goes on with -dre verbs and then -ir verbs (from the lists above), with German meanings. */
  var FR_BOOK_MORE = [
    ['répondre', 'antworten'], ['attendre', 'warten'], ['descendre', 'hinuntergehen'], ['entendre', 'hören'], ['perdre', 'verlieren'],
    ['se perdre', 'sich verlaufen'], ['rendre', 'zurückgeben'],
    ['dormir', 'schlafen'], ['mentir', 'lügen'], ['partir', 'weggehen'], ['sentir', 'fühlen'], ['servir', 'servieren'], ['sortir', 'ausgehen'],
    ['choisir', 'wählen'], ['avertir', 'warnen'], ['finir', 'beenden'], ['réagir', 'reagieren'], ['réfléchir', 'nachdenken'], ['réussir', 'schaffen'],
    // then the irregular verbs, in the book's order
    ['accueillir', 'empfangen'], ['aller', 'gehen'], ['avoir', 'haben'], ['se battre', 'sich schlagen'], ['boire', 'trinken'],
    ['connaître', 'kennen'], ['disparaître', 'verschwinden'], ['courir', 'laufen'], ['convaincre', 'überzeugen'], ['croire', 'glauben'],
    ['devoir', 'müssen'], ['dire', 'sagen'], ['écrire', 'schreiben'], ['décrire', 'beschreiben'], ['inscrire', 'einschreiben'],
    ['prescrire', 'verschreiben'], ['être', 'sein'], ['faire', 'machen'], ['falloir', 'müssen (il faut)'], ['lire', 'lesen'],
    ['mettre', 'legen'], ['mourir', 'sterben'], ['ouvrir', 'öffnen'], ['découvrir', 'entdecken'], ['offrir', 'schenken'],
    ['plaire', 'gefallen'], ['pleuvoir', 'regnen'], ['pouvoir', 'können'], ['prendre', 'nehmen'], ['rire', 'lachen'],
    ['savoir', 'wissen'], ['venir', 'kommen'], ['devenir', 'werden'], ['revenir', 'zurückkommen'], ['vivre', 'leben'],
    ['voir', 'sehen'], ['vouloir', 'wollen']
  ];

  /* Verbs from the Découvertes 3 book (Bavaria): -er verbs whose spelling changes, and two reflexive ones.
     [infinitive, German, English, kind] kind: è = e→è (achète), é = é→è (répète), ll = double l (appelle),
     y = y→i (paie), c = ç before a/o (commençons), g = ge before a/o (mangeons), '' = no change. */
  var FR_BOOK = [
    ['chercher', 'suchen', 'to look for', ''], ['acheter', 'kaufen', 'to buy', 'è'], ['répéter', 'wiederholen', 'to repeat', 'é'],
    ['élever', 'großziehen', 'to raise', 'è'], ['enlever', 'wegnehmen', 'to take off', 'è'], ['se lever', 'aufstehen', 'to get up', 'è'],
    ['se promener', 'spazieren gehen', 'to go for a walk', 'è'], ['compléter', 'ergänzen', 'to complete', 'é'], ['espérer', 'hoffen', 'to hope', 'é'],
    ['préférer', 'lieber mögen', 'to prefer', 'é'], ['appeler', 'rufen', 'to call', 'll'], ['envoyer', 'schicken', 'to send', 'y'],
    ['essayer', 'versuchen', 'to try', 'y'], ['payer', 'bezahlen', 'to pay', 'y'], ['commencer', 'anfangen', 'to begin', 'c'],
    ['avancer', 'vorankommen', 'to move forward', 'c'], ['lancer', 'werfen', 'to throw', 'c'], ['remplacer', 'ersetzen', 'to replace', 'c'],
    ['manger', 'essen', 'to eat', 'g'], ['bouger', 'sich bewegen', 'to move', 'g'], ['changer', 'ändern', 'to change', 'g'],
    ['déménager', 'umziehen', 'to move house', 'g'], ['diriger', 'leiten', 'to lead', 'g'], ['encourager', 'ermutigen', 'to encourage', 'g'],
    ['nager', 'schwimmen', 'to swim', 'g'], ['partager', 'teilen', 'to share', 'g'], ['plonger', 'tauchen', 'to dive', 'g'],
    ['ranger', 'aufräumen', 'to tidy up', 'g']
  ];

  /** Conjugation of a Découvertes verb: present and imperfect as full lists, future stem, participle. */
  function frBook(r) {
    var refl = r[0].indexOf('se ') === 0, inf = refl ? r[0].slice(3) : r[0], st = inf.slice(0, -2), kind = r[3];
    var strong = st, weakNous = st, fut = inf;
    if (kind === 'è') { strong = st.replace(/e([^aeiouéè]+)$/, 'è$1'); fut = strong + 'er'; }
    if (kind === 'é') strong = st.replace(/é([^aeiouéè]+)$/, 'è$1');
    if (kind === 'll') { strong = st + 'l'; fut = strong + 'er'; }
    if (kind === 'y') { strong = st.slice(0, -1) + 'i'; fut = inf === 'envoyer' ? 'enverr' : strong + 'er'; }
    if (kind === 'c') weakNous = st.slice(0, -1) + 'ç';
    if (kind === 'g') weakNous = st + 'e';
    var pres = [strong + 'e', strong + 'es', strong + 'e', weakNous + 'ons', st + 'ez', strong + 'ent'];
    // imperfect: ç / ge before a (je commençais, je mangeais), plain stem before i (nous commencions)
    var imp = FR_IMP.map(function (e) { return (e[0] === 'a' ? weakNous : st) + e; });
    var v = { inf: r[0], gloss: r[2], de: r[1], group: 'regular', book: true, refl: refl, aux: refl ? 'être' : 'avoir', pres: pres, impForms: imp, imp: st, fut: fut, pp: st + 'é' };
    // payer / essayer: "je paye", "je payerai" are correct too, so they never appear as wrong answers
    if (kind === 'y' && inf !== 'envoyer') v.alts = { present: frRegular(inf).pres, future: FR_FUT.map(function (e) { return inf + e; }) };
    return v;
  }

  function frVerbs() {
    var list = FR_BOOK.map(frBook); // the book's verbs come first
    var rest = [];
    FR_REGULAR.forEach(function (r) {
      var refl = r[0].indexOf('se ') === 0, f = frRegular(refl ? r[0].slice(3) : r[0]);
      rest.push({ inf: r[0], gloss: r[1], group: 'regular', refl: refl, aux: r[2] === 'ê' ? 'être' : 'avoir', pres: f.pres, imp: f.imp, fut: f.fut, pp: f.pp });
    });
    FR_IRREGULAR.forEach(function (r) {
      rest.push({ inf: r[0], gloss: r[1], group: 'irregular', refl: r[0].indexOf('se ') === 0, aux: r[6] === 'ê' ? 'être' : 'avoir', pres: r[2].split(' '), imp: r[3], fut: r[4], pp: r[5], only: r[7] });
    });
    // the book's -dre and -ir verbs follow its -er verbs; every other verb comes after them
    FR_BOOK_MORE.forEach(function (b) {
      var v = rest.filter(function (x) { return x.inf === b[0]; })[0];
      v.book = true; v.de = b[1]; list.push(v);
    });
    return list.concat(rest.filter(function (v) { return !v.book; }));
  }

  var FR_REFL = ['me', 'te', 'se', 'nous', 'vous', 'se'];
  /** Reflexive verbs carry their pronoun: "me lève", "t'es levé". */
  function frRefl(forms) {
    return forms.map(function (f, i) { return /^[aeéèêiouh]/.test(f) && i !== 3 && i !== 4 ? FR_REFL[i][0] + "'" + f : FR_REFL[i] + ' ' + f; });
  }
  // impératif: only tu, nous, vous; a few verbs have their own forms, some have none
  var FR_IMPV = { 'être': ['sois', 'soyons', 'soyez'], avoir: ['aie', 'ayons', 'ayez'], savoir: ['sache', 'sachons', 'sachez'], vouloir: ['veuille', 'veuillons', 'veuillez'], aller: ['va', 'allons', 'allez'] };
  var FR_NO_IMPV = { pouvoir: 1, devoir: 1, falloir: 1, pleuvoir: 1 };
  var FR_IMPV_REFL = ['moi', 'toi', 'soi', 'nous', 'vous', 'soi'];
  /** Impératif: the present forms of tu / nous / vous; "tu parles" loses its s (parle, ouvre); reflexive: lève-toi. */
  function frImperative(v) {
    var own = FR_IMPV[v.inf];
    var f = [null, own ? own[0] : v.pres[1].replace(/es$/, 'e'), null, own ? own[1] : v.pres[3], own ? own[2] : v.pres[4], null];
    return v.refl ? f.map(function (x, i) { return x && x + '-' + FR_IMPV_REFL[i]; }) : f;
  }
  function frForms(v, tense) {
    var f;
    if (tense === 'imperative') return frImperative(v);
    if (tense === 'present') f = v.pres.slice();
    else if (tense === 'imperfect') f = v.impForms ? v.impForms.slice() : FR_IMP.map(function (e) { return v.imp + e; });
    else if (tense === 'future') f = FR_FUT.map(function (e) { return v.fut + e; });
    // passé composé: with être the participle agrees with the subject (masculine here)
    else if (v.aux === 'être') f = FR_ETRE.map(function (a, i) { return a + ' ' + v.pp + (i >= 3 ? 's' : ''); });
    else f = FR_AVOIR.map(function (a) { return a + ' ' + v.pp; });
    return v.refl ? frRefl(f) : f;
  }
  function frAlts(v, tense, p) {
    var a = v.alts && v.alts[tense];
    return a ? [a[p]] : [];
  }

  /** Wrong answers that look plausible: the regular pattern applied to an irregular verb, the wrong auxiliary. */
  function frTraps(v, tense, p) {
    var inf = v.refl ? v.inf.slice(3) : v.inf, r = frRegular(inf), out = [];
    var fake = { inf: inf, pres: r.pres, imp: r.imp, fut: r.fut, pp: r.pp, aux: v.aux, refl: v.refl };
    if (tense === 'imperative') out.push(frForms(v, 'present')[p]); // "parles", "nous nous levons": the present instead
    out.push(frForms(fake, tense)[p]);
    if (v.book) { // the other spelling mistakes: no accent change, accent change everywhere
      out.push(frForms({ pres: v.pres.map(function (f, i) { return i === 3 || i === 4 ? f : r.pres[i]; }), refl: v.refl }, 'present')[p]);
      out.push(frForms({ pres: r.pres.map(function (f, i) { return i === 3 || i === 4 ? v.pres[0].slice(0, -1) + (i === 3 ? 'ons' : 'ez') : f; }), refl: v.refl }, 'present')[p]);
      if (tense === 'future' && v.fut !== inf) out.push(frForms({ fut: inf, refl: v.refl }, 'future')[p]);
    }
    if (tense === 'perfect' && !v.refl) {
      var other = { inf: v.inf, pp: v.pp, aux: v.aux === 'être' ? 'avoir' : 'être' };
      out.push(frForms(other, 'perfect')[p]);
    }
    return out;
  }

  /** The full sentence for feedback: "j'ai parlé", "il est allé". */
  function frSentence(p, form, tense) {
    if (tense === 'imperative') return form[0].toUpperCase() + form.slice(1) + ' !';
    var who = ['je', 'tu', 'il', 'nous', 'vous', 'ils'][p];
    if (p === 0 && /^[aeéèêiîoôuûh]/i.test(form)) return "j'" + form;
    return who + ' ' + form;
  }

  /* ---------- English ---------- */

  var EN_PERSONS = ['I', 'you', 'he / she / it', 'we', 'they'];

  // regular verbs: [base, he/she/it form, past]  (past participle = past)
  var EN_REGULAR = [
    ['walk', 'walks', 'walked'], ['play', 'plays', 'played'], ['work', 'works', 'worked'], ['talk', 'talks', 'talked'],
    ['watch', 'watches', 'watched'], ['wash', 'washes', 'washed'], ['stop', 'stops', 'stopped'], ['plan', 'plans', 'planned'],
    ['study', 'studies', 'studied'], ['try', 'tries', 'tried'], ['cry', 'cries', 'cried'], ['carry', 'carries', 'carried'],
    ['live', 'lives', 'lived'], ['love', 'loves', 'loved'], ['dance', 'dances', 'danced'], ['open', 'opens', 'opened'],
    ['help', 'helps', 'helped'], ['listen', 'listens', 'listened'], ['visit', 'visits', 'visited'], ['want', 'wants', 'wanted'],
    ['need', 'needs', 'needed'], ['cook', 'cooks', 'cooked'], ['clean', 'cleans', 'cleaned'], ['jump', 'jumps', 'jumped'],
    ['start', 'starts', 'started'], ['finish', 'finishes', 'finished'], ['ask', 'asks', 'asked'], ['answer', 'answers', 'answered'],
    ['close', 'closes', 'closed'], ['wait', 'waits', 'waited']
  ];

  // irregular verbs: [base, he/she/it form, past, past participle]
  var EN_IRREGULAR = [
    ['be', 'is', 'was', 'been'], ['have', 'has', 'had', 'had'], ['do', 'does', 'did', 'done'], ['go', 'goes', 'went', 'gone'],
    ['see', 'sees', 'saw', 'seen'], ['come', 'comes', 'came', 'come'], ['take', 'takes', 'took', 'taken'], ['give', 'gives', 'gave', 'given'],
    ['make', 'makes', 'made', 'made'], ['know', 'knows', 'knew', 'known'], ['think', 'thinks', 'thought', 'thought'], ['say', 'says', 'said', 'said'],
    ['get', 'gets', 'got', 'got'], ['find', 'finds', 'found', 'found'], ['eat', 'eats', 'ate', 'eaten'], ['drink', 'drinks', 'drank', 'drunk'],
    ['write', 'writes', 'wrote', 'written'], ['read', 'reads', 'read', 'read'], ['speak', 'speaks', 'spoke', 'spoken'], ['run', 'runs', 'ran', 'run'],
    ['buy', 'buys', 'bought', 'bought'], ['bring', 'brings', 'brought', 'brought'], ['begin', 'begins', 'began', 'begun'], ['swim', 'swims', 'swam', 'swum'],
    ['sing', 'sings', 'sang', 'sung'], ['sleep', 'sleeps', 'slept', 'slept'], ['leave', 'leaves', 'left', 'left'], ['feel', 'feels', 'felt', 'felt'],
    ['tell', 'tells', 'told', 'told'], ['sit', 'sits', 'sat', 'sat'], ['stand', 'stands', 'stood', 'stood'], ['fly', 'flies', 'flew', 'flown'],
    ['drive', 'drives', 'drove', 'driven'], ['break', 'breaks', 'broke', 'broken'], ['choose', 'chooses', 'chose', 'chosen'], ['forget', 'forgets', 'forgot', 'forgotten'],
    ['teach', 'teaches', 'taught', 'taught'], ['catch', 'catches', 'caught', 'caught'], ['fall', 'falls', 'fell', 'fallen'], ['win', 'wins', 'won', 'won'],
    ['lose', 'loses', 'lost', 'lost'], ['put', 'puts', 'put', 'put'], ['cut', 'cuts', 'cut', 'cut'], ['meet', 'meets', 'met', 'met'],
    ['understand', 'understands', 'understood', 'understood'], ['send', 'sends', 'sent', 'sent'], ['pay', 'pays', 'paid', 'paid'], ['wear', 'wears', 'wore', 'worn']
  ];

  function enVerbs() {
    var list = [];
    EN_REGULAR.forEach(function (r) { list.push({ inf: r[0], gloss: 'to ' + r[0], group: 'regular', s: r[1], past: r[2], pp: r[2] }); });
    EN_IRREGULAR.forEach(function (r) { list.push({ inf: r[0], gloss: r[0] === 'be' ? 'to be' : 'to ' + r[0], group: 'irregular', s: r[1], past: r[2], pp: r[3] }); });
    return list;
  }

  function enForms(v, tense) {
    if (v.inf === 'be' && tense === 'present') return ['am', 'are', 'is', 'are', 'are'];
    if (v.inf === 'be' && tense === 'past') return ['was', 'were', 'was', 'were', 'were'];
    if (tense === 'present') return [v.inf, v.inf, v.s, v.inf, v.inf];
    if (tense === 'past') return [v.past, v.past, v.past, v.past, v.past];
    return [0, 1, 2, 3, 4].map(function (p) { return (p === 2 ? 'has ' : 'have ') + v.pp; });
  }

  /** "-ed" added by the plain rule: goed, eated, stoped, studyed. */
  function enEd(base) { return base + (/e$/.test(base) ? 'd' : 'ed'); }
  function enTraps(v, tense, p) {
    var out = [];
    var aux = tense === 'perfect' ? (p === 2 ? 'has ' : 'have ') : '';
    var wrongAux = tense === 'perfect' ? (p === 2 ? 'have ' : 'has ') : '';
    if (tense === 'present') {
      out.push(p === 2 ? v.inf : v.s);
      if (v.group === 'regular' && v.s !== v.inf + 's') out.push(v.inf + 's'); // studys, watchs
      if (v.inf === 'be') out.push('be', 'were');
    } else if (tense === 'past') {
      if (v.inf !== 'be') out.push(enEd(v.inf));
      if (v.pp !== v.past) out.push(v.pp);
      if (v.group === 'regular' && enEd(v.inf) !== v.past) out.push(enEd(v.inf));
      if (/([bcdfgklmnprstvz])\1ed$/.test(v.past)) out.push(v.past.replace(/([a-z])\1ed$/, '$1ed')); // stoped
      if (v.inf === 'be') out.push(p === 0 || p === 2 ? 'were' : 'was', 'been');
    } else {
      out.push(aux + v.past, wrongAux + v.pp);
      if (v.inf !== 'be') out.push(aux + enEd(v.inf));
      if (v.past === v.pp) out.push(aux + v.inf);
    }
    // fillers, so a verb like "cut" (cut, cuts, cut, cut) still gets five answers
    out.push(aux + v.inf, aux + v.s, aux + v.past, aux + v.pp);
    if (v.inf !== 'be') out.push(aux + enEd(v.inf));
    return out;
  }

  function enSentence(p, form) { return ['I', 'you', 'she', 'we', 'they'][p] + ' ' + form; }

  /* ---------- languages ---------- */

  var LANGS = {
    fr: {
      persons: FR_PERSONS,
      tenses: [{ id: 'present', label: 'Présent' }, { id: 'perfect', label: 'Passé composé' }, { id: 'imperfect', label: 'Imparfait' }, { id: 'future', label: 'Futur simple' }, { id: 'imperative', label: 'Impératif' }],
      only: { imperative: [1, 3, 4] }, // persons a tense has
      hasTense: function (v, t) { return t !== 'imperative' || !FR_NO_IMPV[v.inf]; },
      verbs: frVerbs(), forms: frForms, traps: frTraps, alts: frAlts, sentence: frSentence
    },
    en: {
      persons: EN_PERSONS,
      tenses: [{ id: 'present', label: 'Present simple' }, { id: 'past', label: 'Past simple' }, { id: 'perfect', label: 'Present perfect' }],
      verbs: enVerbs(), forms: enForms, traps: enTraps, sentence: enSentence
    }
  };

  function find(lang, inf) { return LANGS[lang].verbs.filter(function (v) { return v.inf === inf; })[0]; }
  function tenseLabel(lang, tense) { return LANGS[lang].tenses.filter(function (t) { return t.id === tense; })[0].label; }
  function itemKey(it) { return it.verb + '|' + it.tense + '|' + it.p; }

  /** Every question that fits the filter: one per verb, tense and person. group: 'regular' | 'irregular' | 'all'. */
  function items(lang, group, tenses) {
    var L = LANGS[lang], out = [];
    L.verbs.forEach(function (v) {
      if (group === 'book' ? !v.book : group !== 'all' && v.group !== group) return;
      tenses.forEach(function (t) {
        if (L.hasTense && !L.hasTense(v, t)) return;
        var only = L.only && L.only[t];
        L.persons.forEach(function (_, p) { if ((!v.only || v.only.indexOf(p) >= 0) && (!only || only.indexOf(p) >= 0)) out.push({ lang: lang, verb: v.inf, tense: t, p: p }); });
      });
    });
    return out;
  }

  function shuffle(a, rng) {
    a = a.slice(); rng = rng || Math.random;
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /** The right answer for a question. */
  function answer(it) { return LANGS[it.lang].forms(find(it.lang, it.verb), it.tense)[it.p]; }

  var OPTIONS = 5;
  /** The answer and up to four wrong forms, shuffled: a trap, other persons in the same tense, other tenses. */
  function options(it, rng) {
    var L = LANGS[it.lang], v = find(it.lang, it.verb), right = answer(it), seen = {}, picked = [];
    seen[right] = true;
    if (L.alts) L.alts(v, it.tense, it.p).forEach(function (f) { seen[f] = true; }); // also correct: never offered as wrong
    function take(list, max) {
      shuffle(list, rng).forEach(function (f) { if (max > 0 && f && !seen[f] && picked.length < OPTIONS - 1) { seen[f] = true; picked.push(f); max--; } });
    }
    var same = L.forms(v, it.tense).filter(function (_, i) { return i !== it.p; });
    var other = [];
    L.tenses.forEach(function (t) { if (t.id !== it.tense) other.push(L.forms(v, t.id)[it.p]); });
    take(L.traps(v, it.tense, it.p), 2);
    take(same, 2);
    take(other, 4);
    take(same, 4);
    take(L.traps(v, it.tense, it.p), 4);
    return shuffle(picked.concat([right]), rng);
  }

  /**
   * A round of `n` questions, no repeats. Questions answered wrongly before come up more often,
   * ones answered right several times less often. `known`: item key -> { ok, miss }.
   */
  function round(lang, group, tenses, n, known, rng) {
    rng = rng || Math.random; known = known || {};
    var pool = items(lang, group, tenses), out = [], usedVerb = {};
    function weight(it) {
      var k = known[itemKey(it)];
      if (!k) return 1;
      return k.miss > 0 ? 1 + 3 * k.miss : k.ok >= 3 ? 0.3 : 1;
    }
    while (out.length < n && pool.length) {
      var total = 0, ws = pool.map(function (it) { var w = weight(it) * (usedVerb[it.verb] ? 0.15 : 1); total += w; return w; });
      var r = rng() * total, i = 0;
      while (i < pool.length - 1 && r >= ws[i]) { r -= ws[i]; i++; }
      out.push(pool[i]); usedVerb[pool[i].verb] = (usedVerb[pool[i].verb] || 0) + 1;
      pool.splice(i, 1);
    }
    return out.map(function (it) { return { lang: it.lang, verb: it.verb, tense: it.tense, p: it.p, answer: answer(it), options: options(it, rng) }; });
  }

  function table(lang, inf, tense) {
    var L = LANGS[lang], f = L.forms(find(lang, inf), tense);
    var v = find(lang, inf);
    return f.map(function (form, p) { return form && (!v.only || v.only.indexOf(p) >= 0) && L.sentence(p, form, tense); }).filter(Boolean);
  }

  return {
    LANGS: LANGS, OPTIONS: OPTIONS, languages: function () { return Object.keys(LANGS); },
    find: find, items: items, answer: answer, options: options, round: round, itemKey: itemKey,
    tenseLabel: tenseLabel, table: table,
    sentence: function (it, form) { return LANGS[it.lang].sentence(it.p, form, it.tense); }
  };
});
