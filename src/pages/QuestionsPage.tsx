import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaBookOpen,
  FaChevronLeft,
  FaChevronRight,
  FaList,
  FaSort,
  FaSortDown,
  FaSortUp,
  FaTh,
} from 'react-icons/fa';
import { useLocation, useSearchParams } from 'react-router-dom';
import QuestionFilters from '../components/questions/QuestionFilters';
import QuestionItem from '../components/questions/QuestionItem';
import EmptyState from '../components/ui/EmptyState';
import SearchBar from '../components/ui/SearchBar';
import { sectionNames } from '../data/questions';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { resetFilters, setMultipleFilters, setSort } from '../store/slices/filtersSlice';
import type {
  FilterState,
  QuestionLevel,
  QuestionPriority,
  QuestionStatus,
  SectionName,
  SortField,
  SortOrder,
} from '../types';
import {
  filterQuestions,
  formatMinutes,
  getTotalEstimatedTime,
  sortQuestions,
} from '../utils/helpers';

const validSections = new Set<string>(sectionNames);
const validLevels = new Set<string>(['beginner', 'intermediate', 'advanced', 'all-levels']);
const validPriorities = new Set<string>(['high', 'medium', 'low']);
const validStatuses = new Set<string>(['not-started', 'in-progress', 'completed']);
const validSorts = new Set<string>(['id', 'priority', 'level', 'status', 'estMinutes']);

const parseFiltersFromSearch = (searchStr: string): { filters: FilterState; page: number } => {
  const params = new URLSearchParams(searchStr);

  const sec = params.get('section');
  const lvl = params.get('level');
  const pri = params.get('priority');
  const st = params.get('status');
  const bm = params.get('bookmarked');
  const q = params.get('q') ?? '';
  const sort = params.get('sort');
  const order = params.get('order');
  const rawPage = Number.parseInt(params.get('page') ?? '1', 10);

  return {
    filters: {
      section: sec && validSections.has(sec) ? (sec as SectionName) : 'all',
      level: lvl && validLevels.has(lvl) ? (lvl as QuestionLevel) : 'all',
      priority: pri && validPriorities.has(pri) ? (pri as QuestionPriority) : 'all',
      status: st && validStatuses.has(st) ? (st as QuestionStatus) : 'all',
      bookmarkedOnly: bm === 'true',
      search: q,
      sortBy: sort && validSorts.has(sort) ? (sort as SortField) : 'id',
      sortOrder: order === 'desc' ? 'desc' : 'asc',
    },
    page: Number.isNaN(rawPage) || rawPage < 1 ? 1 : rawPage,
  };
};

const serializeSearchFromFilters = (filters: FilterState, page: number): string => {
  const params = new URLSearchParams();
  if (filters.section !== 'all') params.set('section', filters.section);
  if (filters.level !== 'all') params.set('level', filters.level);
  if (filters.priority !== 'all') params.set('priority', filters.priority);
  if (filters.status !== 'all') params.set('status', filters.status);
  if (filters.bookmarkedOnly) params.set('bookmarked', 'true');
  if (filters.search.trim()) params.set('q', filters.search.trim());
  if (filters.sortBy !== 'id') params.set('sort', filters.sortBy);
  if (filters.sortOrder !== 'asc') params.set('order', filters.sortOrder);
  if (page > 1) params.set('page', String(page));
  const str = params.toString();
  return str ? `?${str}` : '';
};

const sortButtons: { field: SortField; label: string }[] = [
  { field: 'id', label: 'ID' },
  { field: 'priority', label: 'Priority' },
  { field: 'level', label: 'Level' },
  { field: 'status', label: 'Status' },
  { field: 'estMinutes', label: 'Est. Time' },
];

const QuestionsPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const [, setSearchParams] = useSearchParams();

  const { items } = useAppSelector((state) => state.questions);
  const filters = useAppSelector((state) => state.filters);

  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [currentPage, setCurrentPage] = useState<number>(() =>
    parseFiltersFromSearch(location.search).page
  );

  const itemsPerPage = 20;
  const lastWrittenSearchRef = useRef<string | null>(null);
  const hydratedRef = useRef(false);

  useEffect(() => {
    if (lastWrittenSearchRef.current === location.search) {
      lastWrittenSearchRef.current = null;
      return;
    }

    const parsed = parseFiltersFromSearch(location.search);
    if (location.search !== '' || !hydratedRef.current) {
      dispatch(setMultipleFilters(parsed.filters));
      setCurrentPage(parsed.page);
    }
    hydratedRef.current = true;
  }, [location.search, dispatch]);

  const filteredQuestions = useMemo(() => {
    return filterQuestions(items, filters);
  }, [items, filters]);

  const sortedQuestions = useMemo(() => {
    return sortQuestions(filteredQuestions, filters.sortBy, filters.sortOrder);
  }, [filteredQuestions, filters.sortBy, filters.sortOrder]);

  const totalPages = Math.max(1, Math.ceil(sortedQuestions.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIndex = (safePage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentQuestions = sortedQuestions.slice(startIndex, endIndex);

  const prevFilterSignatureRef = useRef<string>(
    JSON.stringify({
      section: filters.section,
      level: filters.level,
      priority: filters.priority,
      status: filters.status,
      bookmarkedOnly: filters.bookmarkedOnly,
      search: filters.search,
    })
  );

  useEffect(() => {
    const sig = JSON.stringify({
      section: filters.section,
      level: filters.level,
      priority: filters.priority,
      status: filters.status,
      bookmarkedOnly: filters.bookmarkedOnly,
      search: filters.search,
    });
    if (prevFilterSignatureRef.current !== sig) {
      prevFilterSignatureRef.current = sig;
      setCurrentPage(1);
    }
  }, [
    filters.section,
    filters.level,
    filters.priority,
    filters.status,
    filters.bookmarkedOnly,
    filters.search,
  ]);

  useEffect(() => {
    if (!hydratedRef.current) return;
    const nextSearch = serializeSearchFromFilters(filters, safePage);
    if (nextSearch !== location.search) {
      lastWrittenSearchRef.current = nextSearch;
      const params = new URLSearchParams(nextSearch.startsWith('?') ? nextSearch.slice(1) : '');
      setSearchParams(params, { replace: true });
    }
  }, [filters, safePage, location.search, setSearchParams]);

  const handleSortChange = (field: SortField) => {
    const nextOrder: SortOrder =
      filters.sortBy === field && filters.sortOrder === 'asc' ? 'desc' : 'asc';
    dispatch(setSort({ sortBy: field, sortOrder: nextOrder }));
  };

  const getSortIcon = (field: SortField) => {
    if (filters.sortBy !== field) return <FaSort className="w-3 h-3 opacity-50" />;
    return filters.sortOrder === 'asc' ? (
      <FaSortUp className="w-3 h-3" />
    ) : (
      <FaSortDown className="w-3 h-3" />
    );
  };

  const goToPage = (page: number) => {
    const target = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(target);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredMinutes = useMemo(
    () => getTotalEstimatedTime(filteredQuestions),
    [filteredQuestions]
  );

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            Question Bank
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-0.5 font-mono tabular-nums">
            {filteredQuestions.length} of {items.length} artifacts • {formatMinutes(filteredMinutes)} total
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <div className="inline-flex bg-[#f1ede4] dark:bg-[#1f1d1a] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl p-1">
            <button
              type="button"
              onClick={() => setViewMode('list')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-[#2a2723] text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
              aria-label="List view"
            >
              <FaList className="w-3.5 h-3.5" />
              List
            </button>
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-[#2a2723] text-stone-900 dark:text-stone-100 shadow-xs'
                  : 'text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
              aria-label="Grid view"
            >
              <FaTh className="w-3.5 h-3.5" />
              Grid
            </button>
          </div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="surface-card p-4 sm:p-5">
        <SearchBar />
        <QuestionFilters />
      </div>

      {/* Sort Bar */}
      <div className="surface-card px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-medium text-stone-500 dark:text-stone-400 mr-1">
            Sort by:
          </span>
          {sortButtons.map((btn) => {
            const active = filters.sortBy === btn.field;
            return (
              <button
                key={btn.field}
                type="button"
                onClick={() => handleSortChange(btn.field)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition ${
                  active
                    ? 'bg-[#fbf1ec] dark:bg-[#2b1d17] text-[#a84826] dark:text-[#eb906e]'
                    : 'text-stone-600 dark:text-stone-400 hover:bg-[#f1ede4] dark:hover:bg-[#24211e]'
                }`}
              >
                {btn.label}
                {getSortIcon(btn.field)}
              </button>
            );
          })}
        </div>

        <span className="text-xs text-stone-400 dark:text-stone-500 hidden sm:inline font-mono">
          Tip: click status circle to cycle
        </span>
      </div>

      {/* Results */}
      {currentQuestions.length > 0 ? (
        <>
          <div
            className={
              viewMode === 'list'
                ? 'space-y-3'
                : 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'
            }
          >
            {currentQuestions.map((question) => (
              <QuestionItem
                key={question.id}
                question={question}
                viewMode={viewMode}
              />
            ))}
          </div>

          {totalPages > 1 && (
            <div className="surface-card px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="text-xs font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                Showing {startIndex + 1}–{Math.min(endIndex, sortedQuestions.length)} of{' '}
                {sortedQuestions.length}
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => goToPage(safePage - 1)}
                  disabled={safePage === 1}
                  className="p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-[#f1ede4] dark:hover:bg-[#24211e] disabled:opacity-40 disabled:cursor-not-allowed transition"
                  aria-label="Previous page"
                >
                  <FaChevronLeft className="w-3.5 h-3.5" />
                </button>

                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum: number;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (safePage <= 3) {
                    pageNum = i + 1;
                  } else if (safePage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = safePage - 2 + i;
                  }

                  return (
                    <button
                      key={pageNum}
                      type="button"
                      onClick={() => goToPage(pageNum)}
                      className={`w-8 h-8 rounded-lg text-xs font-mono font-semibold transition ${
                        safePage === pageNum
                          ? 'bg-[#c25934] text-white'
                          : 'text-stone-600 dark:text-stone-300 hover:bg-[#f1ede4] dark:hover:bg-[#24211e]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => goToPage(safePage + 1)}
                  disabled={safePage === totalPages}
                  className="p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-[#f1ede4] dark:hover:bg-[#24211e] disabled:opacity-40 disabled:cursor-not-allowed transition"
                  aria-label="Next page"
                >
                  <FaChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          )}
        </>
      ) : (
        <EmptyState
          title="No matching questions"
          description="Try clearing a filter or searching with broader keywords."
          icon={<FaBookOpen className="w-8 h-8" />}
          action={
            <button
              type="button"
              onClick={() => dispatch(resetFilters())}
              className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#c25934] hover:bg-[#a84826] text-white transition"
            >
              Reset All Filters
            </button>
          }
        />
      )}
    </div>
  );
};

export default QuestionsPage;
