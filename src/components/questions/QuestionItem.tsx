import React from 'react';
import toast from 'react-hot-toast';
import {
  FaBookmark,
  FaCheck,
  FaChevronRight,
  FaClock,
  FaRegBookmark,
  FaStickyNote,
} from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useAppDispatch } from '../../store/hooks';
import { recordCompletion } from '../../store/slices/progressSlice';
import { toggleBookmark, updateQuestionStatus } from '../../store/slices/questionsSlice';
import type { Question, QuestionStatus } from '../../types';
import { getSectionColor } from '../../utils/helpers';
import LevelBadge from '../ui/LevelBadge';
import PriorityBadge from '../ui/PriorityBadge';
import StatusBadge from '../ui/StatusBadge';

interface QuestionItemProps {
  question: Question;
  viewMode?: 'list' | 'grid';
}

const nextStatusMap: Record<QuestionStatus, QuestionStatus> = {
  'not-started': 'in-progress',
  'in-progress': 'completed',
  completed: 'not-started',
};

const statusToastLabel: Record<QuestionStatus, string> = {
  'not-started': 'Reset to Not Started',
  'in-progress': 'Marked In Progress',
  completed: 'Marked Completed',
};

const QuestionItem: React.FC<QuestionItemProps> = ({ question, viewMode = 'list' }) => {
  const dispatch = useAppDispatch();
  const sectionColor = getSectionColor(question.section);
  const hasNotes = question.notes.trim().length > 0;

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    dispatch(toggleBookmark({ id: question.id }));
    toast.success(
      question.bookmarked
        ? `Removed ${question.id} from bookmarks`
        : `Bookmarked ${question.id}`
    );
  };

  const handleCycleStatus = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const prev = question.status;
    const next = nextStatusMap[prev];
    dispatch(updateQuestionStatus({ id: question.id, status: next }));
    if (prev !== 'completed' && next === 'completed') {
      dispatch(recordCompletion({ delta: 1 }));
    } else if (prev === 'completed' && next !== 'completed') {
      dispatch(recordCompletion({ delta: -1 }));
    }
    toast.success(`${question.id}: ${statusToastLabel[next]}`);
  };

  if (viewMode === 'grid') {
    return (
      <Link
        to={`/question/${question.id}`}
        className="group surface-card overflow-hidden hover:border-[#c25934] dark:hover:border-[#de734e] transition flex flex-col justify-between"
      >
        <div>
          <div className="h-1 w-full" style={{ backgroundColor: sectionColor }} />
          <div className="p-4">
            <div className="flex items-center justify-between gap-2 mb-2.5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-xs font-mono font-semibold text-stone-400 dark:text-stone-500">
                  {question.id}
                </span>
                <span
                  className="text-[11px] font-medium px-2 py-0.5 rounded-md truncate"
                  style={{
                    backgroundColor: `${sectionColor}18`,
                    color: sectionColor,
                  }}
                >
                  {question.section}
                </span>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                <button
                  type="button"
                  onClick={handleCycleStatus}
                  className={`p-1.5 rounded-lg border text-xs transition ${
                    question.status === 'completed'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-700 dark:bg-emerald-950/70 dark:border-emerald-800 dark:text-emerald-400'
                      : question.status === 'in-progress'
                      ? 'bg-amber-50 border-amber-200 text-amber-700 dark:bg-amber-950/70 dark:border-amber-800 dark:text-amber-400'
                      : 'bg-[#f7f5f0] border-[#e4dfd5] text-stone-400 hover:text-stone-700 dark:bg-[#141311] dark:border-[#2e2b27] dark:hover:text-stone-200'
                  }`}
                  title="Cycle status (Not Started → In Progress → Completed)"
                  aria-label={`Cycle status for ${question.id}`}
                >
                  <FaCheck className="w-3 h-3" />
                </button>
                <button
                  type="button"
                  onClick={handleBookmark}
                  className="p-1.5 rounded-lg text-stone-400 hover:text-amber-500 hover:bg-[#f1ede4] dark:hover:bg-[#24211e] transition"
                  aria-label={question.bookmarked ? 'Remove bookmark' : 'Add bookmark'}
                >
                  {question.bookmarked ? (
                    <FaBookmark className="w-3.5 h-3.5 text-amber-500" />
                  ) : (
                    <FaRegBookmark className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </div>

            <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#c25934] dark:group-hover:text-[#de734e] transition line-clamp-2 mb-3">
              {question.question}
            </h3>

            <div className="flex flex-wrap items-center gap-1.5">
              <StatusBadge status={question.status} />
              <LevelBadge level={question.level} />
              <PriorityBadge priority={question.priority} />
            </div>
          </div>
        </div>

        <div className="px-4 py-2.5 bg-[#f7f5f0] dark:bg-[#161513] border-t border-[#e4dfd5] dark:border-[#2e2b27] flex items-center justify-between text-xs text-stone-500 dark:text-stone-400">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 font-mono">
              <FaClock className="w-3 h-3" />
              {question.estMinutes}m
            </span>
            {hasNotes && (
              <span className="flex items-center gap-1 text-[#c25934] dark:text-[#de734e]">
                <FaStickyNote className="w-3 h-3" />
                Notes
              </span>
            )}
          </div>
          <span className="text-[#c25934] dark:text-[#de734e] font-semibold group-hover:translate-x-0.5 transition">
            Inspect →
          </span>
        </div>
      </Link>
    );
  }

  return (
    <Link
      to={`/question/${question.id}`}
      className="group surface-card hover:border-[#c25934] dark:hover:border-[#de734e] transition block"
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 p-4">
        <div className="flex items-center justify-between sm:justify-start gap-2.5 sm:w-24 flex-shrink-0">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handleCycleStatus}
              className={`w-6 h-6 rounded-full border flex items-center justify-center transition flex-shrink-0 ${
                question.status === 'completed'
                  ? 'bg-emerald-600 border-emerald-600 text-white'
                  : question.status === 'in-progress'
                  ? 'bg-amber-100 border-amber-500 text-amber-800 dark:bg-amber-950 dark:border-amber-500 dark:text-amber-300'
                  : 'border-stone-300 dark:border-stone-600 text-transparent hover:border-[#c25934]'
              }`}
              title="Click to cycle status"
              aria-label={`Toggle status for ${question.id}`}
            >
              <FaCheck className="w-2.5 h-2.5" />
            </button>
            <span className="text-xs font-mono font-semibold text-stone-500 dark:text-stone-400 tabular-nums">
              {question.id}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:hidden">
            <StatusBadge status={question.status} />
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <span
              className="text-[11px] font-medium px-2 py-0.5 rounded-md"
              style={{
                backgroundColor: `${sectionColor}18`,
                color: sectionColor,
              }}
            >
              {question.section}
            </span>
            <span className="text-xs text-stone-400 dark:text-stone-500 font-mono">
              {question.topic} / {question.subTopic}
            </span>
          </div>

          <h3 className="text-sm sm:text-base font-semibold text-stone-900 dark:text-stone-100 group-hover:text-[#c25934] dark:group-hover:text-[#de734e] transition line-clamp-1">
            {question.question}
          </h3>

          <div className="flex flex-wrap items-center gap-2 mt-2">
            <span className="hidden sm:inline-flex">
              <StatusBadge status={question.status} />
            </span>
            <LevelBadge level={question.level} />
            <PriorityBadge priority={question.priority} />
            <span className="inline-flex items-center gap-1 text-xs font-mono text-stone-500 dark:text-stone-400">
              <FaClock className="w-3 h-3" />
              {question.estMinutes}m
            </span>
            {hasNotes && (
              <span className="inline-flex items-center gap-1 text-xs text-[#c25934] dark:text-[#de734e]">
                <FaStickyNote className="w-3 h-3" />
                Notes
              </span>
            )}
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 flex-shrink-0">
          <button
            type="button"
            onClick={handleBookmark}
            className="p-2 rounded-lg text-stone-400 hover:text-amber-500 hover:bg-[#f1ede4] dark:hover:bg-[#24211e] transition"
            title={question.bookmarked ? 'Remove bookmark' : 'Bookmark question'}
            aria-label={question.bookmarked ? 'Remove bookmark' : 'Bookmark question'}
          >
            {question.bookmarked ? (
              <FaBookmark className="w-4 h-4 text-amber-500" />
            ) : (
              <FaRegBookmark className="w-4 h-4" />
            )}
          </button>
          <div className="w-8 h-8 rounded-lg bg-[#f1ede4] dark:bg-[#24211e] text-stone-500 dark:text-stone-400 group-hover:bg-[#c25934] group-hover:text-white flex items-center justify-center transition">
            <FaChevronRight className="w-3 h-3" />
          </div>
        </div>
      </div>
    </Link>
  );
};

export default QuestionItem;
