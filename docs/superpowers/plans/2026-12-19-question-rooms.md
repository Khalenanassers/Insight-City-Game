# Question Rooms Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the floating question card with a small SVG/CSS room per question: the chart on a wall screen, answers as pads on the floor, feedback from Dana, so questions feel interactive without touching colours, style or the city.

**Architecture:** A new `RoomStage` component draws a room (ceiling, back wall, floor, CSS perspective) in the existing palette and exposes three slots: wall, desk, pads. `QuestionCard` keeps all grading logic (`decide`, hints, loan confirm) and only changes its layout through `RoomStage`. Pure state mapping lives in `engine/room.ts` so it is testable on plain Node. The hero room is tutorial question 1; once approved at real size, the same component is rolled out to every question screen.

**Tech Stack:** React 19, TypeScript, Tailwind v4 tokens in `index.css`, Recharts (unchanged). No new dependencies.

**Spec:** `docs/superpowers/specs/2026-12-19-question-rooms-design.md`

## Global Constraints

- JS under 260 kB gzip (now 237.4), CSS under 30 kB gzip (now 7.6). Checked by `npm run check`.
- No CDN, no three.js, no new npm packages. Palette tokens only (`index.css` `@theme`): `deep #0B1030`, `navy #141B4D`, `surface #1E2766`, `violet #8B5CF6`, `lavender #C4B5FD`, `cyan #22D3EE`, `ink #E8ECFF`, `success #34D399`, `error #FB7185`.
- Do not change the arrival scene art, `CityBackdrop`, the district map, `content/`, or Dana's grading rules in `engine/dana.ts`.
- Every new screen: keyboard access, `prefers-reduced-motion` (glides become cuts, nothing stays hidden), tap targets at least 44 px, one h1, text at least 16 px in questions. Any new colour pair goes into `scripts/contrast.mjs` in the same task.
- Engine files use erasable TypeScript only and `.ts` import extensions so `node --experimental-strip-types` runs them.
- Writing: plain words, no em dashes. Commit messages name the step and end with the Claude co-author line. Work on a feature branch, never force push.

## Review Focus

- A question with no chart, table or quote (Chispa `G3_QUESTION`) must still render a room with pads only, with no empty wall.
- Loan questions: an option is "selected" (previewed) before "Confirm decision" grades it; the pad must show selected, not right or wrong, until confirmed.
- After answering, the correct pad shows right even when the player picked another; the picked wrong pad shows wrong; the rest dim.
- Long text on the wall (the LLM `quote`, 4 column finance tables) must not overflow at 390 wide.
- Keyboard order is wall, desk, pads, Continue. Escape leaves wall focus. No keyboard trap.
- With the OS reduced-motion setting on, the stamp and entry push-in still end in the final visible state.
- The Back/Exit and Pause motion buttons stay visible and unobstructed on top of the room.

---

### Task 1: Pad state logic

**Files:**
- Create: `engine/room.ts`
- Create: `engine/room.check.ts`
- Modify: `package.json` (add `&& node --experimental-strip-types engine/room.check.ts` to `test:engine`)

**Interfaces:**
- Produces:
  - `type PadState = 'idle' | 'selected' | 'right' | 'wrong' | 'dim'`
  - `type Station = 'wall' | 'desk' | 'pads'`
  - `padState(id: OptionId, s: { answered: boolean; picked: OptionId | null; selected: OptionId | null; correct: OptionId }): PadState`
  - `stationsFor(q: Question): Station[]` — `'wall'` first if the question has `chart`, `table` or `quote`; `'desk'` next if it has `loan`; `'pads'` always last.

- [ ] **Step 1: Write the failing check** in `engine/room.check.ts`, importing from `./room.ts` and `../content/types.ts`. Assert, with `node:assert/strict`:
  - Not answered, nothing selected: `padState('A', {answered:false, picked:null, selected:null, correct:'D'})` is `'idle'`; with `selected:'A'` it is `'selected'`, and `'B'` stays `'idle'`.
  - Answered, picked `'C'`, correct `'D'`: `'D'` is `'right'`, `'C'` is `'wrong'`, `'A'` is `'dim'`.
  - Answered, picked `'D'` (correct): `'D'` is `'right'`, every other id `'dim'`.
  - `stationsFor` on a question with only `chart` gives `['wall','pads']`; with `quote` only gives `['wall','pads']`; with none of the three gives `['pads']`; with `chart` and `loan` gives `['wall','desk','pads']`.
  - End with `console.log('room: all checks passed')`.
