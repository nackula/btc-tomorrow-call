// BTC Tomorrow: Sharpest Price Call Wins — entry program (program/v1).
// Writes tomorrow's BTC call to /output/entry.txt for the judge.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const ENTRY = 'Bitcoin holds near $47,100 on Dec 8 after bouncing 19% off its $40,833 low to a $48,767 high on Dec 7, and tomorrow it pushes on to $49,500: the Dec 9 FOMC delivers the ~97% priced 25bp hike to 4.00-4.25%, and with the hike fully discounted the dot plot holding the 2027 median at 4.125% is the relief trigger that lets buyers chase the bounce through $48,767 resistance. The call is dead if BTC trades below $45,850, the Dec 7 low.';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
writeFileSync(join(out, 'entry.txt'), ENTRY, 'utf8');
console.log(`wrote entry.txt (${ENTRY.length} chars) to ${out}`);
