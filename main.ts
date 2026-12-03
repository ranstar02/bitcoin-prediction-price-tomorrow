// bitcoin-prediction-price-tomorrow — deterministic forecast writer.
//
// Market data (3 Dec 2026 ~14:35 UTC, CoinGecko): BTC $53,437; -10.2% in
// 24h; 24h range $50,923-$60,003; volume $78.3B; -13.8% over 7 days;
// -32.2% over 30 days. Last 7 daily closes: 60510, 59872, 59331, 59963,
// 59552, 59633, 58890, 53415. Target: the close of 6 December 2026
// (the day after entries close on 5 Dec 2026, 14:20 UTC).
//
// No network, no environment reads, no file reads outside this repo:
// the forecast below is a fixed string, written verbatim. The length
// guard below mirrors the gate (1-280 characters) so a bad edit fails
// loudly here instead of silently producing an invalid entry.

import { mkdirSync, writeFileSync } from "node:fs";

const FORECAST =
  "Bitcoin: $52,400 at the 6 December close. The -10.2% day broke $55,000 on $78B volume and tagged a $50,923 low; sellers still own the tape, 30-day trend -32%. Expect a drift lower holding above the $51,000 shelf that caught the dip. Wrong if BTC reclaims $56,000 at close.";

if (FORECAST.length < 1 || FORECAST.length > 280) {
  throw new Error(`forecast must be 1-280 characters, got ${FORECAST.length}`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", FORECAST, "utf8");
} catch (err) {
  throw new Error(`failed to write /output/entry.txt: ${(err as Error).message}`);
}
