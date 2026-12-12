// phoneticsData.js — Master Dataset for Tier 1: El Fundamento (Laboratorio Fonético)
// Engineered strictly for absolute beginners targeting Spanish reading and novel comprehension

export const PURE_VOWELS = [
  {
    letter: 'A',
    ipa: '/a/',
    name: 'a',
    mouth: 'Boca abierta, lengua relajada en el fondo. Mucho más abierta y limpia que la "a" de "father".',
    mouthEn: 'Mouth wide open, tongue relaxed at the bottom. Much more open and clean than the "a" in "father".',
    trap: 'No arrastres la vocal hacia "uh" (/ə/). Nunca se debilita al final de palabra.',
    trapEn: 'Do not drag the vowel into a lazy "uh" (/ə/). Spanish vowels never weaken at word ends.',
    sampleWord: 'ala',
    meaning: 'wing',
    minimalPairs: [
      { es: 'cara', en: 'face', note: 'dos vocales A puras', noteEn: 'two pure A vowels' },
      { es: 'casa', en: 'house', note: 'acústica limpia', noteEn: 'crisp acoustic resonance' }
    ]
  },
  {
    letter: 'E',
    ipa: '/e/',
    name: 'e',
    mouth: 'Media abierta, labios ligeramente estirados en sonrisa. Como en "met", pero sin diptongar hacia "ey".',
    mouthEn: 'Mid-open, lips slightly stretched in a smile. Like "met", but strictly without gliding into "ey".',
    trap: 'Los angloparlantes suelen pronunciarla como /eɪ/ (diptongo). En español es un monoptongo estático.',
    trapEn: 'English speakers often pronounce it as /eɪ/ ("say"). In Spanish, it is a completely frozen single sound.',
    sampleWord: 'eco',
    meaning: 'echo',
    minimalPairs: [
      { es: 'peso', en: 'weight', note: 'E pura /e/', noteEn: 'pure static /e/' },
      { es: 'piso', en: 'floor/apartment', note: 'contraste con I /i/', noteEn: 'contrast with high /i/' }
    ]
  },
  {
    letter: 'I',
    ipa: '/i/',
    name: 'i',
    mouth: 'Boca cerrada, comisuras estiradas. Sonido agudo y brillante como en "see", pero más corto y nítido.',
    mouthEn: 'Closed mouth, corners pulled tight. Sharp, bright sound like "see", but shorter and crisp.',
    trap: 'No la relajes hacia la "i" corta inglesa de "sit" (/ɪ/). Es siempre tensa y aguda.',
    trapEn: 'Do not relax into the short English "i" in "sit" (/ɪ/). It is always tense, high, and razor-sharp.',
    sampleWord: 'isla',
    meaning: 'island',
    minimalPairs: [
      { es: 'vino', en: 'wine / he came', note: 'I tensa pura', noteEn: 'pure tense I' },
      { es: 'vano', en: 'vain', note: 'contraste con A', noteEn: 'contrast with open A' }
    ]
  },
  {
    letter: 'O',
    ipa: '/o/',
    name: 'o',
    mouth: 'Labios firmemente redondeados en óvalo. Como en "law" o el inicio de "boat", sin cerrar en "w".',
    mouthEn: 'Lips firmly rounded in an oval. Like "law" or the start of "boat", without closing into "w".',
    trap: 'No cierres los labios al final (evita /oʊ/). Mantén la posición congelada de inicio a fin.',
    trapEn: 'Do not close your lips at the end (avoid /oʊ/ as in "go"). Keep your mouth shape frozen.',
    sampleWord: 'ojo',
    meaning: 'eye',
    minimalPairs: [
      { es: 'moto', en: 'motorcycle', note: 'dos vocales O redondas', noteEn: 'two round O vowels' },
      { es: 'mata', en: 'he kills / shrub', note: 'contraste con A', noteEn: 'contrast with open A' }
    ]
  },
  {
    letter: 'U',
    ipa: '/u/',
    name: 'u',
    mouth: 'Labios muy redondeados hacia adelante, lengua retraída. Como en "flute", pura y profunda.',
    mouthEn: 'Lips pushed forward and tightly rounded, tongue retracted. Like "flute", deep and pure.',
    trap: 'No agregues nunca el semivocal /j/ ("yu") como en la palabra inglesa "cute". Es /u/ pura.',
    trapEn: 'Never add a "y" sound (/j/) as in English "cute". It is always a direct, unadorned /u/.',
    sampleWord: 'uva',
    meaning: 'grape',
    minimalPairs: [
      { es: 'cura', en: 'priest / cure', note: 'U profunda', noteEn: 'deep pure U' },
      { es: 'cara', en: 'face', note: 'contraste con A', noteEn: 'contrast with open A' }
    ]
  }
];

