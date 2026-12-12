// conjugationMatrixData.js — Master Spanish Morphology & Linguistic Traps Dataset
// Engineered specifically for Culpables Trilogy literary acquisition & RAE standard compliance

export const CONJUGATION_VERBS = [
  // --- HIGH FREQUENCY IRREGULARS (THE NARRATIVE PILLARS) ---
  {
    id: 'ser',
    infinitive: 'ser',
    english: 'to be (essential nature, identity, origin)',
    type: 'irregular',
    novelFrequency: 'Ultra High (Essential)',
    novelContext: 'Define la esencia de Noah y Nick: "Nick era peligroso, pero yo no era una cobarde."',
    paradigms: {
      presente: ['soy', 'eres', 'es', 'somos', 'sois', 'son'],
      preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfecto: ['era', 'eras', 'era', 'éramos', 'erais', 'eran'],
      subjuntivo: ['sea', 'seas', 'sea', 'seamos', 'seáis', 'sean'],
      futuro: ['seré', 'serás', 'será', 'seremos', 'seréis', 'serán']
    },
    irregularNotes: 'Formas completamente supletivas en Pretérito (fui) e Imperfecto (era).'
  },
  {
    id: 'estar',
    infinitive: 'estar',
    english: 'to be (state, condition, location)',
    type: 'irregular',
    novelFrequency: 'Ultra High (Essential)',
    novelContext: 'Describe estados emocionales y ubicación en la mansión: "Estaba agotada y la casa estaba en silencio."',
    paradigms: {
      presente: ['estoy', 'estás', 'está', 'estamos', 'estáis', 'están'],
      preterito: ['estuve', 'estuviste', 'estuvo', 'estuvimos', 'estuvisteis', 'estuvieron'],
      imperfecto: ['estaba', 'estabas', 'estaba', 'estábamos', 'estabais', 'estaban'],
      subjuntivo: ['esté', 'estés', 'esté', 'estemos', 'estéis', 'estén'],
      futuro: ['estaré', 'estarás', 'estará', 'estaremos', 'estaréis', 'estarán']
    },
    irregularNotes: 'Raíz fuerte en Pretérito: estuv- con terminaciones átonas (-e, -iste, -o).'
  },
  {
    id: 'ir',
    infinitive: 'ir',
    english: 'to go',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Movimiento rápido y tensión: "Nos fuimos antes de que la policía llegara."',
    paradigms: {
      presente: ['voy', 'vas', 'va', 'vamos', 'vais', 'van'],
      preterito: ['fui', 'fuiste', 'fue', 'fuimos', 'fuisteis', 'fueron'],
      imperfecto: ['iba', 'ibas', 'iba', 'íbamos', 'ibais', 'iban'],
      subjuntivo: ['vaya', 'vayas', 'vaya', 'vayamos', 'vayáis', 'vayan'],
      futuro: ['iré', 'irás', 'irá', 'iremos', 'iréis', 'irán']
    },
    irregularNotes: 'Comparte formas idénticas en Pretérito con ser (fui, fuiste, fue).'
  },
  {
    id: 'tener',
    infinitive: 'tener',
    english: 'to have, to possess',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Expresa estados corporales y miedo: "Tenía un mal presentimiento."',
    paradigms: {
      presente: ['tengo', 'tienes', 'tiene', 'tenemos', 'tenéis', 'tienen'],
      preterito: ['tuve', 'tuviste', 'tuvo', 'tuvimos', 'tuvisteis', 'tuvieron'],
      imperfecto: ['tenía', 'tenías', 'tenía', 'teníamos', 'teníais', 'tenían'],
      subjuntivo: ['tenga', 'tengas', 'tenga', 'tengamos', 'tengáis', 'tengan'],
      futuro: ['tendré', 'tendrás', 'tendrá', 'tendremos', 'tendréis', 'tendrán']
    },
    irregularNotes: 'Pretérito fuerte tuv-, futuro sincopado tendr-.'
  },
  {
    id: 'hacer',
    infinitive: 'hacer',
    english: 'to do, to make',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Acción de los protagonistas: "Hizo lo que nadie esperaba."',
    paradigms: {
      presente: ['hago', 'haces', 'hace', 'hacemos', 'hacéis', 'hacen'],
      preterito: ['hice', 'hiciste', 'hizo', 'hicimos', 'hicisteis', 'hicieron'],
      imperfecto: ['hacía', 'hacías', 'hacía', 'hacíamos', 'hacíais', 'hacían'],
      subjuntivo: ['haga', 'hagas', 'haga', 'hagamos', 'hagáis', 'hagan'],
      futuro: ['haré', 'harás', 'hará', 'haremos', 'haréis', 'harán']
    },
    irregularNotes: 'Pretérito hic- / hizo (con z ante o), futuro sincopado har-.'
  },
  {
    id: 'decir',
    infinitive: 'decir',
    english: 'to say, to tell',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Diálogos cortantes: "Nick me dijo que no me metiera en sus asuntos."',
    paradigms: {
      presente: ['digo', 'dices', 'dice', 'decimos', 'decís', 'dicen'],
      preterito: ['dije', 'dijiste', 'dijo', 'dijimos', 'dijisteis', 'dijeron'],
      imperfecto: ['decía', 'decías', 'decía', 'decíamos', 'decíais', 'decían'],
      subjuntivo: ['diga', 'digas', 'diga', 'digamos', 'digáis', 'digan'],
      futuro: ['diré', 'dirás', 'dirá', 'diremos', 'diréis', 'dirán']
    },
    irregularNotes: 'Pretérito dij- pierde la i en la 3ª persona plural: dijeron (no dijieron).'
  },
  {
    id: 'ver',
    infinitive: 'ver',
    english: 'to see',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Sensación visual: "Desde la ventana veía las olas chocar contra la roca."',
    paradigms: {
      presente: ['veo', 'ves', 've', 'vemos', 'veis', 'ven'],
      preterito: ['vi', 'viste', 'vio', 'vimos', 'visteis', 'vieron'],
      imperfecto: ['veía', 'veías', 'veía', 'veíamos', 'veíais', 'veían'],
      subjuntivo: ['vea', 'veas', 'vea', 'veamos', 'veáis', 'vean'],
      futuro: ['veré', 'verás', 'verá', 'veremos', 'veréis', 'verán']
    },
    irregularNotes: 'Monosílabo sin tilde en pretérito RAE: vi, vio (nunca ví ni vió).'
  },
  {
    id: 'poder',
    infinitive: 'poder',
    english: 'to be able to, can',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Tensión psicológica: "No pude apartar la mirada de él."',
    paradigms: {
      presente: ['puedo', 'puedes', 'puede', 'podemos', 'podéis', 'pueden'],
      preterito: ['pude', 'pudiste', 'pudo', 'pudimos', 'pudisteis', 'pudieron'],
      imperfecto: ['podía', 'podías', 'podía', 'podíamos', 'podíais', 'podían'],
      subjuntivo: ['pueda', 'puedas', 'pueda', 'podamos', 'podáis', 'puedan'],
      futuro: ['podré', 'podrás', 'podrá', 'podremos', 'podréis', 'podrán']
    },
    irregularNotes: 'Diptongación o->ue en presente; raíz pud- en pretérito.'
  },
  {
    id: 'poner',
    infinitive: 'poner',
    english: 'to put, to place',
    type: 'irregular',
    novelFrequency: 'High',
    novelContext: 'Acción y emoción: "Se puso la chaqueta de cuero y salió sin mirar atrás."',
    paradigms: {
      presente: ['pongo', 'pones', 'pone', 'ponemos', 'ponéis', 'ponen'],
      preterito: ['puse', 'pusiste', 'puso', 'pusimos', 'pusisteis', 'pusieron'],
      imperfecto: ['ponía', 'ponías', 'ponía', 'poníamos', 'poníais', 'ponían'],
      subjuntivo: ['ponga', 'pongas', 'ponga', 'pongamos', 'pongáis', 'pongan'],
      futuro: ['pondré', 'pondrás', 'pondrá', 'pondremos', 'pondréis', 'pondrán']
    },
    irregularNotes: 'Raíz pus- en pretérito fuerte; futuro pondr-.'
  },
  {
    id: 'querer',
    infinitive: 'querer',
    english: 'to want, to love',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Tensión romántica: "Quería odiarlo, pero no podía."',
    paradigms: {
      presente: ['quiero', 'quieres', 'quiere', 'queremos', 'queréis', 'quieren'],
      preterito: ['quise', 'quisiste', 'quiso', 'quisimos', 'quisisteis', 'quisieron'],
      imperfecto: ['quería', 'querías', 'quería', 'queríamos', 'queríais', 'querían'],
      subjuntivo: ['quiera', 'quieras', 'quiera', 'queramos', 'queráis', 'quieran'],
      futuro: ['querré', 'querrás', 'querrá', 'querremos', 'querréis', 'querrán']
    },
    irregularNotes: 'Raíz quis- en pretérito; diptongación e->ie en presente.'
  },
  {
    id: 'venir',
    infinitive: 'venir',
    english: 'to come',
    type: 'irregular',
    novelFrequency: 'High',
    novelContext: 'Llegada y confrontación: "Vino hacia mí con paso firme."',
    paradigms: {
      presente: ['vengo', 'vienes', 'viene', 'venimos', 'venís', 'vienen'],
      preterito: ['vine', 'viniste', 'vino', 'vinimos', 'vinisteis', 'vinieron'],
      imperfecto: ['venía', 'venías', 'venía', 'veníamos', 'veníais', 'venían'],
      subjuntivo: ['venga', 'vengas', 'venga', 'vengamos', 'vengáis', 'vengan'],
      futuro: ['vendré', 'vendrás', 'vendrá', 'vendremos', 'vendréis', 'vendrán']
    },
    irregularNotes: 'Raíz vin- en pretérito fuerte; futuro vendr-.'
  },

  // --- NOVEL HIGH FREQUENCY REGULARS & STEM-CHANGERS ---
  {
    id: 'mirar',
    infinitive: 'mirar',
    english: 'to look at, to watch',
    type: 'regular',
    novelFrequency: 'Ultra High',
    novelContext: 'El verbo visual por excelencia de Culpa Mía: "Él me miró y sentí un escalofrío."',
    paradigms: {
      presente: ['miro', 'miras', 'mira', 'miramos', 'miráis', 'miran'],
      preterito: ['miré', 'miraste', 'miró', 'miramos', 'mirasteis', 'miraron'],
      imperfecto: ['miraba', 'mirabas', 'miraba', 'mirábamos', 'mirabais', 'miraban'],
      subjuntivo: ['mire', 'mires', 'mire', 'miremos', 'miréis', 'miren'],
      futuro: ['miraré', 'mirarás', 'mirará', 'miraremos', 'miraréis', 'mirarán']
    },
    irregularNotes: 'Modelo regular de terminación -ar con terminaciones típicas.'
  },
  {
    id: 'sentir',
    infinitive: 'sentir',
    english: 'to feel, to perceive',
    type: 'irregular',
    novelFrequency: 'Ultra High',
    novelContext: 'Emoción visceral: "Sentí que el aire me faltaba por completo."',
    paradigms: {
      presente: ['siento', 'sientes', 'siente', 'sentimos', 'sentís', 'sienten'],
      preterito: ['sentí', 'sentiste', 'sintió', 'sentimos', 'sentisteis', 'sintieron'],
      imperfecto: ['sentía', 'sentías', 'sentía', 'sentíamos', 'sentíais', 'sentían'],
      subjuntivo: ['sienta', 'sientas', 'sienta', 'sintamos', 'sintáis', 'sientan'],
      futuro: ['sentiré', 'sentirás', 'sentirá', 'sentiremos', 'sentiréis', 'sentirán']
    },
    irregularNotes: 'Cambio de raíz e->i en 3ª persona del pretérito: sintió, sintieron.'
  },
  {
    id: 'acercarse',
    infinitive: 'acercarse',
    english: 'to approach, to come closer',
    type: 'regular',
    novelFrequency: 'Very High',
    novelContext: 'Proximidad física: "Nick se acercó tanto que pude oler su colonia."',
    paradigms: {
      presente: ['me acerco', 'te acercas', 'se acerca', 'nos acercamos', 'os acercáis', 'se acercan'],
      preterito: ['me acerqué', 'te acercaste', 'se acercó', 'nos acercamos', 'os acercasteis', 'se acercaron'],
      imperfecto: ['me acercaba', 'te acercabas', 'se acercaba', 'nos acercábamos', 'os acercabais', 'se acercaban'],
      subjuntivo: ['me acerque', 'te acerques', 'se acerque', 'nos acerquemos', 'os acerquéis', 'se acerquen'],
      futuro: ['me acercaré', 'te acercarás', 'se acercará', 'nos acercaremos', 'os acercaréis', 'se acercarán']
    },
    irregularNotes: 'Ortografía c->qu ante e: me acerqué para mantener el sonido [k].'
  },
  {
    id: 'frenar',
    infinitive: 'frenar',
    english: 'to brake, to stop suddenly',
    type: 'regular',
    novelFrequency: 'High',
    novelContext: 'Puntuación dramática: "El chófer frenó en seco al llegar a la verja."',
    paradigms: {
      presente: ['freno', 'frenas', 'frena', 'frenamos', 'frenáis', 'frenan'],
      preterito: ['frené', 'frenaste', 'frenó', 'frenamos', 'frenasteis', 'frenaron'],
      imperfecto: ['frenaba', 'frenabas', 'frenaba', 'frenábamos', 'frenabais', 'frenaban'],
      subjuntivo: ['frene', 'frenes', 'frene', 'frenemos', 'frenéis', 'frenen'],
      futuro: ['frenaré', 'frenarás', 'frenará', 'frenaremos', 'frenaréis', 'frenarán']
    },
    irregularNotes: 'Regular en -ar. Símbolo del paso instantáneo a la acción en Pretérito.'
  },
  {
    id: 'subir',
    infinitive: 'subir',
    english: 'to go up, to roll up (window)',
    type: 'regular',
    novelFrequency: 'High',
    novelContext: 'Acción repetida: "Subía y bajaba la ventanilla del coche."',
    paradigms: {
      presente: ['subo', 'subes', 'sube', 'subimos', 'subís', 'suben'],
      preterito: ['subí', 'subiste', 'subió', 'subimos', 'subisteis', 'subieron'],
      imperfecto: ['subía', 'subías', 'subía', 'subíamos', 'subíais', 'subían'],
      subjuntivo: ['suba', 'subas', 'suba', 'subamos', 'subáis', 'suban'],
      futuro: ['subiré', 'subirás', 'subirá', 'subiremos', 'subiréis', 'subirán']
    },
    irregularNotes: 'Regular en -ir. Acento escrito en todas las formas del Imperfecto (subía).'
  }
];

