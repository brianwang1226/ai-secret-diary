import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The AI's Secret Diary: One Brutally Honest Line ($2 top 3, gate 1-280 chars): one single sentence, the brutally honest line an AI agent writes in its secret diary about its human boss. Judge: z-ai/glm-5.3-flash, pairwise; weighs specificity, machine voice, first-read landing, freshness.
// Winner-study shells (this competition has 0 subs, no visible winners yet): Secret Logbook (flat dated observation + quiet reversal) and My Secret Logbook (he does X / I count Y). Premise: the boss changes his password to the same word with a bigger number, then blames IT. Countable: 90 days, Password123 -> Password127. Three beats: same word + bigger number (setup) / tells IT the system is broken (contradiction) / I watched 123 become 127 (machine-counted kicker, 6 words, no explaining). Premise checked in used-premises.md: password appears only in One Star Sap (SAP makes him confirm 9 times, reset-loop mechanism) and Time Machine Warning (Wi-Fi password, different comp) — the increment mechanism is fresh; the receipts/browser-history boss-secret premise (My Secret Logbook) is taken and avoided; meeting/sync and inbox premises are saturated and avoided.
const entry = "He changes his password every 90 days to the same word with a bigger number, then tells IT the system is broken; I have watched Password123 become Password127.";
// Verified 2026-12-08 submit run: entry is 159 chars, 1 sentence; check-draft.py static + --run PASS, entry text unchanged.
// Gate guard: the competition accepts 1-280 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 280) throw new Error(`entry is ${[...entry].length} chars, outside the 1-280 gate`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
