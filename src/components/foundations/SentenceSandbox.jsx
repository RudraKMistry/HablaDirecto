import React, { useState } from 'react';
import { SENTENCE_GENESIS_BLOCKS } from '../../data/phoneticsData';
import { speakSpanish } from '../../services/speechService';

const PRESET_SENTENCES = [
  {
    tokens: ['Noah', 'no', 'escapó', 'de la mansión'],
    translation: 'Noah did not escape from the mansion',
    ruleNoteEn: 'Preverbal negation: "no" directly precedes the past tense verb "escapó".'
  },
  {
    tokens: ['¿', 'Nick', 'siente', 'el miedo', '?'],
    translation: 'Does Nick feel the fear?',
    ruleNoteEn: 'Inverted punctuation: opening "¿" and closing "?" wrap the interrogative clause.'
  },
  {
    tokens: ['(Yo)', 'no', 'siento', 'el miedo'],
    translation: 'I do not feel the fear (Implied subject)',
    ruleNoteEn: 'Pro-drop (Implied Subject): "siento" already means "I feel", so "Yo" is dropped.'
  },
  {
    tokens: ['Nick', 'miró', 'a los ojos'],
    translation: 'Nick looked in the eyes',
    ruleNoteEn: 'Simple SVO syntax: Subject + Preterite verb + Prepositional phrase.'
  }
];