export const DIPHTHONGS_AND_HIATUS = {
  vowelTypes: {
    strong: ['A', 'E', 'O'],
    weak: ['I', 'U']
  },
  diphthongs: [
    { combo: 'ai / ay', type: 'Fuerte + Débil', typeEn: 'Strong + Weak', sample: 'aire, hay', ipa: '/ai/', desc: 'Se desliza en una sola sílaba.', descEn: 'Glides together in a single syllable.' },
    { combo: 'ei / ey', type: 'Fuerte + Débil', typeEn: 'Strong + Weak', sample: 'peine, rey', ipa: '/ei/', desc: 'Sonido suave en un solo pulso de voz.', descEn: 'Smooth glide in a single breath pulse.' },
    { combo: 'oi / oy', type: 'Fuerte + Débil', typeEn: 'Strong + Weak', sample: 'oigo, hoy', ipa: '/oi/', desc: 'Unión natural.', descEn: 'Natural continuous blend.' },
    { combo: 'ia', type: 'Débil + Fuerte', typeEn: 'Weak + Strong', sample: 'hacia, viaje', ipa: '/ia/', desc: 'La I inicia el impulso hacia la A.', descEn: 'The I kicks off the impulse into the A.' },
    { combo: 'ie', type: 'Débil + Fuerte', typeEn: 'Weak + Strong', sample: 'siente, miedo', ipa: '/ie/', desc: 'Crucial en verbos de novela (*siente, tiene*).', descEn: 'Vital in novel verbs (*feels, has, fears*).' },
    { combo: 'io', type: 'Débil + Fuerte', typeEn: 'Weak + Strong', sample: 'miró, patio', ipa: '/io/', desc: 'Diptongo átono o agudo.', descEn: 'Unstressed or end-stressed diphthong.' },
    { combo: 'ua', type: 'Débil + Fuerte', typeEn: 'Weak + Strong', sample: 'agua, cuándo', ipa: '/ua/', desc: 'Fluidez rápida.', descEn: 'Rapid fluid transition.' },
    { combo: 'ue', type: 'Débil + Fuerte', typeEn: 'Weak + Strong', sample: 'puede, fuego', ipa: '/ue/', desc: 'Raíz irregular de verbos como *poder*.', descEn: 'Irregular root of verbs like *can/to be able*.' },
    { combo: 'uo', type: 'Débil + Fuerte', typeEn: 'Weak + Strong', sample: 'cuota, vacuo', ipa: '/uo/', desc: 'Fusión suave.', descEn: 'Gentle seamless fusion.' }
  ],
  hiatus: [
    {
      rule: 'Dos Vocales Fuertes (A, E, O)',
      ruleEn: 'Two Strong Vowels (A, E, O)',
      explanation: 'Nunca forman diptongo. Se separan obligatoriamente en dos sílabas distintas.',
      explanationEn: 'They never form a diphthong. They are strictly forced apart into two separate syllables.',
      examples: [
        { word: 'teatro', syllables: 'te - a - tro', note: 'E y A son fuertes: 2 sílabas', noteEn: 'E and A are both strong: 2 syllables' },
        { word: 'poema', syllables: 'po - e - ma', note: 'O y E son fuertes: 2 sílabas', noteEn: 'O and E are both strong: 2 syllables' },
        { word: 'caos', syllables: 'ca - os', note: 'A y O son fuertes: 2 sílabas', noteEn: 'A and O are both strong: 2 syllables' }
      ]
    },
    {
      rule: 'Hiato Acentual (Tilde Destructora de Diptongos)',
      ruleEn: 'Accentual Hiatus (Diphthong-Breaking Accent Mark)',
      explanation: 'Cuando la vocal débil (I, U) lleva la fuerza de voz, la tilde rompe el diptongo forzando dos sílabas.',
      explanationEn: 'When the weak vowel (I, U) carries the voice stress, the written accent mark shatters the diphthong into two syllables.',
      examples: [
        { word: 'tío', syllables: 'tí - o', note: 'La tilde en la I rompe la unión con la O', noteEn: 'Accent mark on I shatters union with O' },
        { word: 'país', syllables: 'pa - ís', note: 'La tilde en la I separa A de I', noteEn: 'Accent mark on I separates A from I' },
        { word: 'María', syllables: 'Ma - rí - a', note: 'Doble separación por tilde en la I', noteEn: 'Double separation due to accent on I' },
        { word: 'latía', syllables: 'la - tí - a', note: 'Imperfecto novelístico (*mi corazón latía*)', noteEn: 'Novelistic imperfect (*my heart beat/was beating*)' }
      ]
    }
  ]
};

