import React, { useState } from 'react';
import PhoneticsStudio from '../foundations/PhoneticsStudio';
import ConjugationMatrixWorkbench from '../matrix/ConjugationMatrixWorkbench';
import ClozeDrillRunner from '../drills/ClozeDrillRunner';
import './practiceHub.css';

export default function PracticeHub({ 
  settings, 
  progress, 
  onUpdateProgress, 
  onUpdateSetting 
}) {
  const [activeSubTab, setActiveSubTab] = useState('phonetics'); // 'phonetics' | 'matrix' | 'cloze'

  return (
    <div className="practice-hub-wrapper">
      {/* Sub-Navigation Bar */}
      <div className="practice-hub-subnav" role="tablist" aria-label="Practice Modules">
        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'phonetics'}
          className={`practice-subtab-btn ${activeSubTab === 'phonetics' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('phonetics')}
        >
          <span className="practice-subtab-icon">🔊</span>
          <span>Sound & Pronunciation</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'matrix'}
          className={`practice-subtab-btn ${activeSubTab === 'matrix' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('matrix')}
        >
          <span className="practice-subtab-icon">⚡</span>
          <span>Verb Conjugation Matrix</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeSubTab === 'cloze'}
          className={`practice-subtab-btn ${activeSubTab === 'cloze' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('cloze')}
        >
          <span className="practice-subtab-icon">🧩</span>
          <span>Sentence Cloze Drills</span>
        </button>
      </div>

      {/* Active Practice Module Content */}
      <div className="practice-hub-content">
        {activeSubTab === 'phonetics' && (
          <PhoneticsStudio 
            settings={settings}
            onUpdateSetting={onUpdateSetting}
          />
        )}

        {activeSubTab === 'matrix' && (
          <ConjugationMatrixWorkbench 
            settings={settings}
            progress={progress}
            onUpdateProgress={onUpdateProgress}
            onUpdateSetting={onUpdateSetting}
          />
        )}

        {activeSubTab === 'cloze' && (
          <ClozeDrillRunner 
            settings={settings}
            progress={progress}
            onUpdateProgress={onUpdateProgress}
            onUpdateSetting={onUpdateSetting}
          />
        )}
      </div>
    </div>
  );
}

