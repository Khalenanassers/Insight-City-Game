import React from 'react';
import { project, pts, mix, rand } from './iso';
import type { Pt } from './iso';

export interface IsoBlockProps {
  x: number;       // tile position
  y: number;
  w: number;       // size in tiles along x
  d: number;       // size in tiles along y
  h: number;       // height in px
  z?: number;      // base elevation in px
  base: string;    // body colour "#rrggbb"
  glow?: string;   // window and rim colour, for accent buildings
  seed?: number;   // makes the window pattern differ per block
  windows?: boolean;
  roof?: boolean;  // rooftop detail by seed: an antenna, a water tank or a fan box
}

const WINDOW_LIT_CHANCE = 0.62;
const FLICKER_CHANCE = 0.08;

/**
 * One isometric box with four tones: lightest top, mid left face, dark right face, glowing windows.
 * Pure SVG, no images.
 */
const IsoBlock: React.FC<IsoBlockProps> = ({ x, y, w, d, h, z = 0, base, glow, seed = 1, windows = true, roof = false }) => {
  const top = mix(base, '#ffffff', 0.3);
  const left = base;
  const right = mix(base, '#0B1030', 0.45);
  const edge = 'rgba(196,181,253,0.28)';

  const topFace = pts([project(x, y, z + h), project(x + w, y, z + h), project(x + w, y + d, z + h), project(x, y + d, z + h)]);
  const rightFace = pts([project(x + w, y, z), project(x + w, y + d, z), project(x + w, y + d, z + h), project(x + w, y, z + h)]);
  const leftFace = pts([project(x + w, y + d, z), project(x, y + d, z), project(x, y + d, z + h), project(x + w, y + d, z + h)]);

  const lights: React.ReactNode[] = [];
  if (windows && h >= 22) {
    const lit = glow ?? '#A5B4FC';
    const rows = Math.floor((h - 8) / 9);
    const cellH = (h - 8) / rows;
    // a = 0..1 along the face, b = px above the block base
    const faces: { len: number; opacity: number; at: (a: number, b: number) => Pt }[] = [
      { len: d, opacity: 0.7, at: (a, b) => project(x + w, y + a * d, z + b) },   // right face
      { len: w, opacity: 0.95, at: (a, b) => project(x + a * w, y + d, z + b) },  // left face
    ];
    faces.forEach((face, fi) => {
      const cols = Math.max(1, Math.round(face.len * 2));
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const r = rand(seed * 131 + fi * 17 + i * 7 + j * 3);
          if (r > WINDOW_LIT_CHANCE) continue;
          const a0 = (i + 0.2) / cols;
          const a1 = (i + 0.8) / cols;
          const b0 = 4 + (j + 0.25) * cellH;
          const b1 = 4 + (j + 0.7) * cellH;
          lights.push(
            <polygon
              key={`${fi}-${i}-${j}`}
              points={pts([face.at(a0, b0), face.at(a1, b0), face.at(a1, b1), face.at(a0, b1)])}
              fill={lit}
              fillOpacity={face.opacity}
              className={r < FLICKER_CHANCE ? 'iso-win-flicker' : undefined}
              style={r < FLICKER_CHANCE ? { animationDelay: `${(r * 100).toFixed(1)}s` } : undefined}
            />
          );
        }
      }
    });
  }

  // Rooftop details sit on the top face centre. Painter's order already puts nearer towers in front.
  let rooftop: React.ReactNode = null;
  if (roof && h >= 50) {
    const [rx, ry] = project(x + w / 2, y + d / 2, z + h);
    const ink = '#0B1030';
    const kind = seed % 4;
    if (kind === 0) {
      rooftop = (
        <g>
          <line x1={rx} y1={ry} x2={rx} y2={ry - 20} stroke={ink} strokeWidth={2.4} />
          <circle cx={rx} cy={ry - 21} r={2.6} fill="#FB7185" className="holo-pulse" />
        </g>
      );
    } else if (kind === 1) {
      rooftop = (
        <g stroke={ink} strokeWidth={1.2} strokeLinejoin="round">
          <rect x={rx - 6} y={ry - 13} width={12} height={13} fill={mix(base, '#ffffff', 0.45)} />
          <ellipse cx={rx} cy={ry - 13} rx={6} ry={2.6} fill={mix(base, '#ffffff', 0.6)} />
        </g>
      );
    } else if (kind === 2) {
      rooftop = (
        <g stroke={ink} strokeWidth={1.2} strokeLinejoin="round">
          <rect x={rx - 9} y={ry - 9} width={18} height={9} rx={1.5} fill={mix(base, '#0B1030', 0.3)} />
          <circle cx={rx - 4} cy={ry - 4.5} r={3} fill="#22D3EE" fillOpacity={0.8} />
          <circle cx={rx + 4} cy={ry - 4.5} r={3} fill="#22D3EE" fillOpacity={0.8} />
        </g>
      );
    }
  }

  return (
    <g>
      <polygon points={rightFace} fill={right} stroke={edge} strokeWidth={0.6} />
      <polygon points={leftFace} fill={left} stroke={edge} strokeWidth={0.6} />
      <polygon points={topFace} fill={top} stroke={glow ?? edge} strokeWidth={glow ? 1.4 : 0.6} strokeOpacity={glow ? 0.9 : 1} />
      {lights}
      {rooftop}
    </g>
  );
};

export default React.memo(IsoBlock);
