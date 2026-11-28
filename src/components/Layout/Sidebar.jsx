import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  FaHome,
  FaChartPie,
  FaList,
  FaCalendarAlt,
  FaBook,
  FaUser,
  FaCog,
  FaQuestionCircle,
  FaStar,
  FaBars,
  FaTimes,
} from 'react-icons/fa';

const Sidebar = () => {
  const location = useLocation();
  const { stats } = useSelector((state) => state.progress);
  const { items } = useSelector((state) => state.questions);
  const { mode } = useSelector((state) => state.theme);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const menuItems = [
    { path: '/', icon: <FaHome />, label: 'Home' },
    { path: '/dashboard', icon: <FaChartPie />, label: 'Dashboard' },
    { path: '/questions', icon: <FaList />, label: 'Questions' },
    { path: '/study-plan', icon: <FaCalendarAlt />, label: 'Study Plan' },
    { path: '/progress', icon: <FaBook />, label: 'Progress' },
  ];

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(path);
  };

  const totalQuestions = items?.length || 0;
  const completed = stats?.completed || 0;
  const completionRate = totalQuestions > 0 
    ? Math.round((completed / totalQuestions) * 100) 
    : 0;

  const toggleMobileSidebar = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const closeMobileSidebar = () => {
    setIsMobileOpen(false);
  };

  // Close sidebar on resize to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileOpen) {
        setIsMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileOpen]);

  // Close sidebar on route change
  useEffect(() => {
    closeMobileSidebar();
  }, [location.pathname]);

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button
        onClick={toggleMobileSidebar}
        className="fixed top-20 left-4 z-50 p-2.5 bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 md:hidden hover:shadow-xl transition-all duration-300"
        aria-label="Toggle sidebar"
      >
        {isMobileOpen ? (
          <FaTimes className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        ) : (
          <FaBars className="w-5 h-5 text-gray-700 dark:text-gray-300" />
        )}
      </button>

      {/* Overlay for mobile */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 md:hidden animate-fade-in"
          onClick={closeMobileSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed top-16 bottom-0 bg-white dark:bg-dark-bg-200 border-r border-gray-200 dark:border-gray-700 
          overflow-y-auto transition-all duration-300 ease-in-out z-40
          ${isMobileOpen ? 'left-0' : '-left-64'}
          md:left-0
          w-64 md:w-64
          shadow-xl md:shadow-none
          custom-scrollbar
        `}
      >
        <div className="p-4">
          {/* Progress Summary */}
          <div className="mb-6 p-4 bg-gradient-to-br from-blue-50 to-purple-50 dark:from-dark-bg-300 dark:to-dark-bg-400 rounded-xl border border-blue-100 dark:border-blue-900/30">
            <div className="text-sm text-gray-600 dark:text-gray-300 mb-1">Overall Progress</div>
            <div className="text-2xl font-bold dark:text-white">{completionRate}%</div>
            <div className="w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-2.5 mt-2 overflow-hidden">
              <div
                className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 h-2.5 rounded-full transition-all duration-1000 ease-out"
                style={{ width: `${completionRate}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-1.5">
              <span>{completed} completed</span>
              <span>{totalQuestions - completed} remaining</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={closeMobileSidebar}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group
                  ${isActive(item.path)
                    ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 text-blue-600 dark:text-blue-400 shadow-sm'
                    : 'text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-bg-300 hover:shadow-sm'
                  }
                `}
              >
                <span className={`text-lg transition-colors duration-200 ${isActive(item.path) ? 'text-blue-600 dark:text-blue-400' : 'text-gray-500 dark:text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400'}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
                {isActive(item.path) && (
                  <span className="ml-auto w-1.5 h-8 bg-gradient-to-b from-blue-500 to-purple-500 rounded-full"></span>
                )}
              </Link>
            ))}
          </nav>

          {/* Quick Stats */}
          <div className="mt-6 p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-dark-bg-300 dark:to-dark-bg-400 rounded-xl border border-gray-200 dark:border-gray-700">
            <h4 className="text-sm font-semibold text-gray-600 dark:text-gray-300 mb-3 flex items-center gap-2">
              <FaStar className="text-yellow-500 w-4 h-4" />
              Quick Stats
            </h4>
            <div className="space-y-2">
              <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-white dark:hover:bg-dark-bg-200 transition group">
                <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <FaStar className="text-purple-500 w-3.5 h-3.5" />
                  Bookmarked
                </span>
                <span className="font-bold dark:text-white">{stats?.bookmarked || 0}</span>
              </div>
              <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-white dark:hover:bg-dark-bg-200 transition group">
                <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <span className="w-3 h-3 bg-yellow-500 rounded-full"></span>
                  In Progress
                </span>
                <span className="font-bold text-yellow-600 dark:text-yellow-400">{stats?.inProgress || 0}</span>
              </div>
              <div className="flex justify-between items-center text-sm p-2 rounded-lg hover:bg-white dark:hover:bg-dark-bg-200 transition group">
                <span className="text-gray-500 dark:text-gray-400 flex items-center gap-2">
                  <span className="w-3 h-3 bg-gray-400 rounded-full"></span>
                  Not Started
                </span>
                <span className="font-bold text-gray-400">{stats?.notStarted || 0}</span>
              </div>
            </div>
          </div>

          {/* Daily Goal */}
          <div className="mt-4 p-4 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl border border-gray-200 dark:border-gray-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-lg flex-shrink-0">
                <FaBook className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs text-gray-500 dark:text-gray-400">Daily Goal</p>
                <p className="text-sm font-semibold dark:text-white truncate">
                  {completed} / {Math.min(10, totalQuestions)} questions
                </p>
                <div className="w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-1.5 mt-1 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-500 to-purple-500 h-1.5 rounded-full transition-all duration-500"
                    style={{ width: `${Math.min((completed / 10) * 100, 100)}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Branding */}
          <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
            <div className="text-center">
              <p className="text-xs text-gray-400 dark:text-gray-500">Interview Prep</p>
              <p className="text-[10px] text-gray-400 dark:text-gray-500 mt-0.5">Ace your interview with confidence</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;