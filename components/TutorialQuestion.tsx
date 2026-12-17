
import React, { useState } from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface TutorialQuestionProps {
  onAnswered: (correct: boolean) => void;
}

const data = [
  { name: 'North Station', distance: 2.5 },
  { name: 'City Hall', distance: 1.2 },
  { name: 'Market', distance: 3.8 },
  { name: 'Park', distance: 0.8 },
];

const options = [
    { id: 'A', text: 'North Station' },
    { id: 'B', text: 'City Hall' },
    { id: 'C', text: 'Market' },
    { id: 'D', text: 'Park' }
];

const CORRECT_ANSWER = 'Park';

const TutorialQuestion: React.FC<TutorialQuestionProps> = ({ onAnswered }) => {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleAnswer = (answer: string) => {
    if (selectedAnswer) return; // Prevent changing answer

    setSelectedAnswer(answer);
    const isCorrect = answer === CORRECT_ANSWER;
    
    if (isCorrect) {
      setFeedback("Exactly! The shortest bar shows the closest location. You're getting it!");
    } else {
      setFeedback(`Not quite. Remember: shorter bars mean shorter distances. The Park at 0.8 km is closest.`);
    }
    
    onAnswered(isCorrect);
  };

  const getButtonClass = (optionText: string) => {
    if (!selectedAnswer) {
      return 'bg-primary hover:bg-dark';
    }
    if (optionText === CORRECT_ANSWER) {
      return 'bg-secondary';
    }
    if (optionText === selectedAnswer && optionText !== CORRECT_ANSWER) {
      return 'bg-red-500';
    }
    return 'bg-primary/50';
  }


  return (
    <div className="bg-light p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-2xl mx-auto animate-fade-in">
      <h3 className="text-xl md:text-2xl font-bold text-primary mb-4">
        Which location is closest to you right now?
      </h3>
      
      <div className="w-full h-64 mb-6">
         <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis type="category" dataKey="name" width={100} stroke="#2C3E50" />
            <Tooltip cursor={{ fill: 'rgba(236, 240, 241, 0.5)' }} contentStyle={{backgroundColor: '#2C3E50', color: '#ECF0F1', borderRadius: '8px'}} />
            <Bar dataKey="distance" barSize={30}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.name === CORRECT_ANSWER ? '#16A085' : '#34495E'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {options.map((option) => (
            <button
                key={option.id}
                onClick={() => handleAnswer(option.text)}
                disabled={!!selectedAnswer}
                className={`w-full p-4 rounded-lg text-white font-semibold text-left transition-colors duration-300 disabled:cursor-not-allowed ${getButtonClass(option.text)}`}
            >
              <span className="font-bold mr-2">{option.id})</span> {option.text}
            </button>
        ))}
      </div>
      
      {feedback && (
        <div className={`mt-4 p-3 rounded-lg text-center font-semibold animate-fade-in ${selectedAnswer === CORRECT_ANSWER ? 'bg-secondary/20 text-secondary' : 'bg-red-500/20 text-red-700'}`}>
            {feedback}
        </div>
      )}
    </div>
  );
};

export default TutorialQuestion;
