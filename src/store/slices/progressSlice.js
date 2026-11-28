import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    stats: {
        total: 0,
        completed: 0,
        inProgress: 0,
        notStarted: 0,
        bookmarked: 0,
    },
    dailyGoal: 5,
    streak: 0,
    lastStudyDate: null,
};

export const progressSlice = createSlice({
    name: 'progress',
    initialState,
    reducers: {
        updateStats: (state, action) => {
            // Ensure all values exist with fallbacks
            const stats = action.payload || {};
            state.stats = {
                total: stats.total || 0,
                completed: stats.completed || 0,
                inProgress: stats.inProgress || 0,
                notStarted: stats.notStarted || 0,
                bookmarked: stats.bookmarked || 0,
            };
        },
        setDailyGoal: (state, action) => {
            state.dailyGoal = action.payload || 5;
        },
        updateStreak: (state) => {
            const today = new Date().toDateString();
            if (state.lastStudyDate === today) return;

            const yesterday = new Date();
            yesterday.setDate(yesterday.getDate() - 1);

            if (state.lastStudyDate === yesterday.toDateString()) {
                state.streak += 1;
            } else {
                state.streak = 1;
            }
            state.lastStudyDate = today;
        },
    },
});

export const { updateStats, setDailyGoal, updateStreak } = progressSlice.actions;
export default progressSlice.reducer;