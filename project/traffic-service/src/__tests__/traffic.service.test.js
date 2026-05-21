import { describe, expect, test } from '@jest/globals';

process.env.DB_NAME = 'test';
process.env.DB_USER = 'test';
process.env.DB_PASSWORD = 'test';
process.env.DB_HOST = 'localhost';

const { classifyTraffic } = await import('../services/trafficService.js');

describe('traffic classification', () => {
  test('classifies density levels', () => {
    expect(classifyTraffic(0)).toBe('LOW');
    expect(classifyTraffic(5)).toBe('LOW');
    expect(classifyTraffic(6)).toBe('MEDIUM');
    expect(classifyTraffic(15)).toBe('MEDIUM');
    expect(classifyTraffic(16)).toBe('HIGH');
  });
});
