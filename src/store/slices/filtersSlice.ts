import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { FilterState, SortField, SortOrder } from '../../types';

const initialState: FilterState = {
  section: 'all',
  level: 'all',
  priority: 'all',
  status: 'all',
  bookmarkedOnly: false,
  search: '',
  sortBy: 'id',
  sortOrder: 'asc',
};

type FilterKey = 'section' | 'level' | 'priority' | 'status';

export const filtersSlice = createSlice({
  name: 'filters',
  initialState,
  reducers: {
    setFilter: <K extends FilterKey>(
      state: FilterState,
      action: PayloadAction<{ key: K; value: FilterState[K] }>
    ) => {
      state[action.payload.key] = action.payload.value;
    },
    setMultipleFilters: (state, action: PayloadAction<Partial<FilterState>>) => {
      return { ...state, ...action.payload };
    },
    toggleBookmarkedOnly: (state) => {
      state.bookmarkedOnly = !state.bookmarkedOnly;
    },
    setSearch: (state, action: PayloadAction<string>) => {
      state.search = action.payload;
    },
    setSort: (
      state,
      action: PayloadAction<{ sortBy: SortField; sortOrder: SortOrder }>
    ) => {
      state.sortBy = action.payload.sortBy;
      state.sortOrder = action.payload.sortOrder;
    },
    resetFilters: () => initialState,
  },
});

export const {
  setFilter,
  setMultipleFilters,
  toggleBookmarkedOnly,
  setSearch,
  setSort,
  resetFilters,
} = filtersSlice.actions;

export default filtersSlice.reducer;
