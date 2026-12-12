import React, { useState } from 'react';
import { SINALEFA_DRILLS } from '../../data/phoneticsData';
import { speakSpanish } from '../../services/speechService';

export default function SinalefaStage({ settings, speechLang, speechRate = 0.92 }) {
  const [selectedDrill, setSelectedDrill] = useState(SINALEFA_DRILLS[0]);

  const handlePlaySlow = (phrase) => {
    speakSpanish(phrase, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: Math.max(0.65, (speechRate || settings?.speechRate || 0.92) * 0.9)
    });
  };

  const handlePlayNatural = (phrase) => {
    speakSpanish(phrase, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || speechLang,
      rate: Math.min(1.2, (speechRate || settings?.speechRate || 0.92) * 1.15)
    });
  };

  return (
    <div className="phonetics-stage-wrapper">
      <div className="stage-hero-headline">
        <span className="stage-eyebrow">Stage 07 · Connected Speech & Sinalefa</span>
        <h2 className="stage-main-title">Boundary Vowel Fusion in Real-World Spanish</h2>
        <p className="stage-description">
          Why does spoken Spanish seem "too fast" to beginners? Because whenever a word ends in a vowel and the next word begins with a vowel, Spanish <strong>strictly forbids glottal stops</strong> and seamlessly welds both vowels into a single continuous vocal pulse (Sinalefa).
        </p>
      </div>

      {/* Concept Visualizer */}
      <div className="sinalefa-anatomy-card">
        <div className="anatomy-headline">
          Acoustic Mechanics: Seamless Vowel Linking
        </div>
        <div className="anatomy-flow">
          <div className="flow-step">
            <span className="flow-word">d<strong style={{ color: 'var(--color-gold-bright)' }}>e</strong></span>
            <span className="flow-sub">ends in vowel</span>
          </div>
          <span className="flow-operator">+</span>
          <div className="flow-step">
            <span className="flow-word"><strong style={{ color: 'var(--color-gold-bright)' }}>a</strong>cuerdo</span>
            <span className="flow-sub">starts with vowel</span>
          </div>
          <span className="flow-operator">➔</span>
          <div className="flow-result">
            <span className="flow-fusion">[ d j a · c u e r · d o ]</span>
            <span className="flow-sub">instant fusion into 1 fluid syllable</span>
          </div>
        </div>
      </div>

      {/* Interactive Sinalefa Drill Cards */}
      <div className="sinalefa-drills-grid">
        {SINALEFA_DRILLS.map((d, idx) => {
          const isSelected = selectedDrill.phrase === d.phrase;
          return (
            <div 
              key={idx} 
              className={`sinalefa-card ${isSelected ? 'active' : ''}`} 
              onClick={() => setSelectedDrill(d)}
            >
              <div className="sinalefa-top">
                <span className="sinalefa-phrase">"{d.phrase}"</span>
                <span className="sinalefa-phonetic">{d.phonetic}</span>
              </div>
              <div className="sinalefa-meaning">
                Meaning: {d.meaning}
              </div>
              <div className="text-en-sub" style={{ marginTop: '6px', color: '#E2E8F0' }}>
                {d.explanationEn || d.explanation}
              </div>

              <div className="sinalefa-audio-dual-row">
                <button
                  type="button"
                  className="btn-dual-slow"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlaySlow(d.phrase);
                  }}
                >
                  🐢 Slow Articulation (0.72x)
                </button>

                <button
                  type="button"
                  className="btn-dual-natural"
                  onClick={(e) => {
                    e.stopPropagation();
                    handlePlayNatural(d.phrase);
                  }}
                >
                  ⚡ Native Sinalefa (1.05x)
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
