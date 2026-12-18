// Prompt builder logic for Chispa. Pure functions, no network. Spec: docs/learning/01b-genai-assistant.md
// Erasable TypeScript only, so the self-check runs on plain Node.
import type { Confidence } from '../content/types.ts';
import type { ChipId, PromptChip, Tier } from '../content/genai.ts';
import { BASE_LINE, TIER_LINE } from '../content/genai.ts';
import type { FinanceRecord } from './finance.ts';

export const REQUIRED: ChipId[] = ['DATA', 'GOAL', 'CONSTRAINTS', 'FORMAT', 'CHECK'];

/** First rule that matches wins: a leading line, then no data, then all five good chips, else partial. */
export const scoreTier = (on: ChipId[]): Tier => {
  if (on.includes('LEAD')) return 'leading';
  if (!on.includes('DATA')) return 'none';
  return REQUIRED.every(c => on.includes(c)) ? 'good' : 'partial';
};

/** The live prompt: one line per chip that is on, plus the fixed base line, in the spec's order. */
export const assemblePrompt = (chips: PromptChip[], on: ChipId[], base = BASE_LINE): string[] =>
  [...chips.filter(c => on.includes(c.id)).map(c => ({ order: c.order, text: c.line })), base]
    .sort((a, b) => a.order - b.order)
    .map(l => l.text);

/** The "What changed" panel: the tier line, then missing chips (not for good or leading), then decoys that are on. */
export const whatChanged = (chips: PromptChip[], on: ChipId[], tier: Tier): string[] => {
  const lines = [TIER_LINE[tier]];
  if (tier !== 'good' && tier !== 'leading') {
    for (const c of chips) if (!on.includes(c.id) && c.missingNote) lines.push(c.missingNote);
  }
  for (const c of chips) if (on.includes(c.id) && c.onNote) lines.push(c.onNote);
  return lines;
};

/** The wrong belief a failed prompt shows, for the Watch line. Leading first, then missing data, goal and limits, check, then decoys. */
export const beliefOf = (chips: PromptChip[], on: ChipId[]): string | undefined => {
  if (on.includes('LEAD')) return 'GM3';
  const missing = (id: ChipId) => !on.includes(id);
  if (missing('DATA')) return 'GM4';
  if (missing('GOAL') || missing('CONSTRAINTS') || missing('FORMAT')) return 'GM5';
  if (missing('CHECK')) return 'GM7';
  if (on.includes('FILLER')) return 'GM2';
  if (on.includes('ROLE')) return 'GM1';
  return undefined;
};

export interface Send { on: ChipId[]; tier: Tier }

/**
 * One record per Send, so the shared skill rules apply: good on the first Send with no hint and not a guess is Strong,
 * good only on the second Send is Fragile, never good is Missed, and "sure" with a failed first Send is Watch.
 */
export const promptRecords = (chips: PromptChip[], sends: Send[], confidence: Confidence, hintsUsed: 0 | 1 | 2, questionId: 'g1' | 'g1b' = 'g1'): FinanceRecord[] =>
  sends.map((s, i) => ({
    questionId,
    skill: 'prompt_well',
    correct: s.tier === 'good',
    confidence,
    hintsUsed,
    misconception: s.tier === 'good' ? undefined : beliefOf(chips, s.on),
    variant: questionId !== 'g1' || i > 0,
  }));

/** Which version of the check question to serve: the one matching the answer the player earned. */
export const g2IdFor = (tier: Tier): string => `g2_${tier}`;
