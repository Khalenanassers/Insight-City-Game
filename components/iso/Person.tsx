import React from 'react';

// A flat, outlined person: clear head, hair, shirt, trousers and shoes, and a pose.
// Style note: docs/reference/README.md. Feet at (0, 0), about 67 units tall at scale 1.

const INK = '#0B1030';

export interface PersonLook {
  shirt: string;
  pants?: string;
  skin?: string;
  hair?: string;
  shoes?: string;
  pose?: 'stand' | 'walk' | 'point';
}

interface PersonProps extends PersonLook {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
}

const Person: React.FC<PersonProps> = ({
  shirt, pants = '#3A3F9E', skin = '#F5D0C5', hair = '#2A1B5E', shoes = '#22D3EE', pose = 'stand',
  x = 0, y = 0, scale = 1, flip = false,
}) => {
  const line = { stroke: INK, strokeWidth: 1.4, strokeLinejoin: 'round' as const };
  const s = pose === 'walk' ? 8 : 0; // how far apart the feet are
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="2" rx="15" ry="5" fill={INK} opacity={0.45} />
      <path d={`M-7 -24 L${-7 - s / 2} -3 L${-1 - s / 2} -3 L0 -24 Z`} fill={pants} {...line} />
      <path d={`M7 -24 L${7 + s / 2} -3 L${1 + s / 2} -3 L0 -24 Z`} fill={pants} {...line} />
      <ellipse cx={-4 - s / 2} cy="-2" rx="5.5" ry="2.8" fill={shoes} {...line} />
      <ellipse cx={4 + s / 2} cy="-2" rx="5.5" ry="2.8" fill={shoes} {...line} />
      {/* far arm, behind the body */}
      <path d="M-10 -46 L-15 -30 L-11 -29 L-8 -42 Z" fill={shirt} {...line} />
      <circle cx="-13" cy="-28" r="2.6" fill={skin} {...line} />
      <path d="M-10 -46 Q-10 -50 -6 -50 L6 -50 Q10 -50 10 -46 L9 -24 L-9 -24 Z" fill={shirt} {...line} />
      {/* near arm: hangs down, or points at something */}
      {pose === 'point' ? (
        <>
          <path d="M9 -47 L24 -57 L22 -61 L7 -51 Z" fill={shirt} {...line} />
          <circle cx="25" cy="-59" r="2.6" fill={skin} {...line} />
        </>
      ) : (
        <>
          <path d="M10 -46 L15 -30 L11 -29 L8 -42 Z" fill={shirt} {...line} />
          <circle cx="13" cy="-28" r="2.6" fill={skin} {...line} />
        </>
      )}
      <circle cx="0" cy="-58" r="8.7" fill={skin} {...line} />
      <path d="M-8.7 -58 A8.7 8.7 0 0 1 8.7 -58 Q4 -64 -2 -62 Q-6 -61 -8.7 -58 Z" fill={hair} {...line} />
      <circle cx="-3" cy="-57" r="0.9" fill={INK} />
      <circle cx="3" cy="-57" r="0.9" fill={INK} />
    </g>
  );
};

export default React.memo(Person);
