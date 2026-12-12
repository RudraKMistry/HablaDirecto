import React from 'react';
import BrandLogo from './BrandLogo';

export default function Header({ 
  settings, 
  onUpdateSetting,
  onOpenSettings,
  onOpenHelp
}) {
  const isLatam = (settings.speechLang || 'es-MX').startsWith('es-MX') || (settings.speechLang || '').startsWith('es-US');
  const isMale = settings.voiceGender === 'male' || settings.voiceId === 'jorge' || settings.voiceId === 'alvaro' || settings.voiceId === 'victor';
  const currentSpeed = settings.speechRate || 0.9;

  const voiceLabel = settings.voiceId === 'victor' ? '🎙️ Víctor (Human)'
    : settings.voiceId === 'montserrat' ? '🎙️ Montse (Human)'
    : settings.voiceId === 'jorge' ? '🇲🇽 Jorge'
    : settings.voiceId === 'alvaro' ? '🇪🇸 Álvaro'
    : settings.voiceId === 'elvira' ? '🇪🇸 Elvira'
    : settings.voiceId === 'dalia' ? '🇲🇽 Dalia'
    : isLatam ? (isMale ? '🇲🇽 Jorge' : '🇲🇽 Dalia')
    : (isMale ? '🇪🇸 Álvaro' : '🇪🇸 Elvira');

  const handleToggleDialect = () => {
    const nextLang = isLatam ? 'es-ES' : 'es-MX';
    const nextVoiceId = nextLang === 'es-MX' ? (isMale ? 'jorge' : 'dalia') : (isMale ? 'alvaro' : 'elvira');
    onUpdateSetting({
      speechLang: nextLang,
      voiceGender: isMale ? 'male' : 'female',
      voiceId: nextVoiceId
    });
  };

  const handleToggleSpeed = (e) => {
    e.stopPropagation();
    onUpdateSetting('speechRate', currentSpeed < 1.0 ? 1.0 : 0.85);
  };

  return (
    <header className="app-header">
      <div className="header-brand-wrap">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <BrandLogo size={28} />
          <div className="brand-logo-text">HABLADIRECTO</div>
        </div>
        <div className="brand-subtitle">Spanish Acquisition Engine · Culpables Edition</div>
      </div>

      <div className="header-status-group">
        {/* Sleek Audio Pill: Voice + Speed */}
        <div 
          className="header-audio-capsule"
          onClick={handleToggleDialect}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggleDialect();
            }
          }}
          title="Click to switch Spanish dialect (Spain 🇪🇸 vs Latin America 🇲🇽)"
          role="button"
          tabIndex={0}
        >
          <span className="capsule-icon">🎧</span>
          <span className="capsule-voice" style={{ color: '#D4AF37' }}>
            {voiceLabel}
          </span>
          <button 
            type="button" 
            className="capsule-speed-btn"
            onClick={handleToggleSpeed}
            title="Click to toggle playback speed (0.85x clear vs 1.0x native)"
          >
            {currentSpeed}x
          </button>
        </div>

        {/* English Guide */}
        <button 
          type="button"
          className="header-settings-btn"
          onClick={onOpenHelp}
          title="Open English User Guide & Instructions"
        >
          <span style={{ color: '#D4AF37', fontWeight: 'bold' }}>?</span>
          <span>Guide</span>
        </button>

        {/* Clean Settings */}
        <button 
          type="button"
          className="header-settings-btn"
          onClick={onOpenSettings}
          title="Open Settings (Voice, Focus, Diacritics, Reset)"
        >
          <span>⚙</span>
          <span>Settings</span>
        </button>
      </div>
    </header>
  );
}
