export type QuestionLevel = 'beginner' | 'intermediate' | 'advanced' | 'all-levels';

export type QuestionPriority = 'high' | 'medium' | 'low';

export type QuestionStatus = 'not-started' | 'in-progress' | 'completed';

export type SectionName =
  | 'JavaScript Core'
  | 'JavaScript Advanced'
  | 'React Basics'
  | 'React Advanced'
  | 'Performance'
  | 'State Management'
  | 'Browser & DOM'
  | 'CSS & Styling'
  | 'TypeScript'
  | 'Testing'
  | 'Build Tools'
  | 'System Design'
  | 'Coding Challenges'
  | 'Security'
  | 'Architecture'
  | 'Real-World Scenarios';

export interface QuestionSeed {
  id: string;
  section: SectionName;
  question: string;
  level: QuestionLevel;
  topic: string;
  subTopic: string;
  estMinutes: number;
  priority: QuestionPriority;
  answer: string;
  keyPoints: string[];
  resources?: string;
}

export interface Question extends QuestionSeed {
  status: QuestionStatus;
  notes: string;
  resources: string;
  bookmarked: boolean;
  updatedAt?: string;
}

export interface UserQuestionProgress {
  status: QuestionStatus;
  notes: string;
  bookmarked: boolean;
  updatedAt?: string;
}

export type UserProgressMap = Record<string, UserQuestionProgress>;

export type SortField = 'id' | 'priority' | 'status' | 'estMinutes' | 'level';
export type SortOrder = 'asc' | 'desc';

export interface FilterState {
  section: 'all' | SectionName;
  level: 'all' | QuestionLevel;
  priority: 'all' | QuestionPriority;
  status: 'all' | QuestionStatus;
  bookmarkedOnly: boolean;
  search: string;
  sortBy: SortField;
  sortOrder: SortOrder;
}

export interface ProgressStats {
  total: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  bookmarked: number;
  totalMinutes: number;
  completedMinutes: number;
}

export interface ProgressState {
  stats: ProgressStats;
  dailyGoal: number;
  completedToday: number;
  streak: number;
  lastStudyDate: string | null;
  lastActiveDate: string | null;
}

export type ThemeMode = 'light' | 'dark';

export interface ThemeState {
  mode: ThemeMode;
}

export interface SectionOption {
  id: 'all' | SectionName;
  name: string;
  color: string;
  shortName: string;
}

export interface SelectOption<T extends string = string> {
  id: T;
  label: string;
}

export interface StudyWeek {
  week: number;
  title: string;
  summary: string;
  sections: SectionName[];
  topics: string[];
  dailyHours: number;
  totalHours: number;
}
