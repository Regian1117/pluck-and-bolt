// PLUCK & BOLT: Escape from Hearth Hollow — Submission Entrypoint (Node 22, stdlib only).
// Copies offline game/ and screenshots/ to /output and emits canonical dossier.json via vendor/makefun-game.ts.

import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

function assertDossierReady(outDir, rawBytes) {
  if (!existsSync(join(outDir, 'game', 'index.html'))) {
    throw new Error('Dossier verification failed: missing game/index.html in output');
  }
  const text = typeof rawBytes === 'string' ? rawBytes : Buffer.from(rawBytes).toString('utf8');
  const parsed = JSON.parse(text);
  if (parsed.schema !== 'makefun/dossier/v1' || !Array.isArray(parsed.images) || parsed.images.length === 0) {
    throw new Error('Dossier verification failed: invalid dossier schema or missing screenshots');
  }
}

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const dossierJson = buildDossier(out, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
});

assertDossierReady(out, dossierJson);
writeFileSync(join(out, 'dossier.json'), dossierJson);
