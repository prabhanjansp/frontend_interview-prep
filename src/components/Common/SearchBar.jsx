import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearch } from '../../store/slices/filtersSlice';
import { FaSearch, FaTimes } from 'react-icons/fa';

const SearchBar = ({ placeholder = "Search questions by topic, keyword..." }) => {
    const dispatch = useDispatch();
    const searchValue = useSelector((state) => state.filters.search || '');
    const [searchTerm, setSearchTerm] = useState(searchValue);

    // Update local state when Redux state changes
    useEffect(() => {
        setSearchTerm(searchValue);
    }, [searchValue]);

    // Update search in Redux with debounce
    useEffect(() => {
        const timer = setTimeout(() => {
            if (searchTerm !== searchValue) {
                console.log('🔍 Dispatching search:', searchTerm);
                dispatch(setSearch(searchTerm));
            }
        }, 300);

        return () => clearTimeout(timer);
    }, [searchTerm, dispatch, searchValue]);

    const handleClear = () => {
        setSearchTerm('');
        dispatch(setSearch(''));
    };

    return (
        <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FaSearch className="text-muted" />
            </div>
            <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={placeholder}
                className="w-full pl-10 pr-10 py-2.5 bg-input border border-primary rounded-lg focus:ring-2 focus:ring-accent-blue focus:border-transparent text-primary placeholder-muted transition"
            />
            {searchTerm && (
                <button
                    onClick={handleClear}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted hover:text-secondary transition"
                    aria-label="Clear search"
                >
                    <FaTimes className="w-4 h-4" />
                </button>
            )}
        </div>
    );
};

export default SearchBar;