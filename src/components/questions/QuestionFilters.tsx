import React, { useMemo } from 'react';
import { FaStar, FaTimes } from 'react-icons/fa';
import { levels, priorities, sections, statuses } from '../../data/questions';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  resetFilters,
  setFilter,
  toggleBookmarkedOnly,
} from '../../store/slices/filtersSlice';
import type {
  QuestionLevel,
  QuestionPriority,
  QuestionStatus,
  SectionName,
} from '../../types';

const QuestionFilters: React.FC = () => {
  const dispatch = useAppDispatch();
  const filters = useAppSelector((state) => state.filters);
  const { items } = useAppSelector((state) => state.questions);

  const sectionCounts = useMemo(() => {
    const map: Record<string, number> = {};
    for (const q of items) {
      map[q.section] = (map[q.section] ?? 0) + 1;
    }
    return map;
  }, [items]);

  const hasActiveFilters =
    filters.section !== 'all' ||
    filters.level !== 'all' ||
    filters.priority !== 'all' ||
    filters.status !== 'all' ||
    filters.bookmarkedOnly ||
    filters.search.trim() !== '';

  return (
    <div className="mt-4 space-y-3.5">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => dispatch(toggleBookmarkedOnly())}
          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
            filters.bookmarkedOnly
              ? 'bg-amber-50 border-amber-300 text-amber-800 dark:bg-amber-950/60 dark:border-amber-700 dark:text-amber-300'
              : 'bg-white dark:bg-[#1b1917] border-[#e4dfd5] dark:border-[#2e2b27] text-stone-600 dark:text-stone-300 hover:bg-[#f7f5f0] dark:hover:bg-[#24211e]'
          }`}
        >
          <FaStar
            className={`w-3 h-3 ${filters.bookmarkedOnly ? 'text-amber-500' : 'text-stone-400'}`}
          />
          Bookmarked
        </button>

        <button
          type="button"
          onClick={() =>
            dispatch(
              setFilter({
                key: 'priority',
                value: filters.priority === 'high' ? 'all' : 'high',
              })
            )
          }
          className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition ${
            filters.priority === 'high'
              ? 'bg-rose-50 border-rose-300 text-rose-800 dark:bg-rose-950/60 dark:border-rose-700 dark:text-rose-300'
              : 'bg-white dark:bg-[#1b1917] border-[#e4dfd5] dark:border-[#2e2b27] text-stone-600 dark:text-stone-300 hover:bg-[#f7f5f0] dark:hover:bg-[#24211e]'
          }`}
        >
          High Priority
        </button>

        {(['not-started', 'in-progress', 'completed'] as QuestionStatus[]).map((st) => (
          <button
            key={st}
            type="button"
            onClick={() =>
              dispatch(
                setFilter({
                  key: 'status',
                  value: filters.status === st ? 'all' : st,
                })
              )
            }
            className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition capitalize ${
              filters.status === st
                ? 'bg-[#fbf1ec] border-[#e7b5a1] text-[#a84826] dark:bg-[#2b1d17] dark:border-[#6a3c2b] dark:text-[#eb906e]'
                : 'bg-white dark:bg-[#1b1917] border-[#e4dfd5] dark:border-[#2e2b27] text-stone-600 dark:text-stone-300 hover:bg-[#f7f5f0] dark:hover:bg-[#24211e]'
            }`}
          >
            {st.replace('-', ' ')}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-section"
            className="text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500"
          >
            Track / Section
          </label>
          <select
            id="filter-section"
            value={filters.section}
            onChange={(e) =>
              dispatch(
                setFilter({
                  key: 'section',
                  value: e.target.value as 'all' | SectionName,
                })
              )
            }
            className="px-3 py-2 text-sm bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#c25934]/30 focus:border-[#c25934]"
          >
            {sections.map((option) => (
              <option key={option.id} value={option.id}>
                {option.id === 'all'
                  ? `${option.name} (${items.length})`
                  : `${option.name} (${sectionCounts[option.id] ?? 0})`}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-level"
            className="text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500"
          >
            Difficulty
          </label>
          <select
            id="filter-level"
            value={filters.level}
            onChange={(e) =>
              dispatch(
                setFilter({
                  key: 'level',
                  value: e.target.value as 'all' | QuestionLevel,
                })
              )
            }
            className="px-3 py-2 text-sm bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#c25934]/30 focus:border-[#c25934]"
          >
            {levels.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-priority"
            className="text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500"
          >
            Priority
          </label>
          <select
            id="filter-priority"
            value={filters.priority}
            onChange={(e) =>
              dispatch(
                setFilter({
                  key: 'priority',
                  value: e.target.value as 'all' | QuestionPriority,
                })
              )
            }
            className="px-3 py-2 text-sm bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#c25934]/30 focus:border-[#c25934]"
          >
            {priorities.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-1">
          <label
            htmlFor="filter-status"
            className="text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500"
          >
            Status
          </label>
          <select
            id="filter-status"
            value={filters.status}
            onChange={(e) =>
              dispatch(
                setFilter({
                  key: 'status',
                  value: e.target.value as 'all' | QuestionStatus,
                })
              )
            }
            className="px-3 py-2 text-sm bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl text-stone-900 dark:text-stone-100 focus:outline-none focus:ring-2 focus:ring-[#c25934]/30 focus:border-[#c25934]"
          >
            {statuses.map((option) => (
              <option key={option.id} value={option.id}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="flex flex-wrap items-center justify-between gap-2 pt-2.5 border-t border-[#e4dfd5] dark:border-[#2e2b27]">
          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="text-stone-500 dark:text-stone-400 font-medium mr-1">
              Active:
            </span>
            {filters.section !== 'all' && (
              <button
                type="button"
                onClick={() => dispatch(setFilter({ key: 'section', value: 'all' }))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#fbf1ec] dark:bg-[#2b1d17] text-[#a84826] dark:text-[#eb906e] font-medium hover:opacity-80 transition"
              >
                {filters.section}
                <FaTimes className="w-2.5 h-2.5" />
              </button>
            )}
            {filters.level !== 'all' && (
              <button
                type="button"
                onClick={() => dispatch(setFilter({ key: 'level', value: 'all' }))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300 font-medium hover:opacity-80 transition"
              >
                {filters.level}
                <FaTimes className="w-2.5 h-2.5" />
              </button>
            )}
            {filters.priority !== 'all' && (
              <button
                type="button"
                onClick={() => dispatch(setFilter({ key: 'priority', value: 'all' }))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-rose-50 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 font-medium hover:opacity-80 transition"
              >
                priority: {filters.priority}
                <FaTimes className="w-2.5 h-2.5" />
              </button>
            )}
            {filters.status !== 'all' && (
              <button
                type="button"
                onClick={() => dispatch(setFilter({ key: 'status', value: 'all' }))}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 font-medium hover:opacity-80 transition"
              >
                status: {filters.status}
                <FaTimes className="w-2.5 h-2.5" />
              </button>
            )}
            {filters.bookmarkedOnly && (
              <button
                type="button"
                onClick={() => dispatch(toggleBookmarkedOnly())}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 font-medium hover:opacity-80 transition"
              >
                bookmarked
                <FaTimes className="w-2.5 h-2.5" />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => dispatch(resetFilters())}
            className="text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline"
          >
            Reset all
          </button>
        </div>
      )}
    </div>
  );
};

export default QuestionFilters;
