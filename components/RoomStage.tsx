import React from 'react';
import type { Station } from '../engine/room';

interface RoomStageProps {
  stations: Station[]; // which stations this question needs (engine/room.ts)
  sign: React.ReactNode; // the question itself, always shown
  wall?: React.ReactNode; // chart, table or quote
  desk?: React.ReactNode; // loan slider
  pads: React.ReactNode; // the answers
  guide?: React.ReactNode; // Dana's line
  children?: React.ReactNode; // hints and Continue
}

// A question drawn as a small room. The back wall holds the question and its wall screen, the floor holds
// the desk, the answer pads and Dana. Wall and floor bleed to the screen edges (see .room-back in index.css),
// so the scene that hosts this needs overflow-x hidden.
const RoomStage: React.FC<RoomStageProps> = ({ stations, sign, wall, desk, pads, guide, children }) => (
  <div className="w-full text-left text-ink animate-fade-in">
    <div className="room-back">
      <div className="w-full max-w-3xl mx-auto space-y-4 pb-6">
        <div className="room-sign">{sign}</div>
        {stations.includes('wall') && wall && <section className="room-screen" aria-label="Wall screen">{wall}</section>}
      </div>
    </div>
    <div className="room-front">
      <div className="w-full max-w-3xl mx-auto space-y-4 pt-6">
        {stations.includes('desk') && desk && <section className="room-desk" aria-label="Desk">{desk}</section>}
        <section className="room-pads" aria-label="Answer pads">{pads}</section>
        {guide}
        {children}
      </div>
    </div>
  </div>
);

export default RoomStage;
