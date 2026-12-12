import React, { useState } from 'react';
import { speakSpanish, stopSpeech, playAudioFile } from '../../services/speechService';

const PRESET_TESTS = [
  {
    label: '🎙️ Montserrat / El fantasma (T1)',
    dialect: 'es-ES',
    text: 'Capítulo uno: El fantasma de la ópera — Narración real humana.',
    audioUrl: '/audio/real_humans/montserrat_real_female.mp3',
    desc: 'Voz 100% Humana Femenina · Calidez acústica y respiraciones naturales'
  },
  {
    label: '🎙️ Víctor / La isla (T1)',
    dialect: 'es-ES',
    text: 'La isla del tesoro — Narración real humana de aventuras.',
    audioUrl: '/audio/real_humans/victor_sample.mp3',
    desc: 'Voz 100% Humana Masculina · Resonancia profunda y cadencia pausada'
  },
  {
    label: '🎙️ Montse / Cumbres (T2)',
    dialect: 'es-ES',
    text: 'Cumbres Borrascosas — Narración íntima de novela gótica romántica.',
    audioUrl: '/audio/real_humans/montse_cumbres_borrascosas.mp3',
    desc: 'Voz 100% Humana Femenina · Inflexiones románticas suaves'
  },
  {
    label: '🎙️ Víctor / Orgullo (T2)',
    dialect: 'es-ES',
    text: 'Orgullo y prejuicio — Cadencia contemplativa clásica de novela.',
    audioUrl: '/audio/real_humans/victor_orgullo.mp3',
    desc: 'Voz 100% Humana Masculina · Barítono clásico y elegante'
  },
  {
    label: '🇲🇽 Noah / Dalia (LatAm)',
    dialect: 'es-MX',
    text: 'Desde la ventanilla del coche veo la inmensidad del océano.',
    audioUrl: '/audio/voice_comparison/latam_dalia_slow.mp3',
    desc: 'Latinoamericano Neutro (0.85x) — Seseo limpio sin ceceo'
  },
  {
    label: '🇲🇽 Nick / Jorge (LatAm)',
    dialect: 'es-MX',
    text: '¿De verdad crees que puedes escapar de lo que sientes, Noah?',
    audioUrl: '/audio/voice_comparison/latam_jorge_slow.mp3',
    desc: 'Latinoamericano Neutro (0.85x) — Articulación nítida'
  },
  {
    label: '🇪🇸 Noah / Elvira (España)',
    dialect: 'es-ES',
    text: 'Desde la ventanilla del coche veo la inmensidad del océano.',
    audioUrl: '/audio/voice_comparison/castilian_elvira_slow.mp3',
    desc: 'Castellano (España) — Fonética europea con distinción'
  },
  {
    label: '🇪🇸 Nick / Álvaro (España)',
    dialect: 'es-ES',
    text: '¿De verdad crees que puedes escapar de lo que sientes, Noah?',
    audioUrl: '/audio/voice_comparison/castilian_alvaro_slow.mp3',
    desc: 'Castellano (España) — Voz madrileña intensa'
  }
];

