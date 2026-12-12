// Preference-only storage. Quiz progress and rounds are never stored.
// Change the prefix when you start a new game from this template.
export const STORAGE_KEYS = {
  theme: 'bun-test-game-theme',
  language: 'bun-test-game-language',
  questionMode: 'bun-test-game-question-mode',
  questionTopics: 'bun-test-game-question-topics',
  gameMode: 'bun-test-game-game-mode',
  timer: 'bun-test-game-timer',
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
