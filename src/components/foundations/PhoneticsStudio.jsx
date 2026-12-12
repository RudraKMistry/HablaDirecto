import React, { useState } from 'react';
import VowelsStage from './VowelsStage';
import DiphthongsStage from './DiphthongsStage';
import SoundboardStage from './SoundboardStage';
import ChameleonStage from './ChameleonStage';
import SyllablesStage from './SyllablesStage';
import StressRulesStage from './StressRulesStage';
import SinalefaStage from './SinalefaStage';
import SentenceSandbox from './SentenceSandbox';
import TabInstructionManual from '../common/TabInstructionManual';
import './foundations.css';

const STAGES = [
  { id: 'vowels', num: '01', title: '5 Vocales Puras', titleEn: '5 Pure Vowels', tag: 'Monoptongos Tensos', tagEn: 'Tense Monophthongs' },
  { id: 'diphthongs', num: '02', title: 'Diptongos & Hiatos', titleEn: 'Diphthongs & Hiatus', tag: 'Reglas de Fractura', tagEn: 'Fracture Rules' },
  { id: 'soundboard', num: '03', title: 'Abecedario Oficial', titleEn: 'Official Alphabet', tag: '27 Letras & Articulación', tagEn: '27 Letters' },
  { id: 'chameleon', num: '04', title: 'Consonantes Camaleón', titleEn: 'Chameleon Consonants', tag: 'C/QU, G/GU/GÜ, R/RR', tagEn: 'Sound Traps' },
  { id: 'syllables', num: '05', title: 'Silabeo & Cadencia', titleEn: 'Syllables & Cadence', tag: 'Ritmo Staccato', tagEn: 'Staccato Rhythm' },
  { id: 'stress', num: '06', title: 'Acentuación Invariante', titleEn: 'Invariant Stress', tag: 'Llanas, Agudas, Esdrújulas', tagEn: 'Tilde Rules' },
  { id: 'sinalefa', num: '07', title: 'Habla Conectada', titleEn: 'Connected Speech', tag: 'Sinalefa & Fluidez', tagEn: 'Vowel Fusion' },
  { id: 'sandbox', num: '08', title: 'Génesis de Oraciones', titleEn: 'Sentence Genesis', tag: 'Construcción Sintáctica', tagEn: 'Syntax Sandbox' }
];

