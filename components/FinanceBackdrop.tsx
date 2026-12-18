import React from 'react';
import CityBackdrop, { Figure, OX, OY } from './CityBackdrop';
import IsoBlock from './iso/IsoBlock';
import { project, pts } from './iso/iso';

// The Financial District: the same skyline, a plaza with the two shops Mira must choose between, and Mira.
const plazaTop = pts([project(0, 0, 10), project(6, 0, 10), project(6, 3, 10), project(0, 3, 10)]);
const edge = pts([project(6, 3, 10), project(0, 3, 10)]);
const edgeR = pts([project(6, 0, 10), project(6, 3, 10)]);

const Sign: React.FC<{ x: number; y: number; z: number; text: string; color: string }> = ({ x, y, z, text, color }) => {
  const [px, py] = project(x, y, z);
  return (
    <g className="holo-pulse">
      <line x1={px} y1={py + 2} x2={px} y2={py + 16} stroke={color} strokeOpacity={0.7} />
      <text x={px} y={py - 4} textAnchor="middle" fill={color} fontSize={15} fontWeight={700} className="font-display">{text}</text>
    </g>
  );
};

const FinanceBackdrop: React.FC<{ dim: boolean; chispa?: boolean }> = ({ dim, chispa = false }) => (
  <CityBackdrop dim={dim}>
    {/* Lifted 60 units so the longer intro caption never covers the plaza or Mira on a phone. */}
    <g transform={`translate(${OX} ${OY - 60})`}>
      <IsoBlock x={0} y={0} w={6} d={3} h={10} base="#323C94" windows={false} />
      <polygon points={plazaTop} fill="#3F4AB0" fillOpacity={0.55} />
      <polyline points={edge} fill="none" stroke="#60A5FA" strokeWidth={2.5} strokeOpacity={0.9} />
      <polyline points={edgeR} fill="none" stroke="#60A5FA" strokeWidth={2.5} strokeOpacity={0.9} />
      {/* the two shops */}
      <IsoBlock x={0.3} y={0.3} w={1.5} d={1.5} h={36} z={10} base="#3A3F9E" glow="#FBBF24" seed={31} />
      <IsoBlock x={4.2} y={0.3} w={1.5} d={1.5} h={28} z={10} base="#3A3F9E" glow="#FB923C" seed={32} />
      <Sign x={1.05} y={1.05} z={58} text="Harbor Cafe" color="#FBBF24" />
      <Sign x={4.95} y={1.05} z={50} text="Dock Bakery" color="#FB923C" />
    </g>
    <Figure x={500} y={332} color="#60A5FA" name="Mira" nameColor="#60A5FA" />
    {/* Chispa, the bank's simulated assistant: a spark hovering above the plaza, clear of the shops and of Mira's label. */}
    {chispa && (
      <g transform="translate(540 196)" className="arrival-rise">
        <g className="iso-float">
          <circle cx="0" cy="0" r="30" fill="url(#ab-glow)" />
          <path d="M0 -22 L5 -5 L22 0 L5 5 L0 22 L-5 5 L-22 0 L-5 -5 Z" fill="#22D3EE" />
          <circle cx="0" cy="0" r="4" fill="#E8ECFF" />
        </g>
        <rect x="-34" y="-58" width="68" height="22" rx="11" fill="#0B1030" fillOpacity={0.9} stroke="#22D3EE" strokeOpacity={0.8} />
        <text x="0" y="-42" textAnchor="middle" fill="#22D3EE" fontSize={14} fontWeight={700} className="font-display">Chispa</text>
      </g>
    )}
  </CityBackdrop>
);

export default React.memo(FinanceBackdrop);