export const ALPHABET_SOUNDBOARD = [
  { letter: 'A', name: 'a', ipa: '/a/', sample: 'amor', meaning: 'love', desc: 'Vocal pura abierta.', descEn: 'Pure open vowel.' },
  { letter: 'B', name: 'be', ipa: '/b, β/', sample: 'beso', meaning: 'kiss', desc: 'Idéntica a la V en pronunciación.', descEn: 'Identical to V in Spanish pronunciation.' },
  { letter: 'C', name: 'ce', ipa: '/k, θ, s/', sample: 'casa / cielo', meaning: 'house / sky', desc: 'Camaleón: dura ante A/O/U, suave ante E/I.', descEn: 'Chameleon: hard before A/O/U, soft before E/I.' },
  { letter: 'D', name: 'de', ipa: '/d, ð/', sample: 'duda', meaning: 'doubt', desc: 'Dental: la lengua toca los dientes superiores, sin expulsión de aire.', descEn: 'Dental: tongue touches upper teeth, with zero air puff.' },
  { letter: 'E', name: 'e', ipa: '/e/', sample: 'escapar', meaning: 'to escape', desc: 'Vocal media pura sin diptongar.', descEn: 'Pure mid vowel, never gliding into "ey".' },
  { letter: 'F', name: 'efe', ipa: '/f/', sample: 'fuerza', meaning: 'force', desc: 'Labiodental fricativa, igual que en inglés.', descEn: 'Labiodental fricative, same as in English.' },
  { letter: 'G', name: 'ge', ipa: '/g, x/', sample: 'gato / gente', meaning: 'cat / people', desc: 'Camaleón: suave ante A/O/U, rasposa ante E/I.', descEn: 'Chameleon: soft before A/O/U, raspy before E/I.' },
  { letter: 'H', name: 'hache', ipa: 'muda', sample: 'hablar', meaning: 'to speak', desc: '100% silenciosa. "Hablar" suena exactamente como "ablar".', descEn: '100% silent. "Hablar" sounds exactly like "ablar".' },
  { letter: 'I', name: 'i', ipa: '/i/', sample: 'ira', meaning: 'rage', desc: 'Vocal cerrada aguda y tensa.', descEn: 'High closed vowel, tense and bright.' },
  { letter: 'J', name: 'jota', ipa: '/x/', sample: 'jurar', meaning: 'to swear', desc: 'Sonido gutural de garganta, fricativo velar.', descEn: 'Throaty guttural sound, velar fricative.' },
  { letter: 'K', name: 'ka', ipa: '/k/', sample: 'kilo', meaning: 'kilo', desc: 'Poco frecuente, reservada para extranjerismos.', descEn: 'Rare letter, reserved for foreign loanwords.' },
  { letter: 'L', name: 'ele', ipa: '/l/', sample: 'luna', meaning: 'moon', desc: 'Alveolar clara, no la "dark L" inglesa de fondo.', descEn: 'Clear alveolar L, not the heavy English "dark L".' },
  { letter: 'M', name: 'eme', ipa: '/m/', sample: 'madre', meaning: 'mother', desc: 'Bilabial nasal.', descEn: 'Bilabial nasal.' },
  { letter: 'N', name: 'ene', ipa: '/n/', sample: 'noche', meaning: 'night', desc: 'Alveolar nasal.', descEn: 'Alveolar nasal.' },
  { letter: 'Ñ', name: 'eñe', ipa: '/ɲ/', sample: 'sueño', meaning: 'dream', desc: 'Letra emblemática. Sonido palatal nasal como "canyon" o "gn" en francés.', descEn: 'Emblematic letter. Palatal nasal sound like "canyon" or "gn" in lasagna.' },
  { letter: 'O', name: 'o', ipa: '/o/', sample: 'oscuro', meaning: 'dark', desc: 'Vocal redonda fija sin cierre en W.', descEn: 'Fixed round vowel, never closing into a W sound.' },
  { letter: 'P', name: 'pe', ipa: '/p/', sample: 'piel', meaning: 'skin', desc: 'Oclusiva sorda bilabial, sin aspiración de aire.', descEn: 'Voiceless bilabial stop, clean and without air aspiration.' },
  { letter: 'Q', name: 'cu', ipa: '/k/', sample: 'querer', meaning: 'to want/love', desc: 'Siempre acompañada de "u" silenciosa: que, qui.', descEn: 'Always paired with a silent "u": que, qui.' },
  { letter: 'R', name: 'erre', ipa: '/ɾ, r/', sample: 'pero / perro', meaning: 'but / dog', desc: 'Flap simple medial vs Trill vibrante inicial/doble.', descEn: 'Single tap flap medial vs rolling trill initial/double.' },
  { letter: 'S', name: 'ese', ipa: '/s/', sample: 'secreto', meaning: 'secret', desc: 'Sibilante sorda.', descEn: 'Voiceless sibilant.' },
  { letter: 'T', name: 'te', ipa: '/t/', sample: 'tierra', meaning: 'earth', desc: 'Dental pura: punta de lengua contra incisivos, cero soplo.', descEn: 'Pure dental: tongue tip firmly on upper teeth, zero air puff.' },
  { letter: 'U', name: 'u', ipa: '/u/', sample: 'único', meaning: 'unique', desc: 'Vocal cerrada redondeada.', descEn: 'Deep rounded closed vowel.' },
  { letter: 'V', name: 'uve', ipa: '/b, β/', sample: 'verdad', meaning: 'truth', desc: '¡Suena exactamente igual que la B en español!', descEn: 'Sounds exactly identical to the B in Spanish!' },
  { letter: 'W', name: 'uve doble', ipa: '/w/', sample: 'web', meaning: 'web', desc: 'Préstamos lingüísticos.', descEn: 'Used exclusively in foreign loanwords.' },
  { letter: 'X', name: 'equis', ipa: '/ks, s/', sample: 'éxito', meaning: 'success', desc: 'Sonido /ks/ entre vocales.', descEn: '/ks/ sound between vowels.' },
  { letter: 'Y', name: 'i griega / ye', ipa: '/ʝ, i/', sample: 'ya / y', meaning: 'already / and', desc: 'Consonante /ʝ/ ante vocal, vocal /i/ cuando está sola.', descEn: 'Consonant /ʝ/ before vowels, vowel /i/ when isolated.' },
  { letter: 'Z', name: 'zeta', ipa: '/θ, s/', sample: 'zona', meaning: 'zone', desc: 'Como "th" en "think" en España (/θ/), o "s" en Latinoamérica.', descEn: 'Like "th" in "think" in Spain (/θ/), or "s" in Latin America.' }
];

