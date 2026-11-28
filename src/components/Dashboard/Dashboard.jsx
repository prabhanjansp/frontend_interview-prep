import React, { useEffect, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
  FaBook, 
  FaCheckCircle, 
  FaClock, 
  FaStar,
  FaArrowRight,
  FaChartLine,
  FaFire,
  FaCalendarAlt,
  FaBrain,
  FaRocket,
  FaCircle,
  FaSpinner,
  FaTasks, // Replaced FaListCheck with FaTasks
} from 'react-icons/fa';
import StatsCards from './StatsCards';
import ProgressChart from './ProgressChart';
import { calculateProgress } from '../../utils/helpers';

const Dashboard = () => {
  const { stats } = useSelector((state) => state.progress);
  const { items } = useSelector((state) => state.questions);
  const { mode } = useSelector((state) => state.theme);

  // Calculate stats with fallbacks
  const totalQuestions = stats?.total || items?.length || 0;
  const completed = stats?.completed || 0;
  const inProgress = stats?.inProgress || 0;
  const notStarted = stats?.notStarted || (totalQuestions - completed - inProgress);
  const bookmarked = stats?.bookmarked || 0;
  
  const completionRate = totalQuestions > 0 
    ? Math.round((completed / totalQuestions) * 100) 
    : 0;

  // Get recent questions (last 5 with status changes) - with null check
  const recentQuestions = useMemo(() => {
    if (!items || !Array.isArray(items)) return [];
    return items
      .filter(q => q && q.status && q.status !== 'not-started')
      .slice(0, 5);
  }, [items]);

  // Get high priority questions not started - with null check
  const highPriorityRemaining = useMemo(() => {
    if (!items || !Array.isArray(items)) return [];
    return items
      .filter(q => q && q.priority === 'high' && q.status === 'not-started')
      .slice(0, 5);
  }, [items]);

  // Mock streak (you can implement actual logic)
  const streak = 7;

  // If no items, show loading/empty state
  if (!items || items.length === 0) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4 py-12 animate-fade-in">
        <div className="max-w-2xl w-full text-center">
          <div className="relative inline-block mb-6">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/20 dark:to-purple-900/20 rounded-3xl flex items-center justify-center mx-auto">
              <FaBook className="w-16 h-16 text-blue-600 dark:text-blue-400" />
            </div>
            <div className="absolute -top-2 -right-2 w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center animate-pulse shadow-lg">
              <FaRocket className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Welcome to Interview Prep
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-lg mx-auto">
            Start your journey to interview success. Practice with curated questions and track your progress.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/questions"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-xl hover:scale-105 transition-all duration-300 font-medium"
            >
              <FaBook className="w-5 h-5" />
              Browse Questions
              <FaArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 md:space-y-8 px-4 sm:px-6 lg:px-8 pb-8 max-w-7xl mx-auto animate-fade-in">
      
      {/* Top Section: Header + Streak */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-4">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold dark:text-white">
            Dashboard
          </h1>
          <p className="text-sm sm:text-base text-gray-500 dark:text-gray-400 mt-1 flex items-center gap-2">
            <FaCalendarAlt className="w-4 h-4" />
            Track your interview preparation progress
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="flex items-center gap-2 bg-gradient-to-r from-orange-50 to-orange-100 dark:from-orange-900/20 dark:to-orange-800/20 px-4 py-2.5 rounded-xl border border-orange-200 dark:border-orange-800/30">
            <FaFire className="w-5 h-5 text-orange-500" />
            <div>
              <span className="text-sm font-bold dark:text-white">{streak} day streak</span>
              <span className="text-xs text-gray-500 dark:text-gray-400 block -mt-0.5">Keep going!</span>
            </div>
          </div>
          <Link
            to="/questions"
            className="flex items-center justify-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:shadow-lg hover:scale-105 transition-all duration-300 font-medium text-sm sm:text-base w-full sm:w-auto"
          >
            <FaRocket className="w-4 h-4" />
            Continue Studying
            <FaArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
          </Link>
        </div>
      </div>

      {/* Main Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Questions */}
        <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Total Questions</p>
              <p className="text-2xl sm:text-3xl font-bold dark:text-white mt-1">{totalQuestions}</p>
            </div>
            <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
              <FaBook className="w-5 h-5 text-blue-600 dark:text-blue-400" />
            </div>
          </div>
          <div className="mt-3 flex items-center gap-1">
            <div className="w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-1.5">
              <div 
                className="bg-gradient-to-r from-blue-500 to-blue-600 h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${(totalQuestions > 0 ? (completed/totalQuestions) * 100 : 0)}%` }}
              />
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Completed</p>
              <p className="text-2xl sm:text-3xl font-bold text-green-500 mt-1">{completed}</p>
            </div>
            <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
              <FaCheckCircle className="w-5 h-5 text-green-600 dark:text-green-400" />
            </div>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            {completionRate}% complete
          </p>
        </div>

        {/* In Progress */}
        <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">In Progress</p>
              <p className="text-2xl sm:text-3xl font-bold text-yellow-500 mt-1">{inProgress}</p>
            </div>
            <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-xl">
              <FaClock className="w-5 h-5 text-yellow-600 dark:text-yellow-400" />
            </div>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            {inProgress > 0 ? `${Math.round((inProgress/totalQuestions) * 100)}% of total` : 'No questions in progress'}
          </p>
        </div>

        {/* Remaining */}
        <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Remaining</p>
              <p className="text-2xl sm:text-3xl font-bold text-gray-400 dark:text-gray-500 mt-1">{totalQuestions - completed}</p>
            </div>
            <div className="p-3 bg-gray-100 dark:bg-dark-bg-300 rounded-xl">
              <FaTasks className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </div>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
            {totalQuestions - completed > 0 ? `${totalQuestions - completed} left to go` : '🎉 All done!'}
          </p>
        </div>
      </div>

      {/* Progress Chart & Quick Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
              <FaChartLine className="text-blue-500" />
              Progress Overview
            </h3>
            <div className="h-[200px] sm:h-[250px] md:h-[280px]">
              <ProgressChart />
            </div>
          </div>
        </div>

        {/* Quick Stats - Enhanced */}
        <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
          <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
            <FaBrain className="text-purple-500" />
            Study Summary
          </h3>
          
          <div className="space-y-4">
            {/* Overall Progress Circle */}
            <div className="flex items-center gap-4 p-3 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-xl">
              <div className="relative w-16 h-16 flex-shrink-0">
                <svg className="w-16 h-16 transform -rotate-90">
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    className="stroke-current text-gray-200 dark:text-gray-700"
                    strokeWidth="4"
                    fill="none"
                  />
                  <circle
                    cx="32"
                    cy="32"
                    r="28"
                    className="stroke-current text-blue-600 dark:text-blue-400"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 28}`}
                    strokeDashoffset={`${2 * Math.PI * 28 * (1 - completionRate / 100)}`}
                    strokeLinecap="round"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-sm font-bold dark:text-white">{completionRate}%</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-semibold dark:text-white">Overall Progress</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{completed} of {totalQuestions} done</p>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg-300 transition">
                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaCircle className="text-green-500 w-3 h-3" />
                  Completed
                </span>
                <span className="font-bold dark:text-white">{completed}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg-300 transition">
                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaCircle className="text-yellow-500 w-3 h-3" />
                  In Progress
                </span>
                <span className="font-bold dark:text-white">{inProgress}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg-300 transition">
                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaCircle className="text-gray-400 w-3 h-3" />
                  Not Started
                </span>
                <span className="font-bold dark:text-white">{notStarted}</span>
              </div>
              <div className="flex justify-between items-center p-2 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-bg-300 transition">
                <span className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
                  <FaStar className="text-purple-500 w-3 h-3" />
                  Bookmarked
                </span>
                <span className="font-bold dark:text-white">{bookmarked}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Links Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* High Priority Remaining */}
        {highPriorityRemaining && highPriorityRemaining.length > 0 && (
          <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
              <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-xl">
                <FaClock className="text-red-500 w-5 h-5" />
              </div>
              High Priority Remaining
              <span className="ml-auto text-xs bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 px-2.5 py-1 rounded-full font-medium">
                {highPriorityRemaining.length}
              </span>
            </h3>
            <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
              {highPriorityRemaining.map((question) => (
                <Link
                  key={question.id}
                  to={`/question/${question.id}`}
                  className="block p-3 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-all duration-200 border-l-4 border-red-500 hover:shadow-md group"
                >
                  <p className="text-sm dark:text-white line-clamp-2 font-medium group-hover:text-red-600 dark:group-hover:text-red-400 transition">
                    {question.question}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className="text-xs px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-full font-medium">
                      🔥 High Priority
                    </span>
                  </div>
                </Link>
              ))}
            </div>
            <Link
              to="/questions?priority=high&status=not-started"
              className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline mt-3 inline-flex items-center gap-1 group"
            >
              View all
              <FaArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        )}

        {/* Recent Activity */}
        {recentQuestions && recentQuestions.length > 0 && (
          <div className="bg-white dark:bg-dark-bg-200 rounded-2xl shadow-lg p-4 sm:p-6 border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow duration-300">
            <h3 className="text-lg font-semibold mb-4 dark:text-white flex items-center gap-2">
              <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-xl">
                <FaCheckCircle className="text-green-500 w-5 h-5" />
              </div>
              Recent Activity
              <span className="ml-auto text-xs bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 px-2.5 py-1 rounded-full font-medium">
                Latest
              </span>
            </h3>
            <div className="space-y-2 max-h-[220px] overflow-y-auto custom-scrollbar pr-1">
              {recentQuestions.map((question) => (
                <Link
                  key={question.id}
                  to={`/question/${question.id}`}
                  className="block p-3 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-xl transition-all duration-200 border-l-4 border-green-500 hover:shadow-md group"
                >
                  <p className="text-sm dark:text-white line-clamp-2 font-medium group-hover:text-green-600 dark:group-hover:text-green-400 transition">
                    {question.question}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                      question.status === 'completed' 
                        ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' 
                        : 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400'
                    }`}>
                      {question.status ? question.status.replace('-', ' ') : 'Unknown'}
                    </span>
                    <span className="text-xs text-gray-400">•</span>
                    <span className="text-xs text-gray-400">Recently updated</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Motivational Footer */}
      <div className="bg-gradient-to-r from-blue-50 via-purple-50 to-pink-50 dark:from-blue-900/20 dark:via-purple-900/20 dark:to-pink-900/20 rounded-2xl p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="p-3 bg-white dark:bg-dark-bg-200 rounded-xl shadow-sm flex-shrink-0">
            <FaRocket className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div className="flex-1">
            <p className="text-sm sm:text-base text-gray-700 dark:text-gray-300 italic font-medium">
              "Success is not final, failure is not fatal: it is the courage to continue that counts."
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">— Winston Churchill</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-gray-500 dark:text-gray-400 bg-white dark:bg-dark-bg-200 px-4 py-2 rounded-xl shadow-sm">
            <span className="flex items-center gap-1">🎯 {completionRate}% complete</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">📚 {totalQuestions - completed} remaining</span>
            <span className="hidden sm:inline">•</span>
            <span className="flex items-center gap-1">⭐ {bookmarked} bookmarked</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;