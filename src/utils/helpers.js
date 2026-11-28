/**
 * Format a date string
 */
export const formatDate = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

/**
 * Format a date with time
 */
export const formatDateTime = (date) => {
  if (!date) return 'N/A';
  return new Date(date).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

/**
 * Truncate text with ellipsis
 */
export const truncateText = (text, maxLength = 100) => {
  if (!text) return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

/**
 * Capitalize first letter of string
 */
export const capitalize = (str) => {
  if (!str) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Get color based on section
 */
export const getSectionColor = (section) => {
  const colors = {
    'JavaScript Core': '#4472C4',
    'JavaScript Advanced': '#2E75B6',
    'React Basics': '#ED7D31',
    'React Advanced': '#E74C3C',
    'Performance': '#70AD47',
    'State Management': '#7030A0',
    'System Design': '#C55A11',
    'Coding Challenges': '#C00000',
    'Security': '#8B4513',
    'Architecture': '#4B0082',
    'Real-World Scenarios': '#008080',
    'Browser & DOM': '#00B0F0',
    'CSS & Styling': '#FFC000',
    'TypeScript': '#2E75B6',
    'Testing': '#A5A5A5',
    'Build Tools': '#5B9BD5',
  };
  return colors[section] || '#6B7280';
};

/**
 * Get section icon
 */
export const getSectionIcon = (section) => {
  const icons = {
    'JavaScript Core': '📘',
    'JavaScript Advanced': '📙',
    'React Basics': '⚛️',
    'React Advanced': '🔥',
    'Performance': '⚡',
    'State Management': '🗃️',
    'System Design': '🏗️',
    'Coding Challenges': '💻',
    'Security': '🔒',
    'Architecture': '🏛️',
    'Real-World Scenarios': '🌍',
    'Browser & DOM': '🌐',
    'CSS & Styling': '🎨',
    'TypeScript': '📝',
    'Testing': '🧪',
    'Build Tools': '🔧',
  };
  return icons[section] || '📄';
};

/**
 * Get level badge class
 */
export const getLevelBadgeClass = (level) => {
  const classes = {
    'beginner': 'badge-beginner',
    'intermediate': 'badge-intermediate',
    'advanced': 'badge-advanced',
    'all-levels': 'badge-not-started',
  };
  return classes[level] || 'badge-not-started';
};

/**
 * Get level label
 */
export const getLevelLabel = (level) => {
  const labels = {
    'beginner': 'Beginner',
    'intermediate': 'Intermediate',
    'advanced': 'Advanced',
    'all-levels': 'All Levels',
  };
  return labels[level] || 'Unknown';
};

/**
 * Get priority badge class
 */
export const getPriorityBadgeClass = (priority) => {
  const classes = {
    'high': 'badge-high',
    'medium': 'badge-medium',
    'low': 'badge-low',
  };
  return classes[priority] || 'badge-not-started';
};

/**
 * Get priority label
 */
export const getPriorityLabel = (priority) => {
  const labels = {
    'high': 'High',
    'medium': 'Medium',
    'low': 'Low',
  };
  return labels[priority] || 'Unknown';
};

/**
 * Get status badge class
 */
export const getStatusBadgeClass = (status) => {
  const classes = {
    'completed': 'badge-completed',
    'in-progress': 'badge-in-progress',
    'not-started': 'badge-not-started',
  };
  return classes[status] || 'badge-not-started';
};

/**
 * Get status label
 */
export const getStatusLabel = (status) => {
  const labels = {
    'completed': 'Completed',
    'in-progress': 'In Progress',
    'not-started': 'Not Started',
  };
  return labels[status] || 'Unknown';
};

/**
 * Calculate progress percentage
 */
export const calculateProgress = (completed, total) => {
  if (total === 0) return 0;
  return Math.round((completed / total) * 100);
};

/**
 * Group questions by section
 */
export const groupBySection = (questions) => {
  if (!questions || !Array.isArray(questions)) return {};
  return questions.reduce((acc, question) => {
    if (!question) return acc;
    const section = question.section || 'Uncategorized';
    if (!acc[section]) {
      acc[section] = [];
    }
    acc[section].push(question);
    return acc;
  }, {});
};

/**
 * Group questions by level
 */
export const groupByLevel = (questions) => {
  if (!questions || !Array.isArray(questions)) return {};
  return questions.reduce((acc, question) => {
    if (!question) return acc;
    const level = question.level || 'unknown';
    if (!acc[level]) {
      acc[level] = [];
    }
    acc[level].push(question);
    return acc;
  }, {});
};

/**
 * Group questions by priority
 */
export const groupByPriority = (questions) => {
  if (!questions || !Array.isArray(questions)) return {};
  return questions.reduce((acc, question) => {
    if (!question) return acc;
    const priority = question.priority || 'medium';
    if (!acc[priority]) {
      acc[priority] = [];
    }
    acc[priority].push(question);
    return acc;
  }, {});
};

/**
 * Group questions by status
 */
export const groupByStatus = (questions) => {
  if (!questions || !Array.isArray(questions)) return {};
  return questions.reduce((acc, question) => {
    if (!question) return acc;
    const status = question.status || 'not-started';
    if (!acc[status]) {
      acc[status] = [];
    }
    acc[status].push(question);
    return acc;
  }, {});
};

/**
 * Get unique values from array
 */
export const getUniqueValues = (array, key) => {
  if (!Array.isArray(array)) return [];
  const values = array.map(item => item && item[key]).filter(Boolean);
  return [...new Set(values)];
};

// /**
//  * Sort questions by various criteria
//  */
// export const sortQuestions = (questions, sortBy, sortOrder = 'asc') => {
//   if (!Array.isArray(questions)) return [];

//   const sorted = [...questions].filter(q => q !== null && q !== undefined);

//   sorted.sort((a, b) => {
//     let aVal = a[sortBy];
//     let bVal = b[sortBy];

//     // Handle different types
//     if (typeof aVal === 'string') {
//       aVal = aVal.toLowerCase();
//       bVal = bVal.toLowerCase();
//     }

//     if (sortOrder === 'asc') {
//       return aVal > bVal ? 1 : -1;
//     } else {
//       return aVal < bVal ? 1 : -1;
//     }
//   });

//   return sorted;
// };

/**
 * Filter questions based on criteria - FIXED
 */
export const filterQuestions = (questions, filters) => {
    // Early return if no questions
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
        return [];
    }

    // Filter out null/undefined questions
    const validQuestions = questions.filter(q => q !== null && q !== undefined);

    if (validQuestions.length === 0) {
        return [];
    }

    // Check if any filters are active
    const hasActiveFilters = filters && (
        (filters.section && filters.section !== 'all') ||
        (filters.level && filters.level !== 'all') ||
        (filters.priority && filters.priority !== 'all') ||
        (filters.status && filters.status !== 'all') ||
        (filters.search && filters.search.trim() !== '')
    );

    // If no active filters, return all valid questions
    if (!hasActiveFilters) {
        return validQuestions;
    }

    return validQuestions.filter(question => {
        // Safety check: if question is invalid, skip it
        if (!question || typeof question !== 'object') {
            return false;
        }

        // Section filter
        if (filters.section && filters.section !== 'all') {
            const questionSection = (question.section || '').toString();
            if (questionSection !== filters.section) return false;
        }
        
        // Level filter - case insensitive
        if (filters.level && filters.level !== 'all') {
            const questionLevel = (question.level || '').toString().toLowerCase();
            const filterLevel = filters.level.toString().toLowerCase();
            if (questionLevel !== filterLevel) return false;
        }
        
        // Priority filter - case insensitive
        if (filters.priority && filters.priority !== 'all') {
            const questionPriority = (question.priority || '').toString().toLowerCase();
            const filterPriority = filters.priority.toString().toLowerCase();
            if (questionPriority !== filterPriority) return false;
        }
        
        // Status filter - case insensitive
        if (filters.status && filters.status !== 'all') {
            const questionStatus = (question.status || '').toString().toLowerCase();
            const filterStatus = filters.status.toString().toLowerCase();
            if (questionStatus !== filterStatus) return false;
        }
        
        // Search filter
        if (filters.search && filters.search.trim() !== '') {
            const searchTerm = filters.search.toString().toLowerCase().trim();
            
            const questionText = (question.question || '').toString().toLowerCase();
            const topic = (question.topic || '').toString().toLowerCase();
            const subTopic = (question.subTopic || '').toString().toLowerCase();
            const section = (question.section || '').toString().toLowerCase();
            
            return questionText.includes(searchTerm) || 
                   topic.includes(searchTerm) || 
                   subTopic.includes(searchTerm) ||
                   section.includes(searchTerm);
        }
        
        return true;
    });
};

/**
 * Sort questions - FIXED
 */
export const sortQuestions = (questions, sortBy = 'id', sortOrder = 'asc') => {
    if (!questions || !Array.isArray(questions) || questions.length === 0) {
        return [];
    }
    
    const sorted = [...questions].filter(q => q !== null && q !== undefined);
    
    if (sorted.length === 0) {
        return [];
    }
    
    sorted.sort((a, b) => {
        let aVal = a[sortBy] !== undefined ? a[sortBy] : '';
        let bVal = b[sortBy] !== undefined ? b[sortBy] : '';
        
        if (typeof aVal === 'string') {
            aVal = aVal.toLowerCase();
            bVal = bVal.toLowerCase();
        }
        
        if (typeof aVal === 'number' && typeof bVal === 'number') {
            return sortOrder === 'asc' ? aVal - bVal : bVal - aVal;
        }
        
        if (sortOrder === 'asc') {
            return aVal > bVal ? 1 : -1;
        } else {
            return aVal < bVal ? 1 : -1;
        }
    });
    
    return sorted;
};

/**
 * Debounce function
 */
export const debounce = (func, delay = 500) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

/**
 * Throttle function
 */
export const throttle = (func, limit = 1000) => {
  let inThrottle;
  return (...args) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => inThrottle = false, limit);
    }
  };
};

