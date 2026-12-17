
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
      if (i < text.length) {
        setDisplayedText(prev => prev + text.charAt(i));
        i++;
      } else {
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
      onKeyPress={(e) => e.key === 'Enter' && handleClick()}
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
