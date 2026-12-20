# Quality gates

Every build step runs this loop. A step ships only when its gates pass, or when the open items are named in the report.

## The loop
1. **Build** the step, smallest complete change.
2. **Automated gate:** `npm run check`. Must exit 0.
3. **Browser gate:** play the flow in the browser tool, run `scripts/ui-eval.js` at 1440, 1024, 768 and 390 wide, take a screenshot at 1440 and 390, read the console.
4. **Review gate:** `/code-review` on the step's diff, and a design pass against the checklist below.
5. **Fix**, then go back to step 2. Three rounds at most. After round three, ship what passes and report every open item with its reason.
6. **Commit** only with a green automated gate. The commit message names the step.

## Gate A: automated (`npm run check`)
| Id | Metric | Pass |
|---|---|---|
| A1 | `tsc --noEmit` | 0 errors |
| A2 | Dana engine self-check (`engine/dana.check.ts`) | all assertions pass |
| A3 | Palette contrast (`scripts/contrast.mjs`) | all pairs: text 4.5:1, control edges and chart marks 3:1 |
| A4 | `vite build` | succeeds, no warnings that name our files |
| A5 | Bundle budget (`scripts/budget.mjs`) | JS under 260 kB gzip, CSS under 30 kB gzip |

When a step adds a colour pair, add it to `scripts/contrast.mjs` in the same change. When it adds logic, add assertions to a check file in the same change.

## Gate B: browser
| Id | Metric | Pass |
|---|---|---|
| B1 | Console | 0 errors on a full playthrough |
| B2 | Flow | landing to the step's last screen completes by clicking only, no dead end |
| B3 | Horizontal overflow (`ui-eval.js`) | false at 1440, 1024, 768, 390 |
| B4 | Controls without a name | empty list |
| B5 | Images without alt | empty list |
| B6 | Tap targets under 44 px | empty list at 390 (unavoidable ones named in the report) |
| B7 | Heading order | one h1 per screen, no skipped level |
| B8 | Text under 12 px | empty list |
| B9 | Keyboard | Tab reaches every control, focus ring visible, Enter or Space activates, no keyboard trap |
| B10 | Reduced motion | with the OS setting on, nothing loops and no content stays hidden |
| B11 | Persistence | reload mid flow resumes or restarts cleanly, no crash |
| B12 | Visual read | the 1440 and 390 screenshots show no overlap, clipping, or washed-out text |

## Gate C: review
| Id | Metric | Pass |
|---|---|---|
| C1 | `/code-review` | no open "important" finding |
| C2 | Design pass (list below) | every line holds, or the exception is named |
| C3 | No dead code, no unused file, no duplicate component | grep confirms |
| C4 | `CLAUDE.md` known issues and `docs/demo-plan.md` status updated | yes |

## Gate D: learning content (any step that adds questions or feedback)
| Id | Metric | Pass |
|---|---|---|
| D1 | The ten item quality check from `.claude/agents/learning-designer.md` | all pass or named |
| D2 | Every number in a question, hint or feedback line | recomputed by script or by hand, shown in the doc |
| D3 | Every wrong option | maps to a misconception id |
| D4 | The content in the game matches the doc | spot check of 3 items |

## Design pass checklist
From `ui-ux-pro-max` (accessibility and interaction rules) and `design-taste-frontend` (hover, hero entrance, one idea per screen). One exception is deliberate: the page palette is lavender, which `design-taste-frontend` bans. Khalena chose it.
- One primary action per screen, in cyan.
- Every clickable thing answers the pointer within 100 ms: hover lift or colour step, press scale, visible focus ring.
- Motion 150 to 300 ms for micro interactions, 500 ms at most for a scene change. Only transform and opacity animate. Everything honors reduced motion.
- No information by colour alone: a mark or word goes with every green or red.
- Body text 16 px or larger, line length under 75 characters.
- Equal left and right content edges, no sideways scroll.
- No emoji as icons, one icon style.
- Each screen has one idea. No wall of text: dialogue lines stay under about 25 words.
- Loading or waiting states never block input.

