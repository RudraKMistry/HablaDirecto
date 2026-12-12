// speechService.js — High-Fidelity Studio Neural Audio Engine for HablaDirecto
// Dual-Engine: Microsoft Edge Neural Voices (Alvaro & Elvira Neural MP3s) + Sanitized Web Speech Fallback

import { getStoredSettings } from './storageService.js';

let activeAudioElement = null;
let cachedVoices = [];

// Helper to normalize strings for audio key matching
export const normalizeAudioKey = (text) => {
  if (!text) return '';
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // Strip diacritics
    .replace(/^[—–-]\s*/g, '')      // Strip leading dialogue dashes
    .replace(/[¿¡!?.,:;—–\-"'«»()[\]{}]/g, ' ') // Strip punctuation
    .replace(/\s+/g, ' ')
    .trim();
};

// Static Master Registry of Studio Neural AI Audio Clips
const AUDIO_REGISTRY = {
  // 5 Pure Vowels
  'a': '/audio/phonetics/vowel_A.mp3',
  'e': '/audio/phonetics/vowel_E.mp3',
  'i': '/audio/phonetics/vowel_I.mp3',
  'o': '/audio/phonetics/vowel_O.mp3',
  'u': '/audio/phonetics/vowel_U.mp3',
  'vocal a': '/audio/phonetics/vowel_A.mp3',
  'vocal e': '/audio/phonetics/vowel_E.mp3',
  'vocal i': '/audio/phonetics/vowel_I.mp3',
  'vocal o': '/audio/phonetics/vowel_O.mp3',
  'vocal u': '/audio/phonetics/vowel_U.mp3',

  // Alphabet Soundboard
  'a amor': '/audio/phonetics/let_A.mp3',
  'be beso': '/audio/phonetics/let_B.mp3',
  'ce casa cielo': '/audio/phonetics/let_C.mp3',
  'de duda': '/audio/phonetics/let_D.mp3',
  'e escapar': '/audio/phonetics/let_E.mp3',
  'efe fuerza': '/audio/phonetics/let_F.mp3',
  'ge gato gente': '/audio/phonetics/let_G.mp3',
  'hache hablar': '/audio/phonetics/let_H.mp3',
  'i ira': '/audio/phonetics/let_I.mp3',
  'jota jurar': '/audio/phonetics/let_J.mp3',
  'ka kilo': '/audio/phonetics/let_K.mp3',
  'ele luna': '/audio/phonetics/let_L.mp3',
  'eme madre': '/audio/phonetics/let_M.mp3',
  'ene noche': '/audio/phonetics/let_N.mp3',
  'ene sueno': '/audio/phonetics/let_n_tilde.mp3',
  'o oscuro': '/audio/phonetics/let_O.mp3',
  'pe piel': '/audio/phonetics/let_P.mp3',
  'cu querer': '/audio/phonetics/let_Q.mp3',
  'erre pero perro': '/audio/phonetics/let_R.mp3',
  'ese secreto': '/audio/phonetics/let_S.mp3',
  'te tierra': '/audio/phonetics/let_T.mp3',
  'u unico': '/audio/phonetics/let_U.mp3',
  'uve verdad': '/audio/phonetics/let_V.mp3',
  'uve doble web': '/audio/phonetics/let_W.mp3',
  'equis exito': '/audio/phonetics/let_X.mp3',
  'i griega ya': '/audio/phonetics/let_Y.mp3',
  'zeta zona': '/audio/phonetics/let_Z.mp3',

  // Individual Syllables
  'he': '/audio/phonetics/syl_he.mp3',
  'la': '/audio/phonetics/syl_la.mp3',
  'do': '/audio/phonetics/syl_do.mp3',
  'es': '/audio/phonetics/syl_es.mp3',
  'ca': '/audio/phonetics/syl_ca.mp3',
  'par': '/audio/phonetics/syl_par.mp3',
  'cons': '/audio/phonetics/syl_cons.mp3',
  'truc': '/audio/phonetics/syl_truc.mp3',
  'cion': '/audio/phonetics/syl_cion.mp3',
  'gri': '/audio/phonetics/syl_gri.mp3',
  'mas': '/audio/phonetics/syl_mas.mp3',
  'si': '/audio/phonetics/syl_si.mp3',
  'len': '/audio/phonetics/syl_len.mp3',
  'cio': '/audio/phonetics/syl_cio.mp3',
  'co': '/audio/phonetics/syl_co.mp3',
  'ra': '/audio/phonetics/syl_ra.mp3',
  'zon': '/audio/phonetics/syl_zon.mp3',

  // Phonetics Words (Vowels, Minimal Pairs, Chameleon, Diphthongs, Syllables, Stress)
  'ala': '/audio/phonetics/word_ala.mp3',
  'eco': '/audio/phonetics/word_eco.mp3',
  'isla': '/audio/phonetics/word_isla.mp3',
  'ojo': '/audio/phonetics/word_ojo.mp3',
  'uva': '/audio/phonetics/word_uva.mp3',
  'cara': '/audio/phonetics/word_cara.mp3',
  'casa': '/audio/phonetics/word_casa.mp3',
  'peso': '/audio/phonetics/word_peso.mp3',
  'piso': '/audio/phonetics/word_piso.mp3',
  'vino': '/audio/phonetics/word_vino.mp3',
  'vano': '/audio/phonetics/word_vano.mp3',
  'moto': '/audio/phonetics/word_moto.mp3',
  'mata': '/audio/phonetics/word_mata.mp3',
  'cura': '/audio/phonetics/word_cura.mp3',
  'querer': '/audio/phonetics/word_querer.mp3',
  'quimica': '/audio/phonetics/word_quimica.mp3',
  'correr': '/audio/phonetics/word_correr.mp3',
  'culpa': '/audio/phonetics/word_culpa.mp3',
  'gastar': '/audio/phonetics/word_gastar.mp3',
  'guerra': '/audio/phonetics/word_guerra.mp3',
  'guia': '/audio/phonetics/word_guia.mp3',
  'golpe': '/audio/phonetics/word_golpe.mp3',
  'guardar': '/audio/phonetics/word_guardar.mp3',
  'verguenza': '/audio/phonetics/word_verguenza.mp3',
  'pero': '/audio/phonetics/word_pero.mp3',
  'perro': '/audio/phonetics/word_perro.mp3',
  'caro': '/audio/phonetics/word_caro.mp3',
  'carro': '/audio/phonetics/word_carro.mp3',
  'rosa': '/audio/phonetics/word_rosa.mp3',
  'tubo': '/audio/phonetics/word_tubo.mp3',
  'tuvo': '/audio/phonetics/word_tuvo.mp3',
  'hola': '/audio/phonetics/word_hola.mp3',
  'ahora': '/audio/phonetics/word_ahora.mp3',
  'aire': '/audio/phonetics/word_aire.mp3',
  'peine': '/audio/phonetics/word_peine.mp3',
  'oigo': '/audio/phonetics/word_oigo.mp3',
  'hacia': '/audio/phonetics/word_hacia.mp3',
  'siente': '/audio/phonetics/word_siente.mp3',
  'miro': '/audio/phonetics/word_miro.mp3',
  'agua': '/audio/phonetics/word_agua.mp3',
  'puede': '/audio/phonetics/word_puede.mp3',
  'cuota': '/audio/phonetics/word_cuota.mp3',
  'teatro': '/audio/phonetics/word_teatro.mp3',
  'poema': '/audio/phonetics/word_poema.mp3',
  'caos': '/audio/phonetics/word_caos.mp3',
  'tio': '/audio/phonetics/word_tio.mp3',
  'pais': '/audio/phonetics/word_pais.mp3',
  'maria': '/audio/phonetics/word_maria.mp3',
  'latia': '/audio/phonetics/word_latia.mp3',
  'rey': '/audio/phonetics/word_rey.mp3',
  'hoy': '/audio/phonetics/word_hoy.mp3',
  'hay': '/audio/phonetics/word_hay.mp3',
  'viaje': '/audio/phonetics/word_viaje.mp3',
  'miedo': '/audio/phonetics/word_miedo.mp3',
  'patio': '/audio/phonetics/word_patio.mp3',
  'cuando': '/audio/phonetics/word_cuando.mp3',
  'fuego': '/audio/phonetics/word_fuego.mp3',
  'vacuo': '/audio/phonetics/word_vacuo.mp3',
  'cama': '/audio/phonetics/word_cama.mp3',
  'cena': '/audio/phonetics/word_cena.mp3',
  'cielo': '/audio/phonetics/word_cielo.mp3',
  'hacer': '/audio/phonetics/word_hacer.mp3',
  'zapato': '/audio/phonetics/word_zapato.mp3',
  'azul': '/audio/phonetics/word_azul.mp3',
  'gato': '/audio/phonetics/word_gato.mp3',
  'gota': '/audio/phonetics/word_gota.mp3',
  'gusto': '/audio/phonetics/word_gusto.mp3',
  'gente': '/audio/phonetics/word_gente.mp3',
  'girar': '/audio/phonetics/word_girar.mp3',
  'proteger': '/audio/phonetics/word_proteger.mp3',
  'guitarra': '/audio/phonetics/word_guitarra.mp3',
  'conseguir': '/audio/phonetics/word_conseguir.mp3',
  'bilingue': '/audio/phonetics/word_bilingue.mp3',
  'pinguino': '/audio/phonetics/word_pinguino.mp3',
  'basta': '/audio/phonetics/word_basta.mp3',
  'vasta': '/audio/phonetics/word_vasta.mp3',
  'hielo': '/audio/phonetics/word_hielo.mp3',
  'alcohol': '/audio/phonetics/word_alcohol.mp3',
  'helado': '/audio/phonetics/word_helado.mp3',
  'escapar': '/audio/phonetics/word_escapar.mp3',
  'construccion': '/audio/phonetics/word_construccion.mp3',
  'lagrimas': '/audio/phonetics/word_lagrimas.mp3',
  'lagrima': '/audio/phonetics/word_lagrimas.mp3',
  'silencio': '/audio/phonetics/word_silencio.mp3',
  'corazon': '/audio/phonetics/word_corazon.mp3',
  'hablar': '/audio/phonetics/word_hablar.mp3',
  'pared': '/audio/phonetics/word_pared.mp3',
  'reloj': '/audio/phonetics/word_reloj.mp3',
  'madrid': '/audio/phonetics/word_madrid.mp3',
  'cafe': '/audio/phonetics/word_cafe.mp3',
  'esta': '/audio/phonetics/word_esta.mp3',
  'quizas': '/audio/phonetics/word_quizas.mp3',
  'libro': '/audio/phonetics/word_libro.mp3',
  'tienen': '/audio/phonetics/word_tienen.mp3',
  'escapas': '/audio/phonetics/word_escapas.mp3',
  'sientes': '/audio/phonetics/word_sientes.mp3',
  'facil': '/audio/phonetics/word_facil.mp3',
  'arbol': '/audio/phonetics/word_arbol.mp3',
  'dificil': '/audio/phonetics/word_dificil.mp3',
  'carcel': '/audio/phonetics/word_carcel.mp3',
  'lider': '/audio/phonetics/word_lider.mp3',
  'musica': '/audio/phonetics/word_musica.mp3',
  'rapido': '/audio/phonetics/word_rapido.mp3',
  'peligro': '/audio/phonetics/word_peligro.mp3',
  'ultimo': '/audio/phonetics/word_ultimo.mp3',
  'telefono': '/audio/phonetics/word_telefono.mp3',

  // Connected Speech & Sinalefa
  'de acuerdo': '/audio/phonetics/sin_de_acuerdo.mp3',
  'su amigo': '/audio/phonetics/sin_su_amigo.mp3',
  'no esta aqui': '/audio/phonetics/sin_no_esta_aqui.mp3',
  'lo que sientes': '/audio/phonetics/sin_lo_que_sientes.mp3',

  // Sentence Genesis Presets
  'noah no siente el miedo': '/audio/phonetics/preset_noah_no_siente_el_miedo.mp3',
  'nick miro a los ojos': '/audio/phonetics/preset_nick_miro_a_los_ojos.mp3',
  'sientes la verdad': '/audio/phonetics/preset_sientes_la_verdad.mp3',
  'no escapes de la mansion': '/audio/phonetics/preset_no_escapes_de_la_mansion.mp3',

  // Sentence Genesis Tokens
  'noah': '/audio/phonetics/token_noah.mp3',
  'nick': '/audio/phonetics/token_nick.mp3',
  'siento': '/audio/phonetics/token_siento.mp3',
  'escapo': '/audio/phonetics/token_escapo.mp3',
  'escapa': '/audio/phonetics/token_escapa.mp3',
  'no': '/audio/phonetics/token_no.mp3',
  'el miedo': '/audio/phonetics/token_el_miedo.mp3',
  'la verdad': '/audio/phonetics/token_la_verdad.mp3',
  'de la mansion': '/audio/phonetics/token_de_la_mansion.mp3',
  'a los ojos': '/audio/phonetics/token_a_los_ojos.mp3',

  // Scene Passages
  'el coche se detuvo frente a las imponentes verjas de la propiedad mire a traves de la ventanilla tintada': '/audio/scenes/scene_mansion_arrival_short.mp3',
  'el coche se detuvo frente a las imponentes verjas de la propiedad': '/audio/scenes/scene_mansion_arrival_short.mp3',

  // Test Harness Quotes
  'de verdad crees que puedes escapar de lo que sientes noah': '/audio/test_dialogue_nick.mp3',
  'de verdad crees que puedes escapar de lo que sientes': '/audio/test_dialogue_nick.mp3',
  'no te tengo ningun miedo nicholas': '/audio/test_dialogue_noah.mp3',
  'no te tengo ningun miedo': '/audio/test_dialogue_noah.mp3',
};

// Curriculum sentences mapping (50 progressive sentences)
const CURRICULUM_SENTENCES = [
  { id: 'u01_01', text: 'Desde la ventanilla del coche veo la inmensidad del océano.' },
  { id: 'u01_02', text: 'No quiero estar aquí, lejos de mi antigua vida.' },
  { id: 'u01_03', text: 'Todo va a salir bien, Noah, te lo prometo.' },
  { id: 'u01_04', text: 'El aire del Pacífico huele a salitre y libertad.' },
  { id: 'u01_05', text: 'Mi vida anterior ya no existe en esta nueva realidad.' },
  { id: 'u02_01', text: 'La propiedad es una fortaleza moderna de cristal.' },
  { id: 'u02_02', text: 'La terraza está suspendida directamente sobre el mar.' },
  { id: 'u02_03', text: 'En el garaje hay varios deportivos de alta gama.' },
  { id: 'u02_04', text: 'Mi nueva habitación tiene vistas panorámicas a la bahía.' },
  { id: 'u02_05', text: 'Esta es tu casa a partir de hoy, Noah.' },
  { id: 'u03_01', text: '¿De verdad crees que puedes escapar de lo que sientes?' },
  { id: 'u03_02', text: 'No te tengo ningún miedo, Nicholas.' },
  { id: 'u03_03', text: 'Nicholas me miró fijamente con sus ojos azules.' },
  { id: 'u03_04', text: 'Su presencia me incomoda más de lo que quiero admitir.' },
  { id: 'u03_05', text: 'No sabes en el mundo en el que te estás metiendo.' },
  { id: 'u04_01', text: 'Nick aceleró a fondo en la recta final.' },
  { id: 'u04_02', text: 'Yo me sujeté al asiento con ambas manos.' },
  { id: 'u04_03', text: 'El vehículo derrapó sobre el asfalto mojado.' },
  { id: 'u04_04', text: 'Nick frenó a solo un palmo de la barrera.' },
  { id: 'u04_05', text: 'Por fin respiré cuando el motor se apagó.' },
  { id: 'u05_01', text: 'La multitud gritaba enloquecida alrededor de la pista.' },
  { id: 'u05_02', text: 'Te dije que no vinieras aquí esta noche.' },
  { id: 'u05_03', text: 'Tú no me das órdenes, Nicholas.' },
  { id: 'u05_04', text: 'La bandera cayó y los motores rugieron al unísono.' },
  { id: 'u05_05', text: 'En el fondo, yo sabía que Nick no iba a perder.' },
  { id: 'u06_01', text: 'Mientras él hablaba, yo sentía un nudo en la garganta.' },
  { id: 'u06_02', text: 'De pronto, sentí su mano rozando la mía.' },
  { id: 'u06_03', text: 'La casa estaba en completo silencio a las dos de la madrugada.' },
  { id: 'u06_04', text: 'Nick entró en la habitación sin hacer ruido.' },
  { id: 'u06_05', text: 'Yo dormía cuando la puerta se abrió.' },
  { id: 'u07_01', text: 'Nick se me acercó hasta que apenas quedó espacio entre nosotros.' },
  { id: 'u07_02', text: 'Él me lo dijo al oído con voz ronca.' },
  { id: 'u07_03', text: 'Noah se apartó como si mi tacto quemara.' },
  { id: 'u07_04', text: 'Intenté mirarlo a los ojos sin vacilar.' },
  { id: 'u07_05', text: 'No me mires de esa manera si no vas a quedarte.' },
  { id: 'u08_01', text: '—No eres tan dura como finges ser, Noah —dijo Nick con una sonrisa ladina.' },
  { id: 'u08_02', text: '—Aléjate de mí, Nicholas —le advertí mientras retrocedía un paso.' },
  { id: 'u08_03', text: '—¿Y si no quiero alejarme? —preguntó él acortando la distancia.' },
  { id: 'u08_04', text: '—Estás completamente loco —respondí sintiendo que mi pulso se aceleraba.' },
  { id: 'u08_05', text: '—Tal vez, pero tú estás aquí conmigo ahora —murmuró él antes de marcharse.' },
  { id: 'u09_01', text: 'Ese tío es peligroso y tú estás jugando con fuego, tía.' },
  { id: 'u09_02', text: 'Me da igual lo que digan, no voy a dejar que me intimide un niñato rico.' },
  { id: 'u09_03', text: 'Las carreras ilegales son una locura total en este barrio.' },
  { id: 'u09_04', text: 'No te rayes tanto, Jenna, solo fue una discusión sin importancia.' },
  { id: 'u09_05', text: 'Vámonos de fiesta antes de que esto se ponga más chungo.' },
  { id: 'u10_01', text: 'Miré hacia el océano por última vez antes de entrar en la mansión Leister.' },
  { id: 'u10_02', text: 'Nick me miraba fijamente desde las sombras del porche iluminado.' },
  { id: 'u10_03', text: 'Sabía perfectamente que mi vida tranquila acababa de terminar para siempre.' },
  { id: 'u10_04', text: 'Si das un solo paso más hacia mí, no habrá vuelta atrás, Noah.' },
  { id: 'u10_05', text: 'Dí el paso hacia él sin pestañear ni un solo segundo.' }
];

// Initialize curriculum matches in AUDIO_REGISTRY
CURRICULUM_SENTENCES.forEach(item => {
  const normKey = normalizeAudioKey(item.text);
  AUDIO_REGISTRY[normKey] = `/audio/curriculum/${item.id}.mp3`;
});

// Resolve audio URL from text with dialect awareness (Latin American es-MX vs Castilian es-ES)
export const resolveAudioUrl = (text, lang = 'es-MX') => {
  if (!text) return null;
  const isLatam = !lang || lang.startsWith('es-MX') || lang.startsWith('es-US') || lang.startsWith('es-419') || lang.startsWith('es-CO');
  const key = normalizeAudioKey(text);
  let baseAudioUrl = AUDIO_REGISTRY[key] || null;

  // Fuzzy check for scene arrival
  if (!baseAudioUrl) {
    if (key.startsWith('el coche se detuvo')) {
      baseAudioUrl = '/audio/scenes/scene_mansion_arrival_short.mp3';
    } else if (key.includes('de verdad crees que puedes escapar')) {
      baseAudioUrl = '/audio/test_dialogue_nick.mp3';
    } else if (key.includes('no te tengo ningun miedo')) {
      baseAudioUrl = '/audio/test_dialogue_noah.mp3';
    }
  }

  if (baseAudioUrl && isLatam) {
    if (baseAudioUrl.includes('/curriculum/')) {
      return baseAudioUrl.replace('/curriculum/', '/curriculum_latam/');
    }
    if (baseAudioUrl.includes('/phonetics/')) {
      return baseAudioUrl.replace('/phonetics/', '/phonetics_latam/');
    }
    if (baseAudioUrl.includes('/audio/test_dialogue_')) {
      return baseAudioUrl.replace('/audio/test_dialogue_', '/audio/phonetics_latam/test_dialogue_');
    }
    if (baseAudioUrl.includes('/audio/scenes/scene_mansion_arrival_short')) {
      return '/audio/phonetics_latam/scene_mansion_arrival_short.mp3';
    }
  }

  return baseAudioUrl;
};

export const isNeuralAudioAvailable = (text, lang = 'es-MX') => {
  return resolveAudioUrl(text, lang) !== null;
};

export const isSpeechSupported = () => {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
};

export const getSpanishVoices = () => {
  if (!isSpeechSupported()) return [];
  const allVoices = window.speechSynthesis.getVoices();
  return allVoices.filter(v => v.lang.startsWith('es'));
};

export const initVoices = (onReady) => {
  if (!isSpeechSupported()) return;
  const load = () => {
    cachedVoices = getSpanishVoices();
    if (onReady) onReady(cachedVoices);
  };
  load();
  if (typeof window.speechSynthesis.onvoiceschanged !== 'undefined') {
    window.speechSynthesis.onvoiceschanged = load;
  }
};

// Stops any currently playing audio (HTML5 or Web Speech)
export const stopSpeech = () => {
  if (activeAudioElement) {
    try {
      activeAudioElement.pause();
      activeAudioElement.currentTime = 0;
    } catch {
      // Ignore audio abort errors
    }
    activeAudioElement = null;
  }
  if (isSpeechSupported()) {
    try {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    } catch {
      // Ignore synthesis cancel errors
    }
  }
};

// Plays an MP3 audio file directly with HTML5 Audio and pitch preservation
export const playAudioFile = (url, { rate = 1.0, onEnd, onError } = {}) => {
  stopSpeech();

  try {
    const audio = new Audio();
    audio.preload = 'auto';
    activeAudioElement = audio;

    // Preserves pitch across slow speeds (e.g., 0.75x cadence)
    audio.preservesPitch = true;
    if (rate && rate > 0.5 && rate <= 2.0) {
      audio.playbackRate = rate;
    }

    audio.onended = () => {
      activeAudioElement = null;
      if (onEnd) onEnd();
    };

    audio.onerror = (err) => {
      activeAudioElement = null;
      if (onError) onError(err);
    };

    audio.src = url;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        // If aborted by pause() on subsequent button click, do not trigger error fallback
        if (err.name === 'AbortError') {
          return;
        }
        console.warn('Audio play error:', err);
        if (onError) onError(err);
      });
    }
  } catch (err) {
    console.warn('Failed to initialize Audio element:', err);
    if (onError) onError(err);
  }
};

