# Technical Architecture Specification: HablaDirecto

## 1. System Architecture Diagram

```
+-----------------------------------------------------------------------------------------+
|                                CLIENT APPLICATION BROWSER LAYER                         |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|  +-----------------------------------+     +-----------------------------------------+  |
|  |           UI Shell & Nav          |     |           Audio Engine Service          |  |
|  |  (Header, Unit Path, Stats Bar)   |     |   (Web Speech API / SpeechSynthesis)    |  |
|  +-----------------+-----------------+     +--------------------+--------------------+  |
|                    |                                            |                       |
|                    v                                            v                       |
|  +-----------------------------------------------------------------------------------+  |
|  |                              PRIMARY ENGINE ROUTER                                |  |
|  |  [Active Cloze Drill]  |  [SRS Flash Deck]  |  [Story Reader]  |  [Conjugator]    |  |
|  +-----------------+-----------------------------------------------------------------+  |
|                    |                                                                    |
|                    v                                                                    |
|  +-----------------------------------------------------------------------------------+  |
|  |                         REACTIVE STATE & LOGIC LAYER                              |  |
|  |  +------------------------------+     +----------------------------------------+  |  |
|  |  |   Curriculum Progression     |     |       SRS Interval Scheduling          |  |  |
|  |  |  (Units 1-10, Milestone Gate)|     |    (SM-2 Modified Algorithm Engine)    |  |  |
|  |  +------------------------------+     +----------------------------------------+  |  |
|  +-----------------+-----------------------------------------------------------------+  |
|                    |                                                                    |
|                    v                                                                    |
|  +-----------------------------------------------------------------------------------+  |
|  |                           PERSISTENCE & STORAGE SUBSYSTEM                         |  |
|  |   - LocalStorage State Manager (Fast session state & settings)                    |  |
|  |   - IndexedDB Store (Curriculum card states, history, export/import JSON)         |  |
|  +-----------------------------------------------------------------------------------+  |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
```

---

## 2. Tech Stack Justification & Component Architecture

| Technology | Selected Tool | Architectural Justification |
| :--- | :--- | :--- |
| **Build & Bundling** | **Vite (Rollup/esbuild)** | Sub-second Hot Module Replacement (HMR), tree-shaking, fast production build, modern ES module ergonomics. |
| **Component Framework** | **React 18 / 19** | Declarative state management for complex SRS review queues, live input cloze evaluation, and audio state transitions without manual DOM diffing. |
| **Styling & Tokens** | **Vanilla CSS (Design Tokens & CSS Variables)** | Maximum runtime performance, zero CSS-in-JS runtime overhead, full control over themes, fluid typography, dark-mode variables, and micro-interactions. TailwindCSS avoided per design rules. |
| **Phonetic Audio** | **Web Speech Synthesis API** | Native, zero-cost, latency-free Spanish phonetic audio engine (`lang="es-ES"` / `lang="es-MX"`) with rate and pitch calibration. Fully offline capable. |
| **State Persistence** | **Browser LocalStorage & IndexedDB** | 100% client-side privacy, instant persistence across refreshes, zero cloud latency, zero operating expenses. |
| **Icons & Assets** | **Lucide-React / Inline SVG** | Crisp, vector-rendered UI elements with zero layout shift and lightweight bundle footprint. |

---

## 3. Strict Folder Structure Matrix

