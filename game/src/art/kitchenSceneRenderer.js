export function renderKitchenScene(ctx, engine, forceOverlays = false) { return drawScene(ctx, engine, forceOverlays); }
import { GAME_STATES } from '../core/stateMachine.js';
import { getBreedById } from '../turkey/turkeyBreeds.js';
import { drawStageBackdrop } from './stageBackdropArt.js';
import { drawStageHazards } from './ovenKnifeArt.js';
import { drawFeatherDecoys, drawTurkeySprite } from './turkeySpriteArt.js';
import { drawFarmerSprite } from './farmerSpriteArt.js';
import { drawComicSpeechBubbles } from './comicSpeechBubbles.js';

function drawScene(ctx, engine, forceOverlays = false) {
  const stage = engine.route.stages[engine.route.currentStageIndex];
  const st = engine.sm.getState();
  const camX = Math.round(engine.cam.x + (engine.hitStop?.shakeX || 0));
  ctx.clearRect(0, 0, 1024, 640);
  ctx.save();
  ctx.translate(0, Math.round(engine.hitStop?.shakeY || 0));

  drawStageBackdrop(ctx, stage, camX, engine.simTime, { lastSeen: engine.lastSeen, state: st });
  if (st !== GAME_STATES.TITLE && st !== GAME_STATES.ESCAPED) {
    drawStageHazards(ctx, stage, engine.fallingJars, engine.clouds, camX, engine.simTime);
  }
  drawFeatherDecoys(ctx, engine.decoys, camX, engine.lastAimScreenX, engine.lastAimScreenY, st === GAME_STATES.PLAY && !engine.frozenShot);

  const breed = getBreedById(engine.selectedBreed);
  const tScale = st === GAME_STATES.TITLE ? 1.62 : st === GAME_STATES.ESCAPED ? 1.18 : 1.0;
  const fScale = st === GAME_STATES.TITLE ? 0.65 : st === GAME_STATES.HIDEOUT ? 1.12 : 1.0;

  if (st === GAME_STATES.ESCAPED) {
    drawTurkeySprite(ctx, engine.turkey, breed, camX, engine.simTime, tScale);
  } else if ((engine.farmer?.y || 0) <= (engine.turkey?.y || 0)) {
    drawFarmerSprite(ctx, engine.farmer, camX, engine.simTime, engine.turkey, fScale);
    drawTurkeySprite(ctx, engine.turkey, breed, camX, engine.simTime, tScale);
  } else {
    drawTurkeySprite(ctx, engine.turkey, breed, camX, engine.simTime, tScale);
    drawFarmerSprite(ctx, engine.farmer, camX, engine.simTime, engine.turkey, fScale);
  }

  drawComicSpeechBubbles(ctx, engine.barks, engine.callouts, engine.turkey, engine.farmer, camX, st === GAME_STATES.PLAY);
  ctx.restore();

  if (engine.hitStop?.flashAlpha > 0.01) {
    ctx.fillStyle = `rgba(184, 41, 47, ${engine.hitStop.flashAlpha * 0.45})`;
    ctx.fillRect(0, 0, 1024, 640);
  }
  if (forceOverlays) engine.renderOverlays();
}
