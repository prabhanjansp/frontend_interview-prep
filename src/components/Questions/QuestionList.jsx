import React, { useState, useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { 
    FaList, 
    FaTh,
    FaChevronLeft,
    FaChevronRight,
    FaBookOpen,
    FaSort,
    FaSortUp,
    FaSortDown,
} from 'react-icons/fa';
import QuestionItem from './QuestionItem';
import QuestionFilters from './QuestionFilters';
import SearchBar from '../Common/SearchBar';
import EmptyState from '../Common/EmptyState';
import { filterQuestions, sortQuestions } from '../../utils/helpers';
import { setSort } from '../../store/slices/filtersSlice';

const QuestionList = () => {
    const dispatch = useDispatch();
    
    // Get all state from Redux - THIS WILL TRIGGER RE-RENDER WHEN STATE CHANGES
    const { items } = useSelector((state) => {
        console.log('🔄 Questions state updated:', state.questions?.items?.length);
        return state.questions;
    });
    
    const filters = useSelector((state) => {
        console.log('🔄 Filters state updated:', state.filters);
        return state.filters;
    });
    
    const { sortBy, sortOrder } = useSelector((state) => state.filters);
    
    const [viewMode, setViewMode] = useState('list');
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 20;

    // IMPORTANT: filterQuestions MUST be called inside useMemo with proper dependencies
    const filteredQuestions = useMemo(() => {
        console.log('🔍 Recalculating filtered questions...');
        console.log('📊 Items count:', items?.length);
        console.log('📊 Filters:', filters);
        
        const result = filterQuestions(items || [], filters || {});
        console.log('📊 Filtered result:', result.length);
        return result;
    }, [items, filters]); // ✅ Re-run when items or filters change

    // IMPORTANT: sortQuestions MUST be called inside useMemo with proper dependencies
    const sortedQuestions = useMemo(() => {
        console.log('📊 Recalculating sorted questions...');
        console.log('📊 Sort by:', sortBy, 'Order:', sortOrder);
        
        const result = sortQuestions(filteredQuestions, sortBy || 'id', sortOrder || 'asc');
        console.log('📊 Sorted result:', result.length);
        return result;
    }, [filteredQuestions, sortBy, sortOrder]);

    // Pagination
    const totalPages = Math.ceil((sortedQuestions?.length || 0) / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const currentQuestions = sortedQuestions?.slice(startIndex, endIndex) || [];

    // Reset page when filters change
    useEffect(() => {
        console.log('🔄 Filters changed, resetting to page 1');
        setCurrentPage(1);
    }, [filters]);

    const goToPage = (page) => {
        setCurrentPage(Math.max(1, Math.min(page, totalPages || 1)));
    };

    const handleSortChange = (newSortBy) => {
        const newSortOrder = sortBy === newSortBy && sortOrder === 'asc' ? 'desc' : 'asc';
        console.log('📊 Sort changed:', newSortBy, newSortOrder);
        dispatch(setSort({ sortBy: newSortBy, sortOrder: newSortOrder }));
    };

    const getSortIcon = (field) => {
        if (sortBy !== field) return <FaSort className="w-3 h-3" />;
        return sortOrder === 'asc' ? <FaSortUp className="w-3 h-3" /> : <FaSortDown className="w-3 h-3" />;
    };

    // If no items, show loading state
    if (!items || items.length === 0) {
        return (
            <div className="space-y-6 animate-fade-in">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold dark:text-white">Questions</h1>
                        <p className="text-gray-500 dark:text-gray-400">Loading questions...</p>
                    </div>
                </div>
                <div className="bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-12 text-center border border-gray-200 dark:border-gray-700">
                    <FaBookOpen className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-semibold dark:text-white mb-2">No Questions Found</h3>
                    <p className="text-gray-500 dark:text-gray-400">
                        Please check your data file or try again later.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6 animate-fade-in">
            {/* Page Header */}
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold dark:text-white">Questions</h1>
                    <p className="text-gray-500 dark:text-gray-400">
                        {filteredQuestions?.length || 0} questions found
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex bg-gray-100 dark:bg-dark-bg-300 rounded-lg p-1">
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 rounded-md transition ${
                                viewMode === 'list'
                                    ? 'bg-white dark:bg-dark-bg-200 shadow-md'
                                    : 'hover:bg-gray-200 dark:hover:bg-dark-bg-400'
                            }`}
                            aria-label="List view"
                        >
                            <FaList className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 rounded-md transition ${
                                viewMode === 'grid'
                                    ? 'bg-white dark:bg-dark-bg-200 shadow-md'
                                    : 'hover:bg-gray-200 dark:hover:bg-dark-bg-400'
                            }`}
                            aria-label="Grid view"
                        >
                            <FaTh className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Search and Filters */}
            <div className="bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-4 border border-gray-200 dark:border-gray-700">
                <SearchBar placeholder="Search questions by topic, keyword..." />
                <QuestionFilters />
            </div>

            {/* Sort Options */}
            <div className="flex flex-wrap items-center gap-3 bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-3 border border-gray-200 dark:border-gray-700">
                <span className="text-sm text-gray-500 dark:text-gray-400 font-medium">Sort by:</span>
                <button
                    onClick={() => handleSortChange('id')}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm transition ${
                        sortBy === 'id'
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                            : 'hover:bg-gray-100 dark:hover:bg-dark-bg-300 text-gray-600 dark:text-gray-400'
                    }`}
                >
                    ID {getSortIcon('id')}
                </button>
                <button
                    onClick={() => handleSortChange('priority')}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm transition ${
                        sortBy === 'priority'
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                            : 'hover:bg-gray-100 dark:hover:bg-dark-bg-300 text-gray-600 dark:text-gray-400'
                    }`}
                >
                    Priority {getSortIcon('priority')}
                </button>
                <button
                    onClick={() => handleSortChange('status')}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm transition ${
                        sortBy === 'status'
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                            : 'hover:bg-gray-100 dark:hover:bg-dark-bg-300 text-gray-600 dark:text-gray-400'
                    }`}
                >
                    Status {getSortIcon('status')}
                </button>
                <button
                    onClick={() => handleSortChange('estMinutes')}
                    className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm transition ${
                        sortBy === 'estMinutes'
                            ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                            : 'hover:bg-gray-100 dark:hover:bg-dark-bg-300 text-gray-600 dark:text-gray-400'
                    }`}
                >
                    Time {getSortIcon('estMinutes')}
                </button>
            </div>

            {/* Results */}
            {currentQuestions && currentQuestions.length > 0 ? (
                <>
                    <div className={`grid ${viewMode === 'list' ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-4`}>
                        {currentQuestions.map((question) => (
                            <QuestionItem 
                                key={question.id || question._id || Math.random().toString()}
                                question={question} 
                                viewMode={viewMode}
                            />
                        ))}
                    </div>

                    {totalPages > 1 && (
                        <div className="flex flex-wrap items-center justify-between gap-4 bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-4 border border-gray-200 dark:border-gray-700">
                            <div className="text-sm text-gray-500 dark:text-gray-400">
                                Showing {startIndex + 1} to {Math.min(endIndex, sortedQuestions?.length || 0)} of {sortedQuestions?.length || 0}
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    onClick={() => goToPage(currentPage - 1)}
                                    disabled={currentPage === 1}
                                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-bg-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                    aria-label="Previous page"
                                >
                                    <FaChevronLeft className="w-4 h-4" />
                                </button>
                                <div className="flex items-center gap-1">
                                    {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                                        let pageNum;
                                        if (totalPages <= 5) {
                                            pageNum = i + 1;
                                        } else if (currentPage <= 3) {
                                            pageNum = i + 1;
                                        } else if (currentPage >= totalPages - 2) {
                                            pageNum = totalPages - 4 + i;
                                        } else {
                                            pageNum = currentPage - 2 + i;
                                        }
                                        
                                        return (
                                            <button
                                                key={`page-${pageNum}`}
                                                onClick={() => goToPage(pageNum)}
                                                className={`w-8 h-8 rounded-lg text-sm font-medium transition ${
                                                    currentPage === pageNum
                                                        ? 'bg-blue-600 text-white'
                                                        : 'hover:bg-gray-100 dark:hover:bg-dark-bg-300 dark:text-white'
                                                }`}
                                            >
                                                {pageNum}
                                            </button>
                                        );
                                    })}
                                </div>
                                <button
                                    onClick={() => goToPage(currentPage + 1)}
                                    disabled={currentPage === totalPages}
                                    className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-bg-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
                                    aria-label="Next page"
                                >
                                    <FaChevronRight className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    )}
                </>
            ) : (
                <EmptyState 
                    title="No questions found"
                    description="Try adjusting your filters or search terms to find what you're looking for."
                    icon={<FaBookOpen className="w-12 h-12" />}
                />
            )}
        </div>
    );
};

export default QuestionList;