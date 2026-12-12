import React, { useState, useEffect } from 'react';
import BrandLogo from './BrandLogo';
import { exportUserData, importUserData } from '../../services/storageService';
import { playAudioFile, stopSpeech } from '../../services/speechService';
import {
  getCanInstall,
  subscribeInstallPrompt,
  subscribeOnlineStatus,
  promptPWAInstall,
  isStandaloneMode,
  purgeCachesAndReload
} from '../../services/pwaService';

const REAL_HUMAN_VOICES = [
  {
    id: 'victor',
    name: 'Víctor Villarraza',
    gender: 'Male',
    dialect: 'Spain',
    langCode: 'es-ES',
    flag: '👨',
    badge: 'Real Human Male',
    subtitle: 'Professional Spanish Voice Actor · Spain (Castilian European)',
    source: 'Studio Mic (100% Human)',
    resonance: 'Organic Chest Cavity',
    cadence: 'Unhurried Storyteller',
    desc: 'Deep, warm, authentic masculine voice. Features real human breathing pauses between sentences, natural tongue-to-teeth articulation, and zero robotic frequency peaks.',
    sampleUrl: '/audio/real_humans/victor_sample.mp3',
    character: 'Track 1 · La isla del tesoro (Classic Adventure)',
    isRealHuman: true
  },
  {
    id: 'montserrat',
    name: 'Montserrat González',
    gender: 'Female',
    dialect: 'Spain',
    langCode: 'es-ES',
    flag: '👩',
    badge: '100% Real Human Female',
    subtitle: 'Professional Spanish Voice Actress · Spain (Castilian European) · El fantasma de la ópera',
    source: 'Studio Mic (100% Real Female)',
    resonance: 'Natural Vocal Cord Warmth',
    cadence: 'Unhurried & Expressive',
    desc: 'Authentic female native voice with natural respiratory breathing inhalations before clauses, natural acoustic warmth, and zero robotic synthesizer artifacts.',
    sampleUrl: '/audio/real_humans/montserrat_real_female.mp3',
    character: 'Track 1 · El fantasma de la ópera (Gothic Drama)',
    isRealHuman: true
  },
  {
    id: 'victor_romance',
    name: 'Víctor Villarraza',
    gender: 'Male',
    dialect: 'Spain',
    langCode: 'es-ES',
    flag: '🎩',
    badge: '100% Real Human Male',
    subtitle: 'Classic Romance Cadence · Spain (Castilian European) · Orgullo y prejuicio',
    source: 'Studio Mic (100% Human)',
    resonance: 'Deep Resonant Baritone',
    cadence: 'Gentleman Storyteller',
    desc: 'Contemplative, rich male storytelling. Notice the natural inhalation pauses, physical articulation of consonants, and authentic human cadence.',
    sampleUrl: '/audio/real_humans/victor_orgullo.mp3',
    character: 'Track 2 · Orgullo y prejuicio (Romance Cadence)',
    isRealHuman: true
  },
  {
    id: 'montserrat_romance',
    name: 'Montserrat González',
    gender: 'Female',
    dialect: 'Spain',
    langCode: 'es-ES',
    flag: '📖',
    badge: '100% Real Human Female',
    subtitle: 'Classic Romance Cadence · Spain (Castilian) · Cumbres Borrascosas (Wuthering Heights)',
    source: 'Studio Mic (Gothic Romance)',
    resonance: 'Gentle Literary Tone',
    cadence: 'Contemplative Storytelling',
    desc: 'Gentle, intimate novel narration. Listen to how her voice decrescendos softly at the end of thoughts with authentic human vocal fry and breath control.',
    sampleUrl: '/audio/real_humans/montse_cumbres_borrascosas.mp3',
    character: 'Track 2 · Cumbres Borrascosas (Romance Cadence)',
    isRealHuman: true
  }
];

