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

// Palette from docs/art-direction.md
const BAR = '#8B5CF6';
const BAR_DIM = '#4B3F9E';
const SUCCESS = '#34D399';
const ERROR = '#FB7185';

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

  // Bars stay one neutral colour until the player answers, so the chart does not give the answer away.
  const barColor = (name: string) => {
    if (!selectedAnswer) return BAR;
    if (name === CORRECT_ANSWER) return SUCCESS;
    if (name === selectedAnswer) return ERROR;
    return BAR_DIM;
  };

  const getButtonClass = (optionText: string) => {
    if (!selectedAnswer) {
      return 'bg-deep/70 border-violet hover:border-cyan hover:bg-deep';
    }
    if (optionText === CORRECT_ANSWER) {
      return 'bg-success/20 border-success';
    }
    if (optionText === selectedAnswer) {
      return 'bg-error/20 border-error';
    }
    return 'bg-deep/40 border-violet/20 opacity-60';
  };

  // Not colour alone: a mark is added after answering.
  const getMark = (optionText: string) => {
    if (!selectedAnswer) return null;
    if (optionText === CORRECT_ANSWER) return <span className="ml-2 text-success" aria-label="correct">✓</span>;
    if (optionText === selectedAnswer) return <span className="ml-2 text-error" aria-label="your answer, not correct">✗</span>;
    return null;
  };

  const chartSummary = `Bar chart of distance in kilometres: ${data.map(d => `${d.name} ${d.distance}`).join(', ')}.`;

  return (
    <div className="bg-surface/95 border border-violet/30 p-6 md:p-8 rounded-xl shadow-2xl w-full max-w-2xl mx-auto animate-fade-in text-ink">
      <h3 className="font-display text-xl md:text-2xl font-bold text-lavender mb-4">
        Which location is closest to you right now?
      </h3>

      <div className="w-full h-64 mb-6" role="img" aria-label={chartSummary}>
         <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
            <XAxis type="number" hide />
            <YAxis
              type="category"
              dataKey="name"
              width={100}
              tick={{ fill: '#E8ECFF', fontSize: 14 }}
              axisLine={{ stroke: '#8B5CF6', strokeOpacity: 0.5 }}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(139, 92, 246, 0.15)' }}
              contentStyle={{ backgroundColor: '#0B1030', color: '#E8ECFF', border: '1px solid #8B5CF6', borderRadius: '8px' }}
              itemStyle={{ color: '#E8ECFF' }}
              labelStyle={{ color: '#C4B5FD' }}
              formatter={(value) => [`${value} km`, 'Distance']}
            />
            <Bar dataKey="distance" barSize={30} radius={[0, 4, 4, 0]}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={barColor(entry.name)} />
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
                className={`w-full p-4 rounded-lg border-2 text-ink font-semibold text-left transition-colors duration-300 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-cyan/50 ${getButtonClass(option.text)}`}
            >
              <span className="font-bold mr-2 text-cyan">{option.id})</span> {option.text}
              {getMark(option.text)}
            </button>
        ))}
      </div>

      {feedback && (
        <div
          className={`mt-4 p-3 rounded-lg text-center font-semibold border animate-fade-in ${selectedAnswer === CORRECT_ANSWER ? 'bg-success/15 border-success/60 text-success' : 'bg-error/15 border-error/60 text-error-text'}`}
          role="status"
        >
            {feedback}
        </div>
      )}
    </div>
  );
};

export default TutorialQuestion;
