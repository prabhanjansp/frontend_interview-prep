import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  FaArrowRight,
  FaCalendarCheck,
  FaCheckCircle,
  FaClock,
  FaDownload,
  FaLightbulb,
  FaStopwatch,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import workflowArtifactImg from '../../assets/workflow-artifact.jpg';
import { studyPlanData } from '../../data/questions';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useAppSelector } from '../../store/hooks';
import { calculateProgress, getSectionColor } from '../../utils/helpers';

const practiceSteps = [
  {
    id: 'attempt',
    step: '01',
    title: 'Attempt & Timebox First',
    icon: <FaStopwatch className="w-4 h-4" />,
    description:
      'Open any question card with the answer guide hidden and start the built-in countdown timer matched to real interview depth.',
    artifactLabel: 'step-01://active-recall',
    highlight: 'Answer stays collapsed until you press R or click Reveal.',
  },
  {
    id: 'verify',
    step: '02',
    title: 'Verify Key Interview Points',
    icon: <FaLightbulb className="w-4 h-4" />,
    description:
      'Check your mental model against concise explanations, trade-offs, and key talking points—then capture personal code notes.',
    artifactLabel: 'step-02://key-points',
    highlight: 'Every one of the 262 questions ships with curated key points.',
  },
  {
    id: 'track',
    step: '03',
    title: 'Track Streak & Export JSON',
    icon: <FaDownload className="w-4 h-4" />,
    description:
      'Log progress against your daily target, monitor 16-track mastery charts, and export your personal study log anytime.',
    artifactLabel: 'step-03://local-sync',
    highlight: 'Zero account required — progress merges safely in localStorage.',
  },
] as const;

