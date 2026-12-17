import React from 'react';
import { rand } from './iso/iso';

// Floating numbers and symbols, the "city runs on data" ambience for the landing page.
// Deterministic (seeded), so the layout is the same on every render.
const VALUES = [
  '78% ↑', 'ρ = 1.225', 'Avg. 4.2', 'σ', 'n = 1,204', 'p < 0.05', '404', '200 OK',
  'Σ(x-μ)²/N', '+3.3%', 'NULL', 'NaN', '1.618', '299,792', 'r = 0.82', '6.022e23',
];
const COLORS = ['#22D3EE', '#C4B5FD', '#8B5CF6'];

const BITS = Array.from({ length: 24 }, (_, i) => ({
  top: `${(rand(i * 3 + 1) * 92).toFixed(1)}%`,
  left: `${(rand(i * 3 + 2) * 94).toFixed(1)}%`,
  value: VALUES[Math.floor(rand(i * 3 + 3) * VALUES.length)],
  size: 0.75 + rand(i * 5 + 4) * 0.9,
  delay: rand(i * 7 + 5) * 4,
  color: COLORS[Math.floor(rand(i * 11 + 6) * COLORS.length)],
}));

interface DataBitsProps {
  /** Quieter version for scenes with characters or questions on top. */
  dim?: boolean;
}

const DataBits: React.FC<DataBitsProps> = ({ dim = false }) => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
    {BITS.map((b, i) => (
      <span
        key={i}
        className="absolute font-mono animate-pulse"
        style={{
          top: b.top,
          left: b.left,
          fontSize: `${b.size}rem`,
          color: b.color,
          opacity: dim ? 0.2 : 0.45,
          animationDelay: `${b.delay.toFixed(1)}s`,
        }}
      >
        {b.value}
      </span>
    ))}
  </div>
);

export default DataBits;
