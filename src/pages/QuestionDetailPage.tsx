import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  FaArrowLeft,
  FaBookmark,
  FaCheckCircle,
  FaChevronLeft,
  FaChevronRight,
  FaClock,
  FaEdit,
  FaExternalLinkAlt,
  FaEye,
  FaEyeSlash,
  FaLightbulb,
  FaPause,
  FaPlay,
  FaRedo,
  FaRegBookmark,
  FaSave,
  FaTag,
  FaTimes,
} from 'react-icons/fa';
import { useNavigate, useParams } from 'react-router-dom';
import LevelBadge from '../components/ui/LevelBadge';
import PriorityBadge from '../components/ui/PriorityBadge';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { recordCompletion } from '../store/slices/progressSlice';
import {
  clearSelectedQuestion,
  selectQuestion,
  toggleBookmark,
  updateQuestionNotes,
  updateQuestionStatus,
} from '../store/slices/questionsSlice';
import type { QuestionStatus } from '../types';
import { filterQuestions, getSectionColor, sortQuestions } from '../utils/helpers';

const statusOptions: { value: QuestionStatus; label: string }[] = [
  { value: 'not-started', label: 'Not Started' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'completed', label: 'Completed' },
];

const formatTimer = (seconds: number): string => {
  const abs = Math.abs(seconds);
  const mins = Math.floor(abs / 60);
  const secs = abs % 60;
  const formatted = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  return seconds < 0 ? `-${formatted}` : formatted;
};

const QuestionDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const { items } = useAppSelector((state) => state.questions);
  const filters = useAppSelector((state) => state.filters);

  const orderedList = useMemo(() => {
    const filtered = filterQuestions(items, filters);
    const list = filtered.some((q) => q.id === id) ? filtered : items;
    return sortQuestions(list, filters.sortBy, filters.sortOrder);
  }, [items, filters, id]);

  const question = useMemo(() => items.find((q) => q.id === id), [items, id]);
  const currentIndex = useMemo(
    () => orderedList.findIndex((q) => q.id === id),
    [orderedList, id]
  );

  const prevQuestion = currentIndex > 0 ? orderedList[currentIndex - 1] : null;
  const nextQuestion =
    currentIndex >= 0 && currentIndex < orderedList.length - 1
      ? orderedList[currentIndex + 1]
      : null;

  const [isEditingNotes, setIsEditingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState('');
  const [answerVisible, setAnswerVisible] = useState(false);

  const [secondsLeft, setSecondsLeft] = useState(0);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (question) {
      setNotesDraft(question.notes);
      setIsEditingNotes(false);
      setAnswerVisible(false);
      setTimerRunning(false);
      setSecondsLeft(question.estMinutes * 60);
      dispatch(selectQuestion(question.id));
    }
  }, [question?.id, dispatch]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!timerRunning) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerRunning]);

  const handleStatusChange = useCallback(
    (nextStatus: QuestionStatus) => {
      if (!question || question.status === nextStatus) return;
      const prevStatus = question.status;
      dispatch(updateQuestionStatus({ id: question.id, status: nextStatus }));
      if (prevStatus !== 'completed' && nextStatus === 'completed') {
        dispatch(recordCompletion({ delta: 1 }));
      } else if (prevStatus === 'completed' && nextStatus !== 'completed') {
        dispatch(recordCompletion({ delta: -1 }));
      }
      const label = statusOptions.find((o) => o.value === nextStatus)?.label ?? nextStatus;
      toast.success(`Status updated: ${label}`);
    },
    [question, dispatch]
  );

  const handleToggleBookmark = useCallback(() => {
    if (!question) return;
    dispatch(toggleBookmark({ id: question.id }));
    toast.success(question.bookmarked ? 'Bookmark removed' : 'Question bookmarked');
  }, [question, dispatch]);

  const handleSaveNotes = () => {
    if (!question) return;
    dispatch(updateQuestionNotes({ id: question.id, notes: notesDraft }));
    setIsEditingNotes(false);
    toast.success('Personal notes saved');
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if (isTyping) return;

      if (event.key === 'ArrowLeft' && prevQuestion) {
        event.preventDefault();
        navigate(`/question/${prevQuestion.id}`);
      } else if (event.key === 'ArrowRight' && nextQuestion) {
        event.preventDefault();
        navigate(`/question/${nextQuestion.id}`);
      } else if (event.key.toLowerCase() === 'r') {
        event.preventDefault();
        setAnswerVisible((v) => !v);
      } else if (event.key.toLowerCase() === 'b') {
        event.preventDefault();
        handleToggleBookmark();
      } else if (event.key === '1') {
        handleStatusChange('not-started');
      } else if (event.key === '2') {
        handleStatusChange('in-progress');
      } else if (event.key === '3') {
        handleStatusChange('completed');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [prevQuestion, nextQuestion, navigate, handleToggleBookmark, handleStatusChange]);

  const handleBack = () => {
    dispatch(clearSelectedQuestion());
    navigate(-1);
  };

  if (!question) {
    return (
      <div className="surface-card p-10 text-center space-y-4">
        <h2 className="text-xl font-bold text-stone-900 dark:text-stone-100">
          Artifact not found
        </h2>
        <p className="text-sm text-stone-500 dark:text-stone-400">
          No question matches ID &ldquo;{id}&rdquo;.
        </p>
        <button
          type="button"
          onClick={() => navigate('/questions')}
          className="px-4 py-2 rounded-xl text-sm font-semibold bg-[#c25934] text-white hover:bg-[#a84826] transition"
        >
          Back to Question Bank
        </button>
      </div>
    );
  }

  const sectionColor = getSectionColor(question.section);

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-stone-600 dark:text-stone-300 hover:text-[#c25934] dark:hover:text-[#de734e] transition"
        >
          <FaArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => prevQuestion && navigate(`/question/${prevQuestion.id}`)}
            disabled={!prevQuestion}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-200 hover:bg-[#f1ede4] dark:hover:bg-[#24211e] disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            <FaChevronLeft className="w-3 h-3" />
            Prev
          </button>
          <span className="text-xs font-mono text-stone-500 dark:text-stone-400 tabular-nums px-1.5">
            {currentIndex + 1} / {orderedList.length}
          </span>
          <button
            type="button"
            onClick={() => nextQuestion && navigate(`/question/${nextQuestion.id}`)}
            disabled={!nextQuestion}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-200 hover:bg-[#f1ede4] dark:hover:bg-[#24211e] disabled:opacity-40 disabled:cursor-not-allowed transition"
          >
            Next
            <FaChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>

      {/* Main Artifact Sheet */}
      <div className="surface-card overflow-hidden">
        {/* Artifact Chrome Header */}
        <div className="artifact-header px-5 py-2.5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span
              className="w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: sectionColor }}
            />
            <span className="text-xs font-mono font-semibold text-stone-700 dark:text-stone-200">
              artifact://question-{question.id}
            </span>
          </div>
          <span className="text-[11px] font-mono text-stone-500 dark:text-stone-400">
            {question.topic} / {question.subTopic}
          </span>
        </div>

        {/* Question Header */}
        <div className="p-5 sm:p-7 border-b border-[#e4dfd5] dark:border-[#2e2b27]">
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="text-xs font-semibold px-2.5 py-0.5 rounded-md"
                  style={{
                    backgroundColor: `${sectionColor}18`,
                    color: sectionColor,
                  }}
                >
                  {question.section}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-mono text-stone-500 dark:text-stone-400">
                  <FaTag className="w-3 h-3" />
                  {question.topic}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-bold text-stone-900 dark:text-stone-100 leading-snug">
                {question.question}
              </h1>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <LevelBadge level={question.level} />
                <PriorityBadge priority={question.priority} />
                <span className="inline-flex items-center gap-1 text-xs font-mono text-stone-500 dark:text-stone-400">
                  <FaClock className="w-3 h-3" />
                  Est. {question.estMinutes} min
                </span>
              </div>
            </div>

            <button
              type="button"
              onClick={handleToggleBookmark}
              className="p-2.5 rounded-xl bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] hover:border-amber-500 transition flex-shrink-0"
              title="Bookmark (B)"
              aria-label={question.bookmarked ? 'Remove bookmark' : 'Add bookmark'}
            >
              {question.bookmarked ? (
                <FaBookmark className="w-4 h-4 text-amber-500" />
              ) : (
                <FaRegBookmark className="w-4 h-4 text-stone-400" />
              )}
            </button>
          </div>

          {/* Interactive Status Pills + Study Timer */}
          <div className="mt-6 pt-5 border-t border-[#efeae0] dark:border-[#262320] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-stone-500 dark:text-stone-400 mr-1">
                Status:
              </span>
              <div className="inline-flex flex-wrap bg-[#f1ede4] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl p-1 gap-1">
                {statusOptions.map((option) => {
                  const active = question.status === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => handleStatusChange(option.value)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                        active
                          ? option.value === 'completed'
                            ? 'bg-emerald-700 text-white shadow-xs'
                            : option.value === 'in-progress'
                            ? 'bg-amber-600 text-white shadow-xs'
                            : 'bg-white dark:bg-[#24211e] text-stone-900 dark:text-stone-100 shadow-xs'
                          : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Study Timer */}
            <div className="inline-flex items-center gap-2 self-start lg:self-auto px-3 py-1.5 rounded-xl bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27]">
              <span className="text-xs text-stone-500 dark:text-stone-400">Practice Timer</span>
              <span
                className={`font-mono text-sm font-bold tabular-nums px-1.5 ${
                  secondsLeft < 0
                    ? 'text-rose-600 dark:text-rose-400'
                    : 'text-stone-900 dark:text-stone-100'
                }`}
              >
                {formatTimer(secondsLeft)}
              </span>
              <button
                type="button"
                onClick={() => setTimerRunning((r) => !r)}
                className="p-1.5 rounded-lg bg-[#c25934] hover:bg-[#a84826] text-white transition"
                aria-label={timerRunning ? 'Pause timer' : 'Start timer'}
              >
                {timerRunning ? <FaPause className="w-3 h-3" /> : <FaPlay className="w-3 h-3" />}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTimerRunning(false);
                  setSecondsLeft(question.estMinutes * 60);
                }}
                className="p-1.5 rounded-lg text-stone-500 hover:text-stone-900 dark:hover:text-white hover:bg-[#e7e1d5] dark:hover:bg-[#24211e] transition"
                aria-label="Reset timer"
                title="Reset timer"
              >
                <FaRedo className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* Interactive Self-Quiz Answer Reveal */}
          <div className="rounded-xl border border-[#e4dfd5] dark:border-[#2e2b27] overflow-hidden">
            <div className="artifact-header px-4 py-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <FaLightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                <span className="text-xs font-mono font-semibold text-stone-800 dark:text-stone-200">
                  self-quiz-guide.md
                </span>
              </div>

              <button
                type="button"
                onClick={() => setAnswerVisible((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white dark:bg-[#1b1917] border border-[#e4dfd5] dark:border-[#2e2b27] text-stone-700 dark:text-stone-200 hover:border-[#c25934] transition"
              >
                {answerVisible ? (
                  <>
                    <FaEyeSlash className="w-3.5 h-3.5" />
                    Hide Answer
                  </>
                ) : (
                  <>
                    <FaEye className="w-3.5 h-3.5" />
                    Reveal Answer
                  </>
                )}
                <kbd className="kbd-key ml-1 hidden sm:inline-flex">R</kbd>
              </button>
            </div>

            {answerVisible ? (
              <div className="p-4 sm:p-5 space-y-4 bg-white dark:bg-[#161513] animate-fade-in">
                <div>
                  <h3 className="text-xs font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-1.5">
                    Core Explanation
                  </h3>
                  <p className="text-sm sm:text-base text-stone-700 dark:text-stone-200 leading-relaxed">
                    {question.answer}
                  </p>
                </div>

                {question.keyPoints.length > 0 && (
                  <div>
                    <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-stone-400 dark:text-stone-500 mb-2">
                      Key Interview Points
                    </h4>
                    <ul className="space-y-1.5">
                      {question.keyPoints.map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2 text-sm text-stone-700 dark:text-stone-300"
                        >
                          <FaCheckCircle className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 mt-1 flex-shrink-0" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {question.resources && (
                  <div className="pt-2 border-t border-[#efeae0] dark:border-[#262320]">
                    <a
                      href={question.resources}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline"
                    >
                      Reference Documentation
                      <FaExternalLinkAlt className="w-3 h-3" />
                    </a>
                  </div>
                )}
              </div>
            ) : (
              <div className="p-5 text-center text-sm text-stone-500 dark:text-stone-400 bg-white dark:bg-[#161513]">
                Explain this concept aloud or sketch your implementation first, then click{' '}
                <strong className="text-stone-800 dark:text-stone-200">Reveal Answer</strong> (or press{' '}
                <kbd className="kbd-key">R</kbd>) to verify your answer.
              </div>
            )}
          </div>

          {/* Personal Notes */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-semibold text-stone-900 dark:text-stone-100">
                Personal Notes &amp; Snippets
              </h3>

              {!isEditingNotes ? (
                <button
                  type="button"
                  onClick={() => setIsEditingNotes(true)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#c25934] dark:text-[#de734e] hover:underline"
                >
                  <FaEdit className="w-3 h-3" />
                  {question.notes ? 'Edit Notes' : 'Add Notes'}
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setNotesDraft(question.notes);
                      setIsEditingNotes(false);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-stone-600 dark:text-stone-400 hover:bg-[#f1ede4] dark:hover:bg-[#24211e] transition"
                  >
                    <FaTimes className="w-3 h-3" />
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-[#c25934] text-white hover:bg-[#a84826] transition"
                  >
                    <FaSave className="w-3 h-3" />
                    Save
                  </button>
                </div>
              )}
            </div>

            {isEditingNotes ? (
              <textarea
                value={notesDraft}
                onChange={(e) => setNotesDraft(e.target.value)}
                onKeyDown={(e) => {
                  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
                    e.preventDefault();
                    handleSaveNotes();
                  }
                }}
                placeholder="Write your mental model, code snippets, or follow-up questions... (Cmd/Ctrl + Enter to save)"
                rows={5}
                autoFocus
                className="w-full p-3.5 text-sm bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] rounded-xl text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:ring-2 focus:ring-[#c25934]/30 focus:border-[#c25934] font-mono"
              />
            ) : (
              <div
                onClick={() => setIsEditingNotes(true)}
                className="p-4 rounded-xl bg-[#f7f5f0] dark:bg-[#141311] border border-[#e4dfd5] dark:border-[#2e2b27] min-h-[88px] cursor-pointer hover:border-stone-400 dark:hover:border-stone-600 transition"
              >
                {question.notes ? (
                  <p className="text-sm text-stone-700 dark:text-stone-300 whitespace-pre-wrap font-mono">
                    {question.notes}
                  </p>
                ) : (
                  <p className="text-sm text-stone-400 dark:text-stone-500 italic">
                    Click to add your own code notes, trade-offs, or interview follow-ups...
                  </p>
                )}
              </div>
            )}
          </div>

          {/* Shortcut Legend */}
          <div className="pt-3 border-t border-[#efeae0] dark:border-[#262320] hidden sm:flex flex-wrap items-center gap-4 text-xs text-stone-400 dark:text-stone-500">
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">←</kbd>
              <kbd className="kbd-key">→</kbd> Prev/Next
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">R</kbd> Reveal Answer
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">B</kbd> Bookmark
            </span>
            <span className="flex items-center gap-1.5">
              <kbd className="kbd-key">1</kbd>
              <kbd className="kbd-key">2</kbd>
              <kbd className="kbd-key">3</kbd> Set Status
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetailPage;
