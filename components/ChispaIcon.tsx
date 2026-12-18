import React from 'react';

// Chispa means spark. Drawn in code: a four point spark in a lit disc. Decorative, the name is always printed next to it.
const ChispaIcon: React.FC<{ size?: number }> = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false" className="shrink-0">
    <circle cx="20" cy="20" r="19" fill="#0B1030" stroke="#22D3EE" strokeWidth="2" />
    <path d="M20 6 L23.5 16.5 L34 20 L23.5 23.5 L20 34 L16.5 23.5 L6 20 L16.5 16.5 Z" fill="#22D3EE" />
    <circle cx="20" cy="20" r="3" fill="#E8ECFF" />
  </svg>
);

export default ChispaIcon;
