import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  FaBars,
  FaBell,
  FaBookOpen,
  FaChartLine,
  FaCheckCircle,
  FaFire,
  FaMoon,
  FaSearch,
  FaSun,
  FaTimes,
} from 'react-icons/fa';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { toggleTheme } from '../../store/slices/themeSlice';
import { formatDateTime } from '../../utils/helpers';

interface HeaderProps {
  hasSidebar: boolean;
  sidebarOpen: boolean;
  onToggleSidebar: () => void;
}

const navItems = [
  { path: '/', label: 'Overview' },
  { path: '/dashboard', label: 'Dashboard' },
  { path: '/questions', label: 'Questions' },
  { path: '/study-plan', label: 'Study Plan' },
  { path: '/progress', label: 'Analytics' },
];

const Header: React.FC<HeaderProps> = ({
  hasSidebar,
  sidebarOpen,
  onToggleSidebar,
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { mode } = useAppSelector((state) => state.theme);
  const { stats, streak, dailyGoal, completedToday } = useAppSelector(
    (state) => state.progress
  );
  const { items } = useAppSelector((state) => state.questions);

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [activityOpen, setActivityOpen] = useState(false);
  const activityRef = useRef<HTMLDivElement>(null);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    if (path === '/questions') {
      return (
        location.pathname === '/questions' ||
        location.pathname.startsWith('/question/')
      );
    }
    return location.pathname.startsWith(path);
  };

  useEffect(() => {
    setMobileNavOpen(false);
    setActivityOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        activityRef.current &&
        !activityRef.current.contains(event.target as Node)
      ) {
        setActivityOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActivityOpen(false);
        setMobileNavOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  const recentUpdates = useMemo(() => {
    return items
      .filter((q) => q.updatedAt || q.status !== 'not-started' || q.bookmarked)
      .sort((a, b) => {
        const aTime = a.updatedAt ? Date.parse(a.updatedAt) : 0;
        const bTime = b.updatedAt ? Date.parse(b.updatedAt) : 0;
        return bTime - aTime;
      })
      .slice(0, 4);
  }, [items]);

  const highPriorityNext = useMemo(() => {
    return items
      .filter((q) => q.priority === 'high' && q.status === 'not-started')
      .slice(0, 3);
  }, [items]);

  const completionPct =
    stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 h-16 bg-[#fbfaf7]/92 dark:bg-[#141311]/92 backdrop-blur-md border-b border-[#e4dfd5] dark:border-[#2e2b27]">
      <div className="h-full max-w-[1600px] mx-auto px-4 sm:px-6 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          {hasSidebar && (
            <button
              type="button"
              onClick={onToggleSidebar}
              className="md:hidden p-2 rounded-lg text-stone-600 dark:text-stone-300 hover:bg-[#efebe2] dark:hover:bg-[#24211e] transition"
              aria-label={sidebarOpen ? 'Close navigation drawer' : 'Open navigation drawer'}
              aria-expanded={sidebarOpen}
            >
              {sidebarOpen ? (
                <FaTimes className="w-4 h-4" />
              ) : (
                <FaBars className="w-4 h-4" />
              )}
            </button>
          )}

          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[#1c1917] dark:bg-[#f5f2eb] text-[#de734e] dark:text-[#c25934] border border-[#2e2b27] dark:border-[#d6d0c4] flex items-center justify-center font-mono font-bold text-xs shadow-xs group-hover:scale-105 transition-transform">
              &lt;/&gt;
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-base font-bold tracking-tight text-stone-900 dark:text-stone-100 leading-none">
                FrontendPrep
              </span>
              <span className="hidden sm:block text-[10px] font-mono text-stone-500 dark:text-stone-400 mt-0.5">
                artifact.workspace
              </span>
            </div>
          </Link>
        </div>

        <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isActive(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition ${
                  active
                    ? 'bg-[#fbf1ec] text-[#a84826] border border-[#f2d4c7] dark:bg-[#2b1d17] dark:text-[#eb906e] dark:border-[#4c2d21]'
                    : 'text-stone-600 dark:text-stone-300 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-[#efebe2] dark:hover:bg-[#24211e]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          {location.pathname !== '/questions' && (
            <button
              type="button"
              onClick={() => navigate('/questions')}
              className="hidden lg:inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium bg-[#f1ede4] dark:bg-[#1f1d1a] text-stone-600 dark:text-stone-300 border border-[#e4dfd5] dark:border-[#2e2b27] hover:border-[#c25934] dark:hover:border-[#de734e] transition"
            >
              <FaSearch className="w-3 h-3 text-stone-400" />
              <span>Find artifact</span>
              <kbd className="kbd-key">/</kbd>
            </button>
          )}

          <Link
            to="/progress"
            className="hidden sm:flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-[#f1ede4] dark:bg-[#1f1d1a] border border-[#e4dfd5] dark:border-[#2e2b27] text-xs hover:border-stone-400 dark:hover:border-stone-600 transition"
            title="View progress analytics"
          >
            <span className="text-stone-500 dark:text-stone-400">Mastery</span>
            <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
              {completionPct}%
            </span>
          </Link>

          <div className="relative" ref={activityRef}>
            <button
              type="button"
              onClick={() => setActivityOpen((prev) => !prev)}
              className="p-2 rounded-lg bg-[#f1ede4] dark:bg-[#1f1d1a] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-600 dark:text-stone-300 hover:bg-[#e7e1d5] dark:hover:bg-[#2a2723] transition relative"
              aria-label="Study activity and notifications"
              aria-expanded={activityOpen}
            >
              <FaBell className="w-4 h-4" />
              {completedToday < dailyGoal && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-[#c25934] dark:bg-[#de734e]" />
              )}
            </button>

            {activityOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] surface-card overflow-hidden shadow-xl z-50 animate-fade-in">
                <div className="artifact-header px-4 py-2.5 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <FaFire className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                      {streak} day streak
                    </span>
                  </div>
                  <span className="text-xs font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                    Today: {completedToday}/{dailyGoal}
                  </span>
                </div>

                <div className="p-3.5 space-y-3">
                  {recentUpdates.length > 0 ? (
                    <div>
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1.5">
                        Recent Activity
                      </p>
                      <div className="space-y-1">
                        {recentUpdates.map((q) => (
                          <Link
                            key={q.id}
                            to={`/question/${q.id}`}
                            className="flex items-start gap-2 p-2 rounded-lg hover:bg-[#f7f5f0] dark:hover:bg-[#24211e] transition"
                          >
                            <FaCheckCircle
                              className={`w-3.5 h-3.5 mt-0.5 flex-shrink-0 ${
                                q.status === 'completed'
                                  ? 'text-emerald-600 dark:text-emerald-400'
                                  : q.status === 'in-progress'
                                  ? 'text-amber-600 dark:text-amber-400'
                                  : 'text-[#c25934] dark:text-[#de734e]'
                              }`}
                            />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-stone-800 dark:text-stone-200 truncate">
                                <span className="font-mono text-stone-400 mr-1">{q.id}</span>
                                {q.question}
                              </p>
                              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                                {formatDateTime(q.updatedAt)}
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div>
                      <p className="text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1.5">
                        Suggested High Priority
                      </p>
                      <div className="space-y-1">
                        {highPriorityNext.map((q) => (
                          <Link
                            key={q.id}
                            to={`/question/${q.id}`}
                            className="flex items-start gap-2 p-2 rounded-lg hover:bg-[#f7f5f0] dark:hover:bg-[#24211e] transition"
                          >
                            <FaBookOpen className="w-3.5 h-3.5 mt-0.5 text-[#c25934] dark:text-[#de734e] flex-shrink-0" />
                            <div className="min-w-0 flex-1">
                              <p className="text-xs font-medium text-stone-800 dark:text-stone-200 truncate">
                                <span className="font-mono text-stone-400 mr-1">{q.id}</span>
                                {q.question}
                              </p>
                              <p className="text-[11px] text-stone-500 dark:text-stone-400">
                                {q.section} • {q.estMinutes}m
                              </p>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}

                  <Link
                    to="/dashboard"
                    className="flex items-center justify-center gap-1.5 w-full py-2 rounded-lg text-xs font-semibold bg-[#f1ede4] dark:bg-[#24211e] text-stone-700 dark:text-stone-200 hover:bg-[#e5dfd3] dark:hover:bg-[#2e2a26] transition"
                  >
                    <FaChartLine className="w-3 h-3" />
                    Open Dashboard
                  </Link>
                </div>
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => dispatch(toggleTheme())}
            className="p-2 rounded-lg bg-[#f1ede4] dark:bg-[#1f1d1a] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-600 dark:text-stone-300 hover:bg-[#e7e1d5] dark:hover:bg-[#2a2723] transition"
            aria-label={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={mode === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {mode === 'dark' ? (
              <FaSun className="w-4 h-4 text-amber-400" />
            ) : (
              <FaMoon className="w-4 h-4" />
            )}
          </button>

          {!hasSidebar && (
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              className="md:hidden p-2 rounded-lg bg-[#f1ede4] dark:bg-[#1f1d1a] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-200"
              aria-label="Toggle menu"
              aria-expanded={mobileNavOpen}
            >
              {mobileNavOpen ? (
                <FaTimes className="w-4 h-4" />
              ) : (
                <FaBars className="w-4 h-4" />
              )}
            </button>
          )}
        </div>
      </div>

      {!hasSidebar && mobileNavOpen && (
        <div className="md:hidden bg-[#fbfaf7] dark:bg-[#141311] border-b border-[#e4dfd5] dark:border-[#2e2b27] px-4 py-3 shadow-lg animate-fade-in">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition ${
                  isActive(item.path)
                    ? 'bg-[#fbf1ec] text-[#a84826] dark:bg-[#2b1d17] dark:text-[#eb906e]'
                    : 'text-stone-700 dark:text-stone-200 hover:bg-[#efebe2] dark:hover:bg-[#24211e]'
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
