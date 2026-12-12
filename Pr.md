# Project Requirements Specification (PRD): HablaDirecto (Culpables Edition)

## 1. Executive Product Vision
HablaDirecto (Culpables Edition) is a purpose-built Spanish acquisition engine tailored to one definitive objective: **empowering the learner to read Mercedes Ron's bestselling trilogy (*Culpa mía*, *Culpa tuya*, *Culpa nuestra*) in original Spanish.** 

Standard language apps waste months on irrelevant travel phrases ("Where is the bank?", "I want chicken"). This application cuts straight to the literary, grammatical, and colloquial backbone of contemporary Spanish young adult drama: high-tension dialogues, raw emotional confessions, narrative past tenses (Pretérito vs. Imperfecto), clitic pronoun cascades, and modern Spanish slang.

---

## 2. User Persona

### 2.1 The Dedicated Novel Reader
- **Name**: Taylor, 26, Reader & Spanish Language Aspirant
- **North Star Goal**: Read *Culpa mía*, *Culpa tuya*, and *Culpa nuestra* by Mercedes Ron cover-to-cover in authentic Spanish without feeling lost or looking up every other word.
- **Why Standard Apps Failed**:
  - Apps like Duolingo teach childish sentences and tourist trivia that never appear in novels.
  - No instruction on how authors like Mercedes Ron transition between the *imperfecto* (setting atmospheric tension and heartbeats) and *pretérito indefinido* (sudden actions, car chases, slamming doors).
  - Complete absence of real youth dialogue, sarcasm, bantering *tú* pronouns, and emotional outbursts.
- **Success Criteria**: Finish the 10 core units and independently comprehend the opening chapters of *Culpa mía* with uninterrupted flow.

---

## 3. MoSCoW Prioritization Framework

### 3.1 MUST HAVE (Phase 1 Core Engine - Foundations to Fiction)
| ID | Requirement | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **REQ-M00A** | Granular 7-Step Phonetics Mastery Course (Laboratorio Fonético) | Step-by-step progressive phonetics course: (1) 5 Pure Vowels & Mouth Positioning (A, E, I, O, U), (2) Diphthongs & Hiatus (strong vs weak vowels), (3) 27-Letter Alphabet Soundboard with IPA & mouth mechanics, (4) Chameleon Consonants (*c/qu*, *g/gu/gü*, *j*, *rr/r*, *ll/y*, *b/v*, silent *h*), (5) Syllabification & Staccato Cadence, (6) The Invariant Stress & Tilde Decryption Code (Llanas, Agudas, Esdrújulas), (7) Connected Speech & Sinalefa (vowel linking between words). | 1. 7 progressive dedicated interactive stages.<br>2. Full audio support for every letter, syllable, and word.<br>3. Anatomical mouth guides and English comparison notes. |
| **REQ-M00B** | Phonetic Ear-Training & Minimal Pair Quizzes | Auditory discrimination practice training the ear to distinguish subtle Spanish phonetic differences that change word meanings. | 1. Interactive quizzes for minimal pairs: *pero* vs *perro*, *caro* vs *carro*, *canto* vs *cantó*, *ce* vs *que*.<br>2. Multi-speed playback (0.5x ultra-slow, 0.75x slow, 1.0x native).<br>3. Syllable-by-syllable interactive click playback. |
| **REQ-M00C** | Sentence Genesis Blueprint (Cómo se Forma una Frase) | Interactive structural sandbox teaching: (1) Gender & Number agreement (*el chico alto* / *la chica alta*), (2) Subject Pronoun Dropping (*hablo* vs *yo hablo*), (3) SVO Word Order & Immediate Negation (*no* before verb), (4) Inverted punctuation (`¿?` and `¡!`). | 1. Drag-and-drop / click-to-assemble sentence builder.<br>2. Real-time agreement error diagnostics. |
| **REQ-M01** | *Culpables* Literary Curriculum (10 Units) | 10 progressive units structured specifically around YA drama and novel narrative: (1) First-Person States, (2) Dialogue & Banter, (3) Sudden Narrative Actions (Pretérito), (4) Ongoing Emotions & Setting (Imperfecto), (5) Reflexives & Pronoun Clitics, (6) Sensory & Physical Tension, (7) Youth Slang & Exclamations, (8) Emotional Subjunctive, (9) Secrets & Conflict, (10) Chapter 1 Novel Prep. | 1. Exactly 10 progressive units with 10-15 authentic sentences each.<br>2. Sentences mirror the phrasing style of Mercedes Ron's writing. |
| **REQ-M02** | Active Cloze Recall on Narrative Verbs & Pronouns | Fill-in-the-blank production targeting critical verb inflections (*dije, sentía, me miró, te alejas*) and pronouns (*se, me, te, lo*). | 1. Immediate validation with linguistic notes on tense and emotion.<br>2. Dual-mode accent tolerance (forgiving default with reminder; strict mode available). |
| **REQ-M03** | Audio Synthesis & Dramatic Cadence | Real-time speech synthesis delivering native Spanish cadence with natural sentence prosody. | 1. Spanish voice (`es-ES` / `es-MX`) with speed toggle (1.0x / 0.75x) and `Spacebar` replay hotkey. |
| **REQ-M04** | Novel Vocabulary Spaced Repetition (SRS) | SM-2 interval scheduler prioritizing the top 1,500 words most frequently appearing in *Culpa mía*. | 1. Scheduled retention based on user ratings (Again, Hard, Good, Easy).<br>2. Local storage persistence across browser reloads. |
| **REQ-M05** | On-Screen Spanish Diacritic Chips | Dedicated on-screen helper buttons (`á`, `é`, `í`, `ó`, `ú`, `ñ`, `¡`, `¿`) for typing speed on English keyboards. | 1. Inserts character at current cursor position with zero field de-focus. |

