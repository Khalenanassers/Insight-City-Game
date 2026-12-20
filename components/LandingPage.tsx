import React, { useState } from 'react';
import IsoCityMap from './IsoCityMap';
import MonitorWall from './MonitorWall';

interface LandingPageProps {
  onBegin: () => void;
  returningName?: string | null; // a player who finished the tutorial can go straight back to the city
  onContinue?: () => void;
  onReset?: () => void; // forget the saved game and start again
}

// The page opens on too much information. Pressing Begin calms the wall and lights the city, then the game starts.
const LandingPage: React.FC<LandingPageProps> = ({ onBegin, returningName, onContinue, onReset }) => {
  const [calm, setCalm] = useState(false);

  const begin = () => {
    if (calm) return;
    setCalm(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(onBegin, reduced ? 0 : 700);
  };

  return (
    <div className="bg-city relative w-full h-screen flex flex-col items-center justify-start pt-[27vh] md:pt-[10vh] px-4 text-center overflow-hidden animate-fade-in">
      <MonitorWall calm={calm} />

      {/* The isometric city, the same drawing as the district map. It lights up when you begin. */}
      <div
        className="absolute bottom-0 left-1/2 w-[110%] md:w-[94%] max-w-5xl -translate-x-1/2 translate-y-[10%] pointer-events-none"
        style={{ opacity: calm ? 1 : 0.85, filter: calm ? 'brightness(1.35) saturate(1.2)' : 'none', transition: 'opacity 0.7s ease, filter 0.7s ease' }}
      >
        <IsoCityMap decorative />
      </div>

      <div className="relative z-10 bg-deep/60 backdrop-blur-md border border-cyan/30 p-5 md:p-8 rounded-xl shadow-2xl max-w-2xl" style={{ transition: 'opacity 0.5s ease', opacity: calm ? 0 : 1 }}>
        <h1 className="font-display text-3xl md:text-6xl font-bold text-lavender mb-2">
          Welcome to Insight City
        </h1>
        <h2 className="text-xl md:text-2xl font-light text-cyan mb-5">
          A Data &amp; AI Literacy Journey
        </h2>
        <p className="text-base md:text-lg text-ink/90 mb-5 md:mb-7 max-w-prose mx-auto">
          Today, we have an overload of information, and now AI can confidently give a wrong answer.
          So, learn and understand the world around you better.
        </p>
        <button
          onClick={begin}
          className="bg-cyan text-deep font-bold py-3 px-8 rounded-lg text-xl shadow-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
          Begin Journey
        </button>
        {returningName && onContinue && (
          <button
            onClick={onContinue}
            className="mt-3 ml-0 md:ml-3 min-h-11 px-6 rounded-lg border border-cyan/60 text-cyan font-semibold hover:bg-cyan/10 focus:outline-none focus:ring-4 focus:ring-cyan/50"
          >
            Continue as {returningName}
          </button>
        )}
        <p className="mt-3 text-sm text-ink/70">About 7 minutes. No sign up.</p>
        {returningName && onReset && (
          <button
            type="button"
            onClick={() => { if (window.confirm('Start over? Your saved game on this device will be erased.')) onReset(); }}
            className="mt-1 min-h-11 px-3 text-sm text-ink/80 underline underline-offset-4 hover:text-cyan focus:outline-none focus:ring-4 focus:ring-cyan/50 rounded"
          >
            Start over
          </button>
        )}
      </div>
    </div>
  );
};

export default LandingPage;
