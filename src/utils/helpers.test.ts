import { describe, expect, it } from 'vitest';
import type { Question } from '../types';
import {
  calculateProgress,
  filterQuestions,
  formatMinutes,
  groupBySection,
  sortQuestions,
} from './helpers';

const sampleQuestions: Question[] = [
  {
    id: '1.10',
    section: 'JavaScript Core',
    question: 'Function declarations vs expressions',
    level: 'beginner',
    topic: 'Functions',
    subTopic: 'Declaration',
    estMinutes: 10,
    priority: 'medium',
    status: 'completed',
    notes: '',
    resources: '',
    answer: 'Hoisting differences.',
    keyPoints: ['Declarations hoist body'],
    bookmarked: false,
  },
  {
    id: '1.2',
    section: 'JavaScript Core',
    question: 'Execution Context & Call Stack',
    level: 'intermediate',
    topic: 'Execution Model',
    subTopic: 'Call Stack',
    estMinutes: 25,
    priority: 'high',
    status: 'not-started',
    notes: '',
    resources: '',
    answer: 'LIFO call stack frames.',
    keyPoints: ['LIFO execution'],
    bookmarked: true,
  },
  {
    id: '10.1',
    section: 'Testing',
    question: 'Testing Trophy vs Testing Pyramid',
    level: 'advanced',
    topic: 'Strategy',
    subTopic: 'Architecture',
    estMinutes: 15,
    priority: 'low',
    status: 'in-progress',
    notes: '',
    resources: '',
    answer: 'Integration focus.',
    keyPoints: ['Confidence per test'],
    bookmarked: false,
  },
];

describe('helpers', () => {
  it('filters by section, level, priority, status, bookmark, and search', () => {
    expect(filterQuestions(sampleQuestions, { section: 'Testing' })).toHaveLength(1);
    expect(filterQuestions(sampleQuestions, { level: 'beginner' })).toHaveLength(1);
    expect(filterQuestions(sampleQuestions, { priority: 'high' })).toHaveLength(1);
    expect(filterQuestions(sampleQuestions, { status: 'in-progress' })).toHaveLength(1);
    expect(filterQuestions(sampleQuestions, { bookmarkedOnly: true })).toHaveLength(1);
    expect(filterQuestions(sampleQuestions, { search: 'call stack' })).toHaveLength(1);
    expect(filterQuestions(sampleQuestions, { search: '10.1' })).toHaveLength(1);
  });

  it('sorts question IDs naturally (1.2 before 1.10 before 10.1)', () => {
    const sorted = sortQuestions(sampleQuestions, 'id', 'asc');
    expect(sorted.map((q) => q.id)).toEqual(['1.2', '1.10', '10.1']);

    const desc = sortQuestions(sampleQuestions, 'id', 'desc');
    expect(desc.map((q) => q.id)).toEqual(['10.1', '1.10', '1.2']);
  });

  it('sorts by priority rank (high -> medium -> low) and level rank', () => {
    const byPriority = sortQuestions(sampleQuestions, 'priority', 'asc');
    expect(byPriority.map((q) => q.priority)).toEqual(['high', 'medium', 'low']);

    const byLevel = sortQuestions(sampleQuestions, 'level', 'asc');
    expect(byLevel.map((q) => q.level)).toEqual(['beginner', 'intermediate', 'advanced']);
  });

  it('formats minutes and calculates safe percentages', () => {
    expect(calculateProgress(0, 0)).toBe(0);
    expect(calculateProgress(3, 10)).toBe(30);
    expect(formatMinutes(0)).toBe('0m');
    expect(formatMinutes(45)).toBe('45m');
    expect(formatMinutes(90)).toBe('1h 30m');
    expect(formatMinutes(120)).toBe('2h');
  });

  it('groups questions by section', () => {
    const grouped = groupBySection(sampleQuestions);
    expect(grouped['JavaScript Core']).toHaveLength(2);
    expect(grouped['Testing']).toHaveLength(1);
  });
});
