# Engineering Directive & Agent Execution Rules: HablaDirecto

## 1. The Prime Directive
🔴 **All AI coding agents executing tasks in this codebase must operate under strict engineering discipline.** This repository is NOT a casual prototyping playground; it is an enterprise-grade Spanish language acquisition product. Agents must never introduce half-finished features, placeholder dummy text (e.g., *"Lorem ipsum"*, *"TODO: Add Spanish sentences"*), synthetic fake bugs, or unformatted styles. Every change must be complete, tested, linguistically authentic, and immediately runnable.

---

## 2. Non-Negotiable Boundaries (Red Lines)

- 🔴 **NO Predatory Gamification**: Never introduce streak-loss penalties, consumable hearts/lives, paywalls, or cartoon mascot popups. The user interface must preserve adult cognitive dignity and flow.
- 🔴 **NO Hallucinated or Machine-Translated Spanish**: All curriculum content, conjugations, and explanations must strictly obey the standards of the *Real Academia Española (RAE)*. Never use raw unvetted LLM machine-translation outputs that produce unidiomatic or awkward phrasing.
- 🔴 **NO External Cloud Dependencies for Core Functionality**: The core curriculum, drill engine, SRS calculation, and speech synthesis must operate 100% client-side without requiring API keys, cloud backends, or paid external subscriptions.
- 🔴 **NO TailwindCSS or CSS-in-JS Runtimes**: All styling must use Vanilla CSS with CSS custom properties (design tokens) defined in `src/index.css`. Do not install TailwindCSS or emotion/styled-components unless the user explicitly commands it.
- 🔴 **NO Silent Data Corruption**: All state modifications to user progress, SRS schedules, and settings must validate data structures prior to saving to `localStorage` or IndexedDB.

---

## 3. Input Validation & Linguistic Discipline

- **Accent & Tilde Handling Contract**:
  - The drill validator MUST implement dual-mode tolerance:
    1. **Forgiving Mode (Default)**: Normalizes input against target (e.g., comparing `cancion` vs `canción`). If matching without tildes, marks as accepted/correct but displays an explicit educational notice: *"Correct, but remember the tilde: canción"*.
    2. **Strict Mode (Configurable)**: Requires exact diacritics and spelling; flags omission of accents as a learning review item.
  - Quick on-screen interactive accent helper chips (`á`, `é`, `í`, `ó`, `ú`, `ñ`, `¡`, `¿`) must always be readily accessible for users operating on standard non-Spanish physical keyboards.

---

## 4. File Ownership & Subsystem Boundaries

| Subsystem | Master Path | Ownership & Modification Rule |
| :--- | :--- | :--- |
| **Design System** | `src/index.css` | Sole source of truth for color tokens, typography scales, spacing variables, and dark-mode themes. Do not hardcode hex codes in components. |
| **Curriculum Database** | `src/data/curriculum.js` | Immutable structured data. Any modifications or additions must provide verified CEFR-level metadata and complete grammatical notes. |
| **SRS Engine** | `src/services/srsEngine.js` | Pure algorithmic module. Must contain deterministic SM-2 interval calculations with zero UI side effects. |
| **Audio Subsystem** | `src/services/audioService.js` | Dedicated controller for Web Speech API and audio state handling. Must handle browser audio permission policies gracefully. |
| **Component Hierarchy** | `src/components/*` | Focused, single-responsibility components with strict prop definitions and error boundary considerations. |

---

## 5. Contract Discipline & Code Standards

1. **Deterministic State Mutations**:
   - React state updates must never mutate existing objects or arrays in-place. Always use immutable state patterns.
2. **Keyboard Ergonomics**:
   - Every drill interaction must be accessible via keyboard shortcuts (`Enter` to submit/advance, `Space` to replay audio, numbers `1`-`4` for self-rated difficulty, numbers `1`-`8` for on-screen accent shortcuts).
3. **Responsive Breakpoints**:
   - Layouts must be tested and responsive across desktop (1920x1080, 1440x900) and mobile viewport widths (375px - 430px). Mobile users must have seamless touch-friendly tap targets (minimum 44x44px).
4. **Console Hygiene**:
   - Zero console warnings or errors. Clean up all `useEffect` event listeners and timeouts on unmount.

---

## 6. Secrets, Safety & Local Storage Guardrails

- 🔴 Never commit secrets, API keys, or private tokens to the repository.
- All stored local learner data must be namespaced under `habladirecto_v1_*` to prevent collision with other web applications on the local domain.
- Provide a clear, one-click "Export Data (JSON)" and "Reset Progress" in user preferences to guarantee total user data ownership.

---

## 7. Continuous Documentation Directive
🔴 **Mandatory for all AI agents**:
Every agent working on this repository MUST log all structural UI modifications, new component additions, curriculum expansions, bug fixes, and milestones directly into `Memory.md` at the conclusion of each work session. `Memory.md` is the immutable ledger of truth. Never leave progress unlogged.
