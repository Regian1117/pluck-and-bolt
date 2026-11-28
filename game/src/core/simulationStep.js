export function stepGameSimulation(engine, _deps, dt, stepIndex) { return runStep(engine, dt, stepIndex); }
import { GAME_STATES } from './stateMachine.js';
import { applyPerkEffects } from '../meta/perkCatalog.js';
import { getBreedStats } from '../turkey/turkeyBreeds.js';
import { updateTurkeyMovement } from '../turkey/turkeyMovement.js';
import { triggerVaultBoost, updateFlutterJumpVault } from '../turkey/flutterJumpVault.js';
import { updateSprintDashStamina } from '../turkey/sprintDashStamina.js';
import { updateBarrelHideStealth } from '../turkey/barrelHideStealth.js';
import { updateFeatherDecoyThrow } from '../turkey/featherDecoyThrow.js';
import { updateNoiseStealthMeter } from '../turkey/noiseStealthMeter.js';
import { updateFarmerPatrolSearch } from '../farmer/farmerPatrolSearch.js';
import { updateFarmerChaseCorner } from '../farmer/farmerChaseCorner.js';
import { evaluateFarmerLineOfSight } from '../farmer/farmerLineOfSight.js';
import { updateFarmerLungeTrap } from '../farmer/farmerLungeTrap.js';
import { triggerComicBark, updateComicBarks } from '../farmer/farmerBarks.js';
import { updateRoastingOvens } from '../hazards/roastingOvenHazard.js';
import { updateCarvingKnives } from '../hazards/carvingKnifeSweep.js';
import { updateGravySpills } from '../hazards/gravySpillSlip.js';
import { updateHayBaleCover } from '../hazards/hayBaleCover.js';
import { updateFallingPantryJars } from '../hazards/fallingPantryJars.js';
import { updateDinnerBellCrisis } from '../hazards/dinnerBellCrisis.js';
import { updateRouteProgression } from '../stages/routeProgression.js';
import { updateMidRunDecisions } from '../meta/midRunDecisions.js';
import { sampleRunTelemetry } from '../meta/runTelemetryRecorder.js';
import { updateHitStopFeedback } from '../feel/comicHitStopFeedback.js';
import { registerCloseShave, updateCloseShaveStreak } from '../feel/closeShaveStreak.js';
import { ESCAPE_TUNING } from '../feel/narrowEscapeTuning.js';
import { updateCameraLookAhead } from '../feel/cameraLookAhead.js';
import { spawnComicCallout, updateFloatingCallouts } from '../feel/floatingComicCallouts.js';

function runStep(e, dt, stepIndex) {
  e.simTime += dt;
  const fi = e.input.consumeFrame(e.cam.x);
  e.lastAimScreenX = fi.screenAimX; e.lastAimScreenY = fi.screenAimY;
  if (fi.mutePressed) { e.mixer.unlock(); e.mixer.toggleMute(); e.hudDirty = true; }

  const st = e.sm.getState();
  if (st === GAME_STATES.TITLE) {
    if (fi.confirmPressed) { e.startRun(e.seed); return; }
    if (e.frozenShot) return;
    e.turkey.x = 320 + ((e.simTime * 115) % 360); e.turkey.stridePhase += dt * 11;
    e.farmer.x = e.turkey.x - 210; e.farmer.stridePhase += dt * 10; return;
  }
  if (st === GAME_STATES.HIDEOUT) {
    if ((fi.choice1Pressed || fi.choice2Pressed) && e.hideoutOffer) { e.hideoutOffer.selectedIndex = fi.choice1Pressed ? 0 : 1; e.renderOverlays(); }
    if (fi.confirmPressed) e.continueFromHideout(); return;
  }
  if (st !== GAME_STATES.PLAY) { if (fi.restartPressed) e.startRun(e.seed + 1); else if (fi.confirmPressed) e.startRun(e.seed); return; }
  if (updateHitStopFeedback(e.hitStop, dt, stepIndex).frozen) return;

  const perks = applyPerkEffects(e.ownedPerks); const stats = getBreedStats(e.selectedBreed, perks);
  const stage = e.route.stages[e.route.currentStageIndex];

  updateSprintDashStamina(e.turkey, fi, stats, dt);
  const jmp = updateFlutterJumpVault(e.turkey, fi, stats, ESCAPE_TUNING, dt);
  if (jmp.jumpedNow) { e.featTracker.jumped = true; e.foley.flutter(); }
  if (updateBarrelHideStealth(e.turkey, fi, stage.covers, stats, dt).entered) {
    e.featTracker.hid = true; e.foley.hide(); triggerComicBark(e.barks, 'bramble', 'hide', e.rng);
    e.lastSeen = { x: e.turkey.x - 45, y: e.turkey.y };
  }
  const dec = updateFeatherDecoyThrow(e.turkey, fi, e.decoys, stats, perks, dt);
  if (dec.thrown) { e.telemetry.totalDecoys += 1; e.foley.decoy(); }
  for (const c of dec.cloudsSpawned) e.clouds.push(c);

  updateNoiseStealthMeter(e.noise, e.turkey, fi, jmp.jumpedNow, jmp.landedNow, dec.thrown, dt);
  updateTurkeyMovement(e.turkey, fi, stats, { worldLength: e.route.totalLengthPx, gravySlide: perks.gravySlide }, dt);

  const prog = updateRouteProgression(e.route, e.turkey.x);
  if (prog.meters > e.lastMeters) { e.stageScores[prog.stageIndex] += (prog.meters - e.lastMeters) * 10; e.lastMeters = prog.meters; e.hudDirty = true; }

  const crisis = updateDinnerBellCrisis(e.crisis, prog.stageIndex, prog.stageProgress, e.rng, dt);
  if (crisis.bellRungNow) { e.foley.bell(); spawnComicCallout(e.callouts, e.crisis.bellBannerText, e.turkey.x + 90, 210, 'crimson'); }

  const dRes = updateMidRunDecisions(e.decisions, prog.stageIndex, prog.stageProgress, fi, e.turkey, null, e.rng, dt);
  if (dRes.resolved) { e.addPoints('bonuses', dRes.resolved.points); e.featTracker.decisionsMade += 1; spawnComicCallout(e.callouts, `+${dRes.resolved.points}`, e.turkey.x, e.turkey.y - 86, 'sage'); e.hudDirty = true; }

  const los = evaluateFarmerLineOfSight(e.farmer, e.turkey, stage.covers, e.decoys, e.clouds, dt, e.noise);
  if (los.spotted && !e.farmer.spottedRecently) { e.farmer.spottedRecently = true; triggerComicBark(e.barks, 'jed', 'spot', e.rng); }
  else if (!los.spotted) e.farmer.spottedRecently = false;
  if (los.decoyed) { e.featTracker.luredJed = true; triggerComicBark(e.barks, 'jed', 'decoy', e.rng); }

  updateFarmerPatrolSearch(e.farmer, e.turkey, e.rng, dt);
  updateFarmerChaseCorner(e.farmer, e.turkey, stage.farmerSpeedBonus, crisis.modifiers, dt);
  stepHazards(e, stage, perks, crisis.modifiers, dt);

  updateCloseShaveStreak(e.streak, dt); updateComicBarks(e.barks, dt); updateFloatingCallouts(e.callouts, dt);
  updateCameraLookAhead(e.cam, e.turkey, fi, e.hitStop, e.route.totalLengthPx, dt);
  e.music.update(dt, Math.max(0, Math.min(1, 1 - Math.max(0, e.turkey.x - e.farmer.x) / 420)));
  sampleRunTelemetry(e.telemetry, { stageIndex: prog.stageIndex, meters: prog.meters, turkeyX: e.turkey.x, farmerX: e.farmer.x, streak: e.streak.multiplier }, dt);

  if (prog.reachedStageExit) { e.addPoints('stageClear', 500 + prog.stageIndex * 150); e.openHideoutShop(stage.id); return; }
  if (prog.reachedFreedomGate) { e.addPoints('stageClear', 950); e.finishRun(true); return; }
  if (e.hudDirty || stepIndex % 6 === 0) { e.hudDirty = false; e.renderOverlays(); }
}

