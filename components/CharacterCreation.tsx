
import React, { useState } from 'react';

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
    <div className="w-full h-screen flex flex-col items-center justify-center p-8 bg-primary animate-fade-in">
      <div className="bg-light p-10 rounded-xl shadow-2xl w-full max-w-md text-center animate-slide-in-up">
        <h2 className="text-2xl font-bold text-primary mb-6">
          What should we call you, traveler?
        </h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-3 border-2 border-primary/20 rounded-lg text-lg text-center focus:outline-none focus:ring-4 focus:ring-accent/50"
            placeholder="Enter your name"
            aria-label="Enter your name"
            autoFocus
          />
          <button
            type="submit"
            disabled={!name.trim()}
            className="mt-6 w-full bg-secondary text-white font-bold py-3 px-8 rounded-lg text-xl shadow-lg hover:bg-teal-700 focus:outline-none focus:ring-4 focus:ring-secondary/50 transform hover:scale-105 transition-all duration-300 ease-in-out disabled:bg-gray-400 disabled:cursor-not-allowed disabled:transform-none"
          >
            Confirm
          </button>
        </form>
      </div>
    </div>
  );
};

export default CharacterCreation;
