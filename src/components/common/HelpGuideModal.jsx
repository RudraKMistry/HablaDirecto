import React, { useState, useEffect } from 'react';
import BrandLogo from './BrandLogo';
import './helpGuide.css';

export default function HelpGuideModal({ isOpen, onClose, initialSection = 'overview' }) {
  const [activeSection, setActiveSection] = useState(initialSection);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="help-modal-overlay" onClick={onClose}>
      <div className="help-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="help-modal-header">
          <div className="help-modal-title-group">
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '4px' }}>
              <BrandLogo size={26} />
              <span className="help-eyebrow" style={{ marginBottom: 0 }}>COMPREHENSIVE USER MANUAL & PEDAGOGICAL COMPANION</span>
            </div>
            <h2 className="help-title">HablaDirecto Complete Architecture Guide</h2>
            <p className="help-subtitle">
              Master Spanish through high-engagement YA fiction (<em>Culpa Mía</em>) across 4 structured, interconnected learning stages.
            </p>
          </div>
          <button 
            type="button" 
            className="help-close-btn"
            onClick={onClose}
            aria-label="Close Guide"
          >
            ✕
          </button>
        </div>

        {/* Navigation Sidebar & Content Body */}
        <div className="help-modal-layout">
          <nav className="help-nav-sidebar">
            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveSection('overview')}
            >
              <span className="help-nav-icon">📖</span>
              <span>Overview & Pedagogy</span>
            </button>

            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'tab0' ? 'active' : ''}`}
              onClick={() => setActiveSection('tab0')}
            >
              <span className="help-nav-icon">🗣</span>
              <span>Tab 00: Phonetics Studio</span>
            </button>

            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'tab1' ? 'active' : ''}`}
              onClick={() => setActiveSection('tab1')}
            >
              <span className="help-nav-icon">🎯</span>
              <span>Tab 01: Cloze & Spaced Repetition</span>
            </button>

            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'tab2' ? 'active' : ''}`}
              onClick={() => setActiveSection('tab2')}
            >
              <span className="help-nav-icon">🎬</span>
              <span>Tab 02: Atelier Scene Reader</span>
            </button>

            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'tab3' ? 'active' : ''}`}
              onClick={() => setActiveSection('tab3')}
            >
              <span className="help-nav-icon">⚡</span>
              <span>Tab 03: Morphology Lab</span>
            </button>

            <button 
              type="button" 
              className={`help-nav-item ${activeSection === 'tab4' ? 'active' : ''}`}
              onClick={() => setActiveSection('tab4')}
            >
              <span className="help-nav-icon">🎭</span>
              <span>Tab 04: Dialogue Simulator</span>
            </button>

            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'audio' ? 'active' : ''}`}
              onClick={() => setActiveSection('audio')}
            >
              <span className="help-nav-icon">🎧</span>
              <span>Acoustic Audio & Dialects</span>
            </button>

            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'shortcuts' ? 'active' : ''}`}
              onClick={() => setActiveSection('shortcuts')}
            >
              <span className="help-nav-icon">⌨</span>
              <span>Shortcuts, Controls & Tildes</span>
            </button>

            <button 
              type="button"
              className={`help-nav-item ${activeSection === 'faq' ? 'active' : ''}`}
              onClick={() => setActiveSection('faq')}
            >
              <span className="help-nav-icon">❓</span>
              <span>Troubleshooting & FAQ</span>
            </button>
          </nav>

          {/* Content Pane */}
          <div className="help-content-pane">
            {/* 1. OVERVIEW & PEDAGOGY */}
            {activeSection === 'overview' && (
              <div className="help-section-block">
                <h3>The 4-Stage Spanish Acquisition Strategy</h3>
                <p>
                  Most language learners fail because they study grammatical rules in isolation from artificial, dry dialogues ("Where is the library?"). <em>HablaDirecto</em> leverages <strong>High-Engagement Comprehensible Input</strong> using Mercedes Ron's international bestselling YA novel <em>Culpa Mía</em> (My Fault).
                </p>

                <div className="help-why-callout">
                  <div className="help-why-badge">
                    <span>✦ WHY AM I DOING THIS? · PEDAGOGICAL PHILOSOPHY</span>
                  </div>
                  <p>
                    Traditional language apps trap you in superficial multiple-choice gamification with zero emotional connection. <em>HablaDirecto</em> unites <strong>Krashen's Comprehensible Input</strong> with <strong>SuperMemo SM-2 Active Retrieval</strong> inside authentic literature.
                  </p>
                  <p className="help-why-importance">
                    <strong>Its Importance to Fluency: </strong>
                    By grounding phonetics, vocabulary, and grammar inside an interconnected, dramatic world (<em>Culpa Mía</em>), your brain forms rich episodic memories. You stop mentally translating words one-by-one and start thinking in organic Spanish thought-chunks.
                  </p>
                </div>

                <div className="help-steps-grid">
                  <div className="help-step-card">
                    <div className="step-badge">Stage 0</div>
                    <h4>00 · El Fundamento (Phonetics)</h4>
                    <p>
                      Spanish is 100% phonetic. Learn the 5 invariant monophthongs, the single alveolar tap vs trilled R, stress accentuation rules, and connected speech before reading.
                    </p>
                  </div>

                  <div className="help-step-card">
                    <div className="step-badge">Stage 1</div>
                    <h4>01 · Lecciones Culpables (Active Cloze)</h4>
                    <p>
                      50 curated sentences across 10 progressive CEFR levels (A1 to B1+). You type missing verbs from memory under the guidance of an automated SuperMemo SM-2 algorithm.
                    </p>
                  </div>

                  <div className="help-step-card">
                    <div className="step-badge">Stage 2</div>
                    <h4>02 · Lector de Escenas (Scene Reader)</h4>
                    <p>
                      Immerse yourself in authentic chapters alternating Noah's and Nick's points of view. Click any verb for an instant morphological breakdown, toggle English subtitles, and mine flashcards.
                    </p>
                  </div>

                  <div className="help-step-card">
                    <div className="step-badge">Stage 3</div>
                    <h4>03 · Laboratorio Morfológico (Grammar Matrix)</h4>
                    <p>
                      Inspect full 6-pronoun paradigms across 5 tenses, build instant reflex speed with 15-second rapid sprints, and master the 3 major linguistic traps (*Pretérito vs Imperfecto*, *Ser vs Estar*, *Por vs Para*).
                    </p>
                  </div>
                </div>

                <div className="help-tip-box">
                  <strong>💡 The Optimal 25-Minute Daily Study Routine:</strong>
                  <ol style={{ margin: '8px 0 0 18px', padding: 0 }}>
                    <li><strong>00–05 min:</strong> Tab 00 — Warm up vocal apparatus with 5 Pure Vowels and Chameleon Consonants.</li>
                    <li><strong>05–15 min:</strong> Tab 01 — Complete your daily SM-2 review queue (type conjugations, listen to audio).</li>
                    <li><strong>15–20 min:</strong> Tab 02 — Read 1 Scene in the Reader; click unknown verbs and bookmark 2 new sentences.</li>
                    <li><strong>20–25 min:</strong> Tab 03 — Run a 10-card Rapid Sprint to solidify reflex recall.</li>
                  </ol>
                </div>
              </div>
            )}

            {/* 2. TAB 00: PHONETICS STUDIO */}
            {activeSection === 'tab0' && (
              <div className="help-section-block">
                <h3>Tab 00: El Fundamento (Phonetics Studio)</h3>
                <p>
                  English speakers carry heavy accents because English vowels glide into diphthongs (e.g. saying "no" sounds like [noʊ]). Spanish phonetics has <strong>zero vowel reduction</strong>—every vowel is short, sharp, and invariable.
                </p>

                <div className="help-why-callout">
                  <div className="help-why-badge">
                    <span>✦ WHY AM I DOING THIS? · VOCAL MOTOR RETRAINING</span>
                  </div>
                  <p>
                    English vowels are lazy and collapse into ambiguous "schwas" (/ə/). Spanish has exactly 5 pure, tense monophthongs that never reduce, and strict syllable-timed rhythm. Skipping phonetics guarantees carrying English habits into every spoken sentence.
                  </p>
                  <p className="help-why-importance">
                    <strong>Its Importance to Fluency: </strong>
                    Mastering these 8 phonetic stages gives you 100% phonetic reading accuracy (you can pronounce any written Spanish word accurately on sight) and tunes your ear to connected speech (<em>sinalefa</em>) so fast native conversations become intelligible.
                  </p>
                </div>

                <div className="help-instruction-list">
                  <div className="instruction-item">
                    <span className="inst-num">1</span>
                    <div>
                      <strong>01 Vocales Puras (The 5 Monophthongs: A, E, I, O, U)</strong>
                      <p>
                        Click each letter card or speaker button to hear native pronunciation. Keep your tongue, jaw, and lips completely stationary while pronouncing each vowel.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">2</span>
                    <div>
                      <strong>02 Diptongos & Hiatos (Vowel Merging vs Fracturing)</strong>
                      <p>
                        Understand strong vowels (<strong>A, E, O</strong>) vs weak vowels (<strong>I, U</strong>). Two strong vowels side-by-side break into two separate syllables (hiatus: <em>ca-os</em>), whereas a strong and weak vowel fuse into one syllable (diphthong: <em>bai-le</em>).
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">3</span>
                    <div>
                      <strong>04 Consonantes Camaleón (Critical Sound Traps)</strong>
                      <p>
                        Train the distinction between the single alveolar tap in <em>pero</em> (but) and the alveolar trill in <em>perro</em> (dog). Also test Castilian theta distinction [θ] for C/Z vs Latin American [s].
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">4</span>
                    <div>
                      <strong>06 Acentuación Invariante (The 3 Natural Accent Rules)</strong>
                      <p>
                        • <strong>Llanas:</strong> Words ending in Vowel, N, or S naturally stress the second-to-last syllable (<em><u>ca</u>sa</em>, <em><u>ha</u>blan</em>).<br/>
                        • <strong>Agudas:</strong> Words ending in any other consonant naturally stress the last syllable (<em>can<u>tar</u></em>, <em>fe<u>liz</u></em>).<br/>
                        • <strong>Written Tildes (´):</strong> Only used when a word breaks these two natural rules (<em>inmóvil</em>, <em>corazón</em>).
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">5</span>
                    <div>
                      <strong>07 Habla Conectada (Sinalefa) & 08 Sentence Genesis</strong>
                      <p>
                        Observe how native speakers merge vowels across word boundaries (e.g., <em>va a hablar</em> sounds like [bah-blahr]). Use the Sentence Genesis sandbox to assemble grammar chips into full spoken sentences.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 3. TAB 01: CLOZE DRILLS */}
            {activeSection === 'tab1' && (
              <div className="help-section-block">
                <h3>Tab 01: Lecciones Culpables (Active Cloze & Spaced Repetition)</h3>
                <p>
                  Active recall is scientifically proven to produce 300% greater retention than passive recognition. Here you actively generate conjugations from memory within real narrative context.
                </p>

                <div className="help-why-callout">
                  <div className="help-why-badge">
                    <span>✦ WHY AM I DOING THIS? · OVERCOMING THE RECOGNITION ILLUSION</span>
                  </div>
                  <p>
                    Passive reading and multiple-choice quizzes fool you into believing you know a grammar concept because your eyes recognize it. But spontaneous speaking requires <em>generation</em>, not recognition. Cloze recall forces your brain to retrieve and type the exact conjugation under time and context constraints.
                  </p>
                  <p className="help-why-importance">
                    <strong>Its Importance to Fluency: </strong>
                    Active retrieval builds durable synaptic pathways. Combined with the SuperMemo SM-2 spaced repetition curve, this eliminates the dreaded 5-second conversational pause by turning verb conjugations into automatic reflexes.
                  </p>
                </div>

                <div className="help-instruction-list">
                  <div className="instruction-item">
                    <span className="inst-num">1</span>
                    <div>
                      <strong>Step 1: Context Clues & Target Identification</strong>
                      <p>
                        Look at the sentence blank and read the English translation beneath it. Note the subject pronoun (e.g., <em>yo</em>, <em>Noah</em>, <em>Nick</em>) and the narrative tense required (Presente, Pretérito, or Imperfecto).
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">2</span>
                    <div>
                      <strong>Step 2: Type Conjugated Form (Using Accent Chips)</strong>
                      <p>
                        Type the exact verb into the blank. If your physical keyboard lacks Spanish diacritics, click the gold accent buttons (<code>á</code> <code>é</code> <code>í</code> <code>ó</code> <code>ú</code> <code>ñ</code>) located directly above the input box.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">3</span>
                    <div>
                      <strong>Step 3: Verification & The Golden Glide</strong>
                      <p>
                        Press <kbd>Enter</kbd> or click <em>Verificar Forma</em>. If correct, the input box seamlessly dissolves into the text baseline. If you omitted an accent (e.g. typing <em>subia</em> instead of <em>subía</em>), an educational golden accent glide will highlight the missing tilde.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">4</span>
                    <div>
                      <strong>Step 4: Cadencia Audio & Fast Keyboard Navigation</strong>
                      <p>
                        Click <em>Cadencia</em> to listen to the sentence pronounced in native rhythm. Press <kbd>Enter</kbd> a second time to immediately load the next sentence without touching your mouse!
                      </p>
                    </div>
                  </div>
                </div>

                <div className="help-tip-box">
                  <strong>🔄 How the SM-2 Spaced Repetition Engine Schedules Your Cards:</strong>
                  <p style={{ margin: '6px 0 0', fontSize: '13px', color: '#E2E8F0' }}>
                    • <strong>Nuevo:</strong> Card introduced for the first time.<br/>
                    • <strong>En Aprendizaje:</strong> Recalled correctly once; scheduled for 1-day review.<br/>
                    • <strong>Dominada (Mastered):</strong> Recalled correctly 2+ consecutive times; interval expands exponentially (6 days, then 16 days).<br/>
                    • <strong>Missed Cards:</strong> An incorrect answer immediately resets the card to Repetition 0 so you will see it again during the same session.
                  </p>
                </div>
              </div>
            )}

            {/* 4. TAB 02: SCENE READER */}
            {activeSection === 'tab2' && (
              <div className="help-section-block">
                <h3>Tab 02: Lector de Escenas (Atelier Scene Reader)</h3>
                <p>
                  Read authentic Spanish novel prose with real-time pedagogical tools, synchronized audio, and customizable reading windows.
                </p>

                <div className="help-why-callout">
                  <div className="help-why-badge">
                    <span>✦ WHY AM I DOING THIS? · AUTHENTIC COMPREHENSIBLE INPUT</span>
                  </div>
                  <p>
                    Drills build grammar knowledge, but only immersive reading builds natural communicative intuition. The Scene Reader exposes your brain to real, un-sanitized Spanish prose, complex clitic pronoun cascading (<em>se lo dijo</em>), and natural narrative aspect.
                  </p>
                  <p className="help-why-importance">
                    <strong>Its Importance to Fluency: </strong>
                    You acquire vocabulary in its natural habitat—surrounded by prepositions, collocations, and character emotions. Mining these sentences directly into your SRS flashcard deck ensures you study Spanish you actually care about.
                  </p>
                </div>

                <div className="help-instruction-list">
                  <div className="instruction-item">
                    <span className="inst-num">1</span>
                    <div>
                      <strong>Dual Perspectives: Chapters 1 to 5</strong>
                      <p>
                        Chapters 1, 3, and 5 follow <strong>Noah</strong> (17, arriving from Canada with unresolved emotional baggage). Chapters 2 and 4 switch to <strong>Nick</strong> (wealthy, cynical, leading a secret double life in underground racing).
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">2</span>
                    <div>
                      <strong>Clicking Highlighted Verbs (Morphological Inspector)</strong>
                      <p>
                        Every key verb is highlighted in gold or cyan. Click any verb (e.g. <em>subía</em>, <em>frenó</em>, <em>miraba</em>) to open the <strong>Word Gloss Drawer</strong>, displaying the infinitive root, exact tense, grammatical mood, and English translation.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">3</span>
                    <div>
                      <strong>Parallel Subtitles & Grammar Highlighting</strong>
                      <p>
                        Click <strong>👁 Subtítulos</strong> in the reader toolbar to toggle line-by-line English translations. Click <strong>💡 Gramática</strong> to visually color-code Pretérito (completed point-in-time) vs Imperfecto (continuous backdrop).
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">4</span>
                    <div>
                      <strong>🔖 Sentence Mining into SRS Deck</strong>
                      <p>
                        Found a sentence you want to memorize? Click the <strong>🔖 bookmark icon</strong> beside any paragraph. The sentence is automatically saved to your browser review queue, accessible anytime via the <strong>📚 SRS</strong> button in the top right.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">5</span>
                    <div>
                      <strong>Floating Atelier Card Controls (Move, Resize & Centrar)</strong>
                      <p>
                        • <strong>Move:</strong> Click and drag the card header bar to position the text anywhere over the scenic background.<br/>
                        • <strong>Resize:</strong> Click and drag the bottom-right corner to expand or narrow the reading window.<br/>
                        • <strong>Centrar:</strong> Click <em>↺ Centrar</em> to reset the card to the standard lower-center position.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5. TAB 03: MORPHOLOGY LAB */}
            {activeSection === 'tab3' && (
              <div className="help-section-block">
                <h3>Tab 03: Laboratorio Morfológico (Matrix Workbench)</h3>
                <p>
                  High-intensity deliberate practice for mastering irregular Spanish verbs and tricky grammar contrasts.
                </p>

                <div className="help-why-callout">
                  <div className="help-why-badge">
                    <span>✦ WHY AM I DOING THIS? · HIGH-INTENSITY REFLEX AUTOMATION</span>
                  </div>
                  <p>
                    Spanish irregular verbs (<em>ir, ser, estar, tener, hacer, decir</em>) have erratic stem mutations (<em>fui, estuve, tuve, hice, dije</em>) that cause severe cognitive bottlenecks in conversation. The Morphology Lab decouples these mechanics from reading for laser-focused deliberate practice.
                  </p>
                  <p className="help-why-importance">
                    <strong>Its Importance to Fluency: </strong>
                    The 15-second timer forces you to stop translating and start trusting your subconscious reflexes. Mastering the 3 deadly traps (<em>Pretérito vs Imperfecto</em>, <em>Ser vs Estar</em>, <em>Por vs Para</em>) prevents the most common errors that confuse native listeners.
                  </p>
                </div>

                <div className="help-instruction-list">
                  <div className="instruction-item">
                    <span className="inst-num">▦</span>
                    <div>
                      <strong>Mode A: Matriz de Paradigmas (Paradigm Explorer)</strong>
                      <p>
                        Search or select any verb chip (<em>ser, estar, ir, tener, hacer, decir, poder, poner, querer, venir, mirar, sentir</em>). Inspect full 6-pronoun conjugations across 5 tenses (*Presente, Pretérito Indefinido, Pretérito Imperfecto, Subjuntivo Presente, Futuro Simple*). Irregular roots and endings are color-coded in gold and rose. Click any cell to hear native audio!
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">⚡</span>
                    <div>
                      <strong>Mode B: Sprint Rápido (Timed Reflex Drill)</strong>
                      <p>
                        Real conversation requires subconscious speed. Choose 10, 20, or 30 cards. You have <strong>15 seconds</strong> per card to conjugate the target verb for the given subject. Correct answers build a Combo Multiplier (<code>🔥 x Combo</code>). Missed answers generate clear pedagogical feedback.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">⚖</span>
                    <div>
                      <strong>Mode C: Trampas Lingüísticas (The 3 Deadly Traps)</strong>
                      <p>
                        Deeply master the 3 contrasts that confuse non-native speakers:
                        <br/>• <strong>Pretérito vs Imperfecto:</strong> Fixed dots on a timeline (what happened) vs continuous backdrop setting (what was happening).
                        <br/>• <strong>Ser vs Estar:</strong> Inherent essence vs temporary state. Learn why <em>ser listo</em> means "to be clever" while <em>estar listo</em> means "to be ready"!
                        <br/>• <strong>Por vs Para:</strong> Backward-looking cause/reason vs forward-looking goal/deadline/destination.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 5.5. TAB 04: DIALOGUE SIMULATOR & PRAGMATICS */}
            {activeSection === 'tab4' && (
              <div className="help-section-block">
                <h3>Tab 04: Simulador de Diálogos (Pragmatics & Culpables Drama)</h3>
                <p>
                  Fluency is not just knowing words; it is knowing <em>how</em>, <em>when</em>, and in what <em>tone</em> to utter them. Phase 4 develops high-stakes conversational judgment.
                </p>

                <div className="help-why-callout">
                  <div className="help-why-badge">
                    <span>✦ WHY AM I DOING THIS? · PRAGMATIC COMPETENCE & SOCIAL REGISTERS</span>
                  </div>
                  <p>
                    Non-native speakers frequently cause unintended awkwardness by using the wrong register—speaking too formally to a contemporary (like using <em>usted</em> with Nick Leister, which sounds distant or cold) or too abruptly with authority figures (William Leister, police, professors).
                  </p>
                  <p className="help-why-importance">
                    <strong>Its Importance to Fluency: </strong>
                    The Branching Dialogue Simulator trains your intuition to balance tension, respect, and emotional subtext, tracking your Pragmatic Score through authentic YA novel stakes.
                  </p>
                </div>

                <div className="help-instruction-list">
                  <div className="instruction-item">
                    <span className="inst-num">🎭</span>
                    <div>
                      <strong>Mode A: Simulaciones Ramificadas (Interactive Branching Scenarios)</strong>
                      <p>
                        Choose from 3 tense narrative situations (<em>La Primera Confrontación</em>, <em>El Pacto del Circuito</em>, <em>El Encuentro Formal con William</em>). At each turn, evaluate 3 response paths: Optimal, Sub-optimal (abrupt or overly formal), or Risky. Observe how characters react dynamically to your register choices.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">📚</span>
                    <div>
                      <strong>Mode B: Glosario de Modismos & Drama (Slang & Idioms in Context)</strong>
                      <p>
                        Master colloquial Spanish idioms directly from the text (<em>mandar a paseo</em>, <em>echar una mano</em>, <em>tener agallas</em>, <em>pillar con las manos en la masa</em>, <em>hacer la vista gorda</em>). Compare literal translations with authentic figurative meanings and examine the real excerpt from the novel.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 6. ACOUSTIC AUDIO & DIALECTS */}
            {activeSection === 'audio' && (
              <div className="help-section-block">
                <h3>Acoustic Audio Engine & Dialect Configuration</h3>
                <p>
                  Audio is synthesized using high-fidelity native speech engines with strict dialect calibration.
                </p>

                <div className="help-instruction-list">
                  <div className="instruction-item">
                    <span className="inst-num">🇪🇸</span>
                    <div>
                      <strong>Castilian Spanish (España - es-ES)</strong>
                      <p>
                        Features European Spanish phonetic rules, including <em>distinción</em>: the letters <strong>Z</strong> and soft <strong>C</strong> (before E and I, as in <em>hacer</em>, <em>coche</em>, <em>dice</em>) are articulated as the voiceless interdental fricative [θ] (similar to the "th" in English "think").
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">🇲🇽</span>
                    <div>
                      <strong>Latin American Spanish (LatAm - es-MX)</strong>
                      <p>
                        Features Latin American phonology with <em>seseo</em>: the letters <strong>Z</strong> and soft <strong>C</strong> are articulated as a crisp [s], matching modern Mexican and Latin American speech patterns.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">⏱</span>
                    <div>
                      <strong>Speed Presets: 0.88x (Cadencia Clara) vs 1.0x (Nativa)</strong>
                      <p>
                        • <strong>0.88x:</strong> Slight reduction that allows language learners to distinguish individual vowel boundaries and diphthong articulations without pitch distortion.<br/>
                        • <strong>1.0x:</strong> Full-speed natural conversational tempo for advanced auditory training.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 7. SHORTCUTS & TILDES */}
            {activeSection === 'shortcuts' && (
              <div className="help-section-block">
                <h3>Keyboard Shortcuts, Tildes & Display Tuners</h3>
                <p>
                  Optimize your study velocity without constantly reaching for your mouse.
                </p>

                <div className="help-table-scroll">
                <table className="help-shortcuts-table">
                  <thead>
                    <tr>
                      <th>Action / Shortcut</th>
                      <th>Where to Use</th>
                      <th>Function</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><kbd>Enter</kbd> (1st press)</td>
                      <td>Cloze Drills & Rapid Sprints</td>
                      <td>Submits and verifies your typed conjugation answer immediately.</td>
                    </tr>
                    <tr>
                      <td><kbd>Enter</kbd> (2nd press)</td>
                      <td>Cloze Drills (Post-Success)</td>
                      <td>Advances to the next sentence without clicking "Siguiente Oración".</td>
                    </tr>
                    <tr>
                      <td><code>á</code> <code>é</code> <code>í</code> <code>ó</code> <code>ú</code> <code>ñ</code></td>
                      <td>Any Input Box</td>
                      <td>Clickable on-screen chips insert accented letters directly into the cursor.</td>
                    </tr>
                    <tr>
                      <td><strong>Tildes: Flex</strong></td>
                      <td>Top Header Toggle</td>
                      <td>Relaxed evaluation: accepts correct verb stems even if an accent was missed, showing an educational glide where it belonged.</td>
                    </tr>
                    <tr>
                      <td><strong>Tildes: RAE</strong></td>
                      <td>Top Header Toggle</td>
                      <td>Strict Royal Spanish Academy evaluation: requires exact diacritic placement to pass.</td>
                    </tr>
                    <tr>
                      <td><strong>Ajustar Enfoque</strong></td>
                      <td>Top Header Pill</td>
                      <td>Adjusts background blur from 0.0px (razor-sharp architecture) to 2.5px (maximum text legibility).</td>
                    </tr>
                  </tbody>
                </table>
                </div>
              </div>
            )}

            {/* 8. TROUBLESHOOTING & FAQ */}
            {activeSection === 'faq' && (
              <div className="help-section-block">
                <h3>Troubleshooting & Frequently Asked Questions</h3>
                <p>
                  Answers to common questions regarding sound playback, progress saving, and curriculum.
                </p>

                <div className="help-instruction-list">
                  <div className="instruction-item">
                    <span className="inst-num">❓</span>
                    <div>
                      <strong>Why can't I hear speech audio when clicking speaker buttons?</strong>
                      <p>
                        Most browsers (Chrome, Edge, Safari) require at least one user click on the page before allowing Web Speech Audio to play. Ensure your computer volume is unmuted. If audio still doesn't play, switch between <strong>España</strong> and <strong>LatAm</strong> in the header to initialize the voice synthesis engine.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">💾</span>
                    <div>
                      <strong>Where is my study progress stored? Will I lose my cards if I close the tab?</strong>
                      <p>
                        All progress (mastered sentences, SM-2 intervals, mined SRS flashcards, and personal settings) is automatically synchronized to your browser's persistent <code>localStorage</code>. It remains saved between browser sessions.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">🔄</span>
                    <div>
                      <strong>Can I reset my progress to start from scratch?</strong>
                      <p>
                        Yes! Click the <strong>↺ Boot</strong> button in the top header. This gives you a fresh start while preserving system settings.
                      </p>
                    </div>
                  </div>

                  <div className="instruction-item">
                    <span className="inst-num">📚</span>
                    <div>
                      <strong>How do I review the sentences I mined while reading?</strong>
                      <p>
                        In Tab 02 (Scene Reader), click the gold <strong>📚 SRS</strong> button located in the top-right toolbar. This opens a modal where you can drill all your bookmarked sentences with active cloze recall.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="help-modal-footer">
          <span style={{ fontSize: '12px', color: '#94A3B8' }}>
            HablaDirecto · Castilian & Latin American Pedagogy · RAE Compliant
          </span>
          <button 
            type="button" 
            className="help-gotit-btn"
            onClick={onClose}
          >
            Got it, let's practice!
          </button>
        </div>
      </div>
    </div>
  );
}
