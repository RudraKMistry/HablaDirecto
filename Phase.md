# Project Roadmap & Execution Phases: HablaDirecto

## 1. Roadmap Overview & Phasing Strategy
Per executive directive, development proceeds strictly sequentially. Phase 0 and Phase 1 deliver the complete, polished primary acquisition engine (A1-B1 high-frequency chunking, active cloze recall, dual-mode accents, audio cadence, and local SRS persistence). Subsequent phases modularly unlock the advanced pedagogical components (Comprehensible Input Reader, Conjugation Matrix, and Dialogue Simulator).

---

## 2. Phased Execution Matrix

### Phase 0: Foundational UI Theme, Design Tokens & App Shell
- **Objective**: Establish the high-aesthetic design tokens, Iberian typography, responsive layout shell, and distraction-free learning environment before feature implementation.
- **Key Deliverables**:
  1. Vite + React application scaffolding with clean directory structure.
  2. Complete `src/index.css` token system (Iberian terracotta/espresso dark theme, fluid typography, accent states).
  3. Header shell, navigation bar, unit progress meter, and responsive layout container.
  4. Audio engine test harness verifying Web Speech API availability across target browsers.
- **"Ends When" Exit Criteria**:
  - App loads in <300ms with zero console errors.
  - Base visual theme is live, verified, and pixel-perfect across desktop and mobile screen sizes.

---

### Phase 1: High-Frequency Core Acquisition Engine (Culpables Edition MVP)
- **Objective**: Build the complete, playable core learning engine taking the user from absolute zero (phonetics, alphabet, syllables, stress rules, sentence mechanics) into the narrative and dialogue world of Mercedes Ron's novels.
- **Key Deliverables**:
  1. **Ground-Zero Phonetics & Sentence Studio** (`src/components/foundations/`):
     - **Stage 1 (Pure Vowels)**: Physiological mouth position guides, pure monophthongs (A, E, I, O, U), minimal pair ear training.
     - **Stage 2 (Diphthongs & Hiatus)**: Strong vs weak vowel combinations (*ai, au, ei, eu, ia, ie, io, ua, ue, uo*) and tilde hiatus breaks (*tí-o, pa-ís*).
     - **Stage 3 (27-Letter Alphabet Soundboard)**: Complete letter-by-letter soundboard with IPA symbols, letter names, and dental articulation (*d/t*).
     - **Stage 4 (Chameleon Consonants & Clusters)**: Hard/soft *c* (*ca/que/qui/co/cu*), *g/gu/gü*, *j*, *rr/r* tongue-trill coaching, *ll/y*, *b/v*, silent *h*.
     - **Stage 5 (Syllabification & Cadence)**: Open-syllable segmentation tools and staccato cadence trainer.
     - **Stage 6 (Invariant Stress & Tilde Decryption)**: Interactive rules engine (Palabras Llanas, Agudas, Esdrújulas) with real-time accent placement validation.
     - **Stage 7 (Connected Speech & Sinalefa)**: Vowel linking ear-training drills to decode fast native speech.
     - **Sentence Genesis Sandbox**: Drag-and-drop / click-to-assemble sentence builder (gender/number agreement, subject-pronoun dropping, negation, inverted `¿?` and `¡!`).
  2. **Immutable Curriculum Dataset** (`src/data/curriculum.js`): 10 progressive units transitioning from foundational sentence building to YA emotional states, dramatic dialogue, narrative past tenses (Pretérito vs Imperfecto), clitic pronoun cascades, and contemporary youth idioms.
  3. **Active Cloze Recall Component**: Production drills targeting high-impact verbs (*miró, sentía, me acerqué, juró, apartó*) with immediate contextual explanations.
  4. **Dual-Mode Accent Handling**: Forgiving by default with educational notice, strict toggle in settings.
  5. **Interactive On-Screen Diacritic Chips**: Rapid typing helpers (`á`, `é`, `í`, `ó`, `ú`, `ñ`, `¡`, `¿`).
  6. **Native Audio Controller**: Web Speech API audio with dramatic cadence pacing, speed toggle (1.0x / 0.75x), and hotkey triggers (`Spacebar`).
  7. **SM-2 Spaced Repetition Engine**: Tracks retention of foundational phonetic items, high-frequency lemmas, and novel patterns.
  8. **Client-Side Persistence**: `localStorage` store with complete JSON export/import backup.
- **"Ends When" Exit Criteria**:
  - Learner can interactively explore the alphabet and phonetic rules, build basic sentences in the sandbox, and advance through the core narrative drills with verified local persistence and audio playback.

---

