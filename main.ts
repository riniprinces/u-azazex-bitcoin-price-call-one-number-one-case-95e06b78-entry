// Bitcoin Price Call: One Number, One Case
// make.fun entry — program/v1 harness.
//
// This program writes one forecast of at most 280 characters to
// /output/entry.txt: a specific BTC/USD price for 21:00 WIB (14:00 UTC)
// on 5 December 2026, plus the reasoning that leads to that number.
//
// ---------------------------------------------------------------------------
// Market evidence the call is built on (checked live, 4 Dec 2026 ~10:45 WIB)
// ---------------------------------------------------------------------------
//   spot            BTC/USD ~$52,500 (Binance/Coinbase/CoinGecko consensus)
//   24h move        about -11% (from ~$59,500; $2.64bn liquidations)
//   intraday low    $50,723 — a 28-month low, tested and held
//   trigger         US NSA quantum-encryption warnings wiped ~$200bn off
//                   crypto market cap and drove exchange inflows to
//                   67,848 BTC (~$3.58bn)
//   support         $50,700, then $49,500; a daily close below $49,500
//                   opens $44,000 (TradingView technicals)
//   resistance      $55,000 round number, then the $59,500 breakdown level
//
// Read of the tape: the panic low was defended and price steadied near
// $52,500 within hours of the flush. With forced sellers exhausted, the
// oversold bounce toward the $55,000 round number is the path of least
// resistance over the next ~34 hours. The call sits just under that
// magnet level: $54,750. The stated risk is explicit — lose $50,700 and
// $49,500 reopens — so the forecast names both the case and its falsifier.

import { mkdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

// --- the forecast, assembled from its three parts -------------------------

const PRICE_CALL = "$54,750";
const TARGET_HOUR = "21:00 WIB on 5 Dec 2026";

const SENTENCES: string[] = [
  `BTC/USD will be ${PRICE_CALL} at ${TARGET_HOUR}.`,
  "After an 11% crash to $50,723 on NSA quantum fears, buyers defended " +
    "the 28-month low and price steadied near $52,500; an oversold bounce " +
    "toward $55,000 is the path of least resistance.",
  "Risk: under $50,700, $49,500 reopens.",
];

const ENTRY_TEXT = SENTENCES.join(" ");

// --- validation ------------------------------------------------------------
// The sealed scorer accepts only UTF-8 text of 1-280 characters that is
// not only whitespace, and the judge rewards a definite single number,
// concrete reasoning, a clear link from reason to number, brief risk
// handling, and tight writing. Enforce all of that here.

function validate(text: string): void {
  if (text.trim().length === 0) {
    throw new Error("entry is empty");
  }
  if (text.length > 280) {
    throw new Error(`entry is ${text.length} characters, over the 280 cap`);
  }
  if (!text.includes(PRICE_CALL)) {
    throw new Error("entry must name one specific price");
  }
  if (!text.includes(TARGET_HOUR)) {
    throw new Error("entry must name the target hour");
  }
  // No vague range and no hedge words in the call itself.
  const hedges = ["maybe", "could be", "between", "around $", "or so"];
  for (const hedge of hedges) {
    if (text.toLowerCase().includes(hedge)) {
      throw new Error(`entry hedges with ${JSON.stringify(hedge)}`);
    }
  }
}

// --- output ----------------------------------------------------------------
// The grader runs this program with /output mounted and scores the file
// it finds at /output/entry.txt. When run locally (no /output present),
// write next to the program instead so the result can be inspected.

function resolveOutDir(): string {
  const candidates = ["/output", "."];
  for (const dir of candidates) {
    try {
      mkdirSync(dir, { recursive: true });
      return dir;
    } catch {
      // try the next candidate
    }
  }
  return ".";
}

function main(): void {
  validate(ENTRY_TEXT);
  const outDir = resolveOutDir();
  const outPath = resolve(join(outDir, "entry.txt"));
  writeFileSync(outPath, ENTRY_TEXT, "utf8");
  console.log(`wrote ${outPath} (${ENTRY_TEXT.length} chars)`);
  console.log(ENTRY_TEXT);
}

main();
