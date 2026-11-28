export function startPluckAndBoltGame() {
  return bootEngine();
}

import { buildStage1Farmyard } from './stages/stage1Farmyard.js';
import { buildStage2HarvestBarn } from './stages/stage2HarvestBarn.js';
import { buildStage3SpicePantry } from './stages/stage3SpicePantry.js';
import { buildStage4RoastingKitchen } from './stages/stage4RoastingKitchen.js';
import { PIXELS_PER_METER, TOTAL_ROUTE_METERS, advanceToNextStage, createRouteProgression, updateRouteProgression } from './stages/routeProgression.js';
import { updateRoastingOvens } from './hazards/roastingOvenHazard.js';
import { updateCarvingKnives } from './hazards/carvingKnifeSweep.js';
import { createCrisisController, updateDinnerBellCrisis } from './hazards/dinnerBellCrisis.js';
import { updateGravySpills } from './hazards/gravySpillSlip.js';
import { updateHayBaleCover } from './hazards/hayBaleCover.js';
import { updateFallingPantryJars } from './hazards/fallingPantryJars.js';
import { createFarmerState, updateFarmerPatrolSearch } from './farmer/farmerPatrolSearch.js';
import { updateFarmerChaseCorner } from './farmer/farmerChaseCorner.js';
import { evaluateFarmerLineOfSight } from './farmer/farmerLineOfSight.js';
import { updateFarmerLungeTrap } from './farmer/farmerLungeTrap.js';
import { createBarkSystem, triggerComicBark, updateComicBarks } from './farmer/farmerBarks.js';
import { createTurkeyState, updateTurkeyMovement } from './turkey/turkeyMovement.js';
import { triggerVaultBoost, updateFlutterJumpVault } from './turkey/flutterJumpVault.js';
import { updateSprintDashStamina } from './turkey/sprintDashStamina.js';
import { updateBarrelHideStealth } from './turkey/barrelHideStealth.js';
import { updateFeatherDecoyThrow } from './turkey/featherDecoyThrow.js';
import { TURKEY_BREEDS, getBreedById, getBreedStats } from './turkey/turkeyBreeds.js';
import { createHideoutShopOffer, pickHideoutPerk } from './meta/hideoutRefitShop.js';
import { applyPerkEffects } from './meta/perkCatalog.js';
import { createDecisionManager, updateMidRunDecisions } from './meta/midRunDecisions.js';
import { COMIC_FEATS, createRunFeatTracker, evaluateRunFeats } from './meta/comicFeatsLedger.js';
import { createScoreLedger, reconcileFinalScore, recordScoreEvent } from './meta/escapeScoring.js';
import { createRunTelemetry, sampleRunTelemetry, summarizeTelemetry } from './meta/runTelemetryRecorder.js';
import { createHitStopFeedback, triggerHitStop, updateHitStopFeedback } from './feel/comicHitStopFeedback.js';
import { createCloseShaveStreak, registerCloseShave, updateCloseShaveStreak } from './feel/closeShaveStreak.js';
import { ESCAPE_TUNING, applyTurkeyDamage } from './feel/narrowEscapeTuning.js';
import { createCameraState, updateCameraLookAhead } from './feel/cameraLookAhead.js';
import { createFloatingCallouts, spawnComicCallout, updateFloatingCallouts } from './feel/floatingComicCallouts.js';
import { createAudioMixer } from './audio/audioMixer.js';
import { createBanjoChaseMusic } from './audio/banjoChaseMusic.js';
import { createComicFoleySynth } from './audio/comicFoleySynth.js';
import { createGameLoop } from './core/gameLoop.js';
import { createDeterministicRng, getDailySeed } from './core/deterministicRng.js';
import { createKeyboardMouseInput } from './core/keyboardMouseInput.js';
import { GAME_STATES, createStateMachine } from './core/stateMachine.js';
import { loadSaveProgress, recordCompletedRun, saveProgressSnapshot } from './core/saveProgress.js';
import { drawStageBackdrop } from './art/stageBackdropArt.js';
import { drawStageHazards } from './art/ovenKnifeArt.js';
import { drawFeatherDecoys, drawTurkeySprite } from './art/turkeySpriteArt.js';
import { drawFarmerSprite } from './art/farmerSpriteArt.js';
import { drawComicSpeechBubbles } from './art/comicSpeechBubbles.js';
import { renderTitleCampaignScreen } from './ui/titleCampaignScreen.js';
import { renderPlayHudOverlay } from './ui/playHudOverlay.js';
import { renderHideoutShopScreen } from './ui/hideoutShopScreen.js';
import { renderEndgameScreen } from './ui/endgameEscapedCaughtScreen.js';
import { applyDeterministicShot } from './shots/deterministicShotDirector.js';

