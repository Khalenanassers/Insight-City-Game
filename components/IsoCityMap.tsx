import React, { useCallback, useState } from 'react';
import { DISTRICTS, isBuilt } from '../data/districts';
import type { District, Building } from '../data/districts';
import IsoBlock from './iso/IsoBlock';
import { project, pts, mix } from './iso/iso';
import type { Pt } from './iso/iso';

const PLATFORM = { w: 16, d: 11, h: 14 };
const PLOT = { size: 4, h: 3 };
const BASE_Z = PLATFORM.h + PLOT.h;

const COLORS = {
  platform: '#2A2478',
  plot: '#3A3290',
  building: '#3B3490',
  navy: '#141B4D',
  lavender: '#C4B5FD',
};

// Draw back to front. For boxes that do not overlap, the sum of the centre coordinates works.
// The z term makes parts stacked on top of a building draw after it.
const drawOrder = (b: Building) => 2 * b.x + b.w + 2 * b.y + b.d + (b.z ?? 0) * 0.05;

const roadPath = (points: Pt[]) => 'M' + points.map(p => p.join(',')).join(' L');

// Roads run in the gaps between plots. Dashed cyan lines move along them as "data flow".
const ROADS: Pt[][] = [
  [project(5.5, 0.5, PLATFORM.h), project(5.5, 10.5, PLATFORM.h)],
  [project(10.5, 0.5, PLATFORM.h), project(10.5, 10.5, PLATFORM.h)],
  [project(0.5, 5.5, PLATFORM.h), project(15.5, 5.5, PLATFORM.h)],
  [
    project(0.5, 0.5, PLATFORM.h),
    project(15.5, 0.5, PLATFORM.h),
    project(15.5, 10.5, PLATFORM.h),
    project(0.5, 10.5, PLATFORM.h),
    project(0.5, 0.5, PLATFORM.h),
  ],
];

// Back plots first, so front plots draw over them.
const SORTED_DISTRICTS = [...DISTRICTS].sort((a, b) => a.plot.x + a.plot.y - (b.plot.x + b.plot.y));

interface DistrictGroupProps {
  district: District;
  onSelect: (name: string) => void;
  onActive: (id: string | null) => void;
  interactive: boolean;
  done: boolean;
}

const DistrictGroup: React.FC<DistrictGroupProps> = React.memo(({ district, onSelect, onActive, interactive, done }) => {
  const { plot, accent, buildings } = district;
  const bodyAccent = mix(accent, COLORS.navy, 0.6);

  const plotTop = pts([
    project(plot.x, plot.y, BASE_Z),
    project(plot.x + PLOT.size, plot.y, BASE_Z),
    project(plot.x + PLOT.size, plot.y + PLOT.size, BASE_Z),
    project(plot.x, plot.y + PLOT.size, BASE_Z),
  ]);

  const ordered = buildings
    .map((b, i) => ({ b, i }))
    .sort((p, q) => drawOrder(p.b) - drawOrder(q.b));

  const choose = () => onSelect(district.name);

  // Decorative mode (landing page backdrop): same drawing, but not a control.
  const controlProps = interactive
    ? {
        className: 'iso-district',
        role: 'button',
        tabIndex: 0,
        'aria-label': `Select ${district.name}${done ? ', done' : ''}`,
        onClick: choose,
        onKeyDown: (e: React.KeyboardEvent) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            choose();
          }
        },
        onMouseEnter: () => onActive(district.id),
        onFocus: () => onActive(district.id),
        onMouseLeave: () => onActive(null),
        onBlur: () => onActive(null),
      }
    : {};

  return (
    <g style={{ '--accent': accent } as React.CSSProperties} {...controlProps}>
      <IsoBlock x={plot.x} y={plot.y} w={PLOT.size} d={PLOT.size} h={PLOT.h} z={PLATFORM.h} base={COLORS.plot} windows={false} />
      <polygon className="iso-rim" points={plotTop} fill="transparent" stroke={accent} strokeOpacity={0.45} strokeWidth={1.5} />
      <g className="iso-lift">
        {ordered.map(({ b, i }) => (
          <IsoBlock
            key={i}
            x={plot.x + b.x}
            y={plot.y + b.y}
            w={b.w}
            d={b.d}
            h={b.h}
            z={BASE_Z + (b.z ?? 0)}
            base={b.landmark || b.accent ? bodyAccent : COLORS.building}
            glow={b.landmark ? accent : undefined}
            seed={plot.x * 31 + plot.y * 17 + i}
            windows={b.windows !== false}
          />
        ))}
      </g>
    </g>
  );
});
DistrictGroup.displayName = 'DistrictGroup';

