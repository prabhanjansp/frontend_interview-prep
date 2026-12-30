import React, { useMemo } from 'react';
import toast from 'react-hot-toast';
import {
  FaArrowRight,
  FaBook,
  FaCheckCircle,
  FaClock,
  FaFire,
  FaPlay,
  FaRocket,
  FaStar,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import ProgressChart from '../components/dashboard/ProgressChart';
import LevelBadge from '../components/ui/LevelBadge';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { recordCompletion, setDailyGoal } from '../store/slices/progressSlice';
import { updateQuestionStatus } from '../store/slices/questionsSlice';
import type { Question } from '../types';
import {
  calculateProgress,
  formatDateTime,
  formatMinutes,
  getSectionColor,
} from '../utils/helpers';

const DashboardPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { stats, dailyGoal, completedToday, streak } = useAppSelector(
    (state) => state.progress
  );
  const { items } = useAppSelector((state) => state.questions);

  const completionRate = calculateProgress(stats.completed, stats.total);
  const dailyGoalPct = Math.min(100, calculateProgress(completedToday, dailyGoal));

  const highPriorityRemaining = useMemo(() => {
    return items
      .filter((q) => q.priority === 'high' && q.status === 'not-started')
      .slice(0, 5);
  }, [items]);

  const recentQuestions = useMemo(() => {
    return items
      .filter((q) => q.status !== 'not-started' || q.updatedAt)
      .sort((a, b) => {
        const aTime = a.updatedAt ? Date.parse(a.updatedAt) : 0;
        const bTime = b.updatedAt ? Date.parse(b.updatedAt) : 0;
        return bTime - aTime;
      })
      .slice(0, 5);
  }, [items]);

  const nextRecommended = useMemo(() => {
    return (
      items.find((q) => q.status === 'in-progress') ??
      items.find((q) => q.priority === 'high' && q.status === 'not-started') ??
      items[0]
    );
  }, [items]);

  const handleQuickStart = (question: Question) => {
    dispatch(updateQuestionStatus({ id: question.id, status: 'in-progress' }));
    toast.success(`Moved ${question.id} to In Progress`);
  };

  const handleQuickComplete = (question: Question) => {
    if (question.status !== 'completed') {
      dispatch(updateQuestionStatus({ id: question.id, status: 'completed' }));
      dispatch(recordCompletion({ delta: 1 }));
      toast.success(`Completed ${question.id}!`);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header Row */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100 tracking-tight">
            Dashboard
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mt-1 font-mono">
            {formatMinutes(stats.completedMinutes)} studied of {formatMinutes(stats.totalMinutes)} total curriculum
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/60">
            <FaFire className="w-4 h-4 text-amber-600 dark:text-amber-400" />
            <span className="text-sm font-semibold text-stone-900 dark:text-stone-100 font-mono tabular-nums">
              {streak}d streak
            </span>
          </div>

          {nextRecommended && (
            <Link
              to={`/question/${nextRecommended.id}`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-[#c25934] hover:bg-[#a84826] text-white shadow-xs transition"
            >
              <FaPlay className="w-3 h-3" />
              Resume ({nextRecommended.id})
            </Link>
          )}
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Link
          to="/questions"
          className="surface-card p-4 sm:p-5 hover:border-[#c25934] dark:hover:border-[#de734e] transition group"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Total Artifacts
              </p>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 dark:text-stone-100 mt-1 tabular-nums">
                {stats.total}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-[#fbf1ec] dark:bg-[#2b1d17] text-[#c25934] dark:text-[#de734e]">
              <FaBook className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-3 group-hover:text-[#c25934] dark:group-hover:text-[#de734e] transition">
            {formatMinutes(stats.totalMinutes)} total est. →
          </p>
        </Link>

        <Link
          to="/questions?status=completed"
          className="surface-card p-4 sm:p-5 hover:border-emerald-600 dark:hover:border-emerald-500 transition group"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Completed
              </p>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-emerald-700 dark:text-emerald-400 mt-1 tabular-nums">
                {stats.completed}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400">
              <FaCheckCircle className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-3 tabular-nums">
            {completionRate}% mastery
          </p>
        </Link>

        <Link
          to="/questions?status=in-progress"
          className="surface-card p-4 sm:p-5 hover:border-amber-600 dark:hover:border-amber-500 transition group"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                In Progress
              </p>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-amber-700 dark:text-amber-400 mt-1 tabular-nums">
                {stats.inProgress}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-700 dark:text-amber-400">
              <FaClock className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-3">
            {stats.inProgress > 0 ? 'Active study queue →' : 'None active yet'}
          </p>
        </Link>

        <Link
          to="/questions?bookmarked=true"
          className="surface-card p-4 sm:p-5 hover:border-amber-500 dark:hover:border-amber-500 transition group"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                Bookmarked
              </p>
              <p className="text-2xl sm:text-3xl font-bold font-mono text-stone-900 dark:text-stone-100 mt-1 tabular-nums">
                {stats.bookmarked}
              </p>
            </div>
            <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/50 text-amber-500">
              <FaStar className="w-4 h-4" />
            </div>
          </div>
          <p className="text-xs text-stone-500 dark:text-stone-400 mt-3">
            Saved for revision →
          </p>
        </Link>
      </div>

      {/* Charts + Daily Focus Target */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 min-w-0">
          <ProgressChart />
        </div>

        <div className="lg:col-span-4 surface-card overflow-hidden flex flex-col justify-between">
          <div className="artifact-header px-5 py-3 flex items-center justify-between">
            <span className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
              daily-target.config
            </span>
            <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
              persisted
            </span>
          </div>

          <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between gap-5">
            <div className="p-4 rounded-xl bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-stone-700 dark:text-stone-200">
                  Today&apos;s Completions
                </span>
                <span className="font-mono text-lg font-bold text-stone-900 dark:text-stone-100 tabular-nums">
                  {completedToday} / {dailyGoal}
                </span>
              </div>

              <div className="w-full h-2 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                  style={{ width: `${dailyGoalPct}%` }}
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <label
                  htmlFor="daily-goal-range"
                  className="text-xs text-stone-500 dark:text-stone-400 font-mono"
                >
                  Goal: {dailyGoal} / day
                </label>
                <input
                  id="daily-goal-range"
                  type="range"
                  min={1}
                  max={20}
                  value={dailyGoal}
                  onChange={(e) => dispatch(setDailyGoal(Number(e.target.value)))}
                  className="w-28 accent-[#c25934] cursor-pointer"
                />
              </div>
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex items-center justify-between py-1.5 border-b border-[#efeae0] dark:border-[#262320]">
                <span className="text-stone-500 dark:text-stone-400">Remaining Questions</span>
                <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                  {stats.notStarted + stats.inProgress}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5 border-b border-[#efeae0] dark:border-[#262320]">
                <span className="text-stone-500 dark:text-stone-400">Est. Time Remaining</span>
                <span className="font-mono font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
                  {formatMinutes(stats.totalMinutes - stats.completedMinutes)}
                </span>
              </div>
              <div className="flex items-center justify-between py-1.5">
                <span className="text-stone-500 dark:text-stone-400">Current Study Streak</span>
                <span className="font-mono font-semibold text-amber-700 dark:text-amber-400 tabular-nums">
                  {streak} {streak === 1 ? 'day' : 'days'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Action Queues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Priority Remaining */}
        <div className="surface-card overflow-hidden">
          <div className="artifact-header px-5 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-rose-600 dark:bg-rose-400" />
              <h3 className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
                high-priority-queue.md
              </h3>
            </div>
            <Link
              to="/questions?priority=high&status=not-started"
              className="text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline inline-flex items-center gap-1"
            >
              View all
              <FaArrowRight className="w-2.5 h-2.5" />
            </Link>
          </div>

          <div className="p-5">
            {highPriorityRemaining.length > 0 ? (
              <div className="space-y-2.5">
                {highPriorityRemaining.map((question) => (
                  <div
                    key={question.id}
                    className="p-3 rounded-xl bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] flex items-start justify-between gap-3"
                  >
                    <Link
                      to={`/question/${question.id}`}
                      className="min-w-0 flex-1 group"
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono font-semibold text-stone-400">
                          {question.id}
                        </span>
                        <span
                          className="text-[11px] font-medium px-2 py-0.5 rounded-md"
                          style={{
                            backgroundColor: `${getSectionColor(question.section)}18`,
                            color: getSectionColor(question.section),
                          }}
                        >
                          {question.section}
                        </span>
                      </div>
                      <p className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#c25934] dark:group-hover:text-[#de734e] transition line-clamp-1">
                        {question.question}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <LevelBadge level={question.level} />
                        <span className="text-[11px] font-mono text-stone-400">
                          {question.estMinutes}m
                        </span>
                      </div>
                    </Link>

                    <div className="flex items-center gap-1.5 flex-shrink-0">
                      <button
                        type="button"
                        onClick={() => handleQuickStart(question)}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-200 hover:border-amber-500 transition"
                        title="Mark In Progress"
                      >
                        Start
                      </button>
                      <button
                        type="button"
                        onClick={() => handleQuickComplete(question)}
                        className="p-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 transition"
                        title="Mark Completed"
                        aria-label={`Mark ${question.id} completed`}
                      >
                        <FaCheckCircle className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-sm text-stone-500 dark:text-stone-400">
                <FaRocket className="w-6 h-6 mx-auto mb-2 text-emerald-600 dark:text-emerald-400" />
                All high-priority questions have been started or completed!
              </div>
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="surface-card overflow-hidden">
          <div className="artifact-header px-5 py-3 flex items-center justify-between">
            <h3 className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
              activity-log.json
            </h3>
            <Link
              to="/questions"
              className="text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline inline-flex items-center gap-1"
            >
              Browse all
              <FaArrowRight className="w-2.5 h-2.5" />
            </Link>
          </div>

          <div className="p-5">
            {recentQuestions.length > 0 ? (
              <div className="space-y-2.5">
                {recentQuestions.map((question) => (
                  <Link
                    key={question.id}
                    to={`/question/${question.id}`}
                    className="block p-3 rounded-xl bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] hover:border-[#c25934] dark:hover:border-[#de734e] transition group"
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] font-mono font-semibold text-stone-400">
                          {question.id}
                        </span>
                        <span
                          className={`text-[11px] font-semibold px-2 py-0.5 rounded-full ${
                            question.status === 'completed'
                              ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                              : question.status === 'in-progress'
                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300'
                              : 'bg-stone-200 text-stone-600 dark:bg-stone-800 dark:text-stone-400'
                          }`}
                        >
                          {question.status.replace('-', ' ')}
                        </span>
                      </div>
                      <span className="text-[11px] text-stone-400 font-mono">
                        {formatDateTime(question.updatedAt)}
                      </span>
                    </div>
                    <p className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#c25934] dark:group-hover:text-[#de734e] transition line-clamp-1">
                      {question.question}
                    </p>
                  </Link>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-sm text-stone-500 dark:text-stone-400">
                No study activity logged yet. Open any artifact or click Start in your queue to track progress.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