- [ ] **Step 2: Run to verify it fails.** Run: `node --experimental-strip-types engine/room.check.ts`. Expected: fails, `./room.ts` not found.
- [ ] **Step 3: Implement** `engine/room.ts` with the signatures above. Plain conditionals, no classes.
- [ ] **Step 4: Run to verify it passes.** Run: `npm run test:engine`. Expected: five lines ending `room: all checks passed`.
- [ ] **Step 5: Commit** `engine/room.ts engine/room.check.ts package.json` with message "Add room pad state logic".

### Task 2: RoomStage and the hero room (tutorial question 1)

**Files:**
- Create: `components/RoomStage.tsx`
- Create: `components/AnswerPad.tsx`
- Modify: `components/QuestionCard.tsx`
- Modify: `components/ArrivalScene.tsx` (pass `layout="room"` for the tutorial questions; render no `AuroraBackdrop` in the QUESTION stage)
- Modify: `index.css` (room classes)

**Interfaces:**
- Consumes: `padState`, `stationsFor` from Task 1.
- Produces:
  - `RoomStage: React.FC<{ stations: Station[]; wall?: React.ReactNode; desk?: React.ReactNode; pads: React.ReactNode; guide?: React.ReactNode; children?: React.ReactNode }>` — draws ceiling, back wall, floor and renders each slot in place. The wall slot renders only if `'wall'` is in `stations`, the desk only if `'desk'` is.
  - `AnswerPad: React.FC<{ letter: string; text: string; state: PadState; disabled: boolean; onPick: () => void }>` — a `<button>`, 44 px minimum height, shows ✓ for right and ✗ for wrong (not colour alone), `aria-label` includes the state for right and wrong.
  - `QuestionCard` gains `layout?: 'card' | 'room'`, default `'card'`.

- [ ] **Step 1: Add `.room`, `.room-ceiling`, `.room-wall`, `.room-floor`, `.room-desk`, `.room-pads`, `.pad`, `.pad-selected`, `.pad-right`, `.pad-wrong`, `.pad-dim` to `index.css`.** Wall: `navy` panel with a thin `violet` rim and soft `lavender` inner glow. Floor: `surface`-to-`deep` gradient with the `violet` 16% tile grid, tilted with `transform: perspective(900px) rotateX(55deg)`. Pads: floor tiles, `cyan` border when selected, `success` fill glow on right, `error` on wrong, `opacity: 0.5` when dim. Right pad plays the existing `stamp-in` keyframe on its ✓.
- [ ] **Step 2: Implement `RoomStage` and `AnswerPad`** per the interfaces. On a 390 wide screen the room stacks wall, desk, pads vertically and the floor perspective flattens (media query), so nothing overflows.
- [ ] **Step 3: In `QuestionCard`, when `layout === 'room'`,** compute `padState` per option and render through `RoomStage`: chart, table, quote and the probe line into `wall`; `LoanPanel` and Confirm into `desk`; shuffled options as `AnswerPad` into `pads`; hints, the feedback block and Continue below the pads. Grading stays in `handleAnswer`/`decide`, unchanged. The `'card'` layout is unchanged.
- [ ] **Step 3b: In `ArrivalScene`, pass `layout="room"` and drop `AuroraBackdrop` for the QUESTION stage** (the room is the backdrop). Do not touch the other stages.
- [ ] **Step 4: Verify.** Run: `npm run check`. Expected: exits 0, JS under 260 kB gzip. Then in the browser pane run the tutorial through question 1: pads work, a wrong tap dims the others and shows ✓ on the correct pad, Continue advances.
- [ ] **Step 5: Show the user a 1280 and a 390 screenshot of the hero room and wait for approval before any rollout.** Do not start Task 5 until they approve the look.
- [ ] **Step 6: Commit** the five files with message "Add question room and hero room for tutorial question 1".

### Task 3: Wall focus and entry glide

**Files:**
- Modify: `components/RoomStage.tsx`
- Modify: `components/QuestionCard.tsx`
- Modify: `index.css`

**Interfaces:**
- Consumes: `RoomStage` from Task 2.
- Produces: `RoomStage` prop `focused?: boolean` and `onFocusChange?: (f: boolean) => void`.

- [ ] **Step 1: Entry push-in.** Add `.room-enter` (transform scale 0.94 to 1 and opacity 0 to 1 over 0.5 s) applied once on mount. Under `prefers-reduced-motion` it ends instantly in the final state (the existing global rule already shortens durations; confirm nothing starts hidden).
- [ ] **Step 2: Wall focus.** Tapping the wall (a `<button>` wrapping the wall content with `aria-pressed={focused}` and `aria-label="Enlarge the chart"`) sets focus; the wall scales to fill most of the room and the floor and pads fade to 30%. Tapping again, a visible "Back to room" button (44 px), or Escape clears it. While focused, bar taps still probe values.
- [ ] **Step 3: Verify.** Run: `npm run check`, then in the browser at 1280 and 390: tap the wall to enlarge, press Escape to return, Tab order is wall, pads, Continue, nothing traps focus.
- [ ] **Step 4: Commit** with message "Add room entry glide and wall focus".

