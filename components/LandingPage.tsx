
import React from 'react';
import InsightCity from './InsightCity';

interface LandingPageProps {
  onBegin: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onBegin }) => {
  return (
    <div className="relative w-full h-screen flex flex-col items-center justify-center p-8 text-center overflow-hidden animate-fade-in">
      <InsightCity />

      <div className="relative z-10 bg-light/80 backdrop-blur-sm p-10 rounded-xl shadow-2xl max-w-2xl">
        <h1 className="text-5xl md:text-6xl font-extrabold text-primary mb-2">
          Welcome to Insight City
        </h1>
        <h2 className="text-2xl md:text-3xl font-light text-secondary mb-6">
          A Data Literacy Journey
        </h2>
        <p className="text-lg text-dark mb-8 max-w-prose mx-auto">
          You've just arrived in a city where everything runs on data. Can you
          find your way and become a true citizen of Insight City?
        </p>
        <button
          onClick={onBegin}
          className="bg-accent text-white font-bold py-3 px-8 rounded-lg text-xl shadow-lg hover:bg-orange-600 focus:outline-none focus:ring-4 focus:ring-accent/50 transform hover:scale-105 transition-all duration-300 ease-in-out"
        >
          Begin Journey
        </button>
      </div>
    </div>
  );
};

export default LandingPage;
