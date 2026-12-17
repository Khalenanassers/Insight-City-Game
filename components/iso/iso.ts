// Isometric helpers. 2:1 dimetric projection (see docs/art-direction.md).
// World units: x and y are tiles, z is pixels. x runs right and down, y runs left and down.

export const TW = 32; // half tile width in px (a tile is 64 px wide)
export const TH = 16; // half tile height in px (a tile is 32 px tall)

export type Pt = [number, number];

export const project = (x: number, y: number, z = 0): Pt => [(x - y) * TW, (x + y) * TH - z];

export const pts = (points: Pt[]): string => points.map(p => `${p[0]},${p[1]}`).join(' ');

const toRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

/** Mix colour a toward colour b by t (0 to 1). Both are "#rrggbb". */
export const mix = (a: string, b: string, t: number): string => {
  const A = toRgb(a);
  const B = toRgb(b);
  const c = A.map((v, i) => Math.round(v + (B[i] - v) * t));
  return '#' + c.map(v => v.toString(16).padStart(2, '0')).join('');
};

/** Deterministic pseudo random number in [0, 1) from a seed. Same seed, same window pattern every render. */
export const rand = (seed: number): number => {
  const x = Math.sin(seed * 127.1) * 43758.5453;
  return x - Math.floor(x);
};
