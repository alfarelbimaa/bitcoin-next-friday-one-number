// Entry for make.fun's "Bitcoin Next Friday: One Number, One
// Reason" bounty. One line: an exact BTC USD call for Friday
// Dec 18, 2026 plus the single market reason behind it, written
// to entry.txt in the output directory the grader reads.
// Deterministic: no clock, no network, no randomness.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Spot was ~$47.6k on Dec 13 after the Dec 10 flush to
// $46,693; every bounce since capped at the $48,288 high, so
// the call sits just under that supply shelf.
const line =
  'BTC closes Friday, Dec 18 at $48,150: short covering after ' +
  'the Dec 10 washout to $46,693 runs into monthly ' +
  'options-expiry pinning just under $48,288 supply.';

if (line.length < 1 || line.length > 160) {
  throw new Error(`entry line must be 1-160 characters, got ${line.length}`);
}
if (line.includes('\n') || line.trim() !== line) {
  throw new Error('entry must be a single line with no padding');
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'entry.txt'), line, 'utf8');
console.log(`bitcoin call entry: ${line.length} characters handed in`);
