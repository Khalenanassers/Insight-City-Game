import React, { useEffect, useRef, useState } from 'react';
import { DISTRICTS, isBuilt } from '../data/districts';
import type { District } from '../data/districts';
import IsoCityMap from './IsoCityMap';

interface DistrictSelectionProps {
    onSelect: (districtName: string) => void;
    completed?: string[]; // district names the player has finished
}

// Phone layout: a list of cards. The isometric map takes over from the md breakpoint up.
const DistrictCard: React.FC<{ district: District; onSelect: () => void; done?: boolean }> = ({ district, onSelect, done }) => {
    const Icon = district.icon;
    const built = isBuilt(district);
    return (
        <button
            onClick={onSelect}
            className="w-full flex items-center gap-4 bg-surface/80 border border-violet/30 p-4 rounded-lg text-ink text-left transition-colors duration-200 hover:border-cyan focus:outline-none focus:ring-4 focus:ring-cyan/50"
            aria-label={`Select ${district.name}${done ? ', done' : ''}`}
        >
            <Icon className="w-12 h-12 flex-shrink-0" style={{ color: district.accent }} />
            <span>
                <span className="block font-display text-base" style={{ color: district.accent }}>
                    {district.order}. {district.name}{done && <span className="ml-2 text-success text-sm">✓ Done</span>}
                    {built && !done && <span className="ml-2 text-sm font-bold text-deep bg-cyan rounded px-2 py-0.5">Start here</span>}
                    {!built && <span className="ml-2 text-xs font-bold text-warn border border-warn rounded px-1.5 py-0.5">UNDER CONSTRUCTION</span>}
                </span>
                <span className="block text-sm text-ink/80">{district.description}</span>
            </span>
        </button>
    );
};

const DistrictSelection: React.FC<DistrictSelectionProps> = ({ onSelect, completed = [] }) => {
    // On a phone the map is wider than the screen. Start centred, the player can pan sideways.
    const pan = useRef<HTMLDivElement>(null);
    useEffect(() => {
        const el = pan.current;
        if (el) el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    }, []);

    // Picking a district that is not built yet explains why nothing happens, and points to the open one.
    const [notice, setNotice] = useState<string | null>(null);
    const choose = (name: string) => {
        const d = DISTRICTS.find(x => x.name === name);
        if (d && !isBuilt(d)) { setNotice(`${d.name} is under construction. Start with the Financial District.`); return; }
        setNotice(null);
        onSelect(name);
    };

    return (
        <div
            className="bg-city relative w-full min-h-screen flex flex-col items-center px-4 pt-16 pb-6 md:pb-8 text-ink animate-fade-in"
        >
            <div className="text-center mb-4 md:mb-2">
                <h1 className="font-display text-3xl md:text-4xl font-bold text-lavender mb-2">
                    Choose Your Next Challenge
                </h1>
                <p className="text-lg text-ink/80">
                    Each district will test a different aspect of your data literacy.
                </p>
            </div>

            <div ref={pan} className="w-full max-w-6xl overflow-x-auto md:overflow-visible">
                <div className="min-w-[720px] md:min-w-0">
                    <IsoCityMap onSelect={choose} completed={completed} />
                </div>
            </div>

            <p role="status" className="min-h-6 text-center text-warn font-semibold mb-2">{notice}</p>
            <p className="md:hidden text-sm text-ink/70 mt-1 mb-2">Drag the map sideways, or pick from the list.</p>
            <div className="md:hidden grid grid-cols-1 gap-3 w-full max-w-xl">
                {DISTRICTS.map(district => (
                    <DistrictCard key={district.id} district={district} done={completed.includes(district.name)} onSelect={() => choose(district.name)} />
                ))}
            </div>
        </div>
    );
};

export default DistrictSelection;