void [buildStage1Farmyard, buildStage2HarvestBarn, buildStage3SpicePantry, buildStage4RoastingKitchen];

function bootEngine() {
  const canvas = document.getElementById('game-canvas');
  const ctx = canvas.getContext('2d');
  const hudRoot = document.getElementById('hud-root');
  const overlayRoot = document.getElementById('overlay-root');
  const srStatus = document.getElementById('sr-status');

  const input = createKeyboardMouseInput(canvas, window);
  const mixer = createAudioMixer();
  const music = createBanjoChaseMusic(mixer);
  const foley = createComicFoleySynth(mixer);
  const sm = createStateMachine(GAME_STATES.TITLE);
  let loop = null;

  const engine = {
    sm,
    progress: loadSaveProgress(),
    seed: 1,
    rng: createDeterministicRng(1),
    selectedBreed: 'barnaby',
    ownedPerks: [],
    route: null,
    turkey: null,
    farmer: null,
    decoys: [],
    fallingJars: [],
    clouds: [],
    barks: createBarkSystem(),
    crisis: createCrisisController(),
    decisions: createDecisionManager(),
    featTracker: createRunFeatTracker(),
    scoreLedger: createScoreLedger(),
    stageScores: [0, 0, 0, 0],
    telemetry: createRunTelemetry(),
    hitStop: createHitStopFeedback(),
    streak: createCloseShaveStreak(),
    cam: createCameraState(0),
    callouts: createFloatingCallouts(),
    hideoutOffer: null,
    endSummary: null,
    lastMeters: 0,
    simTime: 0,
    lastAimScreenX: 512,
    lastAimScreenY: 320,
    frozenShot: false,
    hudDirty: true,
    prepareTitleDiorama,
    startRun,
    openHideoutShop,
    finishRun,
    renderFrame,
  };

  engine.selectedBreed = engine.progress.selectedBreed || 'barnaby';

  function announce(msg) {
    if (srStatus) srStatus.textContent = msg;
  }

  function addPoints(category, pts) {
    const idx = engine.route ? engine.route.currentStageIndex : 0;
    recordScoreEvent(engine.scoreLedger, category, pts);
    if (category !== 'escape') engine.stageScores[idx] = (engine.stageScores[idx] || 0) + pts;
  }

  function currentLiveTotal() {
    return engine.stageScores.reduce((a, b) => a + b, 0) + (engine.scoreLedger.escapeBonus || 0);
  }

  function prepareTitleDiorama(seed = engine.seed) {
    engine.seed = Math.max(1, Number(seed) || 1);
    engine.rng = createDeterministicRng(engine.seed);
    engine.route = createRouteProgression(engine.rng);
    const breed = getBreedById(engine.selectedBreed);
    engine.turkey = createTurkeyState(breed.id, 475, 368, breed.stats.extraFeathers || 0);
    engine.turkey.z = 20;
    engine.farmer = createFarmerState(210, 374);
    engine.farmer.mode = 'CHASE';
    engine.route.stages[0].ovens = [
      { type: 'oven', x: 760, y: 365, width: 72, height: 54, phase: 2.35, cycleSec: 3.2, state: 'ROASTING', heatRadius: 96, vaulted: false, closeShaved: false },
    ];
    engine.decoys = [];
    engine.fallingJars = [];
    engine.clouds = [];
    engine.callouts = createFloatingCallouts();
    engine.barks = createBarkSystem();
    engine.cam = createCameraState(0);
    engine.frozenShot = false;
    engine.hudDirty = true;
  }

  function startRun(seed = engine.seed, opts = {}) {
    if (!opts.skipAudio) mixer.unlock();
    engine.seed = Math.max(1, Number(seed) || 1);
    engine.rng = createDeterministicRng(engine.seed);
    engine.ownedPerks = [];
    engine.route = createRouteProgression(engine.rng);
    const breed = getBreedById(engine.selectedBreed);
    engine.turkey = createTurkeyState(breed.id, 220, 360, breed.stats.extraFeathers || 0);
    engine.farmer = createFarmerState(48, 365);
    engine.decoys = [];
    engine.fallingJars = [];
    engine.clouds = [];
    engine.barks = createBarkSystem();
    engine.crisis = createCrisisController(engine.rng);
    engine.decisions = createDecisionManager();
    engine.featTracker = createRunFeatTracker();
    engine.scoreLedger = createScoreLedger();
    engine.stageScores = [0, 0, 0, 0];
    engine.telemetry = createRunTelemetry();
    engine.hitStop = createHitStopFeedback();
    engine.streak = createCloseShaveStreak();
    engine.cam = createCameraState(0);
    engine.callouts = createFloatingCallouts();
    engine.hideoutOffer = null;
    engine.endSummary = null;
    engine.lastMeters = 0;
    engine.frozenShot = Boolean(opts.skipAudio);

    sm.reset();
    sm.transition(GAME_STATES.PLAY);
    if (loop && !opts.skipAudio) loop.start();
    music.setPlaying(!opts.skipAudio);
    if (!opts.skipAudio) foley.gobble();
    engine.hudDirty = true;
    renderOverlays();
    announce('Escape started! Use WASD to run and Space to flutter.');
  }

  function openHideoutShop(stageCompleted, forcedCrisisId = null) {
    const nextCrisisId = forcedCrisisId || engine.crisis.upcomingCrisisId;
    engine.hideoutOffer = createHideoutShopOffer(stageCompleted, engine.ownedPerks, nextCrisisId, engine.rng);
    sm.transition(GAME_STATES.HIDEOUT);
    music.setPlaying(false);
    engine.hudDirty = true;
    renderOverlays();
  }

  function continueFromHideout() {
    if (!engine.hideoutOffer) return;
    const chosen = pickHideoutPerk(engine.hideoutOffer, engine.hideoutOffer.selectedIndex, engine.ownedPerks, engine.turkey);
    if (chosen && chosen.mod.extraAirFlap) {
      engine.turkey.maxAirFlaps = 1 + applyPerkEffects(engine.ownedPerks).extraAirFlap;
    }
    const nextStage = advanceToNextStage(engine.route);
    engine.turkey.x = nextStage.startX + 180;
    engine.turkey.hidingIn = null;
    engine.farmer.x = nextStage.startX + 20;
    engine.farmer.mode = 'PATROL';
    engine.fallingJars = [];
    engine.clouds = [];
    engine.frozenShot = false;
    sm.transition(GAME_STATES.PLAY);
    if (loop) loop.start();
    music.setPlaying(true);
    foley.gobble();
    engine.hudDirty = true;
    renderOverlays();
  }

  function finishRun(escaped) {
    music.setPlaying(false);
    if (escaped) {
      addPoints('escape', 1200 + engine.turkey.feathers * 250);
      foley.victory();
    } else {
      foley.caught();
    }

    const meters = Math.min(TOTAL_ROUTE_METERS, Math.floor(engine.route.maxDistancePx / PIXELS_PER_METER));
    const reconciled = reconcileFinalScore(engine.scoreLedger, meters, escaped);
    const stageTotal = engine.stageScores.reduce((a, b) => a + b, 0);
    const exactTotal = stageTotal + reconciled.escapeBonus;
    const rank = escaped && exactTotal >= 11500 ? 'S' : exactTotal >= 8200 ? 'A' : exactTotal >= 4600 ? 'B' : 'C';

    const newFeats = evaluateRunFeats(engine.featTracker, {
      stagesCleared: engine.route.completedStages.size,
      escaped,
      feathersLost: engine.telemetry.feathersLost,
      perksCount: engine.ownedPerks.length,
      totalScore: exactTotal,
      rank,
    });
    const newBreeds = [];
    if (engine.route.completedStages.size >= 2 || exactTotal >= 8000) newBreeds.push('cinder');
    if (escaped) newBreeds.push('duchess');

    engine.progress = recordCompletedRun(engine.progress, { escaped, totalScore: exactTotal, newFeats, newBreeds });

    const breed = getBreedById(engine.selectedBreed);
    const stageLabels = ['1. FARMYARD', '2. BARN', '3. PANTRY', '4. KITCHEN'];
    const stageColors = ['#4A6B49', '#D95D24', '#B8292F', '#6B3E26'];
    engine.endSummary = {
      escaped,
      seed: engine.seed,
      breedName: breed.name,
      meters,
      totalScore: exactTotal,
      rank,
      escapeBonus: reconciled.escapeBonus,
      stageBreakdown: engine.stageScores.map((pts, i) => ({ label: stageLabels[i], points: pts, color: stageColors[i] })),
      telemetry: summarizeTelemetry(engine.telemetry),
      featNames: newFeats.map((id) => COMIC_FEATS.find((f) => f.id === id)?.name || id),
    };

    sm.transition(escaped ? GAME_STATES.ESCAPED : GAME_STATES.CAUGHT);
    renderOverlays();
    announce(escaped ? `Escaped! Score ${exactTotal}, Rank ${rank}.` : `Caught! Score ${exactTotal}. Press R to run again.`);
  }

  function handleDamage(sourceLabel) {
    const perks = applyPerkEffects(engine.ownedPerks);
    const dmg = applyTurkeyDamage(engine.turkey, perks.extraInvuln);
    if (!dmg.damaged) return;
    engine.telemetry.feathersLost += 1;
    triggerHitStop(engine.hitStop, 0.045, 10, 0.35);
    foley.hit();
    triggerComicBark(engine.barks, 'barnaby', 'hit', engine.rng);
    spawnComicCallout(engine.callouts, sourceLabel, engine.turkey.x, engine.turkey.y - 68, 'crimson');
    engine.hudDirty = true;
    if (dmg.caught) finishRun(false);
  }

  function renderOverlays() {
    const state = sm.getState();
    if (state === GAME_STATES.TITLE) {
      hudRoot.innerHTML = '';
      renderTitleCampaignScreen(overlayRoot, {
        breeds: TURKEY_BREEDS,
        unlockedBreeds: engine.progress.unlockedBreeds,
        selectedBreed: engine.selectedBreed,
        bestScore: engine.progress.bestScore,
        unlockedFeatsCount: engine.progress.unlockedFeats.length,
        seed: engine.seed,
      }, {
        onSelectBreed(id) {
          engine.selectedBreed = id;
          engine.progress.selectedBreed = id;
          saveProgressSnapshot(engine.progress);
          prepareTitleDiorama(engine.seed);
          renderOverlays();
        },
        onUseDailySeed() {
          engine.seed = getDailySeed();
          renderOverlays();
        },
        onStartRun(seedVal) {
          startRun(seedVal);
        },
      });
      return;
    }

    if (state === GAME_STATES.PLAY) {
      overlayRoot.className = 'overlay-root';
      overlayRoot.innerHTML = '';
      const meters = Math.min(TOTAL_ROUTE_METERS, Math.floor(engine.route.maxDistancePx / PIXELS_PER_METER));
      const stats = getBreedStats(engine.selectedBreed, applyPerkEffects(engine.ownedPerks));
      renderPlayHudOverlay(hudRoot, {
        score: currentLiveTotal(),
        meters,
        feathers: engine.turkey.feathers,
        maxFeathers: engine.turkey.maxFeathers,
        streak: engine.streak.multiplier,
        staminaRatio: engine.turkey.stamina / Math.max(1, stats.maxStamina),
        exhausted: engine.turkey.exhaustedTimer > 0,
        stageIndex: engine.route.currentStageIndex,
        activeCrisis: engine.crisis.activeCrisisId ? { title: engine.crisis.activeCrisisId.replace(/_/g, ' ') } : null,
        decision: engine.decisions.activeDecision,
        hiding: Boolean(engine.turkey.hidingIn),
        decoyReady: engine.turkey.decoyCooldown <= 0,
        muted: mixer.isMuted(),
      }, {
        onToggleMute() {
          mixer.unlock();
          mixer.toggleMute();
          engine.hudDirty = true;
        },
        onPickDecision(choiceNum) {
          const fakeInput = { choice1Pressed: choiceNum === 1, choice2Pressed: choiceNum === 2 };
          const res = updateMidRunDecisions(engine.decisions, engine.route.currentStageIndex, 0.6, fakeInput, engine.turkey, null, engine.rng, 0);
          if (res.resolved) {
            addPoints('bonuses', res.resolved.points);
            engine.featTracker.decisionsMade += 1;
            spawnComicCallout(engine.callouts, `+${res.resolved.points}`, engine.turkey.x, engine.turkey.y - 72, 'sage');
            engine.hudDirty = true;
          }
        },
      });
      return;
    }

    if (state === GAME_STATES.HIDEOUT) {
      hudRoot.innerHTML = '';
      renderHideoutShopScreen(overlayRoot, engine.hideoutOffer, {
        score: currentLiveTotal(),
        feathers: engine.turkey.feathers,
        maxFeathers: engine.turkey.maxFeathers,
        ownedPerksCount: engine.ownedPerks.length,
      }, {
        onSelectPerk(idx) {
          engine.hideoutOffer.selectedIndex = idx;
          renderOverlays();
        },
        onContinue: continueFromHideout,
      });
      return;
    }

    if (state === GAME_STATES.ESCAPED || state === GAME_STATES.CAUGHT) {
      hudRoot.innerHTML = '';
      renderEndgameScreen(overlayRoot, engine.endSummary, {
        onTitle() {
          prepareTitleDiorama(engine.seed);
          sm.reset();
          renderOverlays();
        },
        onSameSeed() {
          startRun(engine.seed);
        },
        onRunAgain() {
          startRun(engine.seed + 1);
        },
      });
    }
  }

  function update(dt, stepIndex) {
    engine.simTime += dt;
    const frameInput = input.consumeFrame(engine.cam.x);
    engine.lastAimScreenX = frameInput.screenAimX;
    engine.lastAimScreenY = frameInput.screenAimY;

    if (frameInput.mutePressed) {
      mixer.unlock();
      mixer.toggleMute();
      engine.hudDirty = true;
    }

    const state = sm.getState();
    if (state === GAME_STATES.TITLE) {
      if (frameInput.confirmPressed) {
        startRun(engine.seed);
        return;
      }
      engine.turkey.x = 320 + ((engine.simTime * 115) % 360);
      engine.turkey.stridePhase += dt * 11;
      engine.farmer.x = engine.turkey.x - 210;
      engine.farmer.stridePhase += dt * 10;
      return;
    }

    if (state === GAME_STATES.HIDEOUT) {
      if (frameInput.choice1Pressed && engine.hideoutOffer) { engine.hideoutOffer.selectedIndex = 0; renderOverlays(); }
      if (frameInput.choice2Pressed && engine.hideoutOffer) { engine.hideoutOffer.selectedIndex = 1; renderOverlays(); }
      if (frameInput.confirmPressed) continueFromHideout();
      return;
    }

    if (state === GAME_STATES.ESCAPED || state === GAME_STATES.CAUGHT) {
      if (frameInput.restartPressed) startRun(engine.seed + 1);
      else if (frameInput.confirmPressed) startRun(engine.seed);
      return;
    }

    if (updateHitStopFeedback(engine.hitStop, dt, stepIndex).frozen) return;

    const perks = applyPerkEffects(engine.ownedPerks);
    const stats = getBreedStats(engine.selectedBreed, perks);
    const stage = engine.route.stages[engine.route.currentStageIndex];

    updateSprintDashStamina(engine.turkey, frameInput, stats, dt);
    const jumpRes = updateFlutterJumpVault(engine.turkey, frameInput, stats, ESCAPE_TUNING, dt);
    if (jumpRes.jumpedNow) {
      engine.featTracker.jumped = true;
      foley.flutter();
    }

    const hideRes = updateBarrelHideStealth(engine.turkey, frameInput, stage.covers, stats, dt);
    if (hideRes.entered) {
      engine.featTracker.hid = true;
      foley.hide();
      triggerComicBark(engine.barks, 'barnaby', 'hide', engine.rng);
    }

    const decoyRes = updateFeatherDecoyThrow(engine.turkey, frameInput, engine.decoys, stats, perks, dt);
    if (decoyRes.thrown) {
      engine.telemetry.totalDecoys += 1;
      foley.decoy();
    }
    for (const c of decoyRes.cloudsSpawned) engine.clouds.push(c);

    updateTurkeyMovement(engine.turkey, frameInput, stats, { worldLength: engine.route.totalLengthPx, gravySlide: perks.gravySlide }, dt);

    const prog = updateRouteProgression(engine.route, engine.turkey.x);
    if (prog.meters > engine.lastMeters) {
      engine.stageScores[prog.stageIndex] += (prog.meters - engine.lastMeters) * 10;
      engine.lastMeters = prog.meters;
      engine.hudDirty = true;
    }

    const crisisRes = updateDinnerBellCrisis(engine.crisis, prog.stageIndex, prog.stageProgress, engine.rng, dt);
    if (crisisRes.bellRungNow) {
      foley.bell();
      spawnComicCallout(engine.callouts, engine.crisis.bellBannerText, engine.turkey.x + 90, 210, 'crimson');
    }

    const decRes = updateMidRunDecisions(engine.decisions, prog.stageIndex, prog.stageProgress, frameInput, engine.turkey, null, engine.rng, dt);
    if (decRes.resolved) {
      addPoints('bonuses', decRes.resolved.points);
      engine.featTracker.decisionsMade += 1;
      spawnComicCallout(engine.callouts, `+${decRes.resolved.points} ${decRes.resolved.label.split(' ')[0]}`, engine.turkey.x, engine.turkey.y - 72, 'sage');
      engine.hudDirty = true;
    }

    const losRes = evaluateFarmerLineOfSight(engine.farmer, engine.turkey, stage.covers, engine.decoys, engine.clouds, dt);
    if (losRes.spotted && !engine.farmer.spottedRecently) {
      engine.farmer.spottedRecently = true;
      triggerComicBark(engine.barks, 'jed', 'spot', engine.rng);
    } else if (!losRes.spotted) {
      engine.farmer.spottedRecently = false;
    }
    if (losRes.decoyed) {
      engine.featTracker.luredJed = true;
      triggerComicBark(engine.barks, 'jed', 'decoy', engine.rng);
    }

    updateFarmerPatrolSearch(engine.farmer, engine.turkey, engine.rng, dt);
    updateFarmerChaseCorner(engine.farmer, engine.turkey, stage.farmerSpeedBonus, crisisRes.modifiers, dt);
    const lungeRes = updateFarmerLungeTrap(engine.farmer, engine.turkey, ESCAPE_TUNING, dt);
    if (lungeRes.hitTurkey) handleDamage('CAUGHT BY JED!');
    else if (lungeRes.closeShave) {
      const cs = registerCloseShave(engine.streak, 200, perks.styleMult);
      addPoints('closeShave', cs.award);
      engine.telemetry.totalCloseShaves += 1;
      engine.featTracker.maxStreak = Math.max(engine.featTracker.maxStreak, cs.multiplier);
      foley.closeShave();
      spawnComicCallout(engine.callouts, `CLOSE SHAVE! +${cs.award}`, engine.turkey.x + 70, engine.turkey.y - 84, 'butter');
    }

    const ovenRes = updateRoastingOvens(stage.ovens, engine.turkey, crisisRes.modifiers, dt);
    for (const _v of ovenRes.vaults) {
      triggerVaultBoost(engine.turkey);
      const cs = registerCloseShave(engine.streak, 250, perks.styleMult);
      addPoints('vault', cs.award);
      engine.telemetry.totalVaults += 1;
      engine.featTracker.ovenVaults += 1;
      engine.featTracker.maxStreak = Math.max(engine.featTracker.maxStreak, cs.multiplier);
      foley.closeShave();
      triggerComicBark(engine.barks, 'barnaby', 'vault', engine.rng);
      spawnComicCallout(engine.callouts, `OVEN VAULT! x${cs.multiplier}`, engine.turkey.x + 70, engine.turkey.y - 88, 'butter');
    }
    for (const _cs of ovenRes.closeShaves) {
      const cs = registerCloseShave(engine.streak, 180, perks.styleMult);
      addPoints('closeShave', cs.award);
      engine.telemetry.totalCloseShaves += 1;
      foley.closeShave();
      spawnComicCallout(engine.callouts, `CLOSE SHAVE! +${cs.award}`, engine.turkey.x + 65, engine.turkey.y - 80, 'butter');
    }
    if (ovenRes.hitEvents.length > 0) handleDamage('SINGED AT 425F!');

    const knifeRes = updateCarvingKnives(stage.knives, engine.turkey, crisisRes.modifiers, dt);
    for (const _k of knifeRes.closeShaves) {
      const cs = registerCloseShave(engine.streak, 220, perks.styleMult);
      addPoints('closeShave', cs.award);
      engine.telemetry.totalCloseShaves += 1;
      engine.featTracker.knifeDodges += 1;
      engine.featTracker.maxStreak = Math.max(engine.featTracker.maxStreak, cs.multiplier);
      foley.closeShave();
      spawnComicCallout(engine.callouts, `DODGED BLADE! +${cs.award}`, engine.turkey.x + 65, engine.turkey.y - 84, 'butter');
    }
    if (knifeRes.hitEvents.length > 0) handleDamage('CARVING BLADE!');

    const gravyRes = updateGravySpills(stage.spills, engine.turkey, engine.farmer, perks, dt);
    if (gravyRes.turkeySlipped && !perks.gravySlide) foley.slip();
    if (gravyRes.farmerTripped) {
      addPoints('prank', 450);
      engine.featTracker.jedSlipped = true;
      foley.slip();
      triggerComicBark(engine.barks, 'jed', 'slip', engine.rng);
      spawnComicCallout(engine.callouts, 'JED SLIPPED! +450', engine.farmer.x, engine.farmer.y - 88, 'sage');
    }

    updateHayBaleCover(stage.covers, engine.farmer, dt);
    const jarRes = updateFallingPantryJars(stage.jarSpawners, engine.fallingJars, engine.clouds, engine.turkey, engine.farmer, engine.decoys, dt);
    if (jarRes.farmerStunnedByJar) {
      addPoints('prank', 350);
      engine.featTracker.jarStuns += 1;
      spawnComicCallout(engine.callouts, 'PEPPER STUN! +350', engine.farmer.x, engine.farmer.y - 84, 'sage');
    }
    if (jarRes.turkeyHitByJar) handleDamage('PEPPER JAR!');

    updateCloseShaveStreak(engine.streak, dt);
    updateComicBarks(engine.barks, dt);
    updateFloatingCallouts(engine.callouts, dt);
    updateCameraLookAhead(engine.cam, engine.turkey, frameInput, engine.hitStop, engine.route.totalLengthPx, dt);

    const jedDist = Math.max(0, engine.turkey.x - engine.farmer.x);
    music.update(dt, Math.max(0, Math.min(1, 1 - jedDist / 420)));
    sampleRunTelemetry(engine.telemetry, {
      stageIndex: prog.stageIndex,
      meters: prog.meters,
      turkeyX: engine.turkey.x,
      farmerX: engine.farmer.x,
      streak: engine.streak.multiplier,
    }, dt);

    if (prog.reachedStageExit) {
      addPoints('stageClear', 500 + prog.stageIndex * 150);
      openHideoutShop(stage.id);
      return;
    }
    if (prog.reachedFreedomGate) {
      addPoints('stageClear', 950);
      finishRun(true);
      return;
    }

    if (engine.hudDirty || stepIndex % 6 === 0) {
      engine.hudDirty = false;
      renderOverlays();
    }
  }

  function renderFrame(forceOverlays = false) {
    const stage = engine.route.stages[engine.route.currentStageIndex];
    const camX = Math.round(engine.cam.x + (engine.hitStop?.shakeX || 0));
    ctx.clearRect(0, 0, 1024, 640);
    ctx.save();
    ctx.translate(0, Math.round(engine.hitStop?.shakeY || 0));
    drawStageBackdrop(ctx, stage, camX, engine.simTime);
    drawStageHazards(ctx, stage, engine.fallingJars, engine.clouds, camX, engine.simTime);
    drawFeatherDecoys(ctx, engine.decoys, camX, engine.lastAimScreenX, engine.lastAimScreenY, sm.is(GAME_STATES.PLAY) && !engine.frozenShot);
    drawFarmerSprite(ctx, engine.farmer, camX, engine.simTime, engine.turkey);
    drawTurkeySprite(ctx, engine.turkey, getBreedById(engine.selectedBreed), camX, engine.simTime);
    drawComicSpeechBubbles(ctx, engine.barks, engine.callouts, engine.turkey, engine.farmer, camX);
    ctx.restore();

    if (engine.hitStop?.flashAlpha > 0.01) {
      ctx.fillStyle = `rgba(184, 41, 47, ${engine.hitStop.flashAlpha * 0.45})`;
      ctx.fillRect(0, 0, 1024, 640);
    }
    if (forceOverlays) renderOverlays();
  }

  window.__PLUCK_BOLT_DEBUG__ = () => ({
    state: sm.getState(),
    seed: engine.seed,
    stageIndex: engine.route?.currentStageIndex ?? 0,
    meters: Math.min(TOTAL_ROUTE_METERS, Math.floor((engine.route?.maxDistancePx || 0) / PIXELS_PER_METER)),
    totalScore: currentLiveTotal(),
    reconciledSum: engine.stageScores.reduce((a, b) => a + b, 0) + (engine.scoreLedger?.escapeBonus || 0),
    feathers: engine.turkey?.feathers ?? 0,
    stamina: engine.turkey ? Math.round(engine.turkey.stamina) : 0,
    hiding: Boolean(engine.turkey?.hidingIn),
    decoyCooldown: engine.turkey?.decoyCooldown ?? 0,
    decoysCount: engine.decoys?.length ?? 0,
    activeDecision: Boolean(engine.decisions?.activeDecision),
    activeCrisis: engine.crisis?.activeCrisisId ?? null,
    streak: engine.streak?.multiplier ?? 1,
    breedId: engine.selectedBreed,
    ownedPerks: engine.ownedPerks.slice(),
    muted: mixer.isMuted(),
    turkey: engine.turkey ? { x: Math.round(engine.turkey.x), y: Math.round(engine.turkey.y), z: Math.round(engine.turkey.z) } : null,
    farmer: engine.farmer ? { x: Math.round(engine.farmer.x), y: Math.round(engine.farmer.y), mode: engine.farmer.mode } : null,
    endSummary: engine.endSummary ? { totalScore: engine.endSummary.totalScore, rank: engine.endSummary.rank, escaped: engine.endSummary.escaped } : null,
  });

  const params = new URLSearchParams(window.location.search);
  const querySeed = Math.max(1, Number(params.get('seed')) || 1);
  const queryShot = params.get('shot');
  prepareTitleDiorama(querySeed);
  renderOverlays();
  loop = createGameLoop({ fixedDt: 1 / 60, update, render: () => renderFrame(false) });
  if (queryShot) applyDeterministicShot(engine, queryShot, querySeed);
  if (!queryShot || queryShot === 'title-campaign' || queryShot === 'start') {
    loop.start();
  }
  return engine;
}

if (typeof document !== 'undefined') startPluckAndBoltGame();
