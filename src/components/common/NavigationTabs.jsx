import React, { useEffect, useRef } from 'react';

export default function NavigationTabs({ activeTab, onTabSelect }) {
  const tabs = [
    { 
      id: 'mission', 
      code: '01', 
      icon: '🎯',
      title: 'Daily Mission', 
      tag: 'Step-by-Step Guided Lessons & Practice',
      color: '#D4AF37'
    },
    { 
      id: 'practice', 
      code: '02', 
      icon: '📚',
      title: 'Practice Hub', 
      tag: 'Pronunciation, Verbs & Sentence Drills',
      color: '#38BDF8'
    },
    { 
      id: 'dialogues', 
      code: '03', 
      icon: '💬',
      title: 'Dialogues', 
      tag: 'Real Conversation Scenarios',
      color: '#34D399'
    },
    { 
      id: 'reader', 
      code: '04', 
      icon: '📖',
      title: 'Story Reader', 
      tag: 'Culpa Mía Novel Capstone',
      color: '#A78BFA'
    }
  ];

  const tabRefs = useRef({});
  const indicatorRef = useRef(null);

  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = tabRefs.current[activeTab];
      const indicator = indicatorRef.current;
      if (activeEl && indicator) {
        indicator.style.left = `${activeEl.offsetLeft}px`;
        indicator.style.width = `${activeEl.offsetWidth}px`;
      }
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeTab]);

  return (
    <nav className="navigation-tabs-bar" aria-label="Acquisition Sections">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            ref={(el) => (tabRefs.current[tab.id] = el)}
            className={`nav-tab-button ${isActive ? 'active' : ''}`}
            onClick={() => onTabSelect(tab.id)}
          >
            <div className="tab-left-indicator">
              <span className="tab-code">{tab.icon || tab.code}</span>
              <span className="tab-dot" style={{ background: tab.color }}></span>
            </div>
            <div className="tab-text-group">
              <span className="tab-title">
                {tab.title}
              </span>
              <span className="tab-subtag">{tab.tag}</span>
            </div>
          </button>
        );
      })}

      {/* The Sliding Gold Underline Indicator */}
      <div className="tab-sliding-indicator" ref={indicatorRef}></div>
    </nav>
  );
}
