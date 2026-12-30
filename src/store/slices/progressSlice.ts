import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ProgressState, ProgressStats } from '../../types';

const PROGRESS_META_KEY = 'fip_progress_meta_v1';

interface StoredProgressMeta {
  dailyGoal: number;
  completedToday: number;
  streak: number;
  lastStudyDate: string | null;
  lastActiveDate: string | null;
}

const getTodayKey = (): string => new Date().toISOString().slice(0, 10);

const getYesterdayKey = (): string => {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().slice(0, 10);
};

const loadMeta = (): StoredProgressMeta => {
  const defaults: StoredProgressMeta = {
    dailyGoal: 5,
    completedToday: 0,
    streak: 0,
    lastStudyDate: null,
    lastActiveDate: null,
  };

  try {
    const raw = localStorage.getItem(PROGRESS_META_KEY);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw) as Partial<StoredProgressMeta>;
    const today = getTodayKey();
    const yesterday = getYesterdayKey();

    const isSameDay = parsed.lastActiveDate === today;
    const streakStillValid =
      parsed.lastStudyDate === today || parsed.lastStudyDate === yesterday;

    return {
      dailyGoal:
        typeof parsed.dailyGoal === 'number' && parsed.dailyGoal > 0
          ? parsed.dailyGoal
          : 5,
      completedToday:
        isSameDay && typeof parsed.completedToday === 'number'
          ? parsed.completedToday
          : 0,
      streak:
        streakStillValid && typeof parsed.streak === 'number' ? parsed.streak : 0,
      lastStudyDate: typeof parsed.lastStudyDate === 'string' ? parsed.lastStudyDate : null,
      lastActiveDate: today,
    };
  } catch {
    return defaults;
  }
};

const saveMeta = (state: ProgressState): void => {
  try {
    const payload: StoredProgressMeta = {
      dailyGoal: state.dailyGoal,
      completedToday: state.completedToday,
      streak: state.streak,
      lastStudyDate: state.lastStudyDate,
      lastActiveDate: state.lastActiveDate,
    };
    localStorage.setItem(PROGRESS_META_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
};

const meta = loadMeta();

const initialState: ProgressState = {
  stats: {
    total: 0,
    completed: 0,
    inProgress: 0,
    notStarted: 0,
    bookmarked: 0,
    totalMinutes: 0,
    completedMinutes: 0,
  },
  dailyGoal: meta.dailyGoal,
  completedToday: meta.completedToday,
  streak: meta.streak,
  lastStudyDate: meta.lastStudyDate,
  lastActiveDate: meta.lastActiveDate,
};

export const progressSlice = createSlice({
  name: 'progress',
  initialState,
  reducers: {
    updateStats: (state, action: PayloadAction<ProgressStats>) => {
      state.stats = action.payload;
    },
    setDailyGoal: (state, action: PayloadAction<number>) => {
      const clamped = Math.max(1, Math.min(50, Math.round(action.payload)));
      state.dailyGoal = clamped;
      saveMeta(state);
    },
    recordCompletion: (state, action: PayloadAction<{ delta: 1 | -1 }>) => {
      const today = getTodayKey();
      const yesterday = getYesterdayKey();

      if (state.lastActiveDate !== today) {
        state.completedToday = 0;
        state.lastActiveDate = today;
      }

      state.completedToday = Math.max(0, state.completedToday + action.payload.delta);

      if (action.payload.delta > 0 && state.lastStudyDate !== today) {
        if (state.lastStudyDate === yesterday) {
          state.streak += 1;
        } else {
          state.streak = 1;
        }
        state.lastStudyDate = today;
      }

      saveMeta(state);
    },
    resetProgressMeta: (state) => {
      state.completedToday = 0;
      state.streak = 0;
      state.lastStudyDate = null;
      state.lastActiveDate = getTodayKey();
      saveMeta(state);
    },
  },
});

export const { updateStats, setDailyGoal, recordCompletion, resetProgressMeta } =
  progressSlice.actions;

export default progressSlice.reducer;
