import React, { useState, useMemo } from 'react';
import { CURRICULUM_UNITS } from '../../data/curriculum';
import { getEnrichedExercise, UNIT_METADATA_EN } from '../../data/curriculumEnrichment';
import { speakSpanish } from '../../services/speechService';
import { calculateSM2 } from '../../services/srsService';
import './dailyMission.css';

// Fisher-Yates shuffle helper
function shuffleArray(array) {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

// Sub-component for individual exercise with Stepped Generative Ladder
function MissionExerciseCard({
  enriched,
  settings,
  progress,
  onUpdateProgress,
  onCompleteSentence
}) {
  const [missionPhase, setMissionPhase] = useState('concept'); // 'concept' | 'practice'
  const [practiceMode, setPracticeMode] = useState('tiles'); // 'tiles' | 'choice' | 'type'
  const [ladderStep, setLadderStep] = useState(0);

  const ladder = enriched.ladder && enriched.ladder.length > 0
    ? enriched.ladder
    : [
        {
          step: 1,
          title: 'Master Sentence',
          prompt: `Translate: "${enriched.translation}"`,
          targetSentence: enriched.audioSentence,
          chunks: enriched.chunks || enriched.audioSentence.split(/\s+/),
          distractors: [],
          explanation: enriched.grammarNoteEn
        }
      ];

  const currentStep = ladder[ladderStep] || ladder[0];

  // Initialize available tiles based on current ladder step
  const [availableTiles, setAvailableTiles] = useState(() => {
    const combined = [...(currentStep?.chunks || []), ...(currentStep?.distractors || [])];
    return shuffleArray(combined);
  });
  const [assembledTiles, setAssembledTiles] = useState([]);

  // Word Bank & Typing State
  const [selectedChoice, setSelectedChoice] = useState(null);
  const [typedInput, setTypedInput] = useState('');

  // Result / Feedback State
  const [feedback, setFeedback] = useState(null);
  const [isAnswered, setIsAnswered] = useState(false);

  // Audio Playback
  const handlePlayAudio = (textToPlay, rate = 0.9) => {
    speakSpanish(textToPlay || enriched.audioSentence, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || 'es-ES',
      rate: rate
    });
  };

  // Move tile from available to assembled
  const handlePickTile = (tile, index) => {
    if (isAnswered) return;
    const nextAvail = [...availableTiles];
    nextAvail.splice(index, 1);
    setAvailableTiles(nextAvail);
    setAssembledTiles(prev => [...prev, tile]);
  };

  // Return tile from assembled back to available
  const handleRemoveTile = (tile, index) => {
    if (isAnswered) return;
    const nextAssembled = [...assembledTiles];
    nextAssembled.splice(index, 1);
    setAssembledTiles(nextAssembled);
    setAvailableTiles(prev => [...prev, tile]);
  };

  // Reset practice inputs for current ladder step
  const handleResetPractice = () => {
    if (isAnswered) return;
    const combined = [...currentStep.chunks, ...(currentStep.distractors || [])];
    setAvailableTiles(shuffleArray(combined));
    setAssembledTiles([]);
    setSelectedChoice(null);
    setTypedInput('');
    setFeedback(null);
  };

  // Advance ladder step or complete sentence
  const handleAdvanceStep = () => {
    if (ladderStep < ladder.length - 1) {
      const nextStepIdx = ladderStep + 1;
      const nextStep = ladder[nextStepIdx];
      const combined = [...nextStep.chunks, ...(nextStep.distractors || [])];
      setLadderStep(nextStepIdx);
      setAvailableTiles(shuffleArray(combined));
      setAssembledTiles([]);
      setSelectedChoice(null);
      setTypedInput('');
      setFeedback(null);
      setIsAnswered(false);
    } else {
      onCompleteSentence();
    }
  };

  // Check Practice Submission
  const handleCheckAnswer = () => {
    if (isAnswered) {
      handleAdvanceStep();
      return;
    }

    let isCorrect = false;
    const targetWord = enriched.targetWord?.trim().toLowerCase() || '';

    if (practiceMode === 'tiles') {
      const assembledText = assembledTiles.join(' ').replace(/\s+([.,!?:;])/g, '$1').trim().toLowerCase();
      const targetSentence = (currentStep?.targetSentence || '').trim().toLowerCase();
      const cleanAssembled = assembledText.replace(/[.,¡!¿?]/g, '').trim();
      const cleanTarget = targetSentence.replace(/[.,¡!¿?]/g, '').trim();
      isCorrect = cleanAssembled === cleanTarget;
    } else if (practiceMode === 'choice') {
      isCorrect = selectedChoice?.trim().toLowerCase() === targetWord;
    } else if (practiceMode === 'type') {
      const typed = typedInput.trim().toLowerCase();
      isCorrect = typed === targetWord || typed.normalize("NFD").replace(/[\u0300-\u036f]/g, "") === targetWord.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    }

    if (isCorrect) {
      handlePlayAudio(currentStep?.targetSentence, 1.0);
      setIsAnswered(true);
      const isFinalStep = ladderStep === ladder.length - 1;

      setFeedback({
        type: 'success',
        headline: isFinalStep ? '¡Excelente! Master Sentence Unlocked!' : '✓ Correct! Step Completed!',
        explanation: currentStep?.explanation || enriched.grammarNoteEn,
        novelContext: isFinalStep ? enriched.novelContext : null
      });

      // Update SRS Deck only when final step in ladder is cleared
      if (isFinalStep && onUpdateProgress) {
        const cardId = enriched.id;
        const existingCard = progress?.srsDeck?.[cardId] || null;
        const sm2Update = calculateSM2(existingCard, 5);
        const updatedDeck = {
          ...(progress?.srsDeck || {}),
          [cardId]: sm2Update
        };
        const updatedCompleted = Array.from(new Set([...(progress?.completedExercises || []), cardId]));
        onUpdateProgress({
          srsDeck: updatedDeck,
          completedExercises: updatedCompleted,
          dailyStreak: (progress?.dailyStreak || 0) + 1
        });
      }
    } else {
      setFeedback({
        type: 'error',
        headline: 'Not quite yet!',
        explanation: `Target: "${currentStep?.targetSentence}". Remember: ${currentStep?.explanation || enriched.grammarNoteEn}`,
        novelContext: enriched.novelContext
      });
    }
  };

  return (
    <>
      {/* Mode Selector / Phase Navigation Inside Lesson */}
      <div className="mission-phase-nav">
        <button 
          type="button"
          className={`mission-phase-pill ${missionPhase === 'concept' ? 'active' : ''}`}
          onClick={() => setMissionPhase('concept')}
        >
          <span>📖</span>
          <span>1. Discover & Learn</span>
        </button>
        <button 
          type="button"
          className={`mission-phase-pill ${missionPhase === 'practice' ? 'active' : ''}`}
          onClick={() => setMissionPhase('practice')}
        >
          <span>🧩</span>
          <span>2. Generative Practice</span>
        </button>
      </div>

      <div className="mission-card">
        {/* PHASE 1: TEACH FIRST (CONCEPT VIEW) */}
        {missionPhase === 'concept' && (
          <div className="mission-concept-view">
            <div>
              <span className="concept-eyebrow">
                {enriched.unitTitleEn} · Focus Concept
              </span>
              <h2 className="concept-title">{enriched.titleEn}</h2>
            </div>

            <div className="concept-explanation-box">
              {enriched.conceptEn}
            </div>

            {/* Target Sentence Card with Audio */}
            <div className="concept-sentence-showcase">
              <div className="showcase-speaker-tag">
                {enriched.speaker}
              </div>
              <div className="showcase-spanish-text">
                "{enriched.audioSentence}"
              </div>
              <div className="showcase-english-text">
                "{enriched.translation}"
              </div>

              <div className="showcase-audio-controls">
                <button 
                  type="button" 
                  className="audio-btn-pill primary"
                  onClick={() => handlePlayAudio(enriched.audioSentence, 1.0)}
                >
                  <span>🔊</span>
                  <span>Listen (Normal)</span>
                </button>
                <button 
                  type="button" 
                  className="audio-btn-pill"
                  onClick={() => handlePlayAudio(enriched.audioSentence, 0.8)}
                >
                  <span>🐢</span>
                  <span>Listen (Slow 0.8x)</span>
                </button>
              </div>
            </div>

            {/* Word-by-Word Breakdown */}
            {enriched.breakdown && enriched.breakdown.length > 0 && (
              <div className="concept-breakdown-section">
                <span className="breakdown-heading">Word-by-Word Breakdown:</span>
                <div className="breakdown-chips-grid">
                  {enriched.breakdown.map((item, idx) => (
                    <div key={idx} className="breakdown-chip">
                      <span className="breakdown-chip-es">{item.es}</span>
                      <span className="breakdown-chip-en">{item.en}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mission-action-bar">
              <button 
                type="button" 
                className="mission-primary-btn"
                onClick={() => setMissionPhase('practice')}
              >
                <span>Ready to Practice (Ladder)</span>
                <span>→</span>
              </button>
            </div>
          </div>
        )}

        {/* PHASE 2: GUIDED GENERATIVE PRACTICE (LADDER) */}
        {missionPhase === 'practice' && (
          <div className="mission-practice-view">
            {/* Stepped Ladder Progress Bar */}
            <div className="ladder-header-bar">
              <div className="ladder-badge">
                <span>🪜</span>
                <span>{currentStep.title}</span>
              </div>
              <div className="ladder-progress-pills">
                {ladder.map((s, idx) => {
                  const isDone = idx < ladderStep || (idx === ladderStep && isAnswered);
                  const isCurrent = idx === ladderStep;
                  return (
                    <span 
                      key={idx} 
                      className={`ladder-pill ${isDone ? 'done' : isCurrent ? 'active' : ''}`}
                    >
                      Step {idx + 1}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="practice-mode-selector">
              <span className="concept-eyebrow">Construct The Sentence</span>
              <div className="practice-mode-pills">
                <button 
                  type="button" 
                  className={`mode-toggle-btn ${practiceMode === 'tiles' ? 'active' : ''}`}
                  onClick={() => setPracticeMode('tiles')}
                >
                  🧩 Sentence Builder
                </button>
                <button 
                  type="button" 
                  className={`mode-toggle-btn ${practiceMode === 'choice' ? 'active' : ''}`}
                  onClick={() => setPracticeMode('choice')}
                >
                  🎯 Word Bank
                </button>
                <button 
                  type="button" 
                  className={`mode-toggle-btn ${practiceMode === 'type' ? 'active' : ''}`}
                  onClick={() => setPracticeMode('type')}
                >
                  ⌨️ Type
                </button>
              </div>
            </div>

            {/* English Prompt from Current Ladder Step */}
            <div className="practice-prompt-box">
              <div className="practice-prompt-label">Challenge Prompt:</div>
              <div className="practice-prompt-english">{currentStep.prompt}</div>
            </div>

            {/* MODE A: Sentence Builder (Tiles) */}
            {practiceMode === 'tiles' && (
              <>
                <div className={`sentence-assembly-slot ${assembledTiles.length > 0 ? 'has-tiles' : ''}`}>
                  {assembledTiles.length === 0 ? (
                    <span className="assembly-placeholder">Tap the word chips below to construct the Spanish phrase...</span>
                  ) : (
                    assembledTiles.map((tile, idx) => (
                      <span 
                        key={idx} 
                        className="word-tile placed"
                        onClick={() => handleRemoveTile(tile, idx)}
                        title="Click to remove"
                      >
                        {tile}
                      </span>
                    ))
                  )}
                </div>

                <div className="available-tiles-tray">
                  {availableTiles.map((tile, idx) => (
                    <span 
                      key={idx} 
                      className="word-tile"
                      onClick={() => handlePickTile(tile, idx)}
                    >
                      {tile}
                    </span>
                  ))}
                </div>
              </>
            )}

            {/* MODE B: Word Bank Multiple Choice */}
            {practiceMode === 'choice' && (
              <>
                <div className="concept-sentence-showcase">
                  <div className="showcase-spanish-text">
                    {enriched.prefix}
                    <span style={{ color: '#D4AF37', textDecoration: 'underline' }}>
                      {selectedChoice || '[ _______ ]'}
                    </span>
                    {enriched.suffix}
                  </div>
                </div>

                <div className="word-bank-options-grid">
                  {(enriched.options || [enriched.targetWord]).map((opt, idx) => (
                    <button
                      key={idx}
                      type="button"
                      className={`word-choice-btn ${selectedChoice === opt ? 'selected' : ''}`}
                      onClick={() => !isAnswered && setSelectedChoice(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </>
            )}

            {/* MODE C: Manual Typing */}
            {practiceMode === 'type' && (
              <div className="concept-sentence-showcase">
                <div className="showcase-spanish-text">
                  {enriched.prefix}
                  <input
                    type="text"
                    className="mission-inline-type-input"
                    value={typedInput}
                    onChange={(e) => setTypedInput(e.target.value)}
                    placeholder={enriched.targetWord}
                    disabled={isAnswered}
                  />
                  {enriched.suffix}
                </div>
              </div>
            )}

            {/* Feedback Message */}
            {feedback && (
              <div className={`mission-feedback-card ${feedback.type}`}>
                <div className="feedback-headline">
                  <span>{feedback.type === 'success' ? '✓' : 'ℹ'}</span>
                  <span>{feedback.headline}</span>
                </div>
                <div className="feedback-explanation">
                  {feedback.explanation}
                </div>
                {feedback.novelContext && (
                  <div className="feedback-novel-context">
                    📖 <strong>Culpa Mía Context:</strong> {feedback.novelContext}
                  </div>
                )}
              </div>
            )}

            {/* Footer Action Buttons */}
            <div className="practice-footer-bar">
              <button 
                type="button" 
                className="secondary-action-btn"
                onClick={handleResetPractice}
                disabled={isAnswered}
              >
                ↺ Reset
              </button>

              <button 
                type="button" 
                className="mission-primary-btn"
                onClick={handleCheckAnswer}
              >
                <span>
                  {isAnswered 
                    ? (ladderStep < ladder.length - 1 ? 'Next Step in Ladder →' : 'Complete Sentence →')
                    : 'Check Answer'}
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

export default function DailyMissionView({ 
  settings, 
  progress, 
  onUpdateProgress, 
  onNavigateTab 
}) {
  const [selectedUnitId, setSelectedUnitId] = useState('unit_01');
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [isUnitCompleted, setIsUnitCompleted] = useState(false);

  // Active Unit & Exercise
  const currentUnit = useMemo(() => {
    return CURRICULUM_UNITS.find(u => u.id === selectedUnitId) || CURRICULUM_UNITS[0];
  }, [selectedUnitId]);

  const rawExercise = currentUnit.exercises[exerciseIndex] || currentUnit.exercises[0];
  const enriched = useMemo(() => {
    return getEnrichedExercise(rawExercise, selectedUnitId);
  }, [rawExercise, selectedUnitId]);

  // Handle completion of a sentence
  const handleSentenceComplete = () => {
    if (exerciseIndex < currentUnit.exercises.length - 1) {
      setExerciseIndex(prev => prev + 1);
    } else {
      setIsUnitCompleted(true);
    }
  };

  // Change Unit from Dropdown
  const handleSelectUnit = (unitId) => {
    setSelectedUnitId(unitId);
    setExerciseIndex(0);
    setIsUnitCompleted(false);
  };

  // Next Unit after completing current one
  const handleAdvanceToNextUnit = () => {
    const currentIdx = CURRICULUM_UNITS.findIndex(u => u.id === selectedUnitId);
    if (currentIdx < CURRICULUM_UNITS.length - 1) {
      setSelectedUnitId(CURRICULUM_UNITS[currentIdx + 1].id);
      setExerciseIndex(0);
      setIsUnitCompleted(false);
    }
  };

  return (
    <div className="daily-mission-container">
      {/* Top Mission Navigation Bar */}
      <div className="mission-header-bar">
        <div className="mission-unit-selector-wrap">
          <span className="mission-unit-badge">Daily Mission</span>
          <select 
            className="mission-unit-dropdown"
            value={selectedUnitId}
            onChange={(e) => handleSelectUnit(e.target.value)}
          >
            {CURRICULUM_UNITS.map((unit) => {
              const meta = UNIT_METADATA_EN[unit.id] || { titleEn: unit.title };
              return (
                <option key={unit.id} value={unit.id}>
                  Unit {unit.num}: {meta.titleEn} ({unit.level})
                </option>
              );
            })}
          </select>
        </div>

        <div className="mission-progress-indicator">
          <div className="mission-step-dots">
            {currentUnit.exercises.map((ex, idx) => {
              const isCompleted = idx < exerciseIndex || (isUnitCompleted && idx === currentUnit.exercises.length - 1);
              const isActive = idx === exerciseIndex && !isUnitCompleted;
              return (
                <div 
                  key={ex.id}
                  className={`mission-step-dot ${isCompleted ? 'completed' : ''} ${isActive ? 'active' : ''}`}
                />
              );
            })}
          </div>
          <span className="mission-step-counter">
            {isUnitCompleted ? 'Completed!' : `Sentence ${exerciseIndex + 1} of ${currentUnit.exercises.length}`}
          </span>
        </div>
      </div>

      {/* Main Exercise Card or Unit Completed Milestone */}
      {!isUnitCompleted ? (
        <MissionExerciseCard 
          key={`${selectedUnitId}_${exerciseIndex}`}
          enriched={enriched}
          settings={settings}
          progress={progress}
          onUpdateProgress={onUpdateProgress}
          onCompleteSentence={handleSentenceComplete}
        />
      ) : (
        <div className="mission-card">
          <div className="unit-milestone-card">
            <div className="milestone-trophy">🏆</div>
            <h2 className="milestone-title">Unit {currentUnit.num} Mastered!</h2>
            <p className="milestone-subtitle">
              You have completed all 5 essential narrative sentences and their generative building blocks in <strong>{enriched?.unitTitleEn}</strong>. 
              The vocabulary and grammar patterns are now stored in your Spaced Repetition deck!
            </p>

            <div className="milestone-action-group">
              <button 
                type="button" 
                className="capstone-reader-btn"
                onClick={() => onNavigateTab && onNavigateTab('reader')}
              >
                <span>📖</span>
                <span>Read in Story Reader (Capstone)</span>
              </button>

              <button 
                type="button" 
                className="mission-primary-btn"
                onClick={handleAdvanceToNextUnit}
              >
                <span>Continue to Next Unit</span>
                <span>→</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
