import React from 'react';
import { FaCheckCircle, FaClock, FaRegCircle } from 'react-icons/fa';
import type { QuestionStatus } from '../../types';
import { getStatusLabel } from '../../utils/helpers';

interface StatusBadgeProps {
  status: QuestionStatus;
}

const statusConfig: Record<QuestionStatus, { classes: string; icon: React.ReactNode }> = {
  completed: {
    classes:
      'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-700/15 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-600/30',
    icon: <FaCheckCircle className="w-3 h-3" />,
  },
  'in-progress': {
    classes:
      'bg-amber-50 text-amber-800 ring-1 ring-amber-700/15 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-600/30',
    icon: <FaClock className="w-3 h-3" />,
  },
  'not-started': {
    classes:
      'bg-stone-100 text-stone-600 ring-1 ring-stone-400/25 dark:bg-stone-800/80 dark:text-stone-400 dark:ring-stone-600/40',
    icon: <FaRegCircle className="w-3 h-3" />,
  },
};

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
  const cfg = statusConfig[status] ?? statusConfig['not-started'];

  return (
    <span className={`badge ${cfg.classes}`}>
      {cfg.icon}
      {getStatusLabel(status)}
    </span>
  );
};

export default StatusBadge;
