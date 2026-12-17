// Bundle budget gate. Run after `vite build`: node scripts/budget.mjs
import { readdirSync, readFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';

const BUDGET_KB = { js: 260, css: 30 }; // gzipped, whole dist
const dir = 'dist/assets';
const sizes = { js: 0, css: 0 };
for (const f of readdirSync(dir)) {
  const ext = f.split('.').pop();
  if (ext in sizes) sizes[ext] += gzipSync(readFileSync(`${dir}/${f}`)).length / 1024;
}
let failed = 0;
for (const ext of Object.keys(sizes)) {
  const ok = sizes[ext] <= BUDGET_KB[ext];
  if (!ok) failed++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${ext}: ${sizes[ext].toFixed(1)} kB gzip (budget ${BUDGET_KB[ext]})`);
}
process.exit(failed ? 1 : 0);
