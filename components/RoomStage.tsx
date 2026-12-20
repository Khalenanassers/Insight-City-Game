import React, { useEffect, useRef, useState } from 'react';
import type { Station } from '../engine/room';

interface RoomStageProps {
  stations: Station[]; // which stations this question needs (engine/room.ts)
  sign: React.ReactNode; // the question itself, always shown
  wall?: React.ReactNode; // chart, table or quote
  desk?: React.ReactNode; // loan slider
  pads: React.ReactNode; // the answers
  guide?: React.ReactNode; // Dana's line
  children?: React.ReactNode; // hints and Continue
  padsLabel?: string; // accessible name of the pads group
  enlargeable?: boolean; // the wall can be enlarged to read a chart (focus mode)
}

// A question drawn as a small room. The back wall holds the question and its wall screen, the floor holds
// the desk, the answer pads and Dana. Wall and floor bleed to the screen edges (see .room-back in index.css),
// so the scene that hosts this needs overflow-x hidden.
const RoomStage: React.FC<RoomStageProps> = ({ stations, sign, wall, desk, pads, guide, children, enlargeable = false, padsLabel = 'Answers' }) => {
  const [focused, setFocused] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  // A new question starts at the top of the scrolling layer that hosts the room.
  useEffect(() => { root.current?.closest('[data-scroll-layer]')?.scrollTo({ top: 0 }); }, []);
  // Escape leaves wall focus. It runs in the capture phase on window and stops there, so App's
  // Escape (same as the Back button) does not also fire. The floor is inert only while focused: no keyboard trap.
  useEffect(() => {
    if (!focused) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      e.stopPropagation();
      setFocused(false);
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [focused]);

  return (
  <div ref={root} className={`w-full min-h-[calc(100svh-5rem)] flex flex-col text-left text-ink room-enter ${focused ? 'room-focus' : ''}`}>
    <div className="room-back">
      <div className="w-full max-w-3xl lg:max-w-4xl mx-auto space-y-3 pb-4 md:pb-5">
        <div className="room-sign">{sign}</div>
        {stations.includes('wall') && wall && (
          <section className="room-screen" aria-label="Wall screen">
            {enlargeable && (
              <div className="flex justify-end mb-1">
                <button type="button" aria-pressed={focused} onClick={() => setFocused(f => !f)} className="room-zoom">
                  {focused ? 'Back to room' : 'Enlarge chart'}
                </button>
              </div>
            )}
            {wall}
          </section>
        )}
      </div>
    </div>
    <div className="room-front" inert={focused}>
      <div className="w-full max-w-3xl lg:max-w-4xl mx-auto space-y-3 pt-4 md:pt-5">
        {stations.includes('desk') && desk && <section className="room-desk" aria-label="Desk">{desk}</section>}
        <div className="room-pads" role="group" aria-label={padsLabel}>{pads}</div>
        {guide}
        {children}
      </div>
    </div>
  </div>
  );
};

export default RoomStage;
