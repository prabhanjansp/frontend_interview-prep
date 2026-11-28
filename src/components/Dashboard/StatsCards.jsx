// StatsCards.jsx
import React from 'react';
import { useSelector } from 'react-redux';
import { FaBook, FaCheckCircle, FaClock, FaStar } from 'react-icons/fa';

const StatsCards = () => {
  const { stats } = useSelector((state) => state.progress);
  const { items } = useSelector((state) => state.questions);
  
  const total = stats?.total || items?.length || 0;
  const completed = stats?.completed || 0;
  const inProgress = stats?.inProgress || 0;
  const bookmarked = stats?.bookmarked || 0;
  
  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      <div className="bg-white dark:bg-dark-bg-200 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Total</p>
            <p className="text-2xl font-bold dark:text-white">{total}</p>
          </div>
          <FaBook className="text-blue-500 text-2xl" />
        </div>
      </div>
      
      <div className="bg-white dark:bg-dark-bg-200 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Completed</p>
            <p className="text-2xl font-bold text-green-500">{completed}</p>
          </div>
          <FaCheckCircle className="text-green-500 text-2xl" />
        </div>
      </div>
      
      <div className="bg-white dark:bg-dark-bg-200 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">In Progress</p>
            <p className="text-2xl font-bold text-yellow-500">{inProgress}</p>
          </div>
          <FaClock className="text-yellow-500 text-2xl" />
        </div>
      </div>
      
      <div className="bg-white dark:bg-dark-bg-200 rounded-xl p-4 shadow-lg border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-500">Bookmarked</p>
            <p className="text-2xl font-bold text-purple-500">{bookmarked}</p>
          </div>
          <FaStar className="text-purple-500 text-2xl" />
        </div>
      </div>
    </div>
  );
};

export default StatsCards;