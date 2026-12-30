import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import filtersReducer from '../store/slices/filtersSlice';
import progressReducer from '../store/slices/progressSlice';
import questionsReducer from '../store/slices/questionsSlice';
import themeReducer from '../store/slices/themeSlice';
import QuestionDetailPage from './QuestionDetailPage';

const renderDetailPage = (id = '1.1') => {
  const store = configureStore({
    reducer: {
      questions: questionsReducer,
      filters: filtersReducer,
      progress: progressReducer,
      theme: themeReducer,
    },
  });

  render(
    <Provider store={store}>
      <MemoryRouter initialEntries={[`/question/${id}`]}>
        <Routes>
          <Route path="/question/:id" element={<QuestionDetailPage />} />
          <Route path="/questions" element={<div>Question Bank</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

  return { store };
};

describe('QuestionDetailPage integration', () => {
  it('supports self-quiz reveal, status switching, note editing, and resets state on Next', async () => {
    const user = userEvent.setup();
    const { store } = renderDetailPage('1.1');

    // Answer starts hidden
    expect(screen.queryByText(/Core Explanation/i)).not.toBeInTheDocument();

    // Reveal answer
    await user.click(screen.getByRole('button', { name: /Reveal Answer/i }));
    expect(screen.getByText(/Core Explanation/i)).toBeInTheDocument();

    // Mark completed
    await user.click(screen.getByRole('button', { name: 'Completed' }));
    expect(store.getState().questions.items.find((q) => q.id === '1.1')?.status).toBe(
      'completed'
    );
    expect(store.getState().progress.completedToday).toBe(1);

    // Edit & save notes
    await user.click(screen.getByRole('button', { name: /Add Notes/i }));
    const textarea = screen.getByPlaceholderText(/Write your mental model/i);
    await user.type(textarea, 'Check microtask starvation');
    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(store.getState().questions.items.find((q) => q.id === '1.1')?.notes).toBe(
      'Check microtask starvation'
    );

    // Navigating to Next question resets answer reveal and edit mode
    await user.click(screen.getByRole('button', { name: /Add Notes|Edit Notes/i }));
    await user.click(screen.getByRole('button', { name: /Next/i }));

    expect(screen.getByText(/artifact:\/\/question-1\.2/i)).toBeInTheDocument();
    expect(screen.queryByText(/Core Explanation/i)).not.toBeInTheDocument();
    expect(screen.queryByPlaceholderText(/Write your mental model/i)).not.toBeInTheDocument();
  });
});