/**
 * Get time remaining string
 */
export const getTimeRemaining = (minutes) => {
  if (!minutes || minutes <= 0) return '0 min';
  if (minutes < 60) {
    return `${minutes} min`;
  }
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  return remainingMinutes > 0 ? `${hours}h ${remainingMinutes}m` : `${hours}h`;
};

/**
 * Get total estimated time for questions
 */
export const getTotalEstimatedTime = (questions) => {
  if (!Array.isArray(questions)) return 0;
  return questions.reduce((total, q) => total + (q?.estMinutes || 0), 0);
};

/**
 * Generate random ID
 */
export const generateId = () => {
  return Math.random().toString(36).substring(2, 9);
};

/**
 * Check if object is empty
 */
export const isEmpty = (obj) => {
  if (!obj) return true;
  return Object.keys(obj).length === 0;
};

/**
 * Deep clone object
 */
export const deepClone = (obj) => {
  if (!obj) return null;
  try {
    return JSON.parse(JSON.stringify(obj));
  } catch (error) {
    console.error('Error cloning object:', error);
    return null;
  }
};

/**
 * Get reading time
 */
export const getReadingTime = (text) => {
  if (!text) return '1 min read';
  const wordsPerMinute = 200;
  const words = text.split(/\s+/).length;
  const minutes = Math.ceil(words / wordsPerMinute);
  return `${minutes} min read`;
};

