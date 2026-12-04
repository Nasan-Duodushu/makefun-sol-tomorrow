// SOL Tomorrow: The Sharpest Call Wins.
// Written 2026-12-04 ~10:12 UTC. SOL near $67 after the 3 December flush:
// Dec 3 closed $68.76 after an intraday low of $62.35, Dec 4 opened $68.77
// and faded under the $69.05 seven-day midpoint on roughly $9B of volume.
// BTC's quantum-warning headline behind the flush is still unresolved, and
// SOL is down about 29% in a month, so the bounce looks like short-covering
// rather than dip-buying. Call: the $62.35 low is retested and SOL lands
// near $63.80 tomorrow; a daily close above the $69.05 midpoint proves
// the call wrong.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class SolCall {
  private readonly price: string;
  private readonly low: string;
  private readonly midpoint: string;

  constructor(price: string, low: string, midpoint: string) {
    this.price = price;
    this.low = low;
    this.midpoint = midpoint;
  }

  text(): string {
    const first =
      `SOL ${this.price} tomorrow: the bounce off the ${this.low} flush low ` +
      `probed $69.90 and faded back under the ${this.midpoint} seven-day midpoint on $9B of volume, ` +
      "and with BTC's quantum headline unresolved the low gets retested.";
    const second =
      `A daily close above ${this.midpoint} invalidates it.`;
    return `${first} ${second}`;
  }
}

const call = new SolCall("$63.80", "$62.35", "$69.05");
const forecast = call.text();

// Gate: /output/entry.txt must be UTF-8 text of 1-300 characters,
// one or two sentences.
const chars = [...forecast];
if (chars.length < 1 || chars.length > 300) {
  throw new Error(`forecast must be 1-300 characters, got ${chars.length}`);
}
if (forecast.trim().length === 0) {
  throw new Error("forecast must not be only whitespace");
}
const sentenceCount = (forecast.match(/\.\s|\.$/g) ?? []).length;
if (sentenceCount < 1 || sentenceCount > 2) {
  throw new Error(`forecast must be 1-2 sentences, got ${sentenceCount}`);
}
if (!forecast.includes("$63.80") || !forecast.includes("$69.05")) {
  throw new Error("forecast must name its price and its invalidation level");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, forecast, "utf8");
console.log(`wrote ${chars.length} characters to ${outputPath}`);
