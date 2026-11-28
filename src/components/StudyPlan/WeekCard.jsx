import React from 'react';
import { FaClock, FaBook, FaCheckCircle, FaCalendarWeek } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const WeekCard = ({ week }) => {
  // You can make this dynamic, e.g., week.week === currentWeek
  const isCurrentWeek = week.week === 1;

  return (
    <div className={`bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg overflow-hidden border ${isCurrentWeek ? 'border-blue-500' : 'border-gray-200 dark:border-gray-700'}`}>
      <div className={`p-4 ${isCurrentWeek ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gray-50 dark:bg-dark-bg-300'} border-b border-gray-200 dark:border-gray-700`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${isCurrentWeek ? 'bg-blue-500 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300'}`}>
              <FaCalendarWeek className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-semibold dark:text-white">Week {week.week}</h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">{week.title}</p>
            </div>
          </div>
          {isCurrentWeek && (
            <span className="px-2 py-1 bg-blue-500 text-white text-xs rounded-full">Current</span>
          )}
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
          <span className="flex items-center gap-1">
            <FaClock className="w-3 h-3" />
            {week.dailyHours}h/day
          </span>
          <span className="flex items-center gap-1">
            <FaBook className="w-3 h-3" />
            {week.totalHours}h total
          </span>
        </div>

        {/* ✅ The missing topics list is now here! */}
        <ul className="space-y-2 mb-4">
          {week.topics.map((topic, index) => (
            <li key={index} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
              <span className="w-1.5 h-1.5 bg-blue-500 rounded-full flex-shrink-0"></span>
              {topic}
            </li>
          ))}
        </ul>

        <Link
          to={`/questions?section=${encodeURIComponent(week.title)}`}
          className="text-blue-600 dark:text-blue-400 text-sm font-medium hover:underline inline-flex items-center gap-1"
        >
          View questions
          <span className="text-xs">→</span>
        </Link>
      </div>
    </div>
  );
};

export default WeekCard;