import React, { useState } from 'react';
import { ALPHABET_SOUNDBOARD } from '../../data/phoneticsData';
import { speakSpanish } from '../../services/speechService';

export default function SoundboardStage({ settings, speechLang, speechRate }) {
  const [filterLetter, setFilterLetter] = useState('');
  const [selectedLetter, setSelectedLetter] = useState(ALPHABET_SOUNDBOARD[0]);
  const [activeAudio, setActiveAudio] = useState(null);

  const filtered = ALPHABET_SOUNDBOARD.filter(item => 
    item.letter.toLowerCase().includes(filterLetter.toLowerCase()) ||
    item.name.toLowerCase().includes(filterLetter.toLowerCase()) ||
    item.sample.toLowerCase().includes(filterLetter.toLowerCase())
  );

  const handlePlayLetter = (item) => {
    setActiveAudio(item.letter);
    speakSpanish(`${item.name}. ${item.sample}.`, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: speechRate || settings?.speechRate || 1.0,
      onEnd: () => setActiveAudio(null),
      onError: () => setActiveAudio(null)
    });
  };

  return (
    <div className="phonetics-stage-wrapper">
      <div className="stage-hero-headline">
        <span className="stage-eyebrow">Stage 03 · The Complete Alphabet (27 Letters)</span>
        <h2 className="stage-main-title">Official Alphabet Phonetic Soundboard</h2>
        <p className="stage-description">
          The Spanish alphabet recognized by the Royal Spanish Academy (RAE) consists of 27 official letters (including the <strong>Ñ</strong>). Discover their official names, International Phonetic Alphabet (IPA) symbols, and crisp aspiration-free dental articulations.
        </p>
      </div>

      {/* Dental Spotlight Notice */}
      <div className="soundboard-spotlight-banner">
        <span className="spotlight-icon">⚡</span>
        <div>
          <strong style={{ color: '#D4AF37' }}>Critical Dental Articulation Rule (D & T):</strong> In English, "d" and "t" puff out air (aspiration) and hit the roof of the mouth. In Spanish, the tongue tip touches directly against the <em>back of the upper front teeth</em> with zero air burst.
        </div>
      </div>

      {/* Filter and Stats */}
      <div className="soundboard-search-bar">
        <input
          type="text"
          placeholder="Search letter, name, or sample word..."
          value={filterLetter}
          onChange={(e) => setFilterLetter(e.target.value)}
          className="soundboard-filter-input"
        />
        <div className="soundboard-count">27 Official Letters</div>
      </div>

      {/* Alphabet Grid */}
      <div className="soundboard-grid">
        {filtered.map((item) => {
          const isSelected = selectedLetter.letter === item.letter;
          const isPlaying = activeAudio === item.letter;
          return (
            <div
              key={item.letter}
              className={`letter-tile ${isSelected ? 'active' : ''} ${isPlaying ? 'playing' : ''}`}
              onClick={() => setSelectedLetter(item)}
            >
              <div className="tile-top">
                <span className="tile-letter">{item.letter}</span>
                <span className="tile-ipa">{item.ipa}</span>
              </div>
              <div className="tile-name">"{item.name}"</div>
              <div className="tile-sample">ex: <strong>{item.sample}</strong></div>
              <button
                type="button"
                className="tile-play-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  setSelectedLetter(item);
                  handlePlayLetter(item);
                }}
                title={`Listen to letter ${item.letter}`}
              >
                ▶
              </button>
            </div>
          );
        })}
      </div>

      {/* Letter Inspector Box */}
      {selectedLetter && (
        <div className="letter-inspector-card">
          <div className="inspector-left">
            <span className="inspector-big-letter">{selectedLetter.letter}</span>
            <div>
              <div className="inspector-title">
                Letter "{selectedLetter.letter}" — Official Name: "{selectedLetter.name}"
              </div>
              <div className="inspector-ipa">
                IPA: {selectedLetter.ipa} · Sample Word: <strong>{selectedLetter.sample}</strong> ({selectedLetter.meaning})
              </div>
              <div className="text-en-sub" style={{ marginTop: '6px', color: '#E2E8F0' }}>
                {selectedLetter.descEn || selectedLetter.desc}
              </div>
            </div>
          </div>
          <button
            type="button"
            className="inspector-play-btn"
            onClick={() => handlePlayLetter(selectedLetter)}
          >
            ▶ Listen to Letter & Word
          </button>
        </div>
      )}
    </div>
  );
}