// Labels sit just in front of each plot's near corner. They are drawn in a separate top layer,
// so no building from a plot in front can cover them. Labels above the landmarks collided,
// because the landmarks of neighbouring plots overlap on screen.
const DistrictLabel: React.FC<{ district: District; done: boolean }> = React.memo(({ district, done }) => {
  // Normal labels hang below the plot's near corner. The Financial one sits above its tall tower instead,
  // because its corner is in the middle of the city, over other districts' buildings.
  const tower = district.labelOnTop ? district.buildings.find(b => b.landmark) : undefined;
  const [lx, ly] = tower
    ? project(tower.x + tower.w / 2, tower.y + tower.d / 2, BASE_Z + tower.h)
    : project(district.plot.x + PLOT.size, district.plot.y + PLOT.size, BASE_Z);
  const lead = tower ? -40 : 16; // the tower top is a wide diamond, so the pill clears its back edge
  const drop = tower ? -52 : 28;
  const built = isBuilt(district);
  const text = `${done ? '✓ ' : ''}${district.order}  ${district.shortName}`; // a mark with the colour, so progress is not colour alone
  const width = text.length * 8.6 + 24;
  return (
    <g pointerEvents="none">
      {/* Leader line from the plot's near corner down to the label, so each label clearly belongs to its plot. */}
      <line x1={lx} y1={ly} x2={lx} y2={ly + lead} stroke={district.accent} strokeWidth={1.5} strokeOpacity={0.9} />
      <circle cx={lx} cy={ly} r={3} fill={district.accent} />
      <g transform={`translate(${lx},${ly + drop})`}>
        <rect x={-width / 2} y={-14} width={width} height={28} rx={14} fill="#0B1030" fillOpacity={0.92} stroke={district.accent} strokeWidth={1.2} />
        <text textAnchor="middle" y={5} fontSize={14} fill="#E8ECFF" style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}>
          {text}
        </text>
        {built ? (
          // The one open district: a bright "Start here" tag under the label with an arrow up to it, pulsing so the eye finds it first.
          <g transform="translate(0,30)" className="holo-pulse">
            <polygon points="-7,-4 7,-4 0,-13" fill="#22D3EE" />
            <rect x={-52} y={-4} width={104} height={26} rx={13} fill="#22D3EE" />
            <text textAnchor="middle" y={14} fontSize={14} fontWeight={700} fill="#0B1030">Start here</text>
          </g>
        ) : (
          // A work sign under the label: amber on navy with hazard stripes at both ends, wide enough that the text clears them.
          <g transform="translate(0,28)">
            <rect x={-86} y={-11} width={172} height={22} rx={4} fill="#0B1030" fillOpacity={0.92} stroke="#FBBF24" strokeWidth={1.2} />
            <rect x={-86} y={-11} width={12} height={22} fill="url(#iso-hazard)" />
            <rect x={74} y={-11} width={12} height={22} fill="url(#iso-hazard)" />
            <text textAnchor="middle" y={4} fontSize={11} fontWeight={700} fill="#FBBF24" style={{ letterSpacing: '0.05em' }}>UNDER CONSTRUCTION</text>
          </g>
        )}
      </g>
    </g>
  );
});
DistrictLabel.displayName = 'DistrictLabel';

interface IsoCityMapProps {
  onSelect?: (districtName: string) => void;
  /** Backdrop only: no labels, no panel, hidden from assistive tech, not clickable. */
  decorative?: boolean;
  /** Names of finished districts: they get a check mark. */
  completed?: string[];
}

const noop = () => {};

const IsoCityMap: React.FC<IsoCityMapProps> = ({ onSelect = noop, decorative = false, completed = [] }) => {
  const [activeId, setActiveId] = useState<string | null>(null);
  const onActive = useCallback((id: string | null) => setActiveId(id), []);
  const active = DISTRICTS.find(d => d.id === activeId) ?? null;

  const platformTop = pts([
    project(0, 0, PLATFORM.h),
    project(PLATFORM.w, 0, PLATFORM.h),
    project(PLATFORM.w, PLATFORM.d, PLATFORM.h),
    project(0, PLATFORM.d, PLATFORM.h),
  ]);

  return (
    <div className="w-full">
      <svg
        viewBox="-360 -150 880 640"
        className={decorative ? 'w-full h-auto' : 'w-full h-auto max-h-[72vh]'}
        {...(decorative
          ? { 'aria-hidden': true }
          : { role: 'group', 'aria-label': 'Isometric map of the six Insight City districts' })}
      >
        <defs>
          <pattern id="iso-hazard" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="8" height="8" fill="#0B1030" />
            <rect width="4" height="8" fill="#FBBF24" />
          </pattern>
          <filter id="iso-soft" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="34" />
          </filter>
        </defs>
        <ellipse cx={80} cy={300} rx={470} ry={150} fill="#8B5CF6" fillOpacity={0.16} filter="url(#iso-soft)" />

        <g className="iso-float">
        <IsoBlock x={0} y={0} w={PLATFORM.w} d={PLATFORM.d} h={PLATFORM.h} base={COLORS.platform} windows={false} />
        <polygon points={platformTop} fill="none" stroke={COLORS.lavender} strokeOpacity={0.35} strokeWidth={1.5} />
        {ROADS.map((road, i) => (
          <path key={i} d={roadPath(road)} fill="none" stroke="#22D3EE" strokeOpacity={0.6} strokeWidth={1.6} className="iso-flow" />
        ))}

        {SORTED_DISTRICTS.map(d => (
          <DistrictGroup key={d.id} district={d} onSelect={onSelect} onActive={onActive} interactive={!decorative} done={completed.includes(d.name)} />
        ))}
        {!decorative && DISTRICTS.map(d => (
          <DistrictLabel key={d.id} district={d} done={completed.includes(d.name)} />
        ))}
        </g>
      </svg>

      {!decorative && (
      <div className="min-h-[76px] text-center px-4 max-w-sm mx-0 sticky left-0 w-[calc(100vw-2rem)] md:mx-auto md:static md:w-auto" aria-live="polite">
        {active ? (
          <>
            <p className="font-display text-lg" style={{ color: active.accent }}>
              {active.order}. {active.name}
            </p>
            <p className="text-ink/80">{active.description}</p>
            {!isBuilt(active) && <p className="text-warn font-semibold">Under construction. It opens after player feedback.</p>}
          </>
        ) : (
          <p className="text-ink/70">Start with the Financial District, it is the one that is open. Point at any district to see what it will test.</p>
        )}
      </div>
      )}
    </div>
  );
};

export default IsoCityMap;
