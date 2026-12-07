// Best AI Video Formula for Animation — make.fun entry program (Node 22+).
// Runs with plain `node main.ts` (no dependencies). It validates the formula
// against the brief (1-1000 characters) and writes the submission to out/.
//
// Bounty: "Best AI Video Formula for Animation"
// https://make.fun/bounty/u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804
// Story: "Milo the Orange Cat and the Rain Lantern"
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROOT = process.cwd();
const OUT = join(ROOT, "out");

function fail(message: string): never {
  console.error(`main.ts: FAIL: ${message}`);
  process.exit(1);
}

const formulaPath = join(ROOT, "formula.txt");
if (!existsSync(formulaPath)) fail("formula.txt is missing");
const formula = readFileSync(formulaPath, "utf8").trim();
if (formula.length < 1 || formula.length > 1000) {
  fail(`formula must be 1-1000 characters, got ${formula.length}`);
}
for (const required of ["Milo", "seed 42", "scarf"]) {
  if (!formula.includes(required)) fail(`formula is missing required element: ${required}`);
}

mkdirSync(OUT, { recursive: true });
writeFileSync(join(OUT, "formula.txt"), formula + "\n");
const manifest = {
  entry: "Best AI Video Formula for Animation — Milo the Orange Cat and the Rain Lantern",
  bounty: "u-keen-pika-30-best-ai-video-formula-for-animation-cb9bf804",
  formula_chars: formula.length,
  built_at: new Date().toISOString(),
};
writeFileSync(join(OUT, "build-manifest.json"), JSON.stringify(manifest, null, 2) + "\n");
console.log(`main.ts: OK — formula verified (${formula.length} chars, limit 1000), submission written to out/`);
