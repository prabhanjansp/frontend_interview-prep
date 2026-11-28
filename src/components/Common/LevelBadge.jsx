import React from 'react';

const LevelBadge = ({ level }) => {
  const labels = {
    'beginner': 'Beginner',
    'intermediate': 'Intermediate',
    'advanced': 'Advanced',
    'all-levels': 'All Levels',
  };

  const getLevelClass = (level) => {
    const classes = {
      'beginner': 'badge-beginner',
      'intermediate': 'badge-intermediate',
      'advanced': 'badge-advanced',
      'all-levels': 'badge-not-started',
    };
    return classes[level] || 'badge-not-started';
  };

  return (
    <span className={`badge ${getLevelClass(level)}`}>
      {labels[level] || 'Beginner'}
    </span>
  );
};

export default LevelBadge;