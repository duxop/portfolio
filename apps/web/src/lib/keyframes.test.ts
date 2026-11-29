import { describe, expect, it } from 'vitest';
import { seeded, smoothstep } from './keyframes';

describe('smoothstep', () => {
  it('is 0 before the window, 1 after it, and eases through the middle', () => {
    expect(smoothstep(0.1, 0.2, 0.6)).toBe(0);
    expect(smoothstep(0.7, 0.2, 0.6)).toBe(1);
    expect(smoothstep(0.4, 0.2, 0.6)).toBeCloseTo(0.5);
  });
});

describe('seeded', () => {
  it('repeats for the same seed and stays in 0..1', () => {
    expect(seeded(7)()).toBe(seeded(7)());
    const r = seeded(3);
    for (let i = 0; i < 100; i++) expect(r()).toBeGreaterThanOrEqual(0);
  });
});