const WorkflowShowcase: React.FC = () => {
  const { items } = useAppSelector((state) => state.questions);
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [savedActiveWeek, setSavedActiveWeek] = useLocalStorage<number>(
    'fip_active_week_v1',
    1
  );

  const currentStep = practiceSteps[activeStepIdx] ?? practiceSteps[0];

  const weekDetails = useMemo(() => {
    const week =
      studyPlanData.find((w) => w.week === selectedWeek) ?? studyPlanData[0];
    const sectionSet = new Set(week.sections);
    const matching = items.filter((q) => sectionSet.has(q.section));
    const completed = matching.filter((q) => q.status === 'completed').length;
    return {
      week,
      total: matching.length,
      completed,
      pct: calculateProgress(completed, matching.length),
    };
  }, [items, selectedWeek]);

  const handleSetActiveWeek = (weekNum: number) => {
    setSavedActiveWeek(weekNum);
    toast.success(`Set Week ${weekNum} as your active focus week`);
  };

  return (
    <section className="border-y border-[#e4dfd5] dark:border-[#2e2b27] bg-[#fbfaf7] dark:bg-[#141311] py-14 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Part A: Illustrated Deliberate Practice Loop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left: Framed Editorial Illustration */}
          <div className="lg:col-span-6">
            <div className="surface-card overflow-hidden shadow-md">
              <div className="artifact-header px-4 py-2.5 flex items-center justify-between">
                <span className="text-xs font-mono font-semibold text-stone-700 dark:text-stone-200">
                  {currentStep.artifactLabel}
                </span>
                <span className="text-[11px] font-mono text-[#c25934] dark:text-[#de734e]">
                  Step {currentStep.step} / 03
                </span>
              </div>
              <div className="bg-[#f7f5f0] dark:bg-[#1b1917] p-3 sm:p-4">
                <img
                  src={workflowArtifactImg}
                  alt="Editorial illustration of interview study cards, progress charts, and architecture notebook"
                  className="w-full h-auto rounded-lg object-cover border border-[#e4dfd5] dark:border-[#2e2b27] dark:brightness-95"
                />
              </div>
              <div className="px-4 py-3 bg-white dark:bg-[#1b1917] border-t border-[#e4dfd5] dark:border-[#2e2b27] flex items-center gap-2 text-xs text-stone-600 dark:text-stone-300">
                <FaCheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 flex-shrink-0" />
                <span>{currentStep.highlight}</span>
              </div>
            </div>
          </div>

          {/* Right: Interactive 3-Step Switcher */}
          <div className="lg:col-span-6 space-y-5">
            <div>
              <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#c25934] dark:text-[#de734e] mb-1.5">
                Deliberate Practice Loop
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
                Built for active recall, not passive skimming
              </h2>
            </div>

            <div className="space-y-3">
              {practiceSteps.map((step, index) => {
                const active = activeStepIdx === index;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepIdx(index)}
                    className={`w-full text-left p-4 rounded-xl border transition ${
                      active
                        ? 'bg-white dark:bg-[#1b1917] border-[#c25934] dark:border-[#de734e] shadow-sm'
                        : 'bg-transparent border-[#e4dfd5] dark:border-[#2e2b27] hover:bg-white/70 dark:hover:bg-[#1b1917]/60'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition ${
                          active
                            ? 'bg-[#c25934] text-white'
                            : 'bg-[#f1ede4] dark:bg-[#24211e] text-stone-500 dark:text-stone-400'
                        }`}
                      >
                        {step.icon}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-mono font-bold text-[#c25934] dark:text-[#de734e]">
                            {step.step}
                          </span>
                          <h3 className="text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100">
                            {step.title}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Part B: Interactive 8-Week Study Timeline Stepper */}
        <div className="surface-card overflow-hidden">
          <div className="artifact-header px-5 py-3.5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FaCalendarCheck className="w-4 h-4 text-[#c25934] dark:text-[#de734e]" />
              <span className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
                8-week-roadmap.interactive
              </span>
            </div>
            <Link
              to="/study-plan"
              className="text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline inline-flex items-center gap-1"
            >
              Open full roadmap
              <FaArrowRight className="w-2.5 h-2.5" />
            </Link>
          </div>

          {/* Week Step Tabs */}
          <div className="p-4 border-b border-[#e4dfd5] dark:border-[#2e2b27] grid grid-cols-4 sm:grid-cols-8 gap-2">
            {studyPlanData.map((week) => {
              const selected = week.week === selectedWeek;
              const isActiveSaved = week.week === savedActiveWeek;
              return (
                <button
                  key={week.week}
                  type="button"
                  onClick={() => setSelectedWeek(week.week)}
                  className={`py-2 px-2 rounded-xl border text-center transition relative ${
                    selected
                      ? 'bg-[#c25934] border-[#c25934] text-white shadow-xs'
                      : 'bg-[#f7f5f0] dark:bg-[#141311] border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-300 hover:border-[#c25934]'
                  }`}
                >
                  <div className="text-[11px] font-mono font-bold">W{week.week}</div>
                  {isActiveSaved && (
                    <span
                      className={`inline-block w-1.5 h-1.5 rounded-full mt-0.5 ${
                        selected ? 'bg-white' : 'bg-emerald-600 dark:bg-emerald-400'
                      }`}
                      title="Active focus week"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Selected Week Inspector */}
          <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <div className="md:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#c25934] dark:text-[#de734e]">
                  Week {weekDetails.week.week}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-stone-500 dark:text-stone-400">
                  <FaClock className="w-3 h-3" />
                  {weekDetails.week.dailyHours}h/day • {weekDetails.week.totalHours}h total
                </span>
              </div>

              <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100">
                {weekDetails.week.title}
              </h3>

              <p className="text-sm text-stone-600 dark:text-stone-300">
                {weekDetails.week.summary}
              </p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {weekDetails.week.sections.map((section) => (
                  <Link
                    key={section}
                    to={`/questions?section=${encodeURIComponent(section)}`}
                    className="text-xs font-semibold px-2.5 py-1 rounded-md hover:opacity-80 transition"
                    style={{
                      backgroundColor: `${getSectionColor(section)}18`,
                      color: getSectionColor(section),
                    }}
                  >
                    {section}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:col-span-5 space-y-3 bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl p-4">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-stone-600 dark:text-stone-300">
                  Week Completion
                </span>
                <span className="font-mono font-bold text-stone-900 dark:text-stone-100 tabular-nums">
                  {weekDetails.completed}/{weekDetails.total} ({weekDetails.pct}%)
                </span>
              </div>
              <div className="w-full h-2 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                  style={{ width: `${weekDetails.pct}%` }}
                />
              </div>

              <ul className="space-y-1.5 pt-1">
                {weekDetails.week.topics.map((topic) => (
                  <li
                    key={topic}
                    className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300"
                  >
                    <FaCheckCircle className="w-3 h-3 text-[#c25934] dark:text-[#de734e] mt-0.5 flex-shrink-0" />
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => handleSetActiveWeek(weekDetails.week.week)}
                  className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition ${
                    savedActiveWeek === weekDetails.week.week
                      ? 'bg-emerald-700 text-white'
                      : 'bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-800 dark:text-stone-200 hover:border-[#c25934]'
                  }`}
                >
                  {savedActiveWeek === weekDetails.week.week
                    ? 'Active Focus Week ✓'
                    : `Set Week ${weekDetails.week.week} Active`}
                </button>
                <Link
                  to={`/questions?section=${encodeURIComponent(
                    weekDetails.week.sections[0] ?? ''
                  )}`}
                  className="py-2 px-3 rounded-lg text-xs font-semibold bg-[#c25934] hover:bg-[#a84826] text-white transition"
                >
                  Start Week →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorkflowShowcase;
