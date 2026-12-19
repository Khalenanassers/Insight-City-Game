# Question rooms: design

Status: approved in conversation 2026-12-19 (approach: tap a station, camera glides to it).

## Intent
Questions should feel like using something in a place, not reading a card that floats over a backdrop. The player steps into a room for the question, uses what is in it, and gets an immediate, physical reaction. Goal: more interactive and more fun, same teaching.

## Goals
- Each question screen becomes a small room (floor, back wall, ceiling) with the question's material placed in it as stations.
- Interactions match the skill: tap a bar on the wall screen to read its value, press an answer pad, drag the loan slider on a desk, type a prompt at Chispa's terminal.
- Tapping a station glides the view to it. Right answer: pad lights, stamp lands. Wrong answer: pad dims, Dana shows the number that exposes the mistake.
- One guide figure, Dana, replaces the background crowd.
- Question data (`content/`, `engine/`) stays as it is. This is a presentation change.

## Non-goals
- No change to colours, style, the arrival scene, the district map or the city art.
- No three.js, no walking avatar, no new question content, no change to the confidence step or Dana's rules.

## Anti-goals
- Looks like a room but is slower or harder to answer than the card.
- Fails keyboard, touch (44 px), reduced motion, or contrast.

## Constraints
- SVG and CSS only (CSS perspective for depth). Palette and rules from `docs/art-direction.md`.
- JS under 260 kB gzip (now 237), CSS under 30 kB. No CDN. Lazy load heavy parts.
- Every scene: keyboard access, `prefers-reduced-motion` (glide becomes a cut), `scripts/contrast.mjs` for new colour pairs, one h1, `scripts/ui-eval.js` at 390 and 1280.

## Approaches considered
1. Walk: a small avatar moves by keys or tap to each station. Closest to the reference. Most work, awkward on phones.
2. Tap a station, camera glides to it (chosen). Close in feel, cheap, works on touch and keyboard.
3. Keep the cards, add only small animations. Too little change to the experience.

## Design
- New `RoomStage` wraps the question screen. It replaces the soft glow backdrop on question screens only.
- Stations by kind: wall screen (chart, table, quote), answer pads (options), desk (loan slider), terminal (prompt builder).
- `QuestionCard` logic (hints, answering, `decide`) is reused. The room changes layout and feedback, not grading.
- Removing the extra crowd figures means dropping the `Person` crowd from the backdrops. The city and platform stay.
- Entering from the map uses a short zoom. The map itself is untouched.

## Order of work
Build one hero room first: tutorial question 1 (bar chart). Review it at real size in the browser. Then roll out to tutorial question 2, Financial District, and Chispa.

## Left to the builder
Exact room proportions, station shapes inside the palette, stamp and glow timing, and how stations stack on a 390 px screen.
