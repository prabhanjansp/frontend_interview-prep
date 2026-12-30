import { configureStore } from '@reduxjs/toolkit';
import filtersReducer from './slices/filtersSlice';
import progressReducer from './slices/progressSlice';
import questionsReducer from './slices/questionsSlice';
import themeReducer from './slices/themeSlice';

export const store = configureStore({
  reducer: {
    questions: questionsReducer,
    filters: filtersReducer,
    progress: progressReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
