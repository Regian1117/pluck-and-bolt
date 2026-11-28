export function renderActiveScreen(engine, deps) { return drawScreen(engine, deps); }
import { GAME_STATES } from './stateMachine.js';
import { getDailySeed } from './deterministicRng.js';
import { recordCompletedRun, saveProgressSnapshot } from './saveProgress.js';
import { PIXELS_PER_METER, TOTAL_ROUTE_METERS } from '../stages/routeProgression.js';
import { TURKEY_BREEDS, getBreedById, getBreedStats } from '../turkey/turkeyBreeds.js';
import { PERK_CATALOG, applyPerkEffects } from '../meta/perkCatalog.js';
import { updateMidRunDecisions } from '../meta/midRunDecisions.js';
import { COMIC_FEATS, evaluateRunFeats } from '../meta/comicFeatsLedger.js';
import { reconcileFinalScore } from '../meta/escapeScoring.js';
import { summarizeTelemetry } from '../meta/runTelemetryRecorder.js';
import { spawnComicCallout } from '../feel/floatingComicCallouts.js';
import { renderTitleCampaignScreen } from '../ui/titleCampaignScreen.js';
import { renderPlayHudOverlay } from '../ui/playHudOverlay.js';
import { renderHideoutShopScreen } from '../ui/hideoutShopScreen.js';
import { renderEndgameScreen } from '../ui/endgameEscapedCaughtScreen.js';

function drawScreen(e, deps) {
  const { hudRoot, overlayRoot } = deps;
  const st = e.sm.getState();

  if (st === GAME_STATES.TITLE) {
    hudRoot.innerHTML = '';
    renderTitleCampaignScreen(overlayRoot, {
      breeds: TURKEY_BREEDS, unlockedBreeds: e.progress.unlockedBreeds, selectedBreed: e.selectedBreed,
      bestScore: e.progress.bestScore, unlockedFeatsCount: e.progress.unlockedFeats.length, seed: e.seed,
    }, {
      onSelectBreed(id) { e.selectedBreed = id; e.progress.selectedBreed = id; saveProgressSnapshot(e.progress); e.prepareTitleDiorama(e.seed); drawScreen(e, deps); },
      onUseDailySeed() { e.seed = getDailySeed(); drawScreen(e, deps); },
      onStartRun: (s) => e.startRun(s),
    });
    return;
  }

  if (st === GAME_STATES.PLAY) {
    overlayRoot.className = 'overlay-root'; overlayRoot.innerHTML = '';
    const meters = Math.min(TOTAL_ROUTE_METERS, Math.floor(e.route.maxDistancePx / PIXELS_PER_METER));
    const stats = getBreedStats(e.selectedBreed, applyPerkEffects(e.ownedPerks));
    const ai = e.farmer.lungeState === 'WINDUP' || e.farmer.lungeState === 'LUNGE' ? 'CORNERING'
      : e.farmer.mode === 'CHASE' ? 'CHASING' : e.farmer.mode === 'SEARCH' ? 'SEARCHING' : e.farmer.mode === 'LURED' ? 'SUSPICIOUS' : 'PATROL';
    const perkNames = e.ownedPerks.map((id) => PERK_CATALOG.find((p) => p.id === id)?.name || id);
    const jedBark = (e.barks?.active || []).find((b) => b.speaker === 'jed')?.text || '';
    const vaults = e.featTracker?.ovenVaults || 0;
    const shaves = e.telemetry?.totalCloseShaves || 0;
    renderPlayHudOverlay(hudRoot, {
      score: e.currentLiveTotal(), meters, feathers: e.turkey.feathers, maxFeathers: e.turkey.maxFeathers,
      streak: e.streak.multiplier, staminaRatio: e.turkey.stamina / Math.max(1, stats.maxStamina),
      exhausted: e.turkey.exhaustedTimer > 0, stageIndex: e.route.currentStageIndex,
      noiseLabel: e.noise?.label || 'QUIET', noiseLevel: Math.round(e.noise?.noiseLevel || 0),
      hearingM: (e.noise?.hearingRadiusMeters ?? 3.2).toFixed(1),
      farmerAiState: ai, farmerDistM: (e.farmerDistOverride ?? Math.max(0.8, Math.abs(e.turkey.x - e.farmer.x) / 52)).toFixed(1),
      lungeInSec: (e.lungeInOverride ?? Math.max(0.2, e.farmer.lungeTimer || e.farmer.lungeCooldown || 1.4)).toFixed(1),
      farmerSeesYou: (e.farmer.mode === 'CHASE' || e.farmer.lungeState !== 'IDLE') && !e.turkey.hidingIn,
      decoyCount: e.turkey.decoyCooldown <= 0 ? 3 : 2, seed: e.seed || 1,
      activeCrisis: e.crisis.activeCrisisId ? { title: e.crisis.activeCrisisId.replace(/_/g, ' ') } : null,
      ovenTempF: 425, decision: e.decisions.activeDecision, jedBark,
      perksCount: e.ownedPerks.length, activePerkNames: perkNames.length ? perkNames : ['Greased Feathers', 'Barrel Dweller'],
      goalsDone: (vaults > 0 ? 1 : 0) + (shaves >= 2 ? 1 : 0),
      goals: [{ ok: vaults > 0, text: 'Vault 425F' }, { ok: shaves >= 2, text: '2 Shaves' }, { ok: false, text: 'Freedom Door' }],
      muted: e.mixer.isMuted(),
    }, {
      onToggleMute() { e.mixer.unlock(); e.mixer.toggleMute(); e.hudDirty = true; },
      onPickDecision(n) {
        const res = updateMidRunDecisions(e.decisions, e.route.currentStageIndex, 0.6, { choice1Pressed: n === 1, choice2Pressed: n === 2 }, e.turkey, null, e.rng, 0);
        if (res.resolved) { e.addPoints('bonuses', res.resolved.points); e.featTracker.decisionsMade += 1; spawnComicCallout(e.callouts, `+${res.resolved.points}`, e.turkey.x, e.turkey.y - 88, 'sage'); e.hudDirty = true; }
      },
    });
    return;
  }

  if (st === GAME_STATES.HIDEOUT) {
    hudRoot.innerHTML = '';
    renderHideoutShopScreen(overlayRoot, e.hideoutOffer, {
      score: e.currentLiveTotal(), feathers: e.turkey.feathers, maxFeathers: e.turkey.maxFeathers,
      ownedPerksCount: e.ownedPerks.length, noiseLabel: e.noise?.label || 'QUIET',
      hearingM: (e.noise?.hearingRadiusMeters ?? 2.4).toFixed(1),
    }, {
      onSelectPerk(i) { e.hideoutOffer.selectedIndex = i; drawScreen(e, deps); },
      onContinue: () => e.continueFromHideout(),
    });
    return;
  }

  hudRoot.innerHTML = '';
  renderEndgameScreen(overlayRoot, e.endSummary, {
    onTitle() { e.prepareTitleDiorama(e.seed); e.sm.reset(); drawScreen(e, deps); },
    onSameSeed: () => e.startRun(e.seed), onRunAgain: () => e.startRun(e.seed + 1),
  });
}