// Sanitize text for clean pronunciation without robotic TTS glitches
const sanitizeSpeechText = (rawText) => {
  return rawText
    .replace(/^[—–-]\s*/g, '')           // Strip dialogue dashes
    .replace(/[—–]/g, ', ')                // Replace internal em-dashes with natural pauses
    .replace(/[[\](){}]/g, '')             // Strip brackets
    .replace(/¿|¡/g, '')                   // Strip inverted punctuation for TTS
    .trim();
};

// Master speech trigger: Plays curated static Neural MP3s, dev /api/tts engine, or sanitized Web Speech fallback
export const speakSpanish = (text, { 
  audioUrl = null, 
  lang = null, 
  voiceGender = null,
  voiceId = null,
  rate = null, 
  pitch = 1.0, 
  onEnd, 
  onError 
} = {}) => {
  if (!text && !audioUrl) return;

  const stored = getStoredSettings() || {};
  const activeVoiceId = voiceId || stored.voiceId || 'victor';
  const isStoredMale = stored.voiceGender === 'male' || activeVoiceId === 'jorge' || activeVoiceId === 'alvaro' || activeVoiceId === 'victor' || activeVoiceId === 'victor_romance';
  const effectiveGender = voiceGender || (isStoredMale ? 'male' : 'female');
  const effectiveLang = lang || stored.speechLang || (activeVoiceId === 'jorge' || activeVoiceId === 'dalia' ? 'es-MX' : 'es-ES');
  const effectiveRate = rate || stored.speechRate || 0.88;

  // 1. Dedicated sample/audition track (SettingsModal or direct audition pills only when no text)
  const isDedicatedAuditionTrack = !text && audioUrl && (
    audioUrl.includes('/audio/real_humans/') || 
    audioUrl.includes('/audio/culpables_actors/') || 
    audioUrl.includes('/audio/voice_comparison/')
  );

  if (isDedicatedAuditionTrack) {
    playAudioFile(audioUrl, {
      rate: effectiveRate,
      onEnd,
      onError
    });
    return;
  }

  // 2. Text playback: build ordered fallback chain (curated static MP3 -> dev /api/tts -> Web Speech)
  if (text) {
    const cleanText = sanitizeSpeechText(text);
    if (cleanText) {
      const candidates = [];
      if (audioUrl) candidates.push(audioUrl);

      const resolvedDialectUrl = resolveAudioUrl(text, effectiveLang);
      const resolvedBaseUrl = resolveAudioUrl(text, 'es-ES');
      if (resolvedDialectUrl && !candidates.includes(resolvedDialectUrl)) {
        candidates.push(resolvedDialectUrl);
      }
      if (resolvedBaseUrl && !candidates.includes(resolvedBaseUrl)) {
        candidates.push(resolvedBaseUrl);
      }

      const isDev = Boolean(typeof import.meta !== 'undefined' && import.meta.env && import.meta.env.DEV);
      if (isDev) {
        candidates.push(`/api/tts?text=${encodeURIComponent(cleanText)}&voiceId=${encodeURIComponent(activeVoiceId)}`);
      }

      const tryNextCandidate = (index) => {
        if (index >= candidates.length) {
          speakViaWebSpeech(cleanText, { lang: effectiveLang, voiceGender: effectiveGender, rate: effectiveRate, pitch, onEnd, onError });
          return;
        }
        playAudioFile(candidates[index], {
          rate: effectiveRate,
          onEnd,
          onError: (err) => {
            if (err?.name === 'AbortError') return;
            tryNextCandidate(index + 1);
          }
        });
      };

      tryNextCandidate(0);
      return;
    }
  }

  // 3. Fallback for audioUrl only without text
  if (audioUrl) {
    playAudioFile(audioUrl, {
      rate: effectiveRate,
      onEnd,
      onError
    });
  }
};

