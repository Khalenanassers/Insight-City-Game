import React from 'react';
import type { PadState } from '../engine/room';

interface AnswerPadProps {
  letter: string;
  text: string;
  state: PadState;
  disabled: boolean;
  onPick: () => void;
}

// One answer, drawn as a floor tile. The mark after answering means colour is never the only signal.
const AnswerPad: React.FC<AnswerPadProps> = ({ letter, text, state, disabled, onPick }) => (
  <button
    type="button"
    onClick={onPick}
    disabled={disabled}
    aria-disabled={disabled}
    className={`pad pad-${state}`}
  >
    <span className="font-bold mr-2 text-cyan">{letter})</span>{text}
    {state === 'right' && <><span className="ml-2 text-success inline-block stamp-in" aria-hidden="true">✓</span><span className="sr-only"> correct</span></>}
    {state === 'wrong' && <><span className="ml-2 text-error" aria-hidden="true">✗</span><span className="sr-only"> your answer, not correct</span></>}
  </button>
);

export default AnswerPad;