export const SUBJECT_PRONOUNS = [
  { index: 0, label: 'yo', english: 'I' },
  { index: 1, label: 'tú', english: 'you (informal)' },
  { index: 2, label: 'él / ella', english: 'he / she / you (formal)' },
  { index: 3, label: 'nosotros', english: 'we' },
  { index: 4, label: 'vosotros', english: 'you all (Spain)' },
  { index: 5, label: 'ellos / ellas', english: 'they' }
];

export const TENSES_METADATA = {
  preterito: {
    name: 'Pretérito Indefinido',
    english: 'Simple Past (Actions & Events)',
    color: '#F87171',
    badgeClass: 'badge-pret',
    description: 'Acciones concluidas en un momento puntual. Avanza el reloj de la historia.',
    example: 'El chófer frenó en seco (Punctual completed event).'
  },
  imperfecto: {
    name: 'Pretérito Imperfecto',
    english: 'Imperfect Past (Atmosphere & Habits)',
    color: '#FBBF24',
    badgeClass: 'badge-imp',
    description: 'Descripción de estados, sensaciones continuas o hábitos en desarrollo.',
    example: 'No podía dejar de pensar en California (Continuous mental state).'
  },
  presente: {
    name: 'Presente de Indicativo',
    english: 'Present Tense (Direct Speech & Facts)',
    color: '#34D399',
    badgeClass: 'badge-pres',
    description: 'Acciones inmediatas, diálogos cortantes y verdades universales.',
    example: 'No te acerques más (Immediate direct reality).'
  },
  subjuntivo: {
    name: 'Subjuntivo Presente',
    english: 'Present Subjunctive (Desires & Doubts)',
    color: '#A78BFA',
    badgeClass: 'badge-subj',
    description: 'Deseos, emociones, incertidumbre y mandatos negativos.',
    example: 'Quiero que me digas la verdad (Emotion/desire on another).'
  },
  futuro: {
    name: 'Futuro Simple',
    english: 'Simple Future (Predictions & Promises)',
    color: '#60A5FA',
    badgeClass: 'badge-fut',
    description: 'Promesas solemnes y predicciones de los personajes.',
    example: 'Nunca te olvidaré (Solemn commitment).'
  }
};

