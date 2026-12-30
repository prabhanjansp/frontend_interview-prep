import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  label?: string;
}

const sizeClasses: Record<'sm' | 'md' | 'lg', string> = {
  sm: 'w-5 h-5 border-2',
  md: 'w-8 h-8 border-[3px]',
  lg: 'w-12 h-12 border-4',
};

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  label = 'Loading',
}) => {
  return (
    <div className="flex justify-center items-center">
      <div
        className={`${sizeClasses[size]} border-[#c25934] dark:border-[#de734e] border-t-transparent rounded-full animate-spin`}
        role="status"
        aria-label={label}
      >
        <span className="sr-only">{label}...</span>
      </div>
    </div>
  );
};

export default LoadingSpinner;
