import React from 'react';
import { FaArrowRight, FaBook, FaCalendarWeek, FaCheckCircle, FaClock } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import type { StudyWeek } from '../../types';
import { calculateProgress, getSectionColor } from '../../utils/helpers';

interface WeekCardProps {
  week: StudyWeek;
  isCurrent: boolean;
  completedCount: number;
  totalCount: number;
  onSelectCurrent: (weekNumber: number) => void;
}

const WeekCard: React.FC<WeekCardProps> = ({
  week,
  isCurrent,
  completedCount,
  totalCount,
  onSelectCurrent,
}) => {
  const progressPct = calculateProgress(completedCount, totalCount);
  const primarySection = week.sections[0];

  return (
    <div
      className={`surface-card overflow-hidden flex flex-col justify-between transition ${
        isCurrent
          ? 'ring-2 ring-[#c25934]/60 border-[#c25934] dark:border-[#de734e]'
          : 'hover:border-stone-400 dark:hover:border-stone-600'
      }`}
    >
      <div>
        <div
          className={`px-5 py-4 border-b border-[#e4dfd5] dark:border-[#2e2b27] flex items-start justify-between gap-3 ${
            isCurrent
              ? 'bg-[#fbf1ec] dark:bg-[#291b16]'
              : 'bg-[#f4f0e8] dark:bg-[#22201d]'
          }`}
        >
          <div className="flex items-start gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                isCurrent
                  ? 'bg-[#c25934] text-white'
                  : 'bg-[#e7e1d5] dark:bg-[#2e2a26] text-stone-600 dark:text-stone-300'
              }`}
            >
              <FaCalendarWeek className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#c25934] dark:text-[#de734e]">
                  Week {week.week}
                </span>
                {isCurrent && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-[#c25934] text-white">
                    Active
                  </span>
                )}
              </div>
              <h3 className="text-base font-bold text-stone-900 dark:text-stone-100 mt-0.5">
                {week.title}
              </h3>
            </div>
          </div>

          {!isCurrent && (
            <button
              type="button"
              onClick={() => onSelectCurrent(week.week)}
              className="px-2.5 py-1 rounded-lg text-[11px] font-medium bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-600 dark:text-stone-300 hover:border-[#c25934] transition flex-shrink-0"
            >
              Set Active
            </button>
          )}
        </div>

        <div className="p-5 space-y-4">
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
            {week.summary}
          </p>

          {/* Progress Bar */}
          <div>
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="text-stone-500 dark:text-stone-400 font-medium">
                Track Progress
              </span>
              <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                {completedCount}/{totalCount} ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-500"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Linked Sections */}
          <div className="flex flex-wrap gap-1.5">
            {week.sections.map((section) => {
              const color = getSectionColor(section);
              return (
                <Link
                  key={section}
                  to={`/questions?section=${encodeURIComponent(section)}`}
                  className="text-[11px] font-semibold px-2.5 py-1 rounded-md hover:opacity-80 transition"
                  style={{
                    backgroundColor: `${color}18`,
                    color,
                  }}
                >
                  {section}
                </Link>
              );
            })}
          </div>

          {/* Topics */}
          <ul className="space-y-1.5">
            {week.topics.map((topic) => (
              <li
                key={topic}
                className="flex items-start gap-2 text-xs sm:text-sm text-stone-700 dark:text-stone-300"
              >
                <FaCheckCircle className="w-3.5 h-3.5 text-stone-400 dark:text-stone-600 mt-0.5 flex-shrink-0" />
                <span>{topic}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="px-5 py-3 bg-[#f7f5f0] dark:bg-[#161513] border-t border-[#e4dfd5] dark:border-[#2e2b27] flex items-center justify-between text-xs">
        <div className="flex items-center gap-3 text-stone-500 dark:text-stone-400 font-mono">
          <span className="flex items-center gap-1">
            <FaClock className="w-3 h-3" />
            {week.dailyHours}h/day
          </span>
          <span className="flex items-center gap-1">
            <FaBook className="w-3 h-3" />
            {week.totalHours}h total
          </span>
        </div>

        {primarySection && (
          <Link
            to={`/questions?section=${encodeURIComponent(primarySection)}`}
            className="inline-flex items-center gap-1 font-semibold text-[#c25934] dark:text-[#de734e] hover:underline"
          >
            Practice
            <FaArrowRight className="w-2.5 h-2.5" />
          </Link>
        )}
      </div>
    </div>
  );
};

export default WeekCard;
