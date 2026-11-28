import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { 
  FaArrowLeft,
  FaBookmark,
  FaRegBookmark,
  FaEdit,
  FaSave,
  FaTimes,
  FaChevronLeft,
  FaChevronRight,
  FaLink,
  FaClock,
  FaTag,
} from 'react-icons/fa';
import StatusBadge from '../Common/StatusBadge';
import PriorityBadge from '../Common/PriorityBadge';
import LevelBadge from '../Common/LevelBadge';
import LoadingSpinner from '../Common/LoadingSpinner';
import { 
  updateQuestionStatus, 
  updateQuestionNotes,
  toggleBookmark,
  selectQuestion,
  clearSelectedQuestion,
} from '../../store/slices/questionsSlice';
import { getSectionColor, getSectionIcon, getLevelLabel } from '../../utils/helpers';

const QuestionDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items, selectedQuestion, loading } = useSelector((state) => state.questions);
  const { mode } = useSelector((state) => state.theme);

  const [isEditing, setIsEditing] = useState(false);
  const [notes, setNotes] = useState('');
  const [status, setStatus] = useState('not-started');

  // Find question
  const question = items.find(q => q.id === id) || selectedQuestion;

  useEffect(() => {
    if (question) {
      setNotes(question.notes || '');
      setStatus(question.status);
      dispatch(selectQuestion(question));
    }
  }, [question, dispatch]);

  // Navigate to next/prev question
  const currentIndex = items.findIndex(q => q.id === id);
  const prevQuestion = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextQuestion = currentIndex < items.length - 1 ? items[currentIndex + 1] : null;

  const handleNavigate = (questionId) => {
    if (questionId) {
      navigate(`/question/${questionId}`);
    }
  };

  const handleStatusChange = (newStatus) => {
    setStatus(newStatus);
    dispatch(updateQuestionStatus({ id, status: newStatus }));
  };

  const handleSaveNotes = () => {
    dispatch(updateQuestionNotes({ id, notes }));
    setIsEditing(false);
  };

  const handleToggleBookmark = () => {
    dispatch(toggleBookmark({ id }));
  };

  const handleBack = () => {
    dispatch(clearSelectedQuestion());
    navigate('/questions');
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <LoadingSpinner />
      </div>
    );
  }

  if (!question) {
    return (
      <div className="text-center py-12">
        <h2 className="text-2xl font-bold dark:text-white">Question not found</h2>
        <button
          onClick={handleBack}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Go back
        </button>
      </div>
    );
  }

  const sectionColor = getSectionColor(question.section);
  const sectionIcon = getSectionIcon(question.section);

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={handleBack}
          className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          <FaArrowLeft className="w-4 h-4" />
          Back to Questions
        </button>
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleNavigate(prevQuestion?.id)}
            disabled={!prevQuestion}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-bg-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <FaChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {currentIndex + 1} / {items.length}
          </span>
          <button
            onClick={() => handleNavigate(nextQuestion?.id)}
            disabled={!nextQuestion}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-bg-300 disabled:opacity-50 disabled:cursor-not-allowed transition"
          >
            <FaChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-2xl">{sectionIcon}</span>
                <span 
                  className="text-xs font-medium px-2 py-0.5 rounded-full"
                  style={{ backgroundColor: sectionColor + '20', color: sectionColor }}
                >
                  {question.section}
                </span>
                <span className="text-xs text-gray-400 dark:text-gray-500">
                  {question.id}
                </span>
              </div>
              <h1 className="text-2xl font-bold dark:text-white">
                {question.question}
              </h1>
              <div className="flex flex-wrap items-center gap-3 mt-2">
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  <FaTag className="inline mr-1" />
                  {question.topic}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  <FaClock className="inline mr-1" />
                  {question.estMinutes} min
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleToggleBookmark}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-bg-300 transition"
              >
                {question.bookmarked ? (
                  <FaBookmark className="w-5 h-5 text-yellow-500" />
                ) : (
                  <FaRegBookmark className="w-5 h-5 text-gray-400" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          {/* Status and Priority */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Status:
              </span>
              <select
                value={status}
                onChange={(e) => handleStatusChange(e.target.value)}
                className="px-3 py-1 bg-gray-50 dark:bg-dark-bg-300 border border-gray-200 dark:border-gray-700 rounded-lg text-sm dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              >
                <option value="not-started">Not Started</option>
                <option value="in-progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Level:
              </span>
              <LevelBadge level={question.level} />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                Priority:
              </span>
              <PriorityBadge priority={question.priority} />
            </div>
          </div>

          {/* Answer Section */}
          {question.answer && (
            <div className="bg-gray-50 dark:bg-dark-bg-300 rounded-lg p-4">
              <h3 className="text-sm font-semibold dark:text-white mb-2">Answer</h3>
              <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                {question.answer}
              </p>
            </div>
          )}

          {/* Resources */}
          {question.resources && (
            <div className="bg-gray-50 dark:bg-dark-bg-300 rounded-lg p-4">
              <h3 className="text-sm font-semibold dark:text-white mb-2">Resources</h3>
              <a
                href={question.resources}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                <FaLink className="w-3 h-3" />
                {question.resources}
              </a>
            </div>
          )}

          {/* Notes Section */}
          <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-sm font-semibold dark:text-white">Personal Notes</h3>
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                >
                  <FaEdit className="w-3 h-3" />
                  Edit Notes
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setNotes(question.notes || '');
                      setIsEditing(false);
                    }}
                    className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 transition"
                  >
                    <FaTimes />
                  </button>
                  <button
                    onClick={handleSaveNotes}
                    className="flex items-center gap-1 text-sm text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    <FaSave className="w-3 h-3" />
                    Save
                  </button>
                </div>
              )}
            </div>
            {isEditing ? (
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Add your personal notes here..."
                className="w-full p-3 bg-gray-50 dark:bg-dark-bg-300 border border-gray-200 dark:border-gray-700 rounded-lg dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                rows={4}
              />
            ) : (
              <div className="p-3 bg-gray-50 dark:bg-dark-bg-300 rounded-lg min-h-[80px]">
                {question.notes ? (
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">
                    {question.notes}
                  </p>
                ) : (
                  <p className="text-gray-400 dark:text-gray-500 italic">
                    No notes added yet. Click "Edit Notes" to add your thoughts.
                  </p>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetail;