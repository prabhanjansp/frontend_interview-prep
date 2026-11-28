import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { toggleTheme } from '../../store/slices/themeSlice';
import { FaBars, FaTimes, FaMoon, FaSun, FaUser, FaBell } from 'react-icons/fa';
import { CiSearch } from 'react-icons/ci';

const Header = () => {
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.theme);
  const { stats } = useSelector((state) => state.progress);
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-dark-200 shadow-md border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">F</span>
            </div>
            <span className="text-xl font-bold dark:text-white hidden sm:block">
              Interview Prep
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/dashboard"
              className={`text-sm font-medium transition ${
                isActive('/dashboard')
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Dashboard
            </Link>
            <Link
              to="/questions"
              className={`text-sm font-medium transition ${
                isActive('/questions')
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Questions
            </Link>
            <Link
              to="/study-plan"
              className={`text-sm font-medium transition ${
                isActive('/study-plan')
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Study Plan
            </Link>
            <Link
              to="/progress"
              className={`text-sm font-medium transition ${
                isActive('/progress')
                  ? 'text-blue-600 dark:text-blue-400'
                  : 'text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400'
              }`}
            >
              Progress
            </Link>
          </nav>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {/* Progress Indicator */}
            <div className="hidden sm:flex items-center gap-2 text-sm">
              <span className="text-gray-500 dark:text-gray-400">Progress:</span>
              <span className="font-bold dark:text-white">
                {Math.round((stats.completed / (stats.total || 1)) * 100)}%
              </span>
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => dispatch(toggleTheme())}
              className="p-2 rounded-lg bg-gray-100 dark:bg-dark-300 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-400 transition"
              aria-label="Toggle theme"
            >
              {mode === 'dark' ? <FaSun /> : <FaMoon />}
            </button>

            {/* Notifications */}
            <button className="p-2 rounded-lg bg-gray-100 dark:bg-dark-300 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-400 transition relative">
              <FaBell />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg bg-gray-100 dark:bg-dark-300 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-dark-400 transition"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200 dark:border-gray-700">
            <nav className="flex flex-col gap-3">
              <Link
                to="/dashboard"
                className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-300 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Dashboard
              </Link>
              <Link
                to="/questions"
                className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-300 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Questions
              </Link>
              <Link
                to="/study-plan"
                className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-300 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Study Plan
              </Link>
              <Link
                to="/progress"
                className="px-4 py-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-300 transition"
                onClick={() => setMobileMenuOpen(false)}
              >
                Progress
              </Link>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;