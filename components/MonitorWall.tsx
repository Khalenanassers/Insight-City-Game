import React from 'react';
import { rand } from './iso/iso';

// A wall of monitors that is deliberately too much: tickers, charts that disagree, headlines that
// contradict each other, an AI that is always sure. It is the problem the game teaches you to read.
// Decorative only: aria-hidden, and every animation stops under prefers-reduced-motion.

const C = { up: '#34D399', down: '#FB7185', cyan: '#22D3EE', amber: '#FBBF24', lav: '#C4B5FD' };

const Panel: React.FC<{ title: string; color: string; i: number; extra?: string; children: React.ReactNode }> = ({ title, color, i, extra = '', children }) => (
  <div className={`relative overflow-hidden rounded-md border bg-deep/75 p-2 ${extra}`} style={{ borderColor: `${color}55` }}>
    <div className="flex items-center gap-1.5 mb-1.5 text-xs font-bold tracking-widest" style={{ color }}>
      <span className="w-2 h-2 rounded-full wall-blink" style={{ background: color, animationDelay: `${(rand(i + 3) * 2).toFixed(1)}s` }} />
      {title}
    </div>
    {children}
  </div>
);

const Row: React.FC<{ label: string; value: string; up: boolean; i: number }> = ({ label, value, up, i }) => (
  <div className="flex justify-between text-xs font-mono leading-5">
    <span className="text-ink/80">{label}</span>
    <span className="wall-flicker font-bold" style={{ color: up ? C.up : C.down, animationDelay: `${(rand(i * 7) * 3).toFixed(1)}s` }}>{up ? '▲' : '▼'} {value}</span>
  </div>
);

const Spark: React.FC<{ seed: number; color: string }> = ({ seed, color }) => {
  const pts = Array.from({ length: 16 }, (_, k) => `${k * 8},${(34 - rand(seed * 13 + k) * 30).toFixed(1)}`).join(' ');
  return (
    <svg viewBox="0 0 120 38" className="w-full h-10">
      <polyline points={pts} fill="none" stroke={color} strokeWidth={2} pathLength={100} className="wall-draw" />
    </svg>
  );
};

const Bars: React.FC<{ seed: number; color: string }> = ({ seed, color }) => (
  <div className="flex items-end gap-1 h-10">
    {Array.from({ length: 9 }, (_, k) => (
      <span key={k} className="flex-1 rounded-sm wall-bar" style={{ height: `${20 + rand(seed + k * 3) * 80}%`, background: color, animationDelay: `${(rand(seed + k) * 2).toFixed(1)}s` }} />
    ))}
  </div>
);

const PANELS: { title: string; color: string; node: (i: number) => React.ReactNode; phone?: boolean }[] = [
  { title: 'MARKETS', color: C.up, phone: true, node: i => (<><Row i={i} label="S&P 500" value="5,412  +1.2%" up /><Row i={i + 1} label="OIL" value="81.3  -2.1%" up={false} /><Row i={i + 2} label="BTC" value="67,204  +4.8%" up /></>) },
  { title: 'BREAKING', color: C.down, phone: true, node: () => (<><p className="text-xs font-bold text-ink leading-4">Coffee cures everything, experts say</p><p className="text-xs text-ink/80 leading-4 mt-1">NEW STUDY: coffee harmful</p></>) },
  { title: 'SALES Q3', color: C.cyan, phone: true, node: () => <Spark seed={3} color={C.cyan} /> },
  { title: 'AI SAYS', color: C.lav, phone: true, node: () => (<p className="text-xs text-ink leading-4 rounded bg-surface/80 p-1.5">I am 100% sure. Source: trust me.</p>) },
  { title: 'POLL', color: C.amber, phone: true, node: () => (<><p className="text-xs font-mono text-ink leading-4">73% agree</p><p className="text-xs font-mono text-ink leading-4">58% disagree</p><p className="text-xs font-mono font-bold" style={{ color: C.amber }}>total 131%</p></>) },
  { title: 'GROWTH', color: C.up, phone: true, node: () => <Bars seed={5} color={C.up} /> },
  { title: 'HEALTH', color: C.down, phone: true, node: () => (<p className="font-display text-2xl font-bold wall-flicker" style={{ color: C.down }}>+300% risk!</p>) },
  { title: 'JOBS', color: C.cyan, phone: true, node: () => (<><Row i={9} label="Unemployment" value="3.1%" up={false} /><Row i={10} label="Unemployment" value="5.4%" up /></>) },
  { title: 'TRENDING', color: C.lav, node: () => (<><p className="text-xs font-mono text-ink leading-4">#nobodyknows 2.1M</p><p className="text-xs font-mono text-ink leading-4">#fact? 980K</p></>) },
  { title: 'WEATHER', color: C.amber, node: () => (<><p className="text-xs font-mono text-ink leading-4">Rain 80%</p><p className="text-xs font-mono text-ink leading-4">Sun 90%</p></>) },
  { title: 'RISK INDEX', color: C.down, node: () => <Spark seed={8} color={C.down} /> },
  { title: 'VOTES', color: C.up, node: () => <Bars seed={11} color={C.amber} /> },
];

// The second set of monitors gets other names, so the wall does not look copied.
const ALT = ['STOCKS', 'FLASH', 'REVENUE', 'CHATBOT', 'SURVEY', 'TRADES', 'DIAGNOSIS', 'LABOUR', 'VIRAL', 'FORECAST', 'THREAT', 'BALLOTS'];

const HEADLINES = [
  'BREAKING: Prices up 8% and down 3%', 'Study of 12 people proves it', 'Chart shows 3x growth (axis starts at 280)',
  'AI: "Everyone agrees" (no source)', 'Experts split 50 / 50 / 50', 'One sunny week: climate over?', 'Sales up 2.8% looks like a boom',
];

const MonitorWall: React.FC<{ calm: boolean }> = ({ calm }) => (
  <div
    className="absolute inset-x-0 top-0 h-[78%] overflow-hidden pointer-events-none"
    aria-hidden="true"
    style={{ opacity: calm ? 0.12 : 1, filter: calm ? 'blur(3px)' : 'none', transition: 'opacity 0.7s ease, filter 0.7s ease' }}
  >
    <div className="overflow-hidden border-b border-cyan/30 bg-deep/80 py-1 [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="wall-marquee whitespace-nowrap text-xs font-mono text-amber font-bold">
        {[...HEADLINES, ...HEADLINES].map((h, i) => <span key={i} className="mx-6">{h}</span>)}
      </div>
    </div>
    <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2 p-2">
      {[...PANELS, ...PANELS].map((p, i) => (
        // the second set only shows on wide screens, with other numbers
        <div key={i} className={i >= PANELS.length ? 'hidden lg:block' : p.phone ? '' : 'hidden md:block'}>
          <Panel title={i >= PANELS.length ? ALT[i - PANELS.length] : p.title} color={p.color} i={i}>{p.node(i + (i >= PANELS.length ? 40 : 0))}</Panel>
        </div>
      ))}
    </div>
    {/* a soft dark pool behind the welcome card, so the card wins over the wall */}
    <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 55% 55% at 50% 42%, rgba(11,16,48,0.78), rgba(11,16,48,0) 100%)' }} />
    {/* fade the wall into the city below it */}
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-b from-transparent to-deep" />
  </div>
);

export default React.memo(MonitorWall);
