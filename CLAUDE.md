# CLAUDE.md: Insight City

Web game that teaches data and AI literacy. The player arrives in a city that runs on data, completes district challenges, and earns citizenship. Owner: Khalena. Live demo: https://khalenanassers.github.io/Insight-City-Game/ (GitHub Pages, MIT licensed).

## Where things stand
Last reviewed 2026-12-20. Demo flow: landing (monitor wall) > name > arrival > Dana's four line introduction to data and AI literacy (no questions) > city map > Financial District (Mira) > Chispa AI challenge > result card. Only the Financial District is built. The other five districts wait for player feedback. Plan and status: `docs/demo-plan.md`.

## Commands
- `npm install`, then `npm run dev` (port 3000, local only), `npm run build`.
- `npm run check` is the quality gate: typecheck, engine self-checks, palette contrast, build, bundle budget (JS under 260 kB gzip, CSS under 30 kB). Run it before every commit. Details: `docs/quality-gates.md`.
- `npm run test:engine` runs all four self-checks. Run one alone, e.g. `node --experimental-strip-types engine/dana.check.ts` (others: `content/content.check.ts`, `engine/finance.check.ts`, `engine/genai.check.ts`). Engine and content files use erasable TypeScript only and `.ts` import extensions.
- Import alias: `@` maps to the project root (`vite.config.ts`).

## Stack
React 19, TypeScript, Vite 6, Recharts 3, Tailwind v4 (`@tailwindcss/vite`, theme in `index.css`), fonts self-hosted through `@fontsource`. No CDN. The city map and all scenes are SVG and CSS drawn in code, no three.js.

## Structure
- `App.tsx`, `types.ts`: `GameState`, scene switch on `GameScene`, save and resume in localStorage (resumes only from the city map).
- `components/`: one file per scene or piece. Scenes: `LandingPage` (+`MonitorWall`), `CharacterCreation`, `ArrivalScene`, `DistrictSelection`, `FinanceScene`, `ChispaScene`. Question rooms: `QuestionCard` and `PromptBuilder` render inside `RoomStage` (wall screen, desk, `AnswerPad` floor tiles, `DanaBeacon` guide). Charts: `ChartView` (Recharts, loaded on demand) and `chartTheme.ts` (colours and chart summary text, no Recharts import). Other cards: `FinanceResult`, `CitizenCard`. Art: `CityBackdrop` (shared skyline), `ArrivalBackdrop`, `FinanceBackdrop`, `IsoCityMap`, `iso/` helpers.
- `content/`: questions and text (`finance.ts`, `genai.ts`), format in `types.ts`.
- `engine/`: pure logic, no network. `dana.ts` (adaptive tutor), `finance.ts` (loan rule, routing, skill states), `genai.ts` (prompt builder scoring), `room.ts` (pad states, which stations a question needs). Each has a `.check.ts`.
- `docs/`: `art-direction.md`, `demo-plan.md`, `quality-gates.md`, `learning/` (what each stage teaches, the source of truth for content).
- `scripts/`: `contrast.mjs`, `budget.mjs`, `ui-eval.js` (browser audit snippet).
- `data/`: `districts.ts` (the six districts, which are built) and `links.ts` (feedback link).
- `.claude/`: project settings and the `learning-designer` subagent.

## Question rooms
Every question screen is a small room drawn in SVG and CSS, not a floating card. Wall holds the chart, table or quote, the floor holds the desk (loan slider) and the answer pads, Dana speaks from a beacon. Wall and floor bleed to the screen edges, so any scene that hosts a room needs `overflow-x-hidden` on its scroll layer. Grading is unchanged: all logic stays in `QuestionCard` and `engine/`. Design and plan: `docs/superpowers/specs/2026-12-19-question-rooms-design.md`.

## The two NPCs
- **Dana**, the tutor: rule-based, adapts to a confidence matrix, hint ladder and misconception counts. Spec: `docs/learning/dana-adaptive-tutor.md`.
- **Chispa**, the bank's simulated AI assistant: every reply is fixed text, no live model. Prompt builder, check the answer, plan a project. Spec: `docs/learning/01b-genai-assistant.md`.

## Skills and tools in use (locked)
Skills live in Khalena's Claude install, not in this repo. This list is the agreed set. Use these; anything else needs an audit and a yes first (rule 1).

