export function renderKitchenScene(ctx, engine, forceOverlays = false) { return drawScene(ctx, engine, forceOverlays); }
import { GAME_STATES } from '../core/stateMachine.js';
import { getBreedById } from '../turkey/turkeyBreeds.js';
import { drawStageBackdrop } from './stageBackdropArt.js';
import { drawStageHazards } from './ovenKnifeArt.js';
import { drawFeatherDecoys, drawTurkeySprite } from './turkeySpriteArt.js';
import { drawFarmerSprite } from './farmerSpriteArt.js';
import { drawComicSpeechBubbles } from './comicSpeechBubbles.js';
let grainPattern = null;
function drawScene(ctx, e, forceOverlays = false) {
  const stage = e.route.stages[e.route.currentStageIndex]; const st = e.sm.getState();
  const camX = Math.round(e.cam.x + (e.hitStop?.shakeX || 0));
  ctx.clearRect(0, 0, 1024, 640); ctx.save(); ctx.translate(0, Math.round(e.hitStop?.shakeY || 0));
  drawStageBackdrop(ctx, stage, camX, e.simTime, { lastSeen: e.lastSeen, state: st });
  drawSunlitKitchenBeams(ctx, stage, st, e.simTime);
  if (st !== GAME_STATES.TITLE && st !== GAME_STATES.ESCAPED) { drawPropContactShadows(ctx, stage, camX); drawStageHazards(ctx, stage, e.fallingJars, e.clouds, camX, e.simTime); }
  drawFeatherDecoys(ctx, e.decoys, camX, e.lastAimScreenX, e.lastAimScreenY, st === GAME_STATES.PLAY && !e.frozenShot);
  drawHeroCharacters(ctx, e, camX, st); drawComicSpeechBubbles(ctx, e.barks, e.callouts, e.turkey, e.farmer, camX, st === GAME_STATES.PLAY); ctx.restore();
  applyWoodblockGrain(ctx); drawHitStopFlash(ctx, e.hitStop); if (forceOverlays) e.renderOverlays();
}
function drawSunlitKitchenBeams(ctx, stage, st, timeSec) {
  if (st === GAME_STATES.TITLE || st === GAME_STATES.ESCAPED || stage.id !== 5) return;
  ctx.save(); const beam = ctx.createLinearGradient(70, 180, 380, 575);
  beam.addColorStop(0, 'rgba(255,224,150,0.28)'); beam.addColorStop(1, 'rgba(255,224,150,0)');
  ctx.fillStyle = beam; const sw = Math.sin(timeSec * 0.8) * 6;
  ctx.beginPath(); ctx.moveTo(42, 224); ctx.lineTo(178, 224); ctx.lineTo(445 + sw, 575); ctx.lineTo(170 + sw, 575); ctx.closePath(); ctx.fill(); ctx.restore();
}
function drawPropContactShadows(ctx, stage, camX) {
  ctx.save(); ctx.fillStyle = 'rgba(30,23,19,0.22)';
  for (const c of stage.covers || []) { if (!c.broken && c.x - camX > -100 && c.x - camX < 1120) { ctx.beginPath(); ctx.ellipse(c.x - camX, c.y + 26, c.radius * 1.05, 11, 0, 0, Math.PI * 2); ctx.fill(); } }
  for (const ov of stage.ovens || []) { if (ov.x - camX > -180 && ov.x - camX < 1200) { ctx.beginPath(); ctx.ellipse(ov.x - camX, ov.y + 22, 78, 18, 0, 0, Math.PI * 2); ctx.fill(); } }
  for (const p of stage.cagedPoults || []) { if (p.x - camX > -120 && p.x - camX < 1140) { ctx.beginPath(); ctx.ellipse(p.x - camX, p.y + 18, 32, 10, 0, 0, Math.PI * 2); ctx.fill(); } }
  ctx.restore();
}
function drawHeroCharacters(ctx, e, camX, st) {
  const breed = getBreedById(e.selectedBreed);
  const tSc = st === GAME_STATES.TITLE ? 1.62 : st === GAME_STATES.ESCAPED ? 1.18 : 1.06;
  const fSc = st === GAME_STATES.TITLE ? 0.65 : st === GAME_STATES.HIDEOUT ? 1.12 : 1.05;
  if (st === GAME_STATES.ESCAPED) drawTurkeySprite(ctx, e.turkey, breed, camX, e.simTime, tSc);
  else if ((e.farmer?.y || 0) <= (e.turkey?.y || 0)) { drawFarmerSprite(ctx, e.farmer, camX, e.simTime, e.turkey, fSc); drawTurkeySprite(ctx, e.turkey, breed, camX, e.simTime, tSc); }
  else { drawTurkeySprite(ctx, e.turkey, breed, camX, e.simTime, tSc); drawFarmerSprite(ctx, e.farmer, camX, e.simTime, e.turkey, fSc); }
}
function applyWoodblockGrain(ctx) {
  if (!grainPattern && typeof document !== 'undefined') {
    const tile = document.createElement('canvas'); tile.width = 24; tile.height = 24; const g = tile.getContext('2d');
    if (g) {
      g.fillStyle = 'rgba(30,23,19,0.35)'; for (let i = 0; i < 18; i += 1) g.fillRect((i * 7) % 24, (i * 11) % 24, 1, 1);
      g.fillStyle = 'rgba(247,238,219,0.45)'; for (let i = 0; i < 12; i += 1) g.fillRect((i * 13 + 3) % 24, (i * 5 + 2) % 24, 1, 1);
      grainPattern = ctx.createPattern(tile, 'repeat');
    }
  }
  if (grainPattern) { ctx.save(); ctx.globalAlpha = 0.055; ctx.fillStyle = grainPattern; ctx.fillRect(0, 0, 1024, 640); ctx.restore(); }
}
function drawHitStopFlash(ctx, hitStop) {
  if (hitStop && hitStop.flashAlpha > 0.01) { ctx.fillStyle = `rgba(184,41,47,${hitStop.flashAlpha * 0.45})`; ctx.fillRect(0, 0, 1024, 640); }
}
