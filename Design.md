# Design System & UI Specification: HablaDirecto (The Leister Estate Edition)

## 1. Visual Theme Architecture & Aesthetic Posture
All tech/gamer HUD clichés, neon sci-fi lines, and toy dashboard dials have been purged. The design system is now anchored strictly in the authentic world of Mercedes Ron's *Culpables* trilogy: **The Leister Estate (Nocturnal Coastal Luxury)**.

The aesthetic channels the setting where Noah and Nick's high-tension story unfolds: an ultra-luxurious, multimillion-dollar glass-and-concrete architectural estate in coastal California at 2 AM. 

Key pillars:
- **Quiet, Imposing Luxury**: Replaces cartoonish apps and tech dashboards with cinematic, museum-grade elegance.
- **Deep Obsidian Slate (`#090B0E`)**: Absorptive, atmospheric nocturnal background with subtle ocean depth.
- **Champagne Gold Hairline Accents (`#D4AF37`)**: Discreet, refined metallic borders, active cloze outlines, and progress milestones.
- **Stark Bone Ivory Typography (`#F7F5F0`)**: Editorial serif display for literary sentences that feel like reading a luxury hardcover edition.
- **Uncluttered Ergonomics**: Clean diacritic chips, high-fidelity audio playback, and distraction-free cognitive flow.

---

## 2. Master UI Visual Mockup

![HablaDirecto The Leister Estate Mockup](C:/Users/ASUS/.gemini/antigravity-ide/brain/c67bc22b-1e0e-4d20-a9fa-ed7ef0b98a38/calibrated_1px_estate_1791885947447.png)

*Figure 1: HablaDirecto desktop interface showing the calibrated 1.0px optical focus background (crisp architectural geometry with subtle micro-softening), live optical focus calibrator (0.4px - 1.5px), warm champagne gold cloze blank, bespoke editorial typography ("¿De verdad crees que puedes escapar de lo que sientes?"), and subtle chapter header ("Culpa Mía · Capítulo III").*

---

## 3. Design Tokens & Color Palette

| Token Variable | Hex Code | Semantic Role & UI Surface |
| :--- | :--- | :--- |
| `--color-canvas-obsidian` | `#090B0E` | Deepest obsidian slate; primary application background. |
| `--color-surface-terrace` | `#11141B` | Secondary container surface for reading cards, drill panels, and modals. |
| `--color-surface-hover` | `#1A1F2A` | Interactive hover state for cards and list items. |
| `--color-border-hairline`| `#1D222B` | Subtle 1px architectural divider lines and card borders. |
| `--color-gold-champagne` | `#D4AF37` | Champagne gold; active cloze target, chapter milestones, and focus accents. |
| `--color-gold-glow` | `rgba(212, 175, 55, 0.25)` | Ambient warm backlight on active text focus. |
| `--color-text-ivory` | `#F7F5F0` | Unbleached warm bone ivory; Spanish practice sentences and headlines. |
| `--color-text-muted` | `#8C96A8` | Coastal fog slate; English translations, grammatical tags, and audio metadata. |
| `--color-error-crimson` | `#E05338` | Subtle crimson alert for orthographic correction. |

---

## 4. Typography Hierarchy

| Role | Font Family | Weight & Style | Tracking & Case | Usage Target |
| :--- | :--- | :--- | :--- | :--- |
| **Literary Display** | `Instrument Serif` / `Playfair Display` | 400 Regular / Italic | `-0.01em`, Title Case | Spanish dialogue sentences, chapter headlines, cloze targets. |
| **Interface & Data** | `Plus Jakarta Sans` | 500 Medium / 700 Bold | `+0.01em`, Normal | Navigation links, action buttons, progress bars, stats. |
| **Subtle Metadata** | `Space Mono` | 400 Regular | `+0.06em`, Monospace | Diacritic helper chips (`á, é, í, ó, ú, ñ`), grammatical category labels. |

---

## 5. Structural Layout & Spatial Geometry

```
+-----------------------------------------------------------------------------------------+
| [ HABLA DIRECTO ]           [ Culpa Mía · Capítulo III ]                 [ ⚙️  🔊  SRS: 18 ] |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|                        NICK // CONFRONTACIÓN EN LA TERRAZA                              |
|                                                                                         |
|       "¿De verdad [  crees  ] que puedes escapar de lo que sientes?"                   |
|                                                                                         |
|       "Do you really believe you can escape from what you feel?"                       |
|                                                                                         |
|               [ á ]  [ é ]  [ í ]  [ ó ]  [ ú ]  [ ñ ]  [ ¡ ]  [ ¿ ]                    |
|                                                                                         |
|               [ VERIFICAR FORMA (Enter) ]    [ ESCUCHAR CADENCIA (Space) ]              |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
```

---

## 6. Kinetic Micro-Interactions & Audio
1. **Cloze Input Focus**: Underline transitions into a warm champagne gold halo (`#D4AF37`) without jarring layout shifts.
2. **Audio Cadence Playback**: Clicking the audio trigger or hitting `Spacebar` plays the Spanish line at native or 0.75x speed with natural, dramatic sentence cadence.
3. **Ergonomic Diacritic Injection**: Clicking on-screen diacritics inserts the exact accented letter at the cursor position instantly.
