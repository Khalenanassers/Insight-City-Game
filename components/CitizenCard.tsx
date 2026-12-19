import React from 'react';
import type { Profile, SkillLevel } from '../engine/dana';

interface CitizenCardProps {
  name: string;
  profile: Profile;
  skills: { label: string; level: SkillLevel }[];
}

const LEVEL_TEXT: Record<Profile, string> = { new: 'Newcomer', steady: 'Resident', strong: 'Local' };
// Word and mark together, so the state is never colour alone.
const SKILL_BADGE: Record<SkillLevel, { mark: string; text: string; cls: string }> = {
  solid: { mark: '✓', text: 'Solid', cls: 'text-success' },
  shaky: { mark: '~', text: 'Practice more', cls: 'text-warn' },
  new: { mark: '○', text: 'Not tried', cls: 'text-ink/70' },
};

const CitizenCard: React.FC<CitizenCardProps> = ({ name, profile, skills }) => (
  <section
    aria-label={`Citizen card for ${name}`}
    className="w-full max-w-sm mx-auto bg-surface border-2 border-cyan rounded-xl p-5 text-left shadow-2xl animate-slide-in-up"
  >
    <p className="text-xs tracking-widest uppercase text-cyan font-semibold">Insight City citizen ID</p>
    <p className="font-display text-2xl font-bold text-lavender mt-1">{name}</p>
    <p className="text-ink mb-3">Level: <span className="font-semibold">{LEVEL_TEXT[profile]}</span></p>
    {skills.length === 0 && <p className="text-ink/80">You earn your skills in the six districts.</p>}
    <ul className="space-y-2">
      {skills.map(s => (
        <li key={s.label} className="flex items-center justify-between gap-3 text-ink">
          <span>{s.label}</span>
          <span className={`font-semibold whitespace-nowrap ${SKILL_BADGE[s.level].cls}`}>
            <span aria-hidden="true">{SKILL_BADGE[s.level].mark} </span>{SKILL_BADGE[s.level].text}
          </span>
        </li>
      ))}
    </ul>
  </section>
);

export default CitizenCard;
