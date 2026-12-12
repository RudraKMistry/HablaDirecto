// dictionaryService.js — High-Accuracy Spanish-to-English Vocabulary & Meaning Service
// Provides instant offline lookups for novel vocabulary + dynamic live fallback
import spanishDict from '../data/spanishDictionary.json';

const MEMORY_CACHE = new Map();

/**
 * Clean a word token for reliable dictionary lookup
 */
export const cleanWordKey = (rawWord) => {
  if (!rawWord) return '';
  return rawWord.toLowerCase().replace(/[.,;:!?¿¡()—«»“”"']/g, '').trim();
};

/**
 * Synchronous dictionary lookup with instant offline resolution
 */
export const lookupWordSync = (rawWord, token = null) => {
  const clean = cleanWordKey(rawWord || token?.text || token?.clean);
  if (!clean) return null;

  // 1. If token already has an intentional, non-identical gloss
  if (token?.gloss && token.gloss.toLowerCase() !== clean && token.gloss.trim().length > 0) {
    const meaning = token.noteEn || token.note || 
      `In this context: "${token.text}" translates as "${token.gloss}".`;
    return {
      translation: token.gloss,
      meaning: meaning,
      source: 'token'
    };
  }

  // 2. Check memory cache
  if (MEMORY_CACHE.has(clean)) {
    return MEMORY_CACHE.get(clean);
  }

  // 3. Check pre-compiled 3,200+ offline novel dictionary
  if (spanishDict[clean]) {
    const entry = spanishDict[clean];
    const result = {
      translation: entry.translation,
      meaning: entry.meaning,
      source: 'offline-dict'
    };
    MEMORY_CACHE.set(clean, result);
    return result;
  }

  // 4. Check browser localStorage cache
  try {
    const cached = localStorage.getItem(`habla_dict_${clean}`);
    if (cached) {
      const parsed = JSON.parse(cached);
      MEMORY_CACHE.set(clean, parsed);
      return parsed;
    }
  } catch {
    // Ignore storage errors
  }

  return null;
};

/**
 * Asynchronous lookup: falls back to real-time translation and grammatical analysis
 */
export const lookupWordAsync = async (rawWord, token = null, sentence = null) => {
  // First attempt synchronous resolution
  const syncResult = lookupWordSync(rawWord, token);
  if (syncResult && syncResult.translation !== cleanWordKey(rawWord)) {
    return syncResult;
  }

  const clean = cleanWordKey(rawWord || token?.text);
  if (!clean) {
    return {
      translation: rawWord || '',
      meaning: 'No definition available for this symbol.'
    };
  }

  // Live dynamic fetch for rare or unindexed words
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=es&tl=en&dt=t&dt=bd&dt=md&q=${encodeURIComponent(clean)}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error('Translation fetch failed');
    const data = await response.json();

    const directTranslation = data[0]?.[0]?.[0] || clean;
    let meaning = '';

    if (data[1] && data[1][0]) {
      const pos = data[1][0][0] || 'word';
      const synonyms = data[1][0][1]?.slice(0, 4).join(', ');
      const root = data[1][0][3] || clean;
      const rootNote = root && root !== clean ? ` (from base form "${root}")` : '';
      meaning = `${pos.charAt(0).toUpperCase() + pos.slice(1)}: ${synonyms}${rootNote}. In this narrative context: refers to "${directTranslation}".`;
    } else {
      meaning = `Translates as "${directTranslation}". Used in this novel passage.`;
    }

    const finalResult = {
      translation: directTranslation,
      meaning: meaning,
      source: 'live-api'
    };

    // Cache locally
    MEMORY_CACHE.set(clean, finalResult);
    try {
      localStorage.setItem(`habla_dict_${clean}`, JSON.stringify(finalResult));
    } catch {
      // Ignore storage errors
    }

    return finalResult;
  } catch {
    // If offline and not in dictionary, derive from sentence translation if available
    if (sentence?.english) {
      return {
        translation: clean,
        meaning: `Context from sentence: "${sentence.english}"`
      };
    }
    return {
      translation: clean,
      meaning: `Spanish term: "${clean}". Contextual translation.`
    };
  }
};
