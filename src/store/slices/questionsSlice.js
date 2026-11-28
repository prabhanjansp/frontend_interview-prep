import { createSlice } from '@reduxjs/toolkit';
import { questionsData } from '../../data/questions';

// Load from localStorage with error handling
const loadQuestions = () => {
  try {
    const saved = localStorage.getItem('questions');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (error) {
    console.error('Error loading questions:', error);
  }
  return questionsData || [];
};

// Save to localStorage
const saveQuestions = (questions) => {
  try {
    if (Array.isArray(questions)) {
      localStorage.setItem('questions', JSON.stringify(questions));
    }
  } catch (error) {
    console.error('Error saving questions:', error);
  }
};

const initialState = {
  items: loadQuestions(),
  loading: false,
  error: null,
  selectedQuestion: null,
};

export const questionsSlice = createSlice({
  name: 'questions',
  initialState,
  reducers: {
    updateQuestionStatus: (state, action) => {
      const { id, status } = action.payload;
      if (state.items && Array.isArray(state.items)) {
        const question = state.items.find(q => q && q.id === id);
        if (question) {
          question.status = status;
          saveQuestions(state.items);
        }
      }
    },
    updateQuestionNotes: (state, action) => {
      const { id, notes } = action.payload;
      if (state.items && Array.isArray(state.items)) {
        const question = state.items.find(q => q && q.id === id);
        if (question) {
          question.notes = notes;
          saveQuestions(state.items);
        }
      }
    },
    toggleBookmark: (state, action) => {
      const { id } = action.payload;
      if (state.items && Array.isArray(state.items)) {
        const question = state.items.find(q => q && q.id === id);
        if (question) {
          question.bookmarked = !question.bookmarked;
          saveQuestions(state.items);
        }
      }
    },
    selectQuestion: (state, action) => {
      state.selectedQuestion = action.payload || null;
    },
    clearSelectedQuestion: (state) => {
      state.selectedQuestion = null;
    },
    resetProgress: (state) => {
      if (state.items && Array.isArray(state.items)) {
        state.items.forEach(q => {
          if (q) {
            q.status = 'not-started';
            q.notes = '';
            q.bookmarked = false;
          }
        });
        saveQuestions(state.items);
      }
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