import React from 'react';
import IsoBlock from './iso/IsoBlock';
import { project, rand } from './iso/iso';
import Person from './iso/Person';
import Street, { FloorGrid } from './iso/Street';

// The city skyline behind every story scene, drawn in code: stars, a flat far skyline, a grid of
// lit isometric towers and holo labels pinned to some of them. Pure SVG, no images.
// The viewBox is 1000 x 600, cropped with "slice". Everything that matters sits in the centre
// 300 units (what a phone shows); the skyline fills the sides on wide screens.
// Scene pieces (platform, characters) go in as children, in the same coordinate space.

export const OX = 452; // iso origin, so a platform from tile 0 to 6 centres on x = 500
export const OY = 300;

const ACCENTS = ['#22D3EE', '#C4B5FD', '#60A5FA'];
const BODY = ['#2A3480', '#323C94', '#26307A', '#3A3F9E'];

interface Building { x: number; y: number; w: number; d: number; h: number; base: string; glow?: string; seed: number }

// Deterministic, so the same city draws every time.
const BUILDINGS: Building[] = (() => {
  const out: Building[] = [];
  let seed = 1;
  for (let y = -12; y <= 7; y += 2) {
    for (let x = -17; x <= 10; x += 2) {
      const base = OY + (x + y) * 16; // screen y of the block's foot
      if (base < 110 || base > 300) continue;
      // Keep the track and platform clear: towers in front of the track only on the far left
      if (y > -4 && OX + (x - y) * 32 > 330) continue;
      const r = rand(seed * 3.7);
      const h = 36 + Math.floor(r * 120);
      out.push({ x, y, w: 1.5, d: 1.5, h, base: BODY[Math.floor(rand(seed * 5.1) * BODY.length)], glow: h > 120 ? ACCENTS[seed % ACCENTS.length] : undefined, seed });
      seed++;
    }
  }
  return out.sort((a, b) => (a.x + a.y) - (b.x + b.y)); // painter's order, back to front
})();

const LABELS = ['+3.3%', 'p < 0.05', 'NaN', 'n = 1,204', 'r = 0.82'];
// Pinned to tall towers a phone crop still shows, with room above and nothing in front to hide them. Each carries a rooftop message board.
const PINNED = (() => {
  const picked: { b: Building; x: number; y: number }[] = [];
  const candidates = BUILDINGS
    .filter(b => b.h >= 60 && Math.abs(OX + project(b.x, b.y)[0] - 500) < 400 && OY + project(b.x, b.y, b.h)[1] - 50 > 30)
    .map(b => ({ b, x: OX + project(b.x + b.w / 2, b.y + b.d / 2, b.h)[0], y: OY + project(b.x + b.w / 2, b.y + b.d / 2, b.h)[1] }))
    .reverse(); // front towers first
  // Boards never overlap each other (gap of 140 across or 70 down) and stay clear of the train and platform (x 200 to 540).
  for (const c of candidates) {
    if (picked.length === LABELS.length) break;
    if ((c.x < 200 || c.x > 540) && picked.every(p => Math.abs(p.x - c.x) > 130 || Math.abs(p.y - c.y) > 60)) picked.push(c);
  }
  return picked.map(p => p.b);
})();

const STARS = Array.from({ length: 36 }, (_, i) => ({
  x: rand(i * 2 + 1) * 1000, y: rand(i * 2 + 2) * 190, r: 0.6 + rand(i * 3 + 3) * 1.2, o: 0.25 + rand(i * 5 + 4) * 0.5,
}));

const FAR = Array.from({ length: 26 }, (_, i) => ({
  x: i * 40 - 20, w: 28 + rand(i * 3 + 1) * 24, h: 50 + rand(i * 7 + 2) * 110, lit: rand(i * 11 + 3) > 0.5,
}));

/** The player or an NPC: an outlined person with a name under the feet. Feet at (0, 0). */
export const Figure: React.FC<{ x: number; y: number; color: string; name: string; nameColor?: string }> = ({ x, y, color, name, nameColor = '#E8ECFF' }) => (
  <g transform={`translate(${x} ${y})`} className="arrival-rise">
    <Person shirt={color} pants="#3A3F9E" scale={1.05} />
    <text x="0" y="28" textAnchor="middle" fill={nameColor} fontSize={16} fontWeight={700} className="font-display">{name}</text>
  </g>
);

interface CityBackdropProps {
  dim?: boolean; // a card is on top
  lit?: boolean; // the city lights up
  tilt?: boolean; // the view settles downward once, as if the camera looked up at the towers
  children?: React.ReactNode;
}