export const CHAMELEON_RULES = [
  {
    id: 'c_qu',
    title: 'El Camaleón C y la Ortografía QU',
    titleEn: 'The Chameleon C and QU Spelling Rules',
    summary: 'La letra C cambia de sonido radicalmente según la vocal que le siga.',
    summaryEn: 'The letter C changes sound completely depending on the vowel that follows it.',
    rules: [
      {
        sound: 'Sonido Fuerte /k/ (como K)',
        soundEn: 'Hard Sound /k/ (like K)',
        combinations: 'CA, CO, CU',
        examples: ['cama', 'corazón', 'culpa'],
        spellingTrap: 'Ante E o I, el sonido /k/ NO se escribe con C; se escribe obligatoriamente con QU: que, qui (queso, quiero).',
        spellingTrapEn: 'Before E or I, the /k/ sound is NEVER written with C; it must be written with QU: que, qui (queso, quiero).'
      },
      {
        sound: 'Sonido Suave /s/ o /θ/ (como S o TH)',
        soundEn: 'Soft Sound /s/ or /θ/ (like S or TH)',
        combinations: 'CE, CI',
        examples: ['cena', 'cielo', 'hacer'],
        spellingTrap: 'Para mantener el sonido suave ante A, O, U, se utiliza la Z: zapato, corazón, azul.',
        spellingTrapEn: 'To keep the soft sound before A, O, U, Spanish uses Z: zapato, corazón, azul.'
      }
    ],
    interactiveMatrix: [
      { combo: 'ca', ipa: '/ka/', sample: 'cara' },
      { combo: 'que', ipa: '/ke/', sample: 'querer' },
      { combo: 'qui', ipa: '/ki/', sample: 'química' },
      { combo: 'co', ipa: '/ko/', sample: 'correr' },
      { combo: 'cu', ipa: '/ku/', sample: 'culpa' }
    ]
  },
  {
    id: 'g_gu_gu_dieresis',
    title: 'La Trilogía de la G: G, GU y GÜ',
    titleEn: 'The G Trilogy: G, GU and GÜ',
    summary: 'La letra G tiene 4 niveles acústicos según su vocal acompañante.',
    summaryEn: 'The letter G has 4 acoustic levels depending on its accompanying vowel.',
    rules: [
      {
        sound: 'Sonido Suave /g/ (como "go")',
        soundEn: 'Soft Sound /g/ (as in "go")',
        combinations: 'GA, GO, GU',
        examples: ['gato', 'gota', 'gusto'],
        spellingTrap: 'Sonido natural de garganta relajada.',
        spellingTrapEn: 'Natural voiced throat sound, relaxed and open.'
      },
      {
        sound: 'Sonido Fuerte /x/ (como la J)',
        soundEn: 'Hard Sound /x/ (like Spanish J)',
        combinations: 'GE, GI',
        examples: ['gente', 'girar', 'proteger'],
        spellingTrap: 'Rasposo como la J: "gente" se pronuncia igual que si empezara con J.',
        spellingTrapEn: 'Raspy like Spanish J: "gente" sounds exactly as if it began with J.'
      },
      {
        sound: 'La U Protectora Silenciosa: /ge/, /gi/',
        soundEn: 'The Silent Protective U: /ge/, /gi/',
        combinations: 'GUE, GUI',
        examples: ['guerra', 'guitarra', 'conseguir'],
        spellingTrap: 'La U aquí es muda. Solo sirve para que la G no suene como J.',
        spellingTrapEn: 'The U here is 100% silent. It exists only to shield G from turning into J.'
      },
      {
        sound: 'La Diéresis Despertadora: GÜ',
        soundEn: 'The Awakening Diaeresis: GÜ',
        combinations: 'GÜE, GÜI',
        examples: ['vergüenza', 'bilingüe', 'pingüino'],
        spellingTrap: 'Los dos puntos (diéresis) obligan a que la U SÍ se pronuncie (/gwe/, /gwi/).',
        spellingTrapEn: 'The two dots (diaeresis) force the U to awaken and be spoken (/gwe/, /gwi/).'
      }
    ],
    interactiveMatrix: [
      { combo: 'ga', ipa: '/ga/', sample: 'gastar' },
      { combo: 'gue', ipa: '/ge/', sample: 'guerra' },
      { combo: 'gui', ipa: '/gi/', sample: 'guía' },
      { combo: 'go', ipa: '/go/', sample: 'golpe' },
      { combo: 'gu', ipa: '/gu/', sample: 'guardar' },
      { combo: 'güe', ipa: '/gwe/', sample: 'vergüenza' }
    ]
  },
  {
    id: 'r_rr',
    title: 'El Desafío del Trino: R vs RR',
    titleEn: 'The Trill Challenge: R vs RR',
    summary: 'La vibración de la lengua define el significado de palabras cruciales.',
    summaryEn: 'Tongue vibration completely shifts the meaning of crucial Spanish words.',
    rules: [
      {
        sound: 'Vibrante Simple /ɾ/ (Alveolar Tap)',
        soundEn: 'Single Tap /ɾ/ (Alveolar Tap)',
        combinations: 'R entre vocales',
        examples: ['pero (but)', 'caro (expensive)', 'mira (look)'],
        spellingTrap: 'La punta de la lengua golpea el paladar una sola vez, como la "tt" en "butter" en inglés americano.',
        spellingTrapEn: 'The tip of the tongue taps the palate once, like the "tt" in American English "butter".'
      },
      {
        sound: 'Vibrante Múltiple /r/ (Trill)',
        soundEn: 'Multiple Rolling Trill /r/ (Trill)',
        combinations: 'RR entre vocales, o R al INICIO de palabra',
        examples: ['perro (dog)', 'carro (car)', 'Rosa (nombre)', 'rey (king)'],
        spellingTrap: '¡Regla de Oro! La R inicial de palabra SIEMPRE se trina fuerte, aunque se escriba con una sola R.',
        spellingTrapEn: 'Golden Rule! An R at the beginning of a word is ALWAYS strongly rolled, even if written with a single R.'
      }
    ],
    interactiveMatrix: [
      { combo: 'pero', ipa: '/ˈpe.ɾo/', meaning: 'but (tap simple)', sample: 'pero' },
      { combo: 'perro', ipa: '/ˈpe.ro/', meaning: 'dog (trill doble)', sample: 'perro' },
      { combo: 'caro', ipa: '/ˈka.ɾo/', meaning: 'expensive (tap)', sample: 'caro' },
      { combo: 'carro', ipa: '/ˈka.ro/', meaning: 'car (trill)', sample: 'carro' },
      { combo: 'Rosa', ipa: '/ˈro.sa/', meaning: 'R inicial = trill fuerte', sample: 'rosa' }
    ]
  },
  {
    id: 'b_v_h',
    title: 'Los Gemelos B/V y la Silenciosa H',
    titleEn: 'The B/V Identical Twins & Silent H',
    summary: 'Dos mitos angloparlantes desmentidos por la Real Academia Española (RAE).',
    summaryEn: 'Two English-speaker myths debunked by the Royal Spanish Academy (RAE).',
    rules: [
      {
        sound: 'B y V Suenan Idénticas',
        soundEn: 'B and V Sound Completely Identical',
        combinations: 'B = V (/b/ o /β/)',
        examples: ['basta / vasta', 'tubo (pipe) / tuvo (he had)'],
        spellingTrap: 'En español no existe la distinción labiodental inglesa de "v" vs "b". Ambas se pronuncian con los dos labios.',
        spellingTrapEn: 'In Spanish there is no English lip-to-teeth "v" distinction. Both letters are produced strictly with both lips.'
      },
      {
        sound: 'La H es 100% Muda',
        soundEn: 'The H is 100% Silent',
        combinations: 'H inicial o intercalada',
        examples: ['hola', 'hielo', 'ahora', 'alcohol'],
        spellingTrap: 'Nunca la aspires como en inglés ("hat"). "Ahora" se pronuncia literalmente como "a-o-ra".',
        spellingTrapEn: 'Never aspirate it like English "hat". "Ahora" is pronounced literally as pure "a-o-ra".'
      }
    ],
    interactiveMatrix: [
      { combo: 'tubo', ipa: '/ˈtu.βo/', meaning: 'pipe (sustantivo)', sample: 'tubo' },
      { combo: 'tuvo', ipa: '/ˈtu.βo/', meaning: 'he had (verbo tener)', sample: 'tuvo' },
      { combo: 'hola', ipa: '/ˈo.la/', meaning: 'hello (H muda)', sample: 'hola' },
      { combo: 'ahora', ipa: '/a.ˈo.ɾa/', meaning: 'now (H medial muda)', sample: 'ahora' }
    ]
  }
];

