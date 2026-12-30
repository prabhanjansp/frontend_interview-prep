import { configureStore } from '@reduxjs/toolkit';
import { describe, expect, it } from 'vitest';
import filtersReducer, {
  resetFilters,
  setFilter,
  toggleBookmarkedOnly,
} from './slices/filtersSlice';
import progressReducer, {
  recordCompletion,
  resetProgressMeta,
  setDailyGoal,
} from './slices/progressSlice';
import questionsReducer, {
  resetProgress,
  toggleBookmark,
  updateQuestionNotes,
  updateQuestionStatus,
} from './slices/questionsSlice';
import themeReducer, { setTheme, toggleTheme } from './slices/themeSlice';

const createTestStore = () =>
  configureStore({
    reducer: {
      questions: questionsReducer,
      filters: filtersReducer,
      progress: progressReducer,
      theme: themeReducer,
    },
  });

describe('Redux store & persistence', () => {
  it('updates question status, notes, bookmarks, and persists compactly to localStorage', () => {
    const store = createTestStore();

    store.dispatch(updateQuestionStatus({ id: '1.1', status: 'completed' }));
    store.dispatch(updateQuestionNotes({ id: '1.1', notes: 'Microtasks drain first' }));
    store.dispatch(toggleBookmark({ id: '1.1' }));

    const updated = store.getState().questions.items.find((q) => q.id === '1.1');
    expect(updated?.status).toBe('completed');
    expect(updated?.notes).toBe('Microtasks drain first');
    expect(updated?.bookmarked).toBe(true);

    const saved = JSON.parse(localStorage.getItem('fip_user_progress_v1') ?? '{}') as Record<
      string,
      { status: string; notes: string; bookmarked: boolean }
    >;
    expect(saved['1.1']?.status).toBe('completed');
    expect(saved['1.1']?.notes).toBe('Microtasks drain first');
    expect(saved['1.1']?.bookmarked).toBe(true);

    store.dispatch(resetProgress());
    const cleared = store.getState().questions.items.find((q) => q.id === '1.1');
    expect(cleared?.status).toBe('not-started');
    expect(cleared?.notes).toBe('');
    expect(cleared?.bookmarked).toBe(false);
  });

  it('clamps daily goal and tracks completion count and streak', () => {
    const store = createTestStore();

    store.dispatch(setDailyGoal(100));
    expect(store.getState().progress.dailyGoal).toBe(50);

    store.dispatch(setDailyGoal(0));
    expect(store.getState().progress.dailyGoal).toBe(1);

    store.dispatch(recordCompletion({ delta: 1 }));
    expect(store.getState().progress.completedToday).toBe(1);
    expect(store.getState().progress.streak).toBe(1);

    store.dispatch(recordCompletion({ delta: -1 }));
    expect(store.getState().progress.completedToday).toBe(0);

    store.dispatch(resetProgressMeta());
    expect(store.getState().progress.streak).toBe(0);
  });

  it('updates and resets filter state cleanly', () => {
    const store = createTestStore();
    store.dispatch(setFilter({ key: 'section', value: 'TypeScript' }));
    store.dispatch(toggleBookmarkedOnly());

    expect(store.getState().filters.section).toBe('TypeScript');
    expect(store.getState().filters.bookmarkedOnly).toBe(true);

    store.dispatch(resetFilters());
    expect(store.getState().filters.section).toBe('all');
    expect(store.getState().filters.bookmarkedOnly).toBe(false);
  });

  it('toggles theme mode and syncs html.dark class', () => {
    const store = createTestStore();
    store.dispatch(setTheme('light'));
    expect(document.documentElement.classList.contains('dark')).toBe(false);

    store.dispatch(toggleTheme());
    expect(store.getState().theme.mode).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });
});
