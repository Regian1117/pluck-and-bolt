export function createWorldSession(deps) { return buildWorldSession(deps); }
import { createDeterministicRng } from '../core/deterministicRng.js';
import { GAME_STATES } from '../core/stateMachine.js';
import { advanceToNextStage, createRouteProgression } from './routeProgression.js';
import { getBreedById } from '../turkey/turkeyBreeds.js';
import { createTurkeyState } from '../turkey/turkeyMovement.js';
import { createNoiseStealthState } from '../turkey/noiseStealthMeter.js';
import { createFarmerState } from '../farmer/farmerPatrolSearch.js';
import { createBarkSystem } from '../farmer/farmerBarks.js';
import { createCrisisController } from '../hazards/dinnerBellCrisis.js';
import { createHideoutShopOffer, pickHideoutPerk } from '../meta/hideoutRefitShop.js';
import { applyPerkEffects } from '../meta/perkCatalog.js';
import { createDecisionManager } from '../meta/midRunDecisions.js';
import { createRunFeatTracker } from '../meta/comicFeatsLedger.js';
import { createScoreLedger, recordScoreEvent } from '../meta/escapeScoring.js';
import { createRunTelemetry } from '../meta/runTelemetryRecorder.js';
import { createHitStopFeedback } from '../feel/comicHitStopFeedback.js';
import { createCloseShaveStreak } from '../feel/closeShaveStreak.js';
import { createCameraState } from '../feel/cameraLookAhead.js';
import { createFloatingCallouts } from '../feel/floatingComicCallouts.js';
function buildWorldSession({ progress, mixer, music, foley, sm, announce }) {
  const e = {
    sm, progress, mixer, music, foley, announce, seed: 1, rng: createDeterministicRng(1), selectedBreed: progress.selectedBreed || 'bramble',
    ownedPerks: [], route: null, turkey: null, farmer: null, noise: null, decoys: [], fallingJars: [], clouds: [], lastSeen: null,
    barks: null, crisis: null, decisions: null, featTracker: null, scoreLedger: null, stageScores: [0, 0, 0, 0, 0], telemetry: null,
    hitStop: null, streak: null, cam: null, callouts: [], hideoutOffer: null, endSummary: null, lastMeters: 0, simTime: 0,
    lastAimScreenX: 512, lastAimScreenY: 320, frozenShot: false, hudDirty: true, loop: null,
    addPoints(cat, pts) { const i = e.route ? e.route.currentStageIndex : 0; recordScoreEvent(e.scoreLedger, cat, pts); if (cat !== 'escape') e.stageScores[i] = (e.stageScores[i] || 0) + pts; },
    currentLiveTotal: () => e.stageScores.reduce((a, b) => a + b, 0) + (e.scoreLedger?.escapeBonus || 0),
  };
  return e;
}
function resetEntities(e, tx, ty, tz, fx, fy) {
  const b = getBreedById(e.selectedBreed); e.route = createRouteProgression(e.rng); e.turkey = createTurkeyState(b.id, tx, ty, b.stats.extraFeathers || 0); e.turkey.z = tz;
  e.farmer = createFarmerState(fx, fy); e.noise = createNoiseStealthState(); e.decoys = []; e.fallingJars = []; e.clouds = []; e.lastSeen = null; e.callouts = createFloatingCallouts(); e.barks = createBarkSystem(); e.cam = createCameraState(0);
}
export function prepareTitleDioramaState(engine, seed = engine.seed) {
  const e = engine; e.seed = Math.max(1, Number(seed) || 1); e.rng = createDeterministicRng(e.seed); resetEntities(e, 475, 420, 18, 200, 424); e.farmer.mode = 'CHASE';
  e.route.stages[0].ovens = [{ type: 'oven', x: 765, y: 425, width: 84, height: 64, phase: 2.35, cycleSec: 3.2, state: 'ROASTING', heatRadius: 102, vaulted: false, closeShaved: false }];
  e.frozenShot = false; e.hudDirty = true;
}
export function initializeRunState(engine, seed = engine.seed, options = {}) {
  const e = engine; if (!options.skipAudio) e.mixer.unlock(); e.seed = Math.max(1, Number(seed) || 1); e.rng = createDeterministicRng(e.seed); e.ownedPerks = []; resetEntities(e, 220, 415, 0, 48, 420);
  Object.assign(e, { crisis: createCrisisController(e.rng), decisions: createDecisionManager(), featTracker: createRunFeatTracker(), scoreLedger: createScoreLedger(), stageScores: [0, 0, 0, 0, 0], telemetry: createRunTelemetry(), hitStop: createHitStopFeedback(), streak: createCloseShaveStreak(), hideoutOffer: null, endSummary: null, lastMeters: 0, frozenShot: Boolean(options.skipAudio) });
  e.sm.reset(); e.sm.transition(GAME_STATES.PLAY); if (e.loop && !options.skipAudio) e.loop.start(); e.music.setPlaying(!options.skipAudio); if (!options.skipAudio) e.foley.gobble(); e.hudDirty = true; e.announce('Escape started! Use WASD to run and Space to flutter.');
}
export function openHideoutShopState(engine, stageCompleted, forcedCrisisId = null) {
  const e = engine; e.hideoutOffer = createHideoutShopOffer(stageCompleted, e.ownedPerks, forcedCrisisId || e.crisis.upcomingCrisisId, e.rng); e.sm.transition(GAME_STATES.HIDEOUT); e.music.setPlaying(false); e.hudDirty = true;
}
export function continueFromHideoutState(engine) {
  const e = engine; if (!e.hideoutOffer) return; const chosen = pickHideoutPerk(e.hideoutOffer, e.hideoutOffer.selectedIndex, e.ownedPerks, e.turkey);
  if (chosen && chosen.mod.extraAirFlap) e.turkey.maxAirFlaps = 1 + applyPerkEffects(e.ownedPerks).extraAirFlap;
  const ns = advanceToNextStage(e.route); e.turkey.x = ns.startX + 180; e.turkey.hidingIn = null; e.farmer.x = ns.startX + 20; e.farmer.mode = 'PATROL';
  e.fallingJars = []; e.clouds = []; e.lastSeen = null; e.frozenShot = false; e.sm.transition(GAME_STATES.PLAY); if (e.loop) e.loop.start(); e.music.setPlaying(true); e.foley.gobble(); e.hudDirty = true;
}
