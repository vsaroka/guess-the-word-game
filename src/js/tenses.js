/* Tense training: small sentences that show how a verb changes from the present into another tense, for French, German
   and English. A question shows a model pair (present, then the tense) and a second sentence in that tense with a gap.
   Pure data and functions, usable in the browser (window.Tenses) and in Node (tests).

   A tense: id, label, and patterns. A pattern groups verbs that change in the same way, so that one item can be the
   model for another: id, note [en, de], and items:
   [present sentence, sentence in the tense, 'wrong|wrong', English translation, German translation].
   *stars* mark the verb in colour, [brackets] mark the verb that becomes the gap. The translation into the language
   itself is left empty. Every sentence with a gap must allow only one of the choices, so most carry a time word. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Tenses = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  /* ---------- French ---------- */

  var FR = [
    { id: 'pc', label: 'Passé composé', patterns: [
      { id: 'er', note: ['-er verbs: avoir + participle in -é (regarder → regardé).', 'Verben auf -er: avoir + Partizip auf -é (regarder → regardé).'], items: [
        ['Je *regarde* un film.', 'Hier, j\'*ai* [regardé] un film.', 'regarder|regardais', 'Yesterday I watched a film.', 'Gestern habe ich einen Film geschaut.'],
        ['Nous *jouons* au foot.', 'Samedi dernier, nous *avons* [joué] au foot.', 'jouer|jouons', 'Last Saturday we played football.', 'Letzten Samstag haben wir Fußball gespielt.'],
        ['Tu *manges* une pizza.', 'Hier soir, tu *as* [mangé] une pizza.', 'manger|manges', 'Last night you ate a pizza.', 'Gestern Abend hast du eine Pizza gegessen.'],
        ['Emma *achète* un vélo.', 'La semaine dernière, Emma *a* [acheté] un vélo.', 'acheter|achète', 'Last week Emma bought a bike.', 'Letzte Woche hat Emma ein Fahrrad gekauft.'],
        ['Ils *écoutent* la radio.', 'Ce matin, ils *ont* [écouté] la radio.', 'écouter|écoutent', 'This morning they listened to the radio.', 'Heute Morgen haben sie Radio gehört.']
      ] },
      { id: 'u', note: ['Many verbs in -oir and -re have a participle in -u: voir → vu, lire → lu, boire → bu.', 'Viele Verben auf -oir und -re haben ein Partizip auf -u: voir → vu, lire → lu, boire → bu.'], items: [
        ['Je *vois* mes amis.', 'Hier, j\'*ai* [vu] mes amis.', 'voir|vois', 'Yesterday I saw my friends.', 'Gestern habe ich meine Freunde gesehen.'],
        ['Léa *lit* un livre.', 'Le week-end dernier, Léa *a* [lu] un livre.', 'lit|lire', 'Last weekend Léa read a book.', 'Letztes Wochenende hat Léa ein Buch gelesen.'],
        ['Nous *buvons* un thé.', 'Ce matin, nous *avons* [bu] un thé.', 'boire|buvons', 'This morning we drank a tea.', 'Heute Morgen haben wir einen Tee getrunken.'],
        ['Tu *perds* tes clés.', 'Hier, tu *as* [perdu] tes clés.', 'perds|perdre', 'Yesterday you lost your keys.', 'Gestern hast du deine Schlüssel verloren.'],
        ['Ils *attendent* le bus.', 'Hier, ils *ont* [attendu] le bus.', 'attendent|attendre', 'Yesterday they waited for the bus.', 'Gestern haben sie auf den Bus gewartet.']
      ] },
      { id: 'ist', note: ['Irregular participles to learn by heart: pris, mis, dit, écrit, fait, ouvert.', 'Unregelmäßige Partizipien zum Merken: pris, mis, dit, écrit, fait, ouvert.'], items: [
        ['Je *prends* le train.', 'Hier, j\'*ai* [pris] le train.', 'prendu|prendre', 'Yesterday I took the train.', 'Gestern habe ich den Zug genommen.'],
        ['Hugo *écrit* une lettre.', 'La semaine dernière, Hugo *a* [écrit] une lettre.', 'écrivé|écrire', 'Last week Hugo wrote a letter.', 'Letzte Woche hat Hugo einen Brief geschrieben.'],
        ['Nous *faisons* un gâteau.', 'Dimanche dernier, nous *avons* [fait] un gâteau.', 'faisé|faire', 'Last Sunday we made a cake.', 'Letzten Sonntag haben wir einen Kuchen gemacht.'],
        ['Tu *mets* ton manteau.', 'Ce matin, tu *as* [mis] ton manteau.', 'mettu|mettre', 'This morning you put on your coat.', 'Heute Morgen hast du deinen Mantel angezogen.'],
        ['Elle *ouvre* la fenêtre.', 'Hier soir, elle *a* [ouvert] la fenêtre.', 'ouvri|ouvrir', 'Last night she opened the window.', 'Gestern Abend hat sie das Fenster geöffnet.']
      ] },
      { id: 'etre', note: ['Verbs of coming and going such as aller, venir, partir, arriver and rester take être, not avoir.', 'Verben wie aller, venir, partir, arriver und rester bilden das Passé composé mit être, nicht mit avoir.'], items: [
        ['Léo *va* au cinéma.', 'Hier, Léo [est] *allé* au cinéma.', 'a|va', 'Yesterday Léo went to the cinema.', 'Gestern ist Léo ins Kino gegangen.'],
        ['Nous *arrivons* à midi.', 'Hier, nous [sommes] *arrivés* à midi.', 'avons|allons', 'Yesterday we arrived at noon.', 'Gestern sind wir mittags angekommen.'],
        ['Mes parents *partent* en vacances.', 'La semaine dernière, mes parents [sont] *partis* en vacances.', 'ont|vont', 'Last week my parents went on holiday.', 'Letzte Woche sind meine Eltern in den Urlaub gefahren.'],
        ['Tu *restes* à la maison.', 'Hier soir, tu [es] *resté* à la maison.', 'as|vas', 'Last night you stayed at home.', 'Gestern Abend bist du zu Hause geblieben.'],
        ['Paul *vient* chez moi.', 'Samedi dernier, Paul [est] *venu* chez moi.', 'a|va', 'Last Saturday Paul came to my place.', 'Letzten Samstag ist Paul zu mir gekommen.']
      ] },
      { id: 'accord', note: ['With être the participle agrees with the subject: -e feminine, -s plural, -es feminine plural.', 'Mit être richtet sich das Partizip nach dem Subjekt: -e weiblich, -s Plural, -es weiblich Plural.'], items: [
        ['Marie *va* à la plage.', 'Hier, Marie *est* [allée] à la plage.', 'allé|allées', 'Yesterday Marie went to the beach.', 'Gestern ist Marie an den Strand gegangen.'],
        ['Les filles *arrivent* en retard.', 'Hier, les filles *sont* [arrivées] en retard.', 'arrivé|arrivée', 'Yesterday the girls arrived late.', 'Gestern sind die Mädchen zu spät gekommen.'],
        ['Ma mère *sort* avec une amie.', 'Hier soir, ma mère *est* [sortie] avec une amie.', 'sorti|sorties', 'Last night my mother went out with a friend.', 'Gestern Abend ist meine Mutter mit einer Freundin ausgegangen.'],
        ['Mes frères *tombent* dans la neige.', 'Hier, mes frères *sont* [tombés] dans la neige.', 'tombé|tombées', 'Yesterday my brothers fell in the snow.', 'Gestern sind meine Brüder in den Schnee gefallen.'],
        ['Mon père *part* à six heures.', 'Ce matin, mon père *est* [parti] à six heures.', 'partie|partis', 'This morning my father left at six.', 'Heute Morgen ist mein Vater um sechs weggegangen.']
      ] },
      { id: 'refl', note: ['Reflexive verbs always take être, and the pronoun stands before it: il s\'est levé.', 'Reflexive Verben stehen immer mit être, das Pronomen steht davor: il s\'est levé.'], items: [
        ['Il *se lève* à sept heures.', 'Ce matin, il [s\'est levé] à sept heures.', 's\'a levé|se levé', 'This morning he got up at seven.', 'Heute Morgen ist er um sieben aufgestanden.'],
        ['Je *me promène* au parc.', 'Hier, je [me suis promené] au parc.', 'm\'ai promené|suis me promené', 'Yesterday I went for a walk in the park.', 'Gestern bin ich im Park spazieren gegangen.'],
        ['Tu *te couches* tard.', 'Hier soir, tu [t\'es couché] tard.', 't\'as couché|es te couché', 'Last night you went to bed late.', 'Gestern Abend bist du spät ins Bett gegangen.'],
        ['Tom *se perd* en ville.', 'Hier, Tom [s\'est perdu] en ville.', 's\'a perdu|se perdu', 'Yesterday Tom got lost in town.', 'Gestern hat sich Tom in der Stadt verlaufen.']
      ] }
    ] },
    { id: 'imp', label: 'Imparfait', patterns: [
      { id: 'sg', note: ['Habits and descriptions in the past. Endings: je -ais, tu -ais, il -ait, ils -aient.', 'Gewohnheiten und Beschreibungen in der Vergangenheit. Endungen: je -ais, tu -ais, il -ait, ils -aient.'], items: [
        ['Je *joue* au tennis.', 'Quand j\'étais petit, je [jouais] au tennis.', 'joue|jouait', 'When I was little, I used to play tennis.', 'Als ich klein war, spielte ich Tennis.'],
        ['Mon grand-père *travaille* à Paris.', 'Avant, mon grand-père [travaillait] à Paris.', 'travaillais|travaillaient', 'My grandfather used to work in Paris.', 'Früher arbeitete mein Großvater in Paris.'],
        ['Tu *habites* à Lyon.', 'Il y a dix ans, tu [habitais] à Lyon.', 'habites|habitait', 'Ten years ago you lived in Lyon.', 'Vor zehn Jahren wohntest du in Lyon.'],
        ['Mes sœurs *chantent* tous les jours.', 'À cette époque, mes sœurs [chantaient] tous les jours.', 'chantait|chantent', 'At that time my sisters sang every day.', 'Damals sangen meine Schwestern jeden Tag.'],
        ['Il *pleut* souvent.', 'L\'été dernier, il [pleuvait] souvent.', 'pleut|pleuvais', 'Last summer it often rained.', 'Letzten Sommer regnete es oft.']
      ] },
      { id: 'pl', note: ['nous and vous: -ions and -iez, on the stem of the nous form of the present.', 'nous und vous: -ions und -iez, am Stamm der nous-Form im Präsens.'], items: [
        ['Nous *allons* à la mer.', 'Quand nous étions petits, nous [allions] à la mer.', 'allons|alliez', 'When we were little, we used to go to the seaside.', 'Als wir klein waren, fuhren wir ans Meer.'],
        ['Vous *avez* un chien.', 'Avant, vous [aviez] un chien.', 'avez|avions', 'You used to have a dog.', 'Früher hattet ihr einen Hund.'],
        ['Nous *prenons* le bus.', 'L\'année dernière, nous [prenions] le bus tous les jours.', 'prenons|prendions', 'Last year we took the bus every day.', 'Letztes Jahr fuhren wir jeden Tag mit dem Bus.'],
        ['Vous *lisez* beaucoup.', 'Quand vous étiez jeunes, vous [lisiez] beaucoup.', 'lisez|lisions', 'When you were young, you read a lot.', 'Als ihr jung wart, last ihr viel.']
      ] },
      { id: 'etre', note: ['être is the only irregular verb in the imparfait: j\'étais, il était, nous étions.', 'être ist das einzige unregelmäßige Verb im Imparfait: j\'étais, il était, nous étions.'], items: [
        ['Il *est* malade.', 'Hier, il [était] malade.', 'est|étais', 'Yesterday he was ill.', 'Gestern war er krank.'],
        ['Tu *es* à l\'école.', 'Hier matin, tu [étais] à l\'école.', 'es|était', 'Yesterday morning you were at school.', 'Gestern Morgen warst du in der Schule.'],
        ['Nous *sommes* fatigués.', 'Hier soir, nous [étions] fatigués.', 'sommes|étiez', 'Last night we were tired.', 'Gestern Abend waren wir müde.'],
        ['Les magasins *sont* fermés.', 'Dimanche dernier, les magasins [étaient] fermés.', 'sont|était', 'Last Sunday the shops were closed.', 'Letzten Sonntag waren die Geschäfte geschlossen.']
      ] },
      { id: 'gc', note: ['Before a: -ger keeps an e, -cer takes ç, so that the sound stays the same (mangeait, commençait).', 'Vor a: -ger behält das e, -cer bekommt ç, damit der Laut gleich bleibt (mangeait, commençait).'], items: [
        ['Je *mange* à la cantine.', 'L\'année dernière, je [mangeais] à la cantine.', 'mangais|mange', 'Last year I ate in the canteen.', 'Letztes Jahr aß ich in der Kantine.'],
        ['Le cours *commence* à huit heures.', 'Avant, le cours [commençait] à huit heures.', 'commencait|commence', 'The lesson used to start at eight.', 'Früher fing der Unterricht um acht an.'],
        ['Lina *nage* très bien.', 'Quand elle était petite, Lina [nageait] très bien.', 'nagait|nage', 'When she was little, Lina swam very well.', 'Als sie klein war, schwamm Lina sehr gut.'],
        ['Tu *lances* des boules de neige.', 'Quand tu étais petit, tu [lançais] des boules de neige.', 'lancais|lances', 'When you were little, you used to throw snowballs.', 'Als du klein warst, warfst du Schneebälle.']
      ] }
    ] },
    { id: 'pqp', label: 'Plus-que-parfait', patterns: [
      { id: 'avoir', note: ['What had happened before another past action: imparfait of avoir + participle.', 'Was vor einer anderen Handlung in der Vergangenheit geschah: Imparfait von avoir + Partizip.'], items: [
        ['Paul *mange* à midi.', 'Paul [avait] déjà *mangé* quand je suis arrivé.', 'a|était', 'Paul had already eaten when I arrived.', 'Paul hatte schon gegessen, als ich ankam.'],
        ['Nous *finissons* le travail.', 'Nous [avions] déjà *fini* le travail quand il a téléphoné.', 'avons|étions', 'We had already finished the work when he phoned.', 'Wir hatten die Arbeit schon beendet, als er anrief.'],
        ['Les enfants *font* leurs devoirs.', 'Les enfants [avaient] déjà *fait* leurs devoirs quand maman est rentrée.', 'ont|étaient', 'The children had already done their homework when mum came home.', 'Die Kinder hatten ihre Hausaufgaben schon gemacht, als Mama heimkam.'],
        ['Tu *vois* ce film.', 'Tu [avais] déjà *vu* ce film quand nous sommes allés au cinéma.', 'as|étais', 'You had already seen this film when we went to the cinema.', 'Du hattest diesen Film schon gesehen, als wir ins Kino gingen.']
      ] },
      { id: 'etre', note: ['Verbs with être: imparfait of être + participle (il était parti).', 'Verben mit être: Imparfait von être + Partizip (il était parti).'], items: [
        ['Le train *part* à midi.', 'Le train [était] déjà *parti* quand nous sommes arrivés.', 'est|avait', 'The train had already left when we arrived.', 'Der Zug war schon abgefahren, als wir ankamen.'],
        ['Mes amis *arrivent*.', 'Mes amis [étaient] déjà *arrivés* quand il a commencé à pleuvoir.', 'sont|avaient', 'My friends had already arrived when it started to rain.', 'Meine Freunde waren schon angekommen, als es zu regnen anfing.'],
        ['Tu *sors*.', 'Tu [étais] déjà *sorti* quand j\'ai téléphoné.', 'es|avais', 'You had already gone out when I phoned.', 'Du warst schon ausgegangen, als ich anrief.'],
        ['Nous *rentrons*.', 'Nous [étions] déjà *rentrés* quand la fête a commencé.', 'sommes|avions', 'We had already gone home when the party started.', 'Wir waren schon heimgegangen, als die Party anfing.']
      ] }
    ] },
    { id: 'fc', label: 'Futur composé', patterns: [
      { id: 'aller', note: ['Plans for the near future: present of aller + infinitive.', 'Pläne für die nahe Zukunft: Präsens von aller + Infinitiv.'], items: [
        ['Je *regarde* un film.', 'Ce soir, je [vais] *regarder* un film.', 'suis|va', 'Tonight I am going to watch a film.', 'Heute Abend werde ich einen Film schauen.'],
        ['Nous *visitons* le musée.', 'Demain, nous [allons] *visiter* le musée.', 'sommes|vont', 'Tomorrow we are going to visit the museum.', 'Morgen werden wir das Museum besuchen.'],
        ['Emma *fait* du ski.', 'La semaine prochaine, Emma [va] *faire* du ski.', 'est|vas', 'Next week Emma is going to go skiing.', 'Nächste Woche wird Emma Ski fahren.'],
        ['Mes cousins *viennent* chez nous.', 'Demain, mes cousins [vont] *venir* chez nous.', 'sont|va', 'Tomorrow my cousins are going to come to our place.', 'Morgen werden meine Cousins zu uns kommen.'],
        ['Tu *prends* l\'avion.', 'Demain, tu [vas] *prendre* l\'avion.', 'es|va', 'Tomorrow you are going to take the plane.', 'Morgen wirst du das Flugzeug nehmen.']
      ] },
      { id: 'inf', note: ['After aller the verb stays in the infinitive.', 'Nach aller steht das Verb im Infinitiv.'], items: [
        ['Je *mange* une glace.', 'Demain, je *vais* [manger] une glace.', 'mangé|mange', 'Tomorrow I am going to eat an ice cream.', 'Morgen werde ich ein Eis essen.'],
        ['Hugo *achète* un cadeau.', 'Samedi prochain, Hugo *va* [acheter] un cadeau.', 'acheté|achète', 'Next Saturday Hugo is going to buy a present.', 'Nächsten Samstag wird Hugo ein Geschenk kaufen.'],
        ['Nous *écrivons* une carte.', 'Demain, nous *allons* [écrire] une carte.', 'écrit|écrivons', 'Tomorrow we are going to write a card.', 'Morgen werden wir eine Karte schreiben.'],
        ['Tu *finis* tes devoirs.', 'Ce soir, tu *vas* [finir] tes devoirs.', 'fini|finis', 'Tonight you are going to finish your homework.', 'Heute Abend wirst du deine Hausaufgaben fertig machen.']
      ] }
    ] },
    { id: 'fs', label: 'Futur simple', patterns: [
      { id: 'reg', note: ['Infinitive + -ai, -as, -a, -ons, -ez, -ont. Verbs in -re lose the e: prendre → prendra.', 'Infinitiv + -ai, -as, -a, -ons, -ez, -ont. Verben auf -re verlieren das e: prendre → prendra.'], items: [
        ['Je *travaille* à Berlin.', 'Dans dix ans, je [travaillerai] à Berlin.', 'travaille|travaillera', 'In ten years I will work in Berlin.', 'In zehn Jahren werde ich in Berlin arbeiten.'],
        ['Chloé *prend* le train.', 'Demain, Chloé [prendra] le train.', 'prendera|prendrai', 'Tomorrow Chloé will take the train.', 'Morgen wird Chloé den Zug nehmen.'],
        ['Nous *finissons* le projet.', 'La semaine prochaine, nous [finirons] le projet.', 'finiront|finissions', 'Next week we will finish the project.', 'Nächste Woche werden wir das Projekt beenden.'],
        ['Ils *partent* en Italie.', 'L\'été prochain, ils [partiront] en Italie.', 'partirons|partaient', 'Next summer they will go to Italy.', 'Nächsten Sommer werden sie nach Italien fahren.'],
        ['Tu *lis* ce livre.', 'Un jour, tu [liras] ce livre.', 'lira|lisais', 'One day you will read this book.', 'Eines Tages wirst du dieses Buch lesen.']
      ] },
      { id: 'irr', note: ['Irregular stems: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, voir → verr-. The endings stay the same.', 'Unregelmäßige Stämme: être → ser-, avoir → aur-, aller → ir-, faire → fer-, venir → viendr-, voir → verr-. Die Endungen bleiben gleich.'], items: [
        ['Je *suis* en vacances.', 'La semaine prochaine, je [serai] en vacances.', 'êtrai|sera', 'Next week I will be on holiday.', 'Nächste Woche werde ich im Urlaub sein.'],
        ['Nous *allons* à la montagne.', 'L\'hiver prochain, nous [irons] à la montagne.', 'allerons|iront', 'Next winter we will go to the mountains.', 'Nächsten Winter werden wir in die Berge fahren.'],
        ['Il *fait* beau.', 'Demain, il [fera] beau.', 'faira|faisait', 'The weather will be nice tomorrow.', 'Morgen wird schönes Wetter sein.'],
        ['Mes amis *viennent* à la fête.', 'Samedi prochain, mes amis [viendront] à la fête.', 'veniront|viendrons', 'Next Saturday my friends will come to the party.', 'Nächsten Samstag werden meine Freunde zur Party kommen.'],
        ['Tu *vois* la mer.', 'Demain, tu [verras] la mer.', 'voiras|verra', 'Tomorrow you will see the sea.', 'Morgen wirst du das Meer sehen.'],
        ['Lucas *a* seize ans.', 'L\'année prochaine, Lucas [aura] seize ans.', 'avoira|avait', 'Next year Lucas will be sixteen.', 'Nächstes Jahr wird Lucas sechzehn.']
      ] }
    ] }
  ];

  /* ---------- German ---------- */

  var DE = [
    { id: 'praet', label: 'Präteritum', patterns: [
      { id: 'te', note: ['Regular verbs: stem + -te (ich spielte, wir spielten).', 'Regelmäßige Verben: Stamm + -te (ich spielte, wir spielten).'], items: [
        ['Ich *spiele* Fußball.', 'Gestern [spielte] ich Fußball.', 'spiele|spielten', 'Yesterday I played football.', ''],
        ['Anna *kauft* ein Kleid.', 'Letzte Woche [kaufte] Anna ein Kleid.', 'kauft|kauften', 'Last week Anna bought a dress.', ''],
        ['Wir *machen* eine Pause.', 'Gestern Mittag [machten] wir eine Pause.', 'machen|machte', 'Yesterday at noon we took a break.', ''],
        ['Mein Opa *wohnt* in Hamburg.', 'Früher [wohnte] mein Opa in Hamburg.', 'wohnt|wohnten', 'My grandpa used to live in Hamburg.', ''],
        ['Die Kinder *lachen* laut.', 'Gestern [lachten] die Kinder laut.', 'lachen|lachte', 'Yesterday the children laughed loudly.', '']
      ] },
      { id: 'ete', note: ['Stem ending in -t or -d: an extra e, -ete (arbeiten → arbeitete).', 'Stamm auf -t oder -d: ein zusätzliches e, -ete (arbeiten → arbeitete).'], items: [
        ['Ich *arbeite* bis sechs.', 'Gestern [arbeitete] ich bis sechs.', 'arbeite|arbeitte', 'Yesterday I worked until six.', ''],
        ['Paul *wartet* auf den Bus.', 'Gestern [wartete] Paul auf den Bus.', 'wartet|wartte', 'Yesterday Paul waited for the bus.', ''],
        ['Das Buch *kostet* zehn Euro.', 'Letztes Jahr [kostete] das Buch zehn Euro.', 'kostet|kostte', 'Last year the book cost ten euros.', ''],
        ['Lena *antwortet* sofort.', 'Gestern [antwortete] Lena sofort.', 'antwortet|antwortte', 'Yesterday Lena answered straight away.', '']
      ] },
      { id: 'war', note: ['sein → war, haben → hatte. In the past these two are used in the Präteritum in speech too.', 'sein → war, haben → hatte. Diese beiden stehen auch beim Sprechen meist im Präteritum.'], items: [
        ['Ich *bin* müde.', 'Gestern [war] ich müde.', 'bin|waren', 'Yesterday I was tired.', ''],
        ['Tim *hat* keine Zeit.', 'Gestern [hatte] Tim keine Zeit.', 'hat|hatten', 'Yesterday Tim had no time.', ''],
        ['Wir *sind* in Berlin.', 'Letzten Sommer [waren] wir in Berlin.', 'sind|war', 'Last summer we were in Berlin.', ''],
        ['Die Kinder *haben* Hunger.', 'Gestern Abend [hatten] die Kinder Hunger.', 'haben|hatte', 'Yesterday evening the children were hungry.', ''],
        ['Das Wetter *ist* schön.', 'Letzte Woche [war] das Wetter schön.', 'ist|waren', 'Last week the weather was nice.', '']
      ] },
      { id: 'modal', note: ['Modal verbs lose their umlaut: können → konnte, müssen → musste, dürfen → durfte.', 'Modalverben verlieren den Umlaut: können → konnte, müssen → musste, dürfen → durfte.'], items: [
        ['Ich *kann* nicht schlafen.', 'Letzte Nacht [konnte] ich nicht schlafen.', 'kann|könnte', 'Last night I could not sleep.', ''],
        ['Tom *muss* lernen.', 'Gestern [musste] Tom lernen.', 'muss|müsste', 'Yesterday Tom had to study.', ''],
        ['Wir *dürfen* länger bleiben.', 'Gestern [durften] wir länger bleiben.', 'dürfen|dürften', 'Yesterday we were allowed to stay longer.', ''],
        ['Mia *will* nach Hause gehen.', 'Gestern [wollte] Mia nach Hause gehen.', 'will|willte', 'Yesterday Mia wanted to go home.', '']
      ] },
      { id: 'a', note: ['Strong verbs with a in the past: trinken → trank, finden → fand, geben → gab. No -te.', 'Starke Verben mit a in der Vergangenheit: trinken → trank, finden → fand, geben → gab. Ohne -te.'], items: [
        ['Ich *trinke* einen Tee.', 'Gestern Abend [trank] ich einen Tee.', 'trinke|trinkte', 'Yesterday evening I drank a tea.', ''],
        ['Lukas *findet* zehn Euro.', 'Gestern [fand] Lukas zehn Euro.', 'findet|findete', 'Yesterday Lukas found ten euros.', ''],
        ['Der Lehrer *gibt* uns ein Buch.', 'Letzte Woche [gab] uns der Lehrer ein Buch.', 'gibt|gebte', 'Last week the teacher gave us a book.', ''],
        ['Wir *singen* ein Lied.', 'Gestern [sangen] wir ein Lied.', 'singen|singten', 'Yesterday we sang a song.', ''],
        ['Oma *spricht* lange mit mir.', 'Gestern [sprach] Oma lange mit mir.', 'spricht|sprechte', 'Yesterday Grandma talked to me for a long time.', '']
      ] },
      { id: 'ie', note: ['Strong verbs with ei → ie: schreiben → schrieb, bleiben → blieb.', 'Starke Verben mit ei → ie: schreiben → schrieb, bleiben → blieb.'], items: [
        ['Ich *schreibe* eine E-Mail.', 'Gestern [schrieb] ich eine E-Mail.', 'schreibe|schreibte', 'Yesterday I wrote an email.', ''],
        ['Ben *bleibt* zu Hause.', 'Letzten Sonntag [blieb] Ben zu Hause.', 'bleibt|bleibte', 'Last Sunday Ben stayed at home.', ''],
        ['Die Sonne *scheint*.', 'Gestern [schien] die Sonne.', 'scheint|scheinte', 'Yesterday the sun was shining.', ''],
        ['Wir *steigen* in den Zug.', 'Gestern um acht [stiegen] wir in den Zug.', 'steigen|steigten', 'Yesterday at eight we got on the train.', '']
      ] },
      { id: 'own', note: ['Learn these by heart: gehen → ging, kommen → kam, fahren → fuhr, essen → aß, bringen → brachte.', 'Diese muss man lernen: gehen → ging, kommen → kam, fahren → fuhr, essen → aß, bringen → brachte.'], items: [
        ['Ich *gehe* ins Kino.', 'Gestern [ging] ich ins Kino.', 'gehe|gehte', 'Yesterday I went to the cinema.', ''],
        ['Maria *kommt* zu spät.', 'Gestern [kam] Maria zu spät.', 'kommt|kommte', 'Yesterday Maria came too late.', ''],
        ['Wir *fahren* ans Meer.', 'Letzten Sommer [fuhren] wir ans Meer.', 'fahren|fahrten', 'Last summer we went to the seaside.', ''],
        ['Papa *isst* zwei Äpfel.', 'Gestern [aß] Papa zwei Äpfel.', 'isst|esste', 'Yesterday Dad ate two apples.', ''],
        ['Jonas *bringt* einen Kuchen mit.', 'Gestern [brachte] Jonas einen Kuchen mit.', 'bringt|bringte', 'Yesterday Jonas brought a cake.', '']
      ] }
    ] },
    { id: 'perf', label: 'Perfekt', patterns: [
      { id: 'get', note: ['Regular verbs: haben + ge-…-t at the end of the sentence (gespielt).', 'Regelmäßige Verben: haben + ge-…-t am Satzende (gespielt).'], items: [
        ['Ich *spiele* Gitarre.', 'Gestern *habe* ich Gitarre [gespielt].', 'spielen|gespielen', 'Yesterday I played the guitar.', ''],
        ['Lisa *kauft* Brot.', 'Gestern *hat* Lisa Brot [gekauft].', 'kaufen|gekaufen', 'Yesterday Lisa bought bread.', ''],
        ['Wir *kochen* Suppe.', 'Gestern *haben* wir Suppe [gekocht].', 'kochen|gekochen', 'Yesterday we cooked soup.', ''],
        ['Du *lernst* viel.', 'Gestern *hast* du viel [gelernt].', 'lernen|gelernen', 'Yesterday you studied a lot.', ''],
        ['Die Kinder *tanzen* im Garten.', 'Gestern *haben* die Kinder im Garten [getanzt].', 'tanzen|getanzen', 'Yesterday the children danced in the garden.', '']
      ] },
      { id: 'geen', note: ['Strong verbs: ge-…-en, often with another vowel (trinken → getrunken).', 'Starke Verben: ge-…-en, oft mit anderem Vokal (trinken → getrunken).'], items: [
        ['Ich *trinke* einen Saft.', 'Gestern *habe* ich einen Saft [getrunken].', 'getrinkt|trinken', 'Yesterday I drank a juice.', ''],
        ['Max *schreibt* einen Brief.', 'Gestern *hat* Max einen Brief [geschrieben].', 'geschreibt|schreiben', 'Yesterday Max wrote a letter.', ''],
        ['Wir *lesen* ein Buch.', 'Letzte Woche *haben* wir ein Buch [gelesen].', 'gelest|lesen', 'Last week we read a book.', ''],
        ['Du *isst* eine Pizza.', 'Gestern *hast* du eine Pizza [gegessen].', 'geesst|essen', 'Yesterday you ate a pizza.', ''],
        ['Mama *findet* ihre Brille.', 'Heute Morgen *hat* Mama ihre Brille [gefunden].', 'gefindet|finden', 'This morning Mum found her glasses.', '']
      ] },
      { id: 'sein', note: ['Verbs of movement from one place to another, and bleiben, take sein, not haben.', 'Verben der Bewegung von einem Ort zum anderen und bleiben stehen mit sein, nicht mit haben.'], items: [
        ['Ich *gehe* nach Hause.', 'Gestern [bin] ich früh nach Hause *gegangen*.', 'habe|gehe', 'Yesterday I went home early.', ''],
        ['Tim *fährt* nach Köln.', 'Letzte Woche [ist] Tim nach Köln *gefahren*.', 'hat|fährt', 'Last week Tim went to Cologne.', ''],
        ['Wir *fliegen* nach Rom.', 'Letztes Jahr [sind] wir nach Rom *geflogen*.', 'haben|fliegen', 'Last year we flew to Rome.', ''],
        ['Du *kommst* zu spät.', 'Gestern [bist] du zu spät *gekommen*.', 'hast|kommst', 'Yesterday you came too late.', ''],
        ['Meine Eltern *bleiben* zu Hause.', 'Gestern [sind] meine Eltern zu Hause *geblieben*.', 'haben|bleiben', 'Yesterday my parents stayed at home.', '']
      ] },
      { id: 'sep', note: ['Separable verbs: ge stands after the prefix (einkaufen → eingekauft).', 'Trennbare Verben: ge steht nach der Vorsilbe (einkaufen → eingekauft).'], items: [
        ['Ich *kaufe* im Supermarkt *ein*.', 'Gestern *habe* ich im Supermarkt [eingekauft].', 'geeinkauft|einkaufen', 'Yesterday I did the shopping at the supermarket.', ''],
        ['Nina *ruft* ihre Oma *an*.', 'Gestern *hat* Nina ihre Oma [angerufen].', 'geanruft|anrufen', 'Yesterday Nina called her grandma.', ''],
        ['Wir *stehen* um sechs *auf*.', 'Gestern *sind* wir um sechs [aufgestanden].', 'geaufstanden|aufstehen', 'Yesterday we got up at six.', ''],
        ['Papa *macht* das Fenster *zu*.', 'Gestern Abend *hat* Papa das Fenster [zugemacht].', 'gezumacht|zumachen', 'Yesterday evening Dad closed the window.', '']
      ] },
      { id: 'noge', note: ['No ge- after be-, ver-, er-, ent- and with verbs in -ieren (besucht, verloren, telefoniert).', 'Kein ge- nach be-, ver-, er-, ent- und bei Verben auf -ieren (besucht, verloren, telefoniert).'], items: [
        ['Ich *besuche* meine Tante.', 'Letzte Woche *habe* ich meine Tante [besucht].', 'gebesucht|besuchen', 'Last week I visited my aunt.', ''],
        ['Leon *telefoniert* mit Eva.', 'Gestern *hat* Leon mit Eva [telefoniert].', 'getelefoniert|telefonieren', 'Yesterday Leon talked to Eva on the phone.', ''],
        ['Wir *bezahlen* die Rechnung.', 'Gestern *haben* wir die Rechnung [bezahlt].', 'gebezahlt|bezahlen', 'Yesterday we paid the bill.', ''],
        ['Du *verlierst* deinen Schlüssel.', 'Gestern *hast* du deinen Schlüssel [verloren].', 'geverloren|verlieren', 'Yesterday you lost your key.', ''],
        ['Opa *repariert* das Fahrrad.', 'Letzten Samstag *hat* Opa das Fahrrad [repariert].', 'gerepariert|reparieren', 'Last Saturday Grandpa repaired the bike.', '']
      ] }
    ] },
    { id: 'pqp', label: 'Plusquamperfekt', patterns: [
      { id: 'hatte', note: ['What had happened before another past action: hatte + participle.', 'Was vor einer anderen Handlung in der Vergangenheit geschah: hatte + Partizip.'], items: [
        ['Wir *essen* um zwölf.', 'Wir [hatten] schon *gegessen*, als du kamst.', 'haben|waren', 'We had already eaten when you came.', ''],
        ['Ich *mache* meine Hausaufgaben.', 'Ich [hatte] meine Hausaufgaben schon *gemacht*, als Tom anrief.', 'habe|war', 'I had already done my homework when Tom called.', ''],
        ['Der Film *beginnt*.', 'Der Film [hatte] schon *begonnen*, als wir ins Kino kamen.', 'hat|war', 'The film had already begun when we got to the cinema.', ''],
        ['Die Kinder *räumen* das Zimmer *auf*.', 'Die Kinder [hatten] das Zimmer schon *aufgeräumt*, als Mama nach Hause kam.', 'haben|waren', 'The children had already tidied the room when Mum came home.', '']
      ] },
      { id: 'war', note: ['Verbs with sein: war + participle (er war gegangen).', 'Verben mit sein: war + Partizip (er war gegangen).'], items: [
        ['Der Zug *fährt* *ab*.', 'Der Zug [war] schon *abgefahren*, als wir am Bahnhof ankamen.', 'ist|hatte', 'The train had already left when we got to the station.', ''],
        ['Die Gäste *gehen* nach Hause.', 'Die Gäste [waren] schon nach Hause *gegangen*, als Paul kam.', 'sind|hatten', 'The guests had already gone home when Paul came.', ''],
        ['Ich *stehe* früh *auf*.', 'Ich [war] schon *aufgestanden*, als der Wecker klingelte.', 'bin|hatte', 'I had already got up when the alarm rang.', ''],
        ['Wir *kommen* zu Hause *an*.', 'Wir [waren] schon zu Hause *angekommen*, als es dunkel wurde.', 'sind|hatten', 'We had already arrived home when it got dark.', '']
      ] }
    ] },
    { id: 'fut', label: 'Futur I', patterns: [
      { id: 'werden', note: ['Future: werden + infinitive. werden is conjugated: ich werde, du wirst, er wird, wir werden.', 'Zukunft: werden + Infinitiv. werden wird konjugiert: ich werde, du wirst, er wird, wir werden.'], items: [
        ['Ich *rufe* dich *an*.', 'Morgen [werde] ich dich *anrufen*.', 'wird|bin', 'Tomorrow I will call you.', ''],
        ['Sophie *studiert* in Wien.', 'Nächstes Jahr [wird] Sophie in Wien *studieren*.', 'werden|ist', 'Next year Sophie will study in Vienna.', ''],
        ['Du *lernst* viele Leute *kennen*.', 'In Berlin [wirst] du viele Leute *kennenlernen*.', 'wird|bist', 'In Berlin you will get to know many people.', ''],
        ['Wir *feiern* deinen Geburtstag.', 'Nächste Woche [werden] wir deinen Geburtstag *feiern*.', 'wird|sind', 'Next week we will celebrate your birthday.', ''],
        ['Die Kinder *freuen* sich.', 'Morgen [werden] sich die Kinder *freuen*.', 'wird|sind', 'Tomorrow the children will be happy.', '']
      ] },
      { id: 'inf', note: ['After werden the verb stands in the infinitive at the end of the sentence, without zu.', 'Nach werden steht das Verb im Infinitiv am Satzende, ohne zu.'], items: [
        ['Es *regnet*.', 'Morgen *wird* es [regnen].', 'regnet|zu regnen', 'Tomorrow it will rain.', ''],
        ['Ich *helfe* dir.', 'Morgen *werde* ich dir [helfen].', 'helfe|zu helfen', 'Tomorrow I will help you.', ''],
        ['Paul *schläft* lange.', 'Am Sonntag *wird* Paul lange [schlafen].', 'schläft|geschlafen', 'On Sunday Paul will sleep late.', ''],
        ['Wir *reisen* nach Japan.', 'Nächsten Sommer *werden* wir nach Japan [reisen].', 'gereist|zu reisen', 'Next summer we will travel to Japan.', '']
      ] }
    ] }
  ];

  /* ---------- English ---------- */

  var EN = [
    { id: 'past', label: 'Past simple', patterns: [
      { id: 'ed', note: ['Regular verbs: add -ed (or just -d after e). The form is the same for every person.', 'Regelmäßige Verben: -ed anhängen (nach e nur -d). Die Form ist für alle Personen gleich.'], items: [
        ['I *play* football.', 'Yesterday I [played] football.', 'play|plays', '', 'Gestern habe ich Fußball gespielt.'],
        ['Emma *watches* a film.', 'Last night Emma [watched] a film.', 'watches|watch', '', 'Gestern Abend hat Emma einen Film geschaut.'],
        ['We *live* in London.', 'Five years ago we [lived] in London.', 'live|living', '', 'Vor fünf Jahren haben wir in London gewohnt.'],
        ['Tom *cooks* dinner.', 'Yesterday Tom [cooked] dinner.', 'cooks|cook', '', 'Gestern hat Tom das Abendessen gekocht.'],
        ['They *visit* their aunt.', 'Last Sunday they [visited] their aunt.', 'visit|visiting', '', 'Letzten Sonntag haben sie ihre Tante besucht.']
      ] },
      { id: 'spell', note: ['Spelling: consonant + y becomes -ied (study → studied); one short vowel + consonant doubles it (stop → stopped).', 'Schreibung: Konsonant + y wird zu -ied (study → studied); nach kurzem Vokal wird der Konsonant verdoppelt (stop → stopped).'], items: [
        ['I *study* for the test.', 'Last night I [studied] for the test.', 'studyed|study', '', 'Gestern Abend habe ich für den Test gelernt.'],
        ['The bus *stops* here.', 'Yesterday the bus [stopped] here.', 'stoped|stops', '', 'Gestern hat der Bus hier gehalten.'],
        ['The baby *cries* a lot.', 'Last night the baby [cried] a lot.', 'cryed|cries', '', 'Letzte Nacht hat das Baby viel geweint.'],
        ['We *plan* a party.', 'Last week we [planned] a party.', 'planed|plan', '', 'Letzte Woche haben wir eine Party geplant.']
      ] },
      { id: 'be', note: ['be has two past forms: I / he / she / it was, you / we / they were.', 'be hat zwei Vergangenheitsformen: I / he / she / it was, you / we / they were.'], items: [
        ['I *am* tired.', 'Yesterday I [was] tired.', 'were|am', '', 'Gestern war ich müde.'],
        ['We *are* at home.', 'Last night we [were] at home.', 'was|are', '', 'Gestern Abend waren wir zu Hause.'],
        ['The weather *is* nice.', 'Last week the weather [was] nice.', 'were|is', '', 'Letzte Woche war das Wetter schön.'],
        ['My friends *are* late.', 'Yesterday my friends [were] late.', 'was|are', '', 'Gestern waren meine Freunde zu spät.'],
        ['You *are* in Paris.', 'A year ago you [were] in Paris.', 'was|are', '', 'Vor einem Jahr warst du in Paris.']
      ] },
      { id: 'a', note: ['Irregular verbs with i → a: drink → drank, sing → sang, swim → swam, begin → began.', 'Unregelmäßige Verben mit i → a: drink → drank, sing → sang, swim → swam, begin → began.'], items: [
        ['I *drink* a cup of tea.', 'This morning at seven I [drank] a cup of tea.', 'drinked|drunk', '', 'Heute Morgen um sieben habe ich eine Tasse Tee getrunken.'],
        ['Lily *sings* a song.', 'Yesterday Lily [sang] a song.', 'singed|sung', '', 'Gestern hat Lily ein Lied gesungen.'],
        ['We *swim* in the lake.', 'Last summer we [swam] in the lake.', 'swimmed|swum', '', 'Letzten Sommer sind wir im See geschwommen.'],
        ['The film *begins* at eight.', 'Last night the film [began] at eight.', 'beginned|begun', '', 'Gestern Abend hat der Film um acht angefangen.']
      ] },
      { id: 'ght', note: ['Irregular verbs with -ought / -aught: buy → bought, think → thought, catch → caught.', 'Unregelmäßige Verben mit -ought / -aught: buy → bought, think → thought, catch → caught.'], items: [
        ['I *buy* a new phone.', 'Last week I [bought] a new phone.', 'buyed|buy', '', 'Letzte Woche habe ich ein neues Handy gekauft.'],
        ['Sam *brings* a cake.', 'Yesterday Sam [brought] a cake.', 'bringed|brings', '', 'Gestern hat Sam einen Kuchen mitgebracht.'],
        ['The cat *catches* a mouse.', 'Last night the cat [caught] a mouse.', 'catched|catches', '', 'Letzte Nacht hat die Katze eine Maus gefangen.'],
        ['Mrs Brown *teaches* us maths.', 'Last year Mrs Brown [taught] us maths.', 'teached|teaches', '', 'Letztes Jahr hat uns Frau Brown Mathe unterrichtet.']
      ] },
      { id: 'own', note: ['Learn these by heart: go → went, see → saw, eat → ate, take → took, have → had.', 'Diese muss man lernen: go → went, see → saw, eat → ate, take → took, have → had.'], items: [
        ['I *go* to the cinema.', 'Yesterday I [went] to the cinema.', 'goed|gone', '', 'Gestern bin ich ins Kino gegangen.'],
        ['Ben *sees* a fox.', 'Last night Ben [saw] a fox.', 'seed|seen', '', 'Gestern Abend hat Ben einen Fuchs gesehen.'],
        ['We *eat* pizza.', 'Last Friday we [ate] pizza.', 'eated|eaten', '', 'Letzten Freitag haben wir Pizza gegessen.'],
        ['She *takes* the train.', 'Yesterday she [took] the train.', 'taked|taken', '', 'Gestern hat sie den Zug genommen.'],
        ['They *have* a dog.', 'Ten years ago they [had] a dog.', 'haved|has', '', 'Vor zehn Jahren hatten sie einen Hund.']
      ] },
      { id: 'did', note: ['Negatives and questions use did, and the verb goes back to its base form.', 'Verneinung und Frage mit did, das Verb steht dann in der Grundform.'], items: [
        ['I *don\'t like* the soup.', 'Yesterday I *didn\'t* [like] the soup.', 'liked|likes', '', 'Gestern hat mir die Suppe nicht geschmeckt.'],
        ['Mia *doesn\'t go* to school.', 'Yesterday Mia *didn\'t* [go] to school.', 'went|goes', '', 'Gestern ist Mia nicht zur Schule gegangen.'],
        ['*Do* you *see* the match?', '*Did* you [see] the match last night?', 'saw|seen', '', 'Hast du gestern Abend das Spiel gesehen?'],
        ['*Does* Jack *call* you?', '*Did* Jack [call] you yesterday?', 'called|calls', '', 'Hat Jack dich gestern angerufen?'],
        ['We *don\'t have* time.', 'Last week we *didn\'t* [have] time.', 'had|has', '', 'Letzte Woche hatten wir keine Zeit.']
      ] }
    ] },
    { id: 'pastc', label: 'Past continuous', patterns: [
      { id: 'was', note: ['An action in progress at a moment in the past: was / were + -ing.', 'Eine Handlung, die gerade im Gange war: was / were + -ing.'], items: [
        ['I *am watching* TV.', 'Yesterday at eight I [was watching] TV.', 'were watching|am watching', '', 'Gestern um acht habe ich gerade ferngesehen.'],
        ['We *are having* lunch.', 'Yesterday at noon we [were having] lunch.', 'was having|are having', '', 'Gestern Mittag haben wir gerade zu Mittag gegessen.'],
        ['Dad *is working* in the garden.', 'Dad [was working] in the garden when I came home.', 'were working|is working', '', 'Papa hat gerade im Garten gearbeitet, als ich nach Hause kam.'],
        ['The children *are sleeping*.', 'The children [were sleeping] when the phone rang.', 'was sleeping|are sleeping', '', 'Die Kinder haben gerade geschlafen, als das Telefon klingelte.'],
        ['It *is raining*.', 'It [was raining] when we left the house.', 'were raining|is raining', '', 'Es hat gerade geregnet, als wir das Haus verließen.']
      ] },
      { id: 'ing', note: ['After was / were the verb takes -ing: run → running, make → making.', 'Nach was / were bekommt das Verb -ing: run → running, make → making.'], items: [
        ['I *am reading* a book.', 'I *was* [reading] a book when you called.', 'to read|reads', '', 'Ich habe gerade ein Buch gelesen, als du angerufen hast.'],
        ['Anna *is making* tea.', 'Anna *was* [making] tea when I arrived.', 'make|makeing', '', 'Anna hat gerade Tee gemacht, als ich ankam.'],
        ['The dog *is running* in the park.', 'The dog *was* [running] in the park when we saw it.', 'runing|ran', '', 'Der Hund ist gerade im Park gerannt, als wir ihn sahen.'],
        ['They *are playing* cards.', 'They *were* [playing] cards when the lights went out.', 'play|plays', '', 'Sie haben gerade Karten gespielt, als das Licht ausging.']
      ] }
    ] },
    { id: 'perf', label: 'Present perfect', patterns: [
      { id: 'have', note: ['Something finished that matters now: have / has + participle. has with he, she, it.', 'Etwas Abgeschlossenes, das jetzt wichtig ist: have / has + Partizip. has bei he, she, it.'], items: [
        ['Emma *finishes* her homework.', 'Emma [has] already *finished* her homework.', 'have|is', '', 'Emma hat ihre Hausaufgaben schon fertig.'],
        ['We *clean* the kitchen.', 'We [have] just *cleaned* the kitchen.', 'has|are', '', 'Wir haben gerade die Küche geputzt.'],
        ['I *lose* my keys.', 'I can\'t get in. I [have] *lost* my keys!', 'has|am', '', 'Ich komme nicht rein. Ich habe meine Schlüssel verloren!'],
        ['The train *arrives*.', 'Look, the train [has] just *arrived*.', 'have|did', '', 'Schau, der Zug ist gerade angekommen.'],
        ['My parents *buy* a car.', 'My parents [have] just *bought* a car.', 'has|are', '', 'Meine Eltern haben gerade ein Auto gekauft.']
      ] },
      { id: 'pp', note: ['Irregular verbs have their own participle, the third form: eat, ate, eaten.', 'Unregelmäßige Verben haben ein eigenes Partizip, die dritte Form: eat, ate, eaten.'], items: [
        ['I *eat* sushi.', 'I *have* never [eaten] sushi.', 'ate|eat', '', 'Ich habe noch nie Sushi gegessen.'],
        ['Tom *sees* this film.', 'Tom *has* already [seen] this film.', 'saw|see', '', 'Tom hat diesen Film schon gesehen.'],
        ['We *go* to the beach.', 'We *have* never [gone] to this beach before.', 'went|go', '', 'Wir sind noch nie an diesen Strand gegangen.'],
        ['She *writes* a letter.', 'She *has* just [written] a letter.', 'wrote|write', '', 'Sie hat gerade einen Brief geschrieben.'],
        ['They *take* the bus.', 'They *have* already [taken] the bus.', 'took|take', '', 'Sie haben schon den Bus genommen.']
      ] },
      { id: 'since', note: ['since and for: it started in the past and is still true, so use the present perfect. German uses the present here.', 'since und for: Es begann in der Vergangenheit und gilt noch, also Present perfect. Im Deutschen steht hier das Präsens.'], items: [
        ['I *live* here.', 'I [have lived] here since 2020.', 'live|am living', '', 'Ich wohne seit 2020 hier.'],
        ['We *know* Tom.', 'We [have known] Tom since last summer.', 'know|are knowing', '', 'Wir kennen Tom seit letztem Sommer.'],
        ['Lucy *is* ill.', 'Lucy [has been] ill since Monday.', 'is|was', '', 'Lucy ist seit Montag krank.'],
        ['They *have* a dog.', 'They [have had] a dog since May.', 'have|are having', '', 'Sie haben seit Mai einen Hund.']
      ] }
    ] },
    { id: 'pastp', label: 'Past perfect', patterns: [
      { id: 'had', note: ['What had happened before another past action: had + participle, the same for every person.', 'Was vor einer anderen Handlung in der Vergangenheit geschah: had + Partizip, für alle Personen gleich.'], items: [
        ['The train *leaves*.', 'The train [had] already *left* when we arrived.', 'has|was', '', 'Der Zug war schon abgefahren, als wir ankamen.'],
        ['I *do* my homework.', 'I [had] already *done* my homework when Tom called.', 'have|was', '', 'Ich hatte meine Hausaufgaben schon gemacht, als Tom anrief.'],
        ['We *eat* at six.', 'We [had] already *eaten* when you came.', 'have|were', '', 'Wir hatten schon gegessen, als du kamst.'],
        ['The film *starts*.', 'The film [had] already *started* when they sat down.', 'has|was', '', 'Der Film hatte schon angefangen, als sie sich hinsetzten.']
      ] },
      { id: 'pp', note: ['After had comes the participle, the third form: go, went, gone.', 'Nach had steht das Partizip, die dritte Form: go, went, gone.'], items: [
        ['Mum *goes* to work.', 'Mum *had* already [gone] to work when I woke up.', 'went|go', '', 'Mama war schon zur Arbeit gegangen, als ich aufwachte.'],
        ['I *forget* my ticket.', 'At the station I saw that I *had* [forgotten] my ticket.', 'forgot|forget', '', 'Am Bahnhof sah ich, dass ich meine Fahrkarte vergessen hatte.'],
        ['Ben *breaks* his leg.', 'Ben couldn\'t play because he *had* [broken] his leg.', 'broke|break', '', 'Ben konnte nicht spielen, weil er sich das Bein gebrochen hatte.'],
        ['They *see* the film.', 'They didn\'t come because they *had* already [seen] the film.', 'saw|see', '', 'Sie kamen nicht mit, weil sie den Film schon gesehen hatten.']
      ] }
    ] },
    { id: 'will', label: 'Future: will', patterns: [
      { id: 'will', note: ['Predictions and quick decisions: will + base form, the same for every person, without to.', 'Vorhersagen und spontane Entschlüsse: will + Grundform, für alle Personen gleich, ohne to.'], items: [
        ['I *help* you.', 'Wait, I [will help] you!', 'will helping|helped', '', 'Warte, ich helfe dir!'],
        ['It *rains*.', 'I think it [will rain] tomorrow.', 'will rains|rained', '', 'Ich glaube, morgen wird es regnen.'],
        ['Anna *passes* the test.', 'I am sure Anna [will pass] the test tomorrow.', 'will passes|passed', '', 'Ich bin sicher, dass Anna morgen den Test bestehen wird.'],
        ['We *are* rich.', 'One day we [will be] rich.', 'will are|were being', '', 'Eines Tages werden wir reich sein.'],
        ['You *love* this book.', 'Read it, you [will love] this book!', 'will to love|loving', '', 'Lies es, du wirst dieses Buch lieben!']
      ] },
      { id: 'wont', note: ['Negative: will not = won\'t + base form.', 'Verneinung: will not = won\'t + Grundform.'], items: [
        ['I *am not* late.', 'I promise I [won\'t] *be* late tomorrow.', 'didn\'t|am not', '', 'Ich verspreche, ich komme morgen nicht zu spät.'],
        ['It *doesn\'t snow*.', 'It [won\'t] *snow* next week.', 'didn\'t|isn\'t', '', 'Nächste Woche wird es nicht schneien.'],
        ['Tom *doesn\'t come*.', 'Tom [won\'t] *come* to the party tomorrow.', 'didn\'t|isn\'t', '', 'Tom wird morgen nicht zur Party kommen.'],
        ['They *don\'t win*.', 'I think they [won\'t] *win* the next match.', 'aren\'t|didn\'t', '', 'Ich glaube, sie werden das nächste Spiel nicht gewinnen.']
      ] }
    ] },
    { id: 'going', label: 'Future: going to', patterns: [
      { id: 'be', note: ['Plans: am / is / are + going to + base form.', 'Pläne: am / is / are + going to + Grundform.'], items: [
        ['I *visit* my grandma.', 'Tomorrow I [am] *going to visit* my grandma.', 'is|will', '', 'Morgen besuche ich meine Oma.'],
        ['Tom *buys* a bike.', 'Next week Tom [is] *going to buy* a bike.', 'are|will', '', 'Nächste Woche kauft Tom ein Fahrrad.'],
        ['We *move* to Berlin.', 'Next year we [are] *going to move* to Berlin.', 'is|will', '', 'Nächstes Jahr ziehen wir nach Berlin.'],
        ['My sister *learns* Spanish.', 'Next year my sister [is] *going to learn* Spanish.', 'are|does', '', 'Nächstes Jahr lernt meine Schwester Spanisch.'],
        ['They *paint* the house.', 'Next summer they [are] *going to paint* the house.', 'is|do', '', 'Nächsten Sommer streichen sie das Haus.']
      ] },
      { id: 'to', note: ['After going comes to + base form.', 'Nach going steht to + Grundform.'], items: [
        ['I *cook* dinner.', 'Tonight I *am going* [to cook] dinner.', 'cook|to cooking', '', 'Heute Abend koche ich das Abendessen.'],
        ['Lisa *studies* medicine.', 'Next year Lisa *is going* [to study] medicine.', 'to studies|study', '', 'Nächstes Jahr studiert Lisa Medizin.'],
        ['We *watch* the match.', 'Tonight we *are going* [to watch] the match.', 'watch|to watched', '', 'Heute Abend schauen wir das Spiel.'],
        ['You *see* the sea.', 'Tomorrow you *are going* [to see] the sea.', 'see|to seeing', '', 'Morgen wirst du das Meer sehen.']
      ] }
    ] }
  ];

  var LANGS = { fr: FR, de: DE, en: EN };

  function tenses(lang) { return LANGS[lang]; }
  function tense(lang, id) { return LANGS[lang].filter(function (t) { return t.id === id; })[0]; }
  /** Explanations come in English (0) or German (1). */
  function ui(native) { return native === 'de' ? 1 : 0; }

  /** A marked-up sentence as pieces: { text, verb: in colour, gap: the asked verb }. */
  function pieces(s) {
    return s.split(/(\*[^*]+\*|\[[^\]]+\])/).filter(Boolean).map(function (x) {
      if (x[0] === '*') return { text: x.slice(1, -1), verb: true, gap: false };
      if (x[0] === '[') return { text: x.slice(1, -1), verb: true, gap: true };
      return { text: x, verb: false, gap: false };
    });
  }
  function plain(s) { return pieces(s).map(function (p) { return p.text; }).join(''); }

  /** Every question of a language, optionally only of some tenses. */
  function items(lang, ids) {
    var out = [];
    LANGS[lang].forEach(function (t) {
      if (ids && ids.indexOf(t.id) < 0) return;
      t.patterns.forEach(function (p) {
        p.items.forEach(function (it) {
          out.push({ lang: lang, tense: t.id, pattern: p.id, present: it[0], sentence: it[1],
            answer: pieces(it[1]).filter(function (x) { return x.gap; })[0].text, wrong: it[2].split('|'), note: p.note, tr: [it[3], it[4]] });
        });
      });
    });
    return out;
  }
  function itemKey(q) { return q.lang + '|' + q.tense + '|' + plain(q.sentence); }
  function byKey(k) { return items(k.split('|')[0]).filter(function (q) { return itemKey(q) === k; })[0]; }

  function shuffle(a, rng) {
    rng = rng || Math.random; a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }

  /** Adds what the screen needs: the shuffled choices and a model pair, another item that changes in the same way. */
  function prepare(q, rng) {
    var others = items(q.lang, [q.tense]).filter(function (x) { return x.pattern === q.pattern && x.sentence !== q.sentence; });
    var m = shuffle(others, rng)[0];
    q.model = [m.present, m.sentence];
    q.options = shuffle([q.answer].concat(q.wrong), rng);
    return q;
  }

  /**
   * A round of `n` questions from the chosen tenses, no repeats, spread over tenses and patterns. Questions answered
   * wrongly before come up more often, ones answered right several times less often. `known`: item key -> { ok, miss }.
   */
  function round(lang, ids, n, known, rng) {
    rng = rng || Math.random; known = known || {};
    var pool = items(lang, ids), out = [], used = {};
    function weight(q) {
      var k = known[itemKey(q)], w = !k ? 1 : k.miss > 0 ? 1 + 3 * k.miss : k.ok >= 3 ? 0.3 : 1;
      return w / (1 + (used[q.tense] || 0)) / (1 + 2 * (used[q.tense + '|' + q.pattern] || 0));
    }
    while (out.length < n && pool.length) {
      var total = 0, ws = pool.map(function (q) { var w = weight(q); total += w; return w; });
      var r = rng() * total, i = 0;
      while (i < pool.length - 1 && r >= ws[i]) { r -= ws[i]; i++; }
      var q = pool.splice(i, 1)[0], pk = q.tense + '|' + q.pattern;
      out.push(q); used[q.tense] = (used[q.tense] || 0) + 1; used[pk] = (used[pk] || 0) + 1;
    }
    return out.map(function (x) { return prepare(x, rng); });
  }

  return {
    LANGS: LANGS, languages: function () { return Object.keys(LANGS); }, tenses: tenses, tense: tense, ui: ui,
    items: items, itemKey: itemKey, byKey: byKey, pieces: pieces, plain: plain, prepare: prepare, round: round
  };
});