### Task 4: Dana as the guide

**Files:**
- Create: `components/DanaBeacon.tsx`
- Modify: `components/QuestionCard.tsx`
- Modify: `index.css`

**Interfaces:**
- Produces: `DanaBeacon: React.FC<{ speaking?: boolean }>` — a small glowing ring in `cyan`, 40 px, with the label "Dana", reusing the arrival scene's hologram look. `aria-hidden` on the ring, the label is text.

- [ ] **Step 1: Implement `DanaBeacon`** as SVG with `cyan` and `lavender` only. `speaking` adds the existing `holo-pulse` animation (already stopped by reduced motion).
- [ ] **Step 2: In the room layout, move the feedback block** (`decision.line`, the fragile note, the sure-wrong note, Chispa `replies`) into a speech bubble next to `DanaBeacon`, passed through `RoomStage`'s `guide` slot. Keep `role="status"` and the success/error tints so contrast is unchanged. Hints also appear in the bubble as "Hint 1", "Hint 2".
- [ ] **Step 3: Verify.** Run: `npm run check`. In the browser, a right and a wrong answer both show Dana's line with the number that exposes the mistake, and a screen reader name is present (`ui-eval.js` `controlsWithoutName` empty).
- [ ] **Step 4: Commit** with message "Add Dana as the room guide".

### Task 5: Roll out to every question screen

**Files:**
- Modify: `components/ArrivalScene.tsx`, `components/FinanceScene.tsx`, `components/ChispaScene.tsx`, `components/QuestionCard.tsx`, `components/PromptBuilder.tsx`

- [ ] **Step 1: Tutorial question 2.** The quote renders on the wall via `stationsFor`; confirm the long assistant line wraps at 390.
- [ ] **Step 2: Financial District.** Pass `layout="room"` in `FinanceScene`; the line chart and table go on the wall, the loan slider and Confirm on the desk. Replace `AuroraBackdrop` with nothing in the question phase only (the intro `FinanceBackdrop` stays).
- [ ] **Step 3: Chispa.** `G2` and `G3_QUESTION` use `layout="room"`. `PromptBuilder` is framed as a terminal on the desk inside a `RoomStage` (wall empty is not allowed: pass `stations: ['desk']`). Its confidence step is unchanged.
- [ ] **Step 4: Make `'room'` the default layout and delete the old card markup and the `layout` prop** so there is one code path. Remove `AuroraBackdrop` imports that are now unused (keep the component file if `ChispaScene` or others still use it).
- [ ] **Step 5: Verify.** Run: `npm run check`. Play the whole flow in the browser: landing, name, arrival, tutorial, map, Financial District, Chispa, result card, with no console errors.
- [ ] **Step 6: Commit** with message "Roll the question room out to all questions".

### Task 6: Remove the crowd figures

**Files:**
- Modify: `components/iso/Street.tsx`

- [ ] **Step 1: Delete the `PEOPLE` array and its `.map` render,** and remove the now-unused `Person` and `PersonLook` imports. Keep `Palm`, `Lamp`, `Drone`. `Figure` (player, Dana, Mira) in `CityBackdrop` stays.
- [ ] **Step 2: Update the comment** at the top of `Street.tsx` ("and a few people") to match.
- [ ] **Step 3: Verify.** Run: `npm run check`, then look at the arrival and the name screens in the browser: no background crowd, player and Dana still present, city unchanged.
- [ ] **Step 4: Commit** with message "Remove background crowd figures".

### Task 7: Gates, docs and review

**Files:**
- Modify: `docs/art-direction.md` (add a short "Question rooms" section), `docs/quality-gates.md` (log the round), `CLAUDE.md` (structure and demo flow lines), `scripts/contrast.mjs` (only if a new colour pair was added)

- [ ] **Step 1: Browser gate.** Run `scripts/ui-eval.js` at 1440, 1024, 768 and 390 on a question room; every list empty, no horizontal overflow, one h1. Test keyboard only through one full question, and reduced motion on.
- [ ] **Step 2: Review gate.** Run `/code-review` at medium effort on the branch diff. Fix findings, three rounds at most.
- [ ] **Step 3: Docs.** Describe `RoomStage`, `AnswerPad`, `DanaBeacon`, `engine/room.ts` in `CLAUDE.md` Structure; add the room rules (one wall, one desk, pads on the floor, Dana the only guide) to `docs/art-direction.md`; log the round in `docs/quality-gates.md`.
- [ ] **Step 4: Final `npm run check`** exits 0. Report any open item with its reason.
- [ ] **Step 5: Commit** with message "Document question rooms and log the quality round".