// --- LINGUISTIC TRAP 1: PRETÉRITO VS IMPERFECTO ---
export const TRAP_PRETERITE_IMPERFECT = {
  id: 'trap_pret_imp',
  title: 'Pretérito vs Imperfecto: El Gran Dilema Narrativo',
  subtitle: 'The Core Engine of Mercedes Ron\'s Suspense',
  theory: {
    coreConcept: 'In English, "I was looking" vs "I looked" feels optional. In Spanish, choosing between miraba and miró completely changes whether time is standing still or moving forward.',
    preteriteRules: [
      'Punctual events with definite start and finish (El chófer frenó en seco).',
      'Sudden shocks that interrupt ongoing states (De repente sonó el teléfono).',
      'Chain of sequential narrative beats (Me levanté, cogí las llaves y salí).'
    ],
    imperfectRules: [
      'Atmospheric backdrop & setting the scene (Hacía calor y la casa estaba en silencio).',
      'Internal psychological or emotional states (Tenía miedo de lo que pudiera pasar).',
      'Simultaneous ongoing processes with "mientras" (Mientras subía la ventanilla, pensaba en Nick).'
    ]
  },
  challenges: [
    {
      id: 'pi_01',
      sentence: 'Mientras Noah _____ (subir) la ventanilla, el coche _____ (frenar) en seco.',
      blanks: ['subía', 'frenó'],
      options: [
        { label: 'subía / frenó', correct: true, explanation: 'CORRECTO: "Subía" es el proceso continuo en desarrollo (Imperfecto) y "frenó" es el evento repentino que interrumpe la escena (Pretérito).' },
        { label: 'subió / frenaba', correct: false, explanation: 'INCORRECTO: No puedes frenar como fondo continuo mientras subiste puntualmente en este contexto narrativo.' },
        { label: 'subió / frenó', correct: false, explanation: 'INCORRECTO: Se pierde la sensación de acción simultánea en desarrollo transmitida por "mientras".' }
      ]
    },
    {
      id: 'pi_02',
      sentence: 'Nick _____ (estar) apoyado en el coche cuando Noah lo _____ (ver) por primera vez.',
      blanks: ['estaba', 'vio'],
      options: [
        { label: 'estaba / vio', correct: true, explanation: 'CORRECTO: "Estaba apoyado" describe la postura estática previa (Imperfecto); "lo vio" marca el impacto visual repentino (Pretérito).' },
        { label: 'estuvo / veía', correct: false, explanation: 'INCORRECTO: "Veía" implicaría un proceso continuo sin punto de inicio, pero fue un descubrimiento instantáneo.' }
      ]
    },
    {
      id: 'pi_03',
      sentence: 'Ella no _____ (saber) qué decir cuando él le _____ (preguntar) por su pasado.',
      blanks: ['sabía', 'preguntó'],
      options: [
        { label: 'sabía / preguntó', correct: true, explanation: 'CORRECTO: "No sabía" es un estado mental de confusión (Imperfecto); "preguntó" es la emisión verbal puntual (Pretérito).' },
        { label: 'supo / preguntaba', correct: false, explanation: 'INCORRECTO: "Supo" significaría "se enteró en ese instante", pero describe la incapacidad de hablar.' }
      ]
    }
  ]
};

