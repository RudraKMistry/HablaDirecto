import React, { useState } from 'react';
import './tabInstructionManual.css';

export default function TabInstructionManual({ 
  tabId, 
  title, 
  subtitle, 
  whyAmIDoingThis,
  quickSteps = [], 
  sections = [],
  defaultExpanded = false 
}) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  return (
    <div className={`tab-manual-container ${isExpanded ? 'is-expanded' : 'is-collapsed'}`}>
      {/* Top Banner Bar */}
      <div className="tab-manual-topbar">
        <div 
          className="tab-manual-headline-group" 
          onClick={() => setIsExpanded(!isExpanded)}
          style={{ cursor: 'pointer' }}
        >
          <div className="tab-manual-badges">
            <span className="manual-badge-primary">STEP-BY-STEP INSTRUCTIONS</span>
            <span className="manual-badge-tab">{tabId}</span>
            {!isExpanded && quickSteps.length > 0 && (
              <span className="manual-badge-steps-count">{quickSteps.length} Pasos Clave / Key Steps</span>
            )}
          </div>
          <h3 className="tab-manual-title">{title}</h3>
          {isExpanded && <p className="tab-manual-subtitle">{subtitle}</p>}
        </div>

        <button 
          type="button" 
          className="tab-manual-toggle-btn"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-expanded={isExpanded}
        >
          <span>{isExpanded ? '▴ Ocultar Guía / Hide Guide' : '▾ Ver Guía & Pasos / View Steps & Why'}</span>
        </button>
      </div>

      {/* Expandable In-Depth Manual (Progressive Disclosure) */}
      {isExpanded && (
        <div className="tab-manual-expanded-body animate-fade-in">
          {/* WHY AM I DOING THIS? / ITS IMPORTANCE CALLOUT */}
          {whyAmIDoingThis && (
            <div className="tab-manual-why-box">
              <div className="why-box-tag">
                <span className="why-pulse-dot"></span>
                <span>WHY AM I DOING THIS? · ITS CRITICAL IMPORTANCE</span>
              </div>
              <div className="why-box-body">
                {typeof whyAmIDoingThis === 'object' && whyAmIDoingThis.reason ? (
                  <>
                    <p className="why-reason-text">
                      <strong>The Linguistic Purpose: </strong>
                      {whyAmIDoingThis.reason}
                    </p>
                    {whyAmIDoingThis.importance && (
                      <p className="why-importance-text">
                        <strong>Why It Matters for Fluency: </strong>
                        {whyAmIDoingThis.importance}
                      </p>
                    )}
                  </>
                ) : (
                  whyAmIDoingThis
                )}
              </div>
            </div>
          )}

          {/* Quick Steps */}
          {quickSteps.length > 0 && (
            <div className="tab-manual-quick-steps">
              {quickSteps.map((step, idx) => (
                <div key={idx} className="quick-step-item">
                  <span className="quick-step-number">{idx + 1}</span>
                  <div className="quick-step-content">
                    <strong>{step.label}</strong>
                    <p>{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Detailed In-Depth Sections Grid */}
          {sections.length > 0 && (
            <div className="tab-manual-sections-grid">
              {sections.map((sec, sIdx) => (
                <div key={sIdx} className="manual-section-card">
                  <div className="manual-section-header">
                    <span className="manual-section-icon">{sec.icon || '📌'}</span>
                    <h4>{sec.title}</h4>
                  </div>
                  <div className="manual-section-content">
                    {sec.content}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="manual-footer-note">
            <span>💡 <strong>Need more help?</strong> Click the <strong>Instructions (Guide)</strong> button in the top header anytime to open the complete system handbook.</span>
            <button 
              type="button"
              className="manual-collapse-footer-btn"
              onClick={() => setIsExpanded(false)}
            >
              Cerrar Guía Detallada / Close Guide
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