const speakViaWebSpeech = (text, { lang = 'es-ES', voiceGender = 'female', rate = 1.0, pitch = 1.0, onEnd, onError } = {}) => {
  if (!isSpeechSupported() || !text) return;

  try {
    stopSpeech();

    const cleanText = sanitizeSpeechText(text);
    const utterance = new SpeechSynthesisUtterance(cleanText);
    utterance.lang = lang;
    utterance.rate = Math.max(0.85, Math.min(1.15, rate || 1.0));

    const isMale = voiceGender === 'male';
    utterance.pitch = isMale ? Math.max(0.70, (pitch || 1.0) * 0.82) : (pitch || 1.0) * 1.05;

    const voices = cachedVoices.length > 0 ? cachedVoices : getSpanishVoices();
    const matchingLangVoices = voices.filter(v => v.lang.toLowerCase().startsWith(lang.toLowerCase().slice(0, 2)));

    let matchingVoice = null;
    if (isMale) {
      matchingVoice = matchingLangVoices.find(v => {
        const n = v.name.toLowerCase();
        return n.includes('jorge') || n.includes('alvaro') || n.includes('victor') || n.includes('male') || 
               n.includes('pablo') || n.includes('raul') || n.includes('gonzalo') || 
               n.includes('alonso') || n.includes('tomas') || n.includes('enrique');
      });
    } else {
      matchingVoice = matchingLangVoices.find(v => {
        const n = v.name.toLowerCase();
        return n.includes('montserrat') || n.includes('dalia') || n.includes('elvira') || n.includes('female') || 
               n.includes('monica') || n.includes('helena') || n.includes('sabina') || 
               n.includes('laura') || n.includes('paloma') || n.includes('hilda');
      });
    }

    if (!matchingVoice) {
      matchingVoice = voices.find(v => v.lang.toLowerCase() === lang.toLowerCase()) ||
                      voices.find(v => v.lang.startsWith('es')) || null;
    }

    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    if (onEnd) utterance.onend = onEnd;
    if (onError) utterance.onerror = onError;

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    console.warn('SpeechSynthesis error:', err);
    if (onError) onError(err);
  }
};
