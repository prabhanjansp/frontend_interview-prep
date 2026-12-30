import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  FaArrowRight,
  FaBookmark,
  FaCheckCircle,
  FaClock,
  FaEye,
  FaEyeSlash,
  FaPause,
  FaPlay,
  FaRandom,
  FaRedo,
  FaRegBookmark,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { recordCompletion } from '../../store/slices/progressSlice';
import { toggleBookmark, updateQuestionStatus } from '../../store/slices/questionsSlice';
import type { QuestionLevel, QuestionStatus } from '../../types';
import { getSectionColor } from '../../utils/helpers';
import LevelBadge from '../ui/LevelBadge';
import PriorityBadge from '../ui/PriorityBadge';
import StatusBadge from '../ui/StatusBadge';

const levelFilters: { id: 'all' | QuestionLevel; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
];

const formatClock = (seconds: number): string => {
  const abs = Math.abs(seconds);
  const mins = Math.floor(abs / 60);
  const secs = abs % 60;
  return `${seconds < 0 ? '-' : ''}${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

const LivePracticeWidget: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items } = useAppSelector((state) => state.questions);

  const [levelFilter, setLevelFilter] = useState<'all' | QuestionLevel>('all');
  const [cursor, setCursor] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900);
  const [running, setRunning] = useState(false);

  const pool = useMemo(() => {
    const filtered =
      levelFilter === 'all'
        ? items
        : items.filter((q) => q.level === levelFilter);
    return filtered.length > 0 ? filtered : items;
  }, [items, levelFilter]);

  const activeQuestion = pool[cursor % pool.length] ?? items[0];

  useEffect(() => {
    if (!activeQuestion) return;
    setRevealed(false);
    setRunning(false);
    setSecondsLeft(activeQuestion.estMinutes * 60);
  }, [activeQuestion?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  if (!activeQuestion) return null;

  const sectionColor = getSectionColor(activeQuestion.section);

  const handleShuffle = () => {
    if (pool.length <= 1) return;
    let next = Math.floor(Math.random() * pool.length);
    if (next === cursor % pool.length) {
      next = (next + 1) % pool.length;
    }
    setCursor(next);
  };

  const handleSetStatus = (nextStatus: QuestionStatus) => {
    if (activeQuestion.status === nextStatus) return;
    const prev = activeQuestion.status;
    dispatch(updateQuestionStatus({ id: activeQuestion.id, status: nextStatus }));
    if (prev !== 'completed' && nextStatus === 'completed') {
      dispatch(recordCompletion({ delta: 1 }));
    } else if (prev === 'completed' && nextStatus !== 'completed') {
      dispatch(recordCompletion({ delta: -1 }));
    }
    toast.success(`${activeQuestion.id}: Marked ${nextStatus.replace('-', ' ')}`);
  };

  const handleToggleBookmark = () => {
    dispatch(toggleBookmark({ id: activeQuestion.id }));
    toast.success(
      activeQuestion.bookmarked
        ? `Removed ${activeQuestion.id} bookmark`
        : `Bookmarked ${activeQuestion.id}`
    );
  };

  return (
    <div className="surface-card overflow-hidden shadow-lg">
      {/* Artifact Chrome Header */}
      <div className="artifact-header px-4 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ backgroundColor: sectionColor }}
          />
          <span className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
            live-sandbox://question-{activeQuestion.id}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleShuffle}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-200 hover:border-[#c25934] transition"
            title="Draw random interview question"
          >
            <FaRandom className="w-3 h-3 text-[#c25934] dark:text-[#de734e]" />
            Shuffle
          </button>
          <button
            type="button"
            onClick={handleToggleBookmark}
            className="p-1.5 rounded-lg bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-500 hover:text-amber-500 transition"
            aria-label={activeQuestion.bookmarked ? 'Remove bookmark' : 'Bookmark question'}
          >
            {activeQuestion.bookmarked ? (
              <FaBookmark className="w-3.5 h-3.5 text-amber-500" />
            ) : (
              <FaRegBookmark className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>

      {/* Level Switcher + Live Timer Bar */}
      <div className="px-4 py-2.5 border-b border-[#e4dfd5] dark:border-[#2e2b27] bg-white dark:bg-[#1b1917] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1 flex-wrap">
          {levelFilters.map((lvl) => {
            const active = levelFilter === lvl.id;
            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => {
                  setLevelFilter(lvl.id);
                  setCursor(0);
                }}
                className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition ${
                  active
                    ? 'bg-[#c25934] text-white'
                    : 'bg-[#f1ede4] dark:bg-[#24211e] text-stone-600 dark:text-stone-300 hover:bg-[#e5dfd3] dark:hover:bg-[#2e2a26]'
                }`}
              >
                {lvl.label}
              </button>
            );
          })}
        </div>

        {/* Mini Timer */}
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27]">
          <FaClock className="w-3 h-3 text-stone-400" />
          <span
            className={`text-xs font-mono font-bold tabular-nums ${
              secondsLeft < 0
                ? 'text-rose-600 dark:text-rose-400'
                : 'text-stone-800 dark:text-stone-100'
            }`}
          >
            {formatClock(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="p-1 rounded bg-[#c25934] hover:bg-[#a84826] text-white transition"
            aria-label={running ? 'Pause sandbox timer' : 'Start sandbox timer'}
          >
            {running ? <FaPause className="w-2.5 h-2.5" /> : <FaPlay className="w-2.5 h-2.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              setRunning(false);
              setSecondsLeft(activeQuestion.estMinutes * 60);
            }}
            className="p-1 rounded text-stone-400 hover:text-stone-800 dark:hover:text-stone-100 transition"
            aria-label="Reset sandbox timer"
          >
            <FaRedo className="w-2.5 h-2.5" />
          </button>
        </div>
      </div>

      {/* Prompt Body */}
      <div className="p-5 space-y-4 bg-white dark:bg-[#1b1917]">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className="text-[11px] font-semibold px-2 py-0.5 rounded-md"
              style={{
                backgroundColor: `${sectionColor}18`,
                color: sectionColor,
              }}
            >
              {activeQuestion.section}
            </span>
            <span className="text-[11px] font-mono text-stone-400 dark:text-stone-500">
              {activeQuestion.topic} / {activeQuestion.subTopic}
            </span>
          </div>

          <h2 className="text-lg sm:text-xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
            {activeQuestion.question}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={activeQuestion.status} />
            <LevelBadge level={activeQuestion.level} />
            <PriorityBadge priority={activeQuestion.priority} />
          </div>
        </div>

        {/* Interactive Reveal Area */}
        <div className="rounded-xl border border-[#e4dfd5] dark:border-[#2e2b27] bg-[#f7f5f0] dark:bg-[#141311] p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-mono font-semibold text-stone-600 dark:text-stone-300">
              {revealed ? 'Model Answer & Key Points' : 'Try answering aloud first'}
            </span>
            <button
              type="button"
              onClick={() => setRevealed((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-800 dark:text-stone-100 hover:border-[#c25934] transition"
            >
              {revealed ? (
                <>
                  <FaEyeSlash className="w-3 h-3" />
                  Hide
                </>
              ) : (
                <>
                  <FaEye className="w-3 h-3 text-[#c25934] dark:text-[#de734e]" />
                  Reveal Answer
                </>
              )}
            </button>
          </div>

          {revealed ? (
            <div className="space-y-3 animate-fade-in">
              <p className="text-xs sm:text-sm text-stone-700 dark:text-stone-200 leading-relaxed">
                {activeQuestion.answer}
              </p>
              <div className="space-y-1.5">
                {activeQuestion.keyPoints.map((pt) => (
                  <div
                    key={pt}
                    className="flex items-start gap-2 text-xs text-stone-700 dark:text-stone-300"
                  >
                    <FaCheckCircle className="w-3 h-3 text-emerald-600 dark:text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span>{pt}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <p className="text-xs text-stone-500 dark:text-stone-400">
              Hit <strong className="text-stone-700 dark:text-stone-200">Start</strong> on the timer above, outline your answer, then click <strong className="text-stone-700 dark:text-stone-200">Reveal Answer</strong> to check your key talking points.
            </p>
          )}
        </div>

        {/* Live State Persistence Footer */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleSetStatus('in-progress')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                activeQuestion.status === 'in-progress'
                  ? 'bg-amber-600 border-amber-600 text-white'
                  : 'bg-[#f7f5f0] dark:bg-[#141311] border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-300 hover:border-amber-500'
              }`}
            >
              In Progress
            </button>
            <button
              type="button"
              onClick={() => handleSetStatus('completed')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
                activeQuestion.status === 'completed'
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-[#f7f5f0] dark:bg-[#141311] border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-300 hover:border-emerald-600'
              }`}
            >
              Mark Completed
            </button>
          </div>

          <Link
            to={`/question/${activeQuestion.id}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline"
          >
            Open full workspace
            <FaArrowRight className="w-3 h-3" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LivePracticeWidget;
