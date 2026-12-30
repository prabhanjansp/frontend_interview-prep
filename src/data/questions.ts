import type {
  Question,
  QuestionLevel,
  QuestionPriority,
  QuestionSeed,
  QuestionStatus,
  SectionName,
  SectionOption,
  SelectOption,
  StudyWeek,
} from '../types';
import { javascriptQuestions } from './sections/javascript';
import { platformFoundationsQuestions } from './sections/platformFoundations';
import { reactAndStateQuestions } from './sections/reactAndState';
import { systemAndCodingQuestions } from './sections/systemAndCoding';

const questionSeeds: QuestionSeed[] = [
  ...javascriptQuestions,
  ...reactAndStateQuestions,
  ...platformFoundationsQuestions,
  ...systemAndCodingQuestions,
];

export const questionsData: Question[] = questionSeeds.map((seed) => ({
  ...seed,
  status: 'not-started',
  notes: '',
  resources: seed.resources ?? '',
  bookmarked: false,
}));

export const sections: SectionOption[] = [
  { id: 'all', name: 'All Sections', shortName: 'All', color: '#C25934' },
  { id: 'JavaScript Core', name: 'JavaScript Core', shortName: 'JS Core', color: '#2563EB' },
  { id: 'JavaScript Advanced', name: 'JavaScript Advanced', shortName: 'JS Adv', color: '#0284C7' },
  { id: 'React Basics', name: 'React Basics', shortName: 'React', color: '#C25934' },
  { id: 'React Advanced', name: 'React Advanced', shortName: 'React Adv', color: '#B91C1C' },
  { id: 'Performance', name: 'Performance', shortName: 'Perf', color: '#15803D' },
  { id: 'State Management', name: 'State Management', shortName: 'State', color: '#0F766E' },
  { id: 'Browser & DOM', name: 'Browser & DOM', shortName: 'Browser', color: '#0E7490' },
  { id: 'CSS & Styling', name: 'CSS & Styling', shortName: 'CSS', color: '#B45309' },
  { id: 'TypeScript', name: 'TypeScript', shortName: 'TS', color: '#1D4ED8' },
  { id: 'Testing', name: 'Testing', shortName: 'Testing', color: '#047857' },
  { id: 'Build Tools', name: 'Build Tools', shortName: 'Tooling', color: '#475569' },
  { id: 'System Design', name: 'System Design', shortName: 'Sys Design', color: '#9A3412' },
  { id: 'Coding Challenges', name: 'Coding Challenges', shortName: 'Coding', color: '#BE123C' },
  { id: 'Security', name: 'Security', shortName: 'Security', color: '#78350F' },
  { id: 'Architecture', name: 'Architecture', shortName: 'Arch', color: '#334155' },
  { id: 'Real-World Scenarios', name: 'Real-World Scenarios', shortName: 'Scenarios', color: '#0D9488' },
];

export const sectionNames: SectionName[] = sections
  .filter((s): s is SectionOption & { id: SectionName } => s.id !== 'all')
  .map((s) => s.id);

export const levels: SelectOption<'all' | QuestionLevel>[] = [
  { id: 'all', label: 'Any Level' },
  { id: 'beginner', label: 'Beginner' },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced', label: 'Advanced' },
  { id: 'all-levels', label: 'Cross-Level' },
];

export const priorities: SelectOption<'all' | QuestionPriority>[] = [
  { id: 'all', label: 'Any Priority' },
  { id: 'high', label: 'High' },
  { id: 'medium', label: 'Medium' },
  { id: 'low', label: 'Low' },
];

export const statuses: SelectOption<'all' | QuestionStatus>[] = [
  { id: 'all', label: 'Any Status' },
  { id: 'not-started', label: 'Not Started' },
  { id: 'in-progress', label: 'In Progress' },
  { id: 'completed', label: 'Completed' },
];