| Skill or tool | Use it for |
|---|---|
| `ui-ux-pro-max` | Accessibility, touch, layout and animation rules when building or reviewing UI. |
| `design-taste-frontend` | Its hover, motion and one idea per screen rules in the design pass. Not its palette ban: the lavender palette is a deliberate exception. |
| `superpowers:*` (brainstorming, writing-plans, executing-plans, test-driven-development) | The build workflow for any feature larger than a tweak: design, plan, build test first, review. Plans and specs go in `docs/superpowers/`. |
| `code-review:code-review` | Review of a step's diff or the whole codebase, at medium effort unless asked. |
| `skill-safety-auditor` | Before installing any skill, plugin, MCP server or package. |
| `claude-code-setup:claude-automation-recommender` | Reviewing this setup. |
| `caveman`, `ponytail` | Khalena's session modes: terse chat, smallest complete change. Code, commits and docs stay normal. |
| `learning-designer` subagent (`.claude/agents/`) | Writing or reviewing questions, misconceptions, hints and feedback. Writes only to `docs/learning/`. |
| `60fps-animation`, `accessible-animation`, `svg-animation`, `micro-interaction`, `glassmorphism` | Motion work (installed 2026-12-18 from iart-ai/web-animation-skills, audited clear). Ignore their CDN, GSAP and Lottie advice: rule 2 bans CDN and the bundle is near budget. |
| `motionsites-web-builder` | Reference only for landing hero ideas (audited clear). Its media and fonts come from remote CDNs, so never copy those URLs. |
| Browser pane (`preview_start`, `resize_window`, `javascript_exec`) | Testing the real flow at 390, 768 and 1280 wide. |
| `khalena-obsidian-vault`, claude-mem | Notes and memory. Status and decisions go in the vault note `Projects/Insight City/Insight City` (never run code inside the vault). claude-mem keeps session memory across days. |
| `graphify` | Knowledge graph of the code (graphify-out/, local, gitignored). Query it before grepping: `graphify query`, `path`, `explain`. Kept fresh by hooks in `.claude/settings.local.json` and git hooks (`graphify hook install`). Docs are not in the graph yet (AST only). |

Not used: the `threejs-*` skills (the map is SVG, not WebGL), `gsap-web`, `lottie-animation`, `ascii-animation` (extra dependencies or CDN).

## Rules for working here
1. Audit before install. Run `skill-safety-auditor` on any new package or skill and show the verdict. Install only after Khalena says yes. `.claude/settings.json` asks before `npm install`.
2. No CDN scripts or fonts. Everything ships through npm or `public/`.
3. Content comes from `docs/learning/`. Do not invent questions that skip a stage's learning objectives. Every number is recomputed two ways. Every shop and figure is invented and says so.
4. Every new scene needs keyboard access, `prefers-reduced-motion` handling, and a contrast check (`scripts/contrast.mjs`) for any new colour pair.
5. Reference images are moodboard only. No stock or third party art. All city art is drawn in code.
6. Test the flow in the browser before calling a change done: `scripts/ui-eval.js` at 390, 1024 and 1440, one h1 per screen, no overflow, tap targets 44 px.
7. Loop per step: build, run `npm run check`, browser check, review, fix, three rounds at most, then commit. Log each round in `docs/quality-gates.md`. If round three still fails, stop and ask Khalena.
8. Writing: plain words, no em dashes, no stylistic hyphens in docs. Dialogue lines stay under about 25 words. Voice: Dana and Mira are calm and encouraging (name the slip, show the next step, no urgency words). Chispa stays flat so it sounds different.
9. Keep the bundle under budget (237 of 260 kB gzip now). Recharts already loads on demand, so a new large dependency needs the same treatment.

## Git
- Work on a feature branch, then merge into `main`. Pushing to `main` deploys the demo (`.github/workflows/deploy.yml`). Never force push.
- `vite.config.ts` sets `base` to `/Insight-City-Game/` only when `GITHUB_ACTIONS` is set, so local dev stays at `/`.
- Commit messages are plain and name the step. End them with the Claude co-author line.
- Never commit `.claude/settings.local.json`, secrets, or local paths.
- Several sessions can share this checkout. Before editing, run `git status`. Commit only the files you changed, and never stash, reset or switch someone else's branch.

## Known gaps
- Only the Financial District exists. Other districts log "Not built yet".
- Not built from `01b`: other versions of the check question after a miss, typed reply animation for Chispa.
- The 20% loan rule is tagged invented. `fin_q5d` (full amount is right) is written and serves after a right q5 or q5b.
- Chispa content: decisions settled 2026-12-20 in `docs/learning/01b-genai-assistant.md`. Still to write: a g3 variant where the shortest answer is right, and one partial answer per missing chip.
- Dana's profile stays `steady` (no placement quiz). Moving it from stage answers is planned, not built.
- Reduced motion is covered by CSS rules and checked by reading them, not with the OS setting on. Animation speed was not measured on a real phone.
- The feedback link opens a GitHub issue, which needs a free account. Swap `data/links.ts` for a form link if that blocks players.

## Next steps
The close-out plan in `docs/demo-plan.md` is done except sharing the link with real players. Then pick the next district from what they say.

## graphify

This project has a knowledge graph at graphify-out/ with god nodes, community structure, and cross-file relationships.

Rules:
- When graphify-out/graph.json exists, run `graphify query "<question>"` before your first grep, search or source-file read for a codebase question, and put this rule in every subagent prompt that explores code. Read raw files only for lines the graph or an earlier read already located. Use `graphify path "<A>" "<B>"` for relationships and `graphify explain "<concept>"` for focused concepts. When the answer is under a Markdown heading, `graphify section "<heading>"` prints that section's text, so the .md need not be opened. These return a scoped subgraph, usually much smaller than GRAPH_REPORT.md or raw grep output.
- If graphify-out/wiki/index.md exists, use it for broad navigation instead of raw source browsing.
- Read graphify-out/GRAPH_REPORT.md only for broad architecture review or when query/path/explain do not surface enough context.
- After modifying code, run `graphify update .` to keep the graph current (AST-only, no API cost).
- A committed graphify-out/graph.json is rewritten whole on every build, so a large diff to it in a pull request is expected. Do not flag it as churn or suggest skipping the graph rebuild or its hooks.