### Phase 2: Graded Novel Scene Reader (*Culpables* Passages)
- **Objective**: Provide immersive, high-tension reading passages inspired by the narrative and dialogue style of *Culpa mía*.
- **Key Deliverables**:
  1. Graded bilingual scene reader featuring authentic multi-character dialogues and descriptive prose (Noah's arrival in California, tension at the mansion, the street races).
  2. Narrative Tense Color-Coded Highlighter: visual toggle highlighting Pretérito (actions) and Imperfecto (descriptions/emotions) to train the reader's grammatical intuition.
  3. Interactive word glossing: tap/click any word to reveal its lemma, tense, and contextual meaning in young adult fiction.
  4. One-click sentence mining: save any dramatic line with audio directly into the user's active SRS drill deck.
- **"Ends When" Exit Criteria**:
  - Learner can read a multi-page dramatic passage, toggle tense highlighters, inspect vocabulary in context, and mine sentences seamlessly.

---

### Phase 3: High-Intensity Conjugation & Grammar Matrix Workbench (COMPLETED & VERIFIED)
- **Objective**: Deep deliberate practice on Spanish morphology and persistent linguistic traps.
- **Key Deliverables**:
  1. Conjugation matrix dataset for regular (*-ar*, *-er*, *-ir*) and irregular verbs (*ser*, *estar*, *ir*, *tener*, *hacer*, *decir*, *poder*, *poner*, *ver*, *querer*, *venir*, *sentir*, *mirar*, *acercarse*).
  2. Rapid-fire conjugation drill module with tense filters (Present, Preterite, Imperfect, Subjunctive, Future), live timer, streak counter, and instant scorecards.
  3. Tricky distinction workbenches with diagnostic challenges (*Pretérito vs Imperfecto* with POV simulator, *Ser vs Estar* with adjective meaning shifts, *Por vs Para* with contrasting pairs).
- **"Ends When" Exit Criteria**:
  - Learner can inspect full 6-pronoun paradigms across 5 tenses, complete timed 20-card conjugation sprints with instant scorecards and error breakdowns, and practice the 3 persistent linguistic traps. [SATISFIED]

---

### Phase 4: Situational Dialogue Simulator & YA Idiom Dictionary (COMPLETED & VERIFIED)
- **Objective**: Pragmatic communicative confidence in real-life Spanish scenarios and authentic YA conversational fluency.
- **Key Deliverables**:
  1. Branching dialogue engine featuring 4 deep, multi-turn conversational scenarios:
     - *Bar La Travesía (Madrid)*: Fast-paced tapas bar etiquette, casual *tú cortés*, ordering customs.
     - *Frente al Mar (Carreras Ilegales / YA Drama)*: High-tension confrontation inspired by Mercedes Ron's *Culpables*, emotional vulnerability vs stubborn pride.
     - *Hotel boutique en Sevilla*: Polite formal register (*usted*), hospitality subtleties, resolving reservations.
     - *El Taller de Motores (Polígono Sur, Madrid)*: Technical automotive and street negotiation, direct pragmatic register.
  2. Cultural & Pragmatic Register Calibration: Real-time scoring (0-100%), instant native feedback on etiquette, and chronological decision audit trail.
  3. Mercedes Ron Novel Idioms & Street Slang Dictionary: 12 curated contemporary expressions (*estar hasta las narices, dar un vuelco el corazón, poner de los nervios, dar la cara, hacerse el duro, costar un ojo de la cara, no tener pelos en la lengua, perder los papeles, ir al grano, tener química, importar un pimiento, no ver la hora*), each with category filters, literal vs real meaning, authentic novel drama quotes, linguistic keys, and audio pronunciation.
  4. Native Dual-Engine Speech Synthesis: Playback for all dialogue turns, choices, and novel quotes with voice selection (Álvaro & Elvira - Spain / Dalia - LatAm).
- **"Ends When" Exit Criteria**:
  - Learner can navigate branching conversational scenarios from prompt to conclusion, receive real-time pragmatic calibration feedback, and explore contextual YA idioms with audio. [SATISFIED]

---

### Phase 5: Production Polish, PWA Offline Cache & Launch (COMPLETED & VERIFIED)
- **Objective**: Production readiness, offline packaging, and zero-defect audit.
- **Key Deliverables**:
  1. Service Worker (`public/sw.js`) with Cache-First for static assets, Network-First for HTML navigation, and runtime audio caching for 100% offline functionality.
  2. PWA Web App Manifest (`public/manifest.webmanifest`) with standalone display mode, Iberian theme color (`#090B0E`), and responsive SVG icons.
  3. Client PWA service (`src/services/pwaService.js`) handling SW registration, online/offline status detection, and install prompts.
  4. Settings Modal integration with real-time network status pill (`EN LÍNEA · ONLINE` / `SIN CONEXIÓN`), Service Worker indicator, and one-click offline cache refresh.
  5. Optimized Vite chunk splitting (`manualChunks(id)`) isolating large datasets (`novel-data`, `dialogue-data`, `matrix-data`, `vendor`) with zero build warnings.
  6. Automated 9-test test suite (`tests/suite.test.mjs`) passing 100% and 0 oxlint warnings across all 38 files.
- **"Ends When" Exit Criteria**:
  - Zero console errors, automated test suite passes 100%, offline mode and PWA manifest validated, production build compiled cleanly in <1.5s. [SATISFIED]

---

## 3. Demo Risk Plan & Feature Cut-Order
If development time or execution constraints require aggressive scope reduction, the fallback sequence is strictly enforced:
1. **First to Cut**: Phase 4 (Dialogue Simulator) -> Deferred to post-hackathon backlog.
2. **Second to Cut**: Phase 3 (Conjugation Matrix) -> Reduced to basic static reference cheatsheets.
3. **Third to Cut**: Phase 2 (Story Reader) -> Reduced to 2 starter sample stories.
4. **UNTOUCHABLE CORE**: Phase 0 (UI Theme Foundation) + Phase 1 (Active Cloze Recall, Audio, SRS, 10 Units) are **IMMUTABLE**. They will never be cut under any circumstances.
