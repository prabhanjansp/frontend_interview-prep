import { sections } from '../data/questions';
import type {
  FilterState,
  Question,
  QuestionLevel,
  QuestionPriority,
  QuestionStatus,
  SectionName,
  SortField,
  SortOrder,
} from '../types';

const sectionColorMap: Record<string, string> = Object.fromEntries(
  sections.filter((s) => s.id !== 'all').map((s) => [s.id, s.color])
);

const sectionShortMap: Record<string, string> = Object.fromEntries(
  sections.filter((s) => s.id !== 'all').map((s) => [s.id, s.shortName])
);

export const getSectionColor = (section: string): string => {
  return sectionColorMap[section] ?? '#C25934';
};

export const getSectionShortName = (section: string): string => {
  return sectionShortMap[section] ?? section;
};

export const getLevelLabel = (level: QuestionLevel | string): string => {
  const labels: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
    'all-levels': 'Cross-Level',
  };
  return labels[level] ?? 'General';
};

export const getPriorityLabel = (priority: QuestionPriority | string): string => {
  const labels: Record<string, string> = {
    high: 'High',
    medium: 'Medium',
    low: 'Low',
  };
  return labels[priority] ?? 'Medium';
};

export const getStatusLabel = (status: QuestionStatus | string): string => {
  const labels: Record<string, string> = {
    completed: 'Completed',
    'in-progress': 'In Progress',
    'not-started': 'Not Started',
  };
  return labels[status] ?? 'Not Started';
};

export const calculateProgress = (completed: number, total: number): number => {
  if (total <= 0) return 0;
  return Math.round((completed / total) * 100);
};

export const groupBySection = (
  questions: Question[]
): Partial<Record<SectionName, Question[]>> => {
  return questions.reduce<Partial<Record<SectionName, Question[]>>>((acc, question) => {
    const list = acc[question.section] ?? [];
    list.push(question);
    acc[question.section] = list;
    return acc;
  }, {});
};

export const filterQuestions = (
  questions: Question[],
  filters: Partial<FilterState>
): Question[] => {
  if (!questions.length) return [];

  const searchTerm = (filters.search ?? '').trim().toLowerCase();

  return questions.filter((question) => {
    if (filters.section && filters.section !== 'all' && question.section !== filters.section) {
      return false;
    }

    if (filters.level && filters.level !== 'all' && question.level !== filters.level) {
      return false;
    }

    if (filters.priority && filters.priority !== 'all' && question.priority !== filters.priority) {
      return false;
    }

    if (filters.status && filters.status !== 'all' && question.status !== filters.status) {
      return false;
    }

    if (filters.bookmarkedOnly && !question.bookmarked) {
      return false;
    }

    if (searchTerm) {
      const haystack = [
        question.id,
        question.question,
        question.topic,
        question.subTopic,
        question.section,
      ]
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(searchTerm)) {
        return false;
      }
    }

    return true;
  });
};

const parseQuestionId = (id: string): [number, number] => {
  const [majorStr, minorStr] = id.split('.');
  const major = Number.parseInt(majorStr ?? '0', 10);
  const minor = Number.parseInt(minorStr ?? '0', 10);
  return [Number.isNaN(major) ? 0 : major, Number.isNaN(minor) ? 0 : minor];
};

const priorityRank: Record<QuestionPriority, number> = {
  high: 0,
  medium: 1,
  low: 2,
};

const levelRank: Record<QuestionLevel, number> = {
  beginner: 0,
  intermediate: 1,
  advanced: 2,
  'all-levels': 3,
};

const statusRank: Record<QuestionStatus, number> = {
  'not-started': 0,
  'in-progress': 1,
  completed: 2,
};

export const sortQuestions = (
  questions: Question[],
  sortBy: SortField = 'id',
  sortOrder: SortOrder = 'asc'
): Question[] => {
  const factor = sortOrder === 'asc' ? 1 : -1;

  return [...questions].sort((a, b) => {
    let comparison = 0;

    switch (sortBy) {
      case 'id': {
        const [aMaj, aMin] = parseQuestionId(a.id);
        const [bMaj, bMin] = parseQuestionId(b.id);
        comparison = aMaj !== bMaj ? aMaj - bMaj : aMin - bMin;
        break;
      }
      case 'priority': {
        comparison = priorityRank[a.priority] - priorityRank[b.priority];
        break;
      }
      case 'level': {
        comparison = levelRank[a.level] - levelRank[b.level];
        break;
      }
      case 'status': {
        comparison = statusRank[a.status] - statusRank[b.status];
        break;
      }
      case 'estMinutes': {
        comparison = a.estMinutes - b.estMinutes;
        break;
      }
    }

    if (comparison === 0) {
      const [aMaj, aMin] = parseQuestionId(a.id);
      const [bMaj, bMin] = parseQuestionId(b.id);
      return aMaj !== bMaj ? aMaj - bMaj : aMin - bMin;
    }

    return comparison * factor;
  });
};

export const formatMinutes = (minutes: number): string => {
  if (!minutes || minutes <= 0) return '0m';
  if (minutes < 60) return `${minutes}m`;
  const hours = Math.floor(minutes / 60);
  const rem = minutes % 60;
  return rem > 0 ? `${hours}h ${rem}m` : `${hours}h`;
};

export const getTotalEstimatedTime = (questions: Question[]): number => {
  return questions.reduce((total, q) => total + q.estMinutes, 0);
};

export const formatDateTime = (isoDate?: string): string => {
  if (!isoDate) return 'Recently';
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) return 'Recently';
  return date.toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const downloadJSON = (data: unknown, filename = 'frontend-prep-progress.json'): void => {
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
};