## Per step metrics
| Step | Done means | Extra metrics |
|---|---|---|
| 1. Question card (confidence step, hints) | `QuestionCard` takes a `Question`, the tutorial uses it, Dana's `decide` drives feedback | A2 extended with a card-level test (pure logic); B9 keyboard answers the question without a mouse; confidence buttons are in tab order; hints never reveal the answer before hint 2 |
| 2. New tutorial | placement in 3 questions, Dana reacts, skippable dialogue, citizen ID card | Tutorial completes in under 90 seconds of play (scripted click through, timed); dialogue takes 2 clicks to skip; card lists 3 skills |
| 3. Finance scene and result card | 5 questions with charts, axis toggle, slider, result card | D1 to D4 on the 5 questions; axis toggle changes the chart in under 300 ms; slider has a keyboard alternative; result card names the weakest skill |
| 4. Chispa and the prompt builder | chips, scoring, 4 tiers, g2, g3 | The 12 row scoring test table from `01b` passes as assertions; chip kind hidden until Send; D1 to D4 on g1 to g3 |
| 5. Design pass | whole game reviewed against the checklist | Gate B on every screen at 4 widths; zero open C2 lines |
| 6. Code review pass | whole codebase reviewed | C1 with no open important findings |
| 7. Hosting | live URL | the live site passes B1, B2, B3 |

## Baseline
Recorded the first time the gates ran (2026-12-17): A1 to A5 pass after two contrast fixes the gate itself found (error text on its tint 4.15:1 raised to 5.90:1, control edges 1.69:1 raised to 4.38:1). JS 197.7 kB, CSS 5.9 kB gzip.

## Round log
| Date | Step | Round | Found | Fixed |
|---|---|---|---|---|
| 2026-12-17 | Baseline | 1 | A3: 2 contrast failures. C1 review: dialogue skip reverted the text (timer kept running). B7: no h1 on 5 screens. | Token `error-text`, solid control borders. Timer ref, reduced motion shows full text. h1 on name, arrival, question screens. |
| 2026-12-17 | Baseline | 2 | none: A1 to A5 pass, B3 to B8 pass at 1024 and 390, h1 on all 6 screens | |

