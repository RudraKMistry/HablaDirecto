// SceneReader.jsx — Graded YA Novel Scene Reader (Culpa Mía Edition)
// Immersive Atelier Éditorial Movable & Resizable Architecture with Background Scenes
// Features: Single-paragraph pagination, background image toggle, Zen fullscreen immersion, and bookmark persistence
import React, { useState, useEffect, useRef } from 'react';
import { NOVEL_CHAPTERS } from '../../data/novelChaptersData';
import { READER_SCENE_MAP } from '../../data/canonicalScenesData';
import { speakSpanish, stopSpeech } from '../../services/speechService';
import { saveStoredProgress } from '../../services/storageService';
import { WordGlossDrawer } from './WordGlossDrawer';
import { MinedSentencesModal } from './MinedSentencesModal';
import './reader.css';

// External date helper to keep component render pure
const getNowIso = () => new Date().toISOString();

export const SceneReader = ({ settings, progress, onUpdateProgress, _onUpdateSetting }) => {
  // Navigation State
  const [selectedChapterIdx, setSelectedChapterIdx] = useState(0);
  const [selectedSceneIdx, setSelectedSceneIdx] = useState(0);
  const [currentParagraphIdx, setCurrentParagraphIdx] = useState(0);

  // Immersion & Visual Toggles
  const [showBackground, setShowBackground] = useState(true);
  const [isZenMode, setIsZenMode] = useState(false);
  const [bookmarkToast, setBookmarkToast] = useState(null);

  // Pedagogical Toggles
  const [showSubtitles, setShowSubtitles] = useState(true);
  const [showGrammar, setShowGrammar] = useState(true);

  // Audio & Interaction State
  const [playingSentenceId, setPlayingSentenceId] = useState(null);
  const [selectedTokenInfo, setSelectedTokenInfo] = useState(null);
  const [isMinedModalOpen, setIsMinedModalOpen] = useState(false);

  // Customization & Movable Card State
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [cardOpacity, setCardOpacity] = useState(88); // 0 to 100
  const [cardBlur, setCardBlur] = useState(0); // 0 to 100
  const [proseFontSize, setProseFontSize] = useState(21);
  const [activePreset, setActivePreset] = useState('bottom');

  // DOM Refs for tactile dragging and 8-way resizing
  const stageRef = useRef(null);
  const cardRef = useRef(null);
  const isDraggingRef = useRef(false);
  const isResizingRef = useRef(false);
  const resizeDirRef = useRef('');
  const dragStartRef = useRef({ x: 0, y: 0, left: 0, top: 0, w: 0, h: 0 });
  const activeChapterPillRef = useRef(null);

  // Chapter label helper
  const formatChapterLabel = (chap) => {
    if (!chap) return '';
    if (chap.chapterNum === 0) return 'Prologue';
    if (chap.chapterNum === 50) return 'Epilogue';
    return `Ch. ${chap.chapterNum}`;
  };

  // Current Novel Chapter, Scene & Paragraph
  const currentChapter = NOVEL_CHAPTERS[selectedChapterIdx] || NOVEL_CHAPTERS[0];
  const currentScene = currentChapter?.scenes?.[selectedSceneIdx] || currentChapter?.scenes?.[0] || { paragraphs: [] };
  const totalParagraphs = currentScene?.paragraphs ? currentScene.paragraphs.length : 1;
  const currentParagraph = currentScene?.paragraphs && currentScene.paragraphs[currentParagraphIdx]
    ? currentScene.paragraphs[currentParagraphIdx]
    : currentScene?.paragraphs?.[0];

  // Auto-scroll chapter pill into view when chapter changes
  useEffect(() => {
    if (activeChapterPillRef.current) {
      activeChapterPillRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center'
      });
    }
  }, [selectedChapterIdx]);

  // Resolve background image (prioritizing canonical 16:9 novel backgrounds)
  const getSceneBackgroundImg = () => {
    if (READER_SCENE_MAP && READER_SCENE_MAP[currentScene.id]) return READER_SCENE_MAP[currentScene.id];
    return currentScene.cinematicImg || '/scenes/bg_01_coastal_highway_day.jpg';
  };

  // Mined sentences state
  const minedSentences = progress?.minedSentences || [];
  const srsDeck = progress?.srsDeck || {};

  const isSentenceMined = (sentenceId) => {
    return minedSentences.some((item) => item.id === sentenceId);
  };

  const handleToggleMineSentence = (sentence) => {
    const isMined = isSentenceMined(sentence.id);
    let updatedMined;
    let updatedSrsDeck = { ...srsDeck };

    if (isMined) {
      updatedMined = minedSentences.filter((item) => item.id !== sentence.id);
      delete updatedSrsDeck[sentence.id];
    } else {
      const nowIso = getNowIso();
      const newMinedItem = {
        id: sentence.id,
        sceneId: currentScene.id,
        chapterNum: currentChapter.chapterNum,
        spanish: sentence.spanish,
        english: sentence.english,
        speaker: currentChapter.pov,
        minedAt: nowIso
      };
      updatedMined = [newMinedItem, ...minedSentences];
      updatedSrsDeck[sentence.id] = {
        reps: 0,
        interval: 1,
        ef: 2.5,
        type: 'mined_sentence',
        lastReviewed: null,
        nextReviewDate: nowIso.split('T')[0]
      };
    }

    const updatedProgress = {
      ...progress,
      minedSentences: updatedMined,
      srsDeck: updatedSrsDeck
    };

    onUpdateProgress(updatedProgress);
    saveStoredProgress(updatedProgress);
  };

  const handlePlaySentence = (sentence) => {
    stopSpeech();
    setPlayingSentenceId(sentence.id);

    speakSpanish(sentence.spanish, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || 'es-ES',
      rate: settings?.speechRate || 0.92,
      onEnd: () => setPlayingSentenceId(null),
      onError: () => setPlayingSentenceId(null)
    });
  };

  // Paragraph Navigation Handlers
  const handleNextParagraph = () => {
    stopSpeech();
    setPlayingSentenceId(null);
    setSelectedTokenInfo(null);

    if (currentParagraphIdx < totalParagraphs - 1) {
      setCurrentParagraphIdx((prev) => prev + 1);
    } else if (selectedSceneIdx < currentChapter.scenes.length - 1) {
      setSelectedSceneIdx((prev) => prev + 1);
      setCurrentParagraphIdx(0);
    } else if (selectedChapterIdx < NOVEL_CHAPTERS.length - 1) {
      setSelectedChapterIdx((prev) => prev + 1);
      setSelectedSceneIdx(0);
      setCurrentParagraphIdx(0);
    }
  };

  const handlePrevParagraph = () => {
    stopSpeech();
    setPlayingSentenceId(null);
    setSelectedTokenInfo(null);

    if (currentParagraphIdx > 0) {
      setCurrentParagraphIdx((prev) => prev - 1);
    } else if (selectedSceneIdx > 0) {
      const prevScene = currentChapter.scenes[selectedSceneIdx - 1];
      setSelectedSceneIdx((prev) => prev - 1);
      setCurrentParagraphIdx(Math.max(0, (prevScene.paragraphs?.length || 1) - 1));
    } else if (selectedChapterIdx > 0) {
      const prevChap = NOVEL_CHAPTERS[selectedChapterIdx - 1];
      const prevScene = prevChap.scenes[prevChap.scenes.length - 1];
      setSelectedChapterIdx((prev) => prev - 1);
      setSelectedSceneIdx(prevChap.scenes.length - 1);
      setCurrentParagraphIdx(Math.max(0, (prevScene.paragraphs?.length || 1) - 1));
    }
  };

  const handleSkipAhead = (count = 3) => {
    stopSpeech();
    setPlayingSentenceId(null);
    setSelectedTokenInfo(null);
    const target = Math.min(totalParagraphs - 1, currentParagraphIdx + count);
    setCurrentParagraphIdx(target);
  };

  const handleJumpToParagraph = (idx) => {
    stopSpeech();
    setPlayingSentenceId(null);
    setSelectedTokenInfo(null);
    setCurrentParagraphIdx(Math.max(0, Math.min(totalParagraphs - 1, idx)));
  };

  // Bookmark / Save Progress Handlers
  const handleSaveBookmark = () => {
    const bookmark = {
      chapterIdx: selectedChapterIdx,
      sceneIdx: selectedSceneIdx,
      paragraphIdx: currentParagraphIdx,
      chapterNum: currentChapter.chapterNum,
      chapterTitle: currentChapter.title,
      sceneTitle: currentScene.title,
      savedAt: getNowIso()
    };
    const updatedProgress = {
      ...progress,
      readerBookmark: bookmark
    };
    onUpdateProgress(updatedProgress);
    saveStoredProgress(updatedProgress);
    setBookmarkToast(
      `🔖 Bookmark saved at ${formatChapterLabel(currentChapter)}, Scene ${selectedSceneIdx + 1}, Paragraph ${currentParagraphIdx + 1}`
    );
    setTimeout(() => setBookmarkToast(null), 3800);
  };

  const handleResumeBookmark = () => {
    const bm = progress?.readerBookmark;
    if (!bm) return;
    stopSpeech();
    setPlayingSentenceId(null);
    setSelectedTokenInfo(null);

    const safeChap = Math.min(NOVEL_CHAPTERS.length - 1, Math.max(0, bm.chapterIdx ?? 0));
    const targetChap = NOVEL_CHAPTERS[safeChap];
    const safeScene = Math.min(targetChap.scenes.length - 1, Math.max(0, bm.sceneIdx ?? 0));
    const targetScene = targetChap.scenes[safeScene];
    const safePara = Math.min((targetScene.paragraphs?.length || 1) - 1, Math.max(0, bm.paragraphIdx ?? 0));

    setSelectedChapterIdx(safeChap);
    setSelectedSceneIdx(safeScene);
    setCurrentParagraphIdx(safePara);
  };

  const savedBm = progress?.readerBookmark;
  const isAtBookmark =
    savedBm &&
    savedBm.chapterIdx === selectedChapterIdx &&
    savedBm.sceneIdx === selectedSceneIdx &&
    savedBm.paragraphIdx === currentParagraphIdx;

  // Zen Mode / Fullscreen Toggle
  const handleToggleZenMode = () => {
    if (!isZenMode) {
      setIsZenMode(true);
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } else {
      setIsZenMode(false);
      if (document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    }
  };

  // Synchronize fullscreen exit if user presses Esc in browser
  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement && isZenMode) {
        setIsZenMode(false);
      }
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, [isZenMode]);

  // Global Keyboard Navigation (Arrows & Escape)
  const keyHandlersRef = useRef({ handleNextParagraph, handlePrevParagraph, isZenMode });
  useEffect(() => {
    keyHandlersRef.current = { handleNextParagraph, handlePrevParagraph, isZenMode };
  });

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (['INPUT', 'TEXTAREA', 'SELECT'].includes(e.target.tagName)) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        keyHandlersRef.current.handleNextParagraph();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        keyHandlersRef.current.handlePrevParagraph();
      } else if (e.key === 'Escape' && keyHandlersRef.current.isZenMode) {
        setIsZenMode(false);
        if (document.fullscreenElement) {
          document.exitFullscreen().catch(() => {});
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Preset Layout positioning for Movable Card
  const updateCardPositionDOM = (preset) => {
    const card = cardRef.current;
    const stage = stageRef.current;
    if (!card || !stage) return;

    const stageW = stage.clientWidth;
    const stageH = stage.clientHeight;

    // On narrow mobile screens, let CSS handle responsive docked card sizing cleanly
    if (typeof window !== 'undefined' && window.innerWidth <= 768) {
      card.style.width = '';
      card.style.height = '';
      card.style.left = '';
      card.style.top = '';
      card.style.margin = '';
      card.style.transform = '';
      return;
    }

    card.style.transition = 'all 0.28s cubic-bezier(0.16, 1, 0.3, 1)';
    card.style.margin = '0';
    card.style.transform = 'none';

    if (preset === 'bottom') {
      const w = Math.max(300, Math.min(920, stageW - 40));
      const h = Math.round(stageH * 0.54);
      card.style.width = `${w}px`;
      card.style.height = `${h}px`;
      card.style.left = `${Math.max(12, Math.round((stageW - w) / 2))}px`;
      card.style.top = `${Math.max(12, stageH - h - 24)}px`;
    } else if (preset === 'center') {
      const w = Math.max(300, Math.min(880, stageW - 40));
      const h = Math.round(stageH * 0.62);
      card.style.width = `${w}px`;
      card.style.height = `${h}px`;
      card.style.left = `${Math.max(12, Math.round((stageW - w) / 2))}px`;
      card.style.top = `${Math.max(12, Math.round((stageH - h) / 2))}px`;
    } else if (preset === 'left') {
      const w = Math.max(300, Math.min(620, Math.round(stageW * 0.48)));
      card.style.width = `${w}px`;
      card.style.height = `${stageH - 48}px`;
      card.style.left = `24px`;
      card.style.top = `24px`;
    } else if (preset === 'right') {
      const w = Math.max(300, Math.min(620, Math.round(stageW * 0.48)));
      card.style.width = `${w}px`;
      card.style.height = `${stageH - 48}px`;
      card.style.left = `${Math.max(12, stageW - w - 24)}px`;
      card.style.top = `24px`;
    } else if (preset === 'wide') {
      card.style.width = `${stageW - 60}px`;
      card.style.height = `${stageH - 60}px`;
      card.style.left = `30px`;
      card.style.top = `30px`;
    }

    setTimeout(() => {
      if (card) card.style.transition = '';
    }, 300);
  };

  const applyLayoutPreset = (preset) => {
    setActivePreset(preset);
    updateCardPositionDOM(preset);
  };

  // Initialize card position at bottom center on mount or scene change
  useEffect(() => {
    updateCardPositionDOM('bottom');
  }, [selectedChapterIdx, selectedSceneIdx]);

  // Re-clamp movable card on viewport resize (desktop/tablet) and reset on mobile
  useEffect(() => {
    const handleResize = () => updateCardPositionDOM(activePreset);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [activePreset]);

  // Global mousemove and mouseup listeners for dragging and 8-way resizing
  useEffect(() => {
    const handleMouseMove = (e) => {
      const card = cardRef.current;
      const stage = stageRef.current;
      if (!card || !stage) return;

      if (isDraggingRef.current) {
        const deltaX = e.clientX - dragStartRef.current.x;
        const deltaY = e.clientY - dragStartRef.current.y;

        let newL = dragStartRef.current.left + deltaX;
        let newT = dragStartRef.current.top + deltaY;

        const maxL = stage.clientWidth - card.offsetWidth;
        const maxT = stage.clientHeight - card.offsetHeight;

        newL = Math.max(0, Math.min(Math.max(0, maxL), newL));
        newT = Math.max(0, Math.min(Math.max(0, maxT), newT));

        card.style.left = `${newL}px`;
        card.style.top = `${newT}px`;
      } else if (isResizingRef.current && resizeDirRef.current) {
        const deltaX = e.clientX - dragStartRef.current.x;
        const deltaY = e.clientY - dragStartRef.current.y;
        const dir = resizeDirRef.current;

        let newW = dragStartRef.current.w;
        let newH = dragStartRef.current.h;
        let newL = dragStartRef.current.left;
        let newT = dragStartRef.current.top;

        const stageW = stage.clientWidth;
        const stageH = stage.clientHeight;

        if (dir.includes('e')) {
          newW = Math.max(400, Math.min(stageW - dragStartRef.current.left - 10, dragStartRef.current.w + deltaX));
        }
        if (dir.includes('s')) {
          newH = Math.max(200, Math.min(stageH - dragStartRef.current.top - 10, dragStartRef.current.h + deltaY));
        }
        if (dir.includes('w')) {
          const possibleW = dragStartRef.current.w - deltaX;
          if (possibleW >= 400 && dragStartRef.current.left + deltaX >= 0) {
            newW = possibleW;
            newL = dragStartRef.current.left + deltaX;
          }
        }
        if (dir.includes('n')) {
          const possibleH = dragStartRef.current.h - deltaY;
          if (possibleH >= 200 && dragStartRef.current.top + deltaY >= 0) {
            newH = possibleH;
            newT = dragStartRef.current.top + deltaY;
          }
        }

        card.style.width = `${newW}px`;
        card.style.height = `${newH}px`;
        card.style.left = `${newL}px`;
        card.style.top = `${newT}px`;
      }
    };

    const handleMouseUp = () => {
      if (isDraggingRef.current) {
        isDraggingRef.current = false;
        if (cardRef.current) cardRef.current.classList.remove('is-dragging');
        document.body.style.userSelect = '';
      }
      if (isResizingRef.current) {
        isResizingRef.current = false;
        if (cardRef.current) cardRef.current.classList.remove('is-dragging');
        resizeDirRef.current = '';
        document.body.style.userSelect = '';
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, []);

  // Drag start handler
  const handleHeaderMouseDown = (e) => {
    if (e.target.closest('button') || e.target.closest('.card-customizer-popover')) return;
    const card = cardRef.current;
    if (!card) return;

    isDraggingRef.current = true;
    card.classList.add('is-dragging');
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      left: card.offsetLeft,
      top: card.offsetTop,
      w: card.offsetWidth,
      h: card.offsetHeight
    };
    document.body.style.userSelect = 'none';
  };

  // Resize start handler
  const handleResizeMouseDown = (e, dir) => {
    e.stopPropagation();
    const card = cardRef.current;
    if (!card) return;

    isResizingRef.current = true;
    resizeDirRef.current = dir;
    card.classList.add('is-dragging');
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      left: card.offsetLeft,
      top: card.offsetTop,
      w: card.offsetWidth,
      h: card.offsetHeight
    };
    document.body.style.userSelect = 'none';
  };

  return (
    <div className={`scene-reader-container animate-fade-in ${isZenMode ? 'is-zen-mode' : ''}`}>
      {/* Zen Mode Floating Exit Button */}
      {isZenMode && (
        <button
          className="zen-floating-exit-btn"
          onClick={handleToggleZenMode}
          title="Exit distraction-free fullscreen mode (Esc)"
        >
          ✕ Exit Fullscreen (Esc)
        </button>
      )}

      {/* Bookmark Saved Notification Toast */}
      {bookmarkToast && (
        <div className="bookmark-saved-toast animate-slide-in">
          <span>{bookmarkToast}</span>
        </div>
      )}

      {/* Capstone Story Reader Welcome Banner */}
      {!isZenMode && (
        <div className="reader-capstone-banner" style={{
          background: 'rgba(18, 22, 30, 0.92)',
          borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
          padding: '8px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          color: '#E2E8F0',
          fontSize: '0.86rem',
          flexWrap: 'wrap',
          gap: '8px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ fontSize: '1.15rem' }}>📖</span>
            <span>
              <strong style={{ color: '#D4AF37' }}>Capstone Novel Reader:</strong> Applying your acquired Spanish on authentic text from <em>Culpa Mía</em> (Mercedes Ron).
            </span>
          </div>
          <span style={{ fontSize: '0.82rem', color: '#93C5FD' }}>
            💡 Click any word for instant English translation & native audio
          </span>
        </div>
      )}

      {/* 1. Sleek Cinema Control Bar */}
      <div className="reader-cinema-topbar">
        {/* Left: Chapter Selector Dropdown & Scrollable Pills */}
        <div className="cinema-topbar-left">
          <span className="cinema-topbar-tag">CULPA MÍA</span>

          {/* Quick Chapter Scrubber Select for fast jump */}
          <select
            className="cinema-chapter-select"
            value={selectedChapterIdx}
            onChange={(e) => {
              const idx = Number(e.target.value);
              setSelectedChapterIdx(idx);
              setSelectedSceneIdx(0);
              setCurrentParagraphIdx(0);
              setSelectedTokenInfo(null);
              stopSpeech();
            }}
            title="Jump directly to any chapter in the novel"
          >
            {NOVEL_CHAPTERS.map((chap, idx) => (
              <option key={chap.chapterNum} value={idx}>
                {formatChapterLabel(chap)} // {chap.pov} — {chap.title.includes(':') ? chap.title.split(':')[1]?.trim() : chap.title}
              </option>
            ))}
          </select>

          <div className="cinema-chapter-pills">
            {NOVEL_CHAPTERS.map((chap, idx) => {
              const isActive = idx === selectedChapterIdx;
              return (
                <button
                  key={chap.chapterNum}
                  ref={isActive ? activeChapterPillRef : null}
                  className={`cinema-chapter-btn ${isActive ? 'active' : ''}`}
                  onClick={() => {
                    setSelectedChapterIdx(idx);
                    setSelectedSceneIdx(0);
                    setCurrentParagraphIdx(0);
                    setSelectedTokenInfo(null);
                    stopSpeech();
                  }}
                  title={chap.titleEn}
                >
                  {formatChapterLabel(chap)} // {chap.pov}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center: Scenes within current chapter & Bookmark Resume Banner */}
        <div className="cinema-topbar-center">
          <span className="cinema-scene-label">SCENE:</span>
          {currentChapter.scenes.map((sc, scIdx) => (
            <button
              key={sc.id}
              className={`cinema-scene-btn ${scIdx === selectedSceneIdx ? 'active' : ''}`}
              onClick={() => {
                setSelectedSceneIdx(scIdx);
                setCurrentParagraphIdx(0);
                setSelectedTokenInfo(null);
                stopSpeech();
              }}
            >
              {sc.title.includes(':') ? sc.title.split(':')[1]?.trim() : sc.title}
            </button>
          ))}

          {/* Quick Resume from Saved Bookmark Chip */}
          {savedBm && !isAtBookmark && (
            <button
              className="bookmark-resume-chip"
              onClick={handleResumeBookmark}
              title={`Resume from saved bookmark: Ch. ${savedBm.chapterNum || savedBm.chapterIdx + 1}, Scene ${savedBm.sceneIdx + 1}, Paragraph ${savedBm.paragraphIdx + 1}`}
            >
              🔖 Resume (P.{savedBm.paragraphIdx + 1})
            </button>
          )}
        </div>

        {/* Right: Background Toggle, Zen Fullscreen, Bookmark, Art Style & SRS Deck */}
        <div className="cinema-topbar-right">
          {/* Background Image Toggle Button */}
          <button
            className={`cinema-art-btn ${showBackground ? 'active' : ''}`}
            onClick={() => setShowBackground(!showBackground)}
            title={showBackground ? 'Hide background image for pure imagination reading' : 'Show scene background image'}
          >
            {showBackground ? '🖼 Background ON' : '🌑 Background OFF'}
          </button>

          {/* Zen Fullscreen Button */}
          <button
            className={`cinema-art-btn ${isZenMode ? 'active' : ''}`}
            onClick={handleToggleZenMode}
            title="Distraction-free fullscreen reading (Zen Mode)"
          >
            ⛶ Fullscreen
          </button>

          {/* Bookmark Button */}
          <button
            className="cinema-bookmark-btn"
            onClick={handleSaveBookmark}
            title="Save reading bookmark at this paragraph"
          >
            {isAtBookmark ? '🔖 Bookmarked' : '🔖 Bookmark'}
          </button>

          <button
            className="cinema-srs-btn"
            onClick={() => setIsMinedModalOpen(true)}
            title="Open Spaced Repetition SRS Deck"
          >
            📚 SRS ({minedSentences.length})
          </button>
        </div>
      </div>

      {/* 2. Main Visual Scene Stage with Freely Movable & Resizable Atelier Card */}
      <div className={`atelier-stage-viewport ${!showBackground ? 'bg-disabled' : ''}`} ref={stageRef}>
        {/* Animated Ken Burns Background Scene with Smooth Fade */}
        <div
          className={`atelier-kenburns-bg ${!showBackground ? 'bg-hidden' : ''}`}
          style={{ backgroundImage: `url('${getSceneBackgroundImg()}')` }}
        />
        <div className="atelier-stage-vignette" />

        {/* The Movable & Resizable Atelier Reading Card */}
        <div
          className="atelier-movable-card"
          ref={cardRef}
          style={{
            '--card-opacity': cardOpacity / 100,
            '--card-blur': `${cardBlur}px`,
            '--prose-font-size': `${proseFontSize}px`
          }}
        >
          {/* 8-Way Directional Resizing Handles */}
          <div className="card-resize-handle handle-n" onMouseDown={(e) => handleResizeMouseDown(e, 'n')} />
          <div className="card-resize-handle handle-s" onMouseDown={(e) => handleResizeMouseDown(e, 's')} />
          <div className="card-resize-handle handle-e" onMouseDown={(e) => handleResizeMouseDown(e, 'e')} />
          <div className="card-resize-handle handle-w" onMouseDown={(e) => handleResizeMouseDown(e, 'w')} />
          <div className="card-resize-handle handle-ne" onMouseDown={(e) => handleResizeMouseDown(e, 'ne')} />
          <div className="card-resize-handle handle-nw" onMouseDown={(e) => handleResizeMouseDown(e, 'nw')} />
          <div className="card-resize-handle handle-se" onMouseDown={(e) => handleResizeMouseDown(e, 'se')} />
          <div className="card-resize-handle handle-sw" onMouseDown={(e) => handleResizeMouseDown(e, 'sw')} />

          {/* Corner Visual Markers */}
          <div className="corner-marker corner-marker-se">◢</div>
          <div className="corner-marker corner-marker-sw">◣</div>
          <div className="corner-marker corner-marker-ne">◥</div>
          <div className="corner-marker corner-marker-nw">◤</div>

          {/* Drag Grab Header */}
          <div
            className="atelier-card-move-header"
            onMouseDown={handleHeaderMouseDown}
            title="Click and drag to move card freely across screen"
          >
            <div className="card-header-left">
              <span className="move-drag-grip">⠿</span>
              <span className="card-header-tag">
                {currentChapter.pov} // {formatChapterLabel(currentChapter).toUpperCase()}
              </span>
              <span className="card-free-move-pill">
                PARAGRAPH {currentParagraphIdx + 1} OF {totalParagraphs}
              </span>
            </div>

            <div className="card-header-actions">
              {/* Quick Background Toggle inside card */}
              <button
                className={`btn-snap-reset ${showBackground ? 'active' : ''}`}
                onClick={() => setShowBackground(!showBackground)}
                title={showBackground ? 'Hide background image' : 'Show background image'}
              >
                {showBackground ? '🖼 Background' : '🌑 Dark Canvas'}
              </button>

              {/* Quick Zen Fullscreen inside card */}
              <button
                className={`btn-snap-reset ${isZenMode ? 'active' : ''}`}
                onClick={handleToggleZenMode}
                title="Enter distraction-free fullscreen"
              >
                ⛶ Fullscreen
              </button>

              {/* Bookmark inside card */}
              <button
                className={`btn-snap-reset ${isAtBookmark ? 'active' : ''}`}
                onClick={handleSaveBookmark}
                title="Save bookmark at this paragraph"
              >
                {isAtBookmark ? '🔖 Bookmarked' : '🔖 Bookmark'}
              </button>

              <button
                className={`btn-snap-reset ${showSubtitles ? 'active' : ''}`}
                onClick={() => setShowSubtitles(!showSubtitles)}
                title="Show or hide English subtitles"
              >
                👁 Subtitles
              </button>

              <button
                className={`btn-snap-reset ${showGrammar ? 'active' : ''}`}
                onClick={() => setShowGrammar(!showGrammar)}
                title="Highlight Preterite vs Imperfect verbs"
              >
                💡 Grammar
              </button>

              <button
                className={`btn-snap-reset ${isCustomizerOpen ? 'active' : ''}`}
                onClick={() => setIsCustomizerOpen(!isCustomizerOpen)}
                title="Open style customization panel"
              >
                ⚙ Style
              </button>

              <button
                className="btn-snap-reset"
                onClick={() => applyLayoutPreset('bottom')}
                title="Reset to bottom center position"
              >
                ↺ Center
              </button>
            </div>
          </div>

          {/* Card Reading Body: Single Paragraph Literary Prose */}
          <div className="atelier-card-body">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '6px' }}>
              <div className="atelier-chapter-tag" style={{ marginBottom: 0 }}>
                {currentScene.title} · {currentScene.location}
              </div>
              <div style={{ fontSize: '11px', color: 'var(--color-gold-champagne)', fontFamily: 'var(--font-mono)' }}>
                Mercedes Ron · Culpa Mía
              </div>
            </div>

            <h2 className="atelier-title" style={{ fontSize: '22px', marginBottom: '14px' }}>
              {currentChapter.title}
            </h2>

            {/* Focused Single Paragraph Stream */}
            <div className="atelier-prose-stream">
              {currentParagraph ? (
                <div className="atelier-prose-paragraph-block" style={{ marginBottom: '10px' }}>
                  {currentParagraph.sentences?.map((sent) => {
                    const isPlaying = playingSentenceId === sent.id;
                    return (
                      <div
                        key={sent.id}
                        className="atelier-sentence-unit"
                        style={{ marginBottom: showSubtitles ? '14px' : '8px' }}
                      >
                        <div className="atelier-sentence-es-row">
                          <span className="atelier-sentence-text">
                            {sent.tokens?.map((token, tIdx) => {
                              let tenseClass = '';
                              if (showGrammar) {
                                if (token.tense === 'pret' || token.tense === 'preterite') tenseClass = 'highlight-preterite';
                                if (token.tense === 'imp' || token.tense === 'imperfect') tenseClass = 'highlight-imperfect';
                              }
                              return (
                                <span
                                  key={`${sent.id}_t${tIdx}`}
                                  className={`word-token-wrap ${tenseClass} ${selectedTokenInfo?.token === token ? 'selected' : ''}`}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    const rect = e.currentTarget.getBoundingClientRect();
                                    setSelectedTokenInfo({ token, sentence: sent, anchorRect: rect });
                                  }}
                                  title={`Click to view translation, meaning & pronunciation: ${token.text}`}
                                >
                                  {token.text}{' '}
                                </span>
                              );
                            })}
                          </span>

                          {/* Sentence Micro-Tools on Hover */}
                          <span className="sentence-action-pill-group">
                            <button
                              className={`sentence-action-pill ${isSentenceMined(sent.id) ? 'is-mined' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handleToggleMineSentence(sent);
                              }}
                              title={isSentenceMined(sent.id) ? 'Saved to SRS deck' : 'Mine sentence to SRS'}
                            >
                              {isSentenceMined(sent.id) ? '✓ Saved' : '📥 Mine'}
                            </button>
                            <button
                              className={`sentence-action-pill ${isPlaying ? 'is-playing' : ''}`}
                              onClick={(e) => {
                                e.stopPropagation();
                                handlePlaySentence(sent);
                              }}
                              title="Listen to full sentence audio"
                            >
                              {isPlaying ? '⏸' : '▶'} Listen
                            </button>
                          </span>
                        </div>

                        {/* Bilingual English Subtitles (Directly beneath each sentence) */}
                        {showSubtitles && sent.english && (
                          <div className="atelier-en-translation-sub">
                            "{sent.english}"
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ color: '#94A3B8', fontStyle: 'italic', padding: '20px' }}>
                  No text available for this paragraph.
                </div>
              )}
            </div>

            {/* Paragraph Navigation & Skip Ahead Toolbar */}
            <div className="paragraph-pager-toolbar">
              <div className="pager-controls-left">
                <button
                  className="pager-nav-btn"
                  onClick={handlePrevParagraph}
                  disabled={currentParagraphIdx === 0 && selectedSceneIdx === 0 && selectedChapterIdx === 0}
                  title="Previous paragraph (Left Arrow key)"
                >
                  ◂ Previous
                </button>

                <div className="pager-indicator-group">
                  <span className="pager-counter-badge">
                    Paragraph {currentParagraphIdx + 1} of {totalParagraphs}
                  </span>

                  {/* Direct Jump Scrubber */}
                  <select
                    className="pager-jump-select"
                    value={currentParagraphIdx}
                    onChange={(e) => handleJumpToParagraph(Number(e.target.value))}
                    title="Jump directly to any paragraph in this scene"
                  >
                    {currentScene.paragraphs?.map((_, pIdx) => (
                      <option key={pIdx} value={pIdx}>
                        Paragraph {pIdx + 1}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="pager-controls-right">
                {/* Skip Ahead +3 paragraphs */}
                {currentParagraphIdx + 3 < totalParagraphs && (
                  <button
                    className="pager-skip-btn"
                    onClick={() => handleSkipAhead(3)}
                    title="Skip 3 paragraphs ahead"
                  >
                    ⏭ +3 Paragraphs
                  </button>
                )}

                {/* Next Paragraph or Next Scene Button */}
                {currentParagraphIdx < totalParagraphs - 1 ? (
                  <button
                    className="pager-nav-btn primary-advance"
                    onClick={handleNextParagraph}
                    title="Next paragraph (Right Arrow key)"
                  >
                    Next ▸
                  </button>
                ) : (
                  <button
                    className="pager-nav-btn primary-advance"
                    onClick={handleNextParagraph}
                    title="Advance to next scene in the novel"
                  >
                    Next Scene ▸
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Floating Customization Island Popover */}
          {isCustomizerOpen && (
            <div className="card-customizer-popover" onClick={(e) => e.stopPropagation()}>
              <div className="customizer-title-row">
                <div className="customizer-title">
                  <span>⚙ Card Customization</span>
                </div>
                <button className="btn-close-pop" onClick={() => setIsCustomizerOpen(false)}>
                  ✕
                </button>
              </div>

              <div className="customizer-section-title">📍 Quick Layout Presets</div>
              <div className="customizer-pill-row">
                <button
                  className={`customizer-pill-btn ${activePreset === 'bottom' ? 'active' : ''}`}
                  onClick={() => applyLayoutPreset('bottom')}
                >
                  ⬇ Bottom
                </button>
                <button
                  className={`customizer-pill-btn ${activePreset === 'center' ? 'active' : ''}`}
                  onClick={() => applyLayoutPreset('center')}
                >
                  ⏺ Center
                </button>
                <button
                  className={`customizer-pill-btn ${activePreset === 'left' ? 'active' : ''}`}
                  onClick={() => applyLayoutPreset('left')}
                >
                  ⬅ Left
                </button>
                <button
                  className={`customizer-pill-btn ${activePreset === 'right' ? 'active' : ''}`}
                  onClick={() => applyLayoutPreset('right')}
                >
                  ➡ Right
                </button>
                <button
                  className={`customizer-pill-btn ${activePreset === 'wide' ? 'active' : ''}`}
                  onClick={() => applyLayoutPreset('wide')}
                >
                  ⛶ Wide
                </button>
              </div>

              {/* Glass Opacity Slider: 0 to 100 */}
              <div className="customizer-slider-group">
                <div className="customizer-slider-header">
                  <span className="customizer-section-title" style={{ margin: 0 }}>
                    🪟 GLASS OPACITY
                  </span>
                  <span className="customizer-val-badge">{cardOpacity}%</span>
                </div>
                <input
                  type="range"
                  className="luxury-slider"
                  min="0"
                  max="100"
                  value={cardOpacity}
                  step="1"
                  onChange={(e) => setCardOpacity(Number(e.target.value))}
                  onMouseDown={(e) => e.stopPropagation()}
                />
                <div className="slider-endpoints">
                  <span>0% (Transparent)</span>
                  <span>50%</span>
                  <span>100% (Solid)</span>
                </div>
              </div>

              {/* Backdrop Blur Slider: 0 to 100 */}
              <div className="customizer-slider-group">
                <div className="customizer-slider-header">
                  <span className="customizer-section-title" style={{ margin: 0 }}>
                    🌫 BACKDROP BLUR
                  </span>
                  <span className="customizer-val-badge">{cardBlur}px</span>
                </div>
                <input
                  type="range"
                  className="luxury-slider"
                  min="0"
                  max="100"
                  value={cardBlur}
                  step="1"
                  onChange={(e) => setCardBlur(Number(e.target.value))}
                  onMouseDown={(e) => e.stopPropagation()}
                />
                <div className="slider-endpoints">
                  <span>0px (Sharp)</span>
                  <span>50px</span>
                  <span>100px (Max Glass)</span>
                </div>
              </div>

              <div className="customizer-section-title">🔤 Typography Scale</div>
              <div className="customizer-pill-row">
                <button
                  className={`customizer-pill-btn ${proseFontSize === 18 ? 'active' : ''}`}
                  onClick={() => setProseFontSize(18)}
                >
                  18px Compact
                </button>
                <button
                  className={`customizer-pill-btn ${proseFontSize === 21 ? 'active' : ''}`}
                  onClick={() => setProseFontSize(21)}
                >
                  21px Standard
                </button>
                <button
                  className={`customizer-pill-btn ${proseFontSize === 25 ? 'active' : ''}`}
                  onClick={() => setProseFontSize(25)}
                >
                  25px Large
                </button>
              </div>

              <div
                style={{
                  marginTop: '14px',
                  paddingTop: '10px',
                  borderTop: '1px solid rgba(255,255,255,0.08)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <span style={{ fontSize: '10px', color: '#8C96A8', fontStyle: 'italic' }}>
                  Drag edges or corners for custom size
                </span>
                <button className="btn-snap-reset" onClick={() => applyLayoutPreset('bottom')}>
                  ↺ Reset
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* 3. Interactive Floating Word Popover Inspector (Strictly: Translation, Meaning & Pronunciation) */}
      {selectedTokenInfo && (
        <WordGlossDrawer
          token={selectedTokenInfo.token}
          _sentence={selectedTokenInfo.sentence}
          anchorRect={selectedTokenInfo.anchorRect}
          settings={settings}
          onClose={() => setSelectedTokenInfo(null)}
        />
      )}

      {/* 4. Mined Sentences SRS Modal */}
      <MinedSentencesModal
        isOpen={isMinedModalOpen}
        onClose={() => setIsMinedModalOpen(false)}
        minedSentences={minedSentences}
        srsDeck={srsDeck}
        settings={settings}
        onSelectSentence={(item) => {
          handlePlaySentence(item);
        }}
      />
    </div>
  );
};
