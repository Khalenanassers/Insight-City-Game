# Art direction: Insight City

Decision log: style chosen = lavender glow isometric (reference 1). Render approach = code-drawn SVG/CSS isometric (option B). Art source = code-drawn kit, no shipped stock or AI images.

## Mood
Calm, clean, futuristic. A floating city platform at night. Violet light, cyan accents. Data should feel like the city's light source, not decoration.

Not this: heavy neon cyberpunk, rain, grime, pastel toy-diorama. Those were in the moodboard and are rejected to keep one style.

## Palette (tokens, draft)
| Token | Hex | Use |
|---|---|---|
| `bg-deep` | `#0B1030` | page background |
| `bg-navy` | `#141B4D` | panels, sky gradient end |
| `surface` | `#1E2766` | cards, dialogue box |
| `violet` | `#8B5CF6` | primary glow, platform edges |
| `lavender` | `#C4B5FD` | top faces of buildings, headings |
| `cyan` | `#22D3EE` | accent, interactive highlight, data glow |
| `text` | `#E8ECFF` | body text |
| `success` | `#34D399` | correct answer |
| `error` | `#FB7185` | wrong answer |

District accents (match current icon colors): Financial `#60A5FA`, Healthcare `#FB7185`, Urban Planning `#FBBF24`, Logistics `#FB923C`, Social Metrics `#C084FC`, Environmental `#4ADE80`.

Rule: only the district accent and cyan may glow. Violet is the base light.

## Isometric rules
- Projection: 2:1 dimetric (2 px across per 1 px down). Crisp in SVG and easy to align.
- Build one reusable `IsoBlock` component: width, depth, height, tone. Buildings are stacks and groups of blocks.
- Four tones per block: top lightest, left mid, right dark, window or edge glow.
- Painter's order: sort by (x + y), back to front.
- Window glow and data pulses are CSS animation on SVG, not images.
- Each district has one landmark building in its accent color so players can find it without text.

## Typography
- Headings: Orbitron or Rajdhani, self hosted (`@fontsource`).
- Body: Inter, self hosted.
- No text smaller than 16 px in dialogue and questions.

## Motion
- Scene change: 300 to 500 ms fade and rise.
- Idle: slow window flicker, data pulses along roads, subtle platform float (under 6 px).
- Honor `prefers-reduced-motion`: turn off idle loops and transitions, keep state changes.

## Charts (Recharts)
Charts sit on `surface` panels. Use cyan for the focus series, lavender for context series. Never rely on color alone to mark the correct answer.

## Accessibility
- Contrast 4.5:1 for text on all panels. Check cyan and accent colors on `surface`.
- Every district on the map is also a real button with a text label.
- Full keyboard path through every scene.
- Mobile: map becomes a scrollable list of district cards with a small iso preview.

## Dont
- No stock or AI generated art in the build.
- No more than two glowing colors on screen at once.
- No decorative animation on the question screen.

## Detail pass (2026-12-18)
Reference for figures and city detail: `docs/reference/README.md` (Tobias Wandres, moodboard only). We take its outlined, flat colour people with a clear pose, small story props (drone, palms, lamps, benches, rooftop fans and tanks), tiled floors and a dot texture. We keep our palette. Figures live in `components/iso/Person.tsx`, street props in `components/iso/Street.tsx`.

## Question rooms (2026-12-19)
Questions are rooms, not cards. Same palette, no new colours.
- Back wall: `navy` to `surface` gradient with faint `violet` panel lines. The question and the wall screen (chart, table, quote) sit on it.
- Floor: `navy` to `deep` with a perspective grid in `violet`. The desk (loan slider) and answer pads sit on it. Pads are floor tiles with a visible edge.
- Pad states: idle, selected (cyan edge), right (green glow and a check), wrong (red and a cross), dim. Colour is never the only signal.
- One guide: Dana, a small cyan ring with her name. No crowd figures anywhere. Named characters only (the player, Mira, Chispa).
- Motion: a 0.6 s push-in on entry, a 0.4 s fade when the wall is enlarged. Both become cuts under reduced motion.
- The city, the arrival scene and the district map are not part of the rooms and do not change.
