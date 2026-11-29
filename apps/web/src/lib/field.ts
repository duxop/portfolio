/** The four worlds (ADR 0015, ADR 0021). The field takes the world of the page it is under. */
export type World = 'home' | 'crusher' | 'clinic' | 'shelf';

/** The world a path belongs to. The project slugs start with their world's name. */
export function worldOf(path: string): World {
  if (path.startsWith('/work/crusher')) return 'crusher';
  if (path.startsWith('/work/clinic')) return 'clinic';
  if (path.startsWith('/work/shelf')) return 'shelf';
  return 'home';
}

/**
 * Each world's field (ADR 0019): its page background (the theme's --background in globals.css),
 * then a warm, a cool and a third glow. The glows stay dark enough, or in the clinic pale enough,
 * that the theme's text passes 4.5:1 over any mix of them (field.test.ts).
 */
export const palettes: Record<World, readonly [string, string, string, string]> = {
  home: ['#0a0c11', '#3d3218', '#26306e', '#3a2a55'],
  crusher: ['#15120f', '#4a1f08', '#3a2816', '#33261e'],
  clinic: ['#f6f8f7', '#dcfaf2', '#e9f3fe', '#e4fbe0'],
  shelf: ['#f5f1e8', '#f6e7c8', '#e3ece6', '#f1e2d6'],
};

/** A `#rrggbb` colour as three 0..1 channels. */
export function rgb(hex: string): [number, number, number] {
  return [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as [number, number, number];
}

/** The field as a CSS gradient: before the first frame, and where WebGL is missing. */
export function fieldFallback(world: World): string {
  const [base, warm, cool] = palettes[world];
  return `radial-gradient(55% 70% at 75% 70%, ${warm}, transparent), radial-gradient(55% 70% at 22% 25%, ${cool}, transparent), ${base}`;
}
