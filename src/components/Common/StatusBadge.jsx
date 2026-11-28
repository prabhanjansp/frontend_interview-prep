import React from 'react';

const StatusBadge = ({ status }) => {
  const labels = {
    'completed': 'Completed',
    'in-progress': 'In Progress',
    'not-started': 'Not Started',
  };

  const getStatusStyles = (status) => {
    const styles = {
      'completed': {
        bg: 'bg-green-100 dark:bg-green-900/30',
        text: 'text-green-700 dark:text-green-400',
      },
      'in-progress': {
        bg: 'bg-yellow-100 dark:bg-yellow-900/30',
        text: 'text-yellow-700 dark:text-yellow-400',
      },
      'not-started': {
        bg: 'bg-gray-100 dark:bg-gray-700/30',
        text: 'text-gray-700 dark:text-gray-400',
      },
    };
    return styles[status] || styles['not-started'];
  };

  const style = getStatusStyles(status);

  return (
    <span className={`badge ${style.bg} ${style.text}`}>
      {labels[status] || 'Not Started'}
    </span>
  );
};

export default StatusBadge;