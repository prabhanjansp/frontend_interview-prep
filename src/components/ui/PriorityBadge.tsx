import React from 'react';
import type { QuestionPriority } from '../../types';
import { getPriorityLabel } from '../../utils/helpers';

interface PriorityBadgeProps {
  priority: QuestionPriority;
}

const priorityStyles: Record<QuestionPriority, { badge: string; dot: string }> = {
  high: {
    badge:
      'bg-rose-50 text-rose-800 ring-1 ring-rose-700/15 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-600/30',
    dot: 'bg-rose-600 dark:bg-rose-400',
  },
  medium: {
    badge:
      'bg-amber-50 text-amber-800 ring-1 ring-amber-700/15 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-600/30',
    dot: 'bg-amber-600 dark:bg-amber-400',
  },
  low: {
    badge:
      'bg-stone-100 text-stone-700 ring-1 ring-stone-400/25 dark:bg-stone-800/80 dark:text-stone-300 dark:ring-stone-600/40',
    dot: 'bg-stone-400',
  },
};

const PriorityBadge: React.FC<PriorityBadgeProps> = ({ priority }) => {
  const style = priorityStyles[priority] ?? priorityStyles.medium;

  return (
    <span className={`badge ${style.badge}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      {getPriorityLabel(priority)}
    </span>
  );
};

export default PriorityBadge;
