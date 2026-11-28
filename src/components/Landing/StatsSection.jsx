import React from 'react';
import { FaUsers, FaCheckCircle, FaClock, FaStar } from 'react-icons/fa';

const StatsSection = ({ stats, totalQuestions }) => {
  const completionRate = Math.round((stats.completed / totalQuestions) * 100) || 0;
  const remaining = totalQuestions - stats.completed;

  return (
    <section className="py-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center text-white">
            <div className="text-4xl font-bold mb-2">{totalQuestions}</div>
            <div className="text-sm opacity-80">Total Questions</div>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold mb-2 text-green-300">{stats.completed}</div>
            <div className="text-sm opacity-80">Completed</div>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold mb-2 text-yellow-300">{remaining}</div>
            <div className="text-sm opacity-80">Remaining</div>
          </div>
          <div className="text-center text-white">
            <div className="text-4xl font-bold mb-2">{completionRate}%</div>
            <div className="text-sm opacity-80">Progress</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-8 max-w-2xl mx-auto">
          <div className="bg-white/20 rounded-full h-3 overflow-hidden">
            <div
              className="bg-white h-3 rounded-full transition-all duration-500"
              style={{ width: `${completionRate}%` }}
            ></div>
          </div>
          <div className="text-center text-white text-sm mt-2 opacity-80">
            {completionRate}% Complete
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;