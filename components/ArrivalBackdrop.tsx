import React from 'react';
import CityBackdrop, { Figure, OX, OY } from './CityBackdrop';
import IsoBlock from './iso/IsoBlock';
import { Lamp } from './iso/Street';
import { project, pts } from './iso/iso';

// The arrival: a lit station platform with a safety strip, a three carriage train that slides in,
// the player stepping out, and Dana as a hologram. Then the view settles up to the towers.
interface ArrivalBackdropProps {
  playerName: string;
  showDana: boolean; // Dana appears once she speaks
  lit: boolean; // the tutorial is done, the city lights up
}

const platTop = pts([project(0, 0, 10), project(6, 0, 10), project(6, 3, 10), project(0, 3, 10)]);
const strip = pts([project(0, 2.7, 10), project(6, 2.7, 10), project(6, 3, 10), project(0, 3, 10)]);
const edge = pts([project(6, 3, 10), project(0, 3, 10)]);
const edgeR = pts([project(6, 0, 10), project(6, 3, 10)]);
const rails = pts([project(-8, -0.6, 0), project(6.5, -0.6, 0), project(6.5, -0.45, 0), project(-8, -0.45, 0)]);

// Sleepers across the rails.
const SLEEPERS = Array.from({ length: 19 }, (_, i) => {
  const x = -8 + i * 0.8;
  return { a: project(x, -0.95, 0), b: project(x, -0.1, 0) };
});

// A carriage: a lit block with a door on the platform side.
const Carriage: React.FC<{ x: number; seed: number }> = ({ x, seed }) => {
  const door = pts([project(x + 1.3, -0.5, 24), project(x + 1.9, -0.5, 24), project(x + 1.9, -0.5, 2), project(x + 1.3, -0.5, 2)]);
  return (
    <g>
      <IsoBlock x={x} y={-2} w={3.2} d={1.5} h={28} base="#3A3F9E" glow="#22D3EE" seed={seed} />
      <polygon points={door} fill="#22D3EE" fillOpacity={0.35} stroke="#22D3EE" strokeOpacity={0.9} strokeWidth={1.2} />
    </g>
  );
};

const ArrivalBackdrop: React.FC<ArrivalBackdropProps> = ({ playerName, showDana, lit }) => (
  <CityBackdrop lit={lit} tilt>
    <g transform={`translate(${OX} ${OY})`}>
      <polygon points={rails} fill="#4B3F9E" />
      {SLEEPERS.map((s, i) => <line key={i} x1={s.a[0]} y1={s.a[1]} x2={s.b[0]} y2={s.b[1]} stroke="#4B3F9E" strokeWidth={2} />)}
      <g className="train-slide">
        <Carriage x={-6.6} seed={9} />
        <Carriage x={-3.2} seed={10} />
        <Carriage x={0.2} seed={11} />
      </g>
      <IsoBlock x={0} y={0} w={6} d={3} h={10} base="#323C94" windows={false} />
      <polygon points={platTop} fill="#3F4AB0" fillOpacity={0.55} />
      <polygon points={platTop} fill="url(#ab-dots)" opacity={0.7} />
      <polygon points={strip} fill="#FBBF24" fillOpacity={0.9} />
      <polyline points={edge} fill="none" stroke="#22D3EE" strokeWidth={2.5} strokeOpacity={0.9} />
      <polyline points={edgeR} fill="none" stroke="#22D3EE" strokeWidth={2.5} strokeOpacity={0.9} />
      {/* a bench */}
      <IsoBlock x={4.3} y={1.6} w={1.3} d={0.4} h={7} z={10} base="#4B3F9E" windows={false} />
    </g>

    {/* lamps at both ends of the platform and the station sign */}
    <Lamp x={OX + project(0, 3, 10)[0]} y={OY + project(0, 3, 10)[1]} h={64} />
    <Lamp x={OX + project(6, 3, 10)[0]} y={OY + project(6, 3, 10)[1]} h={64} />
    <g transform={`translate(${OX + project(5.4, 1.4, 10)[0]} ${OY + project(5.4, 1.4, 10)[1]})`} className="holo-pulse">
      <line x1="0" y1="0" x2="0" y2="-104" stroke="#0B1030" strokeWidth={4} />
      <rect x="-48" y="-132" width="96" height="26" rx="13" fill="#0B1030" fillOpacity={0.92} stroke="#22D3EE" strokeWidth={1.4} />
      <text x="0" y="-114" textAnchor="middle" fill="#22D3EE" fontSize={13} fontWeight={700} className="font-display">Insight City</text>
    </g>

    {/* Both characters leave the stage when the ID card shows. */}
    {!lit && (
      <g className="step-off">
        <Figure x={462} y={372} color="#C4B5FD" name={playerName} />
      </g>
    )}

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