Not yet measured: 768 wide (tablet), keyboard tab order (B9), reduced-motion run through the whole flow (B10), reload mid tutorial (B11).
| 2026-12-17 | Step 1 question card | 1 | B12: card taller than a 390x844 phone, top clipped. | Own scroll layer for the question stage; heading now at top, card scrolls. |
| 2026-12-17 | Step 1 question card | 2 | none: A1 to A5 pass (JS 200 kB), full 3 question playthrough at 390 wide: confidence gate locks answers, hints 0 to 2, marks and feedback show, answers saved, no overflow, no small targets, 1 h1 | |
| 2026-12-17 | Step 2 tutorial | 1 | Type error on bar click handler (A1). | Cast the Recharts event. |
| 2026-12-17 | Step 2 tutorial | 2 | none: A1 to A5 pass (JS 200.7 kB). At 390 wide: 2 clicks to first question, Skip intro works, tap-a-bar reads value, ID card shows 3 skills with word plus mark, model and level saved, reload resumes on the map, no overflow. | |
| 2026-12-17 | Step 3 Finance | 1 | Type errors (missing ERROR import, ChartData union). Script write left DistrictSelection.tsx empty. Backdrop data text bled through the result card. | Fixed imports and types. Restored the file from git and redid the edit in UTF-8. Backdrop only on the intro. |
| 2026-12-17 | Step 3 Finance | 2 | none: A1 to A5 pass (JS 222.8 kB). At 390 wide: full flow, q4 wrong serves q4b, axis toggle redraws from 0, loan panel matches the doc (24.4%, 12.2%, 17.9%), slider only previews, q5b then q5c, result card with Watch marks and Train next, map shows Done, 8 records saved. | |
| 2026-12-18 | Arrival redesign | 1 | Visual read (B12): city only on the right, a long rail across the screen, holo labels cropped, ID card covered the characters. | Denser tower grid both sides, short rail, labels on towers with room above, characters leave when the card shows. |
| 2026-12-18 | Arrival redesign | 2 | none: A1 to A5 pass (JS 223.9 kB). 390 wide: tutorial runs end to end on the new scene, no overflow, no small targets, one h1, svg is aria-hidden. | |
| 2026-12-18 | City everywhere + monitor wall | 1 | Phone landing hid the wall behind the card; Finance caption covered Mira; map caption wider than screen. | Card moved down on phones, plaza lifted, caption narrowed. |
| 2026-12-18 | City everywhere + monitor wall | 2 | none: A1 to A5 pass (JS 225.8 kB). 390 wide: landing, name, arrival, map, Finance intro and first question render, no overflow, no small targets, one h1. | |
| 2026-12-18 | Step 4 Chispa | 1 | B: builder card wider than a 390 px screen (7 column table forced its width). Result Watch line read badly for AI beliefs ("sure about the AI will prove"). | Fixed table layout, split the Watch wording into "about" and "that". |
| 2026-12-18 | Step 4 Chispa | 2 | none: A1 to A5 pass (JS 233.2 kB, genai self-check 12 scoring rows, records, claim arithmetic). 390 wide: Finance to Chispa hand-off, builder (bad first send, fixed on second), g2, g3 with reply, result card with AI skill rows, no overflow, no small targets, one h1. | |
| 2026-12-18 | Chispa g1b and figure | 1 | B (visual): Chispa figure collided with the Dock Bakery shop and Mira's label, then its label was hard to read on the towers. | Spark hovers above the plaza with a dark label pill. |
| 2026-12-18 | Chispa g1b and figure | 2 | none: A1 to A5 pass (JS 234.2 kB, g1b self-check). 390 wide: failed prompt shows Missed and a Practice button, risks task runs, card returns with Fragile and no button, no overflow, no small targets. | |
| 2026-12-18 | Step 5 design pass | 1 | C3: DataBits.tsx and two icons unused. C2: card body text 14 px (rule: 16 px), Mira intro 36 words (rule: about 25), chart SVGs and desktop map had no Done mark or focus ring. | Deleted dead code, story and result text to 16 px, intro cut to 25 words, chart focus ring, check mark on finished districts. |
| 2026-12-18 | Step 5 design pass | 2 | none: A1 to A5 pass (JS 234.3 kB). B3, B4, B6, B7, B8 empty on 23 screens at 1280, 22 at 390, and landing, name, arrival, tutorial, ID card, map and Finance at 768. B1: no app errors or warnings (only the dev server WebSocket). B9: result card and map keyboard ok. | Open: wall-draw animates stroke-dashoffset, not transform or opacity (decorative, 1 element). 1024 wide not run. Reduced motion checked by the global CSS rule only. |
| 2026-12-18 | Feedback round 1 | 1 | Map: Financial label floated mid city over other buildings. Arrival: player already on the platform when the train came. Question screens: split look over the city. No Back or Exit on any screen. | Label above the tower, step off animation (train, then walk, then first line at 5.4 s), aurora background on question screens, Back or Exit button and Escape on every scene except the landing page. Gate A pass (JS 234.7 kB). Checked in browser at 1280 and 375: Back, Escape, confirm on leaving Finance. Not checked: reduced motion with the OS setting, real phone speed of the aurora, Continue button on the landing page. |
| 2026-12-18 | Animation skills pass (accessible-animation, 60fps-animation) | 1 | Looping decoration (marquee, flicker, blink, bars, floats, aurora) ended on a shifted last frame under reduced motion, not its first. No way to stop auto motion over 5 s (WCAG 2.2.2). Monitor wall line draw looped on stroke-dashoffset (paint every frame). Typewriter and Recharts already gated. | Tiered reduced motion rules (loops stop with animation: none, fades and focus rings stay), Pause motion button on every scene, line draw runs once. Checked: pause 49 to 0 to 49 running animations, reduced rules copied out of the media query leave 0 running (only the finished fade). Not checked: real OS reduced motion setting, frame rate (the pane throttles to about 1 fps, so timing numbers were useless), SVG map animations on a real phone. |
| 2026-12-18 | Detail pass (ground, figures, station, boarding pass) | 1 | Screens after the skyline were flat navy; train a box lying across the skyline, platform floating; lone grey figure; password manager icon in the name field. | Street level with tile grid, dot texture, lamps, palms, drone and seven people; reference style outlined Person figure; rooftop antennas, tanks and fan boxes; three carriage train with doors, sleepers, safety strip, bench, station sign; camera settles up once after the train stops; boarding pass name screen with ADMITTED stamp; autocomplete off. Gate A pass (JS 237.2 kB). Browser checked at 1280 and 375: no sideways overflow, sign clear of the Skip intro button. Not checked: reduced motion with the OS setting, speed on a real phone (about 60 more SVG elements for the street), name screen on tablet width. |

