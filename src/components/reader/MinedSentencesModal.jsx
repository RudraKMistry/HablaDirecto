// MinedSentencesModal.jsx — Modal for reviewing sentences mined into the SRS deck
import React from 'react';
import { speakSpanish } from '../../services/speechService';

export const MinedSentencesModal = ({ 
  isOpen, 
  onClose, 
  minedSentences = [], 
  srsDeck = {},
  settings,
  onSelectSentence
}) => {
  if (!isOpen) return null;

  const handlePlaySentence = (sentence) => {
    speakSpanish(sentence.spanish, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || 'es-ES',
      rate: settings?.speechRate || 0.95
    });
  };

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true">
      <div className="modal-card mined-deck-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h3>📚 Oraciones Minadas · Mined SRS Sentences</h3>
            <span style={{ fontSize: '11px', color: 'var(--color-gold-champagne)', fontFamily: 'var(--font-mono)' }}>
              {minedSentences.length} {minedSentences.length === 1 ? 'oración guardada' : 'oraciones guardadas'} en tu mazo de repetición espaciada
            </span>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Cerrar modal">✕</button>
        </div>

        <div className="modal-body" style={{ gap: '16px' }}>
          {minedSentences.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '36px 20px', color: 'var(--color-text-dim)' }}>
              <div style={{ fontSize: '28px', marginBottom: '10px' }}>📖</div>
              <p style={{ color: '#FFF', fontSize: '15px', marginBottom: '6px' }}>
                Aún no has minado ninguna oración
              </p>
              <p style={{ fontSize: '12px', color: '#94A3B8' }}>
                Haz clic en el botón «📥 Minar» en cualquier línea de las escenas para agregarla a tus repasos diarios de SRS.
              </p>
              <p className="text-en-sub" style={{ fontSize: '11.5px', color: '#64748B', marginTop: '4px' }}>
                Click "📥 Minar" on any dramatic line to save it to your active spaced repetition drill deck.
              </p>
            </div>
          ) : (
            <div className="mined-deck-list">
              {minedSentences.map((item) => {
                const srsInfo = srsDeck[item.id] || { reps: 0, interval: 1 };
                return (
                  <div key={item.id} className="mined-item-card">
                    <div className="mined-item-top">
                      <span className="mined-item-speaker">
                        {item.speaker || 'CULPABLES // NOVELA'}
                      </span>
                      <span className="mined-srs-status">
                        SRS Intervalo: {srsInfo.interval || 1}d (Reps: {srsInfo.reps || 0})
                      </span>
                    </div>

                    <div className="mined-item-es">{item.spanish}</div>
                    <div className="mined-item-en">{item.english}</div>

                    <div style={{ display: 'flex', gap: '8px', marginTop: '6px', justifyContent: 'flex-end' }}>
                      <button 
                        className="tool-mini-btn"
                        onClick={() => handlePlaySentence(item)}
                      >
                        🔊 Listen
                      </button>
                      {onSelectSentence && (
                        <button 
                          className="tool-mini-btn"
                          onClick={() => {
                            onSelectSentence(item);
                            onClose();
                          }}
                        >
                          👁 Jump to Scene
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-modal-done" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
