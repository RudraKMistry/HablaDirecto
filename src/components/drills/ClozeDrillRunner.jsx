import React, { useState, useEffect, useRef } from 'react';
import { CURRICULUM_UNITS } from '../../data/curriculum';
import { speakSpanish } from '../../services/speechService';
import { calculateSM2, getCardStatus } from '../../services/srsService';
import TabInstructionManual from '../common/TabInstructionManual';
import './drills.css';

// Normalize helper removing accents for relaxed comparison
const stripAccents = (str) => {
  return str.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
};

export default function ClozeDrillRunner({ 
  settings, 
  progress, 
  onUpdateProgress,
  onUpdateSetting
}) {
  const [selectedUnitId, setSelectedUnitId] = useState('unit_01');
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [feedback, setFeedback] = useState(null); // { type: 'success'|'warning'|'error', title, text, correctWord }
  const [isAnswered, setIsAnswered] = useState(false);
  const [isInvalid, setIsInvalid] = useState(false);

  const inputRef = useRef(null);

  const currentUnit = CURRICULUM_UNITS.find(u => u.id === selectedUnitId) || CURRICULUM_UNITS[0];
  const currentExercise = currentUnit.exercises[exerciseIndex] || currentUnit.exercises[0];

  // Helper to highlight missing accent mark with golden accent glide
  const renderCorrectedWord = (typed, target) => {
    const accentedLetters = ['á', 'é', 'í', 'ó', 'ú', 'ñ'];
    return (
      <>
        {target.split('').map((char, i) => {
          const isAccented = accentedLetters.includes(char.toLowerCase());
          const typedChar = typed[i] ? typed[i].toLowerCase() : '';
          const isMissingAccent = isAccented && typedChar !== char.toLowerCase();
          if (isMissingAccent) {
            return (
              <span key={i} className="golden-accent-glide">
                {char}
              </span>
            );
          }
          return char;
        })}
      </>
    );
  };

  const resetExerciseState = () => {
    setInputValue('');
    setFeedback(null);
    setIsAnswered(false);
    setIsInvalid(false);
  };

  // Auto-focus input on exercise change
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [selectedUnitId, exerciseIndex]);

  // Insert diacritic character at cursor
  const handleInsertDiacritic = (char) => {
    if (isAnswered) return;
    setInputValue(prev => prev + char);
    if (inputRef.current) inputRef.current.focus();
  };

  // Play audio cadence with Studio Neural Audio (Global Voice Engine)
  const handlePlayCadence = () => {
    speakSpanish(currentExercise.audioSentence, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || 'es-ES',
      rate: settings?.speechRate || 0.88
    });
  };

  // Verification Logic with Dual-Mode Accent Contract (Rules.md)
  const handleVerify = () => {
    if (isAnswered) {
      handleNext();
      return;
    }

    const raw = inputValue.trim();
    if (!raw) {
      setFeedback({
        type: 'warning',
        title: 'Entrada vacía',
        titleEn: 'Empty Input',
        text: 'Escribe la conjugación requerida antes de verificar.',
        textEn: 'Type the requested Spanish conjugation before checking.'
      });
      return;
    }

    const target = currentExercise.targetWord.trim();
    const isExactMatch = raw.toLowerCase() === target.toLowerCase();
    const isRelaxedMatch = stripAccents(raw) === stripAccents(target);

    // SM-2 update logic
    const cardId = currentExercise.id;
    const existingCard = progress.srsDeck?.[cardId] || null;

    if (isExactMatch) {
      // 100% Perfect
      const sm2Update = calculateSM2(existingCard, 5);
      saveSRSResult(cardId, sm2Update, true);

      setFeedback({
        type: 'success',
        title: '¡Forma Exacta RAE!',
        titleEn: 'Exact Match!',
        text: currentExercise.grammarNote,
        textEn: `Grammar note: ${currentExercise.grammarNote}`
      });
      setIsAnswered(true);
      handlePlayCadence();

    } else if (isRelaxedMatch && !settings.strictAccents) {
      // Relaxed Mode Match (Accents tolerated with educational notice)
      const sm2Update = calculateSM2(existingCard, 3);
      saveSRSResult(cardId, sm2Update, true);

      setFeedback({
        type: 'warning',
        title: '¡Aceptado con Corrección de Tildes!',
        titleEn: 'Accepted with Accent Correction',
        text: `La forma exacta lleva acento ortográfico: «${target}». ${currentExercise.grammarNote}`,
        textEn: `The exact form requires an orthographic accent: "${target}".`,
        correctWord: target
      });
      setIsAnswered(true);
      handlePlayCadence();

    } else if (isRelaxedMatch && settings.strictAccents) {
      // Strict Mode Rejection
      const sm2Update = calculateSM2(existingCard, 2);
      saveSRSResult(cardId, sm2Update, false);

      setFeedback({
        type: 'error',
        title: 'Modo Estricto RAE: Falta la Tilde',
        titleEn: 'Strict Mode: Missing Accent Mark',
        text: `En modo estricto, los acentos ortográficos son obligatorios. Se esperaba «${target}», has escrito «${raw}».`,
        textEn: `In strict mode, accent marks are mandatory. Expected "${target}", got "${raw}".`
      });

    } else {
      // Incorrect Answer
      const sm2Update = calculateSM2(existingCard, 1);
      saveSRSResult(cardId, sm2Update, false);

      setIsInvalid(true);
      setFeedback({
        type: 'error',
        title: 'Forma Incorrecta',
        titleEn: 'Incorrect Form',
        text: `Forma esperada: «${target}». Has escrito «${raw}». Modifica el texto en el recuadro e inténtalo de nuevo.`,
        textEn: `Expected form: "${target}". You wrote: "${raw}". Edit the word and try again.`,
        correctWord: target
      });
      if (inputRef.current) {
        inputRef.current.focus();
        inputRef.current.select();
      }
    }
  };

  const saveSRSResult = (cardId, sm2Data, isCorrect) => {
    const updatedSrsDeck = { ...progress.srsDeck, [cardId]: sm2Data };
    const updatedProgress = {
      ...progress,
      srsDeck: updatedSrsDeck,
      stats: {
        ...progress.stats,
        totalExercises: (progress.stats?.totalExercises || 0) + 1,
        correctCount: (progress.stats?.correctCount || 0) + (isCorrect ? 1 : 0)
      }
    };
    onUpdateProgress(updatedProgress);
  };

  const handleNext = () => {
    resetExerciseState();
    if (exerciseIndex < currentUnit.exercises.length - 1) {
      setExerciseIndex(prev => prev + 1);
    } else {
      // Completed unit, advance to next unit if available
      const currentUnitIdx = CURRICULUM_UNITS.findIndex(u => u.id === selectedUnitId);
      if (currentUnitIdx < CURRICULUM_UNITS.length - 1) {
        setSelectedUnitId(CURRICULUM_UNITS[currentUnitIdx + 1].id);
        setExerciseIndex(0);
      } else {
        setExerciseIndex(0);
      }
    }
  };

  // Unit completion counter
  const getUnitMasteryCount = (unit) => {
    if (!progress.srsDeck) return 0;
    return unit.exercises.filter(ex => progress.srsDeck[ex.id]?.reps >= 2).length;
  };

  return (
    <div className="cloze-drill-root animate-fade-in">
      {/* Unit Selector Strip */}
      <div className="unit-selector-strip">
        <div className="unit-strip-header">
          <span className="unit-strip-tag">
            PLAN DE ADQUISICIÓN NOVELÍSTICO (10 UNIDADES CULPABLES)
            <span className="badge-en-sub">· 10 Narrative Acquisition Units</span>
          </span>
          <span className="unit-strip-stat">
            Total Dominadas: {Object.values(progress.srsDeck || {}).filter(c => c.reps >= 2).length} de 50 Oraciones
            <span className="badge-en-sub">· Mastered</span>
          </span>
        </div>

        <div className="unit-pills-scroll">
          {CURRICULUM_UNITS.map((u) => {
            const isSelected = selectedUnitId === u.id;
            const mastered = getUnitMasteryCount(u);
            return (
              <button
                key={u.id}
                className={`unit-pill-card ${isSelected ? 'active' : ''}`}
                onClick={() => {
                  resetExerciseState();
                  setSelectedUnitId(u.id);
                  setExerciseIndex(0);
                }}
              >
                <div className="unit-pill-top">
                  <span className="unit-pill-code">U{u.num}</span>
                  <span className="unit-pill-lvl">{u.level}</span>
                </div>
                <div className="unit-pill-title">{u.title}</div>
                <div className="unit-pill-progress">
                  <div className="pill-progress-bar" style={{ width: `${(mastered / u.exercises.length) * 100}%` }}></div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Comprehensive English Tab Instruction Manual */}
      <TabInstructionManual 
        tabId="TAB 01 · LECCIONES CULPABLES"
        title="How To Practice: Active Cloze Recall & Spaced Repetition (SM-2)"
        subtitle="Produce authentic Spanish verb conjugations directly from dramatic context in Culpa Mía across 10 structured units."
        whyAmIDoingThis={{
          reason: "Passive reading and multiple-choice quizzes create the 'illusion of competence'—your eyes recognize a verb, but when speaking in real life, your brain freezes. Active Cloze forces you to actively synthesize and type the exact conjugated verb ending from memory under sentence-level context. Coupled with the SuperMemo SM-2 algorithm, it reviews verbs right at the verge of forgetting, forcing durable long-term retention.",
          importance: "In real Spanish conversations, you cannot pause for 5 seconds to mentally navigate a conjugation chart. Typing conjugations within high-stakes narrative sentences (Noah and Nick's clashes in Culpa Mía) builds emotional salience and rapid neural retrieval reflexes, bridging the critical gap between textbook theory and spontaneous speaking."
        }}
        quickSteps={[
          {
            label: "1. Observe Sentence Context",
            desc: "Read the dramatic sentence and English translation below to deduce the target verb and tense."
          },
          {
            label: "2. Type Conjugation & Accents",
            desc: "Type the exact conjugated form. Click on-screen chips (á é í ó ú ñ) if your keyboard lacks tildes."
          },
          {
            label: "3. Verify & Self-Assess",
            desc: "Press Enter or click 'Verificar Forma'. The word morphs seamlessly into the baseline upon success."
          },
          {
            label: "4. Audio Cadence & Next",
            desc: "Click 'Cadencia' to hear natural Castilian/LatAm speech, then press Enter again to advance."
          }
        ]}
        sections={[
          {
            icon: "🧠",
            title: "Why Active Cloze Recall Works (Pedagogy)",
            content: (
              <>
                <p>
                  Reading alone creates passive recognition, but does not prepare you for real conversations. By forcing yourself to <strong>actively retrieve</strong> the conjugated verb ending from memory, your brain builds durable neural pathways.
                </p>
                <p>
                  Every sentence is taken directly from the nocturnal dramatic world of <em>Culpa Mía</em>—providing high emotional salience that makes grammar stick much faster than abstract textbook drills.
                </p>
              </>
            )
          },
          {
            icon: "🎛",
            title: "Controls & Buttons Breakdown",
            content: (
              <>
                <ul>
                  <li><strong>Unit Strip (U01–U10):</strong> Select your learning unit (A1 beginner to B1+ advanced). Progress bars fill as you master sentences.</li>
                  <li><strong>Accent Chips (á é í ó ú ñ):</strong> Click any character to insert it directly into the input cursor.</li>
                  <li><strong>Verificar Forma [Enter]:</strong> Checks your answer. Shows an educational golden glide if a tilde was omitted.</li>
                  <li><strong>Cadencia (Elvira / Dalia):</strong> Plays authentic native pronunciation calibrated to 0.88x (clear) or 1.0x (full speed).</li>
                  <li><strong>Acento Pill (Header):</strong> Toggle between Castilian Spanish (es-ES) with theta distinction and Latin American (es-MX).</li>
                </ul>
              </>
            )
          },
          {
            icon: "🔄",
            title: "SM-2 Spaced Repetition Mechanics",
            content: (
              <>
                <p>
                  Your progress is saved locally using the SuperMemo SM-2 algorithm:
                </p>
                <ul>
                  <li><strong>Nuevo (New):</strong> First encounter with this sentence.</li>
                  <li><strong>En Aprendizaje (Learning):</strong> Correct on first attempt; scheduled for near-term review.</li>
                  <li><strong>Dominada (Mastered):</strong> Successfully recalled 2+ consecutive times. The repetition interval expands exponentially.</li>
                  <li><strong>Incorrect Resets:</strong> If you miss an answer, the repetition count drops to zero so you can master it before moving on.</li>
                </ul>
              </>
            )
          },
          {
            icon: "⌨",
            title: "Shortcuts & Accent Flexibility",
            content: (
              <>
                <p>
                  • <strong>Keyboard Only:</strong> Press <kbd>Enter</kbd> to verify. When correct, press <kbd>Enter</kbd> a second time to immediately load the next sentence without touching your mouse!
                </p>
                <p>
                  • <strong>Tildes: Flex vs RAE:</strong> In the header, toggle <em>Tildes: Flex</em> for relaxed accent evaluation (accepts answers with missing accents while highlighting where they belong) or <em>Tildes: RAE</em> for strict academy grading.
                </p>
              </>
            )
          }
        ]}
      />

      {/* Main Practice Card */}
      <div className="arch-estate-drill-card">
        {/* Topline */}
        <div className="drill-card-topline">
          <div className="drill-topline-left">
            <span className="drill-chapter-badge">
              Unidad {currentUnit.num}: {currentUnit.title} · {currentUnit.subtitle}
            </span>
            <div className="text-en-sub" style={{ marginTop: '3px', color: '#A0A5B2' }}>
              {currentUnit.description}
            </div>
          </div>

          <div className="drill-topline-right">
            <span className="exercise-step-tag">
              Oración {exerciseIndex + 1} de {currentUnit.exercises.length} <span className="badge-en-sub">(Sentence {exerciseIndex + 1})</span>
            </span>
            <span className="drill-srs-badge">
              {getCardStatus(progress.srsDeck?.[currentExercise.id]).label}
            </span>
          </div>
        </div>

        {/* Inner Content Box */}
        <div className="drill-inner-stage">
          <div className="drill-speaker-tag">{currentExercise.speaker}</div>

          {/* Monumental Quote Cloze */}
          <div className="drill-monumental-quote">
            "{currentExercise.prefix}
            <span className={`drill-cloze-blank ${isAnswered ? 'settled-blank' : ''}`}>
              {isAnswered ? (
                <span 
                  className="settled-literary-word"
                  onClick={() => {
                    setIsAnswered(false);
                    setTimeout(() => inputRef.current?.focus(), 60);
                  }}
                  title="Haz clic para volver a editar (Click to edit)"
                >
                  {feedback?.correctWord ? (
                    renderCorrectedWord(inputValue.trim(), feedback.correctWord)
                  ) : (
                    inputValue.trim()
                  )}
                </span>
              ) : (
                <input
                  ref={inputRef}
                  className={`drill-cloze-input ${isInvalid ? 'is-invalid' : ''} ${feedback && !isInvalid ? feedback.type : ''}`}
                  value={inputValue}
                  onChange={(e) => {
                    setInputValue(e.target.value);
                    if (isInvalid) setIsInvalid(false);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleVerify();
                  }}
                  placeholder="escribe aquí..."
                  autoComplete="off"
                  spellCheck="false"
                  style={{ 
                    width: `min(100%, ${Math.min(280, Math.max(90, Math.max(inputValue.length, 5) * 22))}px)` 
                  }}
                />
              )}
            </span>
            {currentExercise.suffix}"
          </div>

          {/* Translation */}
          <div className="drill-translation-text">
            "{currentExercise.translation}"
          </div>

          {/* Diacritic Keypad */}
          {!isAnswered && (
            <div className="drill-keypad-row">
              {['á', 'é', 'í', 'ó', 'ú', 'ñ', '¡', '¿'].map((char) => (
                <button
                  key={char}
                  className="drill-diacritic-chip"
                  onClick={() => handleInsertDiacritic(char)}
                >
                  {char}
                </button>
              ))}
            </div>
          )}

          {/* Actions */}
          <div className="drill-actions-row">
            <button className="btn-drill-verify" onClick={handleVerify}>
              {isAnswered ? 'Siguiente Oración [Enter] · Next' : 'Verificar Forma [Enter] · Check'}
            </button>

            <button 
              className="btn-drill-audio" 
              onClick={handlePlayCadence} 
              title="Escuchar audio neural de la oración (Espacio) / Listen"
            >
              <span className="btn-icon">▶</span>
              <span>
                Cadencia ({
                  ((settings.speechLang || 'es-MX').startsWith('es-MX') || (settings.speechLang || '').startsWith('es-US'))
                    ? (currentExercise.speaker.includes('NICK') ? 'Jorge' : 'Dalia')
                    : (currentExercise.speaker.includes('NICK') ? 'Álvaro' : 'Elvira')
                } · {settings.speechRate || 0.88}x)
              </span>
            </button>

            {onUpdateSetting && (
              <button
                type="button"
                className="btn-dialect-flip"
                onClick={() => onUpdateSetting('speechLang', (settings.speechLang || 'es-MX').startsWith('es-MX') ? 'es-ES' : 'es-MX')}
                title="Alternar entre pronunciación Latinoamericana (Dalia/Jorge) y de España (Elvira/Álvaro)"
              >
                <span>⇄</span>
                <span>{(settings.speechLang || 'es-MX').startsWith('es-MX') ? 'Acento España (Spain)' : 'Acento LatAm (Latin America)'}</span>
              </button>
            )}
          </div>

          {/* Feedback Banner */}
          {feedback && (
            <div className={`drill-feedback-banner ${feedback.type} animate-fade-in`}>
              <div className="feedback-banner-title">
                {feedback.title} {feedback.titleEn && <span className="badge-en-sub">({feedback.titleEn})</span>}
              </div>
              <div className="feedback-banner-body">
                <div>{feedback.text}</div>
                {feedback.textEn && (
                  <div className="text-en-sub" style={{ marginTop: '6px', color: '#B5BAC5' }}>
                    {feedback.textEn}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
