import React, { useState } from 'react';

export default function OpticalFocusTuner({ blurValue, onBlurChange }) {
  const [isExpanded, setIsExpanded] = useState(false);

  const presets = [
    { label: '0.4px Razor', val: 0.4 },
    { label: '0.8px Crisp', val: 0.8 },
    { label: '1.0px Optimal', val: 1.0 },
    { label: '1.5px Soft', val: 1.5 }
  ];

  return (
    <div className={`focus-tuner-container ${isExpanded ? 'expanded' : 'collapsed'}`}>
      <div className="focus-tuner-header-row">
        <div className="focus-tuner-left">
          <span className="focus-tuner-dot"></span>
          <span className="focus-tuner-label">
            ENFOQUE DE MANSIÓN: <strong>{blurValue.toFixed(1)}px</strong>
            <span className="badge-en-sub">· Background Blur</span>
          </span>
        </div>

        <div className="focus-tuner-inline-actions">
          <div className="focus-tuner-mini-presets">
            {presets.map(p => (
              <button
                key={p.val}
                type="button"
                className={`focus-mini-preset-btn ${Math.abs(blurValue - p.val) < 0.08 ? 'active' : ''}`}
                onClick={() => onBlurChange(p.val)}
                title={`Ajustar a ${p.label}`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <button 
            type="button" 
            className="focus-tuner-toggle-btn"
            onClick={() => setIsExpanded(!isExpanded)}
            title={isExpanded ? "Ocultar deslizador / Hide Slider" : "Ajustar con deslizador fino / Fine Slider"}
          >
            {isExpanded ? '▴ Slider' : '▾ Slider'}
          </button>
        </div>
      </div>

      {isExpanded && (
        <div className="focus-tuner-controls-row animate-fade-in">
          <div className="focus-tuner-slider-wrap" style={{ width: '100%', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '11px', color: '#94A3B8', fontFamily: 'var(--font-mono)' }}>
              Calibración Continua:
            </span>
            <input
              type="range"
              min="0"
              max="3"
              step="0.1"
              value={blurValue}
              onChange={(e) => onBlurChange(parseFloat(e.target.value))}
              className="focus-slider"
              aria-label="Calibración de desenfoque de fondo"
            />
            <span className="focus-val-indicator">{blurValue.toFixed(1)}px</span>
          </div>
        </div>
      )}
    </div>
  );
}
