import React, { useEffect, useRef, useState } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { setSearch } from '../../store/slices/filtersSlice';

interface SearchBarProps {
  placeholder?: string;
  onSearchCommit?: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = 'Search by question, ID (e.g. 2.11), topic, or section...',
  onSearchCommit,
}) => {
  const dispatch = useAppDispatch();
  const searchValue = useAppSelector((state) => state.filters.search);
  const [localTerm, setLocalTerm] = useState(searchValue);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setLocalTerm(searchValue);
  }, [searchValue]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (localTerm !== searchValue) {
        dispatch(setSearch(localTerm));
        onSearchCommit?.(localTerm);
      }
    }, 220);
    return () => clearTimeout(timer);
  }, [localTerm, searchValue, dispatch, onSearchCommit]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (!isTyping && event.key === '/') {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleClear = () => {
    setLocalTerm('');
    dispatch(setSearch(''));
    onSearchCommit?.('');
    inputRef.current?.focus();
  };

  return (
    <div className="relative w-full">
      <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
        <FaSearch className="w-3.5 h-3.5 text-stone-400 dark:text-stone-500" />
      </div>
      <input
        ref={inputRef}
        type="text"
        value={localTerm}
        onChange={(e) => setLocalTerm(e.target.value)}
        placeholder={placeholder}
        aria-label="Search questions"
        className="w-full pl-10 pr-16 py-2.5 text-sm bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl text-stone-900 dark:text-stone-100 placeholder-stone-400 dark:placeholder-stone-500 focus:outline-none focus:ring-2 focus:ring-[#c25934]/30 focus:border-[#c25934] dark:focus:border-[#de734e] transition"
      />
      <div className="absolute inset-y-0 right-0 pr-3 flex items-center gap-1.5">
        {localTerm ? (
          <button
            type="button"
            onClick={handleClear}
            className="p-1 rounded-md text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 hover:bg-stone-200/70 dark:hover:bg-stone-800 transition"
            aria-label="Clear search"
          >
            <FaTimes className="w-3.5 h-3.5" />
          </button>
        ) : (
          <kbd className="kbd-key hidden sm:inline-flex" title="Press / to focus search">
            /
          </kbd>
        )}
      </div>
    </div>
  );
};

export default SearchBar;
