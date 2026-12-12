import React, { useState } from 'react';
import { CHAMELEON_RULES } from '../../data/phoneticsData';
import { speakSpanish } from '../../services/speechService';

export default function ChameleonStage({ settings, speechLang, speechRate }) {
  const [activeGroupId, setActiveGroupId] = useState(CHAMELEON_RULES[0].id);

  const activeGroup = CHAMELEON_RULES.find(g => g.id === activeGroupId) || CHAMELEON_RULES[0];

  const handlePlay = (word) => {
    speakSpanish(word, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: speechRate || settings?.speechRate || 1.0
    });
  };

  return (
    <div className="phonetics-stage-wrapper">
      <div className="stage-hero-headline">
        <span className="stage-eyebrow">Stage 04 · Chameleon Consonants</span>
        <h2 className="stage-main-title">The Four Spelling Traps of Spanish Phonetics</h2>
        <p className="stage-description">
          Spanish is 95% phonetic, except in four critical zones where consonants change sounds depending on the following vowel. Master these four families to read any novel passage without hesitation.
        </p>
      </div>

      {/* Group Selector Pills */}
      <div className="chameleon-nav-pills">
        {CHAMELEON_RULES.map((g) => (
          <button
            key={g.id}
            type="button"
            className={`chameleon-pill-btn ${activeGroupId === g.id ? 'active' : ''}`}
            onClick={() => setActiveGroupId(g.id)}
          >
            {g.titleEn || g.title}
          </button>
        ))}
      </div>

      {/* Active Chameleon Group Presentation */}
      <div className="chameleon-active-panel">
        <div className="chameleon-panel-topline">
          <h3>
            {activeGroup.titleEn || activeGroup.title}
          </h3>
          <p className="text-en-sub" style={{ marginTop: '6px', color: '#E2E8F0', fontSize: '0.98rem' }}>
            {activeGroup.summaryEn || activeGroup.summary}
          </p>
        </div>

        {/* Rules Cards */}
        <div className="chameleon-rules-grid">
          {activeGroup.rules.map((rule, idx) => (
            <div key={idx} className="chameleon-rule-card">
              <div className="chameleon-sound-header">
                {rule.soundEn || rule.sound}
              </div>
              <div className="chameleon-combos">
                Pattern: <strong>{rule.combinations}</strong>
              </div>
              <div className="chameleon-examples">
                Examples:{' '}
                {rule.examples.map((ex, exI) => (
                  <button
                    key={exI}
                    type="button"
                    className="chameleon-word-tag"
                    onClick={() => handlePlay(ex.split('(')[0].trim())}
                    title={`Listen to ${ex}`}
                  >
                    {ex} ▶
                  </button>
                ))}
              </div>
              <div className="chameleon-spelling-trap">
                <span className="trap-alert-tag">SPELLING TRAP:</span>
                <div className="text-en-sub" style={{ marginTop: '6px', color: '#E2E8F0' }}>
                  {rule.spellingTrapEn || rule.spellingTrap}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Interactive Syllable Matrix */}
        <div className="chameleon-matrix-box">
          <div className="matrix-title">
            Rapid-Fire Acoustic Matrix: Click to hear phonetic contrasts
          </div>
          <div className="matrix-buttons-grid">
            {activeGroup.interactiveMatrix.map((item, idx) => (
              <button
                key={idx}
                type="button"
                className="matrix-tile-btn"
                onClick={() => handlePlay(item.sample || item.combo)}
              >
                <div className="matrix-combo">{item.combo}</div>
                <div className="matrix-ipa">{item.ipa}</div>
                <div className="matrix-sample">"{item.sample}"</div>
                {item.meaning && <div className="matrix-meaning">{item.meaning}</div>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
