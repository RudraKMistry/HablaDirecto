// scenesData.js — Graded Novel Scene Reader Dataset for HablaDirecto
// Inspired by Mercedes Ron's "Culpables" Trilogy (Culpa Mía)
// Features rich YA narrative prose, multi-character dialogues, and annotated Pretérito vs Imperfecto contrasts

export const SCENES_DATA = [
  {
    id: 'scene_01',
    chapter: 'Capítulo 1',
    chapterEn: 'Chapter 1',
    title: 'La Llegada a la Mansión Leister',
    titleEn: 'Arrival at the Leister Estate',
    location: 'Malibu, California',
    locationEn: 'Malibu, California · Coastal Cliffs',
    mood: 'Tensión y Desarraigo · Tension & Displacement',
    characters: ['Noah', 'Rafaella (Madre)'],
    audioFull: '/audio/scenes/scene_mansion_arrival.mp3',
    summary: 'Noah llega a la costa de California con su madre Rafaella tras su reciente matrimonio con el magnate William Leister. Frente a la colosal mansión de cristal sobre los acantilados, el choque entre su antigua vida humilde y este nuevo mundo de lujos desata una profunda ansiedad.',
    summaryEn: 'Noah arrives on the California coast with her mother Rafaella following her recent marriage to billionaire William Leister. Standing before the colossal glass mansion perched over the Pacific cliffs, the clash between her past life and this new world of luxury triggers deep anxiety.',
    tenseStats: {
      preterite: 7,
      imperfect: 6,
      totalWords: 142
    },
    sentences: [
      {
        id: 's01_01',
        sceneId: 'scene_01',
        speaker: 'NOAH // NARRACIÓN',
        speakerEn: 'NOAH // NARRATION',
        spanish: 'El coche se detuvo frente a las imponentes verjas de la propiedad.',
        english: 'The car came to a halt in front of the imposing gates of the estate.',
        tenseFocus: 'preterite',
        tenseNote: '«se detuvo»: Pretérito Indefinido (detenerse). Marca una acción puntual que pone fin al desplazamiento.',
        tenseNoteEn: '"se detuvo": Preterite. Marks a single completed action that terminates the driving motion.',
        audioUrl: '/audio/scenes/scene_mansion_arrival_short.mp3',
        tokens: [
          { text: 'El', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'coche', lemma: 'coche', pos: 'sustantivo', gloss: 'car', tense: null },
          { 
            text: 'se detuvo', 
            lemma: 'detenerse', 
            pos: 'verbo reflexivo', 
            gloss: 'stopped / came to a halt', 
            tense: 'preterite', 
            note: 'Pretérito Indefinido (3ª pers. sing). Acción puntual y completada.',
            noteEn: 'Preterite (3rd pers sing). Sudden, single completed action that interrupts the ongoing journey.'
          },
          { text: 'frente a', lemma: 'frente a', pos: 'locución preposicional', gloss: 'in front of', tense: null },
          { text: 'las', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'imponentes', lemma: 'imponente', pos: 'adjetivo', gloss: 'imposing / majestic', tense: null },
          { text: 'verjas', lemma: 'verja', pos: 'sustantivo', gloss: 'iron gates', tense: null },
          { text: 'de', lemma: 'de', pos: 'preposición', gloss: 'of', tense: null },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'propiedad.', lemma: 'propiedad', pos: 'sustantivo', gloss: 'property / estate', tense: null }
        ]
      },
      {
        id: 's01_02',
        sceneId: 'scene_01',
        speaker: 'NOAH // SENSACIONES',
        speakerEn: 'NOAH // SENSORY REACTION',
        spanish: 'Miré a través de la ventanilla tintada con el corazón en un puño.',
        english: 'I peered through the tinted window with my heart in my throat.',
        tenseFocus: 'preterite',
        tenseNote: '«Miré»: Pretérito Indefinido (mirar, 1ª pers). Acto volitivo e instantáneo que focaliza la mirada de Noah.',
        tenseNoteEn: '"Miré": Preterite. Instantaneous voluntary glance focusing Noah\'s viewpoint.',
        audioUrl: '/audio/scenes/s01_02.mp3',
        tokens: [
          { 
            text: 'Miré', 
            lemma: 'mirar', 
            pos: 'verbo transitivo', 
            gloss: 'I looked / I peered', 
            tense: 'preterite', 
            note: 'Pretérito (1ª pers. sing). Acto concreto de mirar fijamente.',
            noteEn: 'Preterite (1st pers sing). Specific, completed act of looking.'
          },
          { text: 'a través de', lemma: 'a través de', pos: 'locución preposicional', gloss: 'through', tense: null },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'ventanilla', lemma: 'ventanilla', pos: 'sustantivo', gloss: 'car window', tense: null },
          { text: 'tintada', lemma: 'tintado', pos: 'adjetivo', gloss: 'tinted', tense: null },
          { text: 'con', lemma: 'con', pos: 'preposición', gloss: 'with', tense: null },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'corazón', lemma: 'corazón', pos: 'sustantivo', gloss: 'heart', tense: null },
          { text: 'en un puño.', lemma: 'en un puño', pos: 'modismo', gloss: 'in a fist (idiom: terrified / on edge)', tense: null }
        ]
      },
      {
        id: 's01_03',
        sceneId: 'scene_01',
        speaker: 'NOAH // DESCRIPCIÓN',
        speakerEn: 'NOAH // ATMOSPHERIC DESCRIPTION',
        spanish: 'Aquello no era una casa ordinaria; era un palacio de cristal que brillaba bajo el sol.',
        english: 'That was not an ordinary house; it was a glass palace gleaming beneath the sun.',
        tenseFocus: 'imperfect',
        tenseNote: '«era» / «brillaba»: Imperfecto. Describe las características permanentes y la atmósfera visual de fondo.',
        tenseNoteEn: '"era" / "brillaba": Imperfect. Paints the continuous background setting and ongoing visual qualities.',
        audioUrl: '/audio/scenes/s01_03.mp3',
        tokens: [
          { text: 'Aquello', lemma: 'aquello', pos: 'pronombre neutro', gloss: 'that over there', tense: null },
          { text: 'no', lemma: 'no', pos: 'adverbio', gloss: 'not', tense: null },
          { 
            text: 'era', 
            lemma: 'ser', 
            pos: 'verbo copulativo', 
            gloss: 'was', 
            tense: 'imperfect', 
            note: 'Imperfecto (ser, 3ª sing). Descripción continua de cualidad intrínseca.',
            noteEn: 'Imperfect (3rd sing). Descriptive state of ongoing being without defined endpoint.'
          },
          { text: 'una', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'casa', lemma: 'casa', pos: 'sustantivo', gloss: 'house', tense: null },
          { text: 'ordinaria;', lemma: 'ordinario', pos: 'adjetivo', gloss: 'ordinary', tense: null },
          { 
            text: 'era', 
            lemma: 'ser', 
            pos: 'verbo copulativo', 
            gloss: 'was', 
            tense: 'imperfect', 
            note: 'Imperfecto de descripción.',
            noteEn: 'Imperfect for continuous descriptive setting.'
          },
          { text: 'un', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'palacio', lemma: 'palacio', pos: 'sustantivo', gloss: 'palace', tense: null },
          { text: 'de', lemma: 'de', pos: 'preposición', gloss: 'of', tense: null },
          { text: 'cristal', lemma: 'cristal', pos: 'sustantivo', gloss: 'glass', tense: null },
          { text: 'que', lemma: 'que', pos: 'pronombre relativo', gloss: 'that', tense: null },
          { 
            text: 'brillaba', 
            lemma: 'brillar', 
            pos: 'verbo intransitivo', 
            gloss: 'was gleaming / shining', 
            tense: 'imperfect', 
            note: 'Imperfecto (brillar). Acción en progreso continuo en el fondo.',
            noteEn: 'Imperfect. Ongoing continuous state in the background scenery.'
          },
          { text: 'bajo', lemma: 'bajo', pos: 'preposición', gloss: 'beneath / under', tense: null },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'sol.', lemma: 'sol', pos: 'sustantivo', gloss: 'sun', tense: null }
        ]
      },
      {
        id: 's01_04',
        sceneId: 'scene_01',
        speaker: 'NOAH // AMBIENTE',
        speakerEn: 'NOAH // ENVIRONMENT',
        spanish: 'El viento del Pacífico soplaba con fuerza mientras las olas rompían contra los acantilados.',
        english: 'The Pacific wind was blowing forcefully while the waves broke against the cliffs.',
        tenseFocus: 'imperfect',
        tenseNote: '«soplaba» / «rompían»: Imperfecto. Dos acciones simultáneas y continuas que crean el paisaje sonoro.',
        tenseNoteEn: '"soplaba" / "rompían": Imperfect. Simultaneous ongoing atmospheric actions setting the coastal mood.',
        audioUrl: '/audio/scenes/s01_04.mp3',
        tokens: [
          { text: 'El', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'viento', lemma: 'viento', pos: 'sustantivo', gloss: 'wind', tense: null },
          { text: 'del', lemma: 'de + el', pos: 'contracción', gloss: 'of the', tense: null },
          { text: 'Pacífico', lemma: 'Pacífico', pos: 'nombre propio', gloss: 'Pacific', tense: null },
          { 
            text: 'soplaba', 
            lemma: 'soplar', 
            pos: 'verbo intransitivo', 
            gloss: 'was blowing', 
            tense: 'imperfect', 
            note: 'Imperfecto durativo.',
            noteEn: 'Imperfect indicating continuous background weather.'
          },
          { text: 'con', lemma: 'con', pos: 'preposición', gloss: 'with', tense: null },
          { text: 'fuerza', lemma: 'fuerza', pos: 'sustantivo', gloss: 'strength / force', tense: null },
          { text: 'mientras', lemma: 'mientras', pos: 'conjunción temporal', gloss: 'while', tense: null },
          { text: 'las', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'olas', lemma: 'ola', pos: 'sustantivo', gloss: 'waves', tense: null },
          { 
            text: 'rompían', 
            lemma: 'romper', 
            pos: 'verbo intransitivo', 
            gloss: 'were crashing / breaking', 
            tense: 'imperfect', 
            note: 'Imperfecto iterativo continuo.',
            noteEn: 'Imperfect portraying the rhythmic repetition of crashing waves.'
          },
          { text: 'contra', lemma: 'contra', pos: 'preposición', gloss: 'against', tense: null },
          { text: 'los', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'acantilados.', lemma: 'acantilado', pos: 'sustantivo', gloss: 'cliffs', tense: null }
        ]
      },
      {
        id: 's01_05',
        sceneId: 'scene_01',
        speaker: 'RAFAELLA // DIÁLOGO',
        speakerEn: 'RAFAELLA // SPOKEN DIALOGUE',
        spanish: '—Bienvenida a tu nueva vida, Noah —dijo mi madre con una sonrisa forzada.',
        english: '—Welcome to your new life, Noah—said my mother with a forced smile.',
        tenseFocus: 'preterite',
        tenseNote: '«dijo»: Pretérito Indefinido (decir). Acción puntual del diálogo que corta el silencio.',
        tenseNoteEn: '"dijo": Preterite. Punctual spoken dialogue tag breaking into the stillness.',
        audioUrl: '/audio/scenes/s01_05.mp3',
        tokens: [
          { text: '—Bienvenida', lemma: 'bienvenido', pos: 'adjetivo / interjección', gloss: 'welcome', tense: null },
          { text: 'a', lemma: 'a', pos: 'preposición', gloss: 'to', tense: null },
          { text: 'tu', lemma: 'tu', pos: 'posesivo', gloss: 'your', tense: null },
          { text: 'nueva', lemma: 'nuevo', pos: 'adjetivo', gloss: 'new', tense: null },
          { text: 'vida,', lemma: 'vida', pos: 'sustantivo', gloss: 'life', tense: null },
          { text: 'Noah', lemma: 'Noah', pos: 'nombre propio', gloss: 'Noah', tense: null },
          { 
            text: '—dijo', 
            lemma: 'decir', 
            pos: 'verbo transitivo', 
            gloss: 'said', 
            tense: 'preterite', 
            note: 'Pretérito (3ª sing irregular: dijo). Marca la intervención del diálogo.',
            noteEn: 'Preterite (irregular 3rd sing). Dialogue verb recording an exact spoken utterance.'
          },
          { text: 'mi', lemma: 'mi', pos: 'posesivo', gloss: 'my', tense: null },
          { text: 'madre', lemma: 'madre', pos: 'sustantivo', gloss: 'mother', tense: null },
          { text: 'con', lemma: 'con', pos: 'preposición', gloss: 'with', tense: null },
          { text: 'una', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'sonrisa', lemma: 'sonrisa', pos: 'sustantivo', gloss: 'smile', tense: null },
          { text: 'forzada.', lemma: 'forzado', pos: 'adjetivo', gloss: 'forced / strained', tense: null }
        ]
      },
      {
        id: 's01_06',
        sceneId: 'scene_01',
        speaker: 'NOAH // OBSERVACIÓN',
        speakerEn: 'NOAH // SHARP OBSERVATION',
        spanish: 'Ella intentaba disimular el nerviosismo que delataba el leve temblor de sus manos.',
        english: 'She was trying to hide the nervousness betrayed by the faint trembling of her hands.',
        tenseFocus: 'imperfect',
        tenseNote: '«intentaba» / «delataba»: Imperfecto. Estado emocional y físico sostenido en el tiempo.',
        tenseNoteEn: '"intentaba" / "delataba": Imperfect. Ongoing psychological and physical state unfolding without a discrete end.',
        audioUrl: '/audio/scenes/s01_06.mp3',
        tokens: [
          { text: 'Ella', lemma: 'él', pos: 'pronombre personal', gloss: 'she', tense: null },
          { 
            text: 'intentaba', 
            lemma: 'intentar', 
            pos: 'verbo transitivo', 
            gloss: 'was trying / attempted to', 
            tense: 'imperfect', 
            note: 'Imperfecto (intentar). Acción psicológica continuada.',
            noteEn: 'Imperfect. Continuous attempt in progress during the scene.'
          },
          { text: 'disimular', lemma: 'disimular', pos: 'infinitivo', gloss: 'to conceal / disguise', tense: null },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'nerviosismo', lemma: 'nerviosismo', pos: 'sustantivo', gloss: 'nervousness', tense: null },
          { text: 'que', lemma: 'que', pos: 'pronombre relativo', gloss: 'that / which', tense: null },
          { 
            text: 'delataba', 
            lemma: 'delatar', 
            pos: 'verbo transitivo', 
            gloss: 'betrayed / gave away', 
            tense: 'imperfect', 
            note: 'Imperfecto descriptivo.',
            noteEn: 'Imperfect. Continuous physical symptom giving away her feelings.'
          },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'leve', lemma: 'leve', pos: 'adjetivo', gloss: 'slight / faint', tense: null },
          { text: 'temblor', lemma: 'temblor', pos: 'sustantivo', gloss: 'trembling / tremor', tense: null },
          { text: 'de', lemma: 'de', pos: 'preposición', gloss: 'of', tense: null },
          { text: 'sus', lemma: 'su', pos: 'posesivo', gloss: 'her', tense: null },
          { text: 'manos.', lemma: 'mano', pos: 'sustantivo', gloss: 'hands', tense: null }
        ]
      },
      {
        id: 's01_07',
        sceneId: 'scene_01',
        speaker: 'NOAH // CLÍMAX DE LA ESCENA',
        speakerEn: 'NOAH // SCENE CLIMAX',
        spanish: 'Abrí la puerta y bajé del vehículo; en ese instante comprendí que nada volvería a ser igual.',
        english: 'I opened the door and stepped out of the vehicle; at that exact moment I understood that nothing would ever be the same.',
        tenseFocus: 'preterite',
        tenseNote: '«Abrí», «bajé», «comprendí»: Tres pretéritos consecutivos que encadenan el cambio irrevocable de vida.',
        tenseNoteEn: '"Abrí", "bajé", "comprendí": Three sequential preterites chaining the irreversible turning point.',
        audioUrl: '/audio/scenes/s01_07.mp3',
        tokens: [
          { 
            text: 'Abrí', 
            lemma: 'abrir', 
            pos: 'verbo transitivo', 
            gloss: 'I opened', 
            tense: 'preterite', 
            note: 'Pretérito (1ª sing). Acción resolutiva.',
            noteEn: 'Preterite. Sudden decisive physical action.'
          },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'puerta', lemma: 'puerta', pos: 'sustantivo', gloss: 'door', tense: null },
          { text: 'y', lemma: 'y', pos: 'conjunción', gloss: 'and', tense: null },
          { 
            text: 'bajé', 
            lemma: 'bajar', 
            pos: 'verbo intransitivo', 
            gloss: 'I stepped down / got out', 
            tense: 'preterite', 
            note: 'Pretérito (1ª sing). Segundo eslabón de la secuencia narrativa.',
            noteEn: 'Preterite. Second sequential narrative action.'
          },
          { text: 'del', lemma: 'de + el', pos: 'contracción', gloss: 'from the', tense: null },
          { text: 'vehículo;', lemma: 'vehículo', pos: 'sustantivo', gloss: 'vehicle', tense: null },
          { text: 'en ese instante', lemma: 'en ese instante', pos: 'locución adverbial temporal', gloss: 'at that instant', tense: null },
          { 
            text: 'comprendí', 
            lemma: 'comprender', 
            pos: 'verbo transitivo', 
            gloss: 'I understood / realized', 
            tense: 'preterite', 
            note: 'Pretérito de epifanía: momento exacto de revelación interna.',
            noteEn: 'Preterite of sudden epiphany: exact turning point of realization.'
          },
          { text: 'que', lemma: 'que', pos: 'conjunción', gloss: 'that', tense: null },
          { text: 'nada', lemma: 'nada', pos: 'pronombre indefinido', gloss: 'nothing', tense: null },
          { text: 'volvería a ser', lemma: 'volver a + inf', pos: 'perífrasis condicional', gloss: 'would ever be again', tense: null },
          { text: 'igual.', lemma: 'igual', pos: 'adjetivo', gloss: 'the same', tense: null }
        ]
      }
    ]
  },
  {
    id: 'scene_02',
    chapter: 'Capítulo 2',
    chapterEn: 'Chapter 2',
    title: 'El Primer Encuentro con Nick',
    titleEn: 'First Encounter with Nick',
    location: 'Vestíbulo Principal · Mansión Leister',
    locationEn: 'Main Entrance Hall · Leister Estate',
    mood: 'Tensión Eléctrica & Rivalidad · Electric Tension & Rivalry',
    characters: ['Noah', 'Nicholas Leister'],
    audioFull: '/audio/scenes/scene_nick_encounter.mp3',
    summary: 'Mientras explora el silencioso vestíbulo de mármol, Noah escucha pasos firmes en la escalera principal. Nicholas Leister desciende: alto, imponente, con una mirada gris fría y penetrante y una arrogante sonrisa de suficiencia. Es el choque inicial que encenderá la chispa de su relación.',
    summaryEn: 'While exploring the quiet marble foyer, Noah hears firm footsteps on the grand staircase. Nicholas Leister descends: tall, imposing, with piercing cold-grey eyes and an arrogant smirk. It is the initial clash that ignites the spark of their rivalry.',
    tenseStats: {
      preterite: 8,
      imperfect: 6,
      totalWords: 156
    },
    sentences: [
      {
        id: 's02_01',
        sceneId: 'scene_02',
        speaker: 'NOAH // NARRACIÓN',
        speakerEn: 'NOAH // NARRATION',
        spanish: 'Unos pasos seguros resonaron en la gigantesca escalera de madera noble.',
        english: 'Confident footsteps echoed down the gigantic hardwood staircase.',
        tenseFocus: 'preterite',
        tenseNote: '«resonaron»: Pretérito Indefinido (resonar). El eco súbito rompe el silencio del vestíbulo.',
        tenseNoteEn: '"resonaron": Preterite. Sudden acoustic rupture breaking through the ambient silence.',
        audioUrl: '/audio/scenes/s02_01.mp3',
        tokens: [
          { text: 'Unos', lemma: 'un', pos: 'artículo indefinido', gloss: 'some', tense: null },
          { text: 'pasos', lemma: 'paso', pos: 'sustantivo', gloss: 'footsteps', tense: null },
          { text: 'seguros', lemma: 'seguro', pos: 'adjetivo', gloss: 'confident / steady', tense: null },
          { 
            text: 'resonaron', 
            lemma: 'resonar', 
            pos: 'verbo intransitivo', 
            gloss: 'echoed / resonated', 
            tense: 'preterite', 
            note: 'Pretérito (3ª plural). Evento sonoro puntual.',
            noteEn: 'Preterite (3rd plural). Discrete acoustic event occurring at that exact moment.'
          },
          { text: 'en', lemma: 'en', pos: 'preposición', gloss: 'on / down', tense: null },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'gigantesca', lemma: 'gigantesco', pos: 'adjetivo', gloss: 'gigantic', tense: null },
          { text: 'escalera', lemma: 'escalera', pos: 'sustantivo', gloss: 'staircase', tense: null },
          { text: 'de', lemma: 'de', pos: 'preposición', gloss: 'of', tense: null },
          { text: 'madera noble.', lemma: 'madera noble', pos: 'sustantivo compuesto', gloss: 'fine hardwood', tense: null }
        ]
      },
      {
        id: 's02_02',
        sceneId: 'scene_02',
        speaker: 'NOAH // PRIMERA IMPRESIÓN',
        speakerEn: 'NOAH // FIRST SIGHT',
        spanish: 'Nicholas Leister bajaba los peldaños con una lentitud deliberada, como si fuera el dueño absoluto del mundo.',
        english: 'Nicholas Leister was descending the stairs with deliberate slowness, as though he were the absolute master of the world.',
        tenseFocus: 'imperfect',
        tenseNote: '«bajaba»: Imperfecto. Describe el movimiento continuo y la actitud altanera en cámara lenta.',
        tenseNoteEn: '"bajaba": Imperfect. Conveys a continuous slow-motion movement projecting his swagger.',
        audioUrl: '/audio/scenes/s02_02.mp3',
        tokens: [
          { text: 'Nicholas', lemma: 'Nicholas', pos: 'nombre propio', gloss: 'Nicholas', tense: null },
          { text: 'Leister', lemma: 'Leister', pos: 'nombre propio', gloss: 'Leister', tense: null },
          { 
            text: 'bajaba', 
            lemma: 'bajar', 
            pos: 'verbo transitivo', 
            gloss: 'was descending / walking down', 
            tense: 'imperfect', 
            note: 'Imperfecto descriptivo. Muestra la acción en desarrollo.',
            noteEn: 'Imperfect. Displays the gradual action in full unfolding progress.'
          },
          { text: 'los', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'peldaños', lemma: 'peldaño', pos: 'sustantivo', gloss: 'steps / stairs', tense: null },
          { text: 'con', lemma: 'con', pos: 'preposición', gloss: 'with', tense: null },
          { text: 'una', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'lentitud', lemma: 'lentitud', pos: 'sustantivo', gloss: 'slowness', tense: null },
          { text: 'deliberada,', lemma: 'deliberado', pos: 'adjetivo', gloss: 'deliberate / calculated', tense: null },
          { text: 'como si', lemma: 'como si', pos: 'locución conjuntiva', gloss: 'as though / as if', tense: null },
          { text: 'fuera', lemma: 'ser', pos: 'subjuntivo imperfecto', gloss: 'were', tense: null },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'dueño absoluto', lemma: 'dueño absoluto', pos: 'sustantivo', gloss: 'absolute master / owner', tense: null },
          { text: 'del', lemma: 'de + el', pos: 'contracción', gloss: 'of the', tense: null },
          { text: 'mundo.', lemma: 'mundo', pos: 'sustantivo', gloss: 'world', tense: null }
        ]
      },
      {
        id: 's02_03',
        sceneId: 'scene_02',
        speaker: 'NOAH // RETRATO VISUAL',
        speakerEn: 'NOAH // VISUAL PORTRAIT',
        spanish: 'Llevaba una camiseta negra que dejaba al descubierto los tatuajes oscuros de sus brazos.',
        english: 'He was wearing a black t-shirt that revealed the dark tattoos across his arms.',
        tenseFocus: 'imperfect',
        tenseNote: '«Llevaba» / «dejaba»: Imperfecto. Describe el vestuario estático y las marcas físicas corporales.',
        tenseNoteEn: '"Llevaba" / "dejaba": Imperfect. Character attire and physical descriptors in continuous view.',
        audioUrl: '/audio/scenes/s02_03.mp3',
        tokens: [
          { 
            text: 'Llevaba', 
            lemma: 'llevar', 
            pos: 'verbo transitivo', 
            gloss: 'was wearing', 
            tense: 'imperfect', 
            note: 'Imperfecto para indumentaria y aspecto físico.',
            noteEn: 'Imperfect customary verb for clothing worn during an encounter.'
          },
          { text: 'una', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'camiseta', lemma: 'camiseta', pos: 'sustantivo', gloss: 't-shirt', tense: null },
          { text: 'negra', lemma: 'negro', pos: 'adjetivo', gloss: 'black', tense: null },
          { text: 'que', lemma: 'que', pos: 'pronombre relativo', gloss: 'that', tense: null },
          { 
            text: 'dejaba al descubierto', 
            lemma: 'dejar al descubierto', 
            pos: 'locución verbal', 
            gloss: 'exposed / left bare', 
            tense: 'imperfect', 
            note: 'Imperfecto descriptivo.',
            noteEn: 'Imperfect. Ongoing visual exposure.'
          },
          { text: 'los', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'tatuajes', lemma: 'tatuaje', pos: 'sustantivo', gloss: 'tattoos', tense: null },
          { text: 'oscuros', lemma: 'oscuro', pos: 'adjetivo', gloss: 'dark', tense: null },
          { text: 'de', lemma: 'de', pos: 'preposición', gloss: 'of / across', tense: null },
          { text: 'sus', lemma: 'su', pos: 'posesivo', gloss: 'his', tense: null },
          { text: 'brazos.', lemma: 'brazo', pos: 'sustantivo', gloss: 'arms', tense: null }
        ]
      },
      {
        id: 's02_04',
        sceneId: 'scene_02',
        speaker: 'NOAH // EL CONTACTO VISUAL',
        speakerEn: 'NOAH // EYE CONTACT',
        spanish: 'Se detuvo en el último escalón y clavó sus ojos grises en mí sin pestañear.',
        english: 'He stopped on the bottom step and locked his grey eyes onto me without blinking.',
        tenseFocus: 'preterite',
        tenseNote: '«Se detuvo» / «clavó»: Pretéritos consecutivos que concentran toda la tensión dramática del encuentro.',
        tenseNoteEn: '"Se detuvo" / "clavó": Sequential preterites concentrating the sharp dramatic focus of their clash.',
        audioUrl: '/audio/scenes/s02_04.mp3',
        tokens: [
          { 
            text: 'Se detuvo', 
            lemma: 'detenerse', 
            pos: 'verbo reflexivo', 
            gloss: 'he stopped', 
            tense: 'preterite', 
            note: 'Pretérito reflexivo puntual.',
            noteEn: 'Preterite punctual reflexive action.'
          },
          { text: 'en', lemma: 'en', pos: 'preposición', gloss: 'on', tense: null },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'último', lemma: 'último', pos: 'adjetivo ordinal', gloss: 'last / bottom', tense: null },
          { text: 'escalón', lemma: 'escalón', pos: 'sustantivo', gloss: 'step', tense: null },
          { text: 'y', lemma: 'y', pos: 'conjunción', gloss: 'and', tense: null },
          { 
            text: 'clavó', 
            lemma: 'clavar', 
            pos: 'verbo transitivo metafórico', 
            gloss: 'locked / fixed intently', 
            tense: 'preterite', 
            note: 'Pretérito metafórico (clavar la mirada: fijar intensamente).',
            noteEn: 'Preterite metaphor (clavar los ojos: pierce or lock one\'s gaze).'
          },
          { text: 'sus', lemma: 'su', pos: 'posesivo', gloss: 'his', tense: null },
          { text: 'ojos', lemma: 'ojo', pos: 'sustantivo', gloss: 'eyes', tense: null },
          { text: 'grises', lemma: 'gris', pos: 'adjetivo', gloss: 'grey', tense: null },
          { text: 'en', lemma: 'en', pos: 'preposición', gloss: 'on / onto', tense: null },
          { text: 'mí', lemma: 'yo', pos: 'pronombre preposicional', gloss: 'me', tense: null },
          { text: 'sin', lemma: 'sin', pos: 'preposición', gloss: 'without', tense: null },
          { text: 'pestañear.', lemma: 'pestañear', pos: 'infinitivo', gloss: 'blinking', tense: null }
        ]
      },
      {
        id: 's02_05',
        sceneId: 'scene_02',
        speaker: 'NICK // DIÁLOGO DESAFIANTE',
        speakerEn: 'NICK // PROVOCATIVE DIALOGUE',
        spanish: '—¿Así que tú eres la famosa hermanastra? —preguntó con voz grave y un deje burlón.',
        english: '—So you are the famous stepsister?—he asked in a deep voice with a mocking undertone.',
        tenseFocus: 'preterite',
        tenseNote: '«preguntó»: Pretérito Indefinido (preguntar). Intervención verbal que desafía la presencia de Noah.',
        tenseNoteEn: '"preguntó": Preterite. Sharp spoken inquiry challenging Noah\'s territory.',
        audioUrl: '/audio/scenes/s02_05.mp3',
        tokens: [
          { text: '—¿Así que', lemma: 'así que', pos: 'locución conjuntiva', gloss: 'so then / so', tense: null },
          { text: 'tú', lemma: 'tú', pos: 'pronombre personal', gloss: 'you', tense: null },
          { text: 'eres', lemma: 'ser', pos: 'verbo copulativo presente', gloss: 'are', tense: null },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'famosa', lemma: 'famoso', pos: 'adjetivo', gloss: 'famous / notorious', tense: null },
          { text: 'hermanastra?', lemma: 'hermanastra', pos: 'sustantivo', gloss: 'stepsister', tense: null },
          { 
            text: '—preguntó', 
            lemma: 'preguntar', 
            pos: 'verbo transitivo', 
            gloss: 'asked', 
            tense: 'preterite', 
            note: 'Pretérito acotativo de habla.',
            noteEn: 'Preterite speech attribution tag.'
          },
          { text: 'con', lemma: 'con', pos: 'preposición', gloss: 'with / in', tense: null },
          { text: 'voz', lemma: 'voz', pos: 'sustantivo', gloss: 'voice', tense: null },
          { text: 'grave', lemma: 'grave', pos: 'adjetivo', gloss: 'deep / low', tense: null },
          { text: 'y', lemma: 'y', pos: 'conjunción', gloss: 'and', tense: null },
          { text: 'un', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'deje burlón.', lemma: 'deje burlón', pos: 'sustantivo + adjetivo', gloss: 'mocking tone / scoff', tense: null }
        ]
      },
      {
        id: 's02_06',
        sceneId: 'scene_02',
        speaker: 'NOAH // RESPUESTA INMEDIATA',
        speakerEn: 'NOAH // DEFIANT REPLY',
        spanish: 'Nick se me acercó un paso más; sentí una punzada de calor, pero no aparté la mirada.',
        english: 'Nick stepped one pace closer to me; I felt a spike of heat, but I did not break eye contact.',
        tenseFocus: 'preterite',
        tenseNote: '«se me acercó», «sentí», «no aparté»: Cascada de pronombres clíticos y tres pretéritos de máxima confrontación.',
        tenseNoteEn: '"se me acercó", "sentí", "no aparté": Clitic cascade and triple preterite climax of direct defiance.',
        audioUrl: '/audio/scenes/s02_06.mp3',
        tokens: [
          { text: 'Nick', lemma: 'Nick', pos: 'nombre propio', gloss: 'Nick', tense: null },
          { 
            text: 'se me acercó', 
            lemma: 'acercarse', 
            pos: 'verbo pronominal + dativo ético', 
            gloss: 'came closer to me / stepped up into my space', 
            tense: 'preterite', 
            note: 'Cascada clítica «se» (reflexivo) + «me» (afecta a Noah) + «acercó» (pretérito).',
            noteEn: 'Clitic cascade "se me acercó": double pronoun structure marking an invasion of personal space.'
          },
          { text: 'un', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'paso', lemma: 'paso', pos: 'sustantivo', gloss: 'step / pace', tense: null },
          { text: 'más;', lemma: 'más', pos: 'adverbio', gloss: 'more / further', tense: null },
          { 
            text: 'sentí', 
            lemma: 'sentir', 
            pos: 'verbo transitivo', 
            gloss: 'I felt (sudden sensation)', 
            tense: 'preterite', 
            note: 'Pretérito (sentí vs sentía). Marca una punzada repentina, no una emoción prolongada.',
            noteEn: 'Preterite of sudden sensation (contrast with "sentía" for prolonged mood).'
          },
          { text: 'una', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'punzada', lemma: 'punzada', pos: 'sustantivo', gloss: 'stab / spike', tense: null },
          { text: 'de', lemma: 'de', pos: 'preposición', gloss: 'of', tense: null },
          { text: 'calor,', lemma: 'calor', pos: 'sustantivo', gloss: 'heat', tense: null },
          { text: 'pero', lemma: 'pero', pos: 'conjunción adversativa', gloss: 'but', tense: null },
          { text: 'no', lemma: 'no', pos: 'adverbio de negación', gloss: 'not / did not', tense: null },
          { 
            text: 'aparté', 
            lemma: 'apartar', 
            pos: 'verbo transitivo', 
            gloss: 'look away / move away', 
            tense: 'preterite', 
            note: 'Pretérito negativo. Acto de resistencia voluntaria.',
            noteEn: 'Preterite negative: active deliberate refusal to look away.'
          },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'mirada.', lemma: 'mirada', pos: 'sustantivo', gloss: 'gaze / eyes', tense: null }
        ]
      }
    ]
  },
  {
    id: 'scene_03',
    chapter: 'Capítulo 4',
    chapterEn: 'Chapter 4',
    title: 'Las Carreras Clandestinas en la Costa',
    titleEn: 'The Illegal Coastal Street Races',
    location: 'El Muelle Abandonado · Costa de Los Ángeles',
    locationEn: 'The Abandoned Docks · Los Angeles Coastline',
    mood: 'Adrenalina Pura & Velocidad · Pure Adrenaline & Speed',
    characters: ['Noah', 'Nicholas Leister', 'Ronnie'],
    audioFull: '/audio/scenes/scene_street_races.mp3',
    summary: 'En la medianoche de los muelles clandestinos, el olor a gasolina y caucho quemado satura la brisa salada. Nick desafía a su rival en la línea de salida con su deportivo modificado. Cuando el motor ruge y el semáforo improvisado cambia de color, la aceleración brutal y los derrapes al límite dejan a Noah sin aliento.',
    summaryEn: 'At midnight along the clandestine industrial docks, the stench of fuel and burning rubber saturates the salty air. Nick faces down his rival on the starting line in his customized sports car. As the engine roars and the makeshift signal drops, the brutal launch and high-speed drift leave Noah breathless.',
    tenseStats: {
      preterite: 9,
      imperfect: 5,
      totalWords: 168
    },
    sentences: [
      {
        id: 's03_01',
        sceneId: 'scene_03',
        speaker: 'NOAH // ESCENOGRAFÍA NOCTURNA',
        speakerEn: 'NOAH // NIGHTTIME ATMOSPHERE',
        spanish: 'La multitud gritaba alrededor de la pista improvisada mientras los faros de neón cortaban la niebla marina.',
        english: 'The crowd was shouting around the makeshift track while neon headlights cut through the ocean fog.',
        tenseFocus: 'imperfect',
        tenseNote: '«gritaba» / «cortaban»: Imperfecto. Ambientación de fondo continua y atmósfera caótica.',
        tenseNoteEn: '"gritaba" / "cortaban": Imperfect. Continuous background commotion setting the chaotic stage.',
        audioUrl: '/audio/scenes/s03_01.mp3',
        tokens: [
          { text: 'La', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'multitud', lemma: 'multitud', pos: 'sustantivo colectivo', gloss: 'crowd', tense: null },
          { 
            text: 'gritaba', 
            lemma: 'gritar', 
            pos: 'verbo intransitivo', 
            gloss: 'was shouting / screaming', 
            tense: 'imperfect', 
            note: 'Imperfecto colectivo continuo.',
            noteEn: 'Imperfect. Ongoing vocal roar of the surrounding audience.'
          },
          { text: 'alrededor de', lemma: 'alrededor de', pos: 'locución preposicional', gloss: 'around', tense: null },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'pista', lemma: 'pista', pos: 'sustantivo', gloss: 'track', tense: null },
          { text: 'improvisada', lemma: 'improvisado', pos: 'adjetivo', gloss: 'makeshift / illegal', tense: null },
          { text: 'mientras', lemma: 'mientras', pos: 'conjunción temporal', gloss: 'while', tense: null },
          { text: 'los', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'faros', lemma: 'faro', pos: 'sustantivo', gloss: 'headlights', tense: null },
          { text: 'de neón', lemma: 'de neón', pos: 'locución adjetival', gloss: 'neon', tense: null },
          { 
            text: 'cortaban', 
            lemma: 'cortar', 
            pos: 'verbo transitivo', 
            gloss: 'cut through / pierced', 
            tense: 'imperfect', 
            note: 'Imperfecto para haz de luz persistente.',
            noteEn: 'Imperfect. Steady piercing beams through the dense marine fog.'
          },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'niebla marina.', lemma: 'niebla marina', pos: 'sustantivo compuesto', gloss: 'ocean fog', tense: null }
        ]
      },
      {
        id: 's03_02',
        sceneId: 'scene_03',
        speaker: 'NOAH // TENSIÓN EN EL COCHE',
        speakerEn: 'NOAH // INSIDE THE CAR COCKPIT',
        spanish: 'El motor del deportivo rugió con ferocidad y toda la carrocería vibró bajo nuestros pies.',
        english: 'The sports car engine roared with ferocity and the entire chassis vibrated under our feet.',
        tenseFocus: 'preterite',
        tenseNote: '«rugió» / «vibró»: Pretéritos correlativos que transmiten el impacto físico directo del acelerón.',
        tenseNoteEn: '"rugió" / "vibró": Correlative preterites delivering the sudden visceral jolt of revving horsepower.',
        audioUrl: '/audio/scenes/s03_02.mp3',
        tokens: [
          { text: 'El', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'motor', lemma: 'motor', pos: 'sustantivo', gloss: 'engine', tense: null },
          { text: 'del', lemma: 'de + el', pos: 'contracción', gloss: 'of the', tense: null },
          { text: 'deportivo', lemma: 'deportivo', pos: 'sustantivo', gloss: 'sports car', tense: null },
          { 
            text: 'rugió', 
            lemma: 'rugir', 
            pos: 'verbo intransitivo', 
            gloss: 'roared', 
            tense: 'preterite', 
            note: 'Pretérito (rugir, 3ª sing). Estallido acústico violento.',
            noteEn: 'Preterite (3rd sing). Sudden violent acoustic explosion.'
          },
          { text: 'con', lemma: 'con', pos: 'preposición', gloss: 'with', tense: null },
          { text: 'ferocidad', lemma: 'ferocidad', pos: 'sustantivo', gloss: 'ferocity / raw power', tense: null },
          { text: 'y', lemma: 'y', pos: 'conjunción', gloss: 'and', tense: null },
          { text: 'toda', lemma: 'todo', pos: 'determinante', gloss: 'all / the entire', tense: null },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'carrocería', lemma: 'carrocería', pos: 'sustantivo', gloss: 'chassis / car body', tense: null },
          { 
            text: 'vibró', 
            lemma: 'vibrar', 
            pos: 'verbo intransitivo', 
            gloss: 'shook / vibrated', 
            tense: 'preterite', 
            note: 'Pretérito puntual de sacudida.',
            noteEn: 'Preterite punctual shockwave.'
          },
          { text: 'bajo', lemma: 'bajo', pos: 'preposición', gloss: 'under', tense: null },
          { text: 'nuestros', lemma: 'nuestro', pos: 'posesivo', gloss: 'our', tense: null },
          { text: 'pies.', lemma: 'pie', pos: 'sustantivo', gloss: 'feet', tense: null }
        ]
      },
      {
        id: 's03_03',
        sceneId: 'scene_03',
        speaker: 'NOAH // EL GESTO DE NICK',
        speakerEn: 'NOAH // NICK\'S DRIFT ATTITUDE',
        spanish: 'Nick apretó el volante con los nudillos blancos y me lanzó una mirada cómplice antes de arrancar.',
        english: 'Nick gripped the steering wheel with white knuckles and shot me a conspiratorial glance before launching.',
        tenseFocus: 'preterite',
        tenseNote: '«apretó» / «lanzó»: Pretéritos de preparación física y complicidad psicológica.',
        tenseNoteEn: '"apretó" / "lanzó": Preterites capturing firm physical readiness and charged eye contact.',
        audioUrl: '/audio/scenes/s03_03.mp3',
        tokens: [
          { text: 'Nick', lemma: 'Nick', pos: 'nombre propio', gloss: 'Nick', tense: null },
          { 
            text: 'apretó', 
            lemma: 'apretar', 
            pos: 'verbo transitivo', 
            gloss: 'gripped tightly', 
            tense: 'preterite', 
            note: 'Pretérito de tensión física voluntaria.',
            noteEn: 'Preterite. Tightening physical grip on the wheel.'
          },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'volante', lemma: 'volante', pos: 'sustantivo', gloss: 'steering wheel', tense: null },
          { text: 'con', lemma: 'con', pos: 'preposición', gloss: 'with', tense: null },
          { text: 'los', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'nudillos', lemma: 'nudillo', pos: 'sustantivo', gloss: 'knuckles', tense: null },
          { text: 'blancos', lemma: 'blanco', pos: 'adjetivo', gloss: 'white (from grip tension)', tense: null },
          { text: 'y', lemma: 'y', pos: 'conjunción', gloss: 'and', tense: null },
          { 
            text: 'me lanzó', 
            lemma: 'lanzar', 
            pos: 'verbo transitivo + dativo', 
            gloss: 'shot me / flashed me (a look)', 
            tense: 'preterite', 
            note: 'Pretérito metafórico: «lanzar una mirada» (echar una mirada rápida).',
            noteEn: 'Preterite idiom: "lanzar una mirada" (to dart a rapid glance).'
          },
          { text: 'una', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'mirada', lemma: 'mirada', pos: 'sustantivo', gloss: 'look / glance', tense: null },
          { text: 'cómplice', lemma: 'cómplice', pos: 'adjetivo', gloss: 'conspiratorial / complicit', tense: null },
          { text: 'antes de', lemma: 'antes de', pos: 'locución preposicional', gloss: 'before', tense: null },
          { text: 'arrancar.', lemma: 'arrancar', pos: 'infinitivo', gloss: 'launching / taking off', tense: null }
        ]
      },
      {
        id: 's03_04',
        sceneId: 'scene_03',
        speaker: 'NOAH // EL DESPEGUE',
        speakerEn: 'NOAH // THE LAUNCH',
        spanish: 'La bandera cayó; el coche se disparó hacia adelante y me pegué al respaldo del asiento.',
        english: 'The flag dropped; the car rocketed forward and I was slammed back against the seat.',
        tenseFocus: 'preterite',
        tenseNote: '«cayó», «se disparó», «me pegué»: Tres acciones fulminantes que marcan la explosión de velocidad.',
        tenseNoteEn: '"cayó", "se disparó", "me pegué": Three explosive preterite strikes depicting instant g-force.',
        audioUrl: '/audio/scenes/s03_04.mp3',
        tokens: [
          { text: 'La', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'bandera', lemma: 'bandera', pos: 'sustantivo', gloss: 'flag', tense: null },
          { 
            text: 'cayó;', 
            lemma: 'caer', 
            pos: 'verbo intransitivo', 
            gloss: 'fell / dropped', 
            tense: 'preterite', 
            note: 'Pretérito (caer, 3ª sing irregular). Señal de inicio.',
            noteEn: 'Preterite starting signal.'
          },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'coche', lemma: 'coche', pos: 'sustantivo', gloss: 'car', tense: null },
          { 
            text: 'se disparó', 
            lemma: 'dispararse', 
            pos: 'verbo reflexivo metafórico', 
            gloss: 'shot forward / rocketed', 
            tense: 'preterite', 
            note: 'Pretérito de velocidad balística.',
            noteEn: 'Preterite metaphor comparing acceleration to a bullet.'
          },
          { text: 'hacia adelante', lemma: 'hacia adelante', pos: 'locución adverbial', gloss: 'forward', tense: null },
          { text: 'y', lemma: 'y', pos: 'conjunción', gloss: 'and', tense: null },
          { 
            text: 'me pegué', 
            lemma: 'pegarse', 
            pos: 'verbo pronominal', 
            gloss: 'I slammed back / was pinned', 
            tense: 'preterite', 
            note: 'Pretérito pronominal (1ª sing). Fuerza G contra el asiento.',
            noteEn: 'Preterite. Visceral physical feeling of being pinned to the seat.'
          },
          { text: 'al', lemma: 'a + el', pos: 'contracción', gloss: 'to the', tense: null },
          { text: 'respaldo', lemma: 'respaldo', pos: 'sustantivo', gloss: 'backrest', tense: null },
          { text: 'del', lemma: 'de + el', pos: 'contracción', gloss: 'of the', tense: null },
          { text: 'asiento.', lemma: 'asiento', pos: 'sustantivo', gloss: 'seat', tense: null }
        ]
      },
      {
        id: 's03_05',
        sceneId: 'scene_03',
        speaker: 'NOAH // EL DERRAPE EN LA CURVA',
        speakerEn: 'NOAH // HIGH-SPEED DRIFT',
        spanish: 'El asfalto brillaba bajo las ruedas mientras el neumático quemado humeaba en cada curva cerrada.',
        english: 'The asphalt gleamed beneath the tires while the burnt rubber was smoking on every tight curve.',
        tenseFocus: 'imperfect',
        tenseNote: '«brillaba» / «humeaba»: Imperfecto. Describe el rastro continuo de humo y el reflejo mojado del suelo.',
        tenseNoteEn: '"brillaba" / "humeaba": Imperfect. Portrays the steady visual trail of tire smoke and wet road reflections.',
        audioUrl: '/audio/scenes/s03_05.mp3',
        tokens: [
          { text: 'El', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'asfalto', lemma: 'asfalto', pos: 'sustantivo', gloss: 'tarmac / asphalt', tense: null },
          { 
            text: 'brillaba', 
            lemma: 'brillar', 
            pos: 'verbo intransitivo', 
            gloss: 'gleamed / was shining', 
            tense: 'imperfect', 
            note: 'Imperfecto descriptivo continuo.',
            noteEn: 'Imperfect continuous visual sheen.'
          },
          { text: 'bajo', lemma: 'bajo', pos: 'preposición', gloss: 'under / beneath', tense: null },
          { text: 'las', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'ruedas', lemma: 'rueda', pos: 'sustantivo', gloss: 'wheels / tires', tense: null },
          { text: 'mientras', lemma: 'mientras', pos: 'conjunción temporal', gloss: 'while', tense: null },
          { text: 'el', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'neumático', lemma: 'neumático', pos: 'sustantivo', gloss: 'tire / rubber', tense: null },
          { text: 'quemado', lemma: 'quemado', pos: 'participio adjetival', gloss: 'scorched / burning', tense: null },
          { 
            text: 'humeaba', 
            lemma: 'humear', 
            pos: 'verbo intransitivo', 
            gloss: 'was smoking', 
            tense: 'imperfect', 
            note: 'Imperfecto durativo.',
            noteEn: 'Imperfect showing continuous smoke rising from burning tires.'
          },
          { text: 'en', lemma: 'en', pos: 'preposición', gloss: 'on', tense: null },
          { text: 'cada', lemma: 'cada', pos: 'determinante distributivo', gloss: 'each / every', tense: null },
          { text: 'curva cerrada.', lemma: 'curva cerrada', pos: 'sustantivo compuesto', gloss: 'hairpin turn / tight curve', tense: null }
        ]
      },
      {
        id: 's03_06',
        sceneId: 'scene_03',
        speaker: 'NOAH // LA VICTORIA Y EL VÍNCULO',
        speakerEn: 'NOAH // VICTORY & BOND',
        spanish: 'Cruzamos la línea de meta en primer lugar; Nick soltó una carcajada salvaje y me tomó de la mano.',
        english: 'We crossed the finish line in first place; Nick let out a wild laugh and took my hand.',
        tenseFocus: 'preterite',
        tenseNote: '«Cruzamos», «soltó», «tomó»: Tres pretéritos consecutivos que sellan el clímax emocional de la carrera.',
        tenseNoteEn: '"Cruzamos", "soltó", "tomó": Three preterites marking the triumphant emotional breakthrough.',
        audioUrl: '/audio/scenes/s03_06.mp3',
        tokens: [
          { 
            text: 'Cruzamos', 
            lemma: 'cruzar', 
            pos: 'verbo transitivo', 
            gloss: 'we crossed', 
            tense: 'preterite', 
            note: 'Pretérito (1ª plural). Culminación de la carrera.',
            noteEn: 'Preterite (1st plural). Climax of crossing the finish line.'
          },
          { text: 'la', lemma: 'el', pos: 'artículo', gloss: 'the', tense: null },
          { text: 'línea de meta', lemma: 'línea de meta', pos: 'locución sustantiva', gloss: 'finish line', tense: null },
          { text: 'en primer lugar;', lemma: 'en primer lugar', pos: 'locución adverbial', gloss: 'in first place', tense: null },
          { text: 'Nick', lemma: 'Nick', pos: 'nombre propio', gloss: 'Nick', tense: null },
          { 
            text: 'soltó', 
            lemma: 'soltar', 
            pos: 'verbo transitivo', 
            gloss: 'let out / unleashed', 
            tense: 'preterite', 
            note: 'Pretérito de estallido emocional.',
            noteEn: 'Preterite of sudden spontaneous emotional release.'
          },
          { text: 'una', lemma: 'un', pos: 'artículo', gloss: 'a', tense: null },
          { text: 'carcajada', lemma: 'carcajada', pos: 'sustantivo', gloss: 'laugh / burst of laughter', tense: null },
          { text: 'salvaje', lemma: 'salvaje', pos: 'adjetivo', gloss: 'wild / uninhibited', tense: null },
          { text: 'y', lemma: 'y', pos: 'conjunción', gloss: 'and', tense: null },
          { 
            text: 'me tomó de la mano.', 
            lemma: 'tomar de la mano', 
            pos: 'locución verbal + dativo', 
            gloss: 'took my hand', 
            tense: 'preterite', 
            note: 'Pretérito de contacto físico íntimo e inesperado.',
            noteEn: 'Preterite marking an unexpected, electric gesture of romantic connection.'
          }
        ]
      }
    ]
  }
];

// Helper to retrieve a scene by ID
export const getSceneById = (id) => {
  return SCENES_DATA.find((scene) => scene.id === id) || SCENES_DATA[0];
};

// Summary metrics across all scenes for stats display
export const READER_SUMMARY_STATS = {
  totalScenes: SCENES_DATA.length,
  totalSentences: SCENES_DATA.reduce((acc, sc) => acc + sc.sentences.length, 0),
  totalVerbsAnnotated: SCENES_DATA.reduce((acc, sc) => acc + sc.tenseStats.preterite + sc.tenseStats.imperfect, 0)
};