### 3.2 SHOULD HAVE (Phase 2 - *Culpables* Scene Reader)
| ID | Requirement | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **REQ-S01** | Graded Scene & Dialogue Reader | Bilingual/annotated short novel scenes (Noah's arrival at the mansion, the first argument with Nick, the underground car race). | 1. Tap/click any word to reveal its lemma, tense, and meaning.<br>2. One-click button to "Mine Sentence" into active SRS review deck. |
| **REQ-S02** | Narrative Tense Highlighter | Visual toggle highlighting Pretérito (actions) in coral and Imperfecto (background/emotions) in gold to train the reader's eye. | 1. Color-coded grammatical markup for reading passages. |

### 3.3 COULD HAVE (Phase 3 & 4 - Advanced Modules)
| ID | Requirement | Description | Acceptance Criteria |
| :--- | :--- | :--- | :--- |
| **REQ-C01** | High-Tension Dialogue Simulator | Interactive roleplay conversations simulating intense bantering exchanges between characters. | 1. Branching dialogue choices with pragmatic tone feedback. |
| **REQ-C02** | Romance & Drama Idiom Glossary | Interactive index of colloquial Spanish expressions (*estar hasta las narices, poner de los nervios, dar un vuelco el corazón*). | 1. Searchable dictionary with example novel sentences and audio. |

### 3.4 WON'T HAVE (Strict Anti-Scope)
| ID | Disallowed Feature | Reason |
| :--- | :--- | :--- |
| **REQ-W01** | Tourist Phrasebook Modules | Useless for reading romantic/dramatic fiction. |
| **REQ-W02** | Formal Corporate Spanish | Irrelevant to the conversational, first-person youth register of the trilogy. |
| **REQ-W03** | Gamified Cartoon Hearts / Mascots | Distracts from serious reading flow and vocabulary acquisition. |

---

## 4. Core User Stories & Acceptance Criteria

### Story 0: Ground-Zero Pronunciation & Sentence Genesis
> **As an** absolute beginner with zero prior Spanish experience,  
> **I want to** explore the 27 Spanish letters, hear how vowels never change their sound, learn why "c" changes before "e/i", and construct my first grammatical sentence,  
> **So that** I understand the fundamental phonetic and grammatical rules of Spanish before trying to read full literary prose.

- **Given**: The user launches the application for the first time.
- **When**: The user opens "El Fundamento: Phonetics & Sentence Studio".
- **Then**: 
  - The user can click any letter on the 27-letter interactive soundboard and hear its isolated native phonetic pronunciation.
  - The user learns the 2 natural stress rules (ending in vowel/n/s vs other consonants) and tests why *canción* and *árbol* have tildes.
  - The user practices building a basic sentence: subject + verb + object, observing how Spanish drops the subject pronoun (*"Hablo español"* instead of *"Yo hablo español"*).

### Story 1: Conquering the Narrative Past Tense Gap
> **As an** aspiring reader of *Culpa mía*,  
> **I want to** master the instantaneous difference between *miró* (he looked) and *miraba* (he was looking/used to look),  
> **So that** I don't stumble every time Mercedes Ron shifts between action and emotional description.

- **Given**: The user is studying Unit 4 ("Narrative Past: The Story Unfolds").
- **When**: The prompt appears: *"Mientras él me _____ a los ojos, yo no pude decir nada."* with hint `(mirar: imperfecto)`.
- **Then**: 
  - User types `miraba` and hits `Enter`.
  - System confirms with: *"¡Exacto! Imperfecto is used for ongoing, background actions ('While he was looking into my eyes') interrupted by a single preterite action ('pude decir')."*
  - The phrase audio plays immediately.

### Story 2: Mastering Emotional Dialogue & Pronoun Cascades
> **As a** reader eager to understand romantic tension and arguments,  
> **I want to** internalize clitic pronoun combinations like *se me acercó* and *te lo juro*,  
> **So that** dialogue between Noah and Nick sounds natural and immediate in my head.

- **Given**: The user encounters: *"Nick se _____ acercó tanto que sentí su respiración."* with prompt `(me)`.
- **When**: The user types `me`.
- **Then**: System highlights the clitic cascade *se me acercó* ("he came up close to me") and updates the card's interval.
