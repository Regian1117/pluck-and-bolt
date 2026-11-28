export function createEngineDeps(cfg) { return buildDeps(cfg); }
import { createGameLoop } from './gameLoop.js';
import { createKeyboardMouseInput } from './keyboardMouseInput.js';
import { GAME_STATES, createStateMachine } from './stateMachine.js';
import { loadSaveProgress } from './saveProgress.js';
import { stepGameSimulation } from './simulationStep.js';
import { finishGameRun, renderActiveScreen } from './screenRouter.js';
import { continueFromHideoutState, createWorldSession, initializeRunState, openHideoutShopState, prepareTitleDioramaState } from '../stages/worldStageBuilder.js';
import { TOTAL_ROUTE_METERS, PIXELS_PER_METER } from '../stages/routeProgression.js';
import { applyPerkEffects } from '../meta/perkCatalog.js';
import { createAudioMixer } from '../audio/audioMixer.js';
import { createBanjoChaseMusic } from '../audio/banjoChaseMusic.js';
import { createComicFoleySynth } from '../audio/comicFoleySynth.js';
import { renderKitchenScene } from '../art/kitchenSceneRenderer.js';
import { triggerHitStop } from '../feel/comicHitStopFeedback.js';
import { applyTurkeyDamage } from '../feel/narrowEscapeTuning.js';
import { spawnComicCallout } from '../feel/floatingComicCallouts.js';
import { triggerComicBark } from '../farmer/farmerBarks.js';
import { applyDeterministicShot } from '../shots/deterministicShotDirector.js';

function buildDeps({ hudRoot, overlayRoot, srStatus, canvas }) {
  const mixer = createAudioMixer();
  return {
    hudRoot, overlayRoot, srStatus, mixer,
    input: createKeyboardMouseInput(canvas, window),
    music: createBanjoChaseMusic(mixer), foley: createComicFoleySynth(mixer),
    sm: createStateMachine(GAME_STATES.TITLE), progress: loadSaveProgress(),
    createGameLoop, stepGameSimulation, applyDeterministicShot,
  };
}

export function mountPluckAndBoltEngine(deps, ctx) {
  const announce = (m) => { if (deps.srStatus) deps.srStatus.textContent = m; };
  const eng = createWorldSession({ ...deps, announce });
  eng.input = deps.input;
  eng.renderOverlays = () => renderActiveScreen(eng, deps);
  eng.prepareTitleDiorama = (s) => prepareTitleDioramaState(eng, s);
  eng.startRun = (s, o) => { initializeRunState(eng, s, o); eng.renderOverlays(); };
  eng.openHideoutShop = (sc, fc) => { openHideoutShopState(eng, sc, fc); eng.renderOverlays(); };
  eng.continueFromHideout = () => { continueFromHideoutState(eng); eng.renderOverlays(); };
  eng.finishRun = (esc) => finishGameRun(eng, esc);
  eng.renderFrame = (f) => renderKitchenScene(ctx, eng, f);
  eng.handleDamage = (label) => {
    const dmg = applyTurkeyDamage(eng.turkey, applyPerkEffects(eng.ownedPerks).extraInvuln);
    if (!dmg.damaged) return;
    eng.telemetry.feathersLost += 1;
    triggerHitStop(eng.hitStop, 0.045, 10, 0.35);
    eng.foley.hit();
    triggerComicBark(eng.barks, 'bramble', 'hit', eng.rng);
    spawnComicCallout(eng.callouts, label, eng.turkey.x, eng.turkey.y - 96, 'crimson');
    eng.hudDirty = true;
    if (dmg.caught) eng.finishRun(false);
  };
  return eng;
}

export function snapshotDebugState(e) {
  return {
    state: e.sm.getState(), seed: e.seed, stageCount: e.route?.stages?.length ?? 5,
    stageIndex: e.route?.currentStageIndex ?? 0, totalMeters: TOTAL_ROUTE_METERS,
    meters: Math.min(TOTAL_ROUTE_METERS, Math.floor((e.route?.maxDistancePx || 0) / PIXELS_PER_METER)),
    totalScore: e.currentLiveTotal(),
    reconciledSum: e.stageScores.reduce((a, b) => a + b, 0) + (e.scoreLedger?.escapeBonus || 0),
    feathers: e.turkey?.feathers ?? 0, stamina: e.turkey ? Math.round(e.turkey.stamina) : 0,
    noiseLevel: Math.round(e.noise?.noiseLevel || 0), noiseLabel: e.noise?.label || 'QUIET',
    hiding: Boolean(e.turkey?.hidingIn), decoyCooldown: e.turkey?.decoyCooldown ?? 0,
    decoysCount: e.decoys?.length ?? 0, activeDecision: Boolean(e.decisions?.activeDecision),
    activeCrisis: e.crisis?.activeCrisisId ?? null, streak: e.streak?.multiplier ?? 1,
    breedId: e.selectedBreed, ownedPerks: e.ownedPerks.slice(), muted: e.mixer.isMuted(),
    turkey: e.turkey ? { x: Math.round(e.turkey.x), y: Math.round(e.turkey.y), z: Math.round(e.turkey.z) } : null,
    farmer: e.farmer ? { x: Math.round(e.farmer.x), y: Math.round(e.farmer.y), mode: e.farmer.mode } : null,
    endSummary: e.endSummary ? { totalScore: e.endSummary.totalScore, rank: e.endSummary.rank, escaped: e.endSummary.escaped } : null,
  };
}
