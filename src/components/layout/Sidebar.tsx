import React, { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  FaCalendarAlt,
  FaChartBar,
  FaChartPie,
  FaClock,
  FaDownload,
  FaFire,
  FaHome,
  FaListUl,
  FaMinus,
  FaPlus,
  FaRedoAlt,
  FaStar,
} from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { resetProgressMeta, setDailyGoal } from '../../store/slices/progressSlice';
import { resetProgress } from '../../store/slices/questionsSlice';
import { calculateProgress, downloadJSON, formatMinutes } from '../../utils/helpers';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { path: '/dashboard', icon: <FaChartPie className="w-4 h-4" />, label: 'Dashboard' },
  { path: '/questions', icon: <FaListUl className="w-4 h-4" />, label: 'Question Bank' },
  { path: '/study-plan', icon: <FaCalendarAlt className="w-4 h-4" />, label: '8-Week Plan' },
  { path: '/progress', icon: <FaChartBar className="w-4 h-4" />, label: 'Analytics' },
  { path: '/', icon: <FaHome className="w-4 h-4" />, label: 'Overview' },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const dispatch = useAppDispatch();
  const location = useLocation();
  const { stats, dailyGoal, completedToday, streak } = useAppSelector(
    (state) => state.progress
  );
  const { items } = useAppSelector((state) => state.questions);

  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isOpen) {
        onClose();
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen, onClose]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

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

  const completionRate = calculateProgress(stats.completed, stats.total);
  const dailyGoalRate = Math.min(100, calculateProgress(completedToday, dailyGoal));
  const highPriorityLeft = items.filter(
    (q) => q.priority === 'high' && q.status === 'not-started'
  ).length;

  const handleExport = () => {
    const progressEntries = items
      .filter((q) => q.status !== 'not-started' || q.bookmarked || q.notes.trim())
      .map((q) => ({
        id: q.id,
        section: q.section,
        question: q.question,
        status: q.status,
        bookmarked: q.bookmarked,
        notes: q.notes,
        updatedAt: q.updatedAt,
      }));
    downloadJSON(
      {
        exportedAt: new Date().toISOString(),
        stats,
        streak,
        dailyGoal,
        entries: progressEntries,
      },
      'frontend-interview-progress.json'
    );
    toast.success('Progress exported as JSON');
  };

  const handleConfirmReset = () => {
    dispatch(resetProgress());
    dispatch(resetProgressMeta());
    setConfirmReset(false);
    toast.success('All question progress reset');
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 top-16 bg-stone-950/50 backdrop-blur-xs z-30 md:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`fixed top-16 bottom-0 left-0 z-40 w-64 bg-[#fbfaf7] dark:bg-[#141311] border-r border-[#e4dfd5] dark:border-[#2e2b27] flex flex-col transition-transform duration-200 ease-out md:translate-x-0 ${
          isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
        aria-label="Workspace sidebar"
      >
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 space-y-5">
          <div className="p-3.5 rounded-xl bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27]">
            <div className="flex items-baseline justify-between mb-1.5">
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Overall Mastery
              </span>
              <span className="text-lg font-bold font-mono text-stone-900 dark:text-stone-100 tabular-nums">
                {completionRate}%
              </span>
            </div>
            <div className="w-full h-2 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#c25934] dark:bg-[#de734e] transition-all duration-500"
                style={{ width: `${completionRate}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-stone-500 dark:text-stone-400 mt-2 font-mono tabular-nums">
              <span>
                {stats.completed}/{stats.total} done
              </span>
              <span>
                {formatMinutes(stats.completedMinutes)}/{formatMinutes(stats.totalMinutes)}
              </span>
            </div>
          </div>

          <nav className="space-y-1">
            <p className="px-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1.5">
              Workspace
            </p>
            {menuItems.map((item) => {
              const active = isActive(item.path);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition ${
                    active
                      ? 'bg-[#fbf1ec] text-[#a84826] border border-[#f2d4c7] dark:bg-[#2b1d17] dark:text-[#eb906e] dark:border-[#4c2d21]'
                      : 'text-stone-600 dark:text-stone-300 hover:bg-[#efebe2] dark:hover:bg-[#1f1d1a] hover:text-stone-900 dark:hover:text-stone-100 border border-transparent'
                  }`}
                >
                  <span
                    className={
                      active
                        ? 'text-[#c25934] dark:text-[#de734e]'
                        : 'text-stone-400 dark:text-stone-500'
                    }
                  >
                    {item.icon}
                  </span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="space-y-1">
            <p className="px-3 text-[11px] font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1.5">
              Quick Queues
            </p>
            <Link
              to="/questions?bookmarked=true"
              onClick={onClose}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-[#efebe2] dark:hover:bg-[#1f1d1a] transition"
            >
              <span className="flex items-center gap-2">
                <FaStar className="w-3.5 h-3.5 text-amber-500" />
                Bookmarked
              </span>
              <span className="font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                {stats.bookmarked}
              </span>
            </Link>
            <Link
              to="/questions?status=in-progress"
              onClick={onClose}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-[#efebe2] dark:hover:bg-[#1f1d1a] transition"
            >
              <span className="flex items-center gap-2">
                <FaClock className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                In Progress
              </span>
              <span className="font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                {stats.inProgress}
              </span>
            </Link>
            <Link
              to="/questions?priority=high&status=not-started"
              onClick={onClose}
              className="flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium text-stone-600 dark:text-stone-300 hover:bg-[#efebe2] dark:hover:bg-[#1f1d1a] transition"
            >
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400 ml-0.5 mr-1" />
                High Priority Left
              </span>
              <span className="font-mono text-stone-500 dark:text-stone-400 tabular-nums">
                {highPriorityLeft}
              </span>
            </Link>
          </div>

          <div className="p-3.5 rounded-xl bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-stone-700 dark:text-stone-200 flex items-center gap-1.5">
                <FaFire className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                {streak}d streak
              </span>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => dispatch(setDailyGoal(dailyGoal - 1))}
                  className="p-1 rounded border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-[#f7f5f0] dark:hover:bg-[#24211e] transition"
                  aria-label="Decrease daily goal"
                >
                  <FaMinus className="w-2.5 h-2.5" />
                </button>
                <button
                  type="button"
                  onClick={() => dispatch(setDailyGoal(dailyGoal + 1))}
                  className="p-1 rounded border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-[#f7f5f0] dark:hover:bg-[#24211e] transition"
                  aria-label="Increase daily goal"
                >
                  <FaPlus className="w-2.5 h-2.5" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <span className="text-stone-500 dark:text-stone-400">Daily Goal</span>
              <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                {completedToday}/{dailyGoal} today
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${dailyGoalRate}%` }}
              />
            </div>
          </div>
        </div>

        <div className="p-3 border-t border-[#e4dfd5] dark:border-[#2e2b27] space-y-2">
          {confirmReset ? (
            <div className="p-2.5 rounded-lg bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-900 space-y-2">
              <p className="text-xs font-medium text-rose-900 dark:text-rose-200">
                Reset all statuses, notes &amp; bookmarks?
              </p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleConfirmReset}
                  className="flex-1 py-1.5 rounded-md text-xs font-semibold bg-rose-600 text-white hover:bg-rose-700 transition"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmReset(false)}
                  className="flex-1 py-1.5 rounded-md text-xs font-medium bg-white dark:bg-[#1b1917] text-stone-700 dark:text-stone-300 border border-[#e4dfd5] dark:border-[#2e2b27] transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-medium bg-[#f1ede4] dark:bg-[#1f1d1a] text-stone-700 dark:text-stone-300 border border-[#e4dfd5] dark:border-[#2e2b27] hover:bg-[#e7e1d5] dark:hover:bg-[#2a2723] transition"
              >
                <FaDownload className="w-3 h-3" />
                Export
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-medium bg-[#f1ede4] dark:bg-[#1f1d1a] text-stone-600 dark:text-stone-400 border border-[#e4dfd5] dark:border-[#2e2b27] hover:text-rose-700 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 transition"
              >
                <FaRedoAlt className="w-3 h-3" />
                Reset
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
