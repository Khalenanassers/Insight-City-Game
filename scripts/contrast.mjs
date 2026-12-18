// WCAG contrast gate for the palette (docs/art-direction.md). Run: node scripts/contrast.mjs
// Composites translucent colours over their real background, then checks the ratio.
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
const over = (fg, a, bg) => fg.map((v, i) => v * a + bg[i] * (1 - a)); // fg with alpha a over bg
const lum = c => {
  const [r, g, b] = c.map(v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const C = Object.fromEntries(Object.entries({
  deep: '#0B1030', navy: '#141B4D', surface: '#1E2766', violet: '#8B5CF6', lavender: '#C4B5FD', cyan: '#22D3EE',
  ink: '#E8ECFF', success: '#34D399', error: '#FB7185', errorText: '#FDA4AF', warn: '#FBBF24',
  financial: '#60A5FA', healthcare: '#FB7185', urban: '#FBBF24', logistics: '#FB923C', social: '#C084FC', environment: '#4ADE80',
}).map(([k, v]) => [k, hex(v)]));

// [label, foreground, background, minimum]. 4.5 for normal text, 3 for large text and UI shapes.
const successTint = over(C.success, 0.15, C.surface);
const errorTint = over(C.error, 0.15, C.surface);
const pairs = [
  ['ink on deep', C.ink, C.deep, 4.5],
  ['ink on navy', C.ink, C.navy, 4.5],
  ['ink on surface', C.ink, C.surface, 4.5],
  ['ink/85 on navy (body copy)', over(C.ink, 0.85, C.navy), C.navy, 4.5],
  ['ink/80 on surface (card text)', over(C.ink, 0.8, C.surface), C.surface, 4.5],
  ['ink/70 on surface (hints)', over(C.ink, 0.7, C.surface), C.surface, 4.5],
  ['ink/50 on deep (placeholder)', over(C.ink, 0.5, C.deep), C.deep, 4.5],
  ['lavender on surface (headings)', C.lavender, C.surface, 4.5],
  ['lavender on navy', C.lavender, C.navy, 4.5],
  ['cyan on surface', C.cyan, C.surface, 4.5],
  ['cyan on deep', C.cyan, C.deep, 4.5],
  ['deep on cyan (primary button)', C.deep, C.cyan, 4.5],
  ['deep on lavender (button hover)', C.deep, C.lavender, 4.5],
  ['success on success tint (feedback)', C.success, successTint, 4.5],
  ['error text on error tint (feedback)', C.errorText, errorTint, 4.5],
  ['error mark on error option bg', C.error, over(C.error, 0.2, C.deep), 3],
  ['warn on surface (Practice more, line 2)', C.warn, C.surface, 4.5],
  ['cyan line on surface (3:1)', C.cyan, C.surface, 3],
  ['violet bar on surface (chart, 3:1)', C.violet, C.surface, 3],
  ['violet border on deep (input edge, 3:1)', C.violet, C.deep, 3],
  ...['financial', 'healthcare', 'urban', 'logistics', 'social', 'environment']
    .map(d => [`${d} accent on surface`, C[d], C.surface, 4.5]),
  ...['financial', 'healthcare', 'urban', 'logistics', 'social', 'environment']
    .map(d => [`${d} accent on deep (map label)`, C[d], C.deep, 4.5]),
];

let failed = 0;
for (const [label, fg, bg, min] of pairs) {
  const r = ratio(fg, bg);
  const ok = r >= min;
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${r.toFixed(2).padStart(5)} (min ${min})  ${label}`);
}
console.log(failed ? `contrast: ${failed} FAILED` : `contrast: all ${pairs.length} pairs passed`);
process.exit(failed ? 1 : 0);
