import React, { useMemo } from 'react';
import toast from 'react-hot-toast';
import { FaCheckCircle } from 'react-icons/fa';
import WeekCard from '../components/study-plan/WeekCard';
import { studyPlanData } from '../data/questions';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { useAppSelector } from '../store/hooks';
import { calculateProgress } from '../utils/helpers';

const StudyPlanPage: React.FC = () => {
  const { items } = useAppSelector((state) => state.questions);
  const [activeWeek, setActiveWeek] = useLocalStorage<number>('fip_active_week_v1', 1);

  const totalCompleted = items.filter((q) => q.status === 'completed').length;
  const totalQuestions = items.length;
  const overallProgress = calculateProgress(totalCompleted, totalQuestions);

  const weekStatsMap = useMemo(() => {
    const map = new Map<number, { total: number; completed: number }>();
    for (const week of studyPlanData) {
      const sectionSet = new Set(week.sections);
      const matching = items.filter((q) => sectionSet.has(q.section));
      map.set(week.week, {
        total: matching.length,
        completed: matching.filter((q) => q.status === 'completed').length,
      });
    }
    return map;
  }, [items]);

  const handleSelectCurrent = (weekNumber: number) => {
    setActiveWeek(weekNumber);
    toast.success(`Set Week ${weekNumber} as your active focus`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            8-Week Study Plan
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-1">
            Each week maps directly to curriculum tracks and live completion counts
          </p>
        </div>

        <div className="surface-card px-4 py-2.5 flex items-center gap-4 self-start sm:self-auto">
          <div>
            <div className="text-[11px] text-stone-500 dark:text-stone-400">
              Curriculum Mastery
            </div>
            <div className="text-sm font-mono font-bold text-stone-900 dark:text-stone-100 tabular-nums">
              {totalCompleted} / {totalQuestions} ({overallProgress}%)
            </div>
          </div>
          <div className="w-24 h-2 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden">
            <div
              className="h-full rounded-full bg-[#c25934] dark:bg-[#de734e] transition-all duration-500"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {studyPlanData.map((week) => {
          const stat = weekStatsMap.get(week.week) ?? { total: 0, completed: 0 };
          return (
            <WeekCard
              key={week.week}
              week={week}
              isCurrent={activeWeek === week.week}
              completedCount={stat.completed}
              totalCount={stat.total}
              onSelectCurrent={handleSelectCurrent}
            />
          );
        })}
      </div>

      {/* Deliberate Practice Guidelines */}
      <div className="surface-card p-5 sm:p-6">
        <h2 className="text-base font-semibold text-stone-900 dark:text-stone-100 mb-3">
          Study Workflow Guidelines
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-stone-600 dark:text-stone-300">
          {[
            'Explain every conceptual question aloud before revealing the answer guide.',
            'Timebox coding polyfills and UI components using the built-in practice timer.',
            'Capture edge cases and complexity notes directly on the artifact card.',
            'Revisit bookmarked artifacts at the end of each week for spaced repetition.',
          ].map((tip) => (
            <div key={tip} className="flex items-start gap-2.5">
              <FaCheckCircle className="w-4 h-4 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
              <span>{tip}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudyPlanPage;