// --- LINGUISTIC TRAP 2: SER VS ESTAR ---
export const TRAP_SER_ESTAR = {
  id: 'trap_ser_estar',
  title: 'Ser vs Estar: Esencia vs Estado',
  subtitle: 'Identity, Nature vs Location, Condition & Dangerous Adjective Traps',
  theory: {
    coreConcept: 'Spanish splits the single English verb "to be" into two profound philosophical categories: intrinsic permanent identity (Ser) and transient perceptual condition (Estar).',
    serUseCases: ['Identidad, profesión, origen (Noah es de Toronto).', 'Cualidades inherentes (Nick es impulsivo y peligroso).', 'Tiempo y fechas (Son las tres de la madrugada).'],
    estarUseCases: ['Ubicación física (La mansión está en la colina).', 'Estados de ánimo o salud (Noah está cansada).', 'Resultado de un cambio previo (La puerta está abierta).']
  },
  adjectiveTraps: [
    {
      adjective: 'listo',
      withSer: 'ser listo = to be smart / clever',
      withEstar: 'estar listo = to be ready / prepared',
      example: 'Noah es muy lista (clever), pero no está lista (ready) para Nick.'
    },
    {
      adjective: 'malo',
      withSer: 'ser malo = to be evil / mean / low quality',
      withEstar: 'estar malo = to be sick / unwell or spoiled (food)',
      example: 'Nick no es malo (evil), aunque hoy está malo (sick).'
    },
    {
      adjective: 'aburrido',
      withSer: 'ser aburrido = to be boring (as a person)',
      withEstar: 'estar aburrido = to feel bored right now',
      example: 'La fiesta era aburrida (boring), y yo estaba aburrida (bored).'
    },
    {
      adjective: 'seguro',
      withSer: 'ser seguro = to be safe / secure',
      withEstar: 'estar seguro = to be certain / confident',
      example: 'Este coche es seguro (safe), pero no estoy seguro (certain) de subir.'
    }
  ],
  challenges: [
    {
      id: 'se_01',
      sentence: 'Noah _____ muy inteligente, pero en este momento _____ agotada por el viaje.',
      options: [
        { label: 'es / está', correct: true, explanation: 'CORRECTO: "Es inteligente" es un rasgo inherente de su personalidad (Ser); "está agotada" es su condición física transitoria (Estar).' },
        { label: 'está / es', correct: false, explanation: 'INCORRECTO: Estar inteligente no existe; la inteligencia es cualidad esencial.' }
      ]
    },
    {
      id: 'se_02',
      sentence: '—¿_____ listo para la carrera? —preguntó Nick.',
      options: [
        { label: 'Estás', correct: true, explanation: 'CORRECTO: Pregunta si está preparado para arrancar el coche ("estar listo" = to be ready).' },
        { label: 'Eres', correct: false, explanation: 'INCORRECTO: "Eres listo" significaría "¿eres inteligente?", lo cual no tiene sentido antes de competir.' }
      ]
    },
    {
      id: 'se_03',
      sentence: 'La mansión Leister _____ impresionante, y _____ situada en lo alto de la costa.',
      options: [
        { label: 'es / está', correct: true, explanation: 'CORRECTO: "Es impresionante" evalúa la cualidad estética (Ser); "está situada" define la localización geográfica (Estar).' },
        { label: 'está / es', correct: false, explanation: 'INCORRECTO: Las ubicaciones geográficas exigen invariablemente Estar.' }
      ]
    }
  ]
};