/**
 * Extract tags from text
 */
export const extractTags = (text) => {
  if (!text) return [];
  const hashtagRegex = /#\w+/g;
  const matches = text.match(hashtagRegex);
  return matches ? matches.map(tag => tag.slice(1)) : [];
};

/**
 * Convert array to comma separated string
 */
export const arrayToCommaString = (array) => {
  if (!Array.isArray(array)) return '';
  return array.join(', ');
};

/**
 * Convert comma string to array
 */
export const commaStringToArray = (str) => {
  if (!str) return [];
  return str.split(',').map(item => item.trim()).filter(Boolean);
};

/**
 * Get initials from name
 */
export const getInitials = (name) => {
  if (!name) return '';
  return name
    .split(' ')
    .map(word => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
};

/**
 * Random color generator
 */
export const getRandomColor = () => {
  const colors = [
    '#4472C4', '#ED7D31', '#70AD47', '#7030A0', '#E74C3C',
    '#2E75B6', '#C55A11', '#C00000', '#8B4513', '#008080',
    '#00B0F0', '#FFC000', '#A5A5A5', '#5B9BD5', '#4B0082'
  ];
  return colors[Math.floor(Math.random() * colors.length)];
};

/**
 * Check if dark mode is enabled
 */
export const isDarkMode = () => {
  return document.documentElement.classList.contains('dark');
};

/**
 * Toggle body scroll
 */
export const toggleBodyScroll = (disable) => {
  if (disable) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = 'auto';
  }
};

/**
 * Copy to clipboard
 */
export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy:', error);
    return false;
  }
};

/**
 * Download JSON as file
 */
export const downloadJSON = (data, filename = 'data.json') => {
  try {
    const json = JSON.stringify(data, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  } catch (error) {
    console.error('Error downloading JSON:', error);
  }
};

/**
 * Parse query parameters
 */
export const parseQueryParams = (search) => {
  if (!search) return {};
  const params = new URLSearchParams(search);
  const result = {};
  for (const [key, value] of params) {
    result[key] = value;
  }
  return result;
};

/**
 * Build query string
 */
export const buildQueryString = (params) => {
  if (!params) return '';
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== '') {
      searchParams.append(key, value);
    }
  });
  return searchParams.toString();
};
