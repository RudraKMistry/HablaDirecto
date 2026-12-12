import React from 'react';
import BrandLogo from './BrandLogo';

export default function CollapsedTopBar({
  activeTab,
  settings,
  onToggleDialect,
  onToggleSpeed,
  onToggleAccentMode,
  onOpenSettings,
  onOpenHelp,
  onExpand
}) {
  const isLatam = (settings.speechLang || 'es-MX').startsWith('es-MX') || (settings.speechLang || '').startsWith('es-US');
  const isMale = settings.voiceGender === 'male' || settings.voiceId === 'jorge' || settings.voiceId === 'alvaro' || settings.voiceId === 'victor' || settings.voiceId === 'victor_romance';
  const isRealHuman = settings.voiceId === 'victor' || settings.voiceId === 'montserrat' || settings.voiceId === 'victor_romance' || settings.voiceId === 'montserrat_romance';
  const currentSpeed = settings.speechRate || 0.88;

  const voiceLabel = settings.voiceId === 'victor' ? '🎙️ Víctor (M)'
    : settings.voiceId === 'montserrat' ? '🎙️ Montse (F)'
    : settings.voiceId === 'victor_romance' ? '🎙️ Víctor Rom (M)'
    : settings.voiceId === 'montserrat_romance' ? '🎙️ Montse Rom (F)'
    : settings.voiceId === 'jorge' ? '🇲🇽 Jorge (M)'
    : settings.voiceId === 'alvaro' ? '🇪🇸 Álvaro (M)'
    : settings.voiceId === 'elvira' ? '🇪🇸 Elvira'
    : settings.voiceId === 'dalia' ? '🇲🇽 Dalia'
    : isLatam ? (isMale ? '🇲🇽 Jorge' : '🇲🇽 Dalia')
    : (isMale ? '🇪🇸 Álvaro' : '🇪🇸 Elvira');

  const tabLabels = {
    mission: { code: '01', title: 'Daily Mission', color: '#D4AF37' },
    practice: { code: '02', title: 'Practice Hub', color: '#38BDF8' },
    dialogues: { code: '03', title: 'Dialogues', color: '#34D399' },
    reader: { code: '04', title: 'Story Reader', color: '#A78BFA' }
  };

  const currentTabInfo = tabLabels[activeTab] || tabLabels.mission;

  return (
    <div className="collapsed-top-bar" role="banner">
      <div 
        className="collapsed-bar-left" 
        onClick={onExpand} 
        style={{ cursor: 'pointer' }} 
        title="Clic para expandir encabezado y navegación / Click to expand menu"
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '7px' }}>
          <BrandLogo size={20} />
          <span className="collapsed-brand-logo">HABLADIRECTO</span>
        </span>
        <span className="collapsed-tab-pill" style={{ borderColor: currentTabInfo.color }}>
          <span className="collapsed-tab-dot" style={{ background: currentTabInfo.color }} />
          <strong>{currentTabInfo.code}</strong> {currentTabInfo.title}
        </span>
      </div>

      <div className="collapsed-bar-right">
        {/* Quick Audio Switcher */}
        <div 
          className="collapsed-audio-capsule" 
          onClick={onToggleDialect} 
          title="Toggle Voice / Dialect"
        >
          <span style={{ color: isRealHuman ? (isMale ? '#34D399' : '#F472B6') : (isLatam ? '#4ECCA3' : '#D4AF37') }}>
            🎧 {voiceLabel}
          </span>
          <button 
            type="button" 
            className="collapsed-speed-btn"
            onClick={onToggleSpeed}
            title="Alternar velocidad / Toggle Speed"
          >
            {currentSpeed === 0.88 ? '0.88x' : '1.0x'}
          </button>
        </div>

        {/* Tildes */}
        <button 
          type="button"
          className="collapsed-mini-btn"
          onClick={onToggleAccentMode}
          title="Tildes: Flexible vs RAE"
        >
          <span 
            style={{ 
              width: '5px', 
              height: '5px', 
              borderRadius: '50%', 
              background: settings.strictAccents ? '#D4AF37' : '#4ECCA3' 
            }} 
          />
          <span>{settings.strictAccents ? 'RAE' : 'Flex'}</span>
        </button>

        {/* Guide */}
        <button 
          type="button"
          className="collapsed-mini-btn"
          onClick={onOpenHelp}
          title="Abrir Guía / Open Instructions"
        >
          ?
        </button>

        {/* Settings */}
        <button 
          type="button"
          className="collapsed-mini-btn"
          onClick={onOpenSettings}
          title="Open Settings"
        >
          ⚙
        </button>

        {/* Expand Trigger Button */}
        <button 
          type="button"
          className="collapsed-expand-btn"
          onClick={onExpand}
          title="Expand Header & Navigation"
        >
          <span>▾ Show Menu / Expand</span>
        </button>
      </div>
    </div>
  );
}