export const studyPlanData: StudyWeek[] = [
  {
    week: 1,
    title: 'JavaScript Core Foundations',
    summary: 'Master execution context, scoping, hoisting, prototypes, collections, and coercion.',
    sections: ['JavaScript Core'],
    topics: [
      'Execution Context, Call Stack & Event Loop',
      'Scope Chain, Hoisting & TDZ',
      'this binding, call/apply/bind & Closures',
      'Prototypal Inheritance & ES6+ Collections',
    ],
    dailyHours: 1.5,
    totalHours: 10.5,
  },
  {
    week: 2,
    title: 'Async JS, Algorithms & Polyfills',
    summary: 'Deep dive into Promises, microtasks, concurrency races, and classic JS coding patterns.',
    sections: ['JavaScript Advanced', 'Coding Challenges'],
    topics: [
      'Promises, Async/Await & Combinators',
      'Microtask vs Macrotask Priority & Cancellation',
      'Debounce, Throttle, Memoize & Curry Polyfills',
      'LRU Cache, Sliding Window & Array Challenges',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 3,
    title: 'React Fundamentals & Hooks',
    summary: 'Solidify rendering, reconciliation, hooks mechanics, forms, routing, and boundaries.',
    sections: ['React Basics'],
    topics: [
      'JSX, Virtual DOM & Reconciliation Keys',
      'useState, useEffect Cleanup & Custom Hooks',
      'Memoization (memo, useMemo, useCallback)',
      'Portals, Error Boundaries & Suspense',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 4,
    title: 'Advanced React & TypeScript',
    summary: 'Level up on Fiber concurrency, RSC/SSR hydration, and strict TypeScript mastery.',
    sections: ['React Advanced', 'TypeScript'],
    topics: [
      'Concurrent Transitions, RSC & Streaming SSR',
      'Control Props, Compound Components & Context Tuning',
      'Generics, Discriminated Unions & Type Narrowing',
      'Typing React Hooks, Events & Strict tsconfig',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 5,
    title: 'Browser Internals & Modern CSS',
    summary: 'Understand browser rendering, storage, CORS, layout systems, and zero-CLS styling.',
    sections: ['Browser & DOM', 'CSS & Styling'],
    topics: [
      'DOM/CSSOM Render Tree & Observers',
      'CORS, Caching (ETag/Cache-Control) & WebSockets/SSE',
      'Flexbox, Grid, Stacking Context & Container Queries',
      'A11y, Focus Management & CLS Prevention',
    ],
    dailyHours: 1.5,
    totalHours: 10.5,
  },
  {
    week: 6,
    title: 'Performance & State Architecture',
    summary: 'Optimize Core Web Vitals, bundle size, client/server state, and optimistic UI.',
    sections: ['Performance', 'State Management'],
    topics: [
      'Code Splitting, Tree Shaking & List Virtualization',
      'Core Web Vitals (LCP, CLS, INP) & Profiling',
      'Redux Toolkit, Selectors & Middleware',
      'Server vs Client State (React Query / SWR)',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
  {
    week: 7,
    title: 'Testing, Security & Build Tooling',
    summary: 'Harden apps against XSS/CSRF, write resilient tests, and understand modern bundlers.',
    sections: ['Testing', 'Security', 'Build Tools'],
    topics: [
      'Testing Trophy, RTL Queries & MSW Integration',
      'Playwright E2E & Accessibility Testing',
      'XSS, CSRF, Secure Token Storage & JWTs',
      'Vite vs Webpack, ESM/CJS, Source Maps & CI/CD',
    ],
    dailyHours: 1.5,
    totalHours: 10.5,
  },
  {
    week: 8,
    title: 'System Design, Architecture & Scenarios',
    summary: 'Synthesize UI system design, scalable architecture patterns, and real-world machine coding.',
    sections: ['System Design', 'Architecture', 'Real-World Scenarios'],
    topics: [
      'Design Collaborative Editor, Chat, Autocomplete & Feeds',
      'Micro-frontends, Feature Modules & Design Systems',
      'Machine Coding: Modal, Tabs, Cart & Nested Comments',
      'Behavioral Stories & End-to-End Architecture Walkthroughs',
    ],
    dailyHours: 2,
    totalHours: 14,
  },
];