export const STRESS_RULES = [
  {
    type: 'Agudas',
    position: 'Última sílaba',
    positionEn: 'Last syllable',
    rule: 'Llevan tilde SÓLO si terminan en vocal, en N o en S.',
    ruleEn: 'Carries an accent mark ONLY if ending in a vowel, N, or S.',
    withoutTilde: ['hablar', 'pared', 'reloj', 'Madrid'],
    withTilde: ['corazón', 'café', 'está', 'miró', 'quizás'],
    storyContext: 'Todos los pretéritos de tercera persona en novelas son agudos con tilde (*miró, escapó, juró*).',
    storyContextEn: 'All third-person preterite novel verbs are end-stressed with an accent mark (*looked, escaped, swore*).'
  },
  {
    type: 'Llanas / Graves',
    position: 'Penúltima sílaba (la gran mayoría del español)',
    positionEn: 'Penultimate syllable (vast majority of Spanish words)',
    rule: 'Llevan tilde SÓLO si NO terminan en vocal, en N ni en S.',
    ruleEn: 'Carries an accent mark ONLY if it does NOT end in a vowel, N, or S.',
    withoutTilde: ['casa', 'libro', 'tienen', 'escapas', 'sientes'],
    withTilde: ['fácil', 'árbol', 'difícil', 'cárcel', 'líder'],
    storyContext: 'El 80% de las palabras españolas son llanas naturales sin tilde porque terminan en vocal o en -s (*sientes, puedes*).',
    storyContextEn: '80% of Spanish words are natural llanas without accent marks because they end in vowels or -s (*you feel, you can*).'
  },
  {
    type: 'Esdrújulas',
    position: 'Antepenúltima sílaba',
    positionEn: 'Antepenultimate (third-to-last) syllable',
    rule: 'SIEMPRE llevan tilde. Sin ninguna excepción en el idioma.',
    ruleEn: 'ALWAYS carries an accent mark. Absolutely zero exceptions in Spanish.',
    withoutTilde: [],
    withTilde: ['música', 'rápido', 'peligro', 'último', 'lágrima', 'teléfono'],
    storyContext: 'Palabras dramáticas y de tensión novelística (*lágrimas, pánico, música*).',
    storyContextEn: 'Dramatic high-tension novel words (*tears, panic, music*).'
  }
];

