import { AppState, DayHistory } from '@/types';

const STORAGE_KEY = 'flux_app_state';
const HISTORY_KEY = 'flux_day_history';

/**
 * Get default initial state
 */
export function getDefaultState(): AppState {
  return {
    tasks: [
      { id: '1', text: 'Drink Water', completed: false },
      { id: '2', text: 'Read 10 mins', completed: false },
      { id: '3', text: 'Stretch', completed: false },
    ],
    momentum: 50,
    sanctuaryState: 'active',
    isRestDay: false,
    currentDay: 1,
    lastVisit: new Date().toISOString(),
    emailSubmitted: false,
    interactionCount: 0,
    sessionStartTime: Date.now(),
  };
}

/**
 * Load app state from localStorage
 */
export function loadState(): AppState {
  if (typeof window === 'undefined') {
    return getDefaultState();
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return getDefaultState();
    }

    const parsed = JSON.parse(stored);
    return {
      ...getDefaultState(),
      ...parsed,
      sessionStartTime: Date.now(), // Always reset session start time
    };
  } catch (error) {
    console.error('Failed to load state:', error);
    return getDefaultState();
  }
}

/**
 * Save app state to localStorage
 */
export function saveState(state: AppState): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save state:', error);
  }
}

/**
 * Load day history from localStorage
 */
export function loadHistory(): DayHistory[] {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const stored = localStorage.getItem(HISTORY_KEY);
    if (!stored) {
      return [];
    }

    return JSON.parse(stored);
  } catch (error) {
    console.error('Failed to load history:', error);
    return [];
  }
}

/**
 * Save day to history
 */
export function saveDayToHistory(history: DayHistory): void {
  if (typeof window === 'undefined') return;

  try {
    const existing = loadHistory();
    const updated = [...existing, history];

    // Keep only last 7 days
    const recent = updated.slice(-7);

    localStorage.setItem(HISTORY_KEY, JSON.stringify(recent));
  } catch (error) {
    console.error('Failed to save history:', error);
  }
}

/**
 * Reset all data (for testing)
 */
export function resetData(): void {
  if (typeof window === 'undefined') return;

  try {
    localStorage.removeItem(STORAGE_KEY);
    localStorage.removeItem(HISTORY_KEY);
  } catch (error) {
    console.error('Failed to reset data:', error);
  }
}

/**
 * Check if user has been away for 48+ hours
 */
export function shouldShowNudge(lastVisit: string | null): boolean {
  if (!lastVisit) return false;

  const lastVisitTime = new Date(lastVisit).getTime();
  const now = Date.now();
  const hoursSinceLastVisit = (now - lastVisitTime) / (1000 * 60 * 60);

  return hoursSinceLastVisit >= 48;
}