const NEURAL_VOICES = [
  {
    id: 'dalia',
    name: 'Dalia',
    gender: 'Female',
    dialect: 'Latin America',
    langCode: 'es-MX',
    flag: '🇲🇽',
    badge: 'Female · LatAm',
    desc: 'Ultra-clear Mexican standard with crisp seseo & melodic cadence',
    sampleUrl: '/audio/voice_comparison/latam_dalia_slow.mp3',
    character: 'Noah (Narrator)'
  },
  {
    id: 'jorge',
    name: 'Jorge',
    gender: 'Male',
    dialect: 'Latin America',
    langCode: 'es-MX',
    flag: '🇲🇽',
    badge: 'Male · LatAm',
    desc: 'Dynamic Mexican standard with articulate baritone & sharp pacing',
    sampleUrl: '/audio/voice_comparison/latam_jorge_slow.mp3',
    character: 'Nick (Nicholas)'
  },
  {
    id: 'elvira',
    name: 'Elvira',
    gender: 'Female',
    dialect: 'Spain',
    langCode: 'es-ES',
    flag: '🇪🇸',
    badge: 'Female · Spain',
    desc: 'Castilian Spanish with authentic European distinction & clarity',
    sampleUrl: '/audio/voice_comparison/castilian_elvira_slow.mp3',
    character: 'Noah (Madrid Voice)'
  },
  {
    id: 'alvaro',
    name: 'Álvaro',
    gender: 'Male',
    dialect: 'Spain',
    langCode: 'es-ES',
    flag: '🇪🇸',
    badge: 'Male · Spain',
    desc: 'Castilian Spanish with resonant Madrid depth & dramatic cadence',
    sampleUrl: '/audio/voice_comparison/castilian_alvaro_slow.mp3',
    character: 'Nick (Madrid Voice)'
  }
];

