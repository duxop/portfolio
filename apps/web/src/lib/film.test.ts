import { describe, expect, it } from 'vitest';
import { chapterAt, clamp01 } from './film';

describe('chapterAt', () => {
  const starts = [0, 0.2, 0.5];
  it('finds the chapter for a progress, including exact starts and the ends', () => {
    expect(chapterAt(starts, 0)).toBe(0);
    expect(chapterAt(starts, 0.199)).toBe(1);
    expect(chapterAt(starts, 0.3)).toBe(1);
    expect(chapterAt(starts, 1)).toBe(2);
  });
  it('clamps progress to 0..1', () => {
    expect(clamp01(-2)).toBe(0);
    expect(clamp01(3)).toBe(1);
  });
});
