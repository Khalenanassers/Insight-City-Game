import React from 'react';

// Dana as a small glowing ring, the same hologram idea as the arrival scene. One guide, no crowd.
const DanaBeacon: React.FC<{ speaking?: boolean }> = ({ speaking = false }) => (
  <div className="flex flex-col items-center shrink-0 w-12">
    <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true" focusable="false" className={speaking ? 'holo-pulse' : undefined}>
      <defs>
        <radialGradient id="dana-glow" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#22D3EE" stopOpacity="0.9" />
          <stop offset="1" stopColor="#22D3EE" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="url(#dana-glow)" opacity="0.5" />
      <circle cx="20" cy="20" r="12" fill="none" stroke="#22D3EE" strokeWidth="2.5" />
      <circle cx="20" cy="20" r="5" fill="#C4B5FD" />
    </svg>
    <span className="font-display text-sm text-cyan">Dana</span>
  </div>
);

export default React.memo(DanaBeacon);