const CityBackdrop: React.FC<CityBackdropProps> = ({ dim = false, lit = false, tilt = false, children }) => (
  <svg
    className="absolute inset-0 w-full h-full"
    viewBox="0 0 1000 600"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden="true"
    focusable="false"
    style={{ opacity: dim ? 0.3 : 1, filter: lit ? 'brightness(1.3) saturate(1.2)' : 'none', transition: 'opacity 0.6s ease, filter 1s ease' }}
  >
    <defs>
      <linearGradient id="ab-sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#0B1030" />
        <stop offset="0.7" stopColor="#1E2766" />
        <stop offset="1" stopColor="#2B2F8F" />
      </linearGradient>
      <linearGradient id="ab-beam" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0" stopColor="#22D3EE" stopOpacity="0.5" />
        <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
      </linearGradient>
      <linearGradient id="ab-ground" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#1B2360" />
        <stop offset="1" stopColor="#0B1030" />
      </linearGradient>
      <pattern id="ab-dots" width="7" height="7" patternUnits="userSpaceOnUse">
        <circle cx="1.5" cy="1.5" r="0.8" fill="#C4B5FD" fillOpacity="0.5" />
        <circle cx="5" cy="5" r="0.6" fill="#22D3EE" fillOpacity="0.45" />
      </pattern>
      <linearGradient id="ab-fade" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity="1" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
      <mask id="ab-reflect-mask" maskUnits="userSpaceOnUse" x="0" y="330" width="1000" height="270">
        <rect x="0" y="330" width="1000" height="270" fill="url(#ab-fade)" />
      </mask>
      <clipPath id="ab-ground-clip"><rect x="0" y="330" width="1000" height="270" /></clipPath>
      <radialGradient id="ab-glow" cx="0.5" cy="0.5" r="0.5">
        <stop offset="0" stopColor="#22D3EE" stopOpacity="0.9" />
        <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
      </radialGradient>
    </defs>

    <rect width="1000" height="600" fill="url(#ab-sky)" />
    {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E8ECFF" opacity={s.o} />)}

    <g className={tilt ? 'cam-tilt' : undefined}>
    <g fill="#1B2360">
      {FAR.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={310 - b.h} width={b.w} height={b.h + 30} />
          {b.lit && <>
            <rect x={b.x + 6} y={310 - b.h + 12} width={4} height={4} fill="#A5B4FC" opacity={0.8} />
            <rect x={b.x + 6} y={310 - b.h + 26} width={4} height={4} fill="#22D3EE" opacity={0.6} />
          </>}
        </g>
      ))}
    </g>

    <g id="ab-city" transform={`translate(${OX} ${OY})`}>
      {BUILDINGS.map((b, i) => <IsoBlock key={i} {...b} roof />)}
    </g>

    {/* Rooftop message boards: a framed screen on two posts, standing on the roof, with the label glowing inside. */}
    {PINNED.map((b, i) => {
      const [px, py] = project(b.x + b.w / 2, b.y + b.d / 2, b.h);
      const x = OX + px;
      const roof = OY + py;
      const c = ACCENTS[i % ACCENTS.length];
      const top = roof - 50; // top edge of the screen
      return (
        <g key={i}>
          <line x1={x - 30} y1={roof - 14} x2={x - 30} y2={roof + 2} stroke="#1B2360" strokeWidth={3} />
          <line x1={x + 30} y1={roof - 14} x2={x + 30} y2={roof + 2} stroke="#1B2360" strokeWidth={3} />
          <rect x={x - 54} y={top} width={108} height={36} rx={4} fill="#0B1030" stroke={c} strokeWidth={2} />
          <rect x={x - 54} y={top} width={108} height={36} rx={4} fill={c} opacity={0.1} />
          <text x={x} y={top + 24} textAnchor="middle" fill={c} fontSize={16} fontFamily="ui-monospace, Menlo, Consolas, monospace" fontWeight={700} className="holo-pulse" style={{ animationDelay: `${i * 0.7}s` }}>{LABELS[i]}</text>
        </g>
      );
    })}
    </g>

    {/* Street level: gradient floor, dot texture, an isometric tile grid, the far skyline mirrored in the wet ground. */}
    <rect x="0" y="330" width="1000" height="270" fill="url(#ab-ground)" />
    <rect x="0" y="330" width="1000" height="270" fill="url(#ab-dots)" opacity={0.55} />
    <g clipPath="url(#ab-ground-clip)">
      <FloorGrid ox={OX} oy={OY} />
      {/* The city mirrored in the wet street, fading with distance, so the floor carries the skyline instead of sitting empty. */}
      <g mask="url(#ab-reflect-mask)" opacity={0.3}>
        <g transform="translate(0 660) scale(1 -1)">
          <use href="#ab-city" />
        </g>
      </g>
    </g>
    <line x1="0" y1="330" x2="1000" y2="330" stroke="#22D3EE" strokeOpacity={0.2} />
    <Street />

    {children}
  </svg>
);

export default React.memo(CityBackdrop);
