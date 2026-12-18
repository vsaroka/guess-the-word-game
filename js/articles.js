/* Article trainer: the gender of the nouns in the word list (vocab.js) in German (der, die, das) and French (le, la),
   plus rules of thumb that explain a gender, and the round logic. Pure data and functions, usable in the browser
   (window.Articles) and in Node (tests). Nouns used only in the plural, and words for people that can be either gender
   (élève, artiste …), are left out. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory(require('./vocab.js'));
  else root.Articles = factory(root.Vocab);
})(typeof self !== 'undefined' ? self : this, function (V) {

  var DE = {
    m: 'Hund Mond Baum Tisch Apfel Vater Freund Wein Käse Kopf Mann Junge Bruder Sohn Name Weg Fluss See Stern Himmel Wind Brief Film Ball ' +
      'Computer Teller Löffel Reis Kaffee Tee Saft Honig Bär Wolf Fuchs Löwe Elefant Affe Hase Körper Mund Zahn Finger Rücken Bauch Mut Krieg ' +
      'Fehler Spaß Markt Park Garten Keller Morgen Abend Sommer Winter Frühling Herbst Montag Dienstag Mittwoch Donnerstag Freitag Samstag ' +
      'Sonntag Tag Fuß Schuh Hut Stuhl Spiegel Kuchen Zucker Schlüssel Regen Schnee Vogel Fisch Zug Flughafen Bahnhof Arzt Berg Wald ' +
      'Geburtstag Nachbar Bus Koffer Pass Bauernhof Soldat Lehrer Koch Bauer Fahrer Künstler Schüler König Gast Feind Chef Traum Gott Tod ' +
      'Hunger Durst Schmerz Verkehr Lärm Schatten Strand Stein Sand Stift Teppich Vorhang Schrank Ring Mantel Rock Schal Vorschlag Unterschied ' +
      'Regenschirm Kühlschrank Handschuh Gürtel Schmetterling Leuchtturm Kürbis Staubsauger Schraubenzieher Bürgermeister Wortschatz ' +
      'Zusammenhang Ehrgeiz Wohlstand Erfolg Zweifel Vertrag Vorteil Nachteil Kompromiss Vulkan Gletscher Wasserfall Fernseher Hammer Nagel ' +
      'Salat Schinken Keks Pfeffer Knoblauch Kohl Pilz Pfirsich Nachtisch Ofen Topf Weizen Essig Frosch Wal Delfin Hai Krake Tiger Hirsch ' +
      'Adler Papagei Pinguin Schwan Wurm Esel Stier Igel Onkel Cousin Ehemann Enkel Partner Bürger Besitzer Besucher Tourist Held Hals ' +
      'Knochen Magen Bart Daumen Fingernagel Ellbogen Knöchel Husten Zahnarzt Fußboden Balkon Wasserhahn Herd Sessel Korb Eimer Besen Zaun ' +
      'Stiefel Knopf Pullover Schlafanzug Geldbeutel Ärmel Hausschuh Fußball Spieler Schiedsrichter Witz Ski Bildschirm Drucker Umschlag ' +
      'Kopfhörer Lautsprecher Parkplatz Lastwagen Hubschrauber Gehweg Platz Turm Palast Friedhof Zoo Supermarkt Hafen Nebel Frost Sturm ' +
      'Blitz Donner Regenbogen Hügel Felsen Ozean Teich Schlamm Staub Ast Busch Samen Planet Norden Süden Osten Westen Job Kollege Kunde ' +
      'Student Bleistift Radiergummi Satz Anwalt Ingenieur Kellner Schriftsteller Sänger Schauspieler Pilot Feuerwehrmann Januar Februar ' +
      'März April Mai Juni Juli August September Oktober November Dezember Augenblick Kalender Frieden Präsident Sieg Dieb Preis Rat Grund ' +
      'Faden Kleber Kamm Wasserkocher Gefrierschrank Schalter Griff Aufzug Dachboden Rabatt Kassierer Einkaufswagen Reiseführer Flug ' +
      'Bahnsteig Zoll Verband Krankenwagen Notfall Unfall Hagel Mittag Großvater',
    f: 'Katze Sonne Milch Mutter Schule Stadt Blume Tür Straße Arbeit Zeit Hand Frau Schwester Tochter Familie Welt Erde Luft Farbe Frage ' +
      'Antwort Idee Sprache Zahl Musik Tasche Flasche Tasse Gabel Suppe Tomate Zwiebel Banane Orange Birne Traube Erdbeere Kirsche Butter Kuh ' +
      'Maus Ziege Schlange Biene Ente Stimme Liebe Freude Angst Kraft Hilfe Bank Post Kirche Küche Wand Treppe Uhr Stunde Minute Sekunde ' +
      'Nacht Woche Hose Lampe Wolke Zeitung Brücke Insel Hochzeit Reise Wohnung Gesundheit Erfahrung Gewohnheit Fahrkarte Karte Bibliothek ' +
      'Universität Fabrik Polizei Königin Geschichte Seele Wahrheit Lüge Freiheit Sicherheit Gefahr Krankheit Medizin Stille Welle Rose ' +
      'Schere Seife Decke Kerze Brille Jacke Socke Mütze Hoffnung Regierung Wirtschaft Umwelt Entscheidung Erinnerung Gelegenheit Auster ' +
      'Hängematte Überraschung Verantwortung Herausforderung Bescheidenheit Eifersucht Einschränkung Verschwendung Zuverlässigkeit ' +
      'Nachhaltigkeit Wissenschaft Gesellschaft Geschwindigkeit Entwicklung Bildung Beziehung Gemeinschaft Ursache Geduld Neugier ' +
      'Dankbarkeit Absicht Gerechtigkeit Gleichheit Versammlung Steuer Rechnung Versicherung Wahl Mehrheit Erfindung Forschung Wirklichkeit ' +
      'Vergangenheit Zukunft Gegenwart Ausnahme Anstrengung Begeisterung Verlegenheit Hartnäckigkeit Einsamkeit Kindheit Jugend ' +
      'Nachbarschaft Landschaft Überschwemmung Dürre Wüste Höhle Werbung Batterie Pizza Wurst Schokolade Karotte Gurke Bohne Zitrone Pflaume ' +
      'Ananas Wassermelone Nuss Sahne Mahlzeit Pfanne Schüssel Marmelade Soße Olive Garnele Spinne Ameise Fliege Mücke Schildkröte Giraffe ' +
      'Eule Taube Schnecke Gans Million Großmutter Tante Ehefrau Person Menschenmenge Schulter Brust Haut Lunge Lippe Wange Ferse Stirn ' +
      'Augenbraue Grippe Wunde Tablette Krankenschwester Zehe Hüfte Zimmerdecke Ecke Garage Toilette Dusche Badewanne Vase Pflanze Kiste ' +
      'Leiter Sandale Krawatte Hosentasche Halskette Uniform Mannschaft Medaille Tastatur Nachricht Zeitschrift Briefmarke Straßenbahn U-Bahn ' +
      'Rakete Landstraße Autobahn Kreuzung Apotheke Bäckerei Grenze Küste Wurzel Firma Unterrichtsstunde Prüfung Hausaufgabe Seite Grammatik ' +
      'Mathematik Erdkunde Chemie Physik Kultur Religion Politik Armee Waffe Münze Armut Regel Meinung Tatsache Information Fähigkeit ' +
      'Schönheit Wut Scham Schuld Traurigkeit Freundschaft Geburt Party Aufmerksamkeit Puppe Fahne Nadel Kette Bürste Zahnpasta Krone ' +
      'Glocke Trommel Gitarre Säge Schraube Schaufel Axt Mikrowelle Glühbirne Steckdose Rezeption Reservierung Verspätung Abfahrt Ankunft ' +
      'Botschaft Allergie Spritze Hitze Temperatur Wettervorhersage Jahreszeit Note Tafel Kreide E-Mail Wanduhr Nase Schublade Mitternacht',
    n: 'Haus Wasser Brot Buch Auto Fenster Kind Geld Mädchen Leben Land Dorf Feuer Licht Problem Wort Bild Lied Spiel Telefon Glas Messer ' +
      'Fleisch Ei Gemüse Obst Schwein Schaf Huhn Ohr Haar Gesicht Blut Glück Hotel Restaurant Geschäft Dach Jahr Hemd Kleid Zimmer Bett Salz ' +
      'Pferd Flugzeug Krankenhaus Meer Frühstück Abendessen Geschenk Fahrrad Schiff Museum Theater Büro Geheimnis Gesetz Feld Gras Blatt ' +
      'Holz Eisen Gold Papier Handtuch Kissen Sofa Regal Gewitter Eichhörnchen Gewissen Gleichgewicht Vorurteil Missverständnis Abenteuer ' +
      'Ergebnis Vertrauen Ereignis Bedürfnis Werkzeug Sandwich Mehl Öl Mittagessen Rezept Krokodil Zebra Känguru Kamel Lamm Baby ' +
      'Handgelenk Knie Gehirn Fieber Waschbecken Schloss Armband Tennis Rennen Tor Hobby Picknick Schach Rätsel Zelt Internet Video Foto ' +
      'Radio Ladegerät Kabel Taxi Motorrad Boot Gefängnis Stadion Kino Café Benzin Rad Eis Tal Wochenende Jahrhundert Alter Verbrechen ' +
      'Beispiel Wissen Talent Konzert Spielzeug Seil Shampoo Parfüm Streichholz Feuerzeug Paket Gepäck Visum Klima Alphabet Herz Auge ' +
      'Heft Wörterbuch Lineal Gehalt Bargeld Gartentor Klavier Bier Kinn Vorstellungsgespräch'
  };

  var FR = {
    m: 'pain chat chien livre soleil arbre lait père ami enfant vin fromage argent travail temps homme garçon frère fils nom monde pays ' +
      'village chemin lac feu air ciel vent problème mot nombre film jeu ballon téléphone ordinateur sac verre couteau œuf riz café thé jus ' +
      'oignon raisin légume fruit beurre miel porc mouton canard lapin loup renard lion éléphant singe serpent corps cheveu visage doigt dos ' +
      'ventre sang amour bonheur courage plaisir hôtel restaurant marché magasin parc jardin toit mur escalier matin soir été hiver printemps ' +
      'automne lundi mardi mercredi jeudi vendredi samedi dimanche cœur œil nez jour pied pantalon chapeau lit nuage miroir gâteau sucre sel ' +
      'journal oiseau poisson cheval train aéroport hôpital médecin pont petit-déjeuner dîner cadeau anniversaire mariage voyage voisin ' +
      'appartement vélo bus bateau avion billet passeport musée théâtre bureau soldat professeur cuisinier paysan conducteur roi invité ennemi ' +
      'patron secret rêve dieu danger médicament bruit silence champ sable bois fer or papier stylo savon oreiller tapis rideau canapé manteau ' +
      'bonnet espoir gouvernement environnement souvenir parapluie réfrigérateur gant orage papillon écureuil phare hamac aspirateur tournevis ' +
      'maire vocabulaire défi lien équilibre préjugé malentendu gaspillage développement résultat succès doute contrat impôt salaire avantage ' +
      'inconvénient compromis besoin effort enthousiasme embarras paysage volcan désert glacier outil marteau clou sandwich jambon chocolat ' +
      'biscuit poivre ail concombre chou haricot champignon citron ananas yaourt déjeuner repas dessert four bol blé vinaigre escargot ver âne ' +
      'taureau agneau hérisson million grand-père oncle cousin bébé mari petit-enfant inconnu citoyen visiteur héros poignet genou cerveau ' +
      'poumon estomac menton pouce ongle coude talon front sourcil comprimé orteil sol plafond coin garage balcon lavabo robinet tiroir ' +
      'fauteuil vase panier seau balai bouton pull pyjama portefeuille collier bracelet uniforme football tennis joueur but arbitre passe-temps ' +
      'pique-nique ski internet courriel message écran clavier magazine timbre chargeur câble haut-parleur parking taxi tramway métro camion ' +
      'hélicoptère carrefour trottoir palais cimetière stade zoo supermarché cinéma bistrot port brouillard gel tonnerre arc-en-ciel rocher ' +
      'océan étang buisson nord sud est ouest emploi client employé entretien examen étudiant crayon cahier dictionnaire ingénieur serveur ' +
      'écrivain chanteur acteur pilote pompier janvier février mars avril mai juin juillet août septembre octobre novembre décembre week-end ' +
      'siècle instant minuit midi calendrier âge président crime voleur prix règlement conseil exemple fait talent jouet drapeau fil peigne ' +
      'dentifrice shampooing parfum tambour piano congélateur micro-ondes briquet interrupteur ascenseur portail grenier chariot colis guide ' +
      'vol retard quai départ visa pansement accident climat tableau alphabet tigre chameau cerf hibou aigle perroquet pingouin cygne pigeon ' +
      'dauphin requin crocodile zèbre kangourou os cou moustique éclair passé avenir présent événement ours mensonge voisinage avocat concert caissier',
    f: 'maison eau lune table pomme mère école voiture ville fleur fenêtre porte rue main tête femme fillette sœur fille famille vie rivière ' +
      'terre étoile lumière couleur question réponse idée langue lettre image musique chanson bouteille tasse assiette fourchette cuillère ' +
      'viande soupe tomate banane orange poire fraise cerise vache chèvre poule souris abeille bouche oreille dent voix joie peur guerre force ' +
      'aide erreur banque poste église cuisine cave montre heure minute seconde nuit semaine année chaussure chemise robe chambre chaise lampe ' +
      'pluie neige gare montagne mer forêt île santé expérience habitude valise carte bibliothèque université usine ferme police histoire âme ' +
      'mort vérité liberté loi sécurité faim soif douleur maladie circulation ombre plage vague pierre herbe feuille rose serviette couverture ' +
      'bougie armoire étagère bague veste jupe écharpe décision proposition différence occasion ceinture citrouille huître surprise ' +
      'responsabilité conscience ambition prospérité modestie jalousie restriction fiabilité durabilité aventure science société vitesse ' +
      'éducation relation communauté cause confiance patience curiosité gratitude intention justice égalité réunion facture assurance élection ' +
      'majorité invention recherche réalité exception persévérance solitude enfance jeunesse inondation sécheresse cascade grotte télévision ' +
      'publicité pile salade saucisse pizza farine huile carotte pêche prune pastèque noix crème recette casserole poêle confiture sauce olive ' +
      'crevette araignée fourmi mouche grenouille tortue baleine pieuvre girafe oie grand-mère tante épouse personne foule épaule poitrine peau ' +
      'joue lèvre barbe cheville fièvre toux grippe blessure infirmière hanche douche baignoire cuisinière horloge plante boîte échelle clôture ' +
      'serrure botte sandale cravate poche manche course équipe médaille énigme blague tente vidéo photo radio imprimante enveloppe moto barque ' +
      'fusée route autoroute place tour prison pharmacie boulangerie frontière essence roue glace tempête colline vallée côte boue poussière ' +
      'racine branche graine planète entreprise leçon page phrase grammaire géographie chimie physique paix culture religion politique armée ' +
      'arme victoire pièce dette pauvreté opinion raison information connaissance compétence beauté colère honte culpabilité tristesse amitié ' +
      'naissance fête attention poupée aiguille corde chaîne colle brosse couronne cloche guitare scie vis pelle hache bouilloire allumette ' +
      'ampoule prise poignée remise réception réservation arrivée douane ambassade allergie piqûre ambulance urgence grêle chaleur température ' +
      'météo saison note craie bière clé reine chaussette économie pantoufle gomme règle'
  };
  // French words starting with an h that is "aspiré": le / la, not l'
  var H_ASPIRE = 'hamac haricot hérisson héros hibou haut-parleur hanche hache honte'.split(' ');

  function table(src) { var t = {}; Object.keys(src).forEach(function (g) { src[g].split(/\s+/).forEach(function (w) { if (w) t[w] = g; }); }); return t; }
  var GENDER = { de: table(DE), fr: table(FR) };

  var ARTICLES = { de: { m: 'der', f: 'die', n: 'das' }, fr: { m: 'le', f: 'la' } };
  var INDEF = { m: 'un', f: 'une' };

  /** French words that elide le / la to l': a vowel or a mute h. */
  function elides(w) { return /^[aeiouyàâéèêëîïôûœ]/i.test(w) || (/^h/i.test(w) && H_ASPIRE.indexOf(w) < 0); }

  /** The answer choices for a noun: der / die / das; in French le / la, or un / une where l' would hide the gender. */
  function choices(lang, w) {
    if (lang === 'de') return ['der', 'die', 'das'];
    return elides(w) ? ['un', 'une'] : ['le', 'la'];
  }
  function answer(lang, w) {
    var g = GENDER[lang][w];
    if (lang === 'fr' && elides(w)) return INDEF[g];
    return ARTICLES[lang][g];
  }
  /** The noun with its article, as it is written: "der Hund", "le chien", "l'arbre (un arbre)". */
  function withArticle(lang, w) {
    var g = GENDER[lang][w];
    if (lang === 'fr' && elides(w)) return 'l\'' + w + ' (' + INDEF[g] + ' ' + w + ')';
    return ARTICLES[lang][g] + ' ' + w;
  }

  /** The article shown in front of a noun in the word game: { art, sep } ("der" + space, "l'" + nothing), or null. */
  function article(lang, w) {
    var g = GENDER[lang] && GENDER[lang][w];
    if (!g) return null;
    if (lang === 'fr' && elides(w)) return { art: 'l\u2019', sep: '' };
    return { art: ARTICLES[lang][g], sep: '\u00a0' };
  }

  var DAYS = 'Montag Dienstag Mittwoch Donnerstag Freitag Samstag Sonntag Januar Februar März April Mai Juni Juli August September Oktober November Dezember Frühling Sommer Herbst Winter Norden Süden Osten Westen'.split(' ');
  // rules of thumb: [language, test, gender, English, German]; a hint is shown only when it fits the noun's gender
  var HINTS = [
    ['de', function (w) { return DAYS.indexOf(w) >= 0; }, 'm', 'Days, months, seasons and points of the compass are masculine: der.', 'Wochentage, Monate, Jahreszeiten und Himmelsrichtungen sind maskulin: der.'],
    ['de', function (w) { return /(ung|heit|keit|schaft|ion|tät|ik)$/.test(w); }, 'f', 'Nouns ending in -ung, -heit, -keit, -schaft, -ion, -tät, -ik are feminine: die.', 'Nomen auf -ung, -heit, -keit, -schaft, -ion, -tät, -ik sind feminin: die.'],
    ['de', function (w) { return /(chen|lein)$/.test(w); }, 'n', 'Nouns ending in -chen or -lein are always neuter: das.', 'Nomen auf -chen oder -lein sind immer neutral: das.'],
    ['de', function (w) { return /(um|ment)$/.test(w) && w.length > 4; }, 'n', 'Nouns ending in -um and -ment are usually neuter: das.', 'Nomen auf -um und -ment sind meist neutral: das.'],
    ['de', function (w) { return /^Ge/.test(w) && !/e$/.test(w); }, 'n', 'Many nouns starting with Ge- are neuter: das.', 'Viele Nomen mit Ge- am Anfang sind neutral: das.'],
    ['de', function (w) { return /(ling|ismus|ich|ig|or)$/.test(w); }, 'm', 'Nouns ending in -ling, -ich, -ig, -or, -ismus are masculine: der.', 'Nomen auf -ling, -ich, -ig, -or, -ismus sind maskulin: der.'],
    ['de', function (w) { return /e$/.test(w); }, 'f', 'Most nouns ending in -e are feminine: die.', 'Die meisten Nomen auf -e sind feminin: die.'],
    ['fr', function (w) { return /(tion|sion|té|ette|ure|ance|ence|ise|ade|ée|ie)$/.test(w); }, 'f', 'Nouns ending in -tion, -sion, -té, -ette, -ure, -ance, -ence, -ée, -ie are usually feminine.', 'Nomen auf -tion, -sion, -té, -ette, -ure, -ance, -ence, -ée, -ie sind meist feminin.'],
    ['fr', function (w) { return /(ment|age|eau|isme|eur|ier|oir|on|in|at)$/.test(w); }, 'm', 'Nouns ending in -ment, -age, -eau, -eur, -ier, -oir, -on, -in, -at are usually masculine.', 'Nomen auf -ment, -age, -eau, -eur, -ier, -oir, -on, -in, -at sind meist maskulin.'],
    ['fr', function (w) { return /(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|été|hiver|printemps|automne)$/.test(w); }, 'm', 'Days, months and seasons are masculine.', 'Wochentage, Monate und Jahreszeiten sind maskulin.']
  ];
  /** A rule of thumb that explains the gender, [English, German], or null. A hint the noun breaks is never shown. */
  function hint(lang, w) {
    var g = GENDER[lang][w];
    for (var i = 0; i < HINTS.length; i++) {
      var h = HINTS[i];
      if (h[0] !== lang || !h[1](w)) continue;
      return h[2] === g ? [h[3], h[4]] : null; // first matching rule decides; an exception gets no hint
    }
    return null;
  }

  /** The nouns of a language that have a gender, in word-list order: { idx, word, gender }. */
  function nouns(lang) {
    var out = [], seen = {};
    V.ENTRIES.forEach(function (e, idx) {
      var w = e[lang];
      if (GENDER[lang][w] && !seen[w]) { seen[w] = true; out.push({ idx: idx, lang: lang, word: w, gender: GENDER[lang][w] }); }
    });
    return out;
  }
  var COMMON = 300; // "common words": nouns from the first part of the word list

  /** A round of `n` nouns; ones answered wrongly before come up more often. `known`: word -> { ok, miss }. */
  function round(lang, group, n, known, rng) {
    rng = rng || Math.random; known = known || {};
    var pool = nouns(lang).filter(function (x) { return group !== 'common' || x.idx < COMMON; }), out = [];
    function weight(x) { var k = known[x.word]; if (!k) return 1; return k.miss > 0 ? 1 + 3 * k.miss : k.ok >= 3 ? 0.3 : 1; }
    while (out.length < n && pool.length) {
      var total = 0, ws = pool.map(function (x) { var w = weight(x); total += w; return w; });
      var r = rng() * total, i = 0;
      while (i < pool.length - 1 && r >= ws[i]) { r -= ws[i]; i++; }
      out.push(pool[i]); pool.splice(i, 1);
    }
    return out;
  }

  return {
    LANGS: ['de', 'fr'], GENDER: GENDER, COMMON: COMMON,
    nouns: nouns, choices: choices, answer: answer, withArticle: withArticle, article: article, hint: hint, round: round, elides: elides
  };
});
