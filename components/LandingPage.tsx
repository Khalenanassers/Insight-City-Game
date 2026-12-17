import React from 'react';
import IsoCityMap from './IsoCityMap';
import DataBits from './DataBits';

interface LandingPageProps {
  onBegin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onBegin }) => {
  return (
    <div className="bg-city relative w-full h-screen flex flex-col items-center justify-start pt-[8vh] px-6 text-center overflow-hidden animate-fade-in">
      <DataBits />

      {/* The isometric city, drawn dimly behind the title. Same drawing as the district map. */}
      <div className="absolute bottom-0 left-1/2 w-[94%] max-w-5xl -translate-x-1/2 translate-y-[16%] opacity-60 pointer-events-none">
        <IsoCityMap decorative />
      </div>

      <div className="relative z-10 bg-navy/75 backdrop-blur-sm border border-violet/30 p-8 md:p-10 rounded-xl shadow-2xl max-w-2xl">
        <h1 className="font-display text-4xl md:text-6xl font-bold text-lavender mb-2">
          Welcome to Insight City
        </h1>
        <h2 className="text-xl md:text-2xl font-light text-cyan mb-6">
          A Data Literacy Journey
        </h2>
        <p className="text-lg text-ink/85 mb-8 max-w-prose mx-auto">
          You've just arrived in a city where everything runs on data. Can you
          find your way and become a true citizen of Insight City?
        </p>
        <button
          onClick={onBegin}
          className="bg-cyan text-deep font-bold py-3 px-8 rounded-lg text-xl shadow-lg hover:bg-lavender focus:outline-none focus:ring-4 focus:ring-cyan/50 transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
          Begin Journey
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
