import React from 'react';
import { useSelector } from 'react-redux';
import { FaCalendarCheck, FaClock, FaBook, FaCheckCircle } from 'react-icons/fa';
import WeekCard from './WeekCard';

const studyPlanData = [
  {
    week: 1,
    title: 'JavaScript Fundamentals',
    topics: [
      'Execution Context & Event Loop',
      'Closures & Scope',
      'this keyword & Prototypes',
      'var/let/const & TDZ',
      'Hoisting & Functions',
    ],
    dailyHours: 1.5,
    totalHours: 10.5,
  },
  {
    week: 2,
    title: 'JavaScript Advanced',
    topics: [
      'Promises & Async/Await',
      'Event Loop Deep Dive',
      'Debounce & Throttle',
      'Memoization & Currying',
      'Generators & Iterators',
    ],
    dailyHours: 1.5,
    totalHours: 10.5,
  },
  {
    week: 3,
    title: 'React Core',
    topics: [
      'Virtual DOM & Reconciliation',
      'JSX & Components',
      'Props vs State',
      'Lifecycle Methods',
      'Hooks (useState, useEffect)',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 4,
    title: 'React Advanced',
    topics: [
      'React Fiber & Concurrent Mode',
      'Context API & Custom Hooks',
      'Error Boundaries & Portals',
      'React Router & Forms',
      'Performance Optimization',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 5,
    title: 'State Management & Performance',
    topics: [
      'Redux & Redux Toolkit',
      'Context API vs Redux',
      'React Query/SWR',
      'Code Splitting & Lazy Loading',
      'Web Vitals & Optimization',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 6,
    title: 'System Design & Architecture',
    topics: [
      'Micro-frontends',
      'Component Design Patterns',
      'Folder Structure & Scalability',
      'Design System & Atomic Design',
      'System Design Problems',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 7,
    title: 'Testing, Security & Tooling',
    topics: [
      'Jest & React Testing Library',
      'E2E Testing (Cypress/Playwright)',
      'XSS & CSRF Prevention',
      'Webpack & Vite',
      'CI/CD & GitHub Actions',
    ],
    dailyHours: 1.5,
    totalHours: 10.5,
  },
  {
    week: 8,
    title: 'Mock Interviews & Revision',
    topics: [
      'Mock Interview Practice',
      'Coding Challenges',
      'System Design Review',
      'Behavioral Questions',
      'Final Review & Polish',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
];

const StudyPlan = () => {
  const { items } = useSelector((state) => state.questions);
  const { mode } = useSelector((state) => state.theme);

  // Calculate overall progress
  const totalCompleted = items.filter(q => q.status === 'completed').length;
  const totalQuestions = items.length;
  const overallProgress = Math.round((totalCompleted / totalQuestions) * 100);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-bold dark:text-white">8-Week Study Plan</h1>
        <p className="text-gray-500 dark:text-gray-400">
          Follow this structured plan to master all interview topics
        </p>
      </div>

      {/* Progress Overview */}
      <div className="bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-semibold dark:text-white">Your Progress</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {totalCompleted} of {totalQuestions} questions completed
            </p>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold dark:text-white">{overallProgress}%</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Overall</div>
            </div>
            <div className="w-48">
              <div className="w-full bg-gray-200 dark:bg-dark-bg-300 rounded-full h-3">
                <div
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${overallProgress}%` }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Study Plan Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {studyPlanData.map((week) => (
          <WeekCard key={week.week} week={week} />
        ))}
      </div>

      {/* Quick Tips */}
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-dark-bg-300 dark:to-dark-bg-400 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold dark:text-white mb-3">💡 Study Tips</h3>
        <ul className="space-y-2 text-gray-600 dark:text-gray-300">
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
            <span>Focus on one topic per week for deep understanding</span>
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
            <span>Practice coding challenges daily (at least 2-3 problems)</span>
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
            <span>Review previous week's topics to reinforce learning</span>
          </li>
          <li className="flex items-start gap-2">
            <FaCheckCircle className="text-green-500 mt-1 flex-shrink-0" />
            <span>Use the mock interview feature to simulate real interviews</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default StudyPlan;