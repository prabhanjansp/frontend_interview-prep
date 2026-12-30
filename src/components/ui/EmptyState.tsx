import React from 'react';
import { FaInbox } from 'react-icons/fa';

interface EmptyStateProps {
  title?: string;
  description?: string;
  icon?: React.ReactNode;
  action?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No items found',
  description = 'Try adjusting your filters or search terms.',
  icon = <FaInbox className="w-8 h-8" />,
  action,
}) => {
  return (
    <div className="surface-card text-center py-12 px-6">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-[#f1ede4] dark:bg-[#24211e] text-stone-400 dark:text-stone-500 mb-4 border border-[#e4dfd5] dark:border-[#2e2b27]">
        {icon}
      </div>
      <h3 className="text-base font-semibold text-stone-900 dark:text-stone-100 mb-1.5">
        {title}
      </h3>
      <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
        {description}
      </p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
};

export default EmptyState;
