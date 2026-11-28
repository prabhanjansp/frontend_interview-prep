import { configureStore } from '@reduxjs/toolkit';
import questionsReducer from './slices/questionsSlice';
import filtersReducer from './slices/filtersSlice';
import progressReducer from './slices/progressSlice';
import themeReducer from './slices/themeSlice';
import { useDispatch, useSelector } from 'react-redux';

export const store = configureStore({
  reducer: {
    questions: questionsReducer,
    filters: filtersReducer,
    progress: progressReducer,
    theme: themeReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});
export const useAppDispatch = () => useDispatch();
export const useAppSelector = useSelector;