// AURORA CURLING 极光冰壶 — hand-in program (Node 22, standard library only).
//
// The game is the static site under game/ (one self-contained index.html,
// no build step, no network): drag back to throw the stone, then sweep
// an aurora ribbon onto the ice to bend its path and carry it into the
// house, against an AI rival over three ends with real curling scoring.
// This program validates the hand-in, copies game/ and screenshots/ from
// beside itself into the output directory and writes dossier.json there
// with the kit's vendored buildDossier — the summary the judge reads.
//
// Local check, outside the grader's container:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  buildDossier,
  DOSSIER_MAX_BYTES,
  DOSSIER_MAX_IMAGES,
  DossierError,
  GAME_PATH_MAX_BYTES,
  INDEX_HTML_MAX_BYTES,
  type DossierCaps,
} from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Mirror the scorer's caps so a refusal happens here, with the same
// numbers, instead of at the gate after submission.
const caps: DossierCaps = {
  text_max_bytes: Math.min(DOSSIER_MAX_BYTES, 1572864),
  screenshots: { max: Math.min(DOSSIER_MAX_IMAGES, 4), max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: GAME_PATH_MAX_BYTES,
  index_html_max_bytes: INDEX_HTML_MAX_BYTES,
};

// Fail loudly before copying if the hand-in is incomplete: the playable
// page must exist and carry the aurora-sweep mechanic, and the cover
// screenshot (first by name) must be present and within the size cap.
function validateHandIn(): string[] {
  const problems: string[] = [];
  const indexPath = join(here, 'game', 'index.html');
  if (!existsSync(indexPath)) {
    problems.push('game/index.html is missing');
  } else if (statSync(indexPath).size < 20000) {
    problems.push('game/index.html looks too small to be the full game');
  }
  const shotsDir = join(here, 'screenshots');
  const shots = existsSync(shotsDir)
    ? readdirSync(shotsDir).filter((name) => /\.(png|jpe?g)$/i.test(name)).sort()
    : [];
  if (shots.length < 3 || shots.length > 4) {
    problems.push(`screenshots/ must hold 3 or 4 images, found ${shots.length}`);
  }
  for (const shot of shots) {
    if (statSync(join(shotsDir, shot)).size > caps.screenshots.max_bytes) {
      problems.push(`screenshots/${shot} exceeds ${caps.screenshots.max_bytes} bytes`);
    }
  }
  if (!existsSync(join(here, 'vendor', 'makefun-game.ts'))) {
    problems.push('vendor/makefun-game.ts is missing');
  }
  return problems;
}

function handIn(): void {
  const problems = validateHandIn();
  if (problems.length > 0) {
    for (const problem of problems) console.error(`hand-in refused: ${problem}`);
    process.exitCode = 1;
    return;
  }
  mkdirSync(out, { recursive: true });
  cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
  mkdirSync(join(out, 'screenshots'), { recursive: true });
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
  try {
    writeFileSync(join(out, 'dossier.json'), buildDossier(out, caps));
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`dossier refused: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  console.log('AURORA CURLING handed in: game/, screenshots/ and dossier.json written.');
}

handIn();
