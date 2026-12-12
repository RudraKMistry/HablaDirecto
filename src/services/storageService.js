// Storage Service for HablaDirecto
// Handles persistence for user settings, SRS retention, and unit progression

const SETTINGS_KEY = 'habladirecto_settings';
const PROGRESS_KEY = 'habladirecto_progress';

const DEFAULT_SETTINGS = {
  strictAccents: false,
  speechRate: 0.88,
  speechLang: 'es-MX',
  voiceGender: 'female',
  voiceId: 'dalia',
  opticalBlur: 1.0,
  soundEffects: true
};

const DEFAULT_PROGRESS = {
  activeUnitIndex: 0,
  completedPhoneticStages: [],
  masteredWords: [],
  srsDeck: {},
  stats: {
    totalExercises: 0,
    correctCount: 0,
    streakDays: 1,
    lastActiveDate: new Date().toISOString().split('T')[0]
  }
};

export const getStoredSettings = () => {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
};

export const saveStoredSettings = (settings) => {
  try {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch (e) {
    console.error('Failed to save settings:', e);
  }
};

export const getStoredProgress = () => {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? { ...DEFAULT_PROGRESS, ...JSON.parse(raw) } : DEFAULT_PROGRESS;
  } catch {
    return DEFAULT_PROGRESS;
  }
};

export const saveStoredProgress = (progress) => {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress:', e);
  }
};

export const exportUserData = () => {
  const data = {
    settings: getStoredSettings(),
    progress: getStoredProgress(),
    exportedAt: new Date().toISOString()
  };
  return JSON.stringify(data, null, 2);
};

export const importUserData = (jsonString) => {
  try {
    const data = JSON.parse(jsonString);
    if (data.settings) saveStoredSettings(data.settings);
    if (data.progress) saveStoredProgress(data.progress);
    return true;
  } catch (e) {
    console.error('Failed to import user data:', e);
    return false;
  }
};