export default function SettingsModal({ 
  isOpen, 
  onClose, 
  settings, 
  onUpdateSetting, 
  onResetProgress,
  blurValue = 1.0,
  onBlurChange,
  onReplayBoot
}) {
  const [importStatus, setImportStatus] = useState('');
  const [canInstall, setCanInstall] = useState(getCanInstall);
  const [isOnline, setIsOnline] = useState(() => (typeof navigator !== 'undefined' ? navigator.onLine : true));
  const [pwaStatusMsg, setPwaStatusMsg] = useState('');
  const [playingVoiceId, setPlayingVoiceId] = useState(null);

  const isStandalone = isStandaloneMode();

  const handleClose = () => {
    stopSpeech();
    setPlayingVoiceId(null);
    onClose();
  };

  useEffect(() => {
    if (!isOpen) return;
    const unsubInstall = subscribeInstallPrompt(setCanInstall);
    const unsubOnline = subscribeOnlineStatus(setIsOnline);

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        stopSpeech();
        setPlayingVoiceId(null);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      stopSpeech();
      unsubInstall();
      unsubOnline();
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleInstallClick = async () => {
    const res = await promptPWAInstall();
    if (res.outcome === 'accepted') {
      setPwaStatusMsg('Installation accepted! HablaDirecto has been added to your device.');
    }
  };

  const handlePurgeCache = async () => {
    setPwaStatusMsg('Purging cache and reloading engine...');
    setTimeout(async () => {
      await purgeCachesAndReload();
    }, 400);
  };

  if (!isOpen) return null;

  const handleExport = () => {
    const json = exportUserData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `habladirecto_progress_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const ok = importUserData(event.target.result);
      if (ok) {
        setImportStatus('Data imported successfully! Reloading...');
        setTimeout(() => window.location.reload(), 800);
      } else {
        setImportStatus('Error: Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
  };

  const getActiveVoiceId = () => {
    if (settings.voiceId) return settings.voiceId;
    const isLatam = (settings.speechLang || 'es-MX').startsWith('es-MX') || (settings.speechLang || '').startsWith('es-US');
    const isMale = settings.voiceGender === 'male';
    if (isLatam) return isMale ? 'jorge' : 'dalia';
    return isMale ? 'alvaro' : 'elvira';
  };
  const activeVoiceId = getActiveVoiceId();

  const handleSelectVoice = (voice) => {
    onUpdateSetting({
      speechLang: voice.langCode,
      voiceGender: voice.gender.toLowerCase(),
      voiceId: voice.id
    });
  };

  const handleAudition = (e, voice) => {
    e.stopPropagation();
    if (playingVoiceId === voice.id) {
      stopSpeech();
      setPlayingVoiceId(null);
      return;
    }
    setPlayingVoiceId(voice.id);
    playAudioFile(voice.sampleUrl, {
      rate: 1.0,
      onEnd: () => setPlayingVoiceId(null),
      onError: () => setPlayingVoiceId(null)
    });
  };

  return (
    <div className="modal-backdrop" onClick={handleClose} role="dialog" aria-modal="true">
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BrandLogo size={24} />
            <h3>HablaDirecto System Settings</h3>
          </div>
          <button className="modal-close-btn" onClick={handleClose} aria-label="Close Settings">✕</button>
        </div>

        <div className="modal-body">
          {/* 100% Real Human Voice Actors (Zero AI) */}
          <div className="setting-group">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
              <label className="setting-label" style={{ marginBottom: 0 }}>
                🎙️ 100% Real Human Voice Actors
              </label>
              <span style={{
                fontSize: '10px',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '4px',
                background: 'rgba(52, 211, 153, 0.15)',
                color: '#34D399',
                border: '1px solid rgba(52, 211, 153, 0.35)'
              }}>
                Zero AI · Real Vocal Cords & Studio Microphones
              </span>
            </div>
            <p className="setting-desc">
              Authentic recordings of professional Spanish voice actors. Notice the organic human breathing pauses, natural vocal cord rasp, micro-hesitations, and warm room acoustics.
            </p>
            <div className="voice-grid">
              {REAL_HUMAN_VOICES.map((voice) => {
                const isActive = activeVoiceId === voice.id;
                const isPlaying = playingVoiceId === voice.id;
                return (
                  <div
                    key={voice.id}
                    className={`voice-card real-human ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectVoice(voice)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${voice.name} (${voice.badge})`}
                  >
                    <div className="voice-card-top">
                      <div className="voice-card-title-group">
                        <span className="voice-card-flag">{voice.flag}</span>
                        <span className="voice-card-name">{voice.name}</span>
                        <span className={`voice-card-badge ${voice.gender === 'Female' ? 'real-female' : 'real-male'}`}>
                          {voice.badge}
                        </span>
                      </div>
                      {isActive && <span className="voice-card-active-pill" style={{ background: '#34D399', color: '#090B0E' }}>Active</span>}
                    </div>

                    <p className="voice-card-subtitle">{voice.subtitle}</p>

                    <div className="voice-card-callouts">
                      <span className="voice-callout-pill">🎙️ {voice.source}</span>
                      <span className="voice-callout-pill">🫁 {voice.resonance}</span>
                      <span className="voice-callout-pill">⏱️ {voice.cadence}</span>
                    </div>

                    <p className="voice-card-desc">{voice.desc}</p>

                    <div className="voice-card-bottom">
                      <span className="voice-card-character" style={{ color: voice.gender === 'Female' ? '#F472B6' : '#34D399' }}>
                        {voice.character}
                      </span>
                      <button
                        type="button"
                        className={`voice-sample-btn ${isPlaying ? 'playing' : ''}`}
                        onClick={(e) => handleAudition(e, voice)}
                        title={`Audition sample voice for ${voice.name}`}
                        style={isPlaying ? { background: '#FBBF24', color: '#090B0E' } : {}}
                      >
                        {isPlaying ? '■ Playing...' : '▶ Sample'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Neural Voices Setting (Edge-TTS) */}
          <div className="setting-group">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px', marginBottom: '6px' }}>
              <label className="setting-label" style={{ marginBottom: 0 }}>
                🤖 Neural AI Synthesized Voice Models
              </label>
              <span style={{
                fontSize: '10px',
                fontFamily: 'var(--font-mono)',
                textTransform: 'uppercase',
                fontWeight: 700,
                padding: '2px 8px',
                borderRadius: '4px',
                background: 'rgba(212, 175, 55, 0.12)',
                color: '#D4AF37',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}>
                Dynamic AI Vocoders · Real-time Generation
              </span>
            </div>
            <p className="setting-desc">
              High-clarity neural speech synthesizers for dynamic on-the-fly interactive generation. Choose between Latin American and European Castilian models.
            </p>
            <div className="voice-grid">
              {NEURAL_VOICES.map((voice) => {
                const isActive = activeVoiceId === voice.id;
                const isPlaying = playingVoiceId === voice.id;
                return (
                  <div
                    key={voice.id}
                    className={`voice-card ${isActive ? 'active' : ''}`}
                    onClick={() => handleSelectVoice(voice)}
                    role="button"
                    tabIndex={0}
                    aria-label={`Select ${voice.name} (${voice.gender}, ${voice.dialect})`}
                  >
                    <div className="voice-card-top">
                      <div className="voice-card-title-group">
                        <span className="voice-card-flag">{voice.flag}</span>
                        <span className="voice-card-name">{voice.name}</span>
                        <span className={`voice-card-badge ${voice.gender.toLowerCase()}`}>
                          {voice.badge}
                        </span>
                      </div>
                      {isActive && <span className="voice-card-active-pill">Active</span>}
                    </div>

                    <p className="voice-card-desc">{voice.desc}</p>

                    <div className="voice-card-bottom">
                      <span className="voice-card-character">{voice.character}</span>
                      <button
                        type="button"
                        className={`voice-sample-btn ${isPlaying ? 'playing' : ''}`}
                        onClick={(e) => handleAudition(e, voice)}
                        title={`Audition sample voice for ${voice.name}`}
                      >
                        {isPlaying ? '■ Playing...' : '▶ Sample'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Speed Setting */}
          <div className="setting-group">
            <label className="setting-label">
              Audio Cadence Speed
            </label>
            <p className="setting-desc">
              Playback rate for phonetics drills, sentence exercises, and narrative reading.
            </p>
            <div className="setting-toggle-row">
              <button
                className={`toggle-pill ${settings.speechRate === 0.80 ? 'active' : ''}`}
                onClick={() => onUpdateSetting('speechRate', 0.80)}
              >
                0.80x (Slow & Deliberate)
              </button>
              <button
                className={`toggle-pill ${settings.speechRate === 0.88 || !settings.speechRate ? 'active' : ''}`}
                onClick={() => onUpdateSetting('speechRate', 0.88)}
              >
                0.88x (Optimal Pedagogical)
              </button>
              <button
                className={`toggle-pill ${settings.speechRate === 1.0 ? 'active' : ''}`}
                onClick={() => onUpdateSetting('speechRate', 1.0)}
              >
                1.0x (Natural Native)
              </button>
            </div>
          </div>

          {/* Accents Setting */}
          <div className="setting-group">
            <label className="setting-label">
              Accent Mark Orthography Strictness
            </label>
            <p className="setting-desc">
              Relaxed mode accepts answers without accents while displaying educational guidance. Strict mode requires exact RAE accent marks.
            </p>
            <div className="setting-toggle-row">
              <button
                className={`toggle-pill ${!settings.strictAccents ? 'active' : ''}`}
                onClick={() => onUpdateSetting('strictAccents', false)}
              >
                Flexible (Educational Guidance)
              </button>
              <button
                className={`toggle-pill ${settings.strictAccents ? 'active' : ''}`}
                onClick={() => onUpdateSetting('strictAccents', true)}
              >
                Strict (RAE Standard)
              </button>
            </div>
          </div>

          {/* Optical Focus Setting */}
          <div className="setting-group">
            <label className="setting-label">
              Background Focus & Blur (Current: {(blurValue || settings.opticalBlur || 1.0).toFixed(1)}px)
            </label>
            <p className="setting-desc">
              Optical focus calibration of the architectural backdrop for text readability and comfort.
            </p>
            <div className="setting-toggle-row" style={{ marginBottom: '10px' }}>
              {[
                { val: 0.4, label: '0.4px Razor' },
                { val: 0.8, label: '0.8px Crisp' },
                { val: 1.0, label: '1.0px Optimal' },
                { val: 1.5, label: '1.5px Soft' }
              ].map(({ val, label }) => (
                <button
                  key={val}
                  type="button"
                  className={`toggle-pill ${Math.abs((blurValue || settings.opticalBlur || 1.0) - val) < 0.08 ? 'active' : ''}`}
                  onClick={() => {
                    if (onBlurChange) onBlurChange(val);
                    else onUpdateSetting('opticalBlur', val);
                  }}
                >
                  {label}
                </button>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <input
                type="range"
                min="0.1"
                max="3.0"
                step="0.1"
                value={blurValue || settings.opticalBlur || 1.0}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  if (onBlurChange) onBlurChange(val);
                  else onUpdateSetting('opticalBlur', val);
                }}
                style={{ flex: 1, accentColor: '#D4AF37' }}
              />
              <span style={{ fontSize: '13px', color: '#D4AF37', minWidth: '45px' }}>
                {(blurValue || settings.opticalBlur || 1.0).toFixed(1)}px
              </span>
            </div>
          </div>

          {/* Visual Effects & Replay Boot */}
          {onReplayBoot && (
            <div className="setting-group">
              <label className="setting-label">
                Visual Effects
              </label>
              <p className="setting-desc">
                Replay the cinematic aperture shutter animation if you wish to see the opening sequence.
              </p>
              <div>
                <button
                  type="button"
                  className="toggle-pill"
                  onClick={onReplayBoot}
                  style={{ width: 'auto', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                >
                  <span>↺</span>
                  <span>Replay Aperture Boot Sequence</span>
                </button>
              </div>
            </div>
          )}

          {/* PWA & Offline Readiness */}
          <div className="setting-group">
            <label className="setting-label">
              Offline Cache & App Installation (PWA)
            </label>
            <p className="setting-desc">
              HablaDirecto operates fully offline via high-performance Service Worker caching.
            </p>

            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '8px 0', flexWrap: 'wrap' }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                background: isOnline ? 'rgba(16, 185, 129, 0.12)' : 'rgba(245, 158, 11, 0.12)',
                color: isOnline ? '#34D399' : '#FBBF24',
                border: `1px solid ${isOnline ? 'rgba(16, 185, 129, 0.3)' : 'rgba(245, 158, 11, 0.3)'}`
              }}>
                <span style={{
                  width: '6px',
                  height: '6px',
                  borderRadius: '50%',
                  background: isOnline ? '#34D399' : '#FBBF24',
                  boxShadow: `0 0 6px ${isOnline ? '#34D399' : '#FBBF24'}`
                }} />
                {isOnline ? 'ONLINE · LIVE SYNC' : 'OFFLINE · LOCAL CACHE ACTIVE'}
              </span>

              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '4px 10px',
                borderRadius: '4px',
                fontSize: '11px',
                fontFamily: 'var(--font-mono)',
                background: 'rgba(212, 175, 55, 0.12)',
                color: '#D4AF37',
                border: '1px solid rgba(212, 175, 55, 0.3)'
              }}>
                ⚡ SERVICE WORKER CACHE v1
              </span>

              {isStandalone && (
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '4px 10px',
                  borderRadius: '4px',
                  fontSize: '11px',
                  fontFamily: 'var(--font-mono)',
                  background: 'rgba(99, 102, 241, 0.12)',
                  color: '#A5B4FC',
                  border: '1px solid rgba(99, 102, 241, 0.3)'
                }}>
                  📱 STANDALONE APP
                </span>
              )}
            </div>

            <div className="backup-actions-row">
              {canInstall && (
                <button
                  type="button"
                  className="backup-btn-export"
                  onClick={handleInstallClick}
                  style={{ background: 'var(--color-gold-champagne)', color: '#090B0E', fontWeight: '700' }}
                >
                  📥 Install App on Device
                </button>
              )}
              <button
                type="button"
                className="backup-btn-import"
                onClick={handlePurgeCache}
              >
                🔄 Refresh Offline Cache
              </button>
            </div>
            {pwaStatusMsg && <div className="backup-status-msg">{pwaStatusMsg}</div>}
          </div>

          {/* Backup Setting */}
          <div className="setting-group">
            <label className="setting-label">
              Backup & Data Portability (JSON)
            </label>
            <p className="setting-desc">
              Export or import your spaced repetition (SRS) progress, phonetics mastery, and curriculum stats.
            </p>
            <div className="backup-actions-row">
              <button className="backup-btn-export" onClick={handleExport}>
                Download JSON Backup
              </button>
              <label className="backup-btn-import">
                Import Backup File
                <input type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />
              </label>
            </div>
            {importStatus && <div className="backup-status-msg">{importStatus}</div>}
          </div>

          {/* Reset Progress Section */}
          {onResetProgress && (
            <div className="setting-group" style={{ borderTop: '1px solid rgba(239, 68, 68, 0.2)', paddingTop: '16px', marginTop: '16px' }}>
              <label className="setting-label" style={{ color: '#F87171' }}>
                Danger Zone
              </label>
              <p className="setting-desc">
                Permanently reset your spaced repetition (SRS) deck, phonetics mastery, and saved statistics.
              </p>
              <div style={{ marginTop: '8px' }}>
                <button
                  type="button"
                  onClick={onResetProgress}
                  style={{
                    background: 'rgba(239, 68, 68, 0.12)',
                    color: '#F87171',
                    border: '1px solid rgba(239, 68, 68, 0.35)',
                    borderRadius: '4px',
                    padding: '8px 14px',
                    fontSize: '13px',
                    cursor: 'pointer',
                    fontWeight: '600'
                  }}
                >
                  ⚠️ Reset All Progress
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-modal-done" onClick={onClose}>Save & Close</button>
        </div>
      </div>
    </div>
  );
}
