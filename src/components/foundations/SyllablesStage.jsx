import React, { useState } from 'react';
import { speakSpanish } from '../../services/speechService';

const SAMPLE_WORDS = [
  { word: 'helado', syllables: ['he', 'la', 'do'], stressIdx: 1, noteEn: 'Regular llana: 3 open CV-CV-CV syllables (he-la-do)' },
  { word: 'escapar', syllables: ['es', 'ca', 'par'], stressIdx: 2, noteEn: 'Aguda: stress falls on the last syllable (es-ca-par)' },
  { word: 'construcción', syllables: ['cons', 'truc', 'ción'], stressIdx: 2, noteEn: 'Final diphthong with accent mark on O (cons-truc-ción)' },
  { word: 'lágrimas', syllables: ['lá', 'gri', 'mas'], stressIdx: 0, noteEn: 'Esdrújula: accent mark on third-to-last syllable (lá-gri-mas)' },
  { word: 'silencio', syllables: ['si', 'len', 'cio'], stressIdx: 1, noteEn: 'Final "io" diphthong in a single syllable (si-len-cio)' },
  { word: 'corazón', syllables: ['co', 'ra', 'zón'], stressIdx: 2, noteEn: 'Aguda ending in N: mandatory accent mark (co-ra-zón)' }
];

export default function SyllablesStage({ settings, speechLang, speechRate }) {
  const [selectedWord, setSelectedWord] = useState(SAMPLE_WORDS[0]);

  const handlePlay = (word) => {
    speakSpanish(word, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: speechRate || settings?.speechRate || 0.85
    });
  };

  const handlePlaySyllable = (syl) => {
    speakSpanish(syl, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: 0.75
    });
  };

  return (
    <div className="phonetics-stage-wrapper">
      <div className="stage-hero-headline">
        <span className="stage-eyebrow">Stage 05 · Syllabic Cadence & Metronomic Rhythm</span>
        <h2 className="stage-main-title">The Staccato Rhythm of the Open Syllable</h2>
        <p className="stage-description">
          Unlike English (where rhythm depends on variable timing between accents), Spanish is <strong>syllable-timed</strong>: each syllable receives approximately the same duration of time, like the steady beats of a metronome.
        </p>
      </div>

      {/* Cadence Comparator Banner */}
      <div className="cadence-comparator-card">
        <div className="cadence-col">
          <span className="cadence-tag tag-english">
            ENGLISH: STRESS-TIMED (ACCENTUAL)
          </span>
          <p className="text-en-sub" style={{ marginTop: '8px', color: '#E2E8F0' }}>
            Unstressed syllables compress and get swallowed into a lazy blur (e.g., "comfortable" becomes "com-f't-ble", "interesting" becomes "in-t'rest-ing").
          </p>
        </div>
        <div className="cadence-vs">VS</div>
        <div className="cadence-col">
          <span className="cadence-tag tag-spanish">
            SPANISH: SYLLABLE-TIMED (METRONOME)
          </span>
          <p className="text-en-sub" style={{ marginTop: '8px', color: '#E2E8F0' }}>
            Every single syllable is pronounced with mathematical clarity and even time (e.g., "có-mo-do", "in-te-re-san-te").
          </p>
        </div>
      </div>

      {/* Syllable Playground */}
      <div className="syllable-playground">
        <div className="playground-headline">
          Novel Model Words: Explore Syllable Structure
        </div>

        <div className="sample-words-pill-row">
          {SAMPLE_WORDS.map((item) => (
            <button
              key={item.word}
              type="button"
              className={`sample-word-pill ${selectedWord.word === item.word ? 'active' : ''}`}
              onClick={() => setSelectedWord(item)}
            >
              {item.word}
            </button>
          ))}
        </div>

        {/* Syllables Visualization Deck */}
        <div className="syllable-deck-display">
          <div className="syllables-blocks-row">
            {selectedWord.syllables.map((syl, idx) => {
              const isTonic = idx === selectedWord.stressIdx;
              return (
                <div
                  key={idx}
                  className={`syllable-block ${isTonic ? 'tonic-stress' : 'atonic'}`}
                  onClick={() => handlePlaySyllable(syl)}
                  title={`Click to listen to syllable: "${syl}"`}
                >
                  <span className="syllable-text">{syl}</span>
                  <span className="syllable-indicator">
                    {isTonic ? 'STRESSED (TÓNICA)' : `Syllable ${idx + 1}`}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="syllable-deck-meta">
            <span className="text-en-sub" style={{ fontSize: '0.95rem', color: '#D4AF37' }}>
              {selectedWord.noteEn}
            </span>
            <button
              type="button"
              className="btn-deck-audio"
              onClick={() => handlePlay(selectedWord.word)}
            >
              ▶ Listen to Full Word: "{selectedWord.word}"
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
