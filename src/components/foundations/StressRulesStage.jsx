import React, { useState } from 'react';
import { STRESS_RULES } from '../../data/phoneticsData';
import { speakSpanish } from '../../services/speechService';

export default function StressRulesStage({ settings, speechLang, speechRate }) {
  const [activeRuleType, setActiveRuleType] = useState('Agudas');

  const currentRule = STRESS_RULES.find(r => r.type === activeRuleType) || STRESS_RULES[0];

  const handlePlay = (word) => {
    speakSpanish(word, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: speechRate || settings?.speechRate || 0.88
    });
  };

  return (
    <div className="phonetics-stage-wrapper">
      <div className="stage-hero-headline">
        <span className="stage-eyebrow">Stage 06 · The Mathematical Logic of the Accent Mark</span>
        <h2 className="stage-main-title">The Three Invariable Rules of Stress & Accent Marks</h2>
        <p className="stage-description">
          The Spanish accent mark (the orthographic tilde <strong>´</strong>) is not decorative. It is an exact mathematical formula that tells you with 100% accuracy where to elevate your voice when reading. There are only three categories.
        </p>
      </div>

      {/* Triad Selector Tabs */}
      <div className="stress-triad-tabs">
        {STRESS_RULES.map((r) => (
          <button
            key={r.type}
            type="button"
            className={`stress-tab-btn ${activeRuleType === r.type ? 'active' : ''}`}
            onClick={() => setActiveRuleType(r.type)}
          >
            <div className="stress-tab-name">{r.type}</div>
            <div className="stress-tab-pos">
              {r.positionEn || r.position}
            </div>
          </button>
        ))}
      </div>

      {/* Selected Stress Rule Deep Dive */}
      <div className="stress-detail-card">
        <div className="stress-card-header">
          <div>
            <span className="stress-type-tag">
              CATEGORY: {currentRule.type.toUpperCase()}
            </span>
            <h3 className="stress-title">
              Voice stress falls on the {currentRule.positionEn || currentRule.position}
            </h3>
          </div>
          <div className="stress-golden-formula">
            <div>RULE FORMULA: <strong>{currentRule.ruleEn || currentRule.rule}</strong></div>
          </div>
        </div>

        <div className="stress-story-context">
          <span className="context-label">In Novel Context:</span> {currentRule.storyContextEn || currentRule.storyContext}
        </div>

        {/* Word Showcase Grid */}
        <div className="stress-examples-split">
          {currentRule.withoutTilde.length > 0 && (
            <div className="stress-group-box">
              <div className="group-box-header natural">
                <span>NATURAL WORDS (NO ACCENT MARK NEEDED)</span>
                <span className="header-hint">Follows the default rule</span>
              </div>
              <div className="stress-words-grid">
                {currentRule.withoutTilde.map((w) => (
                  <button
                    key={w}
                    type="button"
                    className="stress-word-btn"
                    onClick={() => handlePlay(w)}
                    title={`Listen to ${w}`}
                  >
                    <span>{w}</span>
                    <span className="btn-audio-mini">▶</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="stress-group-box">
            <div className="group-box-header accented">
              <span>ACCENTED EXCEPTIONS (WRITTEN TILDE REQUIRED)</span>
              <span className="header-hint">Breaks the default expectation</span>
            </div>
            <div className="stress-words-grid">
              {currentRule.withTilde.map((w) => (
                <button
                  key={w}
                  type="button"
                  className="stress-word-btn has-tilde"
                  onClick={() => handlePlay(w)}
                  title={`Listen to ${w}`}
                >
                  <span>{w}</span>
                  <span className="btn-audio-mini">▶</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