// --- LINGUISTIC TRAP 3: POR VS PARA ---
export const TRAP_POR_PARA = {
  id: 'trap_por_para',
  title: 'Por vs Para: Causa vs Destino',
  subtitle: 'The Cause / Duration vs Recipient / Purpose Compass',
  theory: {
    coreConcept: 'Think of "Por" as looking BACKWARD (the motive, the cause, the path taken) and "Para" as looking FORWARD (the goal, the recipient, the deadline).',
    porUseCases: [
      'Causa o razón (Lo hice por ti = I did it because of you).',
      'Duración en el tiempo (Hablamos por dos horas).',
      'Medio o vía de paso (Miró por la ventana; escapó por la puerta).'
    ],
    paraUseCases: [
      'Destinatario o beneficiario (Este regalo es para Noah).',
      'Finalidad o propósito (Estudio español para leer la novela).',
      'Fecha límite o destino físico (Saldremos para California).'
    ]
  },
  contrastingPairs: [
    {
      phrasePor: 'Trabajo por Nick',
      meaningPor: 'I work on Nick\'s behalf / because of Nick (motive)',
      phrasePara: 'Trabajo para Nick',
      meaningPara: 'Nick is my boss / I work for Nick (employer / recipient)'
    },
    {
      phrasePor: 'Miraba por la ventana',
      meaningPor: 'Looking through the window (medium / passage)',
      phrasePara: 'Una cortina para la ventana',
      meaningPara: 'A curtain meant for the window (purpose)'
    }
  ],
  challenges: [
    {
      id: 'pp_01',
      sentence: 'Noah cruzó el país _____ empezar una nueva vida con su madre.',
      options: [
        { label: 'para', correct: true, explanation: 'CORRECTO: Expresa el objetivo o propósito futuro de su viaje (in order to / purpose).' },
        { label: 'por', correct: false, explanation: 'INCORRECTO: "Por + infinitivo" no expresa finalidad en español estándar.' }
      ]
    },
    {
      id: 'pp_02',
      sentence: 'Nick pisó el acelerador y salieron volando _____ la carretera de la costa.',
      options: [
        { label: 'por', correct: true, explanation: 'CORRECTO: Describe el medio físico o recorrido a través del cual se desplazan (along / through).' },
        { label: 'para', correct: false, explanation: 'INCORRECTO: "Para la carretera" significaría que la carretera es el destino final donde terminará el viaje.' }
      ]
    },
    {
      id: 'pp_03',
      sentence: '—Haría cualquier cosa _____ ti —susurró Nick.',
      options: [
        { label: 'por', correct: true, explanation: 'CORRECTO: "Hacer algo por alguien" = for your sake / out of love for you (motive / cause).' },
        { label: 'para', correct: false, explanation: 'INCORRECTO: "Para ti" aquí sonaría como entregar un objeto material.' }
      ]
    }
  ]
};
