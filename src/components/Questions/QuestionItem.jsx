import React from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { 
    FaBookmark, 
    FaRegBookmark,
    FaClock,
    FaChevronRight,
} from 'react-icons/fa';
import StatusBadge from '../Common/StatusBadge';
import PriorityBadge from '../Common/PriorityBadge';
import LevelBadge from '../Common/LevelBadge';
import { getSectionColor, getSectionIcon } from '../../utils/helpers';
import { toggleBookmark } from '../../store/slices/questionsSlice';

const QuestionItem = ({ question, viewMode = 'list' }) => {
    const dispatch = useDispatch();
    
    // Safety check: if question is undefined or null
    if (!question) {
        return null;
    }

    const sectionColor = getSectionColor(question.section);
    const sectionIcon = getSectionIcon(question.section);

    const handleBookmark = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (question.id) {
            dispatch(toggleBookmark({ id: question.id }));
        }
    };

    if (viewMode === 'grid') {
        return (
            <Link
                to={`/question/${question.id || ''}`}
                className="group bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 hover:-translate-y-1 overflow-hidden"
            >
                <div 
                    className="h-1" 
                    style={{ backgroundColor: sectionColor }}
                ></div>
                <div className="p-4">
                    <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2">
                            <span className="text-lg">{sectionIcon}</span>
                            <span className="text-xs text-gray-500 dark:text-gray-400">
                                {question.id || 'N/A'}
                            </span>
                        </div>
                        <button
                            onClick={handleBookmark}
                            className="text-gray-400 hover:text-yellow-500 transition"
                            aria-label="Bookmark"
                        >
                            {question.bookmarked ? (
                                <FaBookmark className="w-4 h-4 text-yellow-500" />
                            ) : (
                                <FaRegBookmark className="w-4 h-4" />
                            )}
                        </button>
                    </div>

                    <h3 className="font-medium dark:text-white mb-2 line-clamp-2">
                        {question.question || 'Untitled Question'}
                    </h3>

                    <div className="flex flex-wrap items-center gap-2 mb-3">
                        <LevelBadge level={question.level} />
                        <PriorityBadge priority={question.priority} />
                        <StatusBadge status={question.status} />
                    </div>

                    <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                        <span className="flex items-center gap-1">
                            <FaClock className="w-3 h-3" />
                            {question.estMinutes || 0} min
                        </span>
                        <span className="text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition">
                            View →
                        </span>
                    </div>
                </div>
            </Link>
        );
    }

    return (
        <Link
            to={`/question/${question.id || ''}`}
            className="group bg-white dark:bg-dark-bg-200 rounded-xl shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700 transition-all duration-300 overflow-hidden"
        >
            <div className="flex flex-col md:flex-row md:items-center gap-4 p-4">
                {/* Left - Status and ID */}
                <div className="flex items-center gap-3 md:w-32 flex-shrink-0">
                    <StatusBadge status={question.status} />
                    <span className="text-xs text-gray-400 dark:text-gray-500 font-mono">
                        {question.id || 'N/A'}
                    </span>
                </div>

                {/* Middle - Content */}
                <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{sectionIcon}</span>
                        <span 
                            className="text-xs font-medium px-2 py-0.5 rounded-full"
                            style={{ backgroundColor: sectionColor + '20', color: sectionColor }}
                        >
                            {question.section || 'Uncategorized'}
                        </span>
                        <span className="text-xs text-gray-400 dark:text-gray-500">
                            {question.topic || ''}
                        </span>
                    </div>
                    <h3 className="font-medium dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-1">
                        {question.question || 'Untitled Question'}
                    </h3>
                    <div className="flex flex-wrap items-center gap-2 mt-1">
                        <LevelBadge level={question.level} />
                        <PriorityBadge priority={question.priority} />
                        <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                            <FaClock className="w-3 h-3" />
                            {question.estMinutes || 0} min
                        </span>
                    </div>
                </div>

                {/* Right - Actions */}
                <div className="flex items-center gap-2 md:ml-4 flex-shrink-0">
                    <button
                        onClick={handleBookmark}
                        className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-bg-300 transition"
                        title={question.bookmarked ? 'Remove bookmark' : 'Add bookmark'}
                        aria-label="Toggle bookmark"
                    >
                        {question.bookmarked ? (
                            <FaBookmark className="w-4 h-4 text-yellow-500" />
                        ) : (
                            <FaRegBookmark className="w-4 h-4 text-gray-400" />
                        )}
                    </button>
                    <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 flex items-center justify-center group-hover:bg-blue-600 group-hover:text-white transition">
                        <FaChevronRight className="w-4 h-4" />
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default QuestionItem;