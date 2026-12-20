/* Learning path: the vocabulary grouped by topic. Each topic is one section of the path with 5 stages:
   stages 1-4 teach a quarter of the topic's words each, stage 5 is a test over the whole topic.
   Words are named by their English entry in vocab.js (the id used everywhere). Usable in browser (window.Topics) and Node. */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) module.exports = factory();
  else root.Topics = factory();
})(typeof self !== 'undefined' ? self : this, function () {
  var STAGES = 5, LEARN_STAGES = 4;
  var TEST_MAX = 12;            // words in the stage 5 test
  var REVIEW_EXTRA = 2;         // earlier words of the topic mixed into stages 2-4
  var SECONDS_PER_PAIR = 9;
  var PENALTY = 3;

  function w(s) { return s.split('|'); }

  // [id, icon, English name, German name, words] in path order (easy topics first)
  var LIST = [
    ['greetings', '👋', 'Greetings', 'Begrüßung', w("Hello!|Good morning!|Good evening!|Good night!|Goodbye!|See you later!|See you tomorrow!|How are you?|I'm fine, thanks.|And you?|Nice to meet you!|What's your name?|My name is …|Where are you from?|I come from …|How old are you?|Thank you!|Thank you very much!|You're welcome!|Please!|Sorry!|Excuse me, …|No problem!|Yes|No|Of course!|Maybe|Welcome!|See you soon!|Have a nice day!")],
    ['family', '👪', 'Family & people', 'Familie & Menschen', w("mother|father|friend|child|man|woman|boy|girl|brother|sister|son|daughter|family|name|parents|grandmother|grandfather|uncle|aunt|cousin|baby|husband|wife|grandchild|adult|person|people|neighbor|guest|partner|stranger")],
    ['food', '🍞', 'Food & drink', 'Essen & Trinken', w("water|bread|milk|wine|cheese|meat|egg|rice|soup|coffee|tea|beer|juice|butter|honey|pasta|cake|sugar|salt|salad|sandwich|pizza|sausage|ham|chocolate|ice cream|cookie|cream|yogurt|jam|sauce|oil|pepper|flour")],
    ['fruit', '🍎', 'Fruit & vegetables', 'Obst & Gemüse', w("apple|potato|tomato|onion|banana|orange|pear|grape|strawberry|cherry|vegetable|fruit|garlic|carrot|cucumber|cabbage|bean|mushroom|lemon|peach|plum|pineapple|watermelon|nut|olive|pumpkin")],
    ['numbers', '🔢', 'Numbers & colours', 'Zahlen & Farben', w("one|two|three|four|five|six|seven|eight|nine|ten|zero|eleven|twelve|twenty|thirty|fifty|hundred|thousand|million|number|colour|red|blue|green|yellow|black|white|brown|grey|purple|colourful")],
    ['home', '🏠', 'At home', 'Zuhause', w("house|window|door|table|room|bed|chair|lamp|mirror|kitchen|bathroom|roof|wall|stairs|cellar|key|apartment|sofa|cupboard|shelf|carpet|curtain|blanket|pillow|fridge|floor|ceiling|corner|garage|balcony|toilet|shower|bathtub|sink|tap|stove|washing machine|drawer|armchair|desk|clock|vase|attic|elevator|gate|lock|fence")],
    ['clothes', '👕', 'Clothes', 'Kleidung', w("shoe|shirt|trousers|dress|hat|jacket|coat|sock|cap|skirt|scarf|glasses|ring|glove|belt|boot|sandal|tie|button|pocket|sweater|pajamas|swimsuit|wallet|necklace|earring|bracelet|uniform|sleeve|slipper")],
    ['pets', '🐶', 'Pets & farm animals', 'Haus- & Hoftiere', w("cat|dog|pig|cow|sheep|goat|chicken|mouse|rabbit|duck|bird|fish|horse|farm|farmer|donkey|bull|lamb|goose|pigeon|bee|fly|ant|spider|snail|worm|hedgehog|squirrel|butterfly|frog")],
    ['time', '📅', 'Time & calendar', 'Zeit & Kalender', w("time|hour|minute|second|morning|evening|night|day|week|year|Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|January|February|March|April|May|June|July|August|September|October|November|December|weekend|today|tomorrow|yesterday|noon|midnight|calendar|watch|What time is it?|early|late|century|moment|age")],
    ['body', '🖐️', 'Body', 'Körper', w("hand|head|body|mouth|ear|tooth|hair|face|finger|back|belly|blood|heart|eye|nose|foot|knee|shoulder|neck|skin|bone|brain|stomach|lip|cheek|chin|beard|thumb|elbow|toe|wrist|chest|lung|fingernail|ankle|heel|forehead|eyebrow|hip")],
    ['health', '🩺', 'Health', 'Gesundheit', w("sick|tired|health|doctor|hospital|pain|illness|medicine|healthy|nurse|dentist|fever|cough|flu|wound|pill|headache|allergy|injection|bandage|ambulance|emergency|accident|pharmacy|I'm tired.|Get well soon!|Call a doctor!|Help!|to breathe|to sneeze|to feel|to rest")],
    ['city', '🏙️', 'In the city', 'In der Stadt', w("city|street|village|park|church|bridge|museum|theatre|cinema|cafe|library|post office|square|tower|palace|stadium|zoo|prison|cemetery|port|neighbourhood|police|crowded|noise|Where is …?|I'm lost.")],
    ['transport', '🚌', 'Transport', 'Verkehr', w("car|bus|bicycle|train|ship|airplane|boat|taxi|tram|subway|motorcycle|truck|helicopter|rocket|road|highway|crossroads|traffic light|sidewalk|parking|traffic|petrol|wheel|driver|to drive|to ride|to fly")],
    ['shopping', '🛒', 'Shopping & money', 'Einkaufen & Geld', w("money|shop|market|supermarket|bakery|bank|price|coin|cash|discount|receipt|cashier|shopping cart|package|debt|expensive|cheap|to buy|to sell|to pay|to cost|to spend|to save money|How much does it cost?|I would like …")],
    ['holiday', '🏖️', 'Holiday & travel', 'Urlaub & Reisen', w("holiday|hotel|trip|beach|ticket|suitcase|passport|map|airport|station|tourist|visitor|luggage|guide|reception|reservation|flight|delay|platform|departure|arrival|customs|embassy|visa|tent|picnic|postcard|camera|adventure|to travel|to visit|to arrive|to leave|Have a good trip!|Where is the toilet?")],
    ['school', '🎒', 'School', 'Schule', w("school|book|teacher|pupil|student|lesson|exam|homework|grade|classroom|blackboard|chalk|pencil|pen|paper|eraser|ruler|notebook|page|mathematics|geography|chemistry|physics|university|education|science|to learn|to teach|to study|to read|to write|to count")],
    ['work', '💼', 'Work & jobs', 'Arbeit & Berufe', w("work|job|office|boss|factory|colleague|company|customer|employee|interview|meeting|contract|salary|invoice|tax|insurance|cook|artist|soldier|lawyer|engineer|waiter|writer|singer|actor|pilot|firefighter|to work|to earn|busy|success|responsibility")],
    ['weather', '🌦️', 'Weather & seasons', 'Wetter & Jahreszeiten', w("sun|rain|snow|cloud|wind|hot|cold|warm|wet|dry|summer|winter|spring|autumn|season|fog|ice|frost|storm|thunderstorm|lightning|thunder|rainbow|hail|heat|temperature|weather forecast|climate|umbrella|What's the weather like?")],
    ['nature', '🌳', 'Nature', 'Natur', w("tree|flower|river|lake|moon|star|sky|earth|fire|air|mountain|sea|forest|island|field|garden|grass|leaf|rose|stone|sand|wave|plant|hill|valley|rock|coast|ocean|pond|mud|root|branch|bush|seed|landscape|desert|glacier|waterfall|cave|volcano|earthquake|flood|drought|planet|sunrise|sunset")],
    ['hobbies', '⚽', 'Hobbies & sport', 'Hobbys & Sport', w("music|song|movie|game|ball|football|tennis|race|team|player|goal|referee|medal|hobby|chess|puzzle|guitar|piano|drum|concert|toy|doll|ski|to play|to sing|to dance|to swim|to run|to jump|to draw|to paint")],
    ['restaurant', '🍽️', 'Cooking & restaurant', 'Kochen & Restaurant', w("restaurant|breakfast|lunch|dinner|meal|dessert|recipe|cup|plate|glass|bottle|knife|fork|spoon|bowl|napkin|pot|pan|oven|hungry|sweet|sour|bitter|salty|tasty|spicy|to eat|to drink|to cook|to boil|to fry|to bake|to taste|I'm hungry.|I'm thirsty.|Enjoy your meal!|Cheers!|The bill, please.")],
    ['language', '💬', 'Language & talking', 'Sprache & Gespräch', w("word|language|letter|question|answer|sentence|grammar|vocabulary|dictionary|alphabet|to speak|to say|to ask|to answer|to repeat|to translate|to spell|to pronounce|I understand.|I don't understand.|I don't know.|Can you repeat that?|Please speak slowly.|Do you speak English?|I speak a little …|What does this mean?|How do you say … ?")],
    ['feelings', '😊', 'Feelings & character', 'Gefühle & Charakter', w("happy|sad|love|joy|fear|anger|hope|courage|sadness|shame|loneliness|jealousy|patience|curiosity|angry|proud|shy|nervous|calm|lazy|brave|clever|stupid|friendly|polite|honest|funny|serious|lonely|to love|to laugh|to cry|to smile|to like|to hate|I love you.|I like it.")],
    ['wild', '🦁', 'Wild animals', 'Wilde Tiere', w("bear|wolf|fox|lion|elephant|monkey|snake|tiger|giraffe|zebra|kangaroo|camel|deer|owl|eagle|parrot|penguin|swan|whale|dolphin|shark|octopus|crocodile|turtle|mosquito|oyster|shrimp")],
    ['media', '📱', 'Phone & internet', 'Handy & Internet', w("phone|computer|internet|website|email|message|password|screen|keyboard|printer|video|photo|radio|television|news|newspaper|magazine|advertisement|battery|charger|cable|headphones|loudspeaker|mailbox|stamp|envelope|to call|to send|to download|to print|to delete")],
    ['things', '🧰', 'Things & tools', 'Dinge & Werkzeug', w("bag|box|basket|bucket|broom|ladder|soap|towel|candle|scissors|tool|hammer|nail|screwdriver|vacuum cleaner|toothbrush|toothpaste|shampoo|comb|brush|needle|thread|rope|chain|glue|saw|screw|shovel|axe|kettle|freezer|microwave|match|lighter|light bulb|switch|socket|handle|backpack|perfume")],
    ['celebrations', '🎉', 'Celebrations', 'Feste & Feiern', w("gift|birthday|wedding|marriage|birth|surprise|friendship|party|to celebrate|to invite|to thank|to kiss|to marry|Happy birthday!|Congratulations!|Good luck!")],
    ['society', '🏛️', 'Society & politics', 'Gesellschaft & Politik', w("country|world|king|queen|mayor|president|government|politics|election|majority|law|justice|equality|freedom|peace|war|army|weapon|victory|crime|thief|citizen|society|community|culture|religion|economy|environment|poverty|border")]
  ];

  var TOPICS = LIST.map(function (t) { return { id: t[0], icon: t[1], name: { en: t[2], de: t[3] }, words: t[4] }; });
  var byId = {}; TOPICS.forEach(function (t) { byId[t.id] = t; });

  /** The topic's name in the player's language (English when there is no translation). */
  function name(topic, lang) { return topic.name[lang] || topic.name[lang === 'bar' ? 'de' : 'en']; }

  /** Splits `n` words into LEARN_STAGES nearly equal chunks: returns [start, end) per stage 1..4. */
  function chunks(n) {
    var r = [], base = Math.floor(n / LEARN_STAGES), extra = n % LEARN_STAGES, at = 0;
    for (var i = 0; i < LEARN_STAGES; i++) { var len = base + (i < extra ? 1 : 0); r.push([at, at + len]); at += len; }
    return r;
  }

  function shuffle(arr, rng) {
    rng = rng || Math.random;
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(rng() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  }

  /**
   * The words (ids) of one stage. Stages 1-4: that stage's quarter of the topic plus up to two words
   * from earlier stages (weak ones first). Stage 5: a test over the whole topic, weak words first.
   * `weak` (optional): ids the player still gets wrong.
   */
  function stageWords(topic, stage, rng, weak) {
    var words = topic.words, isWeak = {};
    (weak || []).forEach(function (k) { isWeak[k] = true; });
    function weakFirst(list) {
      var s = shuffle(list, rng);
      return s.filter(function (k) { return isWeak[k]; }).concat(s.filter(function (k) { return !isWeak[k]; }));
    }
    if (stage >= STAGES) return shuffle(weakFirst(words).slice(0, TEST_MAX), rng);
    var c = chunks(words.length)[stage - 1];
    var fresh = words.slice(c[0], c[1]);
    var earlier = weakFirst(words.slice(0, c[0])).slice(0, REVIEW_EXTRA);
    return shuffle(fresh.concat(earlier), rng);
  }

  /** Round parameters for a stage with `pairs` words (same shape as Levels.params). */
  function params(pairs) {
    return { level: 0, pairs: pairs, distractors: 0, time: pairs * SECONDS_PER_PAIR, penalty: PENALTY };
  }

  /** The words a stage teaches for the first time (none in the test). */
  function newWords(topic, stage) {
    if (stage >= STAGES) return [];
    var c = chunks(topic.words.length)[stage - 1];
    return topic.words.slice(c[0], c[1]);
  }

  /**
   * Stage state from saved progress `done` (topic id -> number of stages cleared).
   * Every section is open, so you can start with the topic you need; within a section
   * the stages open one after the other. Returns 'done', 'current' or 'locked'.
   */
  function stageState(done, topicId, stage) {
    var n = (done && done[topicId]) || 0;
    return stage <= n ? 'done' : stage === n + 1 ? 'current' : 'locked';
  }

  return { STAGES: STAGES, TOPICS: TOPICS, byId: byId, name: name, chunks: chunks, stageWords: stageWords,
           newWords: newWords, params: params, stageState: stageState };
});
