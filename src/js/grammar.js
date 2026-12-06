/* Grammar training: CEFR A1 grammar topics for French, German and English, as fill-the-gap questions with
   three or four choices and a short explanation. Explanations and rules are in English and German (shown in German
   when the player speaks German). Pure data and functions, usable in the browser (window.Grammar) and in Node (tests).

   A topic: id, name [en, de], rule [en, de], notes { key: [en, de] }, and items:
   [sentence with ___, right answer, 'wrong|wrong|wrong', note key, English translation, German translation].
   '—' as an answer means "no word here". */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Grammar = factory();
})(typeof self !== 'undefined' ? self : this, function () {

  /* ---------- French ---------- */

  var FR = [
    { id: 'def', name: ['le, la, l\', les', 'le, la, l\', les'],
      rule: ['The definite article ("the"): le before a masculine noun, la before a feminine noun, l\' before a vowel or a mute h, les in the plural.',
        'Bestimmter Artikel: le vor maskulinen Nomen, la vor femininen, l\' vor Vokal oder stummem h, les im Plural.'],
      notes: { m: ['Masculine noun: le.', 'Maskulines Nomen: le.'], f: ['Feminine noun: la.', 'Feminines Nomen: la.'],
        v: ['Before a vowel or a mute h: l\' (for both genders).', 'Vor Vokal oder stummem h: l\' (bei beiden Geschlechtern).'],
        pl: ['Plural: les, for masculine and feminine nouns.', 'Plural: les, für maskuline und feminine Nomen.'] },
      items: [
        ['___ livre est sur la table.', 'Le', 'La|L\'|Les', 'm', 'The book is on the table.', 'Das Buch liegt auf dem Tisch.'],
        ['___ maison est grande.', 'La', 'Le|L\'|Les', 'f', 'The house is big.', 'Das Haus ist groß.'],
        ['___ école commence à huit heures.', 'L\'', 'La|Le|Les', 'v', 'School starts at eight.', 'Die Schule fängt um acht an.'],
        ['___ enfants jouent dans le jardin.', 'Les', 'Le|La|L\'', 'pl', 'The children are playing in the garden.', 'Die Kinder spielen im Garten.'],
        ['J\'aime ___ musique.', 'la', 'le|l\'|les', 'f', 'I love music.', 'Ich mag Musik.'],
        ['___ hôtel est près de la gare.', 'L\'', 'Le|La|Les', 'v', 'The hotel is near the station.', 'Das Hotel ist nahe am Bahnhof.'],
        ['Où est ___ chat ?', 'le', 'la|l\'|les', 'm', 'Where is the cat?', 'Wo ist die Katze?'],
        ['___ fenêtres sont ouvertes.', 'Les', 'La|Le|L\'', 'pl', 'The windows are open.', 'Die Fenster sind offen.'],
        ['Tu regardes ___ film ?', 'le', 'la|l\'|les', 'm', 'Are you watching the film?', 'Schaust du den Film?'],
        ['___ amie de Léa s\'appelle Chloé.', 'L\'', 'La|Le|Les', 'v', 'Léa\'s friend is called Chloé.', 'Léas Freundin heißt Chloé.'],
        ['Je cherche ___ clés.', 'les', 'le|la|l\'', 'pl', 'I am looking for the keys.', 'Ich suche die Schlüssel.'],
        ['___ plage est belle.', 'La', 'Le|L\'|Les', 'f', 'The beach is beautiful.', 'Der Strand ist schön.']
      ] },
    { id: 'indef', name: ['un, une, des', 'un, une, des'],
      rule: ['The indefinite article ("a", "some"): un before a masculine noun, une before a feminine noun, des in the plural.',
        'Unbestimmter Artikel: un vor maskulinen Nomen, une vor femininen, des im Plural.'],
      notes: { m: ['Masculine noun: un.', 'Maskulines Nomen: un.'], f: ['Feminine noun: une.', 'Feminines Nomen: une.'],
        pl: ['Plural: des. In English there is often no word here.', 'Plural: des. Im Deutschen steht hier oft kein Wort.'] },
      items: [
        ['J\'ai ___ frère.', 'un', 'une|des|du', 'm', 'I have a brother.', 'Ich habe einen Bruder.'],
        ['Elle a ___ sœur.', 'une', 'un|des|de la', 'f', 'She has a sister.', 'Sie hat eine Schwester.'],
        ['Il y a ___ livres sur la table.', 'des', 'un|une|du', 'pl', 'There are books on the table.', 'Auf dem Tisch liegen Bücher.'],
        ['C\'est ___ maison.', 'une', 'un|des|du', 'f', 'It is a house.', 'Das ist ein Haus.'],
        ['Nous avons ___ chien.', 'un', 'une|des|de la', 'm', 'We have a dog.', 'Wir haben einen Hund.'],
        ['Je mange ___ pomme.', 'une', 'un|des|du', 'f', 'I am eating an apple.', 'Ich esse einen Apfel.'],
        ['Tu as ___ stylo ?', 'un', 'une|des|de la', 'm', 'Do you have a pen?', 'Hast du einen Stift?'],
        ['Ils ont ___ enfants.', 'des', 'un|une|du', 'pl', 'They have children.', 'Sie haben Kinder.'],
        ['Il y a ___ boulangerie dans la rue.', 'une', 'un|des|du', 'f', 'There is a bakery in the street.', 'In der Straße gibt es eine Bäckerei.'],
        ['Marc est ___ ami.', 'un', 'une|des|du', 'm', 'Marc is a friend.', 'Marc ist ein Freund.']
      ] },
    { id: 'part', name: ['du, de la · amounts', 'Teilungsartikel, Mengen'],
      rule: ['The partitive article ("some") is used for food and drinks you cannot count: du (masculine), de la (feminine), de l\' (before a vowel), des (plural). After an amount only de: beaucoup de, un kilo de.',
        'Teilungsartikel für Mengen, die man nicht zählt (Essen, Getränke): du (maskulin), de la (feminin), de l\' (vor Vokal), des (Plural). Nach Mengenangaben nur de: beaucoup de, un kilo de.'],
      notes: { m: ['Masculine, uncountable: du.', 'Maskulin, nicht zählbar: du.'], f: ['Feminine, uncountable: de la.', 'Feminin, nicht zählbar: de la.'],
        v: ['Before a vowel: de l\'.', 'Vor Vokal: de l\'.'], pl: ['Plural: des.', 'Plural: des.'],
        q: ['After an amount (beaucoup, un peu, assez, un kilo, une bouteille …) only de / d\'.', 'Nach Mengenangaben (beaucoup, un peu, assez, un kilo, une bouteille …) nur de / d\'.'] },
      items: [
        ['Je bois ___ lait.', 'du', 'de la|de l\'|des', 'm', 'I drink milk.', 'Ich trinke Milch.'],
        ['Tu veux ___ eau ?', 'de l\'', 'du|de la|des', 'v', 'Would you like some water?', 'Möchtest du Wasser?'],
        ['Elle mange ___ salade.', 'de la', 'du|de l\'|des', 'f', 'She is eating salad.', 'Sie isst Salat.'],
        ['Nous achetons ___ pain.', 'du', 'de la|de l\'|des', 'm', 'We are buying bread.', 'Wir kaufen Brot.'],
        ['Il y a ___ fromage dans le frigo.', 'du', 'de la|de l\'|des', 'm', 'There is cheese in the fridge.', 'Im Kühlschrank ist Käse.'],
        ['Je prends ___ confiture.', 'de la', 'du|de l\'|des', 'f', 'I\'ll have some jam.', 'Ich nehme Marmelade.'],
        ['On mange ___ frites ce soir.', 'des', 'du|de la|de l\'', 'pl', 'We are eating fries tonight.', 'Heute Abend essen wir Pommes.'],
        ['Vous voulez ___ jus d\'orange ?', 'du', 'de la|de l\'|des', 'm', 'Would you like orange juice?', 'Möchten Sie Orangensaft?'],
        ['Il boit ___ eau minérale.', 'de l\'', 'du|de la|des', 'v', 'He drinks mineral water.', 'Er trinkt Mineralwasser.'],
        ['J\'achète ___ viande.', 'de la', 'du|de l\'|des', 'f', 'I am buying meat.', 'Ich kaufe Fleisch.'],
        ['J\'achète un kilo ___ pommes.', 'de', 'des|du|de la', 'q', 'I am buying a kilo of apples.', 'Ich kaufe ein Kilo Äpfel.'],
        ['Il y a beaucoup ___ monde ici.', 'de', 'du|des|de la', 'q', 'There are a lot of people here.', 'Hier sind viele Leute.'],
        ['Tu veux un peu ___ eau ?', 'd\'', 'de l\'|de|des', 'q', 'Would you like a little water?', 'Möchtest du ein bisschen Wasser?'],
        ['Nous avons assez ___ temps.', 'de', 'du|des|de la', 'q', 'We have enough time.', 'Wir haben genug Zeit.'],
        ['Une bouteille ___ lait, s\'il vous plaît.', 'de', 'du|des|de la', 'q', 'A bottle of milk, please.', 'Eine Flasche Milch, bitte.']
      ] },
    { id: 'adj', name: ['Adjectives: form and place', 'Adjektive: Form und Stellung'],
      rule: ['An adjective agrees with its noun: + e for feminine, + s for masculine plural, + es for feminine plural (petit, petite, petits, petites). Most adjectives come after the noun; short common ones like petit, grand, bon, beau, nouveau, vieux come before it.',
        'Das Adjektiv richtet sich nach dem Nomen: + e für feminin, + s für maskulin Plural, + es für feminin Plural (petit, petite, petits, petites). Die meisten Adjektive stehen nach dem Nomen, kurze häufige wie petit, grand, bon, beau, nouveau, vieux davor.'],
      notes: { m: ['Masculine singular: the basic form.', 'Maskulin Singular: die Grundform.'], f: ['Feminine singular: + e.', 'Feminin Singular: + e.'],
        mpl: ['Masculine plural: + s.', 'Maskulin Plural: + s.'], fpl: ['Feminine plural: + es.', 'Feminin Plural: + es.'],
        place: ['Most adjectives come after the noun. Short common ones (petit, grand, bon, beau, jeune, vieux, nouveau, joli) come before it.', 'Die meisten Adjektive stehen nach dem Nomen. Kurze häufige (petit, grand, bon, beau, jeune, vieux, nouveau, joli) stehen davor.'],
        bel: ['Before a masculine noun starting with a vowel: bel, nouvel, vieil.', 'Vor maskulinem Nomen mit Vokal: bel, nouvel, vieil.'],
        irr: ['Irregular feminine: beau → belle, nouveau → nouvelle, vieux → vieille.', 'Unregelmäßige feminine Form: beau → belle, nouveau → nouvelle, vieux → vieille.'] },
      items: [
        ['Ma sœur est ___.', 'grande', 'grand|grands|grandes', 'f', 'My sister is tall.', 'Meine Schwester ist groß.'],
        ['Mon frère est ___.', 'petit', 'petite|petits|petites', 'm', 'My brother is small.', 'Mein Bruder ist klein.'],
        ['Les garçons sont ___.', 'contents', 'content|contente|contentes', 'mpl', 'The boys are happy.', 'Die Jungen sind froh.'],
        ['Les filles sont ___.', 'fatiguées', 'fatigué|fatiguée|fatigués', 'fpl', 'The girls are tired.', 'Die Mädchen sind müde.'],
        ['C\'est une ___ maison.', 'petite', 'petit|petits|petites', 'f', 'It is a small house.', 'Das ist ein kleines Haus.'],
        ['J\'ai deux chats ___.', 'noirs', 'noir|noire|noires', 'mpl', 'I have two black cats.', 'Ich habe zwei schwarze Katzen.'],
        ['Elle porte une robe ___.', 'verte', 'vert|verts|vertes', 'f', 'She is wearing a green dress.', 'Sie trägt ein grünes Kleid.'],
        ['Mes amies sont ___.', 'intelligentes', 'intelligent|intelligente|intelligents', 'fpl', 'My (girl)friends are clever.', 'Meine Freundinnen sind klug.'],
        ['Le film est ___.', 'intéressant', 'intéressante|intéressants|intéressantes', 'm', 'The film is interesting.', 'Der Film ist interessant.'],
        ['Les fleurs sont ___.', 'jolies', 'joli|jolie|jolis', 'fpl', 'The flowers are pretty.', 'Die Blumen sind hübsch.'],
        ['Mes parents sont ___.', 'grands', 'grand|grande|grandes', 'mpl', 'My parents are tall.', 'Meine Eltern sind groß.'],
        ['C\'est un ___.', 'film intéressant', 'intéressant film|film intéressante|intéressante film', 'place', 'It\'s an interesting film.', 'Das ist ein interessanter Film.'],
        ['J\'habite dans une ___.', 'petite maison', 'maison petite|petit maison|maison petit', 'place', 'I live in a small house.', 'Ich wohne in einem kleinen Haus.'],
        ['C\'est un ___ hôtel.', 'bel', 'beau|belle|bels', 'bel', 'It\'s a beautiful hotel.', 'Das ist ein schönes Hotel.'],
        ['Elle a un ___ ami.', 'nouvel', 'nouveau|nouvelle|nouveaux', 'bel', 'She has a new friend.', 'Sie hat einen neuen Freund.'],
        ['Ma grand-mère a une ___ voiture.', 'vieille', 'vieux|vieil|vieilles', 'irr', 'My grandmother has an old car.', 'Meine Oma hat ein altes Auto.']
      ] },
    { id: 'poss', name: ['mon, ma, mes', 'mon, ma, mes'],
      rule: ['Possessives agree with the thing owned, not the owner: mon / ton / son (masculine), ma / ta / sa (feminine), mes / tes / ses (plural); notre / votre / leur, plural nos / vos / leurs.',
        'Possessivbegleiter richten sich nach dem Besitz, nicht nach dem Besitzer: mon / ton / son (maskulin), ma / ta / sa (feminin), mes / tes / ses (Plural); notre / votre / leur, Plural nos / vos / leurs.'],
      notes: { m: ['Masculine noun: mon / ton / son.', 'Maskulines Nomen: mon / ton / son.'], f: ['Feminine noun: ma / ta / sa. Sa can mean "his" or "her".', 'Feminines Nomen: ma / ta / sa. Sa heißt „sein“ oder „ihr“.'],
        v: ['Feminine noun starting with a vowel: mon / ton / son (mon amie).', 'Feminines Nomen mit Vokal am Anfang: mon / ton / son (mon amie).'],
        pl: ['Plural: mes / tes / ses.', 'Plural: mes / tes / ses.'], nous: ['Our: notre (one thing), nos (several).', 'Unser: notre (eine Sache), nos (mehrere).'],
        vous: ['Your (vous): votre (one thing), vos (several).', 'Euer / Ihr: votre (eine Sache), vos (mehrere).'], ils: ['Their: leur (one thing), leurs (several).', 'Ihr (von mehreren): leur (eine Sache), leurs (mehrere).'] },
      items: [
        ['Voici ___ sœur.', 'ma', 'mon|mes|me', 'f', 'Here is my sister.', 'Hier ist meine Schwester.'],
        ['Tu as ___ livre ?', 'ton', 'ta|tes|te', 'm', 'Do you have your book?', 'Hast du dein Buch?'],
        ['Il cherche ___ clés.', 'ses', 'son|sa|se', 'pl', 'He is looking for his keys.', 'Er sucht seine Schlüssel.'],
        ['Elle aime ___ école.', 'son', 'sa|ses|se', 'v', 'She likes her school.', 'Sie mag ihre Schule.'],
        ['Nous visitons ___ grands-parents.', 'nos', 'notre|nous|votre', 'nous', 'We are visiting our grandparents.', 'Wir besuchen unsere Großeltern.'],
        ['Vous avez ___ billets ?', 'vos', 'votre|vous|notre', 'vous', 'Do you have your tickets?', 'Haben Sie Ihre Fahrkarten?'],
        ['Ils aiment ___ chien.', 'leur', 'leurs|eux|ses', 'ils', 'They love their dog.', 'Sie lieben ihren Hund.'],
        ['C\'est ___ amie Julie.', 'mon', 'ma|mes|me', 'v', 'That\'s my friend Julie.', 'Das ist meine Freundin Julie.'],
        ['Où sont ___ chaussures ?', 'mes', 'ma|mon|me', 'pl', 'Where are my shoes?', 'Wo sind meine Schuhe?'],
        ['Elle parle avec ___ mère.', 'sa', 'son|ses|se', 'f', 'She is talking with her mother.', 'Sie spricht mit ihrer Mutter.'],
        ['Il range ___ chambre.', 'sa', 'son|ses|se', 'f', 'He is tidying his room.', 'Er räumt sein Zimmer auf.']
      ] },
    { id: 'neg', name: ['Negation ne … pas', 'Verneinung ne … pas'],
      rule: ['ne … pas goes around the verb (je ne parle pas), and so do ne … plus (no longer), ne … jamais (never), ne … rien (nothing). ne becomes n\' before a vowel. After a negation, un / une / des / du / de la become de (d\' before a vowel).',
        'ne … pas steht um das Verb herum (je ne parle pas), ebenso ne … plus (nicht mehr), ne … jamais (nie), ne … rien (nichts). Vor Vokal wird ne zu n\'. Nach der Verneinung werden un / une / des / du / de la zu de (vor Vokal d\').'],
      notes: { pas: ['ne … pas goes around the verb.', 'ne … pas steht um das Verb herum.'], n: ['ne becomes n\' before a vowel or a mute h.', 'Vor Vokal oder stummem h wird ne zu n\'.'],
        de: ['After a negation: de instead of un / une / des / du / de la.', 'Nach der Verneinung: de statt un / une / des / du / de la.'],
        dv: ['After a negation: de, and d\' before a vowel.', 'Nach der Verneinung: de, vor Vokal d\'.'],
        jamais: ['ne … jamais = never.', 'ne … jamais = nie.'], rien: ['ne … rien = nothing.', 'ne … rien = nichts.'], plus: ['ne … plus = no longer, not any more.', 'ne … plus = nicht mehr.'] },
      items: [
        ['Je ___ parle pas allemand.', 'ne', 'n\'|pas|non', 'pas', 'I don\'t speak German.', 'Ich spreche kein Deutsch.'],
        ['Il ___ aime pas le sport.', 'n\'', 'ne|pas|non', 'n', 'He doesn\'t like sport.', 'Er mag keinen Sport.'],
        ['Je n\'ai pas ___ frère.', 'de', 'un|une|des', 'de', 'I don\'t have a brother.', 'Ich habe keinen Bruder.'],
        ['Nous ne mangeons pas ___ viande.', 'de', 'de la|du|des', 'de', 'We don\'t eat meat.', 'Wir essen kein Fleisch.'],
        ['Elle n\'a pas ___ animaux.', 'd\'', 'des|de|un', 'dv', 'She doesn\'t have any pets.', 'Sie hat keine Haustiere.'],
        ['Il ne mange ___ de poisson.', 'jamais', 'non|rien|ni', 'jamais', 'He never eats fish.', 'Er isst nie Fisch.'],
        ['Je ne comprends ___.', 'rien', 'non|ne|aucun', 'rien', 'I don\'t understand anything.', 'Ich verstehe nichts.'],
        ['Elle ___ habite pas à Paris.', 'n\'', 'ne|pas|non', 'n', 'She doesn\'t live in Paris.', 'Sie wohnt nicht in Paris.'],
        ['Ce ___ est pas grave.', 'n\'', 'ne|pas|non', 'n', 'It doesn\'t matter.', 'Das ist nicht schlimm.'],
        ['Je n\'ai pas ___ temps.', 'de', 'du|le|un', 'de', 'I don\'t have time.', 'Ich habe keine Zeit.'],
        ['Il n\'y a pas ___ pain.', 'de', 'du|un|des', 'de', 'There is no bread.', 'Es gibt kein Brot.'],
        ['Tu ___ regardes pas la télé ?', 'ne', 'n\'|pas|non', 'pas', 'Aren\'t you watching TV?', 'Schaust du nicht fern?'],
        ['Je n\'ai ___ faim.', 'plus', 'rien|personne|non', 'plus', 'I am not hungry any more.', 'Ich habe keinen Hunger mehr.']
      ] },
    { id: 'quest', name: ['Questions', 'Fragen'],
      rule: ['Yes/no questions: Est-ce que + sentence. Question words: où (where), quand (when), comment (how), combien (how much), pourquoi (why), qui (who), qu\'est-ce que (what), quel / quelle (which).',
        'Ja/Nein-Fragen: Est-ce que + Satz. Fragewörter: où (wo), quand (wann), comment (wie), combien (wie viel), pourquoi (warum), qui (wer), qu\'est-ce que (was), quel / quelle (welche/r).'],
      notes: { estce: ['Est-ce que turns a sentence into a yes/no question.', 'Est-ce que macht aus einem Satz eine Ja/Nein-Frage.'],
        quoi: ['Qu\'est-ce que = what.', 'Qu\'est-ce que = was.'], ou: ['Où = where.', 'Où = wo / wohin.'], quand: ['Quand = when.', 'Quand = wann.'],
        comment: ['Comment = how.', 'Comment = wie.'], combien: ['Combien = how much / how many.', 'Combien = wie viel / wie viele.'],
        pourquoi: ['Pourquoi = why. The answer starts with parce que.', 'Pourquoi = warum. Die Antwort beginnt mit parce que.'], qui: ['Qui = who.', 'Qui = wer.'],
        quel: ['Quel / quelle = which, what. It agrees with the noun: quel (m), quelle (f), quels, quelles.', 'Quel / quelle = welche/r. Richtet sich nach dem Nomen: quel (m), quelle (f), quels, quelles.'] },
      items: [
        ['___ habites-tu ?', 'Où', 'Quand|Combien|Qui', 'ou', 'Where do you live?', 'Wo wohnst du?'],
        ['___ tu fais ce soir ?', 'Qu\'est-ce que', 'Est-ce que|Où est-ce que|Combien', 'quoi', 'What are you doing tonight?', 'Was machst du heute Abend?'],
        ['___ tu aimes le chocolat ?', 'Est-ce que', 'Qu\'est-ce que|Où|Combien', 'estce', 'Do you like chocolate?', 'Magst du Schokolade?'],
        ['___ coûte le livre ?', 'Combien', 'Comment|Où|Qui', 'combien', 'How much does the book cost?', 'Wie viel kostet das Buch?'],
        ['___ t\'appelles-tu ?', 'Comment', 'Où|Quand|Qui', 'comment', 'What is your name?', 'Wie heißt du?'],
        ['___ est-ce que le cours commence ?', 'Quand', 'Qui|Combien|Quel', 'quand', 'When does the lesson start?', 'Wann beginnt der Unterricht?'],
        ['___ est-ce ? – C\'est ma sœur.', 'Qui', 'Quand|Combien|Comment', 'qui', 'Who is that? – That\'s my sister.', 'Wer ist das? – Das ist meine Schwester.'],
        ['___ tu ne viens pas ? – Parce que je suis malade.', 'Pourquoi', 'Quand|Comment|Où', 'pourquoi', 'Why aren\'t you coming? – Because I\'m ill.', 'Warum kommst du nicht? – Weil ich krank bin.'],
        ['___ heure est-il ?', 'Quelle', 'Quel|Quels|Quelles', 'quel', 'What time is it?', 'Wie spät ist es?'],
        ['Tu as ___ âge ?', 'quel', 'quelle|quels|quelles', 'quel', 'How old are you?', 'Wie alt bist du?']
      ] },
    { id: 'prep', name: ['au, à la, du, des', 'au, à la, du, des'],
      rule: ['à + le = au, à + les = aux, de + le = du, de + les = des. à la, à l\', de la, de l\' do not change.',
        'à + le = au, à + les = aux, de + le = du, de + les = des. à la, à l\', de la, de l\' bleiben unverändert.'],
      notes: { au: ['à + le = au.', 'à + le = au.'], ala: ['à + la stays à la.', 'à + la bleibt à la.'], al: ['à + l\' stays à l\'.', 'à + l\' bleibt à l\'.'],
        aux: ['à + les = aux.', 'à + les = aux.'], du: ['de + le = du.', 'de + le = du.'], des: ['de + les = des.', 'de + les = des.'] },
      items: [
        ['Je vais ___ cinéma.', 'au', 'à la|à le|aux', 'au', 'I am going to the cinema.', 'Ich gehe ins Kino.'],
        ['Nous allons ___ piscine.', 'à la', 'au|aux|à l\'', 'ala', 'We are going to the swimming pool.', 'Wir gehen ins Schwimmbad.'],
        ['Elle va ___ école.', 'à l\'', 'au|à la|aux', 'al', 'She goes to school.', 'Sie geht in die Schule.'],
        ['Il parle ___ élèves.', 'aux', 'au|à les|à l\'', 'aux', 'He is talking to the pupils.', 'Er spricht mit den Schülern.'],
        ['Je rentre ___ collège à cinq heures.', 'du', 'de le|de la|des', 'du', 'I come home from school at five.', 'Ich komme um fünf aus der Schule.'],
        ['C\'est le livre ___ professeur.', 'du', 'de le|de la|des', 'du', 'It is the teacher\'s book.', 'Das ist das Buch des Lehrers.'],
        ['La maison ___ voisins est grande.', 'des', 'de les|du|de la', 'des', 'The neighbours\' house is big.', 'Das Haus der Nachbarn ist groß.'],
        ['Les enfants jouent ___ parc.', 'au', 'à le|à la|aux', 'au', 'The children are playing in the park.', 'Die Kinder spielen im Park.']
      ] }
  ];

  // more French topics, so that the Découvertes 1–3 grammar (Bavarian syllabus, years 6–8) is covered
  FR = FR.concat([
    { id: 'plur', name: ['Plural of nouns', 'Plural der Nomen'],
      rule: ['Most nouns add -s (le livre → les livres). Nouns ending in -eau and -eu add -x (le bateau → les bateaux, le jeu → les jeux), -al becomes -aux (le journal → les journaux). Nouns ending in -s, -x or -z do not change.',
        'Meist + s (le livre → les livres). Nomen auf -eau und -eu: + x (le bateau → les bateaux, le jeu → les jeux), -al wird zu -aux (le journal → les journaux). Nomen auf -s, -x, -z bleiben gleich.'],
      notes: { s: ['Most nouns: + s (not pronounced).', 'Die meisten Nomen: + s (stumm).'], x: ['-eau and -eu: + x.', '-eau und -eu: + x.'],
        aux: ['-al becomes -aux.', '-al wird zu -aux.'], same: ['Nouns ending in -s, -x, -z stay the same.', 'Nomen auf -s, -x, -z bleiben gleich.'] },
      items: [
        ['J\'ai deux ___. (le frère)', 'frères', 'frère|frèrex|frèreaux', 's', 'I have two brothers.', 'Ich habe zwei Brüder.'],
        ['Il y a trois ___ sur le lac. (le bateau)', 'bateaux', 'bateaus|bateau|bateauxs', 'x', 'There are three boats on the lake.', 'Auf dem See sind drei Boote.'],
        ['Les ___ sont dans le salon. (le jeu)', 'jeux', 'jeus|jeu|jeuxs', 'x', 'The games are in the living room.', 'Die Spiele sind im Wohnzimmer.'],
        ['Mon père lit deux ___. (le journal)', 'journaux', 'journals|journal|journaus', 'aux', 'My father reads two newspapers.', 'Mein Vater liest zwei Zeitungen.'],
        ['Les ___ sont dans le pré. (le cheval)', 'chevaux', 'chevals|cheval|chevaus', 'aux', 'The horses are in the meadow.', 'Die Pferde sind auf der Wiese.'],
        ['Les ___ sont en retard. (le bus)', 'bus', 'buss|buses|busx', 'same', 'The buses are late.', 'Die Busse haben Verspätung.'],
        ['Ce sont mes ___. (le cadeau)', 'cadeaux', 'cadeaus|cadeau|cadeauxs', 'x', 'Those are my presents.', 'Das sind meine Geschenke.'],
        ['Les ___ sont gentils. (l\'animal)', 'animaux', 'animals|animal|animaus', 'aux', 'The animals are friendly.', 'Die Tiere sind lieb.'],
        ['J\'ai gagné trois ___. (le prix)', 'prix', 'prixs|prixe|prixes', 'same', 'I won three prizes.', 'Ich habe drei Preise gewonnen.'],
        ['Les ___ jouent au foot. (la fille)', 'filles', 'fille|fillex|filleaux', 's', 'The girls are playing football.', 'Die Mädchen spielen Fußball.']
      ] },
    { id: 'dem', name: ['ce, cet, cette, ces', 'ce, cet, cette, ces'],
      rule: ['Demonstrative ("this, that"): ce before a masculine noun, cet before a masculine noun starting with a vowel or mute h, cette before a feminine noun, ces in the plural.',
        'Demonstrativbegleiter („dieser“): ce vor maskulinen Nomen, cet vor maskulinen Nomen mit Vokal oder stummem h, cette vor femininen Nomen, ces im Plural.'],
      notes: { m: ['Masculine noun: ce.', 'Maskulines Nomen: ce.'], mv: ['Masculine noun starting with a vowel or mute h: cet.', 'Maskulines Nomen mit Vokal oder stummem h: cet.'],
        f: ['Feminine noun: cette.', 'Feminines Nomen: cette.'], fv: ['Feminine nouns always take cette, even before a vowel.', 'Feminine Nomen haben immer cette, auch vor Vokal.'],
        pl: ['Plural: ces.', 'Plural: ces.'] },
      items: [
        ['___ livre est super.', 'Ce', 'Cet|Cette|Ces', 'm', 'This book is great.', 'Dieses Buch ist super.'],
        ['___ hôtel est cher.', 'Cet', 'Ce|Cette|Ces', 'mv', 'This hotel is expensive.', 'Dieses Hotel ist teuer.'],
        ['___ fille s\'appelle Léa.', 'Cette', 'Ce|Cet|Ces', 'f', 'This girl is called Léa.', 'Dieses Mädchen heißt Léa.'],
        ['___ chaussures sont belles.', 'Ces', 'Cette|Ce|Cet', 'pl', 'These shoes are nice.', 'Diese Schuhe sind schön.'],
        ['Tu aimes ___ chanson ?', 'cette', 'ce|cet|ces', 'f', 'Do you like this song?', 'Magst du dieses Lied?'],
        ['Je ne connais pas ___ homme.', 'cet', 'ce|cette|ces', 'mv', 'I don\'t know this man.', 'Ich kenne diesen Mann nicht.'],
        ['___ week-end, on va à Paris.', 'Ce', 'Cet|Cette|Ces', 'm', 'This weekend we are going to Paris.', 'Dieses Wochenende fahren wir nach Paris.'],
        ['Regarde ___ photos !', 'ces', 'ce|cet|cette', 'pl', 'Look at these photos!', 'Schau dir diese Fotos an!'],
        ['___ année, j\'apprends le français.', 'Cette', 'Cet|Ce|Ces', 'fv', 'This year I am learning French.', 'Dieses Jahr lerne ich Französisch.']
      ] },
    { id: 'cod', name: ['Object pronouns le, la, les', 'Objektpronomen le, la, les'],
      rule: ['Direct object pronouns replace a person or a thing: le (masculine), la (feminine), l\' (before a vowel), les (plural); me, te, nous, vous. They come before the verb, or before the infinitive (Je vais le faire).',
        'Direkte Objektpronomen ersetzen eine Person oder Sache: le (maskulin), la (feminin), l\' (vor Vokal), les (Plural); me, te, nous, vous. Sie stehen vor dem Verb bzw. vor dem Infinitiv (Je vais le faire).'],
      notes: { m: ['Masculine object: le.', 'Maskulines Objekt: le.'], f: ['Feminine object: la.', 'Feminines Objekt: la.'], v: ['Before a vowel: l\' (also m\', t\').', 'Vor Vokal: l\' (ebenso m\', t\').'],
        pl: ['Plural object: les.', 'Objekt im Plural: les.'], me: ['me, te, nous, vous = me, you, us, you (m\', t\' before a vowel).', 'me, te, nous, vous = mich, dich, uns, euch (vor Vokal m\', t\').'],
        inf: ['With an infinitive the pronoun goes right before the infinitive.', 'Bei einem Infinitiv steht das Pronomen direkt vor dem Infinitiv.'],
        neg: ['Negative: ne + pronoun + verb + pas.', 'Verneinung: ne + Pronomen + Verb + pas.'] },
      items: [
        ['Tu regardes le film ? – Oui, je ___ regarde.', 'le', 'la|les|lui', 'm', 'Are you watching the film? – Yes, I\'m watching it.', 'Schaust du den Film? – Ja, ich schaue ihn.'],
        ['Tu connais Julie ? – Oui, je ___ connais.', 'la', 'le|les|lui', 'f', 'Do you know Julie? – Yes, I know her.', 'Kennst du Julie? – Ja, ich kenne sie.'],
        ['Où sont mes clés ? Je ne ___ trouve pas.', 'les', 'le|la|leur', 'pl', 'Where are my keys? I can\'t find them.', 'Wo sind meine Schlüssel? Ich finde sie nicht.'],
        ['Tu aimes cette chanson ? – Oui, je ___ adore.', 'l\'', 'la|le|les', 'v', 'Do you like this song? – Yes, I love it.', 'Magst du dieses Lied? – Ja, ich liebe es.'],
        ['Mes parents ___ attendent devant le collège.', 'm\'', 'me|moi|mon', 'me', 'My parents are waiting for me in front of the school.', 'Meine Eltern warten vor der Schule auf mich.'],
        ['Le gâteau ? Je vais ___ manger ce soir.', 'le', 'la|les|lui', 'inf', 'The cake? I\'m going to eat it tonight.', 'Der Kuchen? Ich esse ihn heute Abend.'],
        ['Je ___ invite à ma fête, Paul.', 't\'', 'te|toi|ton', 'me', 'I am inviting you to my party, Paul.', 'Ich lade dich zu meiner Party ein, Paul.'],
        ['Les devoirs ? Je ne ___ fais pas.', 'les', 'le|la|leur', 'neg', 'Homework? I\'m not doing it.', 'Die Hausaufgaben? Ich mache sie nicht.'],
        ['Tu nous aides ? – Oui, je ___ aide.', 'vous', 'nous|leur|vos', 'me', 'Will you help us? – Yes, I\'ll help you.', 'Hilfst du uns? – Ja, ich helfe euch.'],
        ['Ma sœur ? Tu veux ___ voir ?', 'la', 'le|les|lui', 'inf', 'My sister? Do you want to see her?', 'Meine Schwester? Willst du sie sehen?']
      ] },
    { id: 'futimp', name: ['Futur composé, imperative', 'Futur composé, Imperativ'],
      rule: ['Futur composé (near future): aller + infinitive (Je vais manger). Imperative: the tu, nous or vous form without the subject; -er verbs drop the -s in the tu form (Regarde !).',
        'Futur composé: konjugiertes aller + Infinitiv (Je vais manger). Imperativ: tu-, nous- oder vous-Form ohne Subjekt; bei -er-Verben fällt das -s der tu-Form weg (Regarde !).'],
      notes: { fut: ['Futur composé: the right form of aller + infinitive.', 'Futur composé: konjugiertes aller + Infinitiv.'],
        inf: ['After aller the second verb stays in the infinitive.', 'Nach aller steht das zweite Verb im Infinitiv.'],
        neg: ['Negative futur composé: ne + aller + pas + infinitive.', 'Verneintes Futur composé: ne + aller + pas + Infinitiv.'],
        imptu: ['Imperative for one friend: the tu form without tu. -er verbs drop the -s (Regarde !, but Fais !).', 'Imperativ für eine Person, die man duzt: tu-Form ohne tu. -er-Verben ohne -s (Regarde !, aber Fais !).'],
        impvous: ['Imperative for several people or polite: the vous form without vous (Écoutez !).', 'Imperativ für mehrere Personen oder höflich: vous-Form ohne vous (Écoutez !).'],
        impnous: ['Imperative nous = "let\'s …" (Allons !).', 'Imperativ nous = „Lasst uns …“ (Allons !).'] },
      items: [
        ['Demain, je ___ jouer au foot.', 'vais', 'va|vas|allons', 'fut', 'Tomorrow I\'m going to play football.', 'Morgen spiele ich Fußball.'],
        ['Ce soir, nous allons ___ un film.', 'regarder', 'regardons|regardé|regarde', 'inf', 'Tonight we\'re going to watch a film.', 'Heute Abend schauen wir einen Film.'],
        ['Mes amis ___ venir samedi.', 'vont', 'va|vais|allez', 'fut', 'My friends are going to come on Saturday.', 'Meine Freunde kommen am Samstag.'],
        ['Tu ___ prendre le bus ?', 'vas', 'va|vais|vont', 'fut', 'Are you going to take the bus?', 'Nimmst du den Bus?'],
        ['Il ne ___ pas venir.', 'va', 'vas|vont|allez', 'neg', 'He isn\'t going to come.', 'Er wird nicht kommen.'],
        ['Léo, ___ la fenêtre, s\'il te plaît !', 'ferme', 'fermes|fermez|fermer', 'imptu', 'Léo, close the window, please!', 'Léo, mach bitte das Fenster zu!'],
        ['Les enfants, ___ !', 'écoutez', 'écoute|écouter|écoutes', 'impvous', 'Children, listen!', 'Kinder, hört zu!'],
        ['Il fait beau. ___ à la plage !', 'Allons', 'Aller|Allé|Vont', 'impnous', 'The weather is nice. Let\'s go to the beach!', 'Das Wetter ist schön. Lass uns an den Strand gehen!'],
        ['Madame, ___ ici, s\'il vous plaît.', 'signez', 'signe|signer|signes', 'impvous', 'Madam, please sign here.', 'Unterschreiben Sie bitte hier.'],
        ['Paul, ___ tes devoirs !', 'fais', 'fait|faire|faites', 'imptu', 'Paul, do your homework!', 'Paul, mach deine Hausaufgaben!']
      ] },
    { id: 'rel', name: ['qui, que, où', 'Relativpronomen qui, que, où'],
      rule: ['Relative pronouns: qui is the subject of the relative clause (a verb follows), que (qu\' before a vowel) is the object (a subject follows), où stands for a place or a time.',
        'qui ist Subjekt des Relativsatzes (danach folgt das Verb), que (vor Vokal qu\') ist Objekt (danach folgt ein Subjekt), où steht für einen Ort oder eine Zeit.'],
      notes: { qui: ['qui: subject, the verb comes right after it.', 'qui: Subjekt, danach folgt direkt das Verb.'], que: ['que: object, a subject (je, il, nous …) comes after it.', 'que: Objekt, danach folgt ein Subjekt (je, il, nous …).'],
        quv: ['que becomes qu\' before a vowel (qu\'il, qu\'elle).', 'que wird vor Vokal zu qu\' (qu\'il, qu\'elle).'], ou: ['où: for a place or a time.', 'où: für einen Ort oder eine Zeit.'] },
      items: [
        ['C\'est le garçon ___ habite à côté.', 'qui', 'que|où|qu\'', 'qui', 'That\'s the boy who lives next door.', 'Das ist der Junge, der nebenan wohnt.'],
        ['Le livre ___ je lis est génial.', 'que', 'qui|où|qu\'', 'que', 'The book I\'m reading is great.', 'Das Buch, das ich lese, ist toll.'],
        ['Voilà la ville ___ j\'habite.', 'où', 'qui|que|qu\'', 'ou', 'There is the town where I live.', 'Da ist die Stadt, in der ich wohne.'],
        ['La fille ___ il aime s\'appelle Inès.', 'qu\'', 'qui|où|que', 'quv', 'The girl he loves is called Inès.', 'Das Mädchen, das er liebt, heißt Inès.'],
        ['J\'ai un ami ___ parle chinois.', 'qui', 'que|où|qu\'', 'qui', 'I have a friend who speaks Chinese.', 'Ich habe einen Freund, der Chinesisch spricht.'],
        ['Le film ___ nous regardons est drôle.', 'que', 'qui|où|qu\'', 'que', 'The film we are watching is funny.', 'Der Film, den wir schauen, ist lustig.'],
        ['C\'est le jour ___ je suis né.', 'où', 'qui|que|qu\'', 'ou', 'That\'s the day I was born.', 'Das ist der Tag, an dem ich geboren bin.'],
        ['Le chien ___ aboie est à moi.', 'qui', 'que|où|qu\'', 'qui', 'The dog that is barking is mine.', 'Der Hund, der bellt, gehört mir.'],
        ['La musique ___ elle écoute est nulle.', 'qu\'', 'qui|où|que', 'quv', 'The music she listens to is rubbish.', 'Die Musik, die sie hört, ist doof.'],
        ['Le café ___ on se retrouve est près de la gare.', 'où', 'qui|que|qu\'', 'ou', 'The café where we meet is near the station.', 'Das Café, wo wir uns treffen, ist nahe am Bahnhof.']
      ] },
    { id: 'comp', name: ['plus … que, le plus', 'Steigerung: plus … que, le plus'],
      rule: ['Comparative: plus / moins / aussi + adjective + que. Superlative: le / la / les plus + adjective. The adjective agrees with the noun. bon → meilleur (better), le meilleur (the best).',
        'Komparativ: plus / moins / aussi + Adjektiv + que. Superlativ: le / la / les plus + Adjektiv. Das Adjektiv wird angeglichen. bon → meilleur (besser), le meilleur (der beste).'],
      notes: { plus: ['more …: plus + adjective + que.', 'mehr / -er als: plus + Adjektiv + que.'], moins: ['less …: moins + adjective + que.', 'weniger: moins + Adjektiv + que.'],
        aussi: ['as … as: aussi + adjective + que.', 'so … wie: aussi + Adjektiv + que.'], que: ['"than" is que.', '„als“ heißt que.'],
        sup: ['Superlative: le / la / les plus + adjective, which agrees with the noun.', 'Superlativ: le / la / les plus + angeglichenes Adjektiv.'],
        meilleur: ['bon → meilleur, le meilleur (never plus bon).', 'bon → meilleur, le meilleur (nie plus bon).'], acc: ['The adjective agrees with the noun (+ e, + s).', 'Das Adjektiv wird angeglichen (+ e, + s).'] },
      items: [
        ['Paris est ___ grand que Lyon.', 'plus', 'le plus|plus de|meilleur', 'plus', 'Paris is bigger than Lyon.', 'Paris ist größer als Lyon.'],
        ['Ma sœur est plus grande ___ moi.', 'que', 'de|comme|qu\'', 'que', 'My sister is taller than me.', 'Meine Schwester ist größer als ich.'],
        ['Ce gâteau est ___ que l\'autre.', 'meilleur', 'plus bon|bonne|plus meilleur', 'meilleur', 'This cake is better than the other one.', 'Dieser Kuchen ist besser als der andere.'],
        ['Léa est ___ fille de la classe.', 'la plus grande', 'la plus grand|le plus grande|plus grande', 'sup', 'Léa is the tallest girl in the class.', 'Léa ist das größte Mädchen der Klasse.'],
        ['Le bus est ___ rapide que le train.', 'moins', 'moins de|le moins|plus de', 'moins', 'The bus is slower than the train.', 'Der Bus ist langsamer als der Zug.'],
        ['Tom est ___ grand que Paul : ils font 1,60 m tous les deux.', 'aussi', 'autant|si|même', 'aussi', 'Tom is as tall as Paul: they are both 1.60 m.', 'Tom ist so groß wie Paul: beide sind 1,60 m.'],
        ['C\'est ___ film de l\'année !', 'le meilleur', 'le plus bon|la meilleure|le mieux', 'meilleur', 'It\'s the best film of the year!', 'Das ist der beste Film des Jahres!'],
        ['Mes sœurs sont plus ___ que moi.', 'grandes', 'grand|grande|grands', 'acc', 'My sisters are taller than me.', 'Meine Schwestern sind größer als ich.'],
        ['Ces chaussures sont ___ chères du magasin.', 'les plus', 'le plus|plus|la plus', 'sup', 'These shoes are the most expensive in the shop.', 'Diese Schuhe sind die teuersten im Laden.']
      ] },
    { id: 'tout', name: ['tout, toute, tous, toutes', 'tout, toute, tous, toutes'],
      rule: ['tout agrees with its noun: tout le (masculine), toute la (feminine), tous les (masculine plural), toutes les (feminine plural). tous les jours = every day; toute la journée = all day.',
        'tout richtet sich nach dem Nomen: tout le (m), toute la (f), tous les (m Pl), toutes les (f Pl). tous les jours = jeden Tag; toute la journée = den ganzen Tag.'],
      notes: { m: ['Masculine singular: tout le.', 'Maskulin Singular: tout le.'], f: ['Feminine singular: toute la.', 'Feminin Singular: toute la.'],
        mpl: ['Masculine plural: tous les.', 'Maskulin Plural: tous les.'], fpl: ['Feminine plural: toutes les.', 'Feminin Plural: toutes les.'] },
      items: [
        ['Il a mangé ___ le gâteau.', 'tout', 'toute|tous|toutes', 'm', 'He ate the whole cake.', 'Er hat den ganzen Kuchen gegessen.'],
        ['Elle travaille ___ la journée.', 'toute', 'tout|tous|toutes', 'f', 'She works all day.', 'Sie arbeitet den ganzen Tag.'],
        ['___ les élèves sont là.', 'Tous', 'Tout|Toute|Toutes', 'mpl', 'All the pupils are here.', 'Alle Schüler sind da.'],
        ['J\'ai lu ___ les BD.', 'toutes', 'tous|tout|toute', 'fpl', 'I have read all the comics.', 'Ich habe alle Comics gelesen.'],
        ['Je vais à la piscine ___ les lundis.', 'tous', 'toutes|tout|toute', 'mpl', 'I go to the pool every Monday.', 'Ich gehe jeden Montag ins Schwimmbad.'],
        ['___ la famille est là.', 'Toute', 'Tout|Tous|Toutes', 'f', 'The whole family is here.', 'Die ganze Familie ist da.'],
        ['Il pleut ___ le temps.', 'tout', 'toute|tous|toutes', 'm', 'It rains all the time.', 'Es regnet die ganze Zeit.'],
        ['___ les filles de la classe chantent.', 'Toutes', 'Tous|Tout|Toute', 'fpl', 'All the girls in the class sing.', 'Alle Mädchen der Klasse singen.']
      ] },
    { id: 'coi', name: ['lui, leur · moi, toi', 'lui, leur · moi, toi'],
      rule: ['Indirect object pronouns (to whom?) with verbs like parler à, donner à, téléphoner à: lui (to him / her), leur (to them), me, te, nous, vous. Stressed pronouns moi, toi, lui, elle, nous, vous, eux, elles stand alone, after prepositions (avec moi) and after c\'est.',
        'Indirekte Objektpronomen (wem?) bei Verben wie parler à, donner à, téléphoner à: lui (ihm / ihr), leur (ihnen), me, te, nous, vous. Unverbundene Pronomen moi, toi, lui, elle, nous, vous, eux, elles stehen allein, nach Präpositionen (avec moi) und nach c\'est.'],
      notes: { lui: ['lui = to him or to her (à + one person).', 'lui = ihm oder ihr (à + eine Person).'], leur: ['leur = to them (à + several people). No -s!', 'leur = ihnen (à + mehrere Personen). Kein -s!'],
        menous: ['me, te, nous, vous work as direct and indirect objects.', 'me, te, nous, vous sind direkte und indirekte Objekte.'],
        tonique: ['After a preposition (avec, pour, chez …) and after c\'est: moi, toi, lui, elle, nous, vous, eux, elles.', 'Nach Präpositionen (avec, pour, chez …) und nach c\'est: moi, toi, lui, elle, nous, vous, eux, elles.'],
        seul: ['Alone or for emphasis: moi, toi … (Moi, j\'aime ça.)', 'Allein oder zur Betonung: moi, toi … (Moi, j\'aime ça.)'] },
      items: [
        ['Tu téléphones à ta mère ? – Oui, je ___ téléphone.', 'lui', 'la|leur|elle', 'lui', 'Are you calling your mother? – Yes, I\'m calling her.', 'Rufst du deine Mutter an? – Ja, ich rufe sie an.'],
        ['Tu parles à tes parents ? – Oui, je ___ parle.', 'leur', 'les|leurs|eux', 'leur', 'Do you talk to your parents? – Yes, I talk to them.', 'Sprichst du mit deinen Eltern? – Ja, ich spreche mit ihnen.'],
        ['J\'offre un livre à Paul. Je ___ offre un livre.', 'lui', 'le|leur|il', 'lui', 'I\'m giving Paul a book. I\'m giving him a book.', 'Ich schenke Paul ein Buch. Ich schenke ihm ein Buch.'],
        ['Tu viens avec ___ ?', 'moi', 'me|je|mon', 'tonique', 'Are you coming with me?', 'Kommst du mit mir?'],
        ['C\'est pour ___, Léa.', 'toi', 'te|tu|ton', 'tonique', 'It\'s for you, Léa.', 'Das ist für dich, Léa.'],
        ['Mes cousins ? Je vais chez ___ ce week-end.', 'eux', 'leur|ils|les', 'tonique', 'My cousins? I\'m going to their place this weekend.', 'Meine Cousins? Ich gehe dieses Wochenende zu ihnen.'],
        ['___, j\'adore le chocolat !', 'Moi', 'Me|Je|Mon', 'seul', 'Me, I love chocolate!', 'Ich liebe Schokolade!'],
        ['Le prof ___ explique la règle. (à nous)', 'nous', 'leur|lui|nos', 'menous', 'The teacher explains the rule to us.', 'Der Lehrer erklärt uns die Regel.'],
        ['Qui a fait ça ? – C\'est ___ !', 'lui', 'il|le|leur', 'tonique', 'Who did that? – He did!', 'Wer war das? – Er!'],
        ['Les filles ? Je ___ écris une carte.', 'leur', 'les|leurs|elles', 'leur', 'The girls? I\'m writing them a card.', 'Die Mädchen? Ich schreibe ihnen eine Karte.']
      ] },
    { id: 'imppron', name: ['Imperative with pronouns', 'Imperativ mit Pronomen'],
      rule: ['In a positive imperative the pronoun comes after the verb with a hyphen, and me / te become moi / toi (Aide-moi !). In a negative imperative it stays before the verb (Ne me regarde pas !). être: sois, soyons, soyez; avoir: aie, ayons, ayez.',
        'Im bejahten Imperativ steht das Pronomen mit Bindestrich nach dem Verb, me / te werden zu moi / toi (Aide-moi !). Im verneinten Imperativ bleibt es vor dem Verb (Ne me regarde pas !). être: sois, soyons, soyez; avoir: aie, ayons, ayez.'],
      notes: { pos: ['Positive imperative: verb + hyphen + pronoun. aider takes a direct object: aide-le.', 'Bejahter Imperativ: Verb + Bindestrich + Pronomen. aider hat ein direktes Objekt: aide-le.'],
        moi: ['After the verb, me becomes moi and te becomes toi.', 'Nach dem Verb wird me zu moi und te zu toi.'],
        neg: ['Negative imperative: ne + pronoun + verb + pas.', 'Verneinter Imperativ: ne + Pronomen + Verb + pas.'],
        etre: ['Imperative of être: sois, soyons, soyez.', 'Imperativ von être: sois, soyons, soyez.'], avoir: ['Imperative of avoir: aie, ayons, ayez.', 'Imperativ von avoir: aie, ayons, ayez.'] },
      items: [
        ['Le pain ? ___ !', 'Prends-le', 'Le prends|Prends-lui|Prends le', 'pos', 'The bread? Take it!', 'Das Brot? Nimm es!'],
        ['Tu as un problème ? ___ !', 'Appelle-moi', 'Appelle-me|Me appelle|Appelle-je', 'moi', 'Do you have a problem? Call me!', 'Hast du ein Problem? Ruf mich an!'],
        ['Ne ___ pas, s\'il te plaît !', 'me regarde', 'regarde-moi|moi regarde|regarde me', 'neg', 'Don\'t look at me, please!', 'Schau mich bitte nicht an!'],
        ['Les enfants, ___ sages !', 'soyez', 'êtes|sois|soyons', 'etre', 'Children, be good!', 'Kinder, seid brav!'],
        ['Léo, n\'___ pas peur !', 'aie', 'as|ai|avoir', 'avoir', 'Léo, don\'t be afraid!', 'Léo, hab keine Angst!'],
        ['Tes parents attendent. ___ !', 'Téléphone-leur', 'Téléphone-les|Leur téléphone|Téléphone-eux', 'pos', 'Your parents are waiting. Call them!', 'Deine Eltern warten. Ruf sie an!'],
        ['Ce film est nul. Ne ___ regarde pas !', 'le', 'lui|la|les', 'neg', 'This film is rubbish. Don\'t watch it!', 'Der Film ist doof. Schau ihn nicht an!'],
        ['Tom, ___ patient !', 'sois', 'es|soyez|être', 'etre', 'Tom, be patient!', 'Tom, sei geduldig!'],
        ['Ton frère est triste. ___ !', 'Aide-le', 'Le aide|Aide-lui|Aide le', 'pos', 'Your brother is sad. Help him!', 'Dein Bruder ist traurig. Hilf ihm!']
      ] },
    { id: 'disc', name: ['Reported speech', 'Indirekte Rede'],
      rule: ['Reported statements: dire que (Il dit qu\'il est malade). Reported yes/no questions: demander si (s\' before il / ils). Questions with a question word keep it (Il demande où tu habites); qu\'est-ce que becomes ce que. Pronouns change: je → il / elle.',
        'Indirekte Aussage: dire que (Il dit qu\'il est malade). Indirekte Ja/Nein-Frage: demander si (vor il / ils: s\'). Fragen mit Fragewort behalten es (Il demande où tu habites); qu\'est-ce que wird zu ce que. Pronomen ändern sich: je → il / elle.'],
      notes: { que: ['Reported statement: dire que (qu\' before a vowel).', 'Indirekte Aussage: dire que (vor Vokal qu\').'], si: ['Reported yes/no question: si.', 'Indirekte Ja/Nein-Frage: si (= ob).'],
        siil: ['si becomes s\' before il and ils (but not before elle).', 'si wird vor il und ils zu s\' (nicht vor elle).'],
        ceque: ['qu\'est-ce que becomes ce que in reported speech.', 'qu\'est-ce que wird in der indirekten Rede zu ce que.'],
        qw: ['Question words (où, quand, pourquoi …) stay.', 'Fragewörter (où, quand, pourquoi …) bleiben.'], pron: ['The pronoun changes to the person you talk about: je → il / elle.', 'Das Pronomen passt sich an: je → il / elle.'] },
      items: [
        ['Marie dit ___ elle est fatiguée.', 'qu\'', 'que|si|ce que', 'que', 'Marie says that she is tired.', 'Marie sagt, dass sie müde ist.'],
        ['Il demande ___ tu viens demain.', 'si', 'que|ce que|s\'', 'si', 'He asks if you are coming tomorrow.', 'Er fragt, ob du morgen kommst.'],
        ['Elle demande ___ il a faim.', 's\'', 'si|qu\'|ce qu\'', 'siil', 'She asks if he is hungry.', 'Sie fragt, ob er Hunger hat.'],
        ['« Qu\'est-ce que tu fais ? » → Il demande ___ tu fais.', 'ce que', 'qu\'est-ce que|que|si', 'ceque', '"What are you doing?" → He asks what you are doing.', '„Was machst du?“ → Er fragt, was du machst.'],
        ['« Où est la gare ? » → Elle demande ___ est la gare.', 'où', 'si|que|ce que', 'qw', '"Where is the station?" → She asks where the station is.', '„Wo ist der Bahnhof?“ → Sie fragt, wo der Bahnhof ist.'],
        ['Tom : « Je suis malade. » → Tom dit qu\'___ est malade.', 'il', 'je|tu|elle', 'pron', 'Tom: "I am ill." → Tom says that he is ill.', 'Tom: „Ich bin krank.“ → Tom sagt, dass er krank ist.'],
        ['Le prof dit ___ le test est facile.', 'que', 'si|ce que|qu\'', 'que', 'The teacher says that the test is easy.', 'Der Lehrer sagt, dass der Test leicht ist.'],
        ['Je te demande ___ tu aimes le foot.', 'si', 'que|ce que|s\'', 'si', 'I\'m asking you if you like football.', 'Ich frage dich, ob du Fußball magst.'],
        ['« Quand est-ce que tu pars ? » → Il veut savoir ___ tu pars.', 'quand', 'si|ce que|que', 'qw', '"When are you leaving?" → He wants to know when you are leaving.', '„Wann fährst du?“ → Er will wissen, wann du fährst.']
      ] },
    { id: 'pc', name: ['Passé composé', 'Passé composé'],
      rule: ['Passé composé = avoir or être in the present + past participle. Most verbs use avoir. Verbs of movement like aller, venir, partir, arriver, rester, tomber, naître, mourir and all reflexive verbs use être, and then the participle agrees with the subject (elle est allée). Participles: -er → -é, -ir → -i, -re → -u.',
        'Passé composé = avoir oder être im Präsens + Partizip Perfekt. Meist mit avoir. Verben der Bewegung wie aller, venir, partir, arriver, rester, tomber, naître, mourir und alle reflexiven Verben mit être; dann wird das Partizip an das Subjekt angeglichen (elle est allée). Partizipien: -er → -é, -ir → -i, -re → -u.'],
      notes: { avoir: ['Most verbs: avoir + participle.', 'Die meisten Verben: avoir + Partizip.'], etre: ['Verbs of movement (aller, venir, partir, arriver, tomber …): être + participle.', 'Verben der Bewegung (aller, venir, partir, arriver, tomber …): être + Partizip.'],
        acc: ['With être the participle agrees with the subject: + e (feminine), + s (plural).', 'Mit être wird das Partizip an das Subjekt angeglichen: + e (feminin), + s (Plural).'],
        pp: ['Past participle: -er → -é, -ir → -i, -re → -u.', 'Partizip: -er → -é, -ir → -i, -re → -u.'],
        irr: ['Irregular participle, learn it by heart: fait, pris, vu, eu, été, mis, dit, écrit, lu, bu, pu, voulu, su, venu.', 'Unregelmäßiges Partizip, auswendig lernen: fait, pris, vu, eu, été, mis, dit, écrit, lu, bu, pu, voulu, su, venu.'],
        neg: ['Negative: ne + avoir / être + pas + participle.', 'Verneinung: ne + avoir / être + pas + Partizip.'] },
      items: [
        ['Hier, j\'___ mangé une pizza.', 'ai', 'suis|as|est', 'avoir', 'Yesterday I ate a pizza.', 'Gestern habe ich eine Pizza gegessen.'],
        ['Nous ___ allés au cinéma.', 'sommes', 'avons|sont|êtes', 'etre', 'We went to the cinema.', 'Wir sind ins Kino gegangen.'],
        ['Léa est ___ à huit heures.', 'partie', 'parti|partis|parties', 'acc', 'Léa left at eight.', 'Léa ist um acht losgegangen.'],
        ['Tu as ___ la réponse ?', 'entendu', 'entendi|entendé|entendre', 'pp', 'Did you hear the answer?', 'Hast du die Antwort gehört?'],
        ['Ils ont ___ leurs devoirs.', 'fini', 'finé|finu|finir', 'pp', 'They finished their homework.', 'Sie haben ihre Hausaufgaben fertig gemacht.'],
        ['J\'ai ___ un film génial.', 'vu', 'voi|voyé|vois', 'irr', 'I saw a great film.', 'Ich habe einen tollen Film gesehen.'],
        ['Elle a ___ des photos.', 'pris', 'prendu|prit|prendé', 'irr', 'She took photos.', 'Sie hat Fotos gemacht.'],
        ['Mes amies sont ___ hier.', 'venues', 'venu|venus|venue', 'acc', 'My (girl)friends came yesterday.', 'Meine Freundinnen sind gestern gekommen.'],
        ['Je ___ suis pas resté à la maison.', 'ne', 'n\'|pas|ai', 'neg', 'I didn\'t stay at home.', 'Ich bin nicht zu Hause geblieben.'],
        ['Il ___ tombé dans la rue.', 'est', 'a|ai|sont', 'etre', 'He fell over in the street.', 'Er ist auf der Straße hingefallen.'],
        ['Vous avez ___ vos devoirs ?', 'fait', 'faites|faisé|fais', 'irr', 'Did you do your homework?', 'Habt ihr eure Hausaufgaben gemacht?']
      ] },
    { id: 'impf', name: ['Imparfait or passé composé', 'Imparfait oder Passé composé'],
      rule: ['Imparfait: descriptions, background and habits in the past (Il faisait beau. Le samedi, je jouais au foot.). Form: nous stem of the present + -ais, -ais, -ait, -ions, -iez, -aient (être: ét-). Passé composé: single, completed actions, the events of a story (Soudain, le téléphone a sonné.).',
        'Imparfait: Beschreibungen, Hintergrund und Gewohnheiten in der Vergangenheit (Il faisait beau. Le samedi, je jouais au foot.). Bildung: Stamm der nous-Form + -ais, -ais, -ait, -ions, -iez, -aient (être: ét-). Passé composé: einmalige, abgeschlossene Handlungen, die Ereignisse (Soudain, le téléphone a sonné.).'],
      notes: { desc: ['Description or background (weather, feelings, what was going on): imparfait.', 'Beschreibung oder Hintergrund (Wetter, Gefühle, was gerade war): Imparfait.'],
        hab: ['A habit in the past (every Saturday, often, before): imparfait.', 'Gewohnheit in der Vergangenheit (jeden Samstag, oft, früher): Imparfait.'],
        event: ['A single, completed action, often with soudain, un jour, hier: passé composé.', 'Einmalige, abgeschlossene Handlung, oft mit soudain, un jour, hier: Passé composé.'],
        form: ['Imparfait = nous stem + -ais, -ais, -ait, -ions, -iez, -aient.', 'Imparfait = Stamm der nous-Form + -ais, -ais, -ait, -ions, -iez, -aient.'],
        etre: ['Imparfait of être: j\'étais, tu étais, il était, nous étions, vous étiez, ils étaient.', 'Imparfait von être: j\'étais, tu étais, il était, nous étions, vous étiez, ils étaient.'] },
      items: [
        ['Quand j\'étais petit, je ___ au foot tous les samedis.', 'jouais', 'ai joué|jouerai|joue', 'hab', 'When I was little I played football every Saturday.', 'Als ich klein war, habe ich jeden Samstag Fußball gespielt.'],
        ['Il ___ beau et les oiseaux chantaient.', 'faisait', 'a fait|fait|fera', 'desc', 'The weather was nice and the birds were singing.', 'Das Wetter war schön und die Vögel sangen.'],
        ['Je regardais la télé quand le téléphone ___.', 'a sonné', 'sonnait|sonne|sonnera', 'event', 'I was watching TV when the phone rang.', 'Ich sah fern, als das Telefon klingelte.'],
        ['Hier, nous ___ au musée.', 'sommes allés', 'allions|allons|irons', 'event', 'Yesterday we went to the museum.', 'Gestern sind wir ins Museum gegangen.'],
        ['Elle ___ fatiguée, alors elle est rentrée.', 'était', 'a été|est|sera', 'desc', 'She was tired, so she went home.', 'Sie war müde, also ist sie nach Hause gegangen.'],
        ['Soudain, Max ___ un bruit.', 'a entendu', 'entendait|entend|entendra', 'event', 'Suddenly Max heard a noise.', 'Plötzlich hörte Max ein Geräusch.'],
        ['Avant, nous ___ à Munich.', 'habitions', 'avons habité|habitons|habiterons', 'hab', 'We used to live in Munich.', 'Früher wohnten wir in München.'],
        ['Tu ___ quel âge en 2020 ?', 'avais', 'avait|avez|avions', 'form', 'How old were you in 2020?', 'Wie alt warst du 2020?'],
        ['Nous ___ très contents.', 'étions', 'étaient|étiez|étais', 'etre', 'We were very happy.', 'Wir waren sehr froh.'],
        ['Il pleuvait quand nous ___ de la maison.', 'sommes sortis', 'sortions|sortons|sortirons', 'event', 'It was raining when we left the house.', 'Es regnete, als wir aus dem Haus gingen.']
      ] },
    { id: 'refl', name: ['Reflexive verbs', 'Reflexive Verben'],
      rule: ['Reflexive verbs have a pronoun that matches the subject: je me, tu te, il / elle se, nous nous, vous vous, ils / elles se (m\', t\', s\' before a vowel). Negative: Je ne me lève pas.',
        'Reflexive Verben haben ein Pronomen passend zum Subjekt: je me, tu te, il / elle se, nous nous, vous vous, ils / elles se (vor Vokal m\', t\', s\'). Verneinung: Je ne me lève pas.'],
      notes: { pron: ['The reflexive pronoun matches the subject.', 'Das Reflexivpronomen passt zum Subjekt.'], v: ['Before a vowel: m\', t\', s\'.', 'Vor Vokal: m\', t\', s\'.'],
        inf: ['With an infinitive the pronoun still matches the subject: Je vais me coucher.', 'Beim Infinitiv passt das Pronomen trotzdem zum Subjekt: Je vais me coucher.'] },
      items: [
        ['Je ___ lève à sept heures.', 'me', 'se|te|moi', 'pron', 'I get up at seven.', 'Ich stehe um sieben auf.'],
        ['Tu ___ couches tard.', 'te', 'se|me|toi', 'pron', 'You go to bed late.', 'Du gehst spät ins Bett.'],
        ['Nous ___ promenons dans le parc.', 'nous', 'se|vous|nos', 'pron', 'We go for a walk in the park.', 'Wir gehen im Park spazieren.'],
        ['Elle ___ appelle Chloé.', 's\'', 'se|m\'|t\'', 'v', 'Her name is Chloé.', 'Sie heißt Chloé.'],
        ['Vous ___ amusez bien ?', 'vous', 'se|nous|vos', 'pron', 'Are you having fun?', 'Habt ihr Spaß?'],
        ['Ils ___ disputent souvent.', 'se', 's\'|leur|eux', 'pron', 'They often argue.', 'Sie streiten sich oft.'],
        ['Je ne ___ ennuie jamais.', 'm\'', 'me|se|moi', 'v', 'I\'m never bored.', 'Mir ist nie langweilig.'],
        ['Demain, je vais ___ reposer.', 'me', 'se|moi|te', 'inf', 'Tomorrow I\'m going to rest.', 'Morgen ruhe ich mich aus.'],
        ['Le matin, mon frère ___ douche.', 'se', 's\'|lui|me', 'pron', 'In the morning my brother has a shower.', 'Morgens duscht mein Bruder.']
      ] },
    { id: 'pays', name: ['Countries and cities', 'Länder und Städte'],
      rule: ['Cities: à (à Paris), from: de (de Paris). Feminine countries (most end in -e) and countries starting with a vowel: en (en France, en Iran); masculine countries: au (au Canada); plural countries: aux (aux États-Unis). From: de / d\' (feminine), du (masculine), des (plural).',
        'Städte: à (à Paris), aus: de (de Paris). Feminine Länder (meist auf -e) und Länder mit Vokal: en (en France, en Iran); maskuline Länder: au (au Canada); Länder im Plural: aux (aux États-Unis). Herkunft: de / d\' (feminin), du (maskulin), des (Plural).'],
      notes: { ville: ['Cities: à (à Paris, à Munich).', 'Städte: à (à Paris, à Munich).'], pf: ['Feminine countries and countries starting with a vowel: en (en France, en Allemagne).', 'Feminine Länder und Länder mit Vokal am Anfang: en (en France, en Allemagne).'],
        pm: ['Masculine countries: au (au Canada, au Portugal).', 'Maskuline Länder: au (au Canada, au Portugal).'], pl: ['Countries in the plural: aux (aux États-Unis).', 'Länder im Plural: aux (aux États-Unis).'],
        de: ['From a feminine country: de / d\' (d\'Italie); from a masculine one: du (du Japon).', 'Aus einem femininen Land: de / d\' (d\'Italie); aus einem maskulinen: du (du Japon).'] },
      items: [
        ['J\'habite ___ Munich.', 'à', 'en|au|aux', 'ville', 'I live in Munich.', 'Ich wohne in München.'],
        ['Nous passons les vacances ___ France.', 'en', 'au|à|aux', 'pf', 'We spend the holidays in France.', 'Wir verbringen die Ferien in Frankreich.'],
        ['Mon oncle habite ___ Canada.', 'au', 'en|à|aux', 'pm', 'My uncle lives in Canada.', 'Mein Onkel wohnt in Kanada.'],
        ['Elle travaille ___ Allemagne.', 'en', 'au|à|aux', 'pf', 'She works in Germany.', 'Sie arbeitet in Deutschland.'],
        ['Mon cousin habite ___ États-Unis.', 'aux', 'au|en|à', 'pl', 'My cousin lives in the United States.', 'Mein Cousin wohnt in den USA.'],
        ['Elle vient ___ Italie.', 'd\'', 'de|du|en', 'de', 'She comes from Italy.', 'Sie kommt aus Italien.'],
        ['Il revient ___ Japon.', 'du', 'de|d\'|au', 'de', 'He is coming back from Japan.', 'Er kommt aus Japan zurück.'],
        ['Nous allons ___ Espagne cet été.', 'en', 'au|à|aux', 'pf', 'We are going to Spain this summer.', 'Diesen Sommer fahren wir nach Spanien.'],
        ['Ils partent ___ Portugal.', 'au', 'en|à|aux', 'pm', 'They are leaving for Portugal.', 'Sie fahren nach Portugal.'],
        ['Je suis né ___ Berlin.', 'à', 'en|au|de', 'ville', 'I was born in Berlin.', 'Ich bin in Berlin geboren.']
      ] },
    { id: 'adv', name: ['Adverbs in -ment', 'Adverbien auf -ment'],
      rule: ['Adverbs describe a verb. Most are the feminine adjective + -ment (lente → lentement). -ent → -emment, -ant → -amment (prudent → prudemment, courant → couramment). After a vowel: masculine + -ment (vrai → vraiment). bon → bien, comparative mieux.',
        'Adverbien beschreiben ein Verb. Meist feminines Adjektiv + -ment (lente → lentement). -ent → -emment, -ant → -amment (prudent → prudemment, courant → couramment). Nach Vokal: maskuline Form + -ment (vrai → vraiment). bon → bien, Komparativ mieux.'],
      notes: { fem: ['Feminine adjective + -ment.', 'Feminines Adjektiv + -ment.'], ent: ['-ent → -emment, -ant → -amment.', '-ent → -emment, -ant → -amment.'],
        voy: ['Adjective ending in a vowel: masculine + -ment (vraiment, poliment).', 'Adjektiv auf Vokal: maskuline Form + -ment (vraiment, poliment).'],
        adj: ['After être, and to describe a noun, use the adjective, not the adverb.', 'Nach être und beim Nomen steht das Adjektiv, nicht das Adverb.'],
        bien: ['bon → bien, comparative mieux: the adverb says how someone does something.', 'bon → bien, Komparativ mieux: Das Adverb sagt, wie jemand etwas tut.'] },
      items: [
        ['Il parle ___.', 'lentement', 'lent|lentment|lente', 'fem', 'He speaks slowly.', 'Er spricht langsam.'],
        ['Elle parle ___ anglais.', 'couramment', 'courantment|courant|courammant', 'ent', 'She speaks English fluently.', 'Sie spricht fließend Englisch.'],
        ['Conduis ___ !', 'prudemment', 'prudentement|prudent|prudamment', 'ent', 'Drive carefully!', 'Fahr vorsichtig!'],
        ['C\'est ___ génial !', 'vraiment', 'vraiement|vrai|vraiemment', 'voy', 'It\'s really great!', 'Das ist wirklich toll!'],
        ['Ma sœur chante très ___.', 'bien', 'bon|bonne|bonnement', 'bien', 'My sister sings very well.', 'Meine Schwester singt sehr gut.'],
        ['Ce gâteau est très ___.', 'bon', 'bien|bonnement|mieux', 'adj', 'This cake is very good.', 'Dieser Kuchen ist sehr gut.'],
        ['Il joue ___ que moi.', 'mieux', 'meilleur|plus bien|plus bon', 'bien', 'He plays better than me.', 'Er spielt besser als ich.'],
        ['Elle a répondu ___.', 'poliment', 'polie|polimment|poliement', 'voy', 'She answered politely.', 'Sie hat höflich geantwortet.'],
        ['Les élèves travaillent ___.', 'sérieusement', 'sérieuxment|sérieux|sérieusemment', 'fem', 'The pupils work seriously.', 'Die Schüler arbeiten ernsthaft.'],
        ['___, il est arrivé.', 'Finalement', 'Finale|Finalment|Finalemment', 'fem', 'In the end he arrived.', 'Schließlich ist er angekommen.']
      ] },
    { id: 'negpers', name: ['personne, rien', 'personne, rien'],
      rule: ['ne … personne = nobody (Je ne vois personne), ne … rien = nothing (Je ne fais rien). As the subject: Personne ne … / Rien ne … (Personne ne vient.). In the passé composé: Je n\'ai rien vu, but Je n\'ai vu personne. Never add pas.',
        'ne … personne = niemand (Je ne vois personne), ne … rien = nichts (Je ne fais rien). Als Subjekt: Personne ne … / Rien ne … (Personne ne vient.). Im Passé composé: Je n\'ai rien vu, aber Je n\'ai vu personne. Nie zusätzlich pas.'],
      notes: { personne: ['ne … personne = nobody.', 'ne … personne = niemand.'], rien: ['ne … rien = nothing.', 'ne … rien = nichts.'],
        sujet: ['As the subject: Personne ne / Rien ne + verb, without pas.', 'Als Subjekt: Personne ne / Rien ne + Verb, ohne pas.'],
        pc: ['Passé composé: rien comes before the participle (Je n\'ai rien vu), personne after it (Je n\'ai vu personne).', 'Passé composé: rien steht vor dem Partizip (Je n\'ai rien vu), personne danach (Je n\'ai vu personne).'],
        plus: ['ne … plus = no longer.', 'ne … plus = nicht mehr.'], jamais: ['ne … jamais = never.', 'ne … jamais = nie.'] },
      items: [
        ['Je ne connais ___ ici.', 'personne', 'pas|non|aucun', 'personne', 'I don\'t know anybody here.', 'Ich kenne hier niemanden.'],
        ['___ ne répond.', 'Personne', 'Pas|Non|Jamais', 'sujet', 'Nobody answers.', 'Niemand antwortet.'],
        ['___ ne marche aujourd\'hui !', 'Rien', 'Pas|Non|Jamais', 'sujet', 'Nothing works today!', 'Heute funktioniert nichts!'],
        ['Il n\'a ___ mangé.', 'rien', 'personne|pas de|non', 'pc', 'He hasn\'t eaten anything.', 'Er hat nichts gegessen.'],
        ['Je n\'ai vu ___.', 'personne', 'rien|pas|aucun', 'pc', 'I didn\'t see anybody.', 'Ich habe niemanden gesehen.'],
        ['Personne ___ est venu.', 'n\'', 'ne|pas|n\'a', 'sujet', 'Nobody came.', 'Niemand ist gekommen.'],
        ['Elle n\'habite ___ ici, elle a déménagé.', 'plus', 'rien|personne|non', 'plus', 'She doesn\'t live here any more; she has moved.', 'Sie wohnt nicht mehr hier, sie ist umgezogen.'],
        ['Tu ne dis ___ ?', 'rien', 'personne|non|aucun', 'rien', 'Aren\'t you saying anything?', 'Sagst du nichts?'],
        ['Mon père ne boit ___ de café.', 'jamais', 'rien|personne|non', 'jamais', 'My father never drinks coffee.', 'Mein Vater trinkt nie Kaffee.']
      ] },
    { id: 'relief', name: ['C\'est … qui / que', 'Hervorhebung: c\'est … qui / que'],
      rule: ['Mise en relief stresses one part of the sentence: c\'est … qui for the subject (C\'est Paul qui a gagné), c\'est … que for other parts (C\'est à Paris que j\'habite). With pronouns: moi, toi, lui, elle … (C\'est moi qui …). Plural: Ce sont … qui / que.',
        'Die Mise en relief hebt einen Satzteil hervor: c\'est … qui für das Subjekt (C\'est Paul qui a gagné), c\'est … que für andere Satzteile (C\'est à Paris que j\'habite). Bei Pronomen: moi, toi, lui, elle … (C\'est moi qui …). Plural: Ce sont … qui / que.'],
      notes: { qui: ['The stressed part is the subject: c\'est … qui.', 'Hervorgehoben wird das Subjekt: c\'est … qui.'],
        que: ['The stressed part is an object, a place or a time: c\'est … que.', 'Hervorgehoben wird ein Objekt, ein Ort oder eine Zeit: c\'est … que.'],
        ton: ['Pronouns after c\'est / ce sont: moi, toi, lui, elle, nous, vous, eux, elles.', 'Pronomen nach c\'est / ce sont: moi, toi, lui, elle, nous, vous, eux, elles.'],
        verb: ['After c\'est moi qui / toi qui the verb matches moi / toi: c\'est toi qui es …', 'Nach c\'est moi qui / toi qui richtet sich das Verb nach moi / toi: c\'est toi qui es …'] },
      items: [
        ['C\'est Paul ___ a gagné le match.', 'qui', 'que|qu\'|où', 'qui', 'It was Paul who won the match.', 'Paul war es, der das Spiel gewonnen hat.'],
        ['C\'est à Lyon ___ j\'ai grandi.', 'que', 'qui|où|dont', 'que', 'It is in Lyon that I grew up.', 'In Lyon bin ich aufgewachsen.'],
        ['C\'est ___ qui ai raison !', 'moi', 'je|me|mon', 'ton', 'I\'m the one who is right!', 'Ich bin es, der recht hat!'],
        ['C\'est cette chanson ___ je préfère.', 'que', 'qui|où|quoi', 'que', 'This is the song I like best.', 'Dieses Lied mag ich am liebsten.'],
        ['C\'est toi qui ___ en retard !', 'es', 'est|suis|êtes', 'verb', 'You\'re the one who\'s late!', 'Du bist es, der zu spät ist!'],
        ['Ce sont mes parents ___ ont choisi.', 'qui', 'que|qu\'|dont', 'qui', 'It was my parents who chose.', 'Meine Eltern haben das ausgesucht.'],
        ['C\'est demain ___ nous partons.', 'que', 'qui|où|quand', 'que', 'It is tomorrow that we are leaving.', 'Morgen fahren wir los.'],
        ['Ce sont ___ qui ont gagné.', 'eux', 'ils|leur|les', 'ton', 'They are the ones who won.', 'Sie haben gewonnen.']
      ] },
    { id: 'inv', name: ['Inversion, lequel, qu\'est-ce qui', 'Inversionsfrage, lequel, qu\'est-ce qui'],
      rule: ['Inversion question: verb-hyphen-subject pronoun (Parles-tu ?, Où vas-tu ?), with -t- between two vowels (A-t-il ?). lequel / laquelle / lesquels / lesquelles = which one(s). Qu\'est-ce qui asks about a thing as the subject (Qu\'est-ce qui se passe ?), qu\'est-ce que about a thing as the object, qui est-ce que about a person as the object.',
        'Inversionsfrage: Verb-Bindestrich-Subjektpronomen (Parles-tu ?, Où vas-tu ?), zwischen zwei Vokalen -t- (A-t-il ?). lequel / laquelle / lesquels / lesquelles = welche/r/s. Qu\'est-ce qui fragt nach einer Sache als Subjekt (Qu\'est-ce qui se passe ?), qu\'est-ce que nach einer Sache als Objekt, qui est-ce que nach einer Person als Objekt.'],
      notes: { inv: ['Inversion: verb + hyphen + subject pronoun.', 'Inversion: Verb + Bindestrich + Subjektpronomen.'], t: ['Between two vowels add -t-: a-t-il, arrive-t-elle.', 'Zwischen zwei Vokalen steht -t-: a-t-il, arrive-t-elle.'],
        lequel: ['lequel (m), laquelle (f), lesquels (m pl), lesquelles (f pl) = which one(s).', 'lequel (m), laquelle (f), lesquels (m Pl), lesquelles (f Pl) = welche/r/s.'],
        qqui: ['Qu\'est-ce qui = what, as the subject: a verb follows.', 'Qu\'est-ce qui = was, als Subjekt: danach folgt das Verb.'],
        qque: ['Qu\'est-ce que = what, as the object: a subject follows.', 'Qu\'est-ce que = was, als Objekt: danach folgt ein Subjekt.'],
        quiq: ['Qui est-ce que = whom, as the object: a subject follows.', 'Qui est-ce que = wen, als Objekt: danach folgt ein Subjekt.'] },
      items: [
        ['___ au collège à pied ?', 'Vas-tu', 'Va-tu|Tu-vas|Vas tu', 'inv', 'Do you walk to school?', 'Gehst du zu Fuß zur Schule?'],
        ['___ un frère ?', 'A-t-il', 'A-il|Il-a|At-il', 't', 'Does he have a brother?', 'Hat er einen Bruder?'],
        ['Où ___ ?', 'habitez-vous', 'habite-vous|habitez vous|vous-habitez', 'inv', 'Where do you live?', 'Wo wohnen Sie?'],
        ['Quand ___ ?', 'arrive-t-elle', 'arrive-elle|arrive t elle|elle-arrive', 't', 'When is she arriving?', 'Wann kommt sie an?'],
        ['Il y a deux pulls. ___ préfères-tu ?', 'Lequel', 'Laquelle|Lesquels|Lesquelles', 'lequel', 'There are two pullovers. Which one do you prefer?', 'Es gibt zwei Pullis. Welchen magst du lieber?'],
        ['Voici des chaussures. ___ veux-tu ?', 'Lesquelles', 'Lesquels|Laquelle|Lequel', 'lequel', 'Here are some shoes. Which ones do you want?', 'Hier sind Schuhe. Welche willst du?'],
        ['___ se passe ?', 'Qu\'est-ce qui', 'Qu\'est-ce que|Qui est-ce que|Quoi', 'qqui', 'What is happening?', 'Was ist los?'],
        ['___ tu fais demain ?', 'Qu\'est-ce que', 'Qu\'est-ce qui|Qui est-ce qui|Quoi', 'qque', 'What are you doing tomorrow?', 'Was machst du morgen?'],
        ['___ tu invites à ta fête ?', 'Qui est-ce que', 'Qu\'est-ce qui|Qui est-ce qui|Quoi', 'quiq', 'Who are you inviting to your party?', 'Wen lädst du zu deiner Party ein?'],
        ['Tu as deux sœurs ? ___ est la plus âgée ?', 'Laquelle', 'Lequel|Lesquelles|Lesquels', 'lequel', 'You have two sisters? Which one is older?', 'Du hast zwei Schwestern? Welche ist älter?']
      ] },
    { id: 'pqp', name: ['Plus-que-parfait', 'Plus-que-parfait'],
      rule: ['Plus-que-parfait = avoir or être in the imparfait + past participle (j\'avais mangé, elle était partie). It shows that something happened before another past action (Quand je suis arrivé, le film avait déjà commencé.).',
        'Plus-que-parfait = avoir oder être im Imparfait + Partizip (j\'avais mangé, elle était partie). Es zeigt, dass etwas vor einer anderen Handlung in der Vergangenheit geschah (Quand je suis arrivé, le film avait déjà commencé.).'],
      notes: { avoir: ['With avoir: avais, avais, avait, avions, aviez, avaient + participle.', 'Mit avoir: avais, avais, avait, avions, aviez, avaient + Partizip.'],
        etre: ['Verbs with être: étais, était … + participle, which agrees with the subject.', 'Verben mit être: étais, était … + Partizip, das angeglichen wird.'],
        before: ['The action that happened earlier: plus-que-parfait.', 'Die frühere Handlung: Plus-que-parfait.'] },
      items: [
        ['Quand je suis arrivé, le film ___ déjà commencé.', 'avait', 'a|avais|était', 'before', 'When I arrived, the film had already started.', 'Als ich ankam, hatte der Film schon angefangen.'],
        ['Elle ___ partie avant moi.', 'était', 'avait|est|étais', 'etre', 'She had left before me.', 'Sie war vor mir gegangen.'],
        ['Nous ___ fini nos devoirs avant le dîner.', 'avions', 'avons|aviez|étions', 'avoir', 'We had finished our homework before dinner.', 'Wir hatten unsere Hausaufgaben vor dem Abendessen gemacht.'],
        ['Il avait ___ son portable à la maison.', 'oublié', 'oublier|oubliait|oublie', 'avoir', 'He had left his mobile at home.', 'Er hatte sein Handy zu Hause vergessen.'],
        ['Mes amis ___ déjà mangé.', 'avaient', 'avait|ont|étaient', 'avoir', 'My friends had already eaten.', 'Meine Freunde hatten schon gegessen.'],
        ['J\'étais fatigué parce que j\'___ mal dormi.', 'avais', 'ai|étais|avait', 'before', 'I was tired because I had slept badly.', 'Ich war müde, weil ich schlecht geschlafen hatte.'],
        ['Les filles étaient ___ au cinéma.', 'allées', 'allé|allés|allée', 'etre', 'The girls had gone to the cinema.', 'Die Mädchen waren ins Kino gegangen.'],
        ['Tu ___ déjà vu ce film ?', 'avais', 'avait|étais|aviez', 'avoir', 'Had you seen this film before?', 'Hattest du diesen Film schon gesehen?']
      ] },
    { id: 'reflpc', name: ['Reflexive verbs: passé composé', 'Reflexive Verben im Passé composé'],
      rule: ['Reflexive verbs form the passé composé with être: je me suis levé(e), elle s\'est levée, nous nous sommes levé(e)s. The participle agrees with the subject. Negative: Je ne me suis pas levé.',
        'Reflexive Verben bilden das Passé composé mit être: je me suis levé(e), elle s\'est levée, nous nous sommes levé(e)s. Das Partizip wird an das Subjekt angeglichen. Verneinung: Je ne me suis pas levé.'],
      notes: { etre: ['Reflexive verbs: always être in the passé composé.', 'Reflexive Verben: im Passé composé immer être.'],
        acc: ['The participle agrees with the subject (+ e, + s).', 'Das Partizip wird an das Subjekt angeglichen (+ e, + s).'],
        pron: ['The reflexive pronoun comes before être (m\', t\', s\' before a vowel).', 'Das Reflexivpronomen steht vor être (vor Vokal m\', t\', s\').'],
        neg: ['Negative: ne + pronoun + être + pas + participle.', 'Verneinung: ne + Pronomen + être + pas + Partizip.'] },
      items: [
        ['Ce matin, je me ___ levé tôt.', 'suis', 'ai|es|est', 'etre', 'This morning I got up early.', 'Heute Morgen bin ich früh aufgestanden.'],
        ['Léa s\'est ___ à sept heures.', 'réveillée', 'réveillé|réveillés|réveiller', 'acc', 'Léa woke up at seven.', 'Léa ist um sieben aufgewacht.'],
        ['Nous nous ___ amusés à la fête.', 'sommes', 'avons|êtes|sont', 'etre', 'We had fun at the party.', 'Wir hatten Spaß auf der Party.'],
        ['Les filles se sont ___ dans le parc.', 'promenées', 'promené|promenés|promenée', 'acc', 'The girls went for a walk in the park.', 'Die Mädchen sind im Park spazieren gegangen.'],
        ['Tu ___ es couché à quelle heure ?', 't\'', 'te|s\'|toi', 'pron', 'What time did you go to bed?', 'Wann bist du ins Bett gegangen?'],
        ['Il ___ est disputé avec son frère.', 's\'', 'se|l\'|lui', 'pron', 'He argued with his brother.', 'Er hat sich mit seinem Bruder gestritten.'],
        ['Je ne me suis ___ ennuyé.', 'pas', 'ne|non|aucun', 'neg', 'I wasn\'t bored.', 'Mir war nicht langweilig.'],
        ['Mes parents se sont ___ à Paris.', 'rencontrés', 'rencontré|rencontrée|rencontrer', 'acc', 'My parents met in Paris.', 'Meine Eltern haben sich in Paris kennengelernt.'],
        ['Vous vous ___ dépêchés ?', 'êtes', 'avez|sont|sommes', 'etre', 'Did you hurry?', 'Habt ihr euch beeilt?']
      ] },
    { id: 'ppavoir', name: ['Participle agreement with avoir', 'Angleichung des Partizips bei avoir'],
      rule: ['With avoir the participle normally does not change. It agrees only when the direct object comes before the verb: as a pronoun (la, les, l\') or with que (La lettre que j\'ai écrite).',
        'Bei avoir bleibt das Partizip normalerweise unverändert. Es wird nur angeglichen, wenn das direkte Objekt vor dem Verb steht: als Pronomen (la, les, l\') oder mit que (La lettre que j\'ai écrite).'],
      notes: { none: ['The object comes after the verb: no agreement.', 'Das Objekt steht nach dem Verb: keine Angleichung.'],
        pron: ['A direct object pronoun (la, les) before avoir: the participle agrees with it.', 'Direktes Objektpronomen (la, les) vor avoir: Das Partizip richtet sich danach.'],
        que: ['que + direct object before the verb: the participle agrees with it.', 'que + direktes Objekt vor dem Verb: Das Partizip richtet sich danach.'] },
      items: [
        ['Elle a ___ une lettre.', 'écrit', 'écrite|écrits|écrites', 'none', 'She wrote a letter.', 'Sie hat einen Brief geschrieben.'],
        ['La lettre ? Je l\'ai ___ hier.', 'écrite', 'écrit|écrits|écrites', 'pron', 'The letter? I wrote it yesterday.', 'Der Brief? Ich habe ihn gestern geschrieben.'],
        ['Les photos que tu as ___ sont belles.', 'prises', 'pris|prise|prit', 'que', 'The photos you took are beautiful.', 'Die Fotos, die du gemacht hast, sind schön.'],
        ['Tes clés ? Je les ai ___ sur la table.', 'mises', 'mis|mise|mit', 'pron', 'Your keys? I put them on the table.', 'Deine Schlüssel? Ich habe sie auf den Tisch gelegt.'],
        ['Nous avons ___ nos amies.', 'invité', 'invitées|invités|invitée', 'none', 'We invited our (girl)friends.', 'Wir haben unsere Freundinnen eingeladen.'],
        ['La robe que j\'ai ___ est rouge.', 'achetée', 'acheté|achetés|achetées', 'que', 'The dress I bought is red.', 'Das Kleid, das ich gekauft habe, ist rot.'],
        ['Les films que nous avons ___ étaient nuls.', 'vus', 'vu|vue|vues', 'que', 'The films we saw were rubbish.', 'Die Filme, die wir gesehen haben, waren schlecht.'],
        ['Mes amies ? Je les ai ___ au café.', 'rencontrées', 'rencontré|rencontrés|rencontrée', 'pron', 'My (girl)friends? I met them at the café.', 'Meine Freundinnen? Ich habe sie im Café getroffen.']
      ] }
  ]);

  // Découvertes book of each French topic (Bavarian syllabus: book 1 = year 6, 2 = year 7, 3 = year 8), in book order
  var FR_BOOKS = {
    1: ['def', 'indef', 'plur', 'poss', 'dem', 'adj', 'neg', 'quest', 'prep', 'cod', 'futimp'],
    2: ['part', 'rel', 'comp', 'tout', 'coi', 'imppron', 'disc', 'pc', 'impf', 'refl'],
    3: ['pays', 'adv', 'negpers', 'relief', 'inv', 'pqp', 'reflpc', 'ppavoir']
  };
  FR = [1, 2, 3].reduce(function (out, b) {
    return out.concat(FR_BOOKS[b].map(function (id) { var t = FR.filter(function (x) { return x.id === id; })[0]; t.book = b; return t; }));
  }, []);

  /* ---------- German ---------- */

  var DE = [
    { id: 'art', name: ['der, die, das', 'der, die, das'],
      rule: ['Every noun has a gender: der (masculine), die (feminine), das (neuter). In the plural it is always die. Learn each noun with its article.',
        'Jedes Nomen hat ein Genus: der (maskulin), die (feminin), das (neutral). Im Plural immer die. Lerne jedes Nomen mit Artikel.'],
      notes: { m: ['Masculine noun: der.', 'Maskulines Nomen: der.'], f: ['Feminine noun: die.', 'Feminines Nomen: die.'], n: ['Neuter noun: das.', 'Neutrales Nomen: das.'],
        pl: ['Plural: always die.', 'Plural: immer die.'], chen: ['Nouns ending in -chen are always neuter: das Mädchen.', 'Nomen auf -chen sind immer neutral: das Mädchen.'],
        ung: ['Nouns ending in -ung, -heit, -keit are feminine: die Zeitung.', 'Nomen auf -ung, -heit, -keit sind feminin: die Zeitung.'] },
      items: [
        ['___ Tisch ist groß.', 'Der', 'Die|Das|Den', 'm', 'The table is big.', ''],
        ['___ Lampe ist neu.', 'Die', 'Der|Das|Den', 'f', 'The lamp is new.', ''],
        ['___ Buch liegt auf dem Tisch.', 'Das', 'Der|Die|Dem', 'n', 'The book is on the table.', ''],
        ['___ Kinder spielen im Park.', 'Die', 'Der|Das|Den', 'pl', 'The children are playing in the park.', ''],
        ['___ Mädchen heißt Anna.', 'Das', 'Die|Der|Den', 'chen', 'The girl is called Anna.', ''],
        ['___ Zeitung ist von heute.', 'Die', 'Der|Das|Den', 'ung', 'The newspaper is from today.', ''],
        ['Wo ist ___ Bahnhof?', 'der', 'die|das|den', 'm', 'Where is the station?', ''],
        ['Wie alt ist ___ Auto?', 'das', 'der|die|dem', 'n', 'How old is the car?', ''],
        ['___ Schule beginnt um acht.', 'Die', 'Der|Das|Den', 'f', 'School starts at eight.', ''],
        ['___ Hund bellt.', 'Der', 'Die|Das|Dem', 'm', 'The dog is barking.', ''],
        ['___ Fenster sind offen.', 'Die', 'Das|Der|Den', 'pl', 'The windows are open.', '']
      ] },
    { id: 'ein', name: ['ein, eine, kein', 'ein, eine, kein'],
      rule: ['Indefinite article: ein (masculine and neuter), eine (feminine); no article in the plural. Negative: kein, keine (and keine in the plural).',
        'Unbestimmter Artikel: ein (maskulin und neutral), eine (feminin), im Plural kein Artikel. Verneinung: kein, keine (Plural: keine).'],
      notes: { mn: ['Masculine and neuter: ein.', 'Maskulin und neutral: ein.'], f: ['Feminine: eine.', 'Feminin: eine.'],
        kein: ['kein (masculine, neuter) / keine (feminine, plural) means "not a" or "no".', 'kein (maskulin, neutral) / keine (feminin, Plural) verneint ein Nomen.'] },
      items: [
        ['Das ist ___ Stuhl.', 'ein', 'eine|einen|einer', 'mn', 'That is a chair.', ''],
        ['Das ist ___ Haus.', 'ein', 'eine|einen|einem', 'mn', 'That is a house.', ''],
        ['Da ist ___ Katze.', 'eine', 'ein|einen|einer', 'f', 'There is a cat.', ''],
        ['Hast du ___ Idee?', 'eine', 'ein|einen|einem', 'f', 'Do you have an idea?', ''],
        ['Ich habe ___ Zeit.', 'keine', 'kein|nicht|keinen', 'kein', 'I have no time.', ''],
        ['Er hat ___ Auto.', 'kein', 'keine|nicht|keinen', 'kein', 'He doesn\'t have a car.', ''],
        ['Wir haben ___ Kinder.', 'keine', 'kein|nicht|keinen', 'kein', 'We don\'t have children.', ''],
        ['Das ist ___ Problem.', 'kein', 'keine|nicht|keinen', 'kein', 'That\'s not a problem.', ''],
        ['Ist das ___ Apfel?', 'ein', 'eine|einen|einer', 'mn', 'Is that an apple?', ''],
        ['Das ist ___ Tasche.', 'eine', 'ein|einen|einem', 'f', 'That is a bag.', '']
      ] },
    { id: 'akk', name: ['Accusative: den, einen', 'Akkusativ: den, einen'],
      rule: ['The object of verbs like haben, sehen, kaufen, brauchen, möchten is in the accusative. Only masculine changes: der → den, ein → einen, kein → keinen.',
        'Das Objekt von Verben wie haben, sehen, kaufen, brauchen, möchten steht im Akkusativ. Nur maskulin ändert sich: der → den, ein → einen, kein → keinen.'],
      notes: { acc: ['Masculine object (accusative): den / einen / keinen.', 'Maskulines Objekt (Akkusativ): den / einen / keinen.'],
        fn: ['Feminine, neuter and plural do not change in the accusative.', 'Feminin, neutral und Plural ändern sich im Akkusativ nicht.'],
        nom: ['After sein ("to be") there is no accusative: Das ist der Lehrer.', 'Nach sein steht kein Akkusativ: Das ist der Lehrer.'] },
      items: [
        ['Ich sehe ___ Mann.', 'den', 'der|dem|des', 'acc', 'I see the man.', ''],
        ['Wir kaufen ___ Tisch.', 'einen', 'ein|eine|einem', 'acc', 'We are buying a table.', ''],
        ['Sie braucht ___ Stift.', 'einen', 'ein|eine|einem', 'acc', 'She needs a pen.', ''],
        ['Hast du ___ Bruder?', 'einen', 'ein|eine|einem', 'acc', 'Do you have a brother?', ''],
        ['Ich habe ___ Hunger.', 'keinen', 'kein|keine|nicht', 'acc', 'I\'m not hungry.', ''],
        ['Er liest ___ Zeitung.', 'die', 'der|den|dem', 'fn', 'He is reading the newspaper.', ''],
        ['Ich nehme ___ Brot.', 'das', 'den|der|dem', 'fn', 'I\'ll take the bread.', ''],
        ['Das ist ___ Lehrer.', 'der', 'den|dem|des', 'nom', 'That is the teacher.', ''],
        ['Kennst du ___ Film?', 'den', 'der|dem|des', 'acc', 'Do you know the film?', ''],
        ['Ich möchte ___ Kaffee.', 'einen', 'ein|eine|einem', 'acc', 'I would like a coffee.', ''],
        ['Wir besuchen ___ Großeltern.', 'die', 'den|der|dem', 'fn', 'We are visiting the grandparents.', '']
      ] },
    { id: 'pl', name: ['Plural', 'Plural'],
      rule: ['German plurals: + e (Tag → Tage), + (e)n (Lampe → Lampen, most feminine nouns), + er with umlaut (Buch → Bücher), + s (Auto → Autos), or no ending (Lehrer → Lehrer).',
        'Pluralformen: + e (Tag → Tage), + (e)n (Lampe → Lampen, die meisten femininen Nomen), + er mit Umlaut (Buch → Bücher), + s (Auto → Autos) oder ohne Endung (Lehrer → Lehrer).'],
      notes: { e: ['Many masculine nouns: + e, often with umlaut (Stuhl → Stühle).', 'Viele maskuline Nomen: + e, oft mit Umlaut (Stuhl → Stühle).'],
        en: ['Most feminine nouns: + n or + en (Lampe → Lampen).', 'Die meisten femininen Nomen: + n oder + en (Lampe → Lampen).'],
        er: ['Many short neuter nouns: + er, with umlaut if possible (Buch → Bücher).', 'Viele kurze neutrale Nomen: + er, mit Umlaut wenn möglich (Buch → Bücher).'],
        s: ['Nouns ending in a vowel like -o, -a and words from English: + s (Auto → Autos).', 'Nomen auf -o, -a und Wörter aus dem Englischen: + s (Auto → Autos).'],
        none: ['Masculine and neuter nouns ending in -er, -el, -chen: no ending, sometimes umlaut (Bruder → Brüder).', 'Maskuline und neutrale Nomen auf -er, -el, -chen: keine Endung, manchmal Umlaut (Bruder → Brüder).'] },
      items: [
        ['Im Park spielen drei ___. (das Kind)', 'Kinder', 'Kinds|Kinden|Kindes', 'er', 'Three children are playing in the park.', ''],
        ['Wir brauchen vier ___. (der Stuhl)', 'Stühle', 'Stuhls|Stuhlen|Stühler', 'e', 'We need four chairs.', ''],
        ['Die ___ sind kaputt. (die Lampe)', 'Lampen', 'Lampes|Lämpe|Lamper', 'en', 'The lamps are broken.', ''],
        ['Ich lese zwei ___. (das Buch)', 'Bücher', 'Buchs|Büche|Buchen', 'er', 'I am reading two books.', ''],
        ['Hier parken viele ___. (das Auto)', 'Autos', 'Autoen|Auten|Äuter', 's', 'Lots of cars park here.', ''],
        ['Die ___ sind nett. (der Lehrer)', 'Lehrer', 'Lehrers|Lehreren|Lehrere', 'none', 'The teachers are nice.', ''],
        ['Meine ___ heißen Tom und Max. (der Bruder)', 'Brüder', 'Bruders|Brudern|Brüdere', 'none', 'My brothers are called Tom and Max.', ''],
        ['Wir haben zwei ___. (die Katze)', 'Katzen', 'Katzes|Kätze|Katzer', 'en', 'We have two cats.', ''],
        ['Ich habe drei ___. (die Schwester)', 'Schwestern', 'Schwesters|Schwesteren|Schwestere', 'en', 'I have three sisters.', ''],
        ['Hier sind zwei ___. (das Foto)', 'Fotos', 'Fotoen|Fote|Föter', 's', 'Here are two photos.', ''],
        ['Ich habe zwei ___. (der Hund)', 'Hunde', 'Hunds|Hünde|Hunder', 'e', 'I have two dogs.', '']
      ] },
    { id: 'pron', name: ['ich, du, er, sie, es', 'ich, du, er, sie, es'],
      rule: ['Personal pronouns: ich, du, er / sie / es, wir, ihr, sie, and Sie (polite). Things get the pronoun of their article: der → er, die → sie, das → es.',
        'Personalpronomen: ich, du, er / sie / es, wir, ihr, sie und Sie (höflich). Dinge bekommen das Pronomen ihres Artikels: der → er, die → sie, das → es.'],
      notes: { er: ['der-noun → er, also for things.', 'der-Nomen → er, auch bei Dingen.'], sie: ['die-noun → sie, also for things.', 'die-Nomen → sie, auch bei Dingen.'],
        es: ['das-noun → es.', 'das-Nomen → es.'], pl: ['Plural → sie (verb ending -en).', 'Plural → sie (Verb mit -en).'],
        wir: ['Another person and I = wir.', 'Eine andere Person und ich = wir.'], du: ['du: one friend or family member.', 'du: eine Person, die man duzt (Freunde, Familie).'],
        Sie: ['Sie (capital S): polite "you" for adults you don\'t know well.', 'Sie (groß): höfliche Anrede für Erwachsene.'],
        ihr: ['ihr: two or more friends ("you all"), verb ending -t.', 'ihr: mehrere Personen, die man duzt, Verb mit -t.'] },
      items: [
        ['Der Tisch ist neu. ___ ist schön.', 'Er', 'Sie|Es|Ihr', 'er', 'The table is new. It is nice.', ''],
        ['Die Lampe ist kaputt. ___ ist alt.', 'Sie', 'Er|Es|Ihr', 'sie', 'The lamp is broken. It is old.', ''],
        ['Das Haus ist groß. ___ hat zehn Zimmer.', 'Es', 'Er|Sie|Ihr', 'es', 'The house is big. It has ten rooms.', ''],
        ['Wo sind die Kinder? ___ sind im Garten.', 'Sie', 'Er|Es|Ihr', 'pl', 'Where are the children? They are in the garden.', ''],
        ['Anna und ich spielen Tennis. ___ spielen gern.', 'Wir', 'Ihr|Er|Es', 'wir', 'Anna and I play tennis. We like playing.', ''],
        ['Tom, hast ___ Zeit?', 'du', 'Sie|ihr|er', 'du', 'Tom, do you have time?', ''],
        ['Herr Müller, kommen ___ aus Berlin?', 'Sie', 'du|ihr|er', 'Sie', 'Mr Müller, are you from Berlin?', ''],
        ['Lisa und Paul, wo wohnt ___?', 'ihr', 'du|Sie|wir', 'ihr', 'Lisa and Paul, where do you live?', ''],
        ['Der Computer ist teuer. ___ kostet 800 Euro.', 'Er', 'Es|Sie|Ihr', 'er', 'The computer is expensive. It costs 800 euros.', ''],
        ['Die Tasche ist neu. ___ ist rot.', 'Sie', 'Er|Es|Ihr', 'sie', 'The bag is new. It is red.', '']
      ] },
    { id: 'poss', name: ['mein, dein, sein', 'mein, dein, sein'],
      rule: ['mein (my), dein (your), sein (his, its), ihr (her, their), unser (our), euer (your, plural), Ihr (polite). Like ein: + e for feminine and plural, + en for a masculine object (accusative).',
        'mein, dein, sein, ihr, unser, euer, Ihr funktionieren wie ein: + e bei feminin und Plural, + en bei maskulinem Objekt (Akkusativ).'],
      notes: { m: ['Masculine and neuter: mein, dein, unser … (no ending).', 'Maskulin und neutral: mein, dein, unser … (ohne Endung).'],
        f: ['Feminine and plural: meine, deine, unsere … (+ e).', 'Feminin und Plural: meine, deine, unsere … (+ e).'],
        sein: ['sein = his / its, ihr = her / their.', 'sein: Besitzer ist er/es, ihr: Besitzerin ist sie.'],
        unser: ['unser = our, euer = your (plural). euer + e = eure.', 'unser = Besitzer sind wir, euer = Besitzer seid ihr. euer + e = eure.'],
        acc: ['Masculine object (accusative): meinen, deinen, ihren …', 'Maskulines Objekt (Akkusativ): meinen, deinen, ihren …'] },
      items: [
        ['Das ist ___ Bruder.', 'mein', 'meine|meinen|meiner', 'm', 'That is my brother.', ''],
        ['Das ist ___ Mutter.', 'meine', 'mein|meinen|meiner', 'f', 'That is my mother.', ''],
        ['Wo sind ___ Schuhe?', 'meine', 'mein|meinen|meiner', 'f', 'Where are my shoes?', ''],
        ['Paul sucht ___ Handy.', 'sein', 'seine|seinen|seiner', 'sein', 'Paul is looking for his mobile.', ''],
        ['Anna ruft ___ Vater an.', 'ihren', 'ihr|ihre|ihrem', 'acc', 'Anna is calling her father.', ''],
        ['Ist das ___ Tasche, Tom?', 'deine', 'dein|deinen|deiner', 'f', 'Is that your bag, Tom?', ''],
        ['Wir besuchen ___ Oma.', 'unsere', 'unser|unseren|unserem', 'unser', 'We are visiting our grandma.', ''],
        ['Kinder, wo ist ___ Lehrerin?', 'eure', 'euer|euren|eurer', 'unser', 'Children, where is your teacher?', ''],
        ['Ich besuche ___ Freund.', 'meinen', 'mein|meine|meinem', 'acc', 'I am visiting my friend.', ''],
        ['Das ist ___ Haus.', 'unser', 'unsere|unseren|unserem', 'm', 'That is our house.', '']
      ] },
    { id: 'neg', name: ['nicht or kein', 'nicht oder kein'],
      rule: ['kein negates a noun that would have ein or no article (Ich habe keinen Hund). nicht negates everything else: verbs, adjectives, nouns with der / die / das (Ich kenne den Mann nicht).',
        'kein verneint Nomen mit ein oder ohne Artikel (Ich habe keinen Hund). nicht verneint alles andere: Verben, Adjektive, Nomen mit der / die / das (Ich kenne den Mann nicht).'],
      notes: { kein: ['Noun with ein or no article → kein (keine, keinen).', 'Nomen mit ein oder ohne Artikel → kein (keine, keinen).'],
        nicht: ['Verb or adjective → nicht.', 'Verb oder Adjektiv → nicht.'], def: ['Noun with der / die / das → nicht, often at the end.', 'Nomen mit der / die / das → nicht, oft am Satzende.'] },
      items: [
        ['Ich habe ___ Hund.', 'keinen', 'nicht|kein|keine', 'kein', 'I don\'t have a dog.', ''],
        ['Das ist ___ teuer.', 'nicht', 'kein|keine|keinen', 'nicht', 'That is not expensive.', ''],
        ['Er kommt heute ___.', 'nicht', 'kein|keine|keinen', 'nicht', 'He isn\'t coming today.', ''],
        ['Wir haben ___ Zeit.', 'keine', 'nicht|kein|keinen', 'kein', 'We have no time.', ''],
        ['Ich finde den Film ___ gut.', 'nicht', 'kein|keine|keinen', 'nicht', 'I don\'t think the film is good.', ''],
        ['Sie trinkt ___ Kaffee.', 'keinen', 'nicht|kein|keine', 'kein', 'She doesn\'t drink coffee.', ''],
        ['Ich kenne den Mann ___.', 'nicht', 'kein|keine|keinen', 'def', 'I don\'t know the man.', ''],
        ['Das ist ___ Problem.', 'kein', 'nicht|keine|keinen', 'kein', 'That\'s no problem.', ''],
        ['Ich schwimme ___ gern.', 'nicht', 'kein|keine|keinen', 'nicht', 'I don\'t like swimming.', ''],
        ['Hier gibt es ___ Supermarkt.', 'keinen', 'nicht|kein|keine', 'kein', 'There is no supermarket here.', '']
      ] },
    { id: 'order', name: ['Word order, W-questions', 'Satzbau, W-Fragen'],
      rule: ['In a statement the verb is always in position 2, even when the sentence starts with a time (Heute gehe ich …). W-questions: question word + verb + subject. Yes/no questions start with the verb.',
        'Im Aussagesatz steht das Verb immer auf Position 2, auch wenn der Satz mit einer Zeit beginnt (Heute gehe ich …). W-Frage: Fragewort + Verb + Subjekt. Ja/Nein-Frage: Verb am Anfang.'],
      notes: { v2: ['The verb is in position 2, the subject comes right after it.', 'Das Verb steht auf Position 2, das Subjekt direkt danach.'],
        yn: ['Yes/no question: the verb comes first.', 'Ja/Nein-Frage: Das Verb steht am Anfang.'],
        wo: ['Wo = where, Woher = where from, Wohin = where to.', 'Wo = Ort, Woher = Herkunft, Wohin = Ziel.'], wann: ['Wann = when.', 'Wann = Zeitpunkt.'],
        wie: ['Wie = how. Wie heißt du? = What is your name?', 'Wie = Art und Weise. Wie heißt du?'], wer: ['Wer = who (a person).', 'Wer = Person.'], was: ['Was = what (a thing).', 'Was = Sache.'] },
      items: [
        ['Heute ___.', 'gehe ich ins Kino', 'ich gehe ins Kino|ins Kino ich gehe|ich ins Kino gehe', 'v2', 'Today I am going to the cinema.', ''],
        ['Am Montag ___.', 'habe ich Sport', 'ich habe Sport|Sport ich habe|ich Sport habe', 'v2', 'On Monday I have PE.', ''],
        ['Morgen ___.', 'fahren wir nach Hamburg', 'wir fahren nach Hamburg|wir nach Hamburg fahren|nach Hamburg wir fahren', 'v2', 'Tomorrow we are going to Hamburg.', ''],
        ['___? – Ja, ich spiele Tennis.', 'Spielst du Tennis', 'Du Tennis spielst|Spielst Tennis du|Tennis du spielst', 'yn', 'Do you play tennis? – Yes, I play tennis.', ''],
        ['___ wohnst du? – In München.', 'Wo', 'Woher|Wohin|Wann', 'wo', 'Where do you live? – In Munich.', ''],
        ['___ kommst du? – Aus Polen.', 'Woher', 'Wo|Wohin|Wie', 'wo', 'Where are you from? – From Poland.', ''],
        ['___ fährst du? – Nach Berlin.', 'Wohin', 'Wo|Woher|Wer', 'wo', 'Where are you going? – To Berlin.', ''],
        ['___ heißt du? – Ich heiße Max.', 'Wie', 'Was|Wer|Wo', 'wie', 'What is your name? – My name is Max.', ''],
        ['___ ist das? – Das ist mein Bruder.', 'Wer', 'Wie|Wann|Wohin', 'wer', 'Who is that? – That is my brother.', ''],
        ['___ beginnt der Film? – Um acht.', 'Wann', 'Wo|Wer|Woher', 'wann', 'When does the film start? – At eight.', ''],
        ['___ machst du am Wochenende?', 'Was', 'Wer|Woher|Wohin', 'was', 'What are you doing at the weekend?', '']
      ] },
    { id: 'prep', name: ['mit, zu, in, am, um', 'mit, zu, in, am, um'],
      rule: ['mit, zu, bei, von, aus, nach always take the dative: dem (masculine, neuter), der (feminine), den + n (plural). zu + dem = zum, zu + der = zur, in + dem = im, an + dem = am. Times: um 8 Uhr, am Montag, im Mai.',
        'mit, zu, bei, von, aus, nach stehen immer mit Dativ: dem (maskulin, neutral), der (feminin), den + n (Plural). zum, zur, im, am. Zeit: um 8 Uhr, am Montag, im Mai.'],
      notes: { dat: ['mit, zu, bei, von, aus, nach + dative: dem (m, n), der (f), den (plural).', 'mit, zu, bei, von, aus, nach + Dativ: dem (m, n), der (f), den (Plural).'],
        zum: ['zu + dem = zum (m, n), zu + der = zur (f).', 'zu + dem = zum (m, n), zu + der = zur (f).'], um: ['Clock times: um (um acht Uhr).', 'Uhrzeit: um (um acht Uhr).'],
        am: ['Days and parts of the day: am (am Montag, am Abend).', 'Tage und Tageszeiten: am (am Montag, am Abend).'], im: ['Months and seasons: im (im Mai, im Sommer).', 'Monate und Jahreszeiten: im (im Mai, im Sommer).'],
        in: ['Where? in + dem = im (im Zimmer).', 'Wo? in + dem = im (im Zimmer).'] },
      items: [
        ['Ich fahre mit ___ Bus.', 'dem', 'der|den|das', 'dat', 'I go by bus.', ''],
        ['Sie fährt mit ___ Straßenbahn.', 'der', 'dem|die|den', 'dat', 'She goes by tram.', ''],
        ['Ich gehe ___ Arzt.', 'zum', 'zur|im|am', 'zum', 'I am going to the doctor.', ''],
        ['Wir gehen ___ Schule.', 'zur', 'zum|im|am', 'zum', 'We are going to school.', ''],
        ['Der Kurs beginnt ___ acht Uhr.', 'um', 'am|im|an', 'um', 'The course starts at eight o\'clock.', ''],
        ['___ Montag habe ich Sport.', 'Am', 'Im|Um|An', 'am', 'On Monday I have PE.', ''],
        ['Mein Geburtstag ist ___ Mai.', 'im', 'am|um|an', 'im', 'My birthday is in May.', ''],
        ['Die Katze schläft ___ Zimmer.', 'im', 'am|zum|um', 'in', 'The cat is sleeping in the room.', ''],
        ['Ich wohne bei ___ Eltern.', 'meinen', 'meine|meiner|mein', 'dat', 'I live with my parents.', ''],
        ['Er kommt aus ___ Türkei.', 'der', 'die|dem|den', 'dat', 'He comes from Turkey.', '']
      ] }
  ];

  /* ---------- English ---------- */

  var EN = [
    { id: 'art', name: ['a, an, the', 'a, an, the'],
      rule: ['a before a consonant sound, an before a vowel sound (an apple, an hour). the for a specific thing or one there is only one of. No article for things in general (I like music) and with by bus.',
        'a vor Konsonant-Laut, an vor Vokal-Laut (an apple, an hour). the für etwas Bestimmtes oder Einmaliges. Kein Artikel bei Dingen allgemein (I like music) und bei by bus.'],
      notes: { a: ['a before a consonant sound.', 'a vor einem Konsonant-Laut.'], an: ['an before a vowel sound (an apple, an hour).', 'an vor einem Vokal-Laut (an apple, an hour).'],
        job: ['Jobs need a / an: She is a doctor.', 'Berufe mit a / an: She is a doctor.'], the: ['the: a specific thing, or the only one (the sun).', 'the: etwas Bestimmtes oder Einmaliges (the sun).'],
        none: ['Things in general and by + transport: no article.', 'Dinge allgemein und by + Verkehrsmittel: kein Artikel.'] },
      items: [
        ['I have ___ dog.', 'a', 'an|—', 'a', '', 'Ich habe einen Hund.'],
        ['She eats ___ apple every day.', 'an', 'a|—', 'an', '', 'Sie isst jeden Tag einen Apfel.'],
        ['It\'s ___ old house.', 'an', 'a|—', 'an', '', 'Es ist ein altes Haus.'],
        ['Can you open ___ window, please?', 'the', 'an|—', 'the', '', 'Kannst du bitte das Fenster öffnen?'],
        ['He is ___ doctor.', 'a', 'an|—', 'job', '', 'Er ist Arzt.'],
        ['My brother is ___ engineer.', 'an', 'a|—', 'job', '', 'Mein Bruder ist Ingenieur.'],
        ['I like ___ music.', '—', 'a|an', 'none', '', 'Ich mag Musik.'],
        ['I waited for ___ hour.', 'an', 'a|—', 'an', '', 'Ich habe eine Stunde gewartet.'],
        ['___ sun is hot today.', 'The', 'A|An|—', 'the', '', 'Die Sonne ist heute heiß.'],
        ['She has ___ umbrella.', 'an', 'a|—', 'an', '', 'Sie hat einen Regenschirm.'],
        ['We go to school by ___ bus.', '—', 'a|an|the', 'none', '', 'Wir fahren mit dem Bus zur Schule.']
      ] },
    { id: 'pl', name: ['Plurals', 'Plural'],
      rule: ['Most nouns: + s. After s, sh, ch, x and often o: + es. Consonant + y: -ies. -f / -fe: -ves. Irregular: children, men, women, feet, teeth, mice, people.',
        'Meist + s. Nach s, sh, ch, x und oft o: + es. Konsonant + y: -ies. -f / -fe: -ves. Unregelmäßig: children, men, women, feet, teeth, mice, people.'],
      notes: { s: ['Most nouns: + s.', 'Die meisten Nomen: + s.'], es: ['After s, sh, ch, x and often o: + es.', 'Nach s, sh, ch, x und oft o: + es.'],
        ies: ['Consonant + y: y becomes ies (city → cities).', 'Konsonant + y: y wird zu ies (city → cities).'], ves: ['-f / -fe becomes -ves (knife → knives).', '-f / -fe wird zu -ves (knife → knives).'],
        irr: ['Irregular plural: learn it by heart.', 'Unregelmäßiger Plural: auswendig lernen.'] },
      items: [
        ['I have two ___. (child)', 'children', 'childs|childrens|childes', 'irr', '', 'Ich habe zwei Kinder.'],
        ['There are three ___ on the table. (box)', 'boxes', 'boxs|boxies|box', 'es', '', 'Auf dem Tisch sind drei Kisten.'],
        ['She visited five ___. (city)', 'cities', 'citys|cityes|city', 'ies', '', 'Sie hat fünf Städte besucht.'],
        ['Ten ___ work here. (woman)', 'women', 'womans|womens|womanes', 'irr', '', 'Hier arbeiten zehn Frauen.'],
        ['My ___ hurt. (foot)', 'feet', 'foots|feets|footes', 'irr', '', 'Mir tun die Füße weh.'],
        ['We need two ___. (knife)', 'knives', 'knifes|knifs|knive', 'ves', '', 'Wir brauchen zwei Messer.'],
        ['There are two ___ in the kitchen. (mouse)', 'mice', 'mouses|mices|mouse', 'irr', '', 'In der Küche sind zwei Mäuse.'],
        ['I bought four ___. (tomato)', 'tomatoes', 'tomatos|tomato|tomatoies', 'es', '', 'Ich habe vier Tomaten gekauft.'],
        ['The ___ are sleeping. (baby)', 'babies', 'babys|babyes|baby', 'ies', '', 'Die Babys schlafen.'],
        ['I have three ___. (book)', 'books', 'bookes|bookies|book', 's', '', 'Ich habe drei Bücher.'],
        ['She has two ___. (watch)', 'watches', 'watchs|watchies|watch', 'es', '', 'Sie hat zwei Uhren.'],
        ['Brush your ___! (tooth)', 'teeth', 'tooths|teeths|toothes', 'irr', '', 'Putz dir die Zähne!']
      ] },
    { id: 'pron', name: ['I / me, he / him', 'I / me, he / him'],
      rule: ['Subject pronouns come before the verb: I, you, he, she, it, we, they. Object pronouns come after a verb or a preposition: me, you, him, her, it, us, them.',
        'Subjektpronomen stehen vor dem Verb: I, you, he, she, it, we, they. Objektpronomen nach Verb oder Präposition: me, you, him, her, it, us, them.'],
      notes: { subj: ['Subject (before the verb): I, he, she, we, they.', 'Subjekt (vor dem Verb): I, he, she, we, they.'],
        obj: ['Object (after a verb or preposition): me, him, her, us, them.', 'Objekt (nach Verb oder Präposition): me, him, her, us, them.'],
        it: ['Things and animals: it.', 'Dinge und Tiere: it.'], they: ['More than one person or thing: they (subject), them (object).', 'Mehrere Personen oder Dinge: they (Subjekt), them (Objekt).'] },
      items: [
        ['___ is my sister.', 'She', 'Her|Hers', 'subj', '', 'Sie ist meine Schwester.'],
        ['Can you help ___?', 'me', 'I|my|mine', 'obj', '', 'Kannst du mir helfen?'],
        ['I like Tom. I play football with ___.', 'him', 'he|his', 'obj', '', 'Ich mag Tom. Ich spiele mit ihm Fußball.'],
        ['Where is my phone? I can\'t find ___.', 'it', 'its|they|he', 'it', '', 'Wo ist mein Handy? Ich finde es nicht.'],
        ['Anna and I are friends. ___ go to the same school.', 'We', 'Us|Our', 'subj', '', 'Anna und ich sind Freundinnen. Wir gehen auf dieselbe Schule.'],
        ['Look at those dogs! ___ are so cute.', 'They', 'Them|Their|It', 'they', '', 'Schau die Hunde an! Sie sind so süß.'],
        ['I see Lisa every day. I talk to ___ a lot.', 'her', 'she|hers', 'obj', '', 'Ich sehe Lisa jeden Tag. Ich rede viel mit ihr.'],
        ['Our teacher is nice. She helps ___.', 'us', 'we|our', 'obj', '', 'Unsere Lehrerin ist nett. Sie hilft uns.'],
        ['My parents are at home. I call ___ every Sunday.', 'them', 'they|their', 'they', '', 'Meine Eltern sind zu Hause. Ich rufe sie jeden Sonntag an.'],
        ['Tom is ill. ___ is in bed.', 'He', 'Him|His', 'subj', '', 'Tom ist krank. Er liegt im Bett.']
      ] },
    { id: 'poss', name: ['my, your, Tom\'s', 'my, your, Tom\'s'],
      rule: ['Possessives come before a noun: my, your, his, her, its, our, their. A person + \'s shows who owns something: Tom\'s bike. its (no apostrophe) = of it; it\'s = it is.',
        'Possessivbegleiter vor dem Nomen: my, your, his, her, its, our, their. Person + \'s zeigt den Besitzer: Tom\'s bike. its (ohne Apostroph) = sein/ihr; it\'s = it is.'],
      notes: { his: ['his = of a man or boy, her = of a woman or girl.', 'his = Besitzer männlich, her = Besitzerin weiblich.'],
        poss: ['Before a noun: my, your, our, their.', 'Vor dem Nomen: my, your, our, their.'], its: ['its (no apostrophe) = of a thing or an animal. it\'s = it is.', 'its (ohne Apostroph) = von einer Sache oder einem Tier. it\'s = it is.'],
        s: ['Person + \'s shows who owns something.', 'Person + \'s zeigt, wem etwas gehört.'] },
      items: [
        ['Tom loves ___ dog.', 'his', 'her|he|him', 'his', '', 'Tom liebt seinen Hund.'],
        ['Anna is in ___ room.', 'her', 'his|she|hers', 'his', '', 'Anna ist in ihrem Zimmer.'],
        ['We live with ___ parents.', 'our', 'us|we|ours', 'poss', '', 'Wir wohnen bei unseren Eltern.'],
        ['The cat is eating ___ food.', 'its', 'it\'s|it|it is', 'its', '', 'Die Katze frisst ihr Futter.'],
        ['This is ___ bike.', 'Tom\'s', 'Toms|Toms\'|Tom', 's', '', 'Das ist Toms Fahrrad.'],
        ['They love ___ new house.', 'their', 'there|they\'re|them', 'poss', '', 'Sie lieben ihr neues Haus.'],
        ['Is this ___ bag, Max?', 'your', 'you|you\'re|yours', 'poss', '', 'Ist das deine Tasche, Max?'],
        ['What is ___ name? – I\'m Anna.', 'your', 'you|yours|you\'re', 'poss', '', 'Wie heißt du? – Ich bin Anna.'],
        ['This is my ___ bedroom.', 'sister\'s', 'sisters|sister|sister\'s\'', 's', '', 'Das ist das Schlafzimmer meiner Schwester.'],
        ['Paul and ___ brother play football.', 'his', 'he|him|her', 'his', '', 'Paul und sein Bruder spielen Fußball.']
      ] },
    { id: 'do', name: ['do / does, am / is / are', 'do / does, am / is / are'],
      rule: ['With be: I am not, she isn\'t, they aren\'t; questions start with Am / Is / Are. With other verbs use do / does: I don\'t like, she doesn\'t like; Do you …? Does he …? After does / doesn\'t the verb has no -s.',
        'Mit be: I am not, she isn\'t, they aren\'t; Fragen beginnen mit Am / Is / Are. Mit anderen Verben do / does: I don\'t like, she doesn\'t like; Do you …? Does he …? Nach does / doesn\'t hat das Verb kein -s.'],
      notes: { be: ['With be (adjectives, places, nouns): am / is / are (+ not).', 'Mit be (Adjektiv, Ort, Nomen): am / is / are (+ not).'],
        do: ['I, you, we, they + other verbs: do / don\'t.', 'I, you, we, they + andere Verben: do / don\'t.'],
        does: ['he, she, it + other verbs: does / doesn\'t, and the verb without -s.', 'he, she, it + andere Verben: does / doesn\'t, Verb ohne -s.'] },
      items: [
        ['I ___ like coffee.', 'don\'t', 'doesn\'t|am not|not', 'do', '', 'Ich mag keinen Kaffee.'],
        ['She ___ speak French.', 'doesn\'t', 'don\'t|isn\'t|not', 'does', '', 'Sie spricht kein Französisch.'],
        ['___ you live in Munich?', 'Do', 'Does|Are|Is', 'do', '', 'Wohnst du in München?'],
        ['___ he play the guitar?', 'Does', 'Do|Is|Are', 'does', '', 'Spielt er Gitarre?'],
        ['___ she your sister?', 'Is', 'Does|Do|Are', 'be', '', 'Ist sie deine Schwester?'],
        ['They ___ at home today.', 'aren\'t', 'don\'t|doesn\'t|isn\'t', 'be', '', 'Sie sind heute nicht zu Hause.'],
        ['I ___ hungry.', 'am not', 'don\'t|doesn\'t|not am', 'be', '', 'Ich habe keinen Hunger.'],
        ['___ you tired?', 'Are', 'Do|Does|Is', 'be', '', 'Bist du müde?'],
        ['My brother ___ like fish.', 'doesn\'t', 'don\'t|isn\'t|not', 'does', '', 'Mein Bruder mag keinen Fisch.'],
        ['We ___ have a car.', 'don\'t', 'doesn\'t|aren\'t|not', 'do', '', 'Wir haben kein Auto.'],
        ['Where ___ your father work?', 'does', 'do|is|are', 'does', '', 'Wo arbeitet dein Vater?']
      ] },
    { id: 'quest', name: ['Question words', 'Fragewörter'],
      rule: ['where (place), when (time), who (person), what (thing), how (way), how old, how many (things you count), how much (price, amounts), why (reason, answer with because).',
        'where (wo), when (wann), who (wer), what (was), how (wie), how old (wie alt), how many (wie viele, zählbar), how much (wie viel, Preis), why (warum, Antwort mit because).'],
      notes: { where: ['where = place.', 'where = wo.'], when: ['when = time.', 'when = wann.'], who: ['who = a person.', 'who = wer.'], what: ['what = a thing.', 'what = was.'],
        how: ['how = in what way, how old = age.', 'how = wie, how old = wie alt.'], many: ['how many + plural noun you can count.', 'how many = wie viele (zählbar).'],
        much: ['how much = price or amounts you can\'t count.', 'how much = wie viel (Preis, nicht zählbar).'], why: ['why = reason. Answer with because.', 'why = warum. Antwort mit because.'] },
      items: [
        ['___ do you live? – In Munich.', 'Where', 'When|Who|What', 'where', '', 'Wo wohnst du? – In München.'],
        ['___ is your birthday? – In June.', 'When', 'Where|Who|How', 'when', '', 'Wann hast du Geburtstag? – Im Juni.'],
        ['___ is that? – It\'s my teacher.', 'Who', 'When|Where|How', 'who', '', 'Wer ist das? – Das ist meine Lehrerin.'],
        ['___ do you do at the weekend?', 'What', 'Who|Where|When', 'what', '', 'Was machst du am Wochenende?'],
        ['___ are you? – I\'m fine, thanks.', 'How', 'Who|Where|What', 'how', '', 'Wie geht es dir? – Gut, danke.'],
        ['___ old are you? – I\'m twelve.', 'How', 'What|Who|When', 'how', '', 'Wie alt bist du? – Ich bin zwölf.'],
        ['___ brothers do you have?', 'How many', 'How much|What|Who', 'many', '', 'Wie viele Brüder hast du?'],
        ['___ are you sad? – Because my cat is ill.', 'Why', 'What|Where|Who', 'why', '', 'Warum bist du traurig? – Weil meine Katze krank ist.'],
        ['___ is this jacket? – It\'s 40 pounds.', 'How much', 'How many|Who|Where', 'much', '', 'Wie viel kostet diese Jacke? – 40 Pfund.']
      ] },
    { id: 'prep', name: ['in, on, at', 'in, on, at'],
      rule: ['Time: at + clock time (at 8 o\'clock, at night), on + days and dates (on Monday), in + months, years, seasons, parts of the day (in May, in the morning). Place: in (inside), on (a surface), at (a point: at home, at school).',
        'Zeit: at + Uhrzeit (at 8 o\'clock, at night), on + Tage und Daten (on Monday), in + Monate, Jahre, Jahreszeiten, Tageszeiten (in May, in the morning). Ort: in (drinnen), on (auf einer Fläche), at (Punkt: at home, at school).'],
      notes: { at_t: ['at + clock time, at night.', 'at + Uhrzeit, at night.'], on_t: ['on + days and dates.', 'on + Wochentage und Daten.'],
        in_t: ['in + months, years, seasons and parts of the day.', 'in + Monate, Jahre, Jahreszeiten und Tageszeiten.'],
        in_p: ['in = inside a room, a box, a city or a country.', 'in = drinnen: im Raum, in einer Stadt, in einem Land.'],
        on_p: ['on = on a surface (on the table, on the wall).', 'on = auf / an einer Fläche (on the table, on the wall).'], at_p: ['at = at a point or place: at home, at school, at the station.', 'at = an einem Punkt: at home, at school, at the station.'] },
      items: [
        ['The lesson starts ___ nine o\'clock.', 'at', 'on|in', 'at_t', '', 'Der Unterricht beginnt um neun Uhr.'],
        ['My birthday is ___ May.', 'in', 'on|at', 'in_t', '', 'Mein Geburtstag ist im Mai.'],
        ['We have PE ___ Monday.', 'on', 'in|at', 'on_t', '', 'Am Montag haben wir Sport.'],
        ['I get up early ___ the morning.', 'in', 'on|at', 'in_t', '', 'Ich stehe morgens früh auf.'],
        ['The book is ___ the table.', 'on', 'in|at', 'on_p', '', 'Das Buch liegt auf dem Tisch.'],
        ['She lives ___ London.', 'in', 'on|at', 'in_p', '', 'Sie wohnt in London.'],
        ['I\'m ___ home now.', 'at', 'in|on', 'at_p', '', 'Ich bin jetzt zu Hause.'],
        ['There is a picture ___ the wall.', 'on', 'in|at', 'on_p', '', 'An der Wand hängt ein Bild.'],
        ['The milk is ___ the fridge.', 'in', 'on|at', 'in_p', '', 'Die Milch ist im Kühlschrank.'],
        ['We go skiing ___ winter.', 'in', 'on|at', 'in_t', '', 'Im Winter fahren wir Ski.'],
        ['I sleep ___ night.', 'at', 'in|on', 'at_t', '', 'Ich schlafe in der Nacht.'],
        ['See you ___ Friday!', 'on', 'in|at', 'on_t', '', 'Bis Freitag!']
      ] },
    { id: 'there', name: ['there is / are, some / any', 'there is / are, some / any'],
      rule: ['There is + one thing or an uncountable noun, there are + plural. some in positive sentences, any in questions and negative sentences.',
        'There is + Einzahl oder Nichtzählbares, there are + Plural. some in bejahten Sätzen, any in Fragen und verneinten Sätzen.'],
      notes: { is: ['There is + one thing or an uncountable noun (water, milk).', 'There is + Einzahl oder Nichtzählbares (water, milk).'],
        are: ['There are + plural noun.', 'There are + Plural.'], some: ['some in positive sentences.', 'some in bejahten Sätzen.'],
        any: ['any in questions and negative sentences.', 'any in Fragen und verneinten Sätzen.'] },
      items: [
        ['There ___ a park near my house.', 'is', 'are|be|am', 'is', '', 'In der Nähe meines Hauses gibt es einen Park.'],
        ['There ___ two cats in the garden.', 'are', 'is|be|am', 'are', '', 'Im Garten sind zwei Katzen.'],
        ['___ there any milk?', 'Is', 'Are|Do|Does', 'is', '', 'Gibt es Milch?'],
        ['There ___ many people here.', 'are', 'is|be|am', 'are', '', 'Hier sind viele Leute.'],
        ['I have ___ apples.', 'some', 'any|a|an', 'some', '', 'Ich habe ein paar Äpfel.'],
        ['We don\'t have ___ bread.', 'any', 'some|a|an', 'any', '', 'Wir haben kein Brot.'],
        ['Are there ___ shops here?', 'any', 'a|an|much', 'any', '', 'Gibt es hier Geschäfte?'],
        ['There ___ some water in the glass.', 'is', 'are|be', 'is', '', 'Im Glas ist etwas Wasser.'],
        ['There aren\'t ___ chairs in the room.', 'any', 'some|a', 'any', '', 'Im Zimmer sind keine Stühle.'],
        ['There ___ a lot of books on the shelf.', 'are', 'is|be', 'are', '', 'Auf dem Regal stehen viele Bücher.']
      ] }
  ];

  var LANGS = { fr: FR, de: DE, en: EN };

  /* ---------- logic ---------- */

  function topics(lang) { return LANGS[lang] || []; }
  function topic(lang, id) { return topics(lang).filter(function (t) { return t.id === id; })[0]; }
  /** 0 = English, 1 = German, for rules, notes, names. */
  function ui(native) { return native === 'de' ? 1 : 0; }

  function makeItem(lang, t, it, i) {
    return { lang: lang, topic: t.id, i: i, sentence: it[0], answer: it[1], wrong: it[2].split('|'), note: it[3], tr: [it[4], it[5]] };
  }
  /** Every question of the chosen topics. */
  function items(lang, ids) {
    var out = [];
    topics(lang).forEach(function (t) {
      if (ids && ids.indexOf(t.id) < 0) return;
      t.items.forEach(function (it, i) { out.push(makeItem(lang, t, it, i)); });
    });
    return out;
  }
  /** A stable key for statistics: language, topic and the sentence (so edits to other items do not mix up stats). */
  function itemKey(q) { return q.lang + '|' + q.topic + '|' + q.sentence; }
  function byKey(key) {
    var p = key.split('|'), t = topic(p[0], p[1]);
    if (!t) return null;
    for (var i = 0; i < t.items.length; i++) if (t.items[i][0] === p.slice(2).join('|')) return makeItem(p[0], t, t.items[i], i);
    return null;
  }

  function shuffle(a, rng) {
    rng = rng || Math.random; a = a.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)), x = a[i]; a[i] = a[j]; a[j] = x; }
    return a;
  }
  function options(q, rng) { return shuffle([q.answer].concat(q.wrong), rng); }

  /** The sentence with the gap filled in ('—' leaves it out). */
  function fill(q, word) {
    var w = word === undefined ? q.answer : word, s;
    if (w === '—') s = q.sentence.replace(/ ?___ ?/, function (m) { return m.length > 4 ? ' ' : ''; });
    else if (/'$/.test(w)) s = q.sentence.replace(/___ ?/, w); // l'école, d'animaux
    else s = q.sentence.replace('___', w);
    return s.replace(/^\s+/, '').replace(/^./, function (c) { return c.toUpperCase(); });
  }

  /**
   * A round of `n` questions from the chosen topics, no repeats. Questions answered wrongly before come up more often,
   * ones answered right several times less often. `known`: item key -> { ok, miss }.
   */
  function round(lang, ids, n, known, rng) {
    rng = rng || Math.random; known = known || {};
    var pool = items(lang, ids), out = [], usedTopic = {};
    function weight(q) {
      var k = known[itemKey(q)];
      if (!k) return 1;
      return k.miss > 0 ? 1 + 3 * k.miss : k.ok >= 3 ? 0.3 : 1;
    }
    while (out.length < n && pool.length) {
      var total = 0, ws = pool.map(function (q) { var w = weight(q) / (1 + (usedTopic[q.topic] || 0)); total += w; return w; });
      var r = rng() * total, i = 0;
      while (i < pool.length - 1 && r >= ws[i]) { r -= ws[i]; i++; }
      out.push(pool[i]); usedTopic[pool[i].topic] = (usedTopic[pool[i].topic] || 0) + 1;
      pool.splice(i, 1);
    }
    return out.map(function (q) { q.options = options(q, rng); return q; });
  }

  return {
    LANGS: LANGS, languages: function () { return Object.keys(LANGS); },
    topics: topics, topic: topic, ui: ui, items: items, itemKey: itemKey, byKey: byKey, options: options, round: round, fill: fill
  };
});
