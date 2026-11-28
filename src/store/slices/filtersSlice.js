import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    section: 'all',
    level: 'all',
    priority: 'all',
    status: 'all',
    search: '',
    sortBy: 'id',
    sortOrder: 'asc',
};

export const filtersSlice = createSlice({
    name: 'filters',
    initialState,
    reducers: {
        setFilter: (state, action) => {
            const { key, value } = action.payload;
            state[key] = value;
            console.log(`📝 Filter ${key} set to: ${value}`, state);
        },
        resetFilters: (state) => {
            state.section = 'all';
            state.level = 'all';
            state.priority = 'all';
            state.status = 'all';
            state.search = '';
            state.sortBy = 'id';
            state.sortOrder = 'asc';
            console.log('📝 Filters reset', state);
        },
        setSearch: (state, action) => {
            state.search = action.payload || '';
            console.log(`📝 Search set to: ${state.search}`);
        },
        setSort: (state, action) => {
            const { sortBy, sortOrder } = action.payload;
            state.sortBy = sortBy || 'id';
            state.sortOrder = sortOrder || 'asc';
            console.log(`📝 Sort set to: ${sortBy} ${sortOrder}`);
        },
    },
});

export const { setFilter, resetFilters, setSearch, setSort } = filtersSlice.actions;
export default filtersSlice.reducer;