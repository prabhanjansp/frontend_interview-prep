import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { questionsData } from '../../data/questions';
import type { Question, QuestionStatus, UserProgressMap } from '../../types';

const PROGRESS_STORAGE_KEY = 'fip_user_progress_v1';
const LEGACY_STORAGE_KEY = 'questions';

const isValidStatus = (value: unknown): value is QuestionStatus =>
  value === 'not-started' || value === 'in-progress' || value === 'completed';

const loadProgressMap = (): UserProgressMap => {
  try {
    const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as unknown;
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        return parsed as UserProgressMap;
      }
    }

    // Migrate legacy full-array localStorage data if present
    const legacy = localStorage.getItem(LEGACY_STORAGE_KEY);
    if (legacy) {
      const parsedLegacy = JSON.parse(legacy) as unknown;
      if (Array.isArray(parsedLegacy)) {
        const migrated: UserProgressMap = {};
        for (const item of parsedLegacy) {
          if (item && typeof item === 'object' && 'id' in item) {
            const record = item as Record<string, unknown>;
            const id = String(record.id);
            const status = isValidStatus(record.status) ? record.status : 'not-started';
            const notes = typeof record.notes === 'string' ? record.notes : '';
            const bookmarked = Boolean(record.bookmarked);
            if (status !== 'not-started' || notes.trim() !== '' || bookmarked) {
              migrated[id] = { status, notes, bookmarked };
            }
          }
        }
        localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(migrated));
        return migrated;
      }
    }
  } catch {
    // Ignore corrupt localStorage and fall back to fresh state
  }
  return {};
};

const saveProgressMap = (items: Question[]): void => {
  try {
    const progressMap: UserProgressMap = {};
    for (const q of items) {
      if (q.status !== 'not-started' || q.notes.trim() !== '' || q.bookmarked || q.updatedAt) {
        progressMap[q.id] = {
          status: q.status,
          notes: q.notes,
          bookmarked: q.bookmarked,
          ...(q.updatedAt ? { updatedAt: q.updatedAt } : {}),
        };
      }
    }
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progressMap));
  } catch {
    // Ignore storage quota errors
  }
};

const mergeQuestionsWithProgress = (): Question[] => {
  const progressMap = loadProgressMap();
  return questionsData.map((question) => {
    const saved = progressMap[question.id];
    if (!saved) return question;
    return {
      ...question,
      status: isValidStatus(saved.status) ? saved.status : 'not-started',
      notes: typeof saved.notes === 'string' ? saved.notes : '',
      bookmarked: Boolean(saved.bookmarked),
      updatedAt: saved.updatedAt,
    };
  });
};

export interface QuestionsState {
  items: Question[];
  loading: boolean;
  error: string | null;
  selectedQuestionId: string | null;
}

const initialState: QuestionsState = {
  items: mergeQuestionsWithProgress(),
  loading: false,
  error: null,
  selectedQuestionId: null,
};

export const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    updateQuestionStatus: (
      state,
      action: PayloadAction<{ id: string; status: QuestionStatus }>
    ) => {
      const question = state.items.find((q) => q.id === action.payload.id);
      if (question) {
        question.status = action.payload.status;
        question.updatedAt = new Date().toISOString();
        saveProgressMap(state.items);
      }
    },
    updateQuestionNotes: (state, action: PayloadAction<{ id: string; notes: string }>) => {
      const question = state.items.find((q) => q.id === action.payload.id);
      if (question) {
        question.notes = action.payload.notes;
        question.updatedAt = new Date().toISOString();
        saveProgressMap(state.items);
      }
    },
    toggleBookmark: (state, action: PayloadAction<{ id: string }>) => {
      const question = state.items.find((q) => q.id === action.payload.id);
      if (question) {
        question.bookmarked = !question.bookmarked;
        question.updatedAt = new Date().toISOString();
        saveProgressMap(state.items);
      }
    },
    selectQuestion: (state, action: PayloadAction<string | null>) => {
      state.selectedQuestionId = action.payload;
    },
    clearSelectedQuestion: (state) => {
      state.selectedQuestionId = null;
    },
    resetProgress: (state) => {
      for (const question of state.items) {
        question.status = 'not-started';
        question.notes = '';
        question.bookmarked = false;
        delete question.updatedAt;
      }
      saveProgressMap(state.items);
    },
  },
});

export const {
  updateQuestionStatus,
  updateQuestionNotes,
  toggleBookmark,
  selectQuestion,
  clearSelectedQuestion,
  resetProgress,
} = questionsSlice.actions;

export default questionsSlice.reducer;
