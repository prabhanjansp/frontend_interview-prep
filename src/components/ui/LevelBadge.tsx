import React from 'react';
import type { QuestionLevel } from '../../types';
import { getLevelLabel } from '../../utils/helpers';

interface LevelBadgeProps {
  level: QuestionLevel;
}

const levelStyles: Record<QuestionLevel, string> = {
  beginner:
    'bg-emerald-50 text-emerald-800 ring-1 ring-emerald-700/15 dark:bg-emerald-950/50 dark:text-emerald-300 dark:ring-emerald-600/30',
  intermediate:
    'bg-amber-50 text-amber-800 ring-1 ring-amber-700/15 dark:bg-amber-950/50 dark:text-amber-300 dark:ring-amber-600/30',
  advanced:
    'bg-rose-50 text-rose-800 ring-1 ring-rose-700/15 dark:bg-rose-950/50 dark:text-rose-300 dark:ring-rose-600/30',
  'all-levels':
    'bg-stone-100 text-stone-700 ring-1 ring-stone-400/25 dark:bg-stone-800/80 dark:text-stone-300 dark:ring-stone-600/40',
};

const LevelBadge: React.FC<LevelBadgeProps> = ({ level }) => {
  return (
    <span className={`badge ${levelStyles[level] ?? levelStyles['all-levels']}`}>
      {getLevelLabel(level)}
    </span>
  );
};

export default LevelBadge;
