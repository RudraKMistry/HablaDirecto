import React, { useState, useEffect, Suspense, lazy } from 'react';
import Header from './components/common/Header';
import NavigationTabs from './components/common/NavigationTabs';
import SettingsModal from './components/common/SettingsModal';
import HelpGuideModal from './components/common/HelpGuideModal';
import ApertureBootCurtain from './components/common/ApertureBootCurtain';
import DailyMissionView from './components/mission/DailyMissionView';
const PracticeHub = lazy(() => import('./components/practice/PracticeHub'));
const DialogueSimulator = lazy(() => import('./components/dialogue/DialogueSimulator'));
const SceneReader = lazy(() => import('./components/reader/SceneReader').then((m) => ({ default: m.SceneReader })));
import { 
  getStoredSettings, 
  saveStoredSettings, 
  getStoredProgress 
} from './services/storageService';
import { initVoices } from './services/speechService';
import './App.css';

// Map legacy tabs to new clean 4-pillar navigation structure
const mapLegacyTab = (tab) => {
  if (['fundamento', 'lecciones', 'matriz'].includes(tab)) return 'practice';
  if (tab === 'dialogos') return 'dialogues';
  if (tab === 'lector') return 'reader';
  if (['mission', 'practice', 'dialogues', 'reader'].includes(tab)) return tab;
  return 'mission';
};

function App() {
  const [settings, setSettings] = useState(getStoredSettings);
  const [progress, setProgress] = useState(getStoredProgress);
  const [isBooting, setIsBooting] = useState(false); // Instant boot with zero friction
  const [isHelpOpen, setIsHelpOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  const [activeTab, setActiveTab] = useState(() => {
    const rawHash = window.location.hash.replace('#', '');
    if (rawHash) {
      return mapLegacyTab(rawHash);
    }
    const saved = localStorage.getItem('habladirecto_active_tab');
    return mapLegacyTab(saved || 'mission');
  });

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    try {
      localStorage.setItem('habladirecto_active_tab', tabId);
      window.location.hash = tabId;
    } catch {
      // Ignore storage errors in private browsing
    }
  };

  const [blurValue, setBlurValue] = useState(settings.opticalBlur || 1.0);
  const [_voices, setVoices] = useState([]);

  // Sync background blur CSS variable and storage
  const handleBlurChange = (val) => {
    setBlurValue(val);
    document.documentElement.style.setProperty('--estate-blur', `${val}px`);
    const updated = { ...settings, opticalBlur: val };
    setSettings(updated);
    saveStoredSettings(updated);
  };

  useEffect(() => {
    document.documentElement.style.setProperty('--estate-blur', `${blurValue}px`);
  }, [blurValue]);

  useEffect(() => {
    initVoices((loadedVoices) => {
      setVoices(loadedVoices);
    });
  }, []);

  // Update setting helper
  const handleUpdateSetting = (key, val) => {
    let updated;
    if (typeof key === 'object' && key !== null) {
      updated = { ...settings, ...key };
    } else {
      updated = { ...settings, [key]: val };
    }
    setSettings(updated);
    saveStoredSettings(updated);
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset your accumulated progress? This action cannot be undone.')) {
      localStorage.removeItem('habladirecto_progress');
      window.location.reload();
    }
  };

  return (
    <div className="app-shell">
      {/* Optional Mechanical Aperture Boot Sequence (can be triggered from Settings) */}
      <ApertureBootCurtain 
        isVisible={isBooting} 
        onBootComplete={() => setIsBooting(false)} 
      />

      {/* Atmospheric Background Layer */}
      <div className="app-bg-layer" />
      <div className="app-vignette" />

      <div className="app-content-wrapper">
        <Header 
          settings={settings}
          onUpdateSetting={handleUpdateSetting}
          onOpenSettings={() => setIsSettingsOpen(true)}
          onOpenHelp={() => setIsHelpOpen(true)}
        />

        <NavigationTabs 
          activeTab={activeTab} 
          onTabSelect={handleTabSelect} 
        />

        <main className={`main-stage-container ${activeTab === 'reader' ? 'reader-fullscreen-stage' : ''}`}>
          {/* TAB 01: DAILY MISSION (Guided Step-by-Step Micro-Lessons & Sentence Builder) */}
          {activeTab === 'mission' && (
            <DailyMissionView 
              settings={settings}
              progress={progress}
              onUpdateProgress={setProgress}
              onNavigateTab={handleTabSelect}
            />
          )}

          <Suspense fallback={
            <div className="stage-loading-fallback" role="status" aria-live="polite">
              <div className="stage-loading-spinner" />
              <span>Loading module...</span>
            </div>
          }>
            {/* TAB 02: PRACTICE HUB (Sound & Pronunciation, Verb Matrix, Cloze Drills) */}
            {activeTab === 'practice' && (
              <PracticeHub 
                settings={settings}
                progress={progress}
                onUpdateProgress={setProgress}
                onUpdateSetting={handleUpdateSetting}
              />
            )}

            {/* TAB 03: DIALOGUES (Interactive Branching YA Conversations) */}
            {activeTab === 'dialogues' && (
              <DialogueSimulator 
                settings={settings}
                progress={progress}
                onUpdateProgress={setProgress}
              />
            )}

            {/* TAB 04: STORY READER (The Capstone Novel Reading Experience) */}
            {activeTab === 'reader' && (
              <SceneReader 
                settings={settings}
                progress={progress}
                onUpdateProgress={setProgress}
                onUpdateSetting={handleUpdateSetting}
              />
            )}
          </Suspense>
        </main>
      </div>

      {/* Settings Modal (Houses Optical Blur, Voice Preferences, Audio Speeds, Data Import/Export) */}
      <SettingsModal 
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSetting={handleUpdateSetting}
        onResetProgress={handleResetProgress}
        blurValue={blurValue}
        onBlurChange={handleBlurChange}
        onReplayBoot={() => {
          setIsSettingsOpen(false);
          setIsBooting(true);
        }}
      />

      {/* English User Guide Modal */}
      <HelpGuideModal 
        key={`help-${activeTab}-${isHelpOpen ? 'open' : 'closed'}`}
        isOpen={isHelpOpen}
        onClose={() => setIsHelpOpen(false)}
        initialSection={activeTab === 'mission' ? 'tab1' : activeTab === 'practice' ? 'tab0' : activeTab === 'dialogues' ? 'tab4' : 'tab2'}
      />
    </div>
  );
}

export default App;
