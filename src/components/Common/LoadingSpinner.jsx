import React from 'react';

const LoadingSpinner = ({ size = 'md', color = 'blue' }) => {
  const sizes = {
    sm: 'w-6 h-6',
    md: 'w-10 h-10',
    lg: 'w-16 h-16',
  };

  const colors = {
    blue: 'border-blue-500 dark:border-blue-400',
    white: 'border-white',
    gray: 'border-gray-400 dark:border-gray-500',
    primary: 'border-primary',
    muted: 'border-muted',
  };

  return (
    <div className="flex justify-center items-center">
      <div 
        className={`${sizes[size]} border-4 ${colors[color]} border-t-transparent rounded-full animate-spin`}
        role="status"
        aria-label="Loading"
      >
        <span className="sr-only">Loading...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;