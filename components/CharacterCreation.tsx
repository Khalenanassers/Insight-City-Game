import React, { useState } from 'react';
import CityBackdrop from './CityBackdrop';

interface CharacterCreationProps {
  onSubmit: (name: string) => void;
}

const CharacterCreation: React.FC<CharacterCreationProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      onSubmit(name.trim());
    }
  };

  return (
    <div className="bg-city relative w-full h-screen flex flex-col items-center justify-center p-8 overflow-hidden animate-fade-in">
      <CityBackdrop />
      <div className="relative bg-surface/90 border border-violet/30 p-10 rounded-xl shadow-2xl w-full max-w-md text-center animate-slide-in-up">
        <h1 className="font-display text-2xl font-bold text-lavender mb-6">
          What should we call you, traveler?
        </h1>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 bg-deep border-2 border-violet rounded-lg text-lg text-center text-ink placeholder:text-ink/50 focus:outline-none focus:border-cyan focus:ring-4 focus:ring-cyan/40"
            placeholder="Enter your name"
            aria-label="Enter your name"
            autoFocus
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="mt-6 w-full bg-cyan text-deep font-bold py-3 px-8 rounded-lg text-xl shadow-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transform hover:scale-105 transition-all duration-300 ease-in-out disabled:bg-ink/25 disabled:text-ink/60 disabled:cursor-not-allowed disabled:transform-none"
          >
            Confirm
          </button>
        </form>
      </div>
    </div>
  );
};

export default CharacterCreation;
