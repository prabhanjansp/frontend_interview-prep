import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter, resetFilters } from '../../store/slices/filtersSlice';
import { sections, levels, priorities, statuses } from '../../data/questions';

const QuestionFilters = () => {
    const dispatch = useDispatch();
    const filters = useSelector((state) => state.filters);

    const handleFilterChange = (key, value) => {
        console.log(`🔍 Filter changed: ${key} = ${value}`);
        dispatch(setFilter({ key, value }));
    };

    const handleReset = () => {
        console.log('🔄 Resetting all filters');
        dispatch(resetFilters());
    };

    const hasActiveFilters = filters.section !== 'all' || 
                           filters.level !== 'all' || 
                           filters.priority !== 'all' || 
                           filters.status !== 'all';

    const getFilterLabel = (key, value) => {
        if (value === 'all') return null;
        let options;
        switch(key) {
            case 'section': options = sections; break;
            case 'level': options = levels; break;
            case 'priority': options = priorities; break;
            case 'status': options = statuses; break;
            default: return null;
        }
        const found = options.find(opt => opt.id === value || opt.value === value);
        return found ? (found.name || found.label || found.id) : value;
    };

    return (
        <div className="mt-4 space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {/* Section Filter */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Section
                    </label>
                    <select
                        value={filters.section || 'all'}
                        onChange={(e) => handleFilterChange('section', e.target.value)}
                        className="px-3 py-2 bg-gray-50 dark:bg-dark-bg-300 border border-gray-200 dark:border-gray-700 rounded-lg text-sm dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    >
                        {sections && sections.map((option) => (
                            <option key={option.id} value={option.id}>
                                {option.name || option.label || option.id}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Level Filter */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Level
                    </label>
                    <select
                        value={filters.level || 'all'}
                        onChange={(e) => handleFilterChange('level', e.target.value)}
                        className="px-3 py-2 bg-gray-50 dark:bg-dark-bg-300 border border-gray-200 dark:border-gray-700 rounded-lg text-sm dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    >
                        {levels && levels.map((option) => (
                            <option key={option.id} value={option.id}>
                                {option.label || option.name || option.id}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Priority Filter */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Priority
                    </label>
                    <select
                        value={filters.priority || 'all'}
                        onChange={(e) => handleFilterChange('priority', e.target.value)}
                        className="px-3 py-2 bg-gray-50 dark:bg-dark-bg-300 border border-gray-200 dark:border-gray-700 rounded-lg text-sm dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    >
                        {priorities && priorities.map((option) => (
                            <option key={option.id} value={option.id}>
                                {option.label || option.name || option.id}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Status Filter */}
                <div className="flex flex-col gap-1">
                    <label className="text-xs font-medium text-gray-500 dark:text-gray-400">
                        Status
                    </label>
                    <select
                        value={filters.status || 'all'}
                        onChange={(e) => handleFilterChange('status', e.target.value)}
                        className="px-3 py-2 bg-gray-50 dark:bg-dark-bg-300 border border-gray-200 dark:border-gray-700 rounded-lg text-sm dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    >
                        {statuses && statuses.map((option) => (
                            <option key={option.id} value={option.id}>
                                {option.label || option.name || option.id}
                            </option>
                        ))}
                    </select>
                </div>
            </div>

            {/* Active Filters Display */}
            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-gray-200 dark:border-gray-700">
                <div className="text-sm text-gray-500 dark:text-gray-400">
                    {hasActiveFilters ? (
                        <span className="flex items-center gap-1 flex-wrap">
                            <span className="font-medium">Active filters:</span>
                            {filters.section !== 'all' && (
                                <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 rounded-full text-xs">
                                    {getFilterLabel('section', filters.section)}
                                </span>
                            )}
                            {filters.level !== 'all' && (
                                <span className="px-2 py-0.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-xs">
                                    {getFilterLabel('level', filters.level)}
                                </span>
                            )}
                            {filters.priority !== 'all' && (
                                <span className="px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full text-xs">
                                    {getFilterLabel('priority', filters.priority)}
                                </span>
                            )}
                            {filters.status !== 'all' && (
                                <span className="px-2 py-0.5 bg-gray-100 dark:bg-gray-700/30 text-gray-700 dark:text-gray-400 rounded-full text-xs">
                                    {getFilterLabel('status', filters.status)}
                                </span>
                            )}
                        </span>
                    ) : (
                        <span>No filters applied</span>
                    )}
                </div>
                {hasActiveFilters && (
                    <button
                        onClick={handleReset}
                        className="text-sm text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                        Reset All
                    </button>
                )}
            </div>
        </div>
    );
};

export default QuestionFilters;