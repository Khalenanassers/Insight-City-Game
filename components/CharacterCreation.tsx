import React, { useState } from 'react';
import CityBackdrop from './CityBackdrop';

interface CharacterCreationProps {
  onSubmit: (name: string) => void;
}

// The name screen is a boarding pass. Confirm stamps it, then the arrival starts.
const CharacterCreation: React.FC<CharacterCreationProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [stamped, setStamped] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || stamped) return;
    setStamped(true);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.setTimeout(() => onSubmit(name.trim()), reduced ? 0 : 650);
  };

  return (
    <div className="bg-city relative w-full h-screen flex flex-col items-center justify-center p-4 overflow-hidden animate-fade-in">
      <CityBackdrop />
      <div className="relative w-full max-w-md animate-slide-in-up">
        <div className="bg-surface/95 border border-violet/40 rounded-2xl shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between px-6 py-3 bg-violet/30 border-b border-violet/40">
            <span className="font-display text-sm tracking-widest text-lavender">INSIGHT CITY</span>
            <span className="text-sm text-ink/80">Boarding pass</span>
          </div>
          <form onSubmit={handleSubmit} className="p-6 text-left">
            <h1 className="font-display text-2xl font-bold text-lavender mb-5">What should we call you, traveler?</h1>
            <label htmlFor="traveler-name" className="block text-sm text-ink/80 mb-1">Passenger</label>
            <input
              id="traveler-name"
              name="traveler-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 bg-deep border-2 border-violet rounded-lg text-lg text-ink placeholder:text-ink/50 focus:outline-none focus:border-cyan focus:ring-4 focus:ring-cyan/40"
              placeholder="Your name"
              autoComplete="off"
              data-1p-ignore
              data-lpignore="true"
              autoFocus
            />
            <dl className="grid grid-cols-3 gap-3 mt-5 text-sm">
              <div><dt className="text-ink/70">From</dt><dd className="text-ink font-semibold">Everywhere</dd></div>
              <div><dt className="text-ink/70">To</dt><dd className="text-ink font-semibold">Insight City</dd></div>
              <div><dt className="text-ink/70">Gate</dt><dd className="text-ink font-semibold">1</dd></div>
            </dl>
            <div className="mt-5 pt-5 border-t-2 border-dashed border-violet/50 flex items-center gap-4">
              <div
                aria-hidden="true"
                className="hidden sm:block w-28 h-10 rounded-sm opacity-70"
                style={{ background: 'repeating-linear-gradient(90deg, #E8ECFF 0 2px, transparent 2px 5px, #E8ECFF 5px 6px, transparent 6px 10px)' }}
              />
              <button
                type="submit"
                disabled={!name.trim() || stamped}
                className="flex-1 min-h-11 bg-cyan text-deep font-bold py-3 px-8 rounded-lg text-xl shadow-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transition-colors duration-300 disabled:bg-ink/25 disabled:text-ink/60 disabled:cursor-not-allowed"
              >
                Confirm
              </button>
            </div>
          </form>
        </div>
        {stamped && (
          <div aria-hidden="true" className="stamp-in absolute inset-0 flex items-center justify-center pointer-events-none">
            <span className="font-display text-4xl font-bold tracking-widest text-success border-4 border-success rounded-lg px-5 py-2 bg-deep/70 -rotate-12">
              ADMITTED
            </span>
          </div>
        )}
      </div>
    </div>
  );
};

export default CharacterCreation;
