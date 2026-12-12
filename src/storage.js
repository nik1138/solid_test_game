// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'solid-test-game-theme',
  language: 'solid-test-game-language',
  questionMode: 'solid-test-game-question-mode',
  questionTopics: 'solid-test-game-question-topics',
  gameMode: 'solid-test-game-game-mode',
  timer: 'solid-test-game-timer',
};

export function readStoredValue(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writeStoredValue(key, value) {
  try {
    window.localStorage.setItem(key, value);
    return true;
  } catch {
    return false;
  }
}
