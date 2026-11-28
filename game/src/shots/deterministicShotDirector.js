import { DECISION_POOL } from '../meta/midRunDecisions.js';
export function applyDeterministicShot(engine, rawShot, seed = 1) {
  const shot = String(rawShot || '').toLowerCase();
  if (!shot) return false;

  if (shot === 'title-campaign' || shot === 'start') {
    engine.prepareTitleDiorama(seed);
    engine.sm.reset();
    engine.turkey.x = 505;
    engine.turkey.y = 365;
    engine.turkey.z = 24;
    engine.farmer.x = 235;
    engine.farmer.y = 372;
    engine.farmer.mode = 'CHASE';
    engine.cam.x = 0;
    engine.renderFrame(true);
    return true;
  }

  if (shot === 'play-hero' || shot === 'play') {
    engine.startRun(seed, { skipAudio: true });
    engine.frozenShot = true;
    engine.route.currentStageIndex = 3;
    const stage = engine.route.stages[3];
    engine.route.maxDistancePx = 7680;
    engine.turkey.x = 7680;
    engine.turkey.y = 354;
    engine.turkey.z = 62;
    engine.turkey.vz = 110;
    engine.turkey.grounded = false;
    engine.turkey.fluttering = true;
    engine.turkey.feathers = 2;
    engine.turkey.stamina = 76;
    engine.turkey.sprinting = true;
    engine.turkey.facing = 1;

    stage.freedomGateX = 8240;
    stage.ovens = [
      { type: 'oven', x: 7778, y: 378, width: 72, height: 54, phase: 2.35, cycleSec: 2.9, state: 'ROASTING', heatRadius: 96, vaulted: false, closeShaved: false },
      ...stage.ovens.filter((o) => Math.abs(o.x - 7778) > 260),
    ];
    stage.knives = [
      { type: 'knife', x: 7935, y: 326, sweepRadius: 88, period: 2.25, phase: 1.15, angle: 0.3, bladeX: 7935 + Math.cos(0.3) * 88, bladeY: 326 + Math.sin(0.3) * 60, activeSwing: true, telegraphing: false, closeShaved: false },
      ...stage.knives.filter((k) => Math.abs(k.x - 7935) > 260),
    ];
    stage.spills = [
      { type: 'gravy', x: 7600, y: 440, radius: 50, farmerTrippedCooldown: 0 },
      ...stage.spills.filter((s) => Math.abs(s.x - 7600) > 180),
    ];

    engine.farmer.x = 7475;
    engine.farmer.y = 368;
    engine.farmer.mode = 'CHASE';
    engine.farmer.lungeState = 'WINDUP';
    engine.farmer.lungeTimer = 0.25;
    engine.farmer.lungeDirX = 0.98;
    engine.farmer.lungeDirY = -0.08;
    engine.farmer.lanternAngle = -0.08;

    engine.cam.x = 7310;
    engine.streak.multiplier = 4;
    engine.streak.timer = 3.8;
    engine.crisis.activeCrisisId = 'OVEN_PREHEAT_425';
    engine.decisions.activeDecision = DECISION_POOL[0];
    engine.decisions.timer = 4.2;

    engine.callouts.length = 0;
    engine.callouts.push({ text: 'CLOSE SHAVE! +500', x: 7830, y: 242, vy: -20, ttl: 1.0, maxTtl: 1.15, tone: 'butter' });
    engine.barks.active = [
      { speaker: 'jed', text: 'My roaster pan is preheating!', ttl: 2.1, maxTtl: 2.3 },
      { speaker: 'barnaby', text: 'Too crispy to catch!', ttl: 2.1, maxTtl: 2.3 },
    ];

    engine.stageScores = [1840, 2260, 2620, 2700];
    engine.scoreLedger = {
      distanceMeters: 480,
      distancePoints: 4800,
      closeShaves: 1800,
      vaults: 1420,
      pranks: 0,
      stageClears: 1400,
      escapeBonus: 0,
      bonuses: 0,
    };
    engine.renderFrame(true);
    return true;
  }

  if (shot === 'hideout-refit') {
    engine.startRun(seed, { skipAudio: true });
    engine.frozenShot = true;
    engine.ownedPerks = ['greased_feathers', 'pepper_cloud_decoy'];
    engine.turkey.feathers = 2;
    engine.stageScores = [1840, 2260, 2620, 0];
    engine.scoreLedger.stageClears = 1400;
    engine.scoreLedger.closeShaves = 820;
    engine.route.maxDistancePx = 7200;
    engine.openHideoutShop(3, 'OVEN_PREHEAT_425');
    engine.renderFrame(true);
    return true;
  }

  if (shot === 'endgame-ledger' || shot === 'end' || shot === 'caught') {
    const escaped = shot !== 'caught';
    engine.startRun(seed, { skipAudio: true });
    engine.frozenShot = true;
    engine.ownedPerks = ['greased_feathers', 'double_flutter', 'plumage_flare'];
    engine.telemetry.samples = [
      { t: 0, meters: 0, jedDist: 230, streak: 1 },
      { t: 5, meters: 95, jedDist: 165, streak: 2 },
      { t: 10, meters: 195, jedDist: 118, streak: 3 },
      { t: 15, meters: 310, jedDist: 190, streak: 2 },
      { t: 20, meters: 430, jedDist: 92, streak: 4 },
      { t: 25, meters: escaped ? 600 : 455, jedDist: escaped ? 210 : 18, streak: 5 },
    ];
    engine.telemetry.elapsedSec = 25.4;
    engine.telemetry.totalCloseShaves = 9;
    engine.telemetry.totalVaults = 5;
    engine.telemetry.totalDecoys = 4;

    if (escaped) {
      engine.route.currentStageIndex = 3;
      engine.route.maxDistancePx = 9600;
      engine.turkey.feathers = 3;
      engine.stageScores = [2150, 2650, 2850, 3150];
      engine.scoreLedger = {
        distanceMeters: 600,
        distancePoints: 6000,
        closeShaves: 2100,
        vaults: 1300,
        pranks: 450,
        stageClears: 950,
        escapeBonus: 0,
        bonuses: 0,
      };
      engine.finishRun(true);
    } else {
      engine.route.currentStageIndex = 2;
      engine.route.maxDistancePx = 7280;
      engine.stageScores = [1800, 2250, 2400, 0];
      engine.scoreLedger = {
        distanceMeters: 455,
        distancePoints: 4550,
        closeShaves: 1100,
        vaults: 500,
        pranks: 0,
        stageClears: 300,
        escapeBonus: 0,
        bonuses: 0,
      };
      engine.finishRun(false);
    }
    engine.renderFrame(true);
    return true;
  }

  return false;
}
