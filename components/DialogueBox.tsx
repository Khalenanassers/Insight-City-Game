
import React, { useState, useEffect } from 'react';

interface DialogueBoxProps {
  text: string;
  speaker?: string;
  onNext: () => void;
}

const DialogueBox: React.FC<DialogueBoxProps> = ({ text, speaker, onNext }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const intervalId = setInterval(() => {
      // Slice from the full text. Reading `i` inside a setState updater dropped letters,
      // because React runs the updater after `i` has already been incremented.
      i++;
      setDisplayedText(text.slice(0, i));
      if (i >= text.length) {
        clearInterval(intervalId);
      }
    }, 20); // Typing speed
    
    return () => clearInterval(intervalId);
  }, [text]);

  const isTyping = displayedText.length < text.length;

  const handleClick = () => {
    if (isTyping) {
        setDisplayedText(text); // Finish typing
    } else {
        onNext();
    }
  }

  return (
    <div
      className="bg-light p-5 rounded-lg shadow-2xl border-t-4 border-accent w-full cursor-pointer"
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Next dialogue"
      onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && handleClick()}
    >
      {speaker && (
        <p className="font-bold text-secondary text-xl mb-2">{speaker}</p>
      )}
      <p className="text-lg text-dark leading-relaxed">{displayedText}</p>
      {!isTyping && (
         <div className="text-right text-sm text-gray-500 mt-2 animate-pulse">
            Click to continue...
        </div>
      )}
    </div>
  );
};

export default DialogueBox;
