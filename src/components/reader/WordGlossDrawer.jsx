// WordGlossDrawer.jsx — Interactive Focused Word Inspector (Culpa Mía Edition)
// Displays strictly: English Translation, English Meaning/Context, and Spanish Pronunciation
// Powered by dictionaryService for complete 100% offline & real-time translation resolution
import React, { useState, useEffect, useRef } from 'react';
import { speakSpanish } from '../../services/speechService';
import { lookupWordSync, lookupWordAsync, cleanWordKey } from '../../services/dictionaryService';

// Syllable segmenter and phonetic stress helper for Spanish words
const getSpanishPhonetics = (rawWord) => {
  if (!rawWord) return '';
  const word = rawWord.toLowerCase().replace(/[^a-záéíóúüñ]/gi, '');
  if (!word) return rawWord;

  const vowels = 'aáeéiíoóuúü';
  const accentedVowels = 'áéíóú';
  const strongVowels = 'aeoáéó';
  const accentedWeak = 'íú';
  const inseparablePairs = ['pr', 'br', 'tr', 'cr', 'dr', 'gr', 'fr', 'pl', 'bl', 'cl', 'gl', 'fl', 'ch', 'll', 'rr'];

  let syllables = [];
  let current = '';

  for (let i = 0; i < word.length; i++) {
    const char = word[i];
    current += char;

    if (i < word.length - 1) {
      const next = word[i + 1];
      const nextNext = i + 2 < word.length ? word[i + 2] : '';
      const isCurrVowel = vowels.includes(char);
      const isNextVowel = vowels.includes(next);

      if (isCurrVowel && isNextVowel) {
        if ((strongVowels.includes(char) && strongVowels.includes(next)) ||
            (accentedWeak.includes(char) || accentedWeak.includes(next))) {
          syllables.push(current);
          current = '';
        }
      } else if (isCurrVowel && !isNextVowel) {
        if (nextNext && vowels.includes(nextNext)) {
          const cluster = next + nextNext;
          if (!['ch', 'll', 'rr'].includes(cluster)) {
            syllables.push(current);
            current = '';
          }
        } else if (nextNext && !vowels.includes(nextNext)) {
          const pair = next + nextNext;
          if (inseparablePairs.includes(pair)) {
            syllables.push(current);
            current = '';
          }
        }
      } else if (!isCurrVowel && !isNextVowel) {
        const pair = char + next;
        if (!inseparablePairs.includes(pair)) {
          syllables.push(current);
          current = '';
        }
      }
    }
  }
  if (current) syllables.push(current);
  if (syllables.length === 0) syllables = [word];

  // Determine stress
  let stressIdx = -1;
  for (let s = 0; s < syllables.length; s++) {
    for (const c of syllables[s]) {
      if (accentedVowels.includes(c)) {
        stressIdx = s;
        break;
      }
    }
    if (stressIdx !== -1) break;
  }

  if (stressIdx === -1) {
    const lastChar = word[word.length - 1];
    if ('aeiouyns'.includes(lastChar)) {
      stressIdx = Math.max(0, syllables.length - 2);
    } else {
      stressIdx = Math.max(0, syllables.length - 1);
    }
  }

  return syllables.map((s, idx) => (idx === stressIdx ? s.toUpperCase() : s)).join(' · ');
};

const calculatePopoverCoords = (anchorRect) => {
  if (!anchorRect) return { top: 120, left: 16 };
  const vw = typeof window !== 'undefined' ? window.innerWidth : 800;
  const vh = typeof window !== 'undefined' ? window.innerHeight : 700;
  const popW = Math.min(320, vw - 24);
  const popH = 220;

  // Position above the clicked word by default
  let top = anchorRect.top - popH - 12;
  // If overflowing top of viewport, position below the word
  if (top < 12) {
    top = anchorRect.bottom + 10;
  }
  // Clamp to viewport bottom
  top = Math.max(12, Math.min(vh - popH - 12, top));

  // Center horizontally on clicked word
  let left = anchorRect.left + anchorRect.width / 2 - popW / 2;
  // Keep strictly within viewport boundaries
  left = Math.max(12, Math.min(vw - popW - 12, left));

  return { top, left };
};

export const WordGlossDrawer = ({
  token,
  _sentence,
  anchorRect,
  settings,
  onClose
}) => {
  const popoverRef = useRef(null);
  const coords = calculatePopoverCoords(anchorRect);

  const cleanWord = cleanWordKey(token?.text || token?.clean);
  const phonetics = getSpanishPhonetics(cleanWord);

  // Initialize with instant synchronous lookup from pre-compiled dictionary
  const [definition, setDefinition] = useState(() => {
    return lookupWordSync(cleanWord, token) || {
      translation: 'Looking up translation...',
      meaning: 'Analyzing contextual meaning...'
    };
  });

  // Dynamic async resolution (in case missing from pre-compiled dictionary)
  useEffect(() => {
    let isMounted = true;
    lookupWordAsync(cleanWord, token, _sentence).then((res) => {
      if (isMounted && res) {
        setDefinition(res);
      }
    });
    return () => {
      isMounted = false;
    };
  }, [cleanWord, token, _sentence]);

  // Click outside listener to dismiss popover
  useEffect(() => {
    const handleOutsideClick = (e) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target)) {
        onClose();
      }
    };
    window.addEventListener('pointerdown', handleOutsideClick);
    return () => window.removeEventListener('pointerdown', handleOutsideClick);
  }, [onClose]);

  if (!token) return null;

  const handlePronounce = (e) => {
    e.stopPropagation();
    speakSpanish(cleanWord, {
      voiceId: settings?.voiceId,
      lang: settings?.speechLang || 'es-ES',
      rate: settings?.speechRate || 0.85
    });
  };

  return (
    <div
      className="word-floating-popover clean-inspector animate-scale-up"
      ref={popoverRef}
      style={{ top: `${coords.top}px`, left: `${coords.left}px` }}
      role="dialog"
      aria-label="Vocabulary in Context"
      onClick={(e) => e.stopPropagation()}
    >
      {/* Header: Word & Close */}
      <div className="pop-header-clean">
        <div className="pop-word-title-group">
          <span className="pop-word-main">{token.text}</span>
          {token.lemma && token.lemma !== token.text.toLowerCase() && (
            <span className="pop-word-lemma">[{token.lemma}]</span>
          )}
        </div>
        <button
          className="pop-close-clean-btn"
          onClick={onClose}
          aria-label="Close"
          title="Close inspector"
        >
          ✕
        </button>
      </div>

      {/* 1. English Translation */}
      <div className="pop-section-row">
        <span className="pop-section-label">English Translation</span>
        <div className="pop-section-val pop-translation-text">
          {definition.translation}
        </div>
      </div>

      {/* 2. English Meaning / Context */}
      <div className="pop-section-row">
        <span className="pop-section-label">English Meaning</span>
        <div className="pop-section-val pop-meaning-text">
          {definition.meaning}
        </div>
      </div>

      {/* 3. Spanish Pronunciation (Phonetics + Audio Button) */}
      <div className="pop-section-row pop-pronunciation-row">
        <span className="pop-section-label">Spanish Pronunciation</span>
        <div className="pop-pronounce-controls">
          <div className="pop-phonetic-chip" title="Syllabic stress capitalized">
            🗣 {phonetics || cleanWord}
          </div>
          <button
            className="pop-audio-play-btn"
            onClick={handlePronounce}
            title="Listen to native pronunciation"
          >
            🔊 Listen
          </button>
        </div>
      </div>
    </div>
  );
};