export const SINALEFA_DRILLS = [
  {
    phrase: 'de acuerdo',
    phonetic: '[dja-kwer-do]',
    meaning: 'agreed / in agreement',
    explanation: 'La E final se fusiona con la A inicial en un solo impulso vocálico continuo.',
    explanationEn: 'The final E seamlessly merges with the initial A in one continuous vocal flow.'
  },
  {
    phrase: 'su amigo',
    phonetic: '[swa-mi-go]',
    meaning: 'his/her friend',
    explanation: 'La U final se convierte en un deslizamiento semivocálico /w/ ante la A.',
    explanationEn: 'The final U turns into a smooth semivocalic glide /w/ before the A.'
  },
  {
    phrase: 'no está aquí',
    phonetic: '[nwe-sta-ki]',
    meaning: 'he/she is not here',
    explanation: 'Triple fusión de vocales consecutivas a velocidad natural en diálogos de novela.',
    explanationEn: 'Triple consecutive vowel merge at natural conversational novel dialogue speed.'
  },
  {
    phrase: 'lo que sientes',
    phonetic: '[lo-ke-sjen-tes]',
    meaning: 'what you feel',
    explanation: 'Ritmo silábico constante sin pausas glotales entre palabras.',
    explanationEn: 'Steady syllable-timed rhythm with no glottal stops between words.'
  }
];

