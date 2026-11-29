/** Clamps a number to 0..1. */
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

/** The chapter playing at progress `p`, given each chapter's start (ascending, first is 0). */
export function chapterAt(starts: readonly number[], p: number): number {
  let i = 0;
  // The small tolerance lets a jump to a chapter's exact start land inside that chapter.
  while (i + 1 < starts.length && p >= starts[i + 1]! - 0.001) i++;
  return i;
}
