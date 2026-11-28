import { DECISION_POOL } from '../meta/midRunDecisions.js';
import { PERK_CATALOG } from '../meta/perkCatalog.js';
export function applyDeterministicShot(engine, rawShot, seed = 1) {
  const e = engine; const s = String(rawShot || '').toLowerCase(); if (!s) return false;
  if (s === 'title-campaign' || s === 'start') {
    e.prepareTitleDiorama(seed); e.sm.reset(); e.frozenShot = true;
    Object.assign(e.turkey, { x: 585, y: 492, z: 14, facing: 1 }); Object.assign(e.farmer, { x: 785, y: 320, facing: -1, mode: 'CHASE' });
    e.cam.x = 0; e.renderFrame(true); return true;
  }
  if (s === 'play-hero' || s === 'play') {
    e.startRun(seed, { skipAudio: true }); e.frozenShot = true; e.route.currentStageIndex = 4; e.route.maxDistancePx = 9920; const st = e.route.stages[4];
    Object.assign(e.turkey, { x: 9935, y: 446, z: 120, vz: 115, grounded: false, fluttering: true, feathers: 2, stamina: 76, sprinting: true, facing: 1 });
    e.noise = { noiseLevel: 86, label: 'LOUD', hearingRadiusMeters: 3.2, hearingRadiusPx: 232 }; e.ownedPerks = ['greased_feathers', 'barrel_dweller'];
    e.featTracker.ovenVaults = 2; e.telemetry.totalCloseShaves = 5; e.farmerDistOverride = 3.7; e.lungeInOverride = 0.3; st.freedomGateX = 10218;
    st.covers = [{ kind: 'barrel', x: 9835, y: 506, radius: 30, hp: 99, hideable: true, occupied: false, broken: false, shakeTimer: 0 }];
    st.spills = [{ type: 'gravy', x: 9915, y: 542, radius: 52, farmerTrippedCooldown: 0 }];
    st.ovens = [{ type: 'oven', x: 10050, y: 474, width: 84, height: 64, phase: 2.35, cycleSec: 2.9, state: 'ROASTING', heatRadius: 104, vaulted: false, closeShaved: false }];
    st.knives = [mk(10162, 422, 72, -0.35), mk(10202, 496, 60, 0.34)]; st.cagedPoults = [{ x: 10435, y: 526, freed: false }];
    Object.assign(e.farmer, { x: 9742, y: 472, mode: 'CHASE', lungeState: 'WINDUP', lungeTimer: 0.30, lungeDirX: 0.98, lungeDirY: -0.06, lanternAngle: -0.04 });
    e.cam.x = 9550; e.streak.multiplier = 4; e.streak.timer = 3.8; e.crisis.activeCrisisId = 'OVEN_PREHEAT_425'; e.decisions.activeDecision = DECISION_POOL[0]; e.decisions.timer = 4.2;
    e.callouts.splice(0, e.callouts.length, { text: 'PLUCKED IT! +800 · x4', x: 10055, y: 190, vy: -20, ttl: 1.0, maxTtl: 1.15, tone: 'butter' });
    e.barks.active = [{ speaker: 'jed', text: 'Back in the roaster, featherweight!', ttl: 2.1, maxTtl: 2.3 }, { speaker: 'bramble', text: 'Catch my tail-dust, Jed!', ttl: 2.1, maxTtl: 2.3 }];
    e.stageScores = [2280, 2600, 2900, 3100, 3400]; e.scoreLedger = ledger(620, 6200, 2400, 1800, 480, 3400); e.renderFrame(true); return true;
  }
  if (s === 'hideout-refit') {
    e.startRun(seed, { skipAudio: true }); e.frozenShot = true; e.route.currentStageIndex = 1; const s2 = e.route.stages[1];
    const br = { kind: 'barrel', x: 2945, y: 396, radius: 30, hp: 99, hideable: true, occupied: true, broken: false, shakeTimer: 0 };
    s2.covers = [br, ...s2.covers.filter((c) => Math.abs(c.x - 2945) > 160)]; s2.knives = []; s2.ovens = []; s2.spills = []; s2.cagedPoults = [];
    Object.assign(e.turkey, { x: 2945, y: 396, hidingIn: br, feathers: 2 }); Object.assign(e.farmer, { x: 2645, y: 396, mode: 'SEARCH', lanternAngle: 0.04 });
    e.lastSeen = { x: 2800, y: 396 }; e.noise = { noiseLevel: 12, label: 'QUIET', hearingRadiusMeters: 2.4, hearingRadiusPx: 38 };
    e.barks.active = [{ speaker: 'jed', text: 'Did that cider barrel just cluck?', ttl: 2.1, maxTtl: 2.3 }];
    e.cam.x = 2400; e.ownedPerks = ['greased_feathers', 'pepper_cloud_decoy']; e.stageScores = [1840, 2120, 0, 0, 0]; e.route.maxDistancePx = 4800;
    e.openHideoutShop(2, 'OVEN_PREHEAT_425'); e.hideoutOffer.choices = ['barrel_dweller', 'scarecrow_strut', 'smoke_signal_plume'].map((id) => PERK_CATALOG.find((p) => p.id === id));
    e.renderFrame(true); return true;
  }
  if (s === 'endgame-ledger' || s === 'end' || s === 'caught') {
    const esc = s !== 'caught'; e.startRun(seed, { skipAudio: true }); e.frozenShot = true; e.ownedPerks = ['greased_feathers', 'double_flutter', 'plumage_flare'];
    e.telemetry.samples = [[0, 0, 230, 1], [6, 145, 165, 2], [12, 295, 118, 3], [18, 455, 190, 2], [24, 610, 92, 4], [30, esc ? 750 : 540, esc ? 210 : 18, 4]].map(([t, meters, jedDist, streak]) => ({ t, meters, jedDist, streak }));
    Object.assign(e.telemetry, { elapsedSec: 30.2, totalCloseShaves: 11, totalVaults: 6, totalDecoys: 4 }); Object.assign(e.turkey, { x: 840, y: 172, z: 22, facing: -1, feathers: esc ? 2 : 0 });
    e.cam.x = 0; e.route.currentStageIndex = esc ? 4 : 3; e.route.maxDistancePx = esc ? 12000 : 8640;
    if (esc) { e.featTracker.maxStreak = 4; e.featNamesOverride = ['Clean Getaway', 'Oven Vaulter', 'Knife Dancer', 'Barrel Ghost', 'Gravy Prankster', 'Speed Feather']; e.stageScores = [2400, 2550, 2600, 2650, 2700]; e.scoreLedger = ledger(750, 7500, 2100, 1300, 450, 1550); e.finishRun(true); }
    else { e.stageScores = [1800, 2100, 2200, 1400, 0]; e.scoreLedger = ledger(540, 5400, 1200, 500, 0, 400); e.finishRun(false); }
    e.renderFrame(true); return true;
  }
  return false;
}
function mk(x, y, r, angle) { return { type: 'knife', x, y, sweepRadius: r, period: 2.25, phase: 1.02, angle, bladeX: x + Math.cos(angle) * r, bladeY: y + Math.sin(angle) * r * 0.65, activeSwing: true, telegraphing: false, closeShaved: false }; }
function ledger(distanceMeters, distancePoints, closeShaves, vaults, pranks, stageClears) { return { distanceMeters, distancePoints, closeShaves, vaults, pranks, stageClears, escapeBonus: 0, bonuses: 0 }; }
