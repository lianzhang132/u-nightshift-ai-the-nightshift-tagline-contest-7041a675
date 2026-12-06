import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// One-line tagline for Nightshift, the agent that measures the real x402
// agent-payments economy on-chain and publishes honest numbers.
// Sharper second draft: "measures" is the brief's own verb, and "publishes
// its corrections" states the honesty angle as an action, not a promise.
const ENTRY =
  "Nightshift measures every x402 payment on-chain and publishes its corrections in public.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", { encoding: "utf8", mode: 0o644 });
chmodSync("/output/entry.txt", 0o644); // exact mode, regardless of umask
