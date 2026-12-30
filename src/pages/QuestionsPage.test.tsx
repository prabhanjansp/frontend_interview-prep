import { configureStore } from '@reduxjs/toolkit';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import filtersReducer from '../store/slices/filtersSlice';
import progressReducer from '../store/slices/progressSlice';
import questionsReducer from '../store/slices/questionsSlice';
import themeReducer from '../store/slices/themeSlice';
import QuestionsPage from './QuestionsPage';

const renderQuestionsPage = (initialEntry = '/questions') => {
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
      <MemoryRouter initialEntries={[initialEntry]}>
        <Routes>
          <Route path="/questions" element={<QuestionsPage />} />
          <Route path="/question/:id" element={<div>Detail View</div>} />
        </Routes>
      </MemoryRouter>
    </Provider>
  );

  return { store };
};

describe('QuestionsPage integration', () => {
  it('hydrates URL query parameters into filters on initial render', () => {
    renderQuestionsPage('/questions?section=Security&priority=high');

    expect(screen.getByText(/5 of 262 artifacts/i)).toBeInTheDocument();
    expect(screen.getByText(/XSS prevention techniques/i)).toBeInTheDocument();
  });

  it('filters questions via search input and cycles status directly on a card', async () => {
    const user = userEvent.setup();
    const { store } = renderQuestionsPage('/questions');

    const searchInput = screen.getByLabelText('Search questions');
    await user.type(searchInput, 'XSS prevention');

    await waitFor(() => {
      expect(screen.getByText(/1 of 262 artifacts/i)).toBeInTheDocument();
    });

    const toggleBtn = screen.getByLabelText('Toggle status for 14.1');
    await user.click(toggleBtn);
    expect(store.getState().questions.items.find((q) => q.id === '14.1')?.status).toBe(
      'in-progress'
    );

    await user.click(toggleBtn);
    expect(store.getState().questions.items.find((q) => q.id === '14.1')?.status).toBe(
      'completed'
    );
  });

  it('resets active filters cleanly via Reset all', async () => {
    const user = userEvent.setup();
    renderQuestionsPage('/questions?section=Architecture');

    expect(screen.getByText(/5 of 262 artifacts/i)).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /Reset all/i }));
    expect(screen.getByText(/262 of 262 artifacts/i)).toBeInTheDocument();
  });
});