export default function AudioController({ _voices, settings, onUpdateSetting }) {
  const [isOpen, setIsOpen] = useState(false);
  const currentLang = settings.speechLang || 'es-MX';
  const isLatamActive = currentLang.startsWith('es-MX') || currentLang.startsWith('es-US');

  const [testText, setTestText] = useState('Desde la ventanilla del coche veo la inmensidad del océano.');
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackCount, setPlaybackCount] = useState(0);

  const handlePlay = (rateOverride) => {
    setIsPlaying(true);
    speakSpanish(testText, {
      voiceId: settings?.voiceId,
      lang: currentLang,
      rate: rateOverride || settings.speechRate || 0.88,
      onEnd: () => {
        setIsPlaying(false);
        setPlaybackCount(prev => prev + 1);
      },
      onError: () => setIsPlaying(false)
    });
  };

  const handleDirectSamplePlay = (sampleUrl, sampleText) => {
    stopSpeech();
    setIsPlaying(true);
    setTestText(sampleText);
    playAudioFile(sampleUrl, {
      rate: 1.0,
      onEnd: () => {
        setIsPlaying(false);
        setPlaybackCount(prev => prev + 1);
      },
      onError: () => setIsPlaying(false)
    });
  };

  const isMale = settings.voiceGender === 'male' || settings.voiceId === 'jorge' || settings.voiceId === 'alvaro' || settings.voiceId === 'victor' || settings.voiceId === 'victor_romance';
  const isRealHuman = settings.voiceId === 'victor' || settings.voiceId === 'montserrat' || settings.voiceId === 'victor_romance' || settings.voiceId === 'montserrat_romance';
  const currentVoiceName = settings.voiceId === 'victor' ? '🎙️ Víctor Villarraza (T1 · Male)'
    : settings.voiceId === 'montserrat' ? '🎙️ Montserrat González (T1 · Female)'
    : settings.voiceId === 'victor_romance' ? '🎙️ Víctor Romance (T2 · Male)'
    : settings.voiceId === 'montserrat_romance' ? '🎙️ Montserrat Romance (T2 · Female)'
    : settings.voiceId === 'jorge' ? '🇲🇽 Jorge (LatAm · Male)'
    : settings.voiceId === 'alvaro' ? '🇪🇸 Álvaro (España · Male)'
    : settings.voiceId === 'elvira' ? '🇪🇸 Elvira (España · Female)'
    : settings.voiceId === 'dalia' ? '🇲🇽 Dalia (LatAm · Female)'
    : isLatamActive ? (isMale ? '🇲🇽 Jorge (LatAm · Male)' : '🇲🇽 Dalia (LatAm · Female)')
    : (isMale ? '🇪🇸 Álvaro (España · Male)' : '🇪🇸 Elvira (España · Female)');

  return (
    <div className={`audio-harness-panel ${isOpen ? 'expanded' : 'docked'}`}>
      {/* Dock Bar / Collapsed Header */}
      <div className="dock-bar-row">
        <div className="dock-bar-info" onClick={() => setIsOpen(!isOpen)} style={{ cursor: 'pointer' }}>
          <span className="dock-badge-icon">🎧</span>
          <span className="dock-badge-title">
            {isRealHuman ? 'ACTOR HUMANO: ' : 'VOZ NEURAL: '}
            <strong style={{ color: isRealHuman ? (isMale ? '#34D399' : '#F472B6') : undefined }}>{currentVoiceName}</strong> · {settings.speechRate || 0.88}x
          </span>
          <span className="dock-badge-sub">
            {isRealHuman ? '· 100% Real Human Voice Actor' : (isLatamActive ? '· Claridad Máxima (Seseo)' : '· Fonética Castellana')}
          </span>
        </div>

        <div className="dock-bar-actions">
          {/* Quick Audition Pills for Real Human Voices */}
          <button
            type="button"
            className="dock-quick-sample-btn"
            style={{ borderColor: 'rgba(52, 211, 153, 0.4)', color: '#34D399' }}
            onClick={() => handleDirectSamplePlay(PRESET_TESTS[1].audioUrl, PRESET_TESTS[1].text)}
            title="Muestra real: Víctor Villarraza (Male · Track 1)"
          >
            ▶ Víctor 👨
          </button>
          <button
            type="button"
            className="dock-quick-sample-btn"
            style={{ borderColor: 'rgba(244, 114, 182, 0.4)', color: '#F472B6' }}
            onClick={() => handleDirectSamplePlay(PRESET_TESTS[0].audioUrl, PRESET_TESTS[0].text)}
            title="Muestra real: Montserrat González (Female · Track 1)"
          >
            ▶ Montse 👩
          </button>
          <button
            type="button"
            className="dock-quick-sample-btn"
            style={{ borderColor: 'rgba(56, 189, 248, 0.4)', color: '#38BDF8' }}
            onClick={() => handleDirectSamplePlay(PRESET_TESTS[3].audioUrl, PRESET_TESTS[3].text)}
            title="Muestra real: Víctor Romance (Male · Track 2)"
          >
            ▶ Víctor T2 🎩
          </button>
          <button
            type="button"
            className="dock-quick-sample-btn"
            style={{ borderColor: 'rgba(236, 72, 153, 0.4)', color: '#EC4899' }}
            onClick={() => handleDirectSamplePlay(PRESET_TESTS[2].audioUrl, PRESET_TESTS[2].text)}
            title="Muestra real: Montserrat Romance (Female · Track 2)"
          >
            ▶ Montse T2 📖
          </button>

          <button
            type="button"
            className="dock-expand-btn"
            onClick={() => setIsOpen(!isOpen)}
            title={isOpen ? "Minimizar panel acústico" : "Abrir comparador y pruebas fonéticas"}
          >
            {isOpen ? '▴ Minimizar' : '▾ Laboratorio de Audio'}
          </button>
        </div>
      </div>

      {/* Expanded Studio Suite */}
      {isOpen && (
        <div className="dock-expanded-content animate-fade-in">
          <div className="audio-harness-grid">
            <div className="harness-left">
              <label className="harness-field-label">
                COMPARATIVA DIRECTA DE VOCES (HAZ CLIC PARA AUDICIONAR):
              </label>

              {/* 100% Real Human Voice Actors Card */}
              <div style={{ background: 'rgba(52, 211, 153, 0.08)', padding: '10px 12px', borderRadius: '6px', border: '1px solid rgba(52, 211, 153, 0.25)', marginBottom: '10px' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '6px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '11px', fontWeight: 700, color: '#34D399', letterSpacing: '0.04em' }}>
                    🎙️ VOCES 100% HUMANAS REALES (ACTORES DE VOZ PROFESIONALES)
                  </span>
                  <span style={{ fontSize: '9px', fontWeight: 700, background: 'rgba(52, 211, 153, 0.2)', color: '#34D399', padding: '1px 6px', borderRadius: '3px' }}>
                    CERO IA · MICRO ESTUDIO
                  </span>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    onClick={() => handleDirectSamplePlay(PRESET_TESTS[1].audioUrl, PRESET_TESTS[1].text)}
                    className="studio-sample-chip"
                    style={{ background: 'rgba(52, 211, 153, 0.15)', borderColor: '#34D399', color: '#6EE7B7' }}
                  >
                    ▶ Víctor ♂ (La isla · T1)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDirectSamplePlay(PRESET_TESTS[0].audioUrl, PRESET_TESTS[0].text)}
                    className="studio-sample-chip"
                    style={{ background: 'rgba(244, 114, 182, 0.15)', borderColor: '#F472B6', color: '#F472B6' }}
                  >
                    ▶ Montserrat ♀ (Fantasma · T1)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDirectSamplePlay(PRESET_TESTS[3].audioUrl, PRESET_TESTS[3].text)}
                    className="studio-sample-chip"
                    style={{ background: 'rgba(56, 189, 248, 0.15)', borderColor: '#38BDF8', color: '#7DD3FC' }}
                  >
                    ▶ Víctor ♂ (Orgullo · T2)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDirectSamplePlay(PRESET_TESTS[2].audioUrl, PRESET_TESTS[2].text)}
                    className="studio-sample-chip"
                    style={{ background: 'rgba(236, 72, 153, 0.15)', borderColor: '#EC4899', color: '#F9A8D4' }}
                  >
                    ▶ Montse ♀ (Cumbres · T2)
                  </button>
                </div>
              </div>

              {/* Side by side comparison pills */}
              <div className="audio-dialect-compare-grid">
                <div style={{ background: 'rgba(78, 204, 163, 0.08)', padding: '10px', borderRadius: '6px', border: '1px solid rgba(78, 204, 163, 0.2)' }}>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: '#4ECCA3', marginBottom: '6px' }}>
                    🇲🇽 LATINOAMERICANO NEURAL (Seseo)
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => handleDirectSamplePlay(PRESET_TESTS[4].audioUrl, PRESET_TESTS[4].text)}
                      className="studio-sample-chip latam"
                    >
                      ▶ Dalia ♀
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDirectSamplePlay(PRESET_TESTS[5].audioUrl, PRESET_TESTS[5].text)}
                      className="studio-sample-chip latam"
                    >
                      ▶ Jorge ♂
                    </button>
                  </div>
                </div>

                <div style={{ background: 'rgba(212, 175, 55, 0.08)', padding: '10px', borderRadius: '6px', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                  <div style={{ fontSize: '11px', fontWeight: 600, color: '#D4AF37', marginBottom: '6px' }}>
                    🇪🇸 CASTELLANO NEURAL (España)
                  </div>
                  <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      onClick={() => handleDirectSamplePlay(PRESET_TESTS[6].audioUrl, PRESET_TESTS[6].text)}
                      className="studio-sample-chip spain"
                    >
                      ▶ Elvira ♀
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDirectSamplePlay(PRESET_TESTS[7].audioUrl, PRESET_TESTS[7].text)}
                      className="studio-sample-chip spain"
                    >
                      ▶ Álvaro ♂
                    </button>
                  </div>
                </div>
              </div>

              <label className="harness-field-label">FRASE PERSONALIZADA DE PRUEBA:</label>
              <input
                type="text"
                className="harness-text-input"
                value={testText}
                onChange={(e) => setTestText(e.target.value)}
              />

              <div className="harness-controls-row">
                <button
                  className={`harness-play-btn ${isPlaying ? 'playing' : ''}`}
                  onClick={() => handlePlay(settings.speechRate || 0.88)}
                >
                  <span className="btn-icon">▶</span>
                  <span>{isPlaying ? 'Reproduciendo...' : `Escuchar (${settings.speechRate || 0.88}x)`}</span>
                </button>

                <button
                  className="harness-slow-btn"
                  onClick={() => handlePlay(0.75)}
                  disabled={isPlaying}
                >
                  <span>Pausada (0.75x)</span>
                </button>

                <button
                  className="harness-stop-btn"
                  onClick={stopSpeech}
                >
                  Detener
                </button>
              </div>
            </div>

            <div className="harness-right">
              <div className="harness-spec-row">
                <span className="spec-name">Voz Activa:</span>
                <select
                  className="spec-select"
                  value={
                    settings.voiceId
                      ? (settings.voiceId === 'victor' ? 'real-victor'
                        : settings.voiceId === 'montserrat' ? 'real-montserrat'
                        : settings.voiceId === 'victor_romance' ? 'real-victor-romance'
                        : settings.voiceId === 'montserrat_romance' ? 'real-montserrat-romance'
                        : settings.voiceId === 'jorge' ? 'es-MX-jorge'
                        : settings.voiceId === 'alvaro' ? 'es-ES-alvaro'
                        : settings.voiceId === 'elvira' ? 'es-ES-elvira'
                        : 'es-MX-dalia')
                      : (isLatamActive ? 'es-MX-dalia' : 'es-ES-elvira')
                  }
                  onChange={(e) => {
                    const v = e.target.value;
                    if (v === 'real-victor') onUpdateSetting({ speechLang: 'es-ES', voiceGender: 'male', voiceId: 'victor' });
                    else if (v === 'real-montserrat') onUpdateSetting({ speechLang: 'es-ES', voiceGender: 'female', voiceId: 'montserrat' });
                    else if (v === 'real-victor-romance') onUpdateSetting({ speechLang: 'es-ES', voiceGender: 'male', voiceId: 'victor_romance' });
                    else if (v === 'real-montserrat-romance') onUpdateSetting({ speechLang: 'es-ES', voiceGender: 'female', voiceId: 'montserrat_romance' });
                    else if (v === 'es-MX-dalia') onUpdateSetting({ speechLang: 'es-MX', voiceGender: 'female', voiceId: 'dalia' });
                    else if (v === 'es-MX-jorge') onUpdateSetting({ speechLang: 'es-MX', voiceGender: 'male', voiceId: 'jorge' });
                    else if (v === 'es-ES-elvira') onUpdateSetting({ speechLang: 'es-ES', voiceGender: 'female', voiceId: 'elvira' });
                    else if (v === 'es-ES-alvaro') onUpdateSetting({ speechLang: 'es-ES', voiceGender: 'male', voiceId: 'alvaro' });
                  }}
                  style={{
                    fontWeight: 600,
                    color: isRealHuman ? (isMale ? '#34D399' : '#F472B6') : (isLatamActive ? '#4ECCA3' : '#D4AF37')
                  }}
                >
                  <optgroup label="🎙️ 100% Real Human Voice Actors">
                    <option value="real-victor">👨 Víctor Villarraza (Real Human Male · T1)</option>
                    <option value="real-montserrat">👩 Montserrat González (Real Human Female · T1)</option>
                    <option value="real-victor-romance">🎩 Víctor Villarraza (Real Human Romance · T2)</option>
                    <option value="real-montserrat-romance">📖 Montserrat González (Real Human Romance · T2)</option>
                  </optgroup>
                  <optgroup label="🤖 Neural Synthesized Voices">
                    <option value="es-MX-dalia">🇲🇽 Dalia (LatAm · Female)</option>
                    <option value="es-MX-jorge">🇲🇽 Jorge (LatAm · Male)</option>
                    <option value="es-ES-elvira">🇪🇸 Elvira (España · Female)</option>
                    <option value="es-ES-alvaro">🇪🇸 Álvaro (España · Male)</option>
                  </optgroup>
                </select>
              </div>

              <div className="harness-spec-row">
                <span className="spec-name">Ritmo Pedagógico:</span>
                <select
                  className="spec-select"
                  value={settings.speechRate || 0.88}
                  onChange={(e) => onUpdateSetting('speechRate', parseFloat(e.target.value))}
                >
                  <option value="0.80">0.80x — Muy Pausada</option>
                  <option value="0.88">0.88x — Pedagógica Clara (Recomendada)</option>
                  <option value="1.00">1.00x — Nativa Conversacional</option>
                </select>
              </div>

              <div className="harness-spec-row">
                <span className="spec-name">Articulación:</span>
                <span className="spec-val" style={{ color: isRealHuman ? '#34D399' : (isLatamActive ? '#4ECCA3' : '#D4AF37') }}>
                  {isRealHuman ? 'Resonancia orgánica humana · Micro-pausas respiratorias' : (isLatamActive ? 'Seseo puro sin ceceo · Vocales abiertas' : 'Distinción interdental /θ/')}
                </span>
              </div>

              <div className="harness-spec-row">
                <span className="spec-name">Audiciones:</span>
                <span className="spec-val">{playbackCount} veces</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
