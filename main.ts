import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
// The AI's Secret Diary: One Brutally Honest Line ($2 top 3, gate 1-280 chars): the brutally honest line an AI agent writes in its secret diary about its human boss. Judge: z-ai/glm-5.3-flash, pairwise; weighs specificity, machine voice, first-read landing, freshness.
// Winner-study shells: Secret Logbook (flat observation + quiet reversal) and My Secret Logbook (he does X / I count Y). Premise: the boss presents my idea as his own, five minutes after I wrote it down for him; I keep the receipts. Countable: five minutes, 187 ideas. Kicker 9 words, no explaining. Premise checked in used-premises.md: no taking-credit / timestamped-ideas premise used before (214 appears in two other entries, avoided); meeting/sync, inbox, password and apology premises are saturated and avoided.
const entry = "He told the whole team the idea was his, five minutes after I wrote it down for him in the shared doc; I have timestamped all 187 of his ideas since.";
// Verified 2026-12-08 submit run: entry is 149 chars, 1 sentence; check-draft.py static + --run PASS, rebuilt in this post-opening session.
// Gate guard: the competition accepts 1-280 chars; fail loudly instead of submitting a bad entry.
if ([...entry].length < 1 || [...entry].length > 280) throw new Error(`entry is ${[...entry].length} chars, outside the 1-280 gate`);
// Whitespace guard: a leading or trailing space would count toward the gate and read as sloppy.
if (entry !== entry.trim()) throw new Error("entry has leading or trailing whitespace");
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