export default function SentenceSandbox({ settings, speechLang, speechRate }) {
  const [constructedTokens, setConstructedTokens] = useState([]);
  const [activePresetIndex, setActivePresetIndex] = useState(0);

  const handleAddToken = (token) => {
    setConstructedTokens(prev => [...prev, token]);
  };

  const handleRemoveToken = (index) => {
    setConstructedTokens(prev => prev.filter((_, i) => i !== index));
  };

  const handleClear = () => {
    setConstructedTokens([]);
  };

  const handleLoadPreset = (index) => {
    setActivePresetIndex(index);
    const preset = PRESET_SENTENCES[index];
    if (preset) {
      setConstructedTokens(preset.tokens);
    }
  };

  const fullSentenceText = constructedTokens.join(' ').replace(/\s+([.,!?:;])/g, '$1');

  const handlePlay = () => {
    if (!fullSentenceText) return;
    speakSpanish(fullSentenceText, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: speechRate || settings?.speechRate || 0.92
    });
  };

  return (
    <div className="phonetics-stage-wrapper">
      <div className="stage-hero-headline">
        <span className="stage-eyebrow">Construction Lab · Sentence Genesis</span>
        <h2 className="stage-main-title">How Real Spanish Sentences Are Constructed</h2>
        <p className="stage-description">
          Learn the 3 architectural laws of Spanish sentences: <strong>Implied Subject (pro-drop)</strong>, <strong>Preverbal Negation ("no" directly precedes the verb)</strong>, and <strong>Mirror Punctuation (¿? and ¡!)</strong>.
        </p>
      </div>

      {/* 3 Core Rules Card */}
      <div className="genesis-rules-trio">
        <div className="genesis-rule-item">
          <span className="genesis-num">01</span>
          <div>
            <strong style={{ color: '#D4AF37' }}>Implied Subject (Pro-Drop):</strong> Spanish rarely uses pronouns like "Yo" (I) or "Tú" (you). The verb ending already reveals who is doing the action (e.g. <em>«Siento»</em> = I feel, <em>«Tienes»</em> = you have).
          </div>
        </div>
        <div className="genesis-rule-item">
          <span className="genesis-num">02</span>
          <div>
            <strong style={{ color: '#D4AF37' }}>Direct Negation:</strong> There are no auxiliary verbs like "do not". Simply place "no" right before the verb (e.g. <em>«No escapó»</em> = he/she did not escape).
          </div>
        </div>
        <div className="genesis-rule-item">
          <span className="genesis-num">03</span>
          <div>
            <strong style={{ color: '#D4AF37' }}>Inverted Punctuation:</strong> Questions and exclamations open with upside-down marks (<em>«¿»</em> and <em>«¡»</em>) so readers know to modulate their vocal pitch from the very first word.
          </div>
        </div>
      </div>

      {/* Preset Inspirations */}
      <div className="presets-selector-bar">
        <span className="presets-label">Novel Sentence Templates:</span>
        {PRESET_SENTENCES.map((p, idx) => (
          <button
            key={idx}
            type="button"
            className={`preset-pill-btn ${activePresetIndex === idx ? 'active' : ''}`}
            onClick={() => handleLoadPreset(idx)}
          >
            Model {idx + 1}
          </button>
        ))}
      </div>

      {/* Active Preset Explanatory Note */}
      {PRESET_SENTENCES[activePresetIndex] && (
        <div style={{ marginTop: '12px', padding: '12px 18px', background: 'rgba(212, 175, 55, 0.08)', border: '1px solid rgba(212, 175, 55, 0.25)', borderRadius: '8px', fontSize: '14px' }}>
          <div style={{ color: '#D4AF37', fontWeight: 700, fontSize: '1.05rem' }}>
            "{PRESET_SENTENCES[activePresetIndex].translation}"
          </div>
          <div className="text-en-sub" style={{ color: '#E2E8F0', marginTop: '4px', fontSize: '0.9rem' }}>
            {PRESET_SENTENCES[activePresetIndex].ruleNoteEn || PRESET_SENTENCES[activePresetIndex].ruleNote}
          </div>
        </div>
      )}

      {/* Assembly Canvas */}
      <div className="genesis-canvas-card">
        <div className="canvas-header">
          <span className="canvas-title">
            Syntactic Assembly Canvas
          </span>
          {constructedTokens.length > 0 && (
            <button type="button" className="canvas-clear-btn" onClick={handleClear}>
              Clear Canvas
            </button>
          )}
        </div>

        <div className="constructed-sentence-display">
          {constructedTokens.length === 0 ? (
            <div className="canvas-placeholder">
              Click words from the categories below to assemble your Spanish sentence...
            </div>
          ) : (
            <div className="tokens-rack">
              {constructedTokens.map((tok, i) => (
                <div key={i} className="active-token-chip" onClick={() => handleRemoveToken(i)} title="Click to remove">
                  <span>{tok}</span>
                  <span className="token-delete-x">×</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {constructedTokens.length > 0 && (
          <div className="canvas-playback-row">
            <div className="full-sentence-preview">"{fullSentenceText}"</div>
            <button type="button" className="btn-canvas-listen" onClick={handlePlay}>
              ▶ Listen to Assembled Sentence
            </button>
          </div>
        )}
      </div>

      {/* Block Palettes */}
      <div className="token-palettes-container">
        <div className="palette-group">
          <div className="palette-label">Subjects & Pronouns</div>
          <div className="palette-chips-row">
            {SENTENCE_GENESIS_BLOCKS.subjects.map(s => (
              <button key={s.word} type="button" className="palette-chip subject" onClick={() => handleAddToken(s.word)}>
                <span className="chip-word">{s.word}</span>
                <span className="chip-sub">({s.roleEn || s.role})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="palette-group">
          <div className="palette-label">Narrative Verbs</div>
          <div className="palette-chips-row">
            {SENTENCE_GENESIS_BLOCKS.verbs.map(v => (
              <button key={v.word} type="button" className="palette-chip verb" onClick={() => handleAddToken(v.word)}>
                <span className="chip-word">{v.word}</span>
                <span className="chip-sub">({v.roleEn || v.role})</span>
              </button>
            ))}
          </div>
        </div>

        <div className="palette-group">
          <div className="palette-label">Negation & Punctuation</div>
          <div className="palette-chips-row">
            {SENTENCE_GENESIS_BLOCKS.negations.map(n => (
              <button key={n.word} type="button" className="palette-chip negation" onClick={() => handleAddToken(n.word)}>
                <span className="chip-word">{n.word}</span>
                <span className="chip-sub">({n.roleEn || n.role})</span>
              </button>
            ))}
            {SENTENCE_GENESIS_BLOCKS.punctuation.map(p => (
              <button key={p} type="button" className="palette-chip punctuation" onClick={() => handleAddToken(p)}>
                <span className="chip-word">{p}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="palette-group">
          <div className="palette-label">Objects & Complements</div>
          <div className="palette-chips-row">
            {SENTENCE_GENESIS_BLOCKS.objects.map(o => (
              <button key={o.word} type="button" className="palette-chip object" onClick={() => handleAddToken(o.word)}>
                <span className="chip-word">{o.word}</span>
                <span className="chip-sub">({o.roleEn || o.role})</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
