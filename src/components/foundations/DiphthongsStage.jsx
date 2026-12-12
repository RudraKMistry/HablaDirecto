import React, { useState } from 'react';
import { DIPHTHONGS_AND_HIATUS } from '../../data/phoneticsData';
import { speakSpanish } from '../../services/speechService';

export default function DiphthongsStage({ settings, speechLang, speechRate }) {
  const [activeTab, setActiveTab] = useState('diphthongs'); // 'diphthongs' | 'hiatus'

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
        <span className="stage-eyebrow">Stage 02 · Syllabic Union & Fracture</span>
        <h2 className="stage-main-title">Diphthongs and the Hiatus-Breaking Accent Mark</h2>
        <p className="stage-description">
          Spanish classifies its five vowels into two rigid groups: <strong>Strong Vowels (A, E, O)</strong> and <strong>Weak Vowels (I, U)</strong>. When weak and strong vowels meet, they fuse into a smooth single-syllable diphthong—unless an accent mark strikes the weak vowel, shattering it into two distinct syllables (a hiatus).
        </p>
      </div>

      {/* Castes Indicator Bar */}
      <div className="vowel-castes-bar">
        <div className="caste-group strong-caste">
          <span className="caste-badge">STRONG VOWELS (OPEN)</span>
          <div className="caste-letters">
            <span>A</span>
            <span>E</span>
            <span>O</span>
          </div>
          <span className="caste-rule">
            They never merge together; two strong vowels ALWAYS split into two separate syllables.
          </span>
        </div>

        <div className="caste-group weak-caste">
          <span className="caste-badge">WEAK VOWELS (CLOSED)</span>
          <div className="caste-letters">
            <span>I</span>
            <span>U</span>
          </div>
          <span className="caste-rule">
            They easily glide with strong vowels to form a single syllable (Diphthong).
          </span>
        </div>
      </div>

      {/* Mode Sub-nav */}
      <div className="stage-subnav-row">
        <button
          type="button"
          className={`subnav-pill ${activeTab === 'diphthongs' ? 'active' : ''}`}
          onClick={() => setActiveTab('diphthongs')}
        >
          01. The 9 Core Diphthongs
        </button>
        <button
          type="button"
          className={`subnav-pill ${activeTab === 'hiatus' ? 'active' : ''}`}
          onClick={() => setActiveTab('hiatus')}
        >
          02. Hiatus & Syllable-Breaking Accent Marks
        </button>
      </div>

      {activeTab === 'diphthongs' ? (
        <div className="diphthongs-grid">
          {DIPHTHONGS_AND_HIATUS.diphthongs.map((d, idx) => (
            <div key={idx} className="diphthong-card">
              <div className="diphthong-top">
                <span className="diphthong-combo">{d.combo}</span>
                <span className="diphthong-ipa">{d.ipa}</span>
              </div>
              <div className="diphthong-type">{d.typeEn || d.type}</div>
              <div className="text-en-sub" style={{ marginTop: '4px', marginBottom: '8px', color: '#E2E8F0' }}>
                {d.descEn || d.desc}
              </div>
              <div className="diphthong-sample-row">
                <span className="diphthong-sample-text">
                  Examples: <strong>{d.sample}</strong>
                </span>
                <button
                  type="button"
                  className="diphthong-audio-btn"
                  onClick={() => handlePlay(d.sample.split(',')[0].trim())}
                  title="Listen to pronunciation"
                >
                  ▶
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="hiatus-container">
          {DIPHTHONGS_AND_HIATUS.hiatus.map((h, idx) => (
            <div key={idx} className="hiatus-rule-block">
              <div className="hiatus-rule-header">
                <span className="hiatus-rule-tag">RULE {idx + 1}</span>
                <h3 className="hiatus-rule-title">
                  {h.ruleEn || h.rule}
                </h3>
              </div>
              <p className="text-en-sub" style={{ paddingLeft: '8px', borderLeft: '2px solid rgba(212,175,55,0.3)', marginBottom: '16px', color: '#E2E8F0' }}>
                {h.explanationEn || h.explanation}
              </p>

              <div className="hiatus-examples-grid">
                {h.examples.map((ex, exIdx) => (
                  <div key={exIdx} className="hiatus-card">
                    <div className="hiatus-word-big">{ex.word}</div>
                    <div className="hiatus-syllables">{ex.syllables}</div>
                    <div className="text-en-sub">{ex.noteEn || ex.note}</div>
                    <button
                      type="button"
                      className="btn-hiatus-audio"
                      onClick={() => handlePlay(ex.word)}
                    >
                      ▶ Listen to Pronunciation
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
