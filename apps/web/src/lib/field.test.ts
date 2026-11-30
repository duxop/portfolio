import { describe, expect, it } from 'vitest';
import { palettes, rgb, worldOf, type World } from './field';

// The text roles that sit on the field, per theme (globals.css): foreground, muted, link.
const text: Record<World, string[]> = {
  home: ['#eef0f6', '#a9b0c2', '#ffd166'],
  crusher: ['#e7e5e0', '#a39c93', '#ff6a13'],
  clinic: ['#1e1a16', '#5e574f', '#0e7c71'],
  shelf: ['#1f2420', '#5b5f58', '#2e5e4e'],
};

const lin = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const luminance = ([r, g, b]: number[]) => 0.2126 * lin(r!) + 0.7152 * lin(g!) + 0.0722 * lin(b!);
const contrast = (a: number[], b: number[]) => {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
};

// Every pixel of the field is a weighted mix of the four colours. Walk the mixes in steps of 0.1.
function* mixes(colours: number[][]) {
  const steps = 10;
  for (let a = 0; a <= steps; a++)
    for (let b = 0; a + b <= steps; b++)
      for (let c = 0; a + b + c <= steps; c++) {
        const w = [a, b, c, steps - a - b - c].map((n) => n / steps);
        yield [0, 1, 2].map((ch) => colours.reduce((sum, col, i) => sum + col[ch]! * w[i]!, 0));
      }
}

describe('the field', () => {
  it.each(Object.keys(palettes) as World[])('keeps %s text at 4.5:1 over any mix', (world) => {
    const colours = palettes[world].map(rgb);
    let worst = Infinity;
    for (const mix of mixes(colours))
      for (const t of text[world]) worst = Math.min(worst, contrast(rgb(t), mix));
    expect(worst).toBeGreaterThanOrEqual(4.5);
  });

  it('takes the world from the path', () => {
    expect(worldOf('/')).toBe('home');
    expect(worldOf('/work/crusher-erp')).toBe('crusher');
    expect(worldOf('/work/clinicxpert')).toBe('clinic');
    expect(worldOf('/work/shelfstack')).toBe('shelf');
    expect(worldOf('/nope')).toBe('home');
  });
});
