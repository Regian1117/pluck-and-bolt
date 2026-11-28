export const DINNER_BELL_CRISES = Object.freeze({
  OVEN_PREHEAT_425: {
    id: 'OVEN_PREHEAT_425',
    title: 'OVEN PREHEAT 425°F',
    badge: '425°F HEATWAVE',
    summary: 'Cast-iron ovens cycle 30% faster across the route.',
    ovenSpeedMult: 1.32,
    knifeSpeedMult: 1.0,
    farmerSpeedMult: 1.04,
  },
  CARVING_BLITZ: {
    id: 'CARVING_BLITZ',
    title: 'CARVING BLITZ',
    badge: 'BLADE FRENZY',
    summary: 'Carving knives sweep 35% quicker and Farmer Jed pushes harder.',
    ovenSpeedMult: 1.0,
    knifeSpeedMult: 1.35,
    farmerSpeedMult: 1.12,
  },
  GRAVY_SPILL: {
    id: 'GRAVY_SPILL',
    title: 'GRAVY SPILL',
    badge: 'SLICK FLOOR',
    summary: 'Extra gravy slicks appear—bad for boots, great for tripping Jed.',
    ovenSpeedMult: 1.05,
    knifeSpeedMult: 1.05,
    farmerSpeedMult: 1.06,
  },
});

export function createCrisisController(seedRng) {
  const keys = Object.keys(DINNER_BELL_CRISES);
  return {
    activeCrisisId: null,
    upcomingCrisisId: seedRng ? seedRng.pick(keys) : keys[0],
    bellTimer: 0,
    bellBannerText: '',
    triggeredForStage: new Set(),
  };
}

export function updateDinnerBellCrisis(ctrl, stageIndex, progress, rng, dt) {
  if (ctrl.bellTimer > 0) ctrl.bellTimer = Math.max(0, ctrl.bellTimer - dt);
  let bellRungNow = false;
  if (progress > 0.35 && !ctrl.triggeredForStage.has(stageIndex)) {
    ctrl.triggeredForStage.add(stageIndex);
    ctrl.activeCrisisId = ctrl.upcomingCrisisId;
    const rest = Object.keys(DINNER_BELL_CRISES).filter((k) => k !== ctrl.activeCrisisId);
    ctrl.upcomingCrisisId = rng.pick(rest);
    ctrl.bellBannerText = `DINNER BELL: ${DINNER_BELL_CRISES[ctrl.activeCrisisId].title}!`;
    ctrl.bellTimer = 3.2;
    bellRungNow = true;
  }
  const active = ctrl.activeCrisisId ? DINNER_BELL_CRISES[ctrl.activeCrisisId] : null;
  return {
    bellRungNow,
    activeCrisis: active,
    upcomingCrisis: DINNER_BELL_CRISES[ctrl.upcomingCrisisId],
    modifiers: active || { ovenSpeedMult: 1, knifeSpeedMult: 1, farmerSpeedMult: 1 },
  };
}