## Round log: question rooms (2026-12-19)
Branch `feature/question-rooms`. A1 to A5 pass: JS 238.1 kB gzip, CSS 8.5 kB gzip, 32 contrast pairs, room checks in `engine/room.check.ts`. Browser: full playthrough (tutorial, six Finance questions with the loan desk, Chispa builder, g2, g3) with no console errors. `ui-eval.js` empty at 1440, 1024, 768 and 375 on a room. Keyboard order on a room: Enlarge chart, chart, pads, hint, with Escape leaving wall focus. Not tested with the OS reduced motion setting on (the global rule shortens the push-in to a cut). Fixes found while testing: a fixed horizon crossed the chart (wall and floor now flow with the content), a new question kept the old scroll position, the floor added empty scroll.

## Round log: whole codebase review (2026-12-20)
Read by hand: App, engine (dana, finance, genai, room), FinanceScene, ChispaScene, QuestionCard. Live site played end to end at 390 wide: intro, city map, nine Finance questions, Chispa builder, check and plan, result card. No overflow, no console errors.

| Found | Fixed |
|---|---|
| Leave warning said answers would not be saved, but they are saved as the player goes | Warning now says the district restarts from the first question |
| Old saves carry `tutorial_` answers that inflate the score | Dropped on load |
| Dana spec said the profile moves from stage answers, but only `steady` exists in the demo | Spec now says planned, not built |
| Unused `g2IdFor` import in ChispaScene | Removed |

Left for later: the `new` profile branch in `engine/dana.ts` is not reachable in the demo (kept, tested, used when profile movement is built).

## Round log: close-out (2026-12-20)
Street reflection of the city, rooftop boards spaced so none overlap, Recharts split into its own chunk, Start over and feedback link. 1024 wide audit with `scripts/ui-eval.js` on landing, name, arrival, citizen card, city map, Mira intro and a question: no overflow, no small tap targets, one h1 each. Reduced motion checked by reading the CSS: every entrance animation ends visible (`both` or `forwards` fill), OS setting itself not toggled. JS 236.6 kB gzip total, first load 104 kB.

## Round log: design critique fixes (2026-12-20)
From the design critique: answers hidden below the fold on a laptop, no guide before the answer, a weak sureness step, a busy landing wall. Fixed: chart height scales with the screen height, "How sure are you?" sits on one row beside its buttons on wide screens, the room is slightly wider and tighter, chart and table sit side by side on wide screens for loan questions, Dana speaks before the answer ("First pick how sure you are, then choose an answer"), the landing ticker fades at its edges and a dark pool sits behind the welcome card. Measured at 1440x800: first question pads end at 678, loan question pads end at 797, so all four answers show without scrolling. 390 wide audit clean.
