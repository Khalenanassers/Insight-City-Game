# CLAUDE.md: Insight City

Web game that teaches data literacy. The player arrives in a city that runs on data, completes district challenges, and earns citizenship. Owner: Khalena.

## Goal of the current work
Improve the experience: isometric futuristic look (see `docs/art-direction.md`) and a real learning path (see `docs/learning/`).

## Stack
React 19, TypeScript, Vite 6, Recharts 3. Styling currently via Tailwind CDN (to be moved to npm).

## Commands
- `npm install` then `npm run dev` (port 3000)
- `npm run build`
- Status: dependencies not installed yet. Run the audit first (see rules).

## Structure
- `App.tsx`: owns `GameState`, switches scenes on `GameScene`.
- `types.ts`: `GameScene` enum and `GameState`.
- `components/`: one file per scene or UI piece. `DistrictSelection.tsx` holds the six district definitions.
- `docs/art-direction.md`: palette, isometric rules, motion, accessibility.
- `docs/learning/`: what the player learns at each stage. Source of truth for content.

## Hosting
GitHub Pages, deployed by `.github/workflows/deploy.yml` on every push to `main`. `vite.config.ts` sets `base` to `/Insight-City-Game/` only when `GITHUB_ACTIONS` is set, so local dev is unchanged. Pages on a private repo needs a paid GitHub plan. Otherwise make the repo public, or use Cloudflare Pages or Netlify.

## Dana, the in-game adaptive tutor
Rule-based, no network or API key. Spec in `docs/learning/dana-adaptive-tutor.md`.

## Subagents
- `learning-designer` (`.claude/agents/learning-designer.md`): owns the learning content. Use it to write or review question banks, misconceptions, hints and feedback, and to research data literacy pedagogy. It reads the docs, the code and Khalena's vault, and writes only to `docs/learning/`. It does not edit code.

## Demo
Scope and build order in `docs/demo-plan.md`.

## Rules for working here
1. Audit before install. Run the skill-safety-auditor on any new package and show the verdict. Install only after Khalena says yes.
2. No CDN scripts or fonts. Everything ships through npm or `public/`.
3. Content comes from `docs/learning/`. Do not invent questions that skip a stage's learning objectives.
4. Every new scene needs: keyboard access, `prefers-reduced-motion` handling, contrast check against the palette.
5. Reference images are moodboard only. Do not ship stock or third party art. All city art is drawn in code.
6. Test the flow in the browser (Playwright MCP) before calling a change done.

## Known issues
- Fixed and browser tested: dialogue typewriter dropped letters (`DialogueBox.tsx`). CDN scripts removed, Tailwind v4 and fonts now come from npm (`index.css`).
- Done: district map is isometric (`IsoCityMap.tsx`). Landing and name screens use the new palette; the landing page draws the same city as a dim backdrop (`IsoCityMap decorative`). The corrupt `InsightCity.tsx` is deleted.
- Done: tutorial scenes (`ArrivalScene`, `DialogueBox`, `TutorialQuestion`) use the new palette. Bars stay one color until the player answers (answer leak fixed), and answers carry a ✓ or ✗ mark, not color alone.
- Fixed: state merge (`recordAnswer` merges answers, score is derived) and save loading (resumes only from the district map). Not yet tested in the browser. No "reset progress" button exists.
- Done: arrival scene is drawn in code by `ArrivalBackdrop.tsx` (isometric platform and train, tower skyline, pinned holo labels, Dana as a hologram). `CityBackdrop.tsx` is the shared skyline (name screen, arrival, Finance). The landing page is `MonitorWall.tsx` over the dim city and calms when Begin is pressed. The isometric map shows at every width (phones pan sideways). The old `DataBits` floating text and the player/NPC person icons were deleted.
- Done: `QuestionCard.tsx` takes a `Question` (confidence step, 2 hints, Dana's `decide` drives feedback). `ArrivalScene` runs the 3 tutorial questions from `content/tutorial.ts` and sets the profile via `placement`. Intro is 2 clicks with a Skip button, bars can be tapped to read a value, and the citizen ID card (`CitizenCard.tsx`) shows level and 3 skills. Dana's model and profile are saved in `GameState`. Quality gates: `docs/quality-gates.md`, `npm run check`.
- Done: Financial District (`FinanceScene`, `FinanceResult`, `content/finance.ts`, `engine/finance.ts`): 5 skills, variants after a miss, axis toggle, loan slider (preview only), result card. Other districts are not built. Finished districts show a check mark on both the isometric map and the phone cards.
- Done: Chispa, the simulated assistant (`ChispaScene`, `PromptBuilder`, `ChispaIcon`, `content/genai.ts`, `engine/genai.ts`). Runs after the last Finance question: Dana introduces Chispa, g1 prompt builder (chips, max 2 Sends), g2 check the answer earned (version by tier), g3 plan with AI. Result card has an "AI skill" section; one Train next for the whole card. g1b (risks variant) is the "Practice prompting with Chispa" button on the result card when the prompt skill is not Strong. Chispa is drawn as a spark above the plaza (`FinanceBackdrop chispa`). Not built: other g2 versions after a miss, typed reply animation. Spec: `docs/learning/01b-genai-assistant.md`.
- `index.html` links `/index.css`, which does not exist.
- `index.html` loads Tailwind, Recharts and React from CDNs while npm also installs them. Pick npm only.
- Dev server binds `0.0.0.0` (LAN visible).

## Next step
Install and build once approved, then fix state bugs, then build the isometric district map.
