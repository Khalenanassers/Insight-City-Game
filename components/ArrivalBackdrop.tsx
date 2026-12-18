import React from 'react';
import IsoBlock from './iso/IsoBlock';
import { project, pts, rand } from './iso/iso';

// The arrival scene, drawn in code: a night skyline, a lit platform, a train that slides in,
// the player, and Dana as a hologram. Pure SVG, no images. Docs: docs/art-direction.md.
// The viewBox is 1000 x 600 and cropped with "slice", so everything that matters sits in the
// centre 300 units (what a phone shows) and the skyline fills the sides on wide screens.

const OX = 452; // iso origin, so the platform centres on x = 500
const OY = 300;

const ACCENTS = ['#22D3EE', '#C4B5FD', '#60A5FA'];
const BODY = ['#2A3480', '#323C94', '#26307A', '#3A3F9E'];

interface Building { x: number; y: number; w: number; d: number; h: number; base: string; glow?: string; seed: number }

// A grid of towers behind the track. Deterministic, so the same city draws every time.
const BUILDINGS: Building[] = (() => {
  const out: Building[] = [];
  let seed = 1;
  for (let y = -12; y <= 7; y += 2) {
    for (let x = -17; x <= 10; x += 2) {
      const base = OY + (x + y) * 16; // screen y of the block's foot
      if (base < 110 || base > 300) continue;
      // Keep the track and platform clear: towers in front of the track only on the far left
      if (y > -4 && 452 + (x - y) * 32 > 330) continue;
      const r = rand(seed * 3.7);
      const h = 36 + Math.floor(r * 120);
      out.push({ x, y, w: 1.5, d: 1.5, h, base: BODY[Math.floor(rand(seed * 5.1) * BODY.length)], glow: h > 120 ? ACCENTS[seed % ACCENTS.length] : undefined, seed });
      seed++;
    }
  }
  // Painter's order: back to front
  return out.sort((a, b) => (a.x + a.y) - (b.x + b.y));
})();

// Holo labels pinned to the tallest glowing towers, so they never float over the text.
const LABELS = ['+3.3%', 'p < 0.05', 'NaN', 'n = 1,204', 'r = 0.82'];
// Pin to glowing towers that a phone crop still shows (screen x 220 to 780).
const PINNED = BUILDINGS
  .filter(b => b.h >= 80 && Math.abs(OX + project(b.x, b.y)[0] - 500) < 260 && OY + project(b.x, b.y, b.h)[1] - 26 > 60) // room above, not clipped
  .slice(-LABELS.length); // the front-most ones, so no tower hides them

const STARS = Array.from({ length: 36 }, (_, i) => ({
  x: rand(i * 2 + 1) * 1000,
  y: rand(i * 2 + 2) * 190,
  r: 0.6 + rand(i * 3 + 3) * 1.2,
  o: 0.25 + rand(i * 5 + 4) * 0.5,
}));

// Flat far skyline behind the towers, fills the sides on wide screens.
const FAR = Array.from({ length: 26 }, (_, i) => ({
  x: i * 40 - 20,
  w: 28 + rand(i * 3 + 1) * 24,
  h: 50 + rand(i * 7 + 2) * 110,
  lit: rand(i * 11 + 3) > 0.5,
}));

interface ArrivalBackdropProps {
  playerName: string;
  showDana: boolean; // Dana appears once she speaks
  dim: boolean; // a question card is on top
  lit: boolean; // the tutorial is done, the city lights up
}

