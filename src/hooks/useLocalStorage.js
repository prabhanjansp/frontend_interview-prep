import { useState, useEffect, useCallback } from 'react';

/**
 * Custom hook for localStorage persistence
 * @param {string} key - localStorage key
 * @param {any} initialValue - Initial value if not found
 * @returns {[any, function]} - Stored value and setter function
 */
export const useLocalStorage = (key, initialValue) => {
    // Get stored value
    const readValue = useCallback(() => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : initialValue;
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
            return initialValue;
        }
    }, [key, initialValue]);

    const [storedValue, setStoredValue] = useState(readValue);

    // Update localStorage when value changes
    const setValue = useCallback((value) => {
        try {
            const valueToStore = value instanceof Function ? value(storedValue) : value;
            setStoredValue(valueToStore);
            localStorage.setItem(key, JSON.stringify(valueToStore));
        } catch (error) {
            console.warn(`Error setting localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    // Sync with other tabs/windows
    useEffect(() => {
        const handleStorageChange = (event) => {
            if (event.key === key && event.newValue) {
                setStoredValue(JSON.parse(event.newValue));
            }
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, [key]);

    // Sync when key changes
    useEffect(() => {
        setStoredValue(readValue());
    }, [key, readValue]);

    return [storedValue, setValue];
};

/**
 * Custom hook for debounced value
 * @param {any} value - Value to debounce
 * @param {number} delay - Debounce delay in ms
 * @returns {any} - Debounced value
 */
export const useDebounce = (value, delay = 500) => {
    const [debouncedValue, setDebouncedValue] = useState(value);

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouncedValue(value);
        }, delay);

        return () => clearTimeout(timer);
    }, [value, delay]);

    return debouncedValue;
};

/**
 * Custom hook for window size
 * @returns {{width: number, height: number}} - Window dimensions
 */
export const useWindowSize = () => {
    const [windowSize, setWindowSize] = useState({
        width: typeof window !== 'undefined' ? window.innerWidth : 0,
        height: typeof window !== 'undefined' ? window.innerHeight : 0,
    });

    useEffect(() => {
        const handleResize = () => {
            setWindowSize({
                width: window.innerWidth,
                height: window.innerHeight,
            });
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowSize;
};

/**
 * Custom hook for keyboard shortcuts
 * @param {string} key - Key to listen for
 * @param {function} callback - Function to call
 */
export const useKeyboardShortcut = (key, callback) => {
    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === key) {
                callback(event);
            }
        };

        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [key, callback]);
};

/**
 * Custom hook for click outside
 * @param {React.RefObject} ref - Element reference
 * @param {function} callback - Function to call on outside click
 */
export const useClickOutside = (ref, callback) => {
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (ref.current && !ref.current.contains(event.target)) {
                callback();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, [ref, callback]);
};

/**
 * Custom hook for previous value
 * @param {any} value - Current value
 * @returns {any} - Previous value
 */
export const usePrevious = (value) => {
    const ref = React.useRef();
    useEffect(() => {
        ref.current = value;
    }, [value]);
    return ref.current;
};

/**
 * Custom hook for local storage with validation
 * @param {string} key - localStorage key
 * @param {any} initialValue - Initial value
 * @param {function} validator - Validation function
 * @returns {[any, function]} - Stored value and setter
 */
export const useValidatedLocalStorage = (key, initialValue, validator) => {
    const [storedValue, setStoredValue] = useLocalStorage(key, initialValue);

    const setValue = useCallback((value) => {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        if (validator && !validator(valueToStore)) {
            console.warn('Validation failed for value:', valueToStore);
            return;
        }
        setStoredValue(valueToStore);
    }, [storedValue, setStoredValue, validator]);

    return [storedValue, setValue];
};

/**
 * Custom hook for local storage with expiration
 * @param {string} key - localStorage key
 * @param {any} initialValue - Initial value
 * @param {number} ttl - Time to live in milliseconds
 * @returns {[any, function]} - Stored value and setter
 */
export const useExpiringLocalStorage = (key, initialValue, ttl = 86400000) => {
    const [storedValue, setStoredValue] = useState(initialValue);

    useEffect(() => {
        try {
            const item = localStorage.getItem(key);
            if (item) {
                const { value, timestamp } = JSON.parse(item);
                if (Date.now() - timestamp < ttl) {
                    setStoredValue(value);
                } else {
                    localStorage.removeItem(key);
                }
            }
        } catch (error) {
            console.warn(`Error reading expiring localStorage key "${key}":`, error);
        }
    }, [key, ttl]);

    const setValue = useCallback((value) => {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        try {
            const data = {
                value: valueToStore,
                timestamp: Date.now(),
            };
            localStorage.setItem(key, JSON.stringify(data));
            setStoredValue(valueToStore);
        } catch (error) {
            console.warn(`Error setting expiring localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    return [storedValue, setValue];
};

/**
 * Custom hook for local storage with sync across tabs
 * @param {string} key - localStorage key
 * @param {any} initialValue - Initial value
 * @returns {[any, function]} - Stored value and setter
 */
export const useSyncLocalStorage = (key, initialValue) => {
    const [storedValue, setStoredValue] = useState(initialValue);

    // Read initial value
    useEffect(() => {
        try {
            const item = localStorage.getItem(key);
            if (item) {
                setStoredValue(JSON.parse(item));
            }
        } catch (error) {
            console.warn(`Error reading localStorage key "${key}":`, error);
        }
    }, [key]);

    // Set value and broadcast
    const setValue = useCallback((value) => {
        const valueToStore = value instanceof Function ? value(storedValue) : value;
        try {
            localStorage.setItem(key, JSON.stringify(valueToStore));
            setStoredValue(valueToStore);
            // Broadcast to other tabs
            window.dispatchEvent(new CustomEvent('localStorageUpdate', {
                detail: { key, value: valueToStore }
            }));
        } catch (error) {
            console.warn(`Error setting localStorage key "${key}":`, error);
        }
    }, [key, storedValue]);

    // Listen for updates from other tabs
    useEffect(() => {
        const handleUpdate = (event) => {
            if (event.detail.key === key) {
                setStoredValue(event.detail.value);
            }
        };

        // Listen for storage events (from other tabs)
        const handleStorageChange = (event) => {
            if (event.key === key && event.newValue) {
                setStoredValue(JSON.parse(event.newValue));
            }
        };

        window.addEventListener('localStorageUpdate', handleUpdate);
        window.addEventListener('storage', handleStorageChange);

        return () => {
            window.removeEventListener('localStorageUpdate', handleUpdate);
            window.removeEventListener('storage', handleStorageChange);
        };
    }, [key]);

    return [storedValue, setValue];
};

// Need to import React for usePrevious
import React from 'react';