| File / Directory | Owner / Subsystem | Architectural Purpose |
| :--- | :--- | :--- |
| `src/main.jsx` | App Core | Entry point: React DOM root mounting and global providers. |
| `src/App.jsx` | App Shell | Top-level view router, persistent header, module switcher, and global stats. |
| `src/index.css` | Design System | Global CSS reset, CSS custom variables (colors, spacing, typography, radii), fluid typography. |
| `src/data/phonetics.js` | Content Domain | Complete Spanish phonetic dataset: 27 letters, vowel sounds, consonant rules (c/z, g/j, ll, rr), and stress rules. |
| `src/data/curriculum.js` | Content Domain | Immutable database of Spanish learning units, sentences, cloze definitions, grammar tags, and CEFR levels. |
| `src/data/conjugations.js` | Content Domain | Verbs dataset with full conjugation matrices across tenses and regularity classes. |
| `src/services/srsEngine.js` | Algorithm Core | SM-2 spaced repetition calculation: intervals, repetition counts, and ease factors. |
| `src/services/audioService.js` | Audio Subsystem | Audio playback controller wrapping Web Speech API with fallback, voice filtering, and rate throttle. |
| `src/services/storageService.js` | Storage Core | Persistent storage wrapper for saving learner progress, review schedules, and backup export/import. |
| `src/components/foundations/` | Ground Zero Core | Interactive Phonetics Soundboard, Syllable Stress Visualizer, and Sentence Genesis Sandbox. |
| `src/components/drill/` | Core Engine | Active cloze recall drill component, interactive input box, answer validator, explanation card. |
| `src/components/curriculum/` | Navigation | Unit pathway, progress indicators, lock/unlock gates, CEFR badge displays. |
| `src/components/stats/` | Analytics | Review queue forecast, mastery breakdown, session accuracy, streak tracker. |
| `src/components/reader/` | Phase 2 Module | Comprehensible input graded reader with interactive word glossing and sentence mining. |
| `src/components/conjugator/` | Phase 3 Module | High-intensity verb conjugation matrix drill workbench. |
| `src/components/common/` | Shared UI | Buttons, modals, audio pulse triggers, keyboard shortcut hints, tooltips. |

---

## 4. Data Models & State Synchronization Protocols

### 4.1 Card & Sentence Model (`SentenceItem`)
```typescript
interface SentenceItem {
  id: string;                      // Unique ID (e.g., "u01-s004")
  unitId: number;                  // Unit number (1 to 10)
  level: "A1" | "A2" | "B1";       // CEFR level
  spanishFull: string;             // Natural sentence: "Nick se me acercó tanto que sentí su respiración."
  clozeTarget: string;             // Target word to produce: "acercó"
  clozePrompt: string;             // Hint/Root lemma: "acercarse (pretérito él)"
  englishTranslation: string;      // English meaning: "Nick came so close to me that I felt his breath."
  grammarCategory: string;         // e.g., "Narrative Past", "Clitic Cascades", "Emotional Subjunctive"
  explanation: string;             // Linguistic rule explaining narrative nuance in novels
  audioAnchorText: string;         // Audio text for speech synthesis
  novelVibe: "dialogue" | "narrative" | "tension" | "colloquial"; // Novel tone category
  isCulpablesLexicon: boolean;     // Flagged if word is in high-frequency Culpables corpus
}
```

### 4.2 SRS Card Progress State (`CardSRSState`)
```typescript
interface CardSRSState {
  cardId: string;
  intervalDays: number;            // Days until next review
  repetitionCount: number;         // Total successful consecutive reviews
  easeFactor: number;              // SM-2 multiplier (default: 2.5, min: 1.3)
  nextReviewDate: number;          // Timestamp (epoch ms)
  lastReviewedDate: number;        // Timestamp (epoch ms)
  reviewHistory: Array<{
    date: number;
    rating: 1 | 2 | 3 | 4;         // 1=Again, 2=Hard, 3=Good, 4=Easy
    responseTimeMs: number;
  }>;
}
```

### 4.3 State Synchronization Protocol
1. **Action-Driven Persistence**: Every user action (completing a cloze blank, grading an SRS item, completing a unit milestone) synchronously writes to in-memory state and debounces a write to `localStorage` within 200ms.
2. **Corrupted State Recovery**: On initial boot, `storageService` validates local schema version against current schema. If corrupted, it falls back to a clean state while saving a emergency snapshot to prevent unhandled app crashes.
3. **Data Portability**: Users can click "Export Progress" at any time to receive a standardized, human-readable JSON payload containing all card intervals, unit completions, and review history, allowing easy cross-browser migration.