export default function PhoneticsStudio({ settings, _progress, _onUpdateProgress }) {
  const [activeStageId, setActiveStageId] = useState('vowels');

  return (
    <div className="phonetics-studio-root animate-fade-in">
      {/* Studio Top Stage Selector Rail */}
      <div className="stages-nav-rail">
        {STAGES.map((s) => {
          const isActive = activeStageId === s.id;
          return (
            <button
              key={s.id}
              className={`stage-rail-btn ${isActive ? 'active' : ''}`}
              onClick={() => setActiveStageId(s.id)}
            >
              <span className="stage-rail-num">{s.num}</span>
              <div className="stage-rail-text">
                <span className="stage-rail-title">
                  {s.titleEn}
                </span>
                <span className="stage-rail-sub">{s.title} · {s.tagEn}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Comprehensive English Tab Instruction Manual */}
      <TabInstructionManual 
        tabId="TAB 00 · EL FUNDAMENTO"
        title="How To Practice: The 8 Stages of Spanish Phonetics & Articulation"
        subtitle="Master Spanish's 100% rule-governed phonetic architecture. Retrain your vocal cords and ear to hear and speak without an English accent."
        whyAmIDoingThis={{
          reason: "Spanish is 100% phonetic with zero vowel reduction. Unlike English, where unstressed vowels collapse into ambiguous 'schwas' (/ə/) or lazy diphthongs (saying 'no' as 'noh-oo'), Spanish vowels are pure, short, and spoken with unwavering muscular tension. If you skip phonetics, you will carry English acoustic habits into every sentence, confusing words like 'pero' (but) vs 'perro' (dog) or 'canto' (I sing) vs 'cantó' (he sang).",
          importance: "Mastering these 8 phonetic rules gives you two essential fluency superpowers: (1) You can accurately pronounce ANY written Spanish word on sight, even if you don't know what it means yet; (2) You tune your ear to connected speech (sinalefa), transforming rapid native Spanish from an undifferentiated wall of sound into clear, separable words."
        }}
        quickSteps={[
          {
            label: "1. Select a Stage (01–08)",
            desc: "Work through the top rail from 5 Pure Vowels up through Stress Rules and Connected Speech."
          },
          {
            label: "2. Click Cards for Native Audio",
            desc: "Click any letter card or 🔊 speaker button to hear crisp native speech synthesis in real time."
          },
          {
            label: "3. Compare Minimal Pairs",
            desc: "In Stage 04 & 05, contrast pairs like pero vs perro to lock in tongue position and muscle memory."
          },
          {
            label: "4. Test Sentence Genesis",
            desc: "In Stage 08, combine subject, verb, and object chips to speak complete fluent sentences."
          }
        ]}
        sections={[
          {
            icon: "👄",
            title: "The Golden Rule: Spanish Vowels Never Glide",
            content: (
              <>
                <p>
                  In English, vowels are lazy and glide into diphthongs (e.g., saying "no" actually sounds like <em>noh-oo</em>). In Spanish, the 5 vowels (<strong>A, E, I, O, U</strong>) are 100% pure, short, and tense monophthongs.
                </p>
                <p>
                  From the moment your mouth opens to when it closes, your jaw, lips, and tongue must remain completely frozen. Stage 01 trains this exact physical reflex.
                </p>
              </>
            )
          },
          {
            icon: "🎛",
            title: "The 8 Pedagogical Stages Breakdown",
            content: (
              <>
                <ul>
                  <li><strong>01 Vocales Puras:</strong> The 5 invariant vowel sounds that form 100% of Spanish syllables.</li>
                  <li><strong>02 Diptongos & Hiatos:</strong> Strong vowels (A, E, O) fight and split; weak vowels (I, U) fuse.</li>
                  <li><strong>03 Abecedario Oficial:</strong> The 27 official RAE letters with authentic spelling names.</li>
                  <li><strong>04 Consonantes Camaleón:</strong> The alveolar tap [ɾ] in <em>pero</em> vs trill [r] in <em>perro</em>, plus soft vs hard G/C.</li>
                  <li><strong>05 Silabeo & Cadencia:</strong> Spanish has machine-gun syllable-timed rhythm, unlike English stress-timing.</li>
                  <li><strong>06 Acentuación Invariante:</strong> Where natural stress falls (vowels/N/S) vs when a written tilde is required.</li>
                  <li><strong>07 Habla Conectada (Sinalefa):</strong> How native speakers fuse final and initial vowels across word boundaries.</li>
                  <li><strong>08 Génesis de Oraciones:</strong> Interactive syntactic sandbox combining modular grammar tokens.</li>
                </ul>
              </>
            )
          },
          {
            icon: "🎧",
            title: "Dialect Comparison (Castilian vs Latin America)",
            content: (
              <>
                <p>
                  You can instantly test phonetic differences using the header audio pill:
                </p>
                <ul>
                  <li><strong>Castilian (España - es-ES):</strong> Uses <em>distinción</em>—letters Z and soft C (ce, ci) are pronounced with the interdental fricative [θ] (like English "th" in "think").</li>
                  <li><strong>Latin American (LatAm - es-MX):</strong> Uses <em>seseo</em>—letters Z and soft C are pronounced as [s].</li>
                </ul>
              </>
            )
          },
          {
            icon: "⏱",
            title: "Recommended Study Routine",
            content: (
              <>
                <p>
                  Spend <strong>3 to 5 minutes</strong> in Tab 00 before each reading session in Tab 02. Priming your auditory cortex with clean vowel resonance makes Spanish novel dialogues significantly easier to parse at full speed.
                </p>
              </>
            )
          }
        ]}
      />

      {/* Main Stage Canvas */}
      <div className="stage-content-card">
        {activeStageId === 'vowels' && (
          <VowelsStage settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
        {activeStageId === 'diphthongs' && (
          <DiphthongsStage settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
        {activeStageId === 'soundboard' && (
          <SoundboardStage settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
        {activeStageId === 'chameleon' && (
          <ChameleonStage settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
        {activeStageId === 'syllables' && (
          <SyllablesStage settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
        {activeStageId === 'stress' && (
          <StressRulesStage settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
        {activeStageId === 'sinalefa' && (
          <SinalefaStage settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
        {activeStageId === 'sandbox' && (
          <SentenceSandbox settings={settings} speechLang={settings.speechLang} speechRate={settings.speechRate} />
        )}
      </div>
    </div>
  );
}
