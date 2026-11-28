import React from 'react';

const PriorityBadge = ({ priority }) => {
  const labels = {
    'high': 'High',
    'medium': 'Medium',
    'low': 'Low',
  };

  const getPriorityStyles = (priority) => {
    const styles = {
      'high': {
        bg: 'bg-red-100 dark:bg-red-900/30',
        text: 'text-red-700 dark:text-red-400',
      },
      'medium': {
        bg: 'bg-yellow-100 dark:bg-yellow-900/30',
        text: 'text-yellow-700 dark:text-yellow-400',
      },
      'low': {
        bg: 'bg-green-100 dark:bg-green-900/30',
        text: 'text-green-700 dark:text-green-400',
      },
    };
    return styles[priority] || styles['medium'];
  };

  const style = getPriorityStyles(priority);

  return (
    <span className={`badge ${style.bg} ${style.text}`}>
      {labels[priority] || 'Medium'}
    </span>
  );
};

export default PriorityBadge;