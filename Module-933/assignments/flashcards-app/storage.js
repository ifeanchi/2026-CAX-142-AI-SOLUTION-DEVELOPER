const FLASHCARDS_STORAGE_KEY = 'flashcards-app-state';
const FLASHCARDS_STORAGE_VERSION = 1;

function safeParseJSON(value) {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
}

function loadState() {
  if (typeof window === 'undefined' || !window.localStorage) {
    return null;
  }

  const raw = localStorage.getItem(FLASHCARDS_STORAGE_KEY);
  const payload = raw && safeParseJSON(raw);

  if (
    !payload ||
    payload.version !== FLASHCARDS_STORAGE_VERSION ||
    typeof payload.data !== 'object' ||
    payload.data === null
  ) {
    return null;
  }

  return payload.data;
}

function saveState(state) {
  if (typeof window === 'undefined' || !window.localStorage) {
    return;
  }

  try {
    const payload = {
      version: FLASHCARDS_STORAGE_VERSION,
      data: state,
      savedAt: new Date().toISOString()
    };
    localStorage.setItem(FLASHCARDS_STORAGE_KEY, JSON.stringify(payload));
  } catch (error) {
    console.warn('Unable to persist flashcards state:', error);
  }
}
