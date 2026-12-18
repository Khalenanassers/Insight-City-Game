import React from 'react';

// Calm motion ground for question screens: three soft colour blobs drifting slowly on near-black.
// Only transform animates (see .aurora in index.css), so it stays on the GPU and stops under reduced motion.
const AuroraBackdrop: React.FC = () => (
  <div className="aurora animate-fade-in" aria-hidden="true">
    <i />
    <i />
    <i />
  </div>
);

export default React.memo(AuroraBackdrop);
