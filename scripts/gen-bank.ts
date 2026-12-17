/**
 * Writes src/logic/bank/hard.json and expert.json: 200 puzzles each, every one checked
 * unique and graded. Deterministic: seeds 1, 2, 3, … are tried in order, each giving a random
 * full grid with cells removed in mirrored pairs while the puzzle stays unique; a puzzle goes
 * into the bank its grade names, until both banks are full.
 *
 *   npm run gen:bank
 */
import { writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { countGivens, formatGrid } from '../src/logic/grid';
import { grade } from '../src/logic/grader';
import { GIVENS, type BankFile } from '../src/logic/generator';
import { seededRng } from '../src/logic/rng';
import { countSolutions, solve } from '../src/logic/solver';

const PER_BANK = 200;
const OUT = join(dirname(fileURLToPath(import.meta.url)), '../src/logic/bank');
const GROUPS: number[][] = [...Array.from({ length: 40 }, (_, i) => [i, 80 - i]), [40]];

function candidate(seed: number): number[] {
  const rng = seededRng(seed);
  const solution = solve(new Array(81).fill(0), rng)!;
  const puzzle = [...solution];
  const order = [...GROUPS];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  for (const group of order) {
    for (const c of group) puzzle[c] = 0;
    if (countSolutions(puzzle, 2) !== 1) for (const c of group) puzzle[c] = solution[c];
  }
  return puzzle;
}

const banks: Record<'hard' | 'expert', BankFile> = {
  hard: { difficulty: 'hard', puzzles: [] },
  expert: { difficulty: 'expert', puzzles: [] },
};
const tally: Record<string, number> = {};
const start = Date.now();
let seed = 0;
while (banks.hard.puzzles.length < PER_BANK || banks.expert.puzzles.length < PER_BANK) {
  seed++;
  const puzzle = candidate(seed);
  const level = grade(puzzle);
  tally[level ?? 'null'] = (tally[level ?? 'null'] ?? 0) + 1;
  if (level !== 'hard' && level !== 'expert') continue;
  const bank = banks[level];
  const [lo, hi] = GIVENS[level];
  const n = countGivens(puzzle);
  if (bank.puzzles.length >= PER_BANK || n < lo || n > hi) continue;
  bank.puzzles.push({ seed, puzzle: formatGrid(puzzle) });
  if (seed % 50 === 0) console.log(`seed ${seed}: hard ${banks.hard.puzzles.length}, expert ${banks.expert.puzzles.length}`);
}

for (const [name, bank] of Object.entries(banks)) {
  const lines = bank.puzzles.map((p) => `    ${JSON.stringify(p)}`).join(',\n');
  writeFileSync(join(OUT, `${name}.json`), `{\n  "difficulty": "${bank.difficulty}",\n  "puzzles": [\n${lines}\n  ]\n}\n`);
}
console.log(`seeds 1–${seed}, grades ${JSON.stringify(tally)}, ${((Date.now() - start) / 1000).toFixed(1)} s`);
