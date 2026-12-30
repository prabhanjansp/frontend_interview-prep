import React, { useMemo, useState } from 'react';
import { FaArrowRight, FaCheckCircle, FaClock } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { sections } from '../../data/questions';
import { useAppSelector } from '../../store/hooks';
import type { SectionName } from '../../types';
import {
  calculateProgress,
  formatMinutes,
  getSectionColor,
} from '../../utils/helpers';
import LevelBadge from '../ui/LevelBadge';
import PriorityBadge from '../ui/PriorityBadge';

const InteractiveTracksSection: React.FC = () => {
  const { items } = useAppSelector((state) => state.questions);
  const [selectedTrack, setSelectedTrack] = useState<SectionName>('JavaScript Core');

  const trackEntries = useMemo(() => {
    return sections
      .filter((s): s is typeof s & { id: SectionName } => s.id !== 'all')
      .map((sec) => {
        const list = items.filter((q) => q.section === sec.id);
        const completed = list.filter((q) => q.status === 'completed').length;
        const totalMin = list.reduce((sum, q) => sum + q.estMinutes, 0);
        const highCount = list.filter((q) => q.priority === 'high').length;
        return {
          ...sec,
          questions: list,
          total: list.length,
          completed,
          pct: calculateProgress(completed, list.length),
          totalMin,
          highCount,
        };
      });
  }, [items]);

  const activeData =
    trackEntries.find((t) => t.id === selectedTrack) ?? trackEntries[0];

  const levelSplit = useMemo(() => {
    if (!activeData) return { beginner: 0, intermediate: 0, advanced: 0, cross: 0 };
    return {
      beginner: activeData.questions.filter((q) => q.level === 'beginner').length,
      intermediate: activeData.questions.filter((q) => q.level === 'intermediate').length,
      advanced: activeData.questions.filter((q) => q.level === 'advanced').length,
      cross: activeData.questions.filter((q) => q.level === 'all-levels').length,
    };
  }, [activeData]);

  if (!activeData) return null;

  const activeColor = getSectionColor(activeData.id);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[#c25934] dark:text-[#de734e] mb-1.5">
            Interactive Curriculum Matrix
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold text-stone-900 dark:text-stone-100">
            Explore all 16 engineering tracks
          </h2>
        </div>
        <Link
          to="/questions"
          className="text-sm font-semibold text-[#c25934] dark:text-[#de734e] hover:underline inline-flex items-center gap-1.5"
        >
          Open full question bank
          <FaArrowRight className="w-3 h-3" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: 16 Interactive Track Tiles */}
        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {trackEntries.map((track) => {
            const selected = track.id === activeData.id;
            return (
              <button
                key={track.id}
                type="button"
                onClick={() => setSelectedTrack(track.id)}
                className={`text-left p-3 rounded-xl border transition flex flex-col justify-between gap-2 ${
                  selected
                    ? 'bg-[#fbf1ec] dark:bg-[#2b1d17] border-[#c25934] dark:border-[#de734e] shadow-xs'
                    : 'bg-white dark:bg-[#1b1917] border-[#e4dfd5] dark:border-[#2e2b27] hover:border-stone-400 dark:hover:border-stone-600'
                }`}
              >
                <div className="flex items-center justify-between gap-1.5">
                  <span
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: track.color }}
                  />
                  <span className="text-[11px] font-mono font-semibold text-stone-400 dark:text-stone-500 tabular-nums">
                    {track.total}q
                  </span>
                </div>

                <div className="text-xs font-semibold text-stone-900 dark:text-stone-100 leading-tight line-clamp-2">
                  {track.name}
                </div>

                <div className="w-full h-1 rounded-full bg-[#ebe6dc] dark:bg-[#2a2723] overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{
                      width: `${Math.max(track.pct, track.completed > 0 ? 8 : 0)}%`,
                      backgroundColor: track.color,
                    }}
                  />
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Track Inspector Artifact */}
        <div className="lg:col-span-5 surface-card overflow-hidden">
          <div className="artifact-header px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: activeColor }}
              />
              <span className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
                track://{activeData.shortName.toLowerCase().replace(/\s+/g, '-')}
              </span>
            </div>
            <span className="text-xs font-mono text-stone-500 dark:text-stone-400 tabular-nums">
              {activeData.completed}/{activeData.total} done ({activeData.pct}%)
            </span>
          </div>

          <div className="p-5 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100">
                  {activeData.name}
                </h3>
                <p className="text-xs font-mono text-stone-500 dark:text-stone-400 mt-0.5">
                  {activeData.total} artifacts • {formatMinutes(activeData.totalMin)} •{' '}
                  {activeData.highCount} high priority
                </p>
              </div>
              <Link
                to={`/questions?section=${encodeURIComponent(activeData.id)}`}
                className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#c25934] hover:bg-[#a84826] text-white transition flex-shrink-0"
              >
                Practice →
              </Link>
            </div>

            {/* Difficulty Pills */}
            <div className="flex flex-wrap gap-1.5 text-[11px] font-mono">
              <span className="px-2 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/50 text-emerald-800 dark:text-emerald-300">
                Beginner: {levelSplit.beginner}
              </span>
              <span className="px-2 py-0.5 rounded bg-amber-50 dark:bg-amber-950/50 text-amber-800 dark:text-amber-300">
                Intermediate: {levelSplit.intermediate}
              </span>
              <span className="px-2 py-0.5 rounded bg-rose-50 dark:bg-rose-950/50 text-rose-800 dark:text-rose-300">
                Advanced: {levelSplit.advanced}
              </span>
              {levelSplit.cross > 0 && (
                <span className="px-2 py-0.5 rounded bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
                  Cross-Level: {levelSplit.cross}
                </span>
              )}
            </div>

            {/* Top 4 Questions in Track */}
            <div className="space-y-2">
              {activeData.questions.slice(0, 4).map((q) => (
                <Link
                  key={q.id}
                  to={`/question/${q.id}`}
                  className="block p-3 rounded-xl bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] hover:border-[#c25934] dark:hover:border-[#de734e] transition group"
                >
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-[11px] font-mono font-semibold text-stone-400">
                      {q.id} • {q.topic}
                    </span>
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono text-stone-400">
                      <FaClock className="w-2.5 h-2.5" />
                      {q.estMinutes}m
                    </span>
                  </div>
                  <p className="text-sm font-medium text-stone-900 dark:text-stone-100 group-hover:text-[#c25934] dark:group-hover:text-[#de734e] transition line-clamp-1">
                    {q.question}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <LevelBadge level={q.level} />
                    <PriorityBadge priority={q.priority} />
                    {q.status === 'completed' && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 ml-auto">
                        <FaCheckCircle className="w-3 h-3" /> Done
                      </span>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTracksSection;
