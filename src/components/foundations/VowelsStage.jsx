import React, { useState } from 'react';
import { PURE_VOWELS } from '../../data/phoneticsData';
import { speakSpanish } from '../../services/speechService';

export default function VowelsStage({ settings, speechLang, speechRate }) {
  const [selectedVowel, setSelectedVowel] = useState(PURE_VOWELS[0]);
  const [activeAudioKey, setActiveAudioKey] = useState(null);

  const handlePlay = (text, key) => {
    setActiveAudioKey(key);
    speakSpanish(text, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: speechRate || settings?.speechRate || 1.0,
      onEnd: () => setActiveAudioKey(null),
      onError: () => setActiveAudioKey(null)
    });
  };

  return (
    <div className="phonetics-stage-wrapper">
      <div className="stage-hero-headline">
        <span className="stage-eyebrow">Stage 01 · The Architecture of the 5 Pure Vowels</span>
        <h2 className="stage-main-title">The Five Pure Invariable Vowels</h2>
        <p className="stage-description">
          Unlike English, where vowels morph towards the ambiguous "schwa" (/ə/) or glide into accidental diphthongs, Spanish vowels are <strong>100% pure, tense, and invariable</strong>. From the beginning to the end of the syllable, your mouth shape must remain completely frozen.
        </p>
      </div>

      {/* 5 Vowel Selector Grid */}
      <div className="vowels-selector-grid">
        {PURE_VOWELS.map((v) => {
          const isSelected = selectedVowel.letter === v.letter;
          return (
            <div
              key={v.letter}
              role="button"
              tabIndex={0}
              className={`vowel-card-btn ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedVowel(v)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  setSelectedVowel(v);
                }
              }}
            >
              <div className="vowel-letter">{v.letter}</div>
              <div className="vowel-ipa">{v.ipa}</div>
              <div className="vowel-name">Name: "{v.name}"</div>
              <button
                type="button"
                className={`vowel-quick-audio ${activeAudioKey === `vowel-${v.letter}` ? 'playing' : ''}`}
                onClick={(e) => {
                  e.stopPropagation();
                  handlePlay(v.letter, `vowel-${v.letter}`);
                }}
                title={`Listen to vowel sound for ${v.letter}`}
              >
                ▶
              </button>
            </div>
          );
        })}
      </div>

      {/* Selected Vowel Deep Dive Panel */}
      <div className="vowel-detail-panel">
        <div className="detail-topline">
          <div className="detail-title-group">
            <span className="vowel-big-display">{selectedVowel.letter}</span>
            <div>
              <h3 className="vowel-name-heading">Vowel "{selectedVowel.letter}" · Name: "{selectedVowel.name}" ({selectedVowel.ipa})</h3>
              <div className="vowel-sample-badge">
                Sample Word: <strong>{selectedVowel.sampleWord}</strong> ({selectedVowel.meaning})
              </div>
            </div>
          </div>
          <button
            className="btn-play-hero"
            onClick={() => handlePlay(selectedVowel.sampleWord, 'hero-sample')}
          >
            ▶ Listen to "{selectedVowel.sampleWord}"
          </button>
        </div>

        <div className="vowel-mechanics-grid">
          <div className="mechanic-card mouth-card">
            <div className="mechanic-header">
              Mouth & Tongue Mechanics
            </div>
            <p className="mechanic-text-en">{selectedVowel.mouthEn || selectedVowel.mouth}</p>
          </div>

          <div className="mechanic-card trap-card">
            <div className="mechanic-header">
              English Speaker Trap (Avoid This)
            </div>
            <p className="mechanic-text-en">{selectedVowel.trapEn || selectedVowel.trap}</p>
          </div>
        </div>

        {/* Minimal Pairs Ear Training */}
        <div className="minimal-pairs-section">
          <div className="minimal-pairs-title">
            Ear Training: Novel Minimal Pairs
          </div>
          <div className="minimal-pairs-grid">
            {selectedVowel.minimalPairs.map((pair, idx) => (
              <div key={idx} className="pair-card">
                <div className="pair-info">
                  <span className="pair-word">{pair.es}</span>
                  <span className="pair-translation">({pair.en})</span>
                </div>
                <span className="text-en-sub">{pair.noteEn || pair.note}</span>
                <button
                  className="pair-play-btn"
                  onClick={() => handlePlay(pair.es, `pair-${pair.es}`)}
                >
                  ▶ Listen
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