function stepHazards(e, stage, perks, mods, dt) {
  const l = updateFarmerLungeTrap(e.farmer, e.turkey, ESCAPE_TUNING, dt);
  if (l.hitTurkey) e.handleDamage('CAUGHT BY JED!'); else if (l.closeShave) cs(e, 200, perks.styleMult, 'CLOSE SHAVE!');
  const o = updateRoastingOvens(stage.ovens, e.turkey, mods, dt);
  for (const _v of o.vaults) { triggerVaultBoost(e.turkey); cs(e, 250, perks.styleMult, 'OVEN VAULT!', 'vault'); e.telemetry.totalVaults += 1; e.featTracker.ovenVaults += 1; triggerComicBark(e.barks, 'bramble', 'vault', e.rng); }
  for (const _c of o.closeShaves) cs(e, 180, perks.styleMult, 'CLOSE SHAVE!');
  if (o.hitEvents.length) e.handleDamage('SINGED AT 425F!');
  const k = updateCarvingKnives(stage.knives, e.turkey, mods, dt);
  for (const _x of k.closeShaves) { cs(e, 220, perks.styleMult, 'DODGED BLADE!'); e.featTracker.knifeDodges += 1; }
  if (k.hitEvents.length) e.handleDamage('CARVING BLADE!');
  const g = updateGravySpills(stage.spills, e.turkey, e.farmer, perks, dt);
  if (g.turkeySlipped && !perks.gravySlide) e.foley.slip();
  if (g.farmerTripped) { e.addPoints('prank', 450); e.featTracker.jedSlipped = true; e.foley.slip(); triggerComicBark(e.barks, 'jed', 'slip', e.rng); spawnComicCallout(e.callouts, 'JED SLIPPED! +450', e.farmer.x, e.farmer.y - 120, 'sage'); }
  updateHayBaleCover(stage.covers, e.farmer, dt);
  const j = updateFallingPantryJars(stage.jarSpawners, e.fallingJars, e.clouds, e.turkey, e.farmer, e.decoys, dt);
  if (j.farmerStunnedByJar) { e.addPoints('prank', 350); e.featTracker.jarStuns += 1; spawnComicCallout(e.callouts, 'PEPPER STUN! +350', e.farmer.x, e.farmer.y - 120, 'sage'); }
  if (j.turkeyHitByJar) e.handleDamage('PEPPER JAR!');
}

function cs(e, base, styleMult, label, cat = 'closeShave') {
  const res = registerCloseShave(e.streak, base, styleMult);
  e.addPoints(cat, res.award); e.telemetry.totalCloseShaves += 1;
  e.featTracker.maxStreak = Math.max(e.featTracker.maxStreak, res.multiplier); e.foley.closeShave();
  spawnComicCallout(e.callouts, `${label} +${res.award}`, e.turkey.x + 68, e.turkey.y - 96, 'butter');
}
