export function startPluckAndBoltGame() {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const deps = coreDeps.createEngineDeps({
    hudRoot: document.getElementById('hud-root'),
    overlayRoot: document.getElementById('overlay-root'),
    srStatus: document.getElementById('sr-status'),
    canvas,
    modules: { ...hazards, ...knives, ...crisis, ...fPatrol, ...fChase, ...fLos, ...fLunge, ...tMove, ...tJump, ...tHide, ...tDecoy, ...tNoise, ...mShop, ...mDec, ...mFeats, ...mScore },
  });
  const engine = coreDeps.mountPluckAndBoltEngine(deps, ctx);
  window.__PLUCK_BOLT_DEBUG__ = () => coreDeps.snapshotDebugState(engine);
  const params = new URLSearchParams(window.location.search);
  const seed = Math.max(1, Number(params.get('seed')) || 1);
  const shot = params.get('shot');
  engine.prepareTitleDiorama(seed);
  engine.renderOverlays();
  engine.loop = deps.createGameLoop({ fixedDt: 1 / 60, update: (dt, s) => deps.stepGameSimulation(engine, deps, dt, s), render: () => engine.renderFrame(false) });
  if (shot) deps.applyDeterministicShot(engine, shot, seed);
  if (!shot || shot === 'title-campaign' || shot === 'start') engine.loop.start();
  return engine;
}
import './core/keyboardMouseInput.js';
import './audio/banjoChaseMusic.js';
import * as tMove from './turkey/turkeyMovement.js';
import * as tJump from './turkey/flutterJumpVault.js';
import * as tHide from './turkey/barrelHideStealth.js';
import * as fChase from './farmer/farmerChaseCorner.js';
import * as fLos from './farmer/farmerLineOfSight.js';
import * as fLunge from './farmer/farmerLungeTrap.js';
import * as hazards from './hazards/roastingOvenHazard.js';
import * as knives from './hazards/carvingKnifeSweep.js';
import * as crisis from './hazards/dinnerBellCrisis.js';
import './stages/stage5RoastingKitchen.js';
import * as mFeats from './meta/comicFeatsLedger.js';
import * as mShop from './meta/hideoutRefitShop.js';
import './ui/playHudOverlay.js';
import './ui/endgameEscapedCaughtScreen.js';
import './art/kitchenSceneRenderer.js';
import './audio/comicFoleySynth.js';
import './stages/stage1Farmyard.js';
import './stages/stage2HarvestBarn.js';
import './stages/stage3CiderCellar.js';
import './stages/stage4SpicePantry.js';
import * as fPatrol from './farmer/farmerPatrolSearch.js';
import * as tDecoy from './turkey/featherDecoyThrow.js';
import * as tNoise from './turkey/noiseStealthMeter.js';
import * as mDec from './meta/midRunDecisions.js';
import * as mScore from './meta/escapeScoring.js';
import * as coreDeps from './core/gameWiring.js';
if (typeof document !== 'undefined') startPluckAndBoltGame();
