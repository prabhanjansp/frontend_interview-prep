import { describe, expect, it } from 'vitest';
import { questionsData, sectionNames, sections, studyPlanData } from './questions';

describe('questions dataset integrity', () => {
  it('contains 262 unique questions across all 16 tracks', () => {
    expect(questionsData.length).toBe(262);
    expect(sectionNames.length).toBe(16);

    const uniqueIds = new Set(questionsData.map((q) => q.id));
    expect(uniqueIds.size).toBe(questionsData.length);

    const populatedSections = new Set(questionsData.map((q) => q.section));
    expect(populatedSections.size).toBe(16);
  });

  it('has non-empty explanations and keyPoints for every question', () => {
    for (const q of questionsData) {
      expect(q.question.trim().length).toBeGreaterThan(0);
      expect(q.answer.trim().length).toBeGreaterThan(0);
      expect(q.keyPoints.length).toBeGreaterThan(0);
      expect(q.estMinutes).toBeGreaterThan(0);
    }
  });

  it('maps every study plan week to valid existing section names', () => {
    const validNames = new Set(sectionNames);
    expect(studyPlanData).toHaveLength(8);
    for (const week of studyPlanData) {
      expect(week.sections.length).toBeGreaterThan(0);
      for (const sec of week.sections) {
        expect(validNames.has(sec)).toBe(true);
      }
    }
    expect(sections.filter((s) => s.id !== 'all')).toHaveLength(16);
  });
});
