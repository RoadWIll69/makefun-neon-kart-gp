// ROADWILL: NEON KART GP — entry dossier.
// Prints a deterministic summary of the shipped game and its screenshots.
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const here = (rel: string) => new URL(rel, import.meta.url);

function fingerprint(rel: string): string {
  const bytes = readFileSync(here(rel));
  const hash = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
  return `${rel.replace("./", "")}  ${bytes.length} bytes  sha256:${hash}`;
}

const lines: string[] = [
  "ROADWILL: NEON KART GP",
  "=======================",
  "",
  "A top-down neon drift-kart racer for the desktop browser, one static file,",
  "no network, no build step. Open game/index.html and race.",
  "",
  "THE RACE",
  "- 3 laps against 7 AI rivals (VEX, MIRA, KOBALT, SABLE, JUNO, RHEA, ONYX)",
  "  with light rubber-banding, live position P1-P8 and a full standings tower.",
  "- You start 4th on the grid and fight through the pack to cross first.",
  "- One closed circuit: a hairpin, a chicane, a start straight with a packed",
  "  grandstand, and a dirt shortcut patch that slows you if you cut it wrong.",
  "",
  "DRIVING",
  "- WASD / arrow keys drive, SHIFT drifts, SPACE fires your item, P pauses.",
  "- Holding a drift charges the meter cyan to amber; releasing it past half",
  "  charge fires a drift boost with a flame trail. Touch buttons on mobile.",
  "- Off-road grass/dirt cuts your top speed roughly in half; kart contact",
  "  shoves both racers; a wrong-way warning appears if you turn around.",
  "",
  "ITEMS (from the glowing ? boxes)",
  "- NITRO: instant boost. OIL: a slick dropped behind you that spins rivals.",
  "- SHIELD: a bubble that blocks one oil spin. Trailing racers draw better",
  "  items, leaders draw defensive ones, so the pack stays honest.",
  "",
  "PRESENTATION",
  "- Red-neon night circuit, kerbs, chequered start line, minimap with live",
  "  rival dots, big position/lap/time/best-lap HUD, speedo, drift meter,",
  "  item slot, 3-2-1 countdown, final-lap call, podium results table.",
  "- Deterministic screenshot scenes: ?shot=start | play | drift | finish.",
  "",
  "FILES",
  fingerprint("./game/index.html"),
  fingerprint("./screenshots/1-start.jpg"),
  fingerprint("./screenshots/2-play.jpg"),
  fingerprint("./screenshots/3-drift.jpg"),
  fingerprint("./screenshots/4-finish.jpg"),
  "",
  "GAS TERUS — TANPA REM.",
];

console.log(lines.join("\n"));
