import { DECISION_POOL } from '../meta/midRunDecisions.js';
import { PERK_CATALOG } from '../meta/perkCatalog.js';
export function applyDeterministicShot(engine, rawShot, seed = 1) {
  const shot = String(rawShot || '').toLowerCase();
  if (!shot) return false;

  if (shot === 'title-campaign' || shot === 'start') {
    engine.prepareTitleDiorama(seed); engine.sm.reset(); engine.frozenShot = true;
    engine.turkey.x = 585; engine.turkey.y = 492; engine.turkey.z = 14; engine.turkey.facing = 1;
    engine.farmer.x = 785; engine.farmer.y = 320; engine.farmer.facing = -1; engine.farmer.mode = 'CHASE';
    engine.cam.x = 0; engine.renderFrame(true); return true;
  }

  if (shot === 'play-hero' || shot === 'play') {
    engine.startRun(seed, { skipAudio: true }); engine.frozenShot = true;
    engine.route.currentStageIndex = 4; engine.route.maxDistancePx = 9920;
    const stage = engine.route.stages[4];
    Object.assign(engine.turkey, { x: 9935, y: 428, z: 88, vz: 115, grounded: false, fluttering: true, feathers: 2, stamina: 76, sprinting: true, facing: 1 });
    engine.noise = { noiseLevel: 86, label: 'LOUD', hearingRadiusMeters: 3.2, hearingRadiusPx: 232 };
    engine.ownedPerks = ['greased_feathers', 'barrel_dweller'];
    engine.featTracker.ovenVaults = 2; engine.telemetry.totalCloseShaves = 5; engine.farmerDistOverride = 4.2; engine.lungeInOverride = 1.4;

    stage.freedomGateX = 10495;
    stage.covers = stage.covers.filter((c) => c.x < 10180 && Math.abs(c.x - 10065) > 150);
    stage.spills = [{ type: 'gravy', x: 9850, y: 505, radius: 52, farmerTrippedCooldown: 0 }];
    stage.ovens = [{ type: 'oven', x: 10065, y: 468, width: 84, height: 64, phase: 2.35, cycleSec: 2.9, state: 'ROASTING', heatRadius: 104, vaulted: false, closeShaved: false }];
    stage.knives = [makeKnife(10225, 405, 82, 0.18), makeKnife(10165, 318, 68, -0.48), makeKnife(10260, 468, 66, 0.36)];

    Object.assign(engine.farmer, { x: 9715, y: 442, mode: 'CHASE', lungeState: 'WINDUP', lungeTimer: 0.25, lungeDirX: 0.98, lungeDirY: -0.06, lanternAngle: -0.06 });
    engine.cam.x = 9550; engine.streak.multiplier = 4; engine.streak.timer = 3.8;
    engine.crisis.activeCrisisId = 'OVEN_PREHEAT_425';
    engine.decisions.activeDecision = DECISION_POOL[0]; engine.decisions.timer = 4.2;
    engine.callouts.splice(0, engine.callouts.length, { text: 'PLUCKED IT! +800 · x4', x: 10110, y: 214, vy: -20, ttl: 1.0, maxTtl: 1.15, tone: 'butter' });
    engine.barks.active = [{ speaker: 'jed', text: 'Back in the roaster, featherweight!', ttl: 2.1, maxTtl: 2.3 }, { speaker: 'bramble', text: 'Catch my tail-dust, Jed!', ttl: 2.1, maxTtl: 2.3 }];
    engine.stageScores = [2280, 2600, 2900, 3100, 3400];
    engine.scoreLedger = { distanceMeters: 620, distancePoints: 6200, closeShaves: 2400, vaults: 1800, pranks: 480, stageClears: 3400, escapeBonus: 0, bonuses: 0 };
    engine.renderFrame(true); return true;
  }

  if (shot === 'hideout-refit') {
    engine.startRun(seed, { skipAudio: true }); engine.frozenShot = true; engine.route.currentStageIndex = 1;
    const s2 = engine.route.stages[1];
    const barrel = { kind: 'barrel', x: 2945, y: 372, radius: 30, hp: 99, hideable: true, occupied: true, broken: false, shakeTimer: 0 };
    s2.covers = [barrel, ...s2.covers.filter((c) => Math.abs(c.x - 2945) > 160)];
    s2.knives = []; s2.ovens = []; s2.spills = [];
    Object.assign(engine.turkey, { x: 2945, y: 372, hidingIn: barrel, feathers: 2 });
    Object.assign(engine.farmer, { x: 2645, y: 372, mode: 'SEARCH', lanternAngle: 0.04 });
    engine.lastSeen = { x: 2800, y: 372 };
    engine.noise = { noiseLevel: 12, label: 'QUIET', hearingRadiusMeters: 2.4, hearingRadiusPx: 38 };
    engine.barks.active = [{ speaker: 'jed', text: 'Did that cider barrel just cluck?', ttl: 2.1, maxTtl: 2.3 }];
    engine.cam.x = 2400; engine.ownedPerks = ['greased_feathers', 'pepper_cloud_decoy'];
    engine.stageScores = [1840, 2120, 0, 0, 0]; engine.route.maxDistancePx = 4800;
    engine.openHideoutShop(2, 'OVEN_PREHEAT_425');
    engine.hideoutOffer.choices = ['barrel_dweller', 'scarecrow_strut', 'smoke_signal_plume'].map((id) => PERK_CATALOG.find((p) => p.id === id));
    engine.renderFrame(true); return true;
  }

  if (shot === 'endgame-ledger' || shot === 'end' || shot === 'caught') {
    const esc = shot !== 'caught';
    engine.startRun(seed, { skipAudio: true }); engine.frozenShot = true;
    engine.ownedPerks = ['greased_feathers', 'double_flutter', 'plumage_flare'];
    engine.telemetry.samples = [
      { t: 0, meters: 0, jedDist: 230, streak: 1 }, { t: 6, meters: 145, jedDist: 165, streak: 2 },
      { t: 12, meters: 295, jedDist: 118, streak: 3 }, { t: 18, meters: 455, jedDist: 190, streak: 2 },
      { t: 24, meters: 610, jedDist: 92, streak: 4 }, { t: 30, meters: esc ? 750 : 540, jedDist: esc ? 210 : 18, streak: 4 },
    ];
    Object.assign(engine.telemetry, { elapsedSec: 30.2, totalCloseShaves: 11, totalVaults: 6, totalDecoys: 4 });
    Object.assign(engine.turkey, { x: 840, y: 172, z: 22, facing: -1, feathers: esc ? 2 : 0 });
    engine.cam.x = 0; engine.route.currentStageIndex = esc ? 4 : 3; engine.route.maxDistancePx = esc ? 12000 : 8640;
    if (esc) {
      engine.featTracker.maxStreak = 4;
      engine.featNamesOverride = ['Clean Getaway', 'Oven Vaulter', 'Knife Dancer', 'Barrel Ghost', 'Gravy Prankster', 'Speed Feather'];
      engine.stageScores = [2400, 2550, 2600, 2650, 2700];
      engine.scoreLedger = { distanceMeters: 750, distancePoints: 7500, closeShaves: 2100, vaults: 1300, pranks: 450, stageClears: 1550, escapeBonus: 0, bonuses: 0 };
      engine.finishRun(true);
    } else {
      engine.stageScores = [1800, 2100, 2200, 1400, 0];
      engine.scoreLedger = { distanceMeters: 540, distancePoints: 5400, closeShaves: 1200, vaults: 500, pranks: 0, stageClears: 400, escapeBonus: 0, bonuses: 0 };
      engine.finishRun(false);
    }
    engine.renderFrame(true); return true;
  }
  return false;
}

function makeKnife(x, y, r, angle) {
  return { type: 'knife', x, y, sweepRadius: r, period: 2.25, phase: 1.02, angle, bladeX: x + Math.cos(angle) * r, bladeY: y + Math.sin(angle) * r * 0.65, activeSwing: true, telegraphing: false, closeShaved: false };
}
