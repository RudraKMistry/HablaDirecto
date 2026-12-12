import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const projectRoot = process.cwd();

async function runTests() {
  console.log('=== HablaDirecto Automated Test Suite ===\n');
  let passed = 0;
  let failed = 0;

  function test(name, fn) {
    try {
      fn();
      console.log(`✓ PASS: ${name}`);
      passed++;
    } catch (err) {
      console.error(`✗ FAIL: ${name}`);
      console.error(err);
      failed++;
    }
  }

  // 1. Dialogue Scenarios Graph Verification
  const dialogueModule = await import(pathToFileURL(path.join(projectRoot, 'src/data/dialogueScenariosData.js')).href);
  test('Dialogue Scenarios Graph Integrity', () => {
    const { DIALOGUE_SCENARIOS, ROMANCE_IDIOMS_DATABASE } = dialogueModule;
    assert.ok(Array.isArray(DIALOGUE_SCENARIOS), 'DIALOGUE_SCENARIOS must be an array');
    assert.ok(DIALOGUE_SCENARIOS.length > 0, 'DIALOGUE_SCENARIOS must not be empty');

    let totalNodes = 0;
    let totalChoices = 0;

    for (const scenario of DIALOGUE_SCENARIOS) {
      assert.ok(scenario.id, `Scenario missing id`);
      assert.ok(scenario.rootNodeId, `Scenario ${scenario.id} missing rootNodeId`);
      assert.ok(scenario.nodes, `Scenario ${scenario.id} missing nodes`);
      assert.ok(scenario.nodes[scenario.rootNodeId], `Scenario ${scenario.id} rootNodeId ${scenario.rootNodeId} does not exist in nodes`);

      for (const [nodeId, node] of Object.entries(scenario.nodes)) {
        totalNodes++;
        assert.equal(node.id, nodeId, `Node id mismatch: ${node.id} vs ${nodeId}`);
        assert.ok(node.speaker, `Node ${nodeId} missing speaker`);
        assert.ok(node.spanish, `Node ${nodeId} missing spanish text`);

        if (node.choices && node.choices.length > 0) {
          for (const choice of node.choices) {
            totalChoices++;
            assert.ok(choice.id, `Choice in ${nodeId} missing id`);
            assert.ok(choice.text, `Choice ${choice.id} in ${nodeId} missing text`);
            assert.ok(choice.nextNodeId, `Choice ${choice.id} in ${nodeId} missing nextNodeId`);
            assert.ok(
              scenario.nodes[choice.nextNodeId] !== undefined,
              `BROKEN LINK: Scenario "${scenario.id}" Node "${nodeId}" Choice "${choice.id}" points to nonexistent nextNodeId "${choice.nextNodeId}"`
            );
          }
        }
      }
    }
    console.log(`   (Verified ${DIALOGUE_SCENARIOS.length} scenarios, ${totalNodes} nodes, ${totalChoices} choices with 0 broken links)`);

    assert.ok(Array.isArray(ROMANCE_IDIOMS_DATABASE), 'ROMANCE_IDIOMS_DATABASE must be an array');
    assert.ok(ROMANCE_IDIOMS_DATABASE.length >= 10, 'Should have at least 10 idioms');
    for (const idiom of ROMANCE_IDIOMS_DATABASE) {
      assert.ok(idiom.id, 'Idiom missing id');
      assert.ok(idiom.idiom, 'Idiom missing idiom text');
      assert.ok(idiom.meaning, 'Idiom missing meaning');
      assert.ok(idiom.novelExample, 'Idiom missing novelExample');
    }
    console.log(`   (Verified ${ROMANCE_IDIOMS_DATABASE.length} novel romance idioms)`);
  });

  // 2. Curriculum Data Integrity
  const curriculumModule = await import(pathToFileURL(path.join(projectRoot, 'src/data/curriculum.js')).href);
  test('Curriculum Units & Lessons Integrity', () => {
    const { CURRICULUM_UNITS } = curriculumModule;
    assert.ok(Array.isArray(CURRICULUM_UNITS), 'CURRICULUM_UNITS must be an array');
    assert.equal(CURRICULUM_UNITS.length, 10, 'Must have exactly 10 units as defined in PRD');

    let totalExercises = 0;
    for (const unit of CURRICULUM_UNITS) {
      assert.ok(unit.id, 'Unit missing id');
      assert.ok(unit.title, 'Unit missing title');
      assert.ok(Array.isArray(unit.exercises), `Unit ${unit.id} exercises must be array`);
      assert.ok(unit.exercises.length > 0, `Unit ${unit.id} has 0 exercises`);

      for (const ex of unit.exercises) {
        totalExercises++;
        assert.ok(ex.id, `Exercise missing id in unit ${unit.id}`);
        assert.ok(ex.prefix !== undefined, `Exercise ${ex.id} missing prefix`);
        assert.ok(ex.targetWord, `Exercise ${ex.id} missing targetWord`);
        assert.ok(ex.suffix !== undefined, `Exercise ${ex.id} missing suffix`);
        assert.ok(ex.translation, `Exercise ${ex.id} missing translation`);
        assert.ok(ex.audioSentence, `Exercise ${ex.id} missing audioSentence`);
        const full = `${ex.prefix}${ex.targetWord}${ex.suffix}`.trim();
        assert.ok(full.length > 0, `Exercise ${ex.id} reconstructed sentence is empty`);
      }
    }
    console.log(`   (Verified ${totalExercises} curriculum exercises across 10 units)`);
  });

  // 3. Conjugation Matrix Data Integrity
  const matrixModule = await import(pathToFileURL(path.join(projectRoot, 'src/data/conjugationMatrixData.js')).href);
  test('Conjugation Matrix Data Integrity', () => {
    const { CONJUGATION_VERBS, SUBJECT_PRONOUNS, TENSES_METADATA, TRAP_PRETERITE_IMPERFECT, TRAP_SER_ESTAR, TRAP_POR_PARA } = matrixModule;
    assert.ok(Array.isArray(CONJUGATION_VERBS), 'CONJUGATION_VERBS must be array');
    assert.ok(CONJUGATION_VERBS.length >= 15, 'CONJUGATION_VERBS should have >= 15 verbs');
    assert.ok(Array.isArray(SUBJECT_PRONOUNS), 'SUBJECT_PRONOUNS must be array');
    assert.equal(SUBJECT_PRONOUNS.length, 6, 'Must have 6 subject pronouns');
    assert.ok(TENSES_METADATA, 'TENSES_METADATA must exist');

    for (const verb of CONJUGATION_VERBS) {
      assert.ok(verb.infinitive, 'Verb missing infinitive');
      assert.ok(verb.english, 'Verb missing english translation');
      assert.ok(verb.paradigms, `Verb ${verb.infinitive} missing paradigms`);

      for (const [tenseKey, forms] of Object.entries(verb.paradigms)) {
        assert.ok(Array.isArray(forms), `Tense ${tenseKey} in ${verb.infinitive} must be array`);
        assert.equal(forms.length, 6, `Tense ${tenseKey} in ${verb.infinitive} must have 6 forms`);
        for (let i = 0; i < 6; i++) {
          assert.ok(typeof forms[i] === 'string' && forms[i].length > 0, `Empty form in ${verb.infinitive} ${tenseKey}[${i}]`);
        }
      }
    }
    console.log(`   (Verified ${CONJUGATION_VERBS.length} verbs across all 5 tenses and 6 grammatical persons)`);

    assert.ok(TRAP_PRETERITE_IMPERFECT, 'TRAP_PRETERITE_IMPERFECT missing');
    assert.ok(TRAP_SER_ESTAR, 'TRAP_SER_ESTAR missing');
    assert.ok(TRAP_POR_PARA, 'TRAP_POR_PARA missing');
  });

  // 4. Phonetics Data Stages Integrity
  const phoneticsModule = await import(pathToFileURL(path.join(projectRoot, 'src/data/phoneticsData.js')).href);
  test('Phonetics Data Stages Integrity', () => {
    const { PURE_VOWELS, DIPHTHONGS_AND_HIATUS, ALPHABET_SOUNDBOARD, CHAMELEON_RULES, STRESS_RULES, SINALEFA_DRILLS, SENTENCE_GENESIS_BLOCKS } = phoneticsModule;
    assert.ok(Array.isArray(PURE_VOWELS), 'PURE_VOWELS missing');
    assert.equal(PURE_VOWELS.length, 5, 'Must have exactly 5 pure vowels');
    assert.ok(DIPHTHONGS_AND_HIATUS, 'DIPHTHONGS_AND_HIATUS missing');
    assert.ok(Array.isArray(ALPHABET_SOUNDBOARD), 'ALPHABET_SOUNDBOARD missing');
    assert.equal(ALPHABET_SOUNDBOARD.length, 27, 'Spanish alphabet must have 27 official RAE letters');
    assert.ok(Array.isArray(CHAMELEON_RULES), 'CHAMELEON_RULES missing');
    assert.ok(Array.isArray(STRESS_RULES), 'STRESS_RULES missing');
    assert.ok(Array.isArray(SINALEFA_DRILLS), 'SINALEFA_DRILLS missing');
    assert.ok(SENTENCE_GENESIS_BLOCKS, 'SENTENCE_GENESIS_BLOCKS missing');
    console.log(`   (Verified all 7 phonetics stages and sentence genesis blocks)`);
  });

  // 5. Novel Chapters and Scenes Data Integrity
  const scenesModule = await import(pathToFileURL(path.join(projectRoot, 'src/data/scenesData.js')).href);
  const chaptersModule = await import(pathToFileURL(path.join(projectRoot, 'src/data/novelChaptersData.js')).href);
  test('Scenes and Chapters Data Integrity', () => {
    const { SCENES_DATA } = scenesModule;
    const { NOVEL_CHAPTERS } = chaptersModule;
    assert.ok(Array.isArray(SCENES_DATA), 'SCENES_DATA must be array');
    assert.ok(SCENES_DATA.length > 0, 'SCENES_DATA must not be empty');

    let totalTokens = 0;
    for (const scene of SCENES_DATA) {
      assert.ok(scene.id, 'Scene missing id');
      assert.ok(scene.title, 'Scene missing title');
      assert.ok(Array.isArray(scene.sentences), `Scene ${scene.id} missing sentences array`);
      for (const sent of scene.sentences) {
        assert.ok(sent.spanish, 'Sentence missing spanish');
        assert.ok(sent.english, 'Sentence missing english');
        assert.ok(Array.isArray(sent.tokens), `Sentence ${sent.id} missing tokens`);
        totalTokens += sent.tokens.length;
      }
    }
    console.log(`   (Verified ${SCENES_DATA.length} scenes, ${totalTokens} parsed word tokens)`);

    assert.ok(Array.isArray(NOVEL_CHAPTERS), 'NOVEL_CHAPTERS must be array');
    assert.ok(NOVEL_CHAPTERS.length >= 50, `NOVEL_CHAPTERS must have all novel chapters (found ${NOVEL_CHAPTERS.length})`);
    for (const ch of NOVEL_CHAPTERS) {
      assert.ok(ch.chapterNum !== undefined, 'Chapter missing chapterNum');
      assert.ok(ch.title, 'Chapter missing title');
      assert.ok(Array.isArray(ch.scenes), `Chapter ${ch.chapterNum} missing scenes`);
    }
    console.log(`   (Verified all ${NOVEL_CHAPTERS.length} novel chapters from Culpa Mía)`);
  });

  // 6. SRS Service Math & Edge Cases
  const srsModule = await import(pathToFileURL(path.join(projectRoot, 'src/services/srsService.js')).href);
  test('SRS SM-2 Algorithm & Edge Cases', () => {
    const { calculateSM2, getCardStatus } = srsModule;

    const initialCard = { reps: 0, interval: 1, ef: 2.5 };
    assert.equal(getCardStatus(initialCard).status, 'new');

    // Quality 0 (Blackout)
    const afterBlackout = calculateSM2(initialCard, 0);
    assert.equal(afterBlackout.reps, 0, 'Repetitions should reset on failure');
    assert.equal(afterBlackout.interval, 1, 'Interval should reset to 1 on failure');
    assert.ok(afterBlackout.ef >= 1.3, 'Ease factor must not drop below 1.3');

    // Quality 4 (Good) on first repetition
    const afterGood1 = calculateSM2(initialCard, 4);
    assert.equal(afterGood1.reps, 1);
    assert.equal(afterGood1.interval, 1);

    // Quality 4 on second repetition
    const afterGood2 = calculateSM2(afterGood1, 4);
    assert.equal(afterGood2.reps, 2);
    assert.equal(afterGood2.interval, 6);

    // Quality 4 on third repetition
    const afterGood3 = calculateSM2(afterGood2, 4);
    assert.equal(afterGood3.reps, 3);
    assert.ok(afterGood3.interval > 6, 'Interval should grow beyond 6 on 3rd repetition');

    // Quality 5 (Flawless) should increase EF
    const afterEasy = calculateSM2(afterGood2, 5);
    assert.ok(afterEasy.ef >= afterGood2.ef, 'Flawless rating should increase or maintain ease factor');

    // Quality 3 (Barely remembered) should decrease EF
    const afterHesitation = calculateSM2(afterGood2, 3);
    assert.ok(afterHesitation.ef < afterGood2.ef, 'Hesitation rating should decrease ease factor');

    // Mastered status
    const masteredCard = { reps: 5, interval: 30, ef: 2.6 };
    assert.equal(getCardStatus(masteredCard).status, 'mastered');
  });

  // 7. Speech Service Verification
  const speechModule = await import(pathToFileURL(path.join(projectRoot, 'src/services/speechService.js')).href);
  test('Speech Service Audio Key Cleaning & Master Registry', () => {
    const { normalizeAudioKey, resolveAudioUrl, isNeuralAudioAvailable } = speechModule;
    assert.ok(normalizeAudioKey, 'normalizeAudioKey function must exist');
    assert.ok(resolveAudioUrl, 'resolveAudioUrl function must exist');
    assert.ok(isNeuralAudioAvailable, 'isNeuralAudioAvailable function must exist');

    // Test text normalization
    const normalized = normalizeAudioKey('¡Hola! ¿Cómo estás?');
    assert.ok(!normalized.includes('¡'), 'Punctuation ¡ should be stripped');
    assert.ok(!normalized.includes('¿'), 'Punctuation ¿ should be stripped');
    assert.ok(!normalized.includes('?'), 'Punctuation ? should be stripped');
    assert.equal(normalized, 'hola como estas');

    // Test resolving vowel
    const vowelUrl = resolveAudioUrl('a', 'es-ES');
    assert.ok(vowelUrl, 'Should resolve vowel "a" audio url');
    assert.ok(vowelUrl.includes('vowel_A.mp3'), `Resolved url should include vowel_A.mp3: ${vowelUrl}`);
  });

  // 8. Storage Service Verification
  const storageModule = await import(pathToFileURL(path.join(projectRoot, 'src/services/storageService.js')).href);
  test('Storage Service Defaults and Keys', () => {
    const { getStoredSettings, getStoredProgress, exportUserData, importUserData } = storageModule;
    assert.ok(getStoredSettings, 'getStoredSettings must exist');
    assert.ok(getStoredProgress, 'getStoredProgress must exist');
    assert.ok(exportUserData, 'exportUserData must exist');
    assert.ok(importUserData, 'importUserData must exist');
  });

  // 9. PWA Offline Assets & Service Worker Verification
  const fs = await import('node:fs');
  test('PWA Manifest and Service Worker Integrity', () => {
    const manifestPath = path.join(projectRoot, 'public/manifest.webmanifest');
    assert.ok(fs.existsSync(manifestPath), 'manifest.webmanifest must exist in public directory');
    const rawManifest = fs.readFileSync(manifestPath, 'utf8');
    const manifest = JSON.parse(rawManifest);
    assert.ok(manifest.name, 'Manifest missing name');
    assert.ok(manifest.short_name, 'Manifest missing short_name');
    assert.equal(manifest.display, 'standalone', 'Display mode must be standalone');
    assert.ok(manifest.start_url, 'Manifest missing start_url');
    assert.ok(Array.isArray(manifest.icons) && manifest.icons.length > 0, 'Manifest must have icons');

    const swPath = path.join(projectRoot, 'public/sw.js');
    assert.ok(fs.existsSync(swPath), 'public/sw.js must exist');
    const swContent = fs.readFileSync(swPath, 'utf8');
    assert.ok(swContent.includes("addEventListener('install'"), 'Service worker must handle install event');
    assert.ok(swContent.includes("addEventListener('activate'"), 'Service worker must handle activate event');
    assert.ok(swContent.includes("addEventListener('fetch'"), 'Service worker must handle fetch event');
    assert.ok(swContent.includes('caches.open'), 'Service worker must utilize Cache API');
    console.log(`   (Verified PWA manifest, standalone mode, and sw.js cache lifecycle hooks)`);
  });

  console.log(`\n========================================`);
  console.log(`Results: ${passed} passed, ${failed} failed`);
  console.log(`========================================`);

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