export function finishGameRun(e, escaped) {
  e.music.setPlaying(false);
  if (escaped) { e.addPoints('escape', 1450 + e.turkey.feathers * 250); e.foley.victory(); } else e.foley.caught();
  const meters = Math.min(TOTAL_ROUTE_METERS, Math.floor(e.route.maxDistancePx / PIXELS_PER_METER));
  const rec = reconcileFinalScore(e.scoreLedger, meters, escaped);
  const totalScore = e.stageScores.reduce((a, b) => a + b, 0) + rec.escapeBonus;
  const rank = escaped && totalScore >= 13000 ? 'S' : totalScore >= 9000 ? 'A' : totalScore >= 5200 ? 'B' : 'C';
  const newFeats = evaluateRunFeats(e.featTracker, { stagesCleared: e.route.completedStages.size, escaped, feathersLost: e.telemetry.feathersLost, perksCount: e.ownedPerks.length, totalScore, rank });
  const newBreeds = [];
  if (e.route.completedStages.size >= 2 || totalScore >= 8000) newBreeds.push('cinder');
  if (escaped) newBreeds.push('duchess');
  e.progress = recordCompletedRun(e.progress, { escaped, totalScore, newFeats, newBreeds });
  const labels = ['FARM', 'BARN', 'CELLAR', 'PANTRY', 'KITCHEN'];
  const colors = ['#4A6B49', '#D95D24', '#8F3230', '#B8292F', '#6B3E26'];
  const featList = (e.featNamesOverride || newFeats).map((id) => COMIC_FEATS.find((f) => f.id === id)?.name || id);
  e.endSummary = {
    escaped, seed: e.seed, breedName: getBreedById(e.selectedBreed).name, meters, totalScore, rank, escapeBonus: rec.escapeBonus,
    feathers: e.turkey.feathers, maxFeathers: e.turkey.maxFeathers, bestStreak: e.featTracker?.maxStreak || e.streak?.multiplier || 1,
    unlockedFeatsCount: e.featNamesOverride ? featList.length : Math.max(featList.length, e.progress.unlockedFeats.length),
    stageBreakdown: e.stageScores.map((pts, i) => ({ label: labels[i], short: labels[i], points: pts, color: colors[i] })),
    telemetry: summarizeTelemetry(e.telemetry), featNames: featList,
  };
  e.sm.transition(escaped ? GAME_STATES.ESCAPED : GAME_STATES.CAUGHT);
  e.renderOverlays();
  e.announce(escaped ? `Escaped! Score ${totalScore}, Rank ${rank}.` : `Caught! Score ${totalScore}. Press R to run again.`);
}
