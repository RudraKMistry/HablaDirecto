import React, { useState, useEffect, useRef, useCallback } from 'react';
import { 
  CONJUGATION_VERBS, 
  SUBJECT_PRONOUNS, 
  TENSES_METADATA,
  TRAP_PRETERITE_IMPERFECT,
  TRAP_SER_ESTAR,
  TRAP_POR_PARA
} from '../../data/conjugationMatrixData';
import { speakSpanish } from '../../services/speechService';
import TabInstructionManual from '../common/TabInstructionManual';
import './matrix.css';

// Accent stripper for relaxed comparisons
const stripAccents = (str) => {
  return str.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
};

export default function ConjugationMatrixWorkbench({ settings, _progress, _onUpdateProgress }) {
  // Main Sub-Mode State
  const [activeMode, setActiveMode] = useState('matrix'); // 'matrix' | 'sprint' | 'traps'

  // --- MODE A: PARADIGM EXPLORER STATE ---
  const [selectedVerbId, setSelectedVerbId] = useState('ser');
  const [verbSearch, setVerbSearch] = useState('');
  const [verbTypeFilter, setVerbTypeFilter] = useState('all'); // 'all' | 'irregular' | 'regular'

  const selectedVerb = CONJUGATION_VERBS.find(v => v.id === selectedVerbId) || CONJUGATION_VERBS[0];

  const filteredVerbs = CONJUGATION_VERBS.filter(v => {
    const matchesSearch = v.infinitive.toLowerCase().includes(verbSearch.toLowerCase()) || 
                          v.english.toLowerCase().includes(verbSearch.toLowerCase());
    const matchesType = verbTypeFilter === 'all' || v.type === verbTypeFilter;
    return matchesSearch && matchesType;
  });

  // --- MODE B: RAPID-FIRE SPRINT STATE ---
  const [sprintState, setSprintState] = useState('idle'); // 'idle' | 'running' | 'results'
  const [sprintTenses, setSprintTenses] = useState(['preterito', 'imperfecto', 'presente']);
  const [sprintCount, setSprintCount] = useState(20);
  const [sprintVerbType, setSprintVerbType] = useState('all'); // 'all' | 'irregular'
  const [sprintQueue, setSprintQueue] = useState([]);
  const [sprintIndex, setSprintIndex] = useState(0);
  const [sprintInput, setSprintInput] = useState('');
  const [sprintInvalid, setSprintInvalid] = useState(false);
  const [sprintFeedback, setSprintFeedback] = useState(null);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [maxStreak, setMaxStreak] = useState(0);
  const [mistakes, setMistakes] = useState([]);
  const [timeLeft, setTimeLeft] = useState(15);

  const sprintInputRef = useRef(null);
  const timerRef = useRef(null);

  // --- MODE C: LINGUISTIC TRAPS STATE ---
  const [activeTrapId, setActiveTrapId] = useState('pret_imp'); // 'pret_imp' | 'ser_estar' | 'por_para'
  const [perspectiveRole, setPerspectiveRole] = useState('noah'); // 'noah' | 'nick'
  const [trapAnswers, setTrapAnswers] = useState({}); // { challengeId: selectedOptionIndex }

  // Pronounce helper
  const handlePronounce = (text) => {
    speakSpanish(text, {
      lang: settings?.speechLang || 'es-ES',
      rate: 0.90
    });
  };

  // Insert diacritic helper
  const handleInsertDiacritic = (char) => {
    setSprintInput(prev => prev + char);
    sprintInputRef.current?.focus();
  };

  // Generate sprint cards
  const generateSprintQueue = (count, tenses, verbType) => {
    const pool = CONJUGATION_VERBS.filter(v => verbType === 'all' || v.type === verbType);
    const queue = [];

    for (let i = 0; i < count; i++) {
      const verb = pool[Math.floor(Math.random() * pool.length)];
      const tenseKey = tenses[Math.floor(Math.random() * tenses.length)];
      const pronoun = SUBJECT_PRONOUNS[Math.floor(Math.random() * SUBJECT_PRONOUNS.length)];
      const targetForm = verb.paradigms[tenseKey][pronoun.index];

      queue.push({
        id: `sprint_${i}`,
        verb,
        tenseKey,
        tenseMeta: TENSES_METADATA[tenseKey],
        pronoun,
        targetForm
      });
    }
    return queue;
  };

  // Start sprint
  const handleStartSprint = () => {
    const queue = generateSprintQueue(sprintCount, sprintTenses, sprintVerbType);
    setSprintQueue(queue);
    setSprintIndex(0);
    setScore(0);
    setStreak(0);
    setMaxStreak(0);
    setMistakes([]);
    setSprintInput('');
    setSprintFeedback(null);
    setSprintInvalid(false);
    setTimeLeft(15);
    setSprintState('running');

    setTimeout(() => sprintInputRef.current?.focus(), 100);
  };

  const handleTimeExpiredRef = useRef(null);

  const advanceSprintCard = useCallback(() => {
    setSprintInput('');
    setSprintFeedback(null);
    setSprintInvalid(false);
    setTimeLeft(15);

    setSprintIndex(prev => {
      if (prev < sprintQueue.length - 1) {
        setTimeout(() => sprintInputRef.current?.focus(), 50);
        return prev + 1;
      } else {
        setSprintState('results');
        return prev;
      }
    });
  }, [sprintQueue.length]);

  const handleTimeExpired = useCallback(() => {
    const current = sprintQueue[sprintIndex];
    if (!current) return;

    setMistakes(prev => [
      ...prev, 
      { ...current, userGiven: '(Tiempo agotado / Time expired)' }
    ]);
    setStreak(0);
    advanceSprintCard();
  }, [sprintQueue, sprintIndex, advanceSprintCard]);

  useEffect(() => {
    handleTimeExpiredRef.current = handleTimeExpired;
  }, [handleTimeExpired]);

  // Countdown timer for sprint
  useEffect(() => {
    if (sprintState !== 'running') {
      clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleTimeExpiredRef.current?.();
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timerRef.current);
  }, [sprintState, sprintIndex]);

  // Verify sprint input
  const handleVerifySprint = () => {
    const current = sprintQueue[sprintIndex];
    if (!current) return;

    const raw = sprintInput.trim();
    if (!raw) return;

    const target = current.targetForm.trim();
    const isExact = raw.toLowerCase() === target.toLowerCase();
    const isRelaxed = stripAccents(raw) === stripAccents(target);

    if (isExact || (isRelaxed && !settings?.strictAccents)) {
      // Correct
      const newScore = score + 1;
      const newStreak = streak + 1;
      setScore(newScore);
      setStreak(newStreak);
      if (newStreak > maxStreak) setMaxStreak(newStreak);

      setSprintFeedback({
        type: 'success',
        text: `¡Exacto! ${current.pronoun.label} ${target}`
      });

      setTimeout(() => {
        advanceSprintCard();
      }, 350);

    } else {
      // Incorrect
      setSprintInvalid(true);
      setStreak(0);
      setMistakes(prev => [
        ...prev, 
        { ...current, userGiven: raw }
      ]);

      setSprintFeedback({
        type: 'error',
        text: `Forma esperada: «${target}». Escribiste: «${raw}».`
      });

      setTimeout(() => {
        advanceSprintCard();
      }, 1200);
    }
  };


  const currentSprintItem = sprintQueue[sprintIndex];

  return (
    <div className="matrix-workbench-root">
      {/* 1. TOP HEADER & SUB-MODE SELECTOR */}
      <header className="matrix-workbench-header">
        <div className="matrix-header-title-group">
          <span className="matrix-eyebrow">Fase 3 // Deliberate Morphology Practice</span>
          <h2 className="matrix-main-title">
            Laboratorio Morfológico
            <span className="matrix-title-sub-en">· High-Intensity Conjugation & Grammar Matrix</span>
          </h2>
        </div>

        <nav className="matrix-mode-switcher" aria-label="Verb Conjugation Modes">
          <button 
            type="button"
            className={`matrix-mode-btn ${activeMode === 'matrix' ? 'active' : ''}`}
            onClick={() => setActiveMode('matrix')}
          >
            <span>▦</span>
            <span>Paradigm Matrix</span>
          </button>

          <button 
            type="button"
            className={`matrix-mode-btn ${activeMode === 'sprint' ? 'active' : ''}`}
            onClick={() => setActiveMode('sprint')}
          >
            <span>⚡</span>
            <span>Rapid Sprint</span>
          </button>

          <button 
            type="button"
            className={`matrix-mode-btn ${activeMode === 'traps' ? 'active' : ''}`}
            onClick={() => setActiveMode('traps')}
          >
            <span>⚖</span>
            <span>Grammar Traps</span>
          </button>
        </nav>
      </header>

      {/* Comprehensive English Tab Instruction Manual */}
      <TabInstructionManual 
        tabId="TAB 03 · LABORATORIO MORFOLÓGICO"
        title="How To Practice: Verb Paradigms, Rapid Sprints & Linguistic Traps"
        subtitle="Master Spanish's high-frequency irregular verbs across 5 core tenses, train under time pressure, and untangle the 3 most dangerous grammatical contrasts."
        whyAmIDoingThis={{
          reason: "Spanish verb morphology has extreme irregular stem mutations (e.g., ir → fui, tener → tuve, hacer → hice) that don't follow simple phonetic patterns. Attempting to figure these out mid-conversation causes acute cognitive overload. The Morphology Lab decouples verb mechanics from reading so you can systematically deconstruct paradigms, build rapid recall under a 15-second timer, and resolve conceptual minefields.",
          importance: "Untangling the 3 deadly grammatical contrasts (Pretérito vs Imperfecto, Ser vs Estar, and Por vs Para) is the exact dividing line between an eternal beginner and a fluent, natural speaker. Training reflex speed here eliminates conversational hesitation."
        }}
        quickSteps={[
          {
            label: "1. Choose Mode (A, B, or C)",
            desc: "Toggle between Matriz de Paradigmas (Matrix), Sprint Rápido (Speed drills), or Trampas Lingüísticas (Traps)."
          },
          {
            label: "2. Search or Filter Verbs",
            desc: "In Mode A, search or click chips (ser, estar, ir, tener, hacer) to see complete 6-pronoun paradigms."
          },
          {
            label: "3. Run Timed Sprints",
            desc: "In Mode B, configure card count and tenses, then type answers within 15 seconds to build combo streaks."
          },
          {
            label: "4. Solve Linguistic Traps",
            desc: "In Mode C, compare Preterite vs Imperfect, Ser vs Estar, and Por vs Para through diagnostic puzzles."
          }
        ]}
        sections={[
          {
            icon: "📊",
            title: "Mode A: Matriz de Paradigmas (Matrix Guide)",
            content: (
              <>
                <p>
                  Explore complete 6-pronoun paradigms (<em>yo, tú, él, nosotros, vosotros, ellos</em>) across 5 essential tenses:
                </p>
                <ul>
                  <li><strong>Presente:</strong> Everyday actions and states.</li>
                  <li><strong>Pretérito Indefinido:</strong> Completed historical actions (e.g. <em>fui, tuve</em>).</li>
                  <li><strong>Pretérito Imperfecto:</strong> Ongoing past descriptions, background states, habits.</li>
                  <li><strong>Subjuntivo Presente:</strong> Desires, doubts, and emotional reactions.</li>
                  <li><strong>Futuro Simple:</strong> Future promises and predictions.</li>
                  <li><strong>Color Codes:</strong> Irregular stem mutations and irregular endings are highlighted in distinct colors. Click any cell to hear native audio!</li>
                </ul>
              </>
            )
          },
          {
            icon: "⚡",
            title: "Mode B: Sprint Rápido (Speed Reflex Training)",
            content: (
              <>
                <p>
                  Real-time fluency requires reflex speed. The Rapid Sprint trains you to conjugate without translating:
                </p>
                <ul>
                  <li>You receive <strong>15 seconds</strong> per conjugation prompt.</li>
                  <li>Type your answer and press <kbd>Enter</kbd>.</li>
                  <li>Each correct answer builds your <strong>Combo Multiplier</strong> and adds bonus seconds.</li>
                  <li>Missed verbs are highlighted with clear explanations and added to your review summary.</li>
                </ul>
              </>
            )
          },
          {
            icon: "⚖",
            title: "Mode C: Trampas Lingüísticas (The 3 Deadly Traps)",
            content: (
              <>
                <p>
                  Untangles the three conceptual minefields of Spanish grammar:
                </p>
                <ul>
                  <li><strong>Pretérito vs Imperfecto:</strong> Fixed points on a timeline (action completed) vs continuous backdrop/emotional state.</li>
                  <li><strong>Ser vs Estar:</strong> Essential identity and origin vs state, condition, and location (e.g., <em>ser aburrido</em> = to be boring vs <em>estar aburrido</em> = to be bored).</li>
                  <li><strong>Por vs Para:</strong> Cause/reason/means vs destination/purpose/deadline.</li>
                </ul>
              </>
            )
          },
          {
            icon: "🎯",
            title: "Recommended Workflow for Fluency",
            content: (
              <>
                <p>
                  1. Inspect your target verb in <strong>Matriz de Paradigmas</strong> to understand the root pattern.<br/>
                  2. Jump into <strong>Sprint Rápido</strong> for 10 cards to convert that knowledge into subconscious reflex.<br/>
                  3. Finish in <strong>Trampas Lingüísticas</strong> to make sure you never confuse <em>por</em> and <em>para</em> in context.
                </p>
              </>
            )
          }
        ]}
      />

      {/* ==========================================================================
          MODE A: MATRIZ DE PARADIGMAS (PARADIGM MATRIX)
          ========================================================================== */}
      {activeMode === 'matrix' && (
        <section className="paradigm-stage-card">
          {/* Verb Filter Strip */}
          <div className="verb-filter-strip">
            <input 
              type="text" 
              className="verb-search-input"
              placeholder="Buscar verbo (search verb)..."
              value={verbSearch}
              onChange={(e) => setVerbSearch(e.target.value)}
            />

            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              <button 
                type="button"
                className={`verb-chip ${verbTypeFilter === 'all' ? 'active' : ''}`}
                onClick={() => setVerbTypeFilter('all')}
              >
                Todos ({CONJUGATION_VERBS.length})
              </button>
              <button 
                type="button"
                className={`verb-chip ${verbTypeFilter === 'irregular' ? 'active' : ''}`}
                onClick={() => setVerbTypeFilter('irregular')}
              >
                Irregulares Clave
              </button>
              <button 
                type="button"
                className={`verb-chip ${verbTypeFilter === 'regular' ? 'active' : ''}`}
                onClick={() => setVerbTypeFilter('regular')}
              >
                Regulares
              </button>
            </div>

            <div className="verb-pills-row">
              {filteredVerbs.map(v => (
                <button
                  key={v.id}
                  type="button"
                  className={`verb-chip ${selectedVerbId === v.id ? 'active' : ''}`}
                  onClick={() => setSelectedVerbId(v.id)}
                >
                  {v.infinitive}
                </button>
              ))}
            </div>
          </div>

          {/* Verb Header */}
          <div className="verb-inspector-header">
            <div>
              <div className="verb-infinitive-title">
                {selectedVerb.infinitive}
                <span className={`verb-type-pill ${selectedVerb.type}`}>
                  {selectedVerb.type === 'irregular' ? 'Verbo Irregular' : 'Verbo Regular'}
                </span>
                <button 
                  type="button"
                  onClick={() => handlePronounce(selectedVerb.infinitive)}
                  title="Pronunciar infinitivo"
                  style={{ fontSize: '16px', cursor: 'pointer', background: 'none', border: 'none', color: '#D4AF37' }}
                >
                  🔊
                </button>
              </div>
              <div style={{ color: 'var(--color-text-dim)', fontSize: '13px', marginTop: '2px' }}>
                {selectedVerb.english} · Frecuencia: {selectedVerb.novelFrequency}
              </div>
            </div>

            <div style={{ fontSize: '12px', color: '#94A3B8', maxWidth: '380px', textAlign: 'right' }}>
              {selectedVerb.irregularNotes}
            </div>
          </div>

          {/* Novel Context Quote */}
          <div className="verb-novel-quote">
            "{selectedVerb.novelContext}"
          </div>

          {/* Responsive Paradigm Table */}
          <div className="paradigm-table-container">
            <table className="paradigm-table">
              <thead>
                <tr>
                  <th>PRONOMBRE</th>
                  <th style={{ color: TENSES_METADATA.presente.color }}>PRESENTE</th>
                  <th style={{ color: TENSES_METADATA.preterito.color }}>PRETÉRITO INDEFINIDO</th>
                  <th style={{ color: TENSES_METADATA.imperfecto.color }}>PRETÉRITO IMPERFECTO</th>
                  <th style={{ color: TENSES_METADATA.subjuntivo.color }}>SUBJUNTIVO PRESENTE</th>
                  <th style={{ color: TENSES_METADATA.futuro.color }}>FUTURO SIMPLE</th>
                </tr>
              </thead>
              <tbody>
                {SUBJECT_PRONOUNS.map((pronoun) => (
                  <tr key={pronoun.index}>
                    <td className="paradigm-pronoun-col">
                      {pronoun.label} <span style={{ color: 'var(--color-text-dim)', fontSize: '10px' }}>({pronoun.english})</span>
                    </td>
                    <td 
                      className="paradigm-verb-cell"
                      onClick={() => handlePronounce(`${pronoun.label} ${selectedVerb.paradigms.presente[pronoun.index]}`)}
                    >
                      {selectedVerb.paradigms.presente[pronoun.index]}
                    </td>
                    <td 
                      className="paradigm-verb-cell"
                      style={{ color: TENSES_METADATA.preterito.color }}
                      onClick={() => handlePronounce(`${pronoun.label} ${selectedVerb.paradigms.preterito[pronoun.index]}`)}
                    >
                      {selectedVerb.paradigms.preterito[pronoun.index]}
                    </td>
                    <td 
                      className="paradigm-verb-cell"
                      style={{ color: TENSES_METADATA.imperfecto.color }}
                      onClick={() => handlePronounce(`${pronoun.label} ${selectedVerb.paradigms.imperfecto[pronoun.index]}`)}
                    >
                      {selectedVerb.paradigms.imperfecto[pronoun.index]}
                    </td>
                    <td 
                      className="paradigm-verb-cell"
                      style={{ color: TENSES_METADATA.subjuntivo.color }}
                      onClick={() => handlePronounce(`${pronoun.label} ${selectedVerb.paradigms.subjuntivo[pronoun.index]}`)}
                    >
                      {selectedVerb.paradigms.subjuntivo[pronoun.index]}
                    </td>
                    <td 
                      className="paradigm-verb-cell"
                      style={{ color: TENSES_METADATA.futuro.color }}
                      onClick={() => handlePronounce(`${pronoun.label} ${selectedVerb.paradigms.futuro[pronoun.index]}`)}
                    >
                      {selectedVerb.paradigms.futuro[pronoun.index]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* ==========================================================================
          MODE B: RAPID-FIRE CONJUGATION SPRINT
          ========================================================================== */}
      {activeMode === 'sprint' && (
        <section className="sprint-stage-card">
          {sprintState === 'idle' && (
            <div>
              <div className="sprint-config-panel">
                <div>
                  <strong style={{ display: 'block', color: '#FFF', fontSize: '14px', marginBottom: '8px' }}>
                    Configura tu Sprint de Disparo Rápido (20 Tarjetas Cronometradas)
                  </strong>
                  <div className="sprint-tense-toggles">
                    {Object.entries(TENSES_METADATA).map(([key, meta]) => {
                      const isSelected = sprintTenses.includes(key);
                      return (
                        <button
                          key={key}
                          type="button"
                          className={`sprint-tense-chip ${isSelected ? 'active' : ''}`}
                          onClick={() => {
                            if (isSelected && sprintTenses.length > 1) {
                              setSprintTenses(sprintTenses.filter(t => t !== key));
                            } else if (!isSelected) {
                              setSprintTenses([...sprintTenses, key]);
                            }
                          }}
                        >
                          {meta.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap', width: '100%' }}>
                  <select 
                    value={sprintVerbType}
                    onChange={(e) => setSprintVerbType(e.target.value)}
                    className="matrix-sprint-select"
                    aria-label="Tipo de verbos para el sprint"
                  >
                    <option value="all">Todos los Verbos (All Verbs)</option>
                    <option value="irregular">Solo Irregulares (Irregulars Only)</option>
                  </select>

                  <select 
                    value={sprintCount}
                    onChange={(e) => setSprintCount(Number(e.target.value))}
                    className="matrix-sprint-select"
                    aria-label="Cantidad de tarjetas"
                  >
                    <option value={10}>10 Tarjetas (Warmup)</option>
                    <option value={20}>20 Tarjetas (Sprint Estándar)</option>
                    <option value={30}>30 Tarjetas (Maratón RAE)</option>
                  </select>

                  <button 
                    type="button"
                    className="btn-start-sprint"
                    onClick={handleStartSprint}
                  >
                    ⚡ Comenzar Sprint
                  </button>
                </div>
              </div>

              <div style={{ textAlign: 'center', color: '#94A3B8', padding: '40px 20px' }}>
                <p style={{ fontSize: '16px', color: '#E2E8F0', marginBottom: '8px' }}>
                  Entrenamiento de velocidad pura: Conjuga el verbo solicitado antes de que se agote el cronómetro (15s por tarjeta).
                </p>
                <p style={{ fontSize: '13px', color: 'var(--color-text-dim)' }}>
                  Refuerza la respuesta refleja de los pretéritos y formas irregulares para una lectura fluida de la novela.
                </p>
              </div>
            </div>
          )}

          {sprintState === 'running' && currentSprintItem && (
            <div>
              {/* Topline Stats */}
              <div className="sprint-arena-topline">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span className={`sprint-timer-badge ${timeLeft <= 5 ? 'urgent' : ''}`}>
                    ⏱ {timeLeft}s
                  </span>
                  <span style={{ color: '#94A3B8', fontSize: '12px' }}>
                    Tarjeta {sprintIndex + 1} de {sprintQueue.length}
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  {streak >= 2 && (
                    <span className="sprint-combo-badge">
                      🔥 {streak}x Racha (Streak)
                    </span>
                  )}
                  <span style={{ color: 'var(--color-gold-bright)', fontWeight: '700', fontSize: '13px' }}>
                    Aciertos: {score}
                  </span>
                </div>
              </div>

              {/* Progress track */}
              <div className="sprint-progress-track">
                <div 
                  className="sprint-progress-fill" 
                  style={{ width: `${((sprintIndex + 1) / sprintQueue.length) * 100}%` }}
                />
              </div>

              {/* Monumental Sprint Prompt */}
              <div className="sprint-card-prompt">
                <div className="sprint-prompt-eyebrow">
                  CONJUGA EN {currentSprintItem.tenseMeta.name.toUpperCase()}
                </div>
                <div className="sprint-prompt-verb">
                  {currentSprintItem.verb.infinitive}
                </div>
                <span 
                  className="sprint-prompt-tense-tag"
                  style={{ 
                    background: `${currentSprintItem.tenseMeta.color}22`,
                    color: currentSprintItem.tenseMeta.color,
                    border: `1px solid ${currentSprintItem.tenseMeta.color}44`
                  }}
                >
                  {currentSprintItem.tenseMeta.english}
                </span>

                {/* Input row */}
                <div className="sprint-input-row">
                  <span className="sprint-pronoun-lead">
                    {currentSprintItem.pronoun.label}
                  </span>
                  <input
                    ref={sprintInputRef}
                    type="text"
                    className={`sprint-input-box ${sprintInvalid ? 'is-invalid' : ''}`}
                    value={sprintInput}
                    onChange={(e) => {
                      setSprintInput(e.target.value);
                      if (sprintInvalid) setSprintInvalid(false);
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleVerifySprint();
                    }}
                    placeholder="escribe aquí..."
                    autoComplete="off"
                    spellCheck="false"
                  />
                </div>

                {/* Diacritic chips */}
                <div className="sprint-diacritic-bar">
                  {['á', 'é', 'í', 'ó', 'ú', 'ñ'].map(char => (
                    <button
                      key={char}
                      type="button"
                      className="drill-diacritic-chip"
                      onClick={() => handleInsertDiacritic(char)}
                    >
                      {char}
                    </button>
                  ))}
                </div>

                {/* Verification trigger */}
                <button 
                  type="button"
                  className="btn-start-sprint"
                  onClick={handleVerifySprint}
                >
                  Verificar [Enter]
                </button>

                {/* Feedback card */}
                {sprintFeedback && (
                  <div 
                    style={{ 
                      marginTop: '16px',
                      padding: '8px 14px',
                      borderRadius: '4px',
                      fontSize: '13px',
                      fontWeight: '700',
                      background: sprintFeedback.type === 'success' ? 'rgba(16, 185, 129, 0.2)' : 'rgba(239, 68, 68, 0.2)',
                      color: sprintFeedback.type === 'success' ? '#6EE7B7' : '#FCA5A5'
                    }}
                  >
                    {sprintFeedback.text}
                  </div>
                )}
              </div>
            </div>
          )}

          {sprintState === 'results' && (
            <div className="sprint-results-card">
              <h3 style={{ fontSize: '26px', fontWeight: '800', color: '#FFF' }}>
                ¡Sprint de Conjugación Concluido!
              </h3>
              <p style={{ color: 'var(--color-text-dim)', marginTop: '4px' }}>
                Resumen de retención morfológica y reflejos bajo presión
              </p>

              <div className="sprint-results-metric-grid">
                <div className="results-metric-box">
                  <span className="metric-number">
                    {Math.round((score / sprintQueue.length) * 100)}%
                  </span>
                  <span className="metric-label">Precisión RAE</span>
                </div>

                <div className="results-metric-box">
                  <span className="metric-number">
                    {score} / {sprintQueue.length}
                  </span>
                  <span className="metric-label">Aciertos Totales</span>
                </div>

                <div className="results-metric-box">
                  <span className="metric-number">
                    {maxStreak}
                  </span>
                  <span className="metric-label">Mejor Racha Consecutiva</span>
                </div>
              </div>

              {mistakes.length > 0 && (
                <div className="mistakes-ledger-box">
                  <strong style={{ color: '#FCA5A5', fontSize: '14px', display: 'block', marginBottom: '10px' }}>
                    Desglose de Formas a Reforzar ({mistakes.length}):
                  </strong>
                  {mistakes.map((m, idx) => (
                    <div key={idx} className="mistake-item-row">
                      <div>
                        <strong style={{ color: '#FFF' }}>{m.verb.infinitive}</strong> ({m.tenseMeta.name}) — {m.pronoun.label}
                      </div>
                      <div>
                        <span style={{ color: '#F87171', textDecoration: 'line-through', marginRight: '10px' }}>
                          {m.userGiven}
                        </span>
                        <strong style={{ color: '#34D399' }}>
                          {m.targetForm}
                        </strong>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div style={{ marginTop: '24px', display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-start-sprint"
                  onClick={handleStartSprint}
                >
                  ↺ Repetir Nuevo Sprint
                </button>
                <button
                  type="button"
                  className="verb-chip"
                  style={{ padding: '9px 18px', fontSize: '13px' }}
                  onClick={() => setSprintState('idle')}
                >
                  Volver a Configuración
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* ==========================================================================
          MODE C: TRAMPAS LINGÜÍSTICAS (THE 3 CRITICAL TRAPS)
          ========================================================================== */}
      {activeMode === 'traps' && (
        <section className="traps-stage-card">
          {/* Subnav Rail */}
          <div className="traps-subnav-rail">
            <button
              type="button"
              className={`trap-tab-btn ${activeTrapId === 'pret_imp' ? 'active' : ''}`}
              onClick={() => setActiveTrapId('pret_imp')}
            >
              1. Pretérito vs Imperfecto
            </button>
            <button
              type="button"
              className={`trap-tab-btn ${activeTrapId === 'ser_estar' ? 'active' : ''}`}
              onClick={() => setActiveTrapId('ser_estar')}
            >
              2. Ser vs Estar
            </button>
            <button
              type="button"
              className={`trap-tab-btn ${activeTrapId === 'por_para' ? 'active' : ''}`}
              onClick={() => setActiveTrapId('por_para')}
            >
              3. Por vs Para
            </button>
          </div>

          {/* TRAP 1: PRETÉRITO VS IMPERFECTO */}
          {activeTrapId === 'pret_imp' && (
            <div>
              <div className="trap-theory-box">
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#FFF' }}>
                  {TRAP_PRETERITE_IMPERFECT.title}
                </h3>
                <p style={{ color: 'var(--color-text-dim)', fontSize: '12px', marginTop: '2px' }}>
                  {TRAP_PRETERITE_IMPERFECT.subtitle}
                </p>
                <p style={{ color: '#E2E8F0', fontSize: '13px', marginTop: '10px', lineHeight: '1.6' }}>
                  {TRAP_PRETERITE_IMPERFECT.theory.coreConcept}
                </p>

                <div className="trap-two-columns">
                  <div className="trap-col-card" style={{ borderLeft: '3px solid #F87171' }}>
                    <div className="trap-col-title" style={{ color: '#F87171' }}>
                      <span>●</span> Pretérito Indefinido (Evento Puntual)
                    </div>
                    <ul className="trap-col-list">
                      {TRAP_PRETERITE_IMPERFECT.theory.preteriteRules.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="trap-col-card" style={{ borderLeft: '3px solid #FBBF24' }}>
                    <div className="trap-col-title" style={{ color: '#FBBF24' }}>
                      <span>〰</span> Pretérito Imperfecto (Atmósfera & Proceso)
                    </div>
                    <ul className="trap-col-list">
                      {TRAP_PRETERITE_IMPERFECT.theory.imperfectRules.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Perspective Simulator: Noah vs Nick */}
              <div style={{ background: '#10141C', border: '1px solid rgba(255, 255, 255, 0.08)', borderRadius: '6px', padding: '16px', marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap', gap: '8px' }}>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'var(--color-gold-champagne)', textTransform: 'uppercase' }}>
                    Simulador de Perspectiva Novelística (Point of View Shift)
                  </span>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className={`verb-chip ${perspectiveRole === 'noah' ? 'active' : ''}`}
                      onClick={() => setPerspectiveRole('noah')}
                    >
                      POV: Noah (Vulnerable & Perceptiva)
                    </button>
                    <button
                      type="button"
                      className={`verb-chip ${perspectiveRole === 'nick' ? 'active' : ''}`}
                      onClick={() => setPerspectiveRole('nick')}
                    >
                      POV: Nick (Decisivo & Cortante)
                    </button>
                  </div>
                </div>

                <div style={{ fontStyle: 'italic', color: '#F7F5F0', fontSize: '15px', lineHeight: '1.6' }}>
                  {perspectiveRole === 'noah' ? (
                    <span>
                      "Yo <strong style={{ color: '#FBBF24' }}>miraba</strong> (Imperfecto continuo) por la ventanilla cómo el sol se ponía sobre el Pacífico; <strong style={{ color: '#FBBF24' }}>sentía</strong> un nudo en la garganta, cuando de repente Nick <strong style={{ color: '#F87171' }}>abrió</strong> (Pretérito puntual) la puerta del garaje."
                    </span>
                  ) : (
                    <span>
                      "La <strong style={{ color: '#F87171' }}>miré</strong> (Pretérito puntual) directamente a los ojos para calibrar si tenía miedo; ella no <strong style={{ color: '#FBBF24' }}>decía</strong> (Imperfecto estado) nada, pero su respiración la <strong style={{ color: '#F87171' }}>delató</strong> en el acto."
                    </span>
                  )}
                </div>
              </div>

              {/* Interactive Challenges */}
              <div className="trap-challenge-box">
                <strong style={{ color: 'var(--color-gold-bright)', fontSize: '13px', textTransform: 'uppercase', display: 'block', marginBottom: '10px' }}>
                  Desafíos de Decisión RAE (Elige el contraste correcto):
                </strong>

                {TRAP_PRETERITE_IMPERFECT.challenges.map((c) => {
                  const selectedIdx = trapAnswers[c.id];
                  return (
                    <div key={c.id} style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <div className="trap-challenge-sentence">{c.sentence}</div>
                      <div className="trap-options-cluster">
                        {c.options.map((opt, optIdx) => {
                          const isChosen = selectedIdx === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              className={`trap-option-btn ${isChosen ? (opt.correct ? 'selected-correct' : 'selected-incorrect') : ''}`}
                              onClick={() => setTrapAnswers({ ...trapAnswers, [c.id]: optIdx })}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      {selectedIdx !== undefined && (
                        <div className={`trap-feedback-alert ${c.options[selectedIdx].correct ? 'success' : 'error'}`}>
                          {c.options[selectedIdx].explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TRAP 2: SER VS ESTAR */}
          {activeTrapId === 'ser_estar' && (
            <div>
              <div className="trap-theory-box">
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#FFF' }}>
                  {TRAP_SER_ESTAR.title}
                </h3>
                <p style={{ color: 'var(--color-text-dim)', fontSize: '12px', marginTop: '2px' }}>
                  {TRAP_SER_ESTAR.subtitle}
                </p>
                <p style={{ color: '#E2E8F0', fontSize: '13px', marginTop: '10px', lineHeight: '1.6' }}>
                  {TRAP_SER_ESTAR.theory.coreConcept}
                </p>

                <div className="trap-two-columns">
                  <div className="trap-col-card" style={{ borderLeft: '3px solid #34D399' }}>
                    <div className="trap-col-title" style={{ color: '#34D399' }}>
                      <span>◈</span> Ser (Esencia, Identidad & Rasgos Inmanentes)
                    </div>
                    <ul className="trap-col-list">
                      {TRAP_SER_ESTAR.theory.serUseCases.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="trap-col-card" style={{ borderLeft: '3px solid #60A5FA' }}>
                    <div className="trap-col-title" style={{ color: '#60A5FA' }}>
                      <span>◇</span> Estar (Estado Transitorio, Emoción & Ubicación)
                    </div>
                    <ul className="trap-col-list">
                      {TRAP_SER_ESTAR.theory.estarUseCases.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Adjective Shifts Grid */}
              <h4 style={{ color: 'var(--color-gold-bright)', fontSize: '14px', marginBottom: '8px' }}>
                Trampas Peligrosas de Adjetivos (Cambio Radical de Significado):
              </h4>
              <div className="adj-shifts-grid">
                {TRAP_SER_ESTAR.adjectiveTraps.map((adj, i) => (
                  <div key={i} className="adj-shift-card">
                    <div className="adj-word-header">{adj.adjective.toUpperCase()}</div>
                    <div className="adj-contrast-row" style={{ color: '#6EE7B7' }}>
                      • {adj.withSer}
                    </div>
                    <div className="adj-contrast-row" style={{ color: '#93C5FD' }}>
                      • {adj.withEstar}
                    </div>
                    <div style={{ fontStyle: 'italic', fontSize: '11.5px', color: 'var(--color-text-dim)', marginTop: '6px' }}>
                      "{adj.example}"
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Challenges */}
              <div className="trap-challenge-box">
                <strong style={{ color: 'var(--color-gold-bright)', fontSize: '13px', textTransform: 'uppercase', display: 'block', marginBottom: '10px' }}>
                  Desafíos de Diagnóstico Ser vs Estar:
                </strong>

                {TRAP_SER_ESTAR.challenges.map((c) => {
                  const selectedIdx = trapAnswers[c.id];
                  return (
                    <div key={c.id} style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <div className="trap-challenge-sentence">{c.sentence}</div>
                      <div className="trap-options-cluster">
                        {c.options.map((opt, optIdx) => {
                          const isChosen = selectedIdx === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              className={`trap-option-btn ${isChosen ? (opt.correct ? 'selected-correct' : 'selected-incorrect') : ''}`}
                              onClick={() => setTrapAnswers({ ...trapAnswers, [c.id]: optIdx })}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      {selectedIdx !== undefined && (
                        <div className={`trap-feedback-alert ${c.options[selectedIdx].correct ? 'success' : 'error'}`}>
                          {c.options[selectedIdx].explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* TRAP 3: POR VS PARA */}
          {activeTrapId === 'por_para' && (
            <div>
              <div className="trap-theory-box">
                <h3 style={{ fontSize: '18px', fontWeight: '800', color: '#FFF' }}>
                  {TRAP_POR_PARA.title}
                </h3>
                <p style={{ color: 'var(--color-text-dim)', fontSize: '12px', marginTop: '2px' }}>
                  {TRAP_POR_PARA.subtitle}
                </p>
                <p style={{ color: '#E2E8F0', fontSize: '13px', marginTop: '10px', lineHeight: '1.6' }}>
                  {TRAP_POR_PARA.theory.coreConcept}
                </p>

                <div className="trap-two-columns">
                  <div className="trap-col-card" style={{ borderLeft: '3px solid #F59E0B' }}>
                    <div className="trap-col-title" style={{ color: '#F59E0B' }}>
                      <span>◀</span> Por (Mirando hacia Atrás: Causa, Vía & Duración)
                    </div>
                    <ul className="trap-col-list">
                      {TRAP_POR_PARA.theory.porUseCases.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="trap-col-card" style={{ borderLeft: '3px solid #10B981' }}>
                    <div className="trap-col-title" style={{ color: '#10B981' }}>
                      <span>▶</span> Para (Mirando hacia Delante: Fin, Destino & Receptor)
                    </div>
                    <ul className="trap-col-list">
                      {TRAP_POR_PARA.theory.paraUseCases.map((r, i) => (
                        <li key={i}>{r}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Contrasting Pairs */}
              <h4 style={{ color: 'var(--color-gold-bright)', fontSize: '14px', marginBottom: '8px' }}>
                Pares de Contraste Clave en la Narrativa:
              </h4>
              <div className="adj-shifts-grid">
                {TRAP_POR_PARA.contrastingPairs.map((pair, i) => (
                  <div key={i} className="adj-shift-card">
                    <div style={{ color: '#FCD34D', fontWeight: '700', fontSize: '14px', marginBottom: '2px' }}>
                      {pair.phrasePor}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-dim)', marginBottom: '8px' }}>
                      {pair.meaningPor}
                    </div>
                    <div style={{ color: '#6EE7B7', fontWeight: '700', fontSize: '14px', marginBottom: '2px' }}>
                      {pair.phrasePara}
                    </div>
                    <div style={{ fontSize: '12px', color: 'var(--color-text-dim)' }}>
                      {pair.meaningPara}
                    </div>
                  </div>
                ))}
              </div>

              {/* Interactive Challenges */}
              <div className="trap-challenge-box">
                <strong style={{ color: 'var(--color-gold-bright)', fontSize: '13px', textTransform: 'uppercase', display: 'block', marginBottom: '10px' }}>
                  Desafíos de Decisión Por vs Para:
                </strong>

                {TRAP_POR_PARA.challenges.map((c) => {
                  const selectedIdx = trapAnswers[c.id];
                  return (
                    <div key={c.id} style={{ marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)' }}>
                      <div className="trap-challenge-sentence">{c.sentence}</div>
                      <div className="trap-options-cluster">
                        {c.options.map((opt, optIdx) => {
                          const isChosen = selectedIdx === optIdx;
                          return (
                            <button
                              key={optIdx}
                              type="button"
                              className={`trap-option-btn ${isChosen ? (opt.correct ? 'selected-correct' : 'selected-incorrect') : ''}`}
                              onClick={() => setTrapAnswers({ ...trapAnswers, [c.id]: optIdx })}
                            >
                              {opt.label}
                            </button>
                          );
                        })}
                      </div>

                      {selectedIdx !== undefined && (
                        <div className={`trap-feedback-alert ${c.options[selectedIdx].correct ? 'success' : 'error'}`}>
                          {c.options[selectedIdx].explanation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
