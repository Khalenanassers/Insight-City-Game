import React from 'react';
import CityBackdrop, { Figure, OX, OY } from './CityBackdrop';
import IsoBlock from './iso/IsoBlock';
import { project, pts } from './iso/iso';

// The arrival: a lit platform, a train that slides in, the player, and Dana as a hologram.
interface ArrivalBackdropProps {
  playerName: string;
  showDana: boolean; // Dana appears once she speaks
  dim: boolean; // a question card is on top
  lit: boolean; // the tutorial is done, the city lights up
}

const platTop = pts([project(0, 0, 10), project(6, 0, 10), project(6, 3, 10), project(0, 3, 10)]);
const edge = pts([project(6, 3, 10), project(0, 3, 10)]);
const edgeR = pts([project(6, 0, 10), project(6, 3, 10)]);
const rails = pts([project(-5, -0.6, 0), project(6.5, -0.6, 0), project(6.5, -0.45, 0), project(-5, -0.45, 0)]);

const ArrivalBackdrop: React.FC<ArrivalBackdropProps> = ({ playerName, showDana, dim, lit }) => (
  <CityBackdrop dim={dim} lit={lit}>
    <g transform={`translate(${OX} ${OY})`}>
      <polygon points={rails} fill="#4B3F9E" />
      <g className="train-slide">
        <IsoBlock x={-3} y={-2} w={7} d={1.5} h={30} base="#3A3F9E" glow="#22D3EE" seed={9} />
      </g>
      <IsoBlock x={0} y={0} w={6} d={3} h={10} base="#323C94" windows={false} />
      <polygon points={platTop} fill="#3F4AB0" fillOpacity={0.55} />
      <polyline points={edge} fill="none" stroke="#22D3EE" strokeWidth={2.5} strokeOpacity={0.9} />
      <polyline points={edgeR} fill="none" stroke="#22D3EE" strokeWidth={2.5} strokeOpacity={0.9} />
    </g>

    {/* Both characters leave the stage when the ID card shows. */}
    {!lit && <Figure x={462} y={372} color="#C4B5FD" name={playerName} />}

    {showDana && !lit && (
      <g transform="translate(548 372)" className="arrival-rise">
        <ellipse cx="0" cy="2" rx="30" ry="11" fill="none" stroke="#22D3EE" strokeWidth={2} strokeOpacity={0.9} />
        <ellipse cx="0" cy="2" rx="20" ry="7" fill="#22D3EE" fillOpacity={0.25} />
        <polygon points="-22,0 22,0 12,-80 -12,-80" fill="url(#ab-beam)" />
        <g className="iso-float">
          <circle cx="0" cy="-70" r="30" fill="url(#ab-glow)" />
          <circle cx="0" cy="-70" r="13" fill="#22D3EE" />
          <circle cx="-4" cy="-74" r="4" fill="#E8ECFF" opacity={0.9} />
          <ellipse cx="0" cy="-70" rx="24" ry="8" fill="none" stroke="#C4B5FD" strokeWidth={1.5} strokeOpacity={0.9} />
        </g>
        <text x="0" y="28" textAnchor="middle" fill="#22D3EE" fontSize={16} fontWeight={700} className="font-display">Dana</text>
      </g>
    )}
  </CityBackdrop>
);

export default React.memo(ArrivalBackdrop);
