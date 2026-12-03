import { describe, it, expect } from 'vitest';
import { filterJobs, sortJobs, salaryValue, formatPosted } from './jobs';
import { jobs } from '../data/jobs';

describe('filterJobs', () => {
  it('returns everything with no filters', () => {
    expect(filterJobs(jobs)).toHaveLength(jobs.length);
  });

  it('matches title, company, location and tags case-insensitively', () => {
    expect(filterJobs(jobs, { query: 'FIGMA' }).map((j) => j.company)).toEqual(['Figma']);
    expect(filterJobs(jobs, { query: 'chennai' }).map((j) => j.company)).toEqual(['Dribbble']);
    expect(filterJobs(jobs, { query: 'remote' })).toHaveLength(2);
  });

  it('requires every search term to match (AND)', () => {
    expect(filterJobs(jobs, { query: 'graphic apple' }).map((j) => j.id)).toEqual(['apple-graphic']);
    expect(filterJobs(jobs, { query: 'graphic   ' })).toHaveLength(2);
  });

  it('filters by job type', () => {
    const result = filterJobs(jobs, { type: 'Contract' });
    expect(result.length).toBeGreaterThan(0);
    expect(result.every((j) => j.type === 'Contract')).toBe(true);
  });

  it('filters to saved jobs only', () => {
    const saved = new Set(['figma-ux']);
    expect(filterJobs(jobs, { savedOnly: true }, saved).map((j) => j.id)).toEqual(['figma-ux']);
    expect(filterJobs(jobs, { savedOnly: true }, new Set())).toEqual([]);
  });
});

describe('salaryValue / sortJobs', () => {
  it('normalises hourly and k salaries to yearly numbers', () => {
    expect(salaryValue('$100/hr')).toBe(208000);
    expect(salaryValue('$150-220k')).toBe(150000);
    expect(salaryValue('n/a')).toBe(0);
  });

  it('sorts by newest, salary and company without mutating input', () => {
    const before = jobs.map((j) => j.id);
    expect(sortJobs(jobs, 'newest')[0].company).toBe('Apple');
    expect(sortJobs(jobs, 'salary')[0].company).toBe('Amazon');
    expect(sortJobs(jobs, 'company').map((j) => j.company)[0]).toBe('Airbnb');
    expect(jobs.map((j) => j.id)).toEqual(before);
  });

  it('falls back to newest for unknown sort keys', () => {
    expect(sortJobs(jobs, 'bogus')).toEqual(sortJobs(jobs, 'newest'));
  });
});

describe('formatPosted', () => {
  it('pluralises correctly', () => {
    expect(formatPosted(0)).toBe('Today');
    expect(formatPosted(1)).toBe('1 day ago');
    expect(formatPosted(5)).toBe('5 days ago');
    expect(formatPosted(undefined)).toBe('');
  });
});