export const SENTENCE_GENESIS_BLOCKS = {
  subjects: [
    { word: 'Noah', role: 'Sujeto (Nombre)', roleEn: 'Subject (Protagonist)', translation: 'Noah (protagonista)' },
    { word: 'Nick', role: 'Sujeto (Nombre)', roleEn: 'Subject (Co-lead)', translation: 'Nick (coprotagonista)' },
    { word: '(Yo)', role: 'Sujeto Tácito (Omitido)', roleEn: 'Implied Subject ("I")', translation: 'I (implied in verb)' },
    { word: '(Tú)', role: 'Sujeto Tácito (Omitido)', roleEn: 'Implied Subject ("You")', translation: 'You (implied in verb)' }
  ],
  verbs: [
    { word: 'siente', role: 'Verbo (Presente)', roleEn: 'Verb (Present: He/She)', translation: 'feels (de sentir)' },
    { word: 'siento', role: 'Verbo (1ª persona)', roleEn: 'Verb (Present: I feel)', translation: 'I feel' },
    { word: 'sientes', role: 'Verbo (2ª persona)', roleEn: 'Verb (Present: You feel)', translation: 'you feel' },
    { word: 'escapó', role: 'Verbo (Pretérito)', roleEn: 'Verb (Preterite Past: Escaped)', translation: 'escaped (de escapar)' },
    { word: 'escapa', role: 'Verbo (Presente)', roleEn: 'Verb (Present: Escapes)', translation: 'escapes' },
    { word: 'miró', role: 'Verbo (Pretérito)', roleEn: 'Verb (Preterite Past: Looked)', translation: 'looked at (de mirar)' }
  ],
  negations: [
    { word: 'no', role: 'Partícula Negativa', roleEn: 'Negative Particle', translation: 'not (placed right before verb)' }
  ],
  objects: [
    { word: 'el miedo', role: 'Complemento Directo', roleEn: 'Direct Object', translation: 'the fear' },
    { word: 'la verdad', role: 'Complemento Directo', roleEn: 'Direct Object', translation: 'the truth' },
    { word: 'de la mansión', role: 'Complemento Circunstancial', roleEn: 'Prepositional Object', translation: 'from the mansion' },
    { word: 'a los ojos', role: 'Complemento Circunstancial', roleEn: 'Prepositional Object', translation: 'in the eyes' }
  ],
  punctuation: ['¿', '?', '¡', '!']
};
