export function renderKitchenScene(ctx, e, forceOverlays = false) { return drawScene(ctx, e, forceOverlays); }
import { GAME_STATES } from '../core/stateMachine.js';
import { getBreedById } from '../turkey/turkeyBreeds.js';
import { drawStageBackdrop } from './stageBackdropArt.js';
import { drawStageHazards } from './ovenKnifeArt.js';
import { drawFeatherDecoys, drawTurkeySprite } from './turkeySpriteArt.js';
import { drawFarmerSprite } from './farmerSpriteArt.js';
import { drawComicSpeechBubbles } from './comicSpeechBubbles.js';

function drawScene(ctx, e, forceOverlays = false) {
  const stage = e.route.stages[e.route.currentStageIndex]; const st = e.sm.getState();
  const camX = Math.round(e.cam.x + (e.hitStop?.shakeX || 0));
  ctx.clearRect(0, 0, 1024, 640); ctx.save(); ctx.translate(0, Math.round(e.hitStop?.shakeY || 0));
  drawStageBackdrop(ctx, stage, camX, e.simTime, { lastSeen: e.lastSeen, state: st });
  if (st !== GAME_STATES.TITLE && st !== GAME_STATES.ESCAPED) drawStageHazards(ctx, stage, e.fallingJars, e.clouds, camX, e.simTime);
  drawFeatherDecoys(ctx, e.decoys, camX, e.lastAimScreenX, e.lastAimScreenY, st === GAME_STATES.PLAY && !e.frozenShot);
  const breed = getBreedById(e.selectedBreed);
  const tSc = st === GAME_STATES.TITLE ? 1.62 : st === GAME_STATES.ESCAPED ? 1.18 : 1.0;
  const fSc = st === GAME_STATES.TITLE ? 0.65 : st === GAME_STATES.HIDEOUT ? 1.12 : 1.0;
  if (st === GAME_STATES.ESCAPED) drawTurkeySprite(ctx, e.turkey, breed, camX, e.simTime, tSc);
  else if ((e.farmer?.y || 0) <= (e.turkey?.y || 0)) { drawFarmerSprite(ctx, e.farmer, camX, e.simTime, e.turkey, fSc); drawTurkeySprite(ctx, e.turkey, breed, camX, e.simTime, tSc); }
  else { drawTurkeySprite(ctx, e.turkey, breed, camX, e.simTime, tSc); drawFarmerSprite(ctx, e.farmer, camX, e.simTime, e.turkey, fSc); }
  drawComicSpeechBubbles(ctx, e.barks, e.callouts, e.turkey, e.farmer, camX, st === GAME_STATES.PLAY); ctx.restore();
  if (e.hitStop?.flashAlpha > 0.01) { ctx.fillStyle = `rgba(184,41,47,${e.hitStop.flashAlpha * 0.45})`; ctx.fillRect(0, 0, 1024, 640); }
  if (forceOverlays) e.renderOverlays();
}
