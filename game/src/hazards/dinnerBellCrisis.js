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
  const firstId = seedRng ? seedRng.pick(keys) : keys[0];
  return {
    activeCrisisId: null,
    upcomingCrisisId: firstId,
    bellTimer: 0,
    bellBannerText: '',
    triggeredForStage: new Set(),
  };
}

export function updateDinnerBellCrisis(controller, stageIndex, stageProgress, rng, dt) {
  if (controller.bellTimer > 0) controller.bellTimer = Math.max(0, controller.bellTimer - dt);

  let bellRungNow = false;
  if (stageProgress > 0.35 && !controller.triggeredForStage.has(stageIndex)) {
    controller.triggeredForStage.add(stageIndex);
    controller.activeCrisisId = controller.upcomingCrisisId;
    const keys = Object.keys(DINNER_BELL_CRISES).filter((k) => k !== controller.activeCrisisId);
    controller.upcomingCrisisId = rng.pick(keys);
    const active = DINNER_BELL_CRISES[controller.activeCrisisId];
    controller.bellBannerText = `DINNER BELL: ${active.title}!`;
    controller.bellTimer = 3.2;
    bellRungNow = true;
  }

  const activeData = controller.activeCrisisId ? DINNER_BELL_CRISES[controller.activeCrisisId] : null;
  return {
    bellRungNow,
    activeCrisis: activeData,
    upcomingCrisis: DINNER_BELL_CRISES[controller.upcomingCrisisId],
    modifiers: activeData || { ovenSpeedMult: 1, knifeSpeedMult: 1, farmerSpeedMult: 1 },
  };
}
