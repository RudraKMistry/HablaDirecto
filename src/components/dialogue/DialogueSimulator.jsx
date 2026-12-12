import React, { useState, useEffect, useRef } from 'react';
import { DIALOGUE_SCENARIOS, ROMANCE_IDIOMS_DATABASE } from '../../data/dialogueScenariosData';
import { speakSpanish } from '../../services/speechService';
import TabInstructionManual from '../common/TabInstructionManual';
import './dialogueSimulator.css';

export default function DialogueSimulator({ settings, progress, onUpdateProgress }) {
  // Mode toggle: 'scenarios' or 'idioms'
  const [activeMode, setActiveMode] = useState('scenarios');

  // Scenario selection
  const [selectedScenarioId, setSelectedScenarioId] = useState(DIALOGUE_SCENARIOS[0].id);
  const currentScenario = DIALOGUE_SCENARIOS.find((s) => s.id === selectedScenarioId) || DIALOGUE_SCENARIOS[0];

  // Conversation state
  const [currentNodeId, setCurrentNodeId] = useState(currentScenario.rootNodeId);
  const [chatHistory, setChatHistory] = useState(() => {
    const root = currentScenario.nodes[currentScenario.rootNodeId];
    return [{
      id: `msg_init_${currentScenario.id}`,
      sender: currentScenario.interlocutor.name,
      isUser: false,
      avatarEmoji: currentScenario.interlocutor.avatarEmoji,
      accentColor: currentScenario.interlocutor.accentColor,
      spanish: root.spanish,
      english: root.english,
      audioText: root.audioText || root.spanish,
      mood: root.mood
    }];
  });
  const [score, setScore] = useState(100);
  const [choicesMade, setChoicesMade] = useState([]);
  const [lastFeedback, setLastFeedback] = useState(null);
  const [isScenarioComplete, setIsScenarioComplete] = useState(false);
  const [showEnglishTranslation, setShowEnglishTranslation] = useState(true);

  // Idioms glossary state
  const [idiomSearch, setIdiomSearch] = useState('');
  const [selectedIdiomCategory, setSelectedIdiomCategory] = useState('ALL');
  const [revealedIdiomExamples, setRevealedIdiomExamples] = useState({});
  const [playingMsgId, setPlayingMsgId] = useState(null);
  const [playingIdiomId, setPlayingIdiomId] = useState(null);

  const handlePlayMessage = (msgId, audioText) => {
    setPlayingMsgId(msgId);
    speakSpanish(audioText, {
      lang: settings?.speechLang || 'es-ES',
      rate: settings?.speechRate || 0.95,
      onEnd: () => setPlayingMsgId(null),
      onError: () => setPlayingMsgId(null)
    });
  };

  const handlePlayIdiom = (id, text) => {
    setPlayingIdiomId(id);
    speakSpanish(text, {
      lang: settings?.speechLang || 'es-ES',
      rate: settings?.speechRate || 0.90,
      onEnd: () => setPlayingIdiomId(null),
      onError: () => setPlayingIdiomId(null)
    });
  };

  const chatBottomRef = useRef(null);

  // Initialize or reset scenario
  const initializeScenario = (scenario) => {
    const rootNode = scenario.nodes[scenario.rootNodeId];
    setCurrentNodeId(scenario.rootNodeId);
    setScore(100);
    setChoicesMade([]);
    setLastFeedback(null);
    setIsScenarioComplete(false);
    
    // Add initial character message
    setChatHistory([
      {
        id: `msg_init_${scenario.id}`,
        sender: scenario.interlocutor.name,
        isUser: false,
        avatarEmoji: scenario.interlocutor.avatarEmoji,
        accentColor: scenario.interlocutor.accentColor,
        spanish: rootNode.spanish,
        english: rootNode.english,
        audioText: rootNode.audioText || rootNode.spanish,
        mood: rootNode.mood
      }
    ]);
  };

  const handleSelectScenario = (scen) => {
    setSelectedScenarioId(scen.id);
    initializeScenario(scen);
  };

  // Auto-scroll chat to bottom smoothly
  useEffect(() => {
    if (chatBottomRef.current) {
      chatBottomRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [chatHistory, lastFeedback]);

  // Handle user selecting a branching dialogue choice
  const handleSelectChoice = (choice) => {
    if (isScenarioComplete) return;

    // Record choice
    setChoicesMade((prev) => [...prev, choice]);

    // Calculate score impact
    let scoreDelta = 0;
    if (choice.toneRating === 'optimal') scoreDelta = 0;
    else if (choice.toneRating === 'acceptable') scoreDelta = -5;
    else if (choice.toneRating === 'excessive_formal') scoreDelta = -10;
    else if (choice.toneRating === 'abrupt' || choice.toneRating === 'inappropriate_register') scoreDelta = -20;

    setScore((prev) => Math.max(0, Math.min(100, prev + scoreDelta)));

    // Set immediate linguistic & cultural feedback
    setLastFeedback({
      toneLabel: choice.toneLabel,
      toneRating: choice.toneRating,
      register: choice.register,
      feedback: choice.feedback,
      userText: choice.text
    });

    // Add user's choice to chat history
    const userMsg = {
      id: `msg_user_${choice.id}_${choicesMade.length}`,
      sender: 'Tú (You)',
      isUser: true,
      spanish: choice.text,
      english: choice.textEn,
      audioText: choice.text,
      registerTag: choice.register
    };

    // Find next node in tree
    const nextNode = currentScenario.nodes[choice.nextNodeId];

    if (!nextNode) {
      // Fallback terminal
      setChatHistory((prev) => [...prev, userMsg]);
      setIsScenarioComplete(true);
      return;
    }

    // Add interlocutor's subsequent reply
    const interlocutorMsg = {
      id: `msg_${nextNode.id}_${choicesMade.length}`,
      sender: currentScenario.interlocutor.name,
      isUser: false,
      avatarEmoji: currentScenario.interlocutor.avatarEmoji,
      accentColor: currentScenario.interlocutor.accentColor,
      spanish: nextNode.spanish,
      english: nextNode.english,
      audioText: nextNode.audioText || nextNode.spanish,
      mood: nextNode.mood
    };

    setChatHistory((prev) => [...prev, userMsg, interlocutorMsg]);
    setCurrentNodeId(choice.nextNodeId);

    // Check if terminal outcome reached
    if (nextNode.isTerminal) {
      setIsScenarioComplete(true);
      // Persist milestone in storage progress if provided
      if (onUpdateProgress && progress) {
        const completedScenarios = progress.completedScenarios || [];
        if (!completedScenarios.includes(currentScenario.id)) {
          const updated = {
            ...progress,
            completedScenarios: [...completedScenarios, currentScenario.id]
          };
          onUpdateProgress(updated);
        }
      }
    }
  };

  const currentNode = currentScenario.nodes[currentNodeId] || {};
  const currentChoices = currentNode.choices || [];

  // Toggle idiom novel example translation
  const toggleIdiomExample = (id) => {
    setRevealedIdiomExamples((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  // Filter idioms
  const idiomCategories = ['ALL', 'Romantic Tension', 'Conflict & Anger', 'Banter & Friction', 'Defiance & Pride', 'Lifestyle & Status'];
  
  const filteredIdioms = ROMANCE_IDIOMS_DATABASE.filter((item) => {
    const matchesCategory = selectedIdiomCategory === 'ALL' || item.category === selectedIdiomCategory;
    const matchesSearch = 
      item.idiom.toLowerCase().includes(idiomSearch.toLowerCase()) ||
      item.meaning.toLowerCase().includes(idiomSearch.toLowerCase()) ||
      item.novelExample.toLowerCase().includes(idiomSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="dialogue-simulator-wrapper">
      {/* Comprehensive English Tab Instruction Manual */}
      <TabInstructionManual 
        tabId="TAB 04 · PRAGMÁTICA Y DIÁLOGOS"
        title="How To Practice: Branching Dialogues, Social Registers & YA Idioms"
        subtitle="Navigate high-stakes conversations, calibrate between formal ('usted') and informal ('tú') registers, and decode authentic teenage novel slang."
        whyAmIDoingThis={{
          reason: "Fluency is not merely memorizing grammar rules; it is mastering social pragmatics—knowing which tone, register, and phrasing are appropriate in real situations. Using the wrong register can make you sound unintentionally rude (using informal 'tú' with an elder, police, or hotel concierge) or awkwardly stiff and distant (using 'usted' with peers like Nick Leister).",
          importance: "Branching dialogues test your situational instincts in real time with dynamic consequences. Each decision impacts your Pragmatic Score, training you to think like a native speaker before you speak."
        }}
        quickSteps={[
          {
            label: "1. Select Scenario or Idioms",
            desc: "Choose between interactive Branching Scenarios (conversations) or the Mercedes Ron YA Idioms Glossary."
          },
          {
            label: "2. Listen to Native Speakers",
            desc: "Click the audio speaker icon on any dialogue line to hear authentic Spanish cadence and pronunciation."
          },
          {
            label: "3. Choose Your Response Path",
            desc: "Evaluate the available choices. Look closely at the register tag (Formal vs Informal) and pragmatic intention."
          },
          {
            label: "4. Review Feedback & Audit Trail",
            desc: "Read the immediate native coaching note and monitor your Pragmatic Calibration Gauge (0-100%)."
          }
        ]}
        sections={[
          {
            icon: "🎭",
            title: "Branching Dialogue Scenarios",
            content: (
              <div>
                <p>
                  Immerse yourself in authentic communicative situations ranging from ordering tapas in Madrid to intense confrontations from <em>Culpa mía</em>:
                </p>
                <ul style={{ margin: '8px 0 0 16px', lineHeight: 1.6 }}>
                  <li><strong>Bar La Travesía (Madrid):</strong> Fast-paced tapas ordering, polite informal requests (<em>¿Me pones...?</em>), and casual bar etiquette.</li>
                  <li><strong>Frente al Mar (Carreras Ilegales):</strong> High-tension romantic and pride-driven YA confrontation inspired by Mercedes Ron.</li>
                  <li><strong>Hotel Boutique en Sevilla:</strong> Formal hospitality register (<em>usted</em>), resolving room reservations politely and clearly.</li>
                  <li><strong>El Taller de Motores:</strong> Automotive and street negotiation with direct mechanical terminology and assertive tone.</li>
                </ul>
              </div>
            )
          },
          {
            icon: "⚖️",
            title: "Pragmatic Calibration & Register Scoring",
            content: (
              <div>
                <p>
                  At every dialogue node, multiple choices are available. Each choice carries a register score:
                </p>
                <ul style={{ margin: '8px 0 0 16px', lineHeight: 1.6 }}>
                  <li><strong>Optimal Choice (+15–20 pts):</strong> Culturally authentic, matches the social context perfectly, and respects Spanish conversational customs.</li>
                  <li><strong>Sub-optimal Choice (0–5 pts):</strong> Grammatically correct but stylistically inappropriate (e.g. stiff textbook phrasing or awkward register).</li>
                  <li><strong>Risky / Rude Choice (-10 pts):</strong> Too blunt, aggressive, or violating social etiquette.</li>
                </ul>
                <p style={{ marginTop: '8px' }}>
                  The <strong>Historial de Decisiones</strong> keeps an audit trail of every choice and its linguistic rationale.
                </p>
              </div>
            )
          },
          {
            icon: "📖",
            title: "Mercedes Ron YA Idioms & Street Slang",
            content: (
              <div>
                <p>
                  Switch to <strong>Glosario de Modismos</strong> to study 12 essential contemporary idioms featured in Mercedes Ron's novels:
                </p>
                <ul style={{ margin: '8px 0 0 16px', lineHeight: 1.6 }}>
                  <li><strong>Categorized by Emotion:</strong> Filter by <em>Conflict</em>, <em>Romantic Tension</em>, <em>Drama</em>, or <em>Everyday Nuance</em>.</li>
                  <li><strong>Literal vs Real Meaning:</strong> Never get confused by idioms like <em>"estar hasta las narices"</em> (fed up) or <em>"costar un ojo de la cara"</em> (very expensive).</li>
                  <li><strong>Authentic Novel Quotes:</strong> Read the exact dramatic line from <em>Culpa mía</em> with one-click native audio playback.</li>
                </ul>
              </div>
            )
          }
        ]}
      />

      {/* Top Header & Sub-Navigation */}
      <div className="dialogue-header-bar">
        <div className="dialogue-title-area">
          <span className="badge-phase">FASE 4 · PRAGMÁTICA COMUNICATIVA</span>
          <h2 className="dialogue-main-heading">
            Simulador de Diálogos Situacionales & Culpables Drama
          </h2>
          <p className="dialogue-sub-desc">
            Práctica de conversación ramificada en escenarios reales y novelísticos: calibra el registro social (<em>Tú</em> vs <em>Usted</em>), aprende giros idiomáticos juveniles y habla con soltura natural.
          </p>
        </div>

        {/* Mode Switcher Buttons */}
        <div className="dialogue-mode-switch-group">
          <button
            className={`mode-switch-btn ${activeMode === 'scenarios' ? 'active' : ''}`}
            onClick={() => setActiveMode('scenarios')}
          >
            <span className="mode-icon">💬</span>
            <span className="mode-label">Simulador de Conversación</span>
          </button>
          <button
            className={`mode-switch-btn ${activeMode === 'idioms' ? 'active' : ''}`}
            onClick={() => setActiveMode('idioms')}
          >
            <span className="mode-icon">📖</span>
            <span className="mode-label">Glosario de Modismos & Drama ({ROMANCE_IDIOMS_DATABASE.length})</span>
          </button>
        </div>
      </div>

      {/* =========================================================================
          MODE A: BRANCHING DIALOGUE SCENARIO ENGINE
          ========================================================================= */}
      {activeMode === 'scenarios' && (
        <div className="scenarios-layout-grid">
          {/* Scenario Selector Ribbon */}
          <div className="scenario-selector-ribbon">
            <span className="ribbon-label">Escenarios Disponibles:</span>
            <div className="scenario-chips-row">
              {DIALOGUE_SCENARIOS.map((scen) => {
                const isSelected = scen.id === selectedScenarioId;
                return (
                  <button
                    key={scen.id}
                    className={`scenario-chip ${isSelected ? 'selected' : ''}`}
                    onClick={() => handleSelectScenario(scen)}
                  >
                    <span className="chip-emoji">{scen.coverImage}</span>
                    <div className="chip-details">
                      <span className="chip-title">{scen.title.split('·')[0].trim()}</span>
                      <span className="chip-meta">{scen.categoryLabel} · {scen.level}</span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Stage Grid: Chat Window + Side Tactical Dossier */}
          <div className="scenario-stage-columns">
            {/* Left Column: Interactive Chat Stage */}
            <div className="chat-stage-card">
              {/* Interlocutor Stage Card Header */}
              <div className="chat-character-banner" style={{ borderLeftColor: currentScenario.interlocutor.accentColor }}>
                <div className="character-avatar-badge" style={{ backgroundColor: `${currentScenario.interlocutor.accentColor}25`, borderColor: currentScenario.interlocutor.accentColor }}>
                  <span className="avatar-large">{currentScenario.interlocutor.avatarEmoji}</span>
                </div>
                <div className="character-meta-info">
                  <div className="char-name-row">
                    <h3 className="character-name">{currentScenario.interlocutor.name}</h3>
                    <span className="register-target-tag">{currentScenario.registerLabel}</span>
                  </div>
                  <p className="character-role-line">{currentScenario.interlocutor.role} ({currentScenario.interlocutor.roleEn})</p>
                  <span className="character-location-pin">📍 {currentScenario.location}</span>
                </div>

                <div className="chat-controls-top">
                  <button
                    className={`toggle-translation-btn ${showEnglishTranslation ? 'active' : ''}`}
                    onClick={() => setShowEnglishTranslation(!showEnglishTranslation)}
                    title="Alternar subtítulos en inglés"
                  >
                    {showEnglishTranslation ? '🇬🇧 Subtítulos ON' : '🇪🇸 Solo Español'}
                  </button>
                  <button
                    className="restart-scenario-btn"
                    onClick={() => initializeScenario(currentScenario)}
                    title="Reiniciar conversación"
                  >
                    🔄 Reiniciar
                  </button>
                </div>
              </div>

              {/* Chat Message Scrollable Feed */}
              <div className="chat-messages-viewport">
                {chatHistory.map((msg) => (
                  <div key={msg.id} className={`chat-bubble-row ${msg.isUser ? 'user-row' : 'interlocutor-row'}`}>
                    {!msg.isUser && (
                      <div className="bubble-avatar-tiny" style={{ backgroundColor: `${msg.accentColor}30` }}>
                        {msg.avatarEmoji}
                      </div>
                    )}
                    <div className={`chat-bubble-content ${msg.isUser ? 'user-bubble' : 'interlocutor-bubble'}`}>
                      <div className="bubble-speaker-tag">
                        <span>{msg.sender}</span>
                        {msg.mood && <span className="bubble-mood-tag">[{msg.mood}]</span>}
                        {msg.registerTag && <span className="bubble-reg-tag">{msg.registerTag}</span>}
                      </div>
                      <p className="bubble-spanish-text">{msg.spanish}</p>
                      {showEnglishTranslation && (
                        <p className="bubble-english-text">{msg.english}</p>
                      )}
                      <div className="bubble-action-footer">
                        <button
                          className={`audio-listen-inline-btn ${playingMsgId === msg.id ? 'playing' : ''}`}
                          onClick={() => handlePlayMessage(msg.id, msg.audioText)}
                          title="Escuchar locución nativa en audio"
                          style={playingMsgId === msg.id ? { color: '#34D399', borderColor: '#34D399' } : {}}
                        >
                          {playingMsgId === msg.id ? '🔊 Reproduciendo...' : '🔊 Escuchar'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Linguistic Pragmatic Feedback Card (if choice just made) */}
                {lastFeedback && !isScenarioComplete && (
                  <div className={`pragmatic-feedback-box ${lastFeedback.toneRating}`}>
                    <div className="feedback-badge-row">
                      <span className="feedback-eval-badge">
                        {lastFeedback.toneRating === 'optimal' ? '✅ EXCELENTE REGISTRO' : 
                         lastFeedback.toneRating === 'acceptable' ? '⚠️ ACEPTABLE CON MATICES' : 
                         lastFeedback.toneRating === 'excessive_formal' ? '🏛️ DEMASIADO RÍGIDO / FORMAL' : 
                         '❌ CHOQUE PRAGMÁTICO / INADECUADO'}
                      </span>
                      <span className="feedback-label">{lastFeedback.toneLabel}</span>
                    </div>
                    <p className="feedback-body-text">{lastFeedback.feedback}</p>
                  </div>
                )}

                {/* Terminal Outcome Scorecard Card */}
                {isScenarioComplete && currentNode.terminalOutcome && (
                  <div className={`scenario-outcome-card ${currentNode.terminalOutcome.success ? 'success' : 'failure'}`}>
                    <div className="outcome-icon-large">
                      {currentNode.terminalOutcome.success ? '🏆' : '⚠️'}
                    </div>
                    <h3 className="outcome-title">{currentNode.terminalOutcome.badge}</h3>
                    <p className="outcome-summary">{currentNode.terminalOutcome.summary}</p>
                    <div className="outcome-stats-bar">
                      <div className="stat-pill">
                        <span className="stat-label">Puntaje Pragmático</span>
                        <span className="stat-value">{score}%</span>
                      </div>
                      <div className="stat-pill">
                        <span className="stat-label">Intercambios Totales</span>
                        <span className="stat-value">{choicesMade.length} decisiones</span>
                      </div>
                    </div>
                    <div className="outcome-actions-row">
                      <button
                        className="btn-replay-scenario"
                        onClick={() => initializeScenario(currentScenario)}
                      >
                        🔄 Explorar Otras Ramas y Respuestas
                      </button>
                    </div>
                  </div>
                )}

                <div ref={chatBottomRef} />
              </div>

              {/* Interactive Branching Choices Tray */}
              {!isScenarioComplete && (
                <div className="interactive-choices-tray">
                  <div className="tray-instruction-header">
                    <span className="tray-tag">¿CÓMO RESPONDERÍAS? / YOUR TURN TO SPEAK:</span>
                    <span className="tray-hint">Elige la opción que mejor se ajuste al tono y objetivo comunicativo</span>
                  </div>
                  <div className="choices-cards-stack">
                    {currentChoices.map((choice) => (
                      <button
                        key={choice.id}
                        className="choice-option-card"
                        onClick={() => handleSelectChoice(choice)}
                      >
                        <div className="choice-register-ribbon">
                          <span className="reg-badge">{choice.register}</span>
                          <span className="tone-preview-badge">{choice.toneLabel}</span>
                        </div>
                        <p className="choice-spanish-phrase">"{choice.text}"</p>
                        <p className="choice-english-sub">{choice.textEn}</p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right Column: Tactical Dossier & Scenario Context */}
            <div className="scenario-dossier-column">
              {/* Dossier Card */}
              <div className="dossier-card">
                <h4 className="dossier-heading">📋 Dossier Situacional</h4>
                <p className="dossier-summary">{currentScenario.summary}</p>
                <div className="dossier-details-list">
                  <div className="dossier-item">
                    <span className="d-label">Objetivo Primario:</span>
                    <span className="d-val">Mantener el registro adecuado sin provocar malentendidos ni romper la inmersión.</span>
                  </div>
                  <div className="dossier-item">
                    <span className="d-label">Nivel CEFR:</span>
                    <span className="d-val">{currentScenario.level}</span>
                  </div>
                  <div className="dossier-item">
                    <span className="d-label">Registro Requerido:</span>
                    <span className="d-val">{currentScenario.registerLabel}</span>
                  </div>
                  <div className="dossier-item">
                    <span className="d-label">Personalidad del Interlocutor:</span>
                    <span className="d-val">{currentScenario.interlocutor.bio}</span>
                  </div>
                </div>
              </div>

              {/* Pragmatic Score & Health Meter */}
              <div className="pragmatic-score-card">
                <div className="score-top-row">
                  <span className="meter-label">Calibración Pragmática</span>
                  <span className="meter-number" style={{ color: score > 75 ? '#10B981' : score > 50 ? '#F59E0B' : '#EF4444' }}>
                    {score}%
                  </span>
                </div>
                <div className="meter-bar-track">
                  <div
                    className="meter-bar-fill"
                    style={{
                      width: `${score}%`,
                      backgroundColor: score > 75 ? '#10B981' : score > 50 ? '#F59E0B' : '#EF4444'
                    }}
                  />
                </div>
                <p className="meter-caption">
                  {score >= 90 ? 'Excelente sintonía cultural. Hablas como un hispanohablante nativo.' :
                   score >= 70 ? 'Buen registro comunicativo con pequeños desajustes de formalidad.' :
                   'Precaución: varias elecciones han sonado secas, rígidas o fuera de contexto.'}
                </p>
              </div>

              {/* Live Decision Trail */}
              <div className="decision-trail-card">
                <h4 className="trail-heading">🧭 Historial de Decisiones</h4>
                {choicesMade.length === 0 ? (
                  <p className="trail-empty-note">Aún no has tomado ninguna decisión en esta conversación.</p>
                ) : (
                  <div className="trail-items-flow">
                    {choicesMade.map((ch, idx) => (
                      <div key={idx} className="trail-step-item">
                        <span className="step-num">#{idx + 1}</span>
                        <div className="step-content">
                          <span className="step-phrase">"{ch.text.slice(0, 38)}..."</span>
                          <span className={`step-eval ${ch.toneRating}`}>{ch.toneLabel}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          MODE B: ROMANCE & DRAMA IDIOMS GLOSSARY (REQ-C02)
          ========================================================================= */}
      {activeMode === 'idioms' && (
        <div className="idioms-glossary-section">
          {/* Search & Filter Header */}
          <div className="idioms-filter-toolbar">
            <div className="idiom-search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="Buscar modismo, significado o frase de novela (ej: narices, vuelco, duro)..."
                value={idiomSearch}
                onChange={(e) => setIdiomSearch(e.target.value)}
                className="idiom-search-input"
              />
              {idiomSearch && (
                <button className="clear-search-btn" onClick={() => setIdiomSearch('')}>✕</button>
              )}
            </div>

            <div className="idiom-category-pills">
              {idiomCategories.map((cat) => (
                <button
                  key={cat}
                  className={`category-pill ${selectedIdiomCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedIdiomCategory(cat)}
                >
                  {cat === 'ALL' ? 'Todos los Modismos' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Idioms Responsive Grid */}
          <div className="idioms-cards-grid">
            {filteredIdioms.map((item) => {
              const isRevealed = !!revealedIdiomExamples[item.id];
              return (
                <div key={item.id} className="idiom-card">
                  <div className="idiom-card-header">
                    <span className="idiom-category-tag">{item.category}</span>
                    <span className="idiom-cefr-badge">{item.cefr}</span>
                  </div>

                  <div className="idiom-title-row">
                    <h3 className="idiom-main-text">{item.idiom}</h3>
                    <button
                      className={`idiom-audio-btn ${playingIdiomId === item.id ? 'playing' : ''}`}
                      onClick={() => handlePlayIdiom(item.id, item.idiom)}
                      title="Escuchar pronunciación del modismo"
                      style={playingIdiomId === item.id ? { color: '#34D399', borderColor: '#34D399' } : {}}
                    >
                      {playingIdiomId === item.id ? '⏳' : '🔊'}
                    </button>
                  </div>

                  <div className="idiom-translations">
                    <div className="trans-row">
                      <span className="trans-label">Literal:</span>
                      <span className="trans-val literal">"{item.literal}"</span>
                    </div>
                    <div className="trans-row">
                      <span className="trans-label">Significado Real:</span>
                      <span className="trans-val figurative">{item.meaning}</span>
                    </div>
                  </div>

                  {/* Novel Example Quote */}
                  <div className="idiom-novel-quote-box">
                    <div className="quote-top">
                      <span className="quote-label">📖 En la Novela (Culpa mía / Drama YA):</span>
                      <button
                        className={`quote-audio-trigger ${playingIdiomId === `${item.id}_quote` ? 'playing' : ''}`}
                        onClick={() => handlePlayIdiom(`${item.id}_quote`, item.novelExample)}
                        title="Escuchar frase completa"
                        style={playingIdiomId === `${item.id}_quote` ? { color: '#34D399', borderColor: '#34D399' } : {}}
                      >
                        {playingIdiomId === `${item.id}_quote` ? '🔊 Reproduciendo...' : '🔊 Escuchar frase'}
                      </button>
                    </div>
                    <p className="quote-spanish">{item.novelExample}</p>
                    {isRevealed ? (
                      <p className="quote-english">{item.novelExampleEn}</p>
                    ) : (
                      <button
                        className="btn-reveal-translation"
                        onClick={() => toggleIdiomExample(item.id)}
                      >
                        👁️ Mostrar traducción en inglés
                      </button>
                    )}
                  </div>

                  <div className="idiom-grammatical-note">
                    <strong>💡 Clave Lingüística:</strong> {item.breakdown}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
