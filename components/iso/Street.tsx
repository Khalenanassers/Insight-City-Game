import React from 'react';
import Person from './Person';
import type { PersonLook } from './Person';
import { project } from './iso';

// Street level of the city backdrop: a tiled floor, lamps, palms, a drone and a few people.
// Props sit to the sides (x < 330 or x > 670) so the platform and plaza in the middle stay clear.
// Style note: docs/reference/README.md.

const INK = '#0B1030';

/** Isometric floor grid, clipped to the ground by the caller. */
export const FloorGrid: React.FC<{ ox: number; oy: number }> = ({ ox, oy }) => {
  const lines: React.ReactNode[] = [];
  for (let i = -30; i <= 30; i += 2) {
    const [ax, ay] = project(i, -40);
    const [bx, by] = project(i, 40);
    const [cx, cy] = project(-40, i);
    const [dx, dy] = project(40, i);
    lines.push(<line key={`x${i}`} x1={ax} y1={ay} x2={bx} y2={by} />, <line key={`y${i}`} x1={cx} y1={cy} x2={dx} y2={dy} />);
  }
  return <g transform={`translate(${ox} ${oy})`} stroke="#8B5CF6" strokeOpacity={0.16} strokeWidth={1}>{lines}</g>;
};

export const Lamp: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 72 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="2" rx="38" ry="11" fill="#22D3EE" opacity={0.1} />
    <line x1="0" y1="0" x2="0" y2={-h} stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <line x1="0" y1="0" x2="0" y2={-h} stroke="#6D5FD0" strokeWidth={2.4} strokeLinecap="round" />
    <circle cx="0" cy={-h} r="22" fill="url(#ab-glow)" />
    <circle cx="0" cy={-h} r="4" fill="#E8ECFF" stroke={INK} strokeWidth={1.2} />
  </g>
);

const LEAF = 'M0 0 Q18 -16 46 -6 Q22 -2 0 0 Z';
export const Palm: React.FC<{ x: number; y: number; h?: number }> = ({ x, y, h = 78 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx="0" cy="2" rx="14" ry="5" fill={INK} opacity={0.45} />
    <line x1="0" y1="0" x2="0" y2={-h} stroke={INK} strokeWidth={8} />
    <line x1="0" y1="0" x2="0" y2={-h} stroke="#8B5CF6" strokeWidth={3.4} strokeDasharray="6 6" />
    <g transform={`translate(0 ${-h})`}>
      {[-25, 15, 55, 150, 195].map((a, i) => (
        <path key={a} d={LEAF} transform={`rotate(${a})`} fill={i % 2 ? '#22D3EE' : '#C4B5FD'} stroke={INK} strokeWidth={1.4} strokeLinejoin="round" />
      ))}
    </g>
  </g>
);

export const Drone: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`} className="iso-float">
    <line x1="-26" y1="0" x2="26" y2="0" stroke={INK} strokeWidth={4} />
    {[-26, 26].map(dx => <ellipse key={dx} cx={dx} cy="-5" rx="17" ry="5" fill="none" stroke="#C4B5FD" strokeWidth={1.4} />)}
    <rect x="-9" y="-6" width="18" height="12" rx="5" fill="#8B5CF6" stroke={INK} strokeWidth={1.4} />
    <circle cx="0" cy="0" r="2.6" fill="#22D3EE" />
  </g>
);

const PEOPLE: (PersonLook & { x: number; y: number; scale: number; flip?: boolean })[] = [
  { x: 70, y: 540, scale: 0.95, shirt: '#F472B6', pants: '#4B3F9E', hair: '#2A1B5E', pose: 'walk' },
  { x: 150, y: 470, scale: 0.8, shirt: '#FBBF24', pants: '#323C94', skin: '#D9A07F', hair: '#1B1440', pose: 'stand' },
  { x: 245, y: 520, scale: 0.9, shirt: '#34D399', pants: '#3A3F9E', hair: '#E8ECFF', pose: 'point', flip: true },
  { x: 735, y: 505, scale: 0.88, shirt: '#60A5FA', pants: '#4B3F9E', skin: '#B97F5C', hair: '#2A1B5E', pose: 'walk', flip: true },
  { x: 835, y: 460, scale: 0.78, shirt: '#C084FC', pants: '#323C94', hair: '#FB7185', pose: 'stand' },
  { x: 920, y: 545, scale: 0.98, shirt: '#FB923C', pants: '#3A3F9E', skin: '#8D5A3C', hair: '#1B1440', pose: 'walk' },
  { x: 290, y: 440, scale: 0.72, shirt: '#22D3EE', pants: '#4B3F9E', hair: '#2A1B5E', pose: 'stand' },
];

const Street: React.FC = () => (
  <g>
    <Palm x={235} y={420} />
    <Palm x={770} y={432} />
    <Lamp x={110} y={420} />
    <Lamp x={900} y={425} />
    <Drone x={190} y={225} />
    {PEOPLE.map((p, i) => <Person key={i} {...p} />)}
  </g>
);

export default React.memo(Street);