const ArrivalBackdrop: React.FC<ArrivalBackdropProps> = ({ playerName, showDana, dim, lit }) => {
  const platTop = pts([project(0, 0, 10), project(6, 0, 10), project(6, 3, 10), project(0, 3, 10)]);
  const edge = pts([project(6, 3, 10), project(0, 3, 10)]);
  const edgeR = pts([project(6, 0, 10), project(6, 3, 10)]);

  return (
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
        <radialGradient id="ab-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#22D3EE" stopOpacity="0.9" />
          <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1000" height="600" fill="url(#ab-sky)" />
      {STARS.map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#E8ECFF" opacity={s.o} />)}

      {/* far skyline, flat */}
      <g fill="#1B2360">
        {FAR.map((b, i) => (
          <g key={i}>
            <rect x={b.x} y={310 - b.h} width={b.w} height={b.h + 30} />
            {b.lit && <><rect x={b.x + 6} y={310 - b.h + 12} width={4} height={4} fill="#A5B4FC" opacity={0.8} /><rect x={b.x + 6} y={310 - b.h + 26} width={4} height={4} fill="#22D3EE" opacity={0.6} /></>}
          </g>
        ))}
      </g>

      {/* towers */}
      <g transform={`translate(${OX} ${OY})`}>
        {BUILDINGS.map((b, i) => <IsoBlock key={i} {...b} />)}
      </g>

      {/* holo labels, pinned to towers */}
      {PINNED.map((b, i) => {
        const [px, py] = project(b.x + b.w / 2, b.y + b.d / 2, b.h);
        const x = OX + px;
        const y = OY + py - 26;
        return (
          <g key={i} className="holo-pulse" style={{ animationDelay: `${i * 0.7}s` }}>
            <line x1={x} y1={y + 4} x2={x} y2={y + 22} stroke={ACCENTS[i % ACCENTS.length]} strokeOpacity={0.7} />
            <text x={x} y={y} textAnchor="middle" fill={ACCENTS[i % ACCENTS.length]} fontSize={18} fontFamily="ui-monospace, Menlo, Consolas, monospace" fontWeight={700}>
              {LABELS[i]}
            </text>
          </g>
        );
      })}

      {/* the ground the track and platform sit on */}
      <rect x="0" y="330" width="1000" height="270" fill="#141B4D" />
      <line x1="0" y1="330" x2="1000" y2="330" stroke="#22D3EE" strokeOpacity={0.35} />

      <g transform={`translate(${OX} ${OY})`}>
        {/* rails */}
        <polygon points={pts([project(-5, -0.6, 0), project(6.5, -0.6, 0), project(6.5, -0.45, 0), project(-5, -0.45, 0)])} fill="#4B3F9E" />

        {/* train, slides in from the left */}
        <g className="train-slide">
          <IsoBlock x={-3} y={-2} w={7} d={1.5} h={30} base="#3A3F9E" glow="#22D3EE" seed={9} />
        </g>

        {/* platform */}
        <IsoBlock x={0} y={0} w={6} d={3} h={10} base="#323C94" windows={false} />
        <polygon points={platTop} fill="#3F4AB0" fillOpacity={0.55} />
        <polyline points={edge} fill="none" stroke="#22D3EE" strokeWidth={2.5} strokeOpacity={0.9} />
        <polyline points={edgeR} fill="none" stroke="#22D3EE" strokeWidth={2.5} strokeOpacity={0.9} />
      </g>

      {/* player. Both characters leave the stage when the ID card shows. */}
      {!lit && <g transform="translate(462 372)" className="arrival-rise">
        <ellipse cx="0" cy="2" rx="20" ry="7" fill="#0B1030" opacity={0.5} />
        <rect x="-11" y="-38" width="22" height="38" rx="11" fill="#C4B5FD" />
        <circle cx="0" cy="-48" r="10" fill="#E8ECFF" />
        <text x="0" y="28" textAnchor="middle" fill="#E8ECFF" fontSize={16} fontWeight={700} className="font-display">{playerName}</text>
      </g>}

      {/* Dana, a hologram */}
      {showDana && !lit && (
        <g transform="translate(548 372)" className="arrival-rise">
          <ellipse cx="0" cy="2" rx="30" ry="11" fill="none" stroke="#22D3EE" strokeWidth={2} strokeOpacity={0.9} />
          <ellipse cx="0" cy="2" rx="20" ry="7" fill="#22D3EE" fillOpacity={0.25} />
          <polygon points="-22,0 22,0 12,-80 -12,-80" fill="url(#ab-beam)" />
          <g className="iso-float">
            <circle cx="0" cy="-70" r="30" fill="url(#ab-glow)" />
            <circle cx="0" cy="-70" r="13" fill="#22D3EE" />
            <circle cx="-4" cy="-74" r="4" fill="#E8ECFF" opacity={0.9} />
            <ellipse cx="0" cy="-70" rx="24" ry="8" fill="none" stroke="#C4B5FD" strokeWidth={1.5} strokeOpacity={0.9} />
          </g>
          <text x="0" y="28" textAnchor="middle" fill="#22D3EE" fontSize={16} fontWeight={700} className="font-display">Dana</text>
        </g>
      )}
    </svg>
  );
};

export default React.memo(ArrivalBackdrop);
