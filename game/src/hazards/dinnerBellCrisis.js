export const DINNER_BELL_CRISES = Object.freeze({
  OVEN_PREHEAT_425: { id: 'OVEN_PREHEAT_425', title: 'OVEN PREHEAT 425°F', badge: '425°F HEATWAVE', summary: 'Cast-iron ovens cycle 30% faster across the route.', ovenSpeedMult: 1.32, knifeSpeedMult: 1.0, farmerSpeedMult: 1.04 },
  CARVING_BLITZ: { id: 'CARVING_BLITZ', title: 'CARVING BLITZ', badge: 'BLADE FRENZY', summary: 'Carving knives sweep 35% quicker and Farmer Jed pushes harder.', ovenSpeedMult: 1.0, knifeSpeedMult: 1.35, farmerSpeedMult: 1.12 },
  GRAVY_SPILL: { id: 'GRAVY_SPILL', title: 'GRAVY SPILL', badge: 'SLICK FLOOR', summary: 'Extra gravy slicks appear—bad for boots, great for tripping Jed.', ovenSpeedMult: 1.05, knifeSpeedMult: 1.05, farmerSpeedMult: 1.06 },
});

export function createCrisisController(rng) {
  const keys = Object.keys(DINNER_BELL_CRISES);
  return { activeCrisisId: null, upcomingCrisisId: rng ? rng.pick(keys) : keys[0], bellTimer: 0, bellBannerText: '', triggeredForStage: new Set() };
}

export function updateDinnerBellCrisis(c, stageIndex, progress, rng, dt) {
  if (c.bellTimer > 0) c.bellTimer = Math.max(0, c.bellTimer - dt);
  let bellRungNow = false;
  if (progress > 0.35 && !c.triggeredForStage.has(stageIndex)) {
    c.triggeredForStage.add(stageIndex);
    c.activeCrisisId = c.upcomingCrisisId;
    c.upcomingCrisisId = rng.pick(Object.keys(DINNER_BELL_CRISES).filter((k) => k !== c.activeCrisisId));
    c.bellBannerText = `DINNER BELL: ${DINNER_BELL_CRISES[c.activeCrisisId].title}!`;
    c.bellTimer = 3.2; bellRungNow = true;
  }
  const active = c.activeCrisisId ? DINNER_BELL_CRISES[c.activeCrisisId] : null;
  return { bellRungNow, activeCrisis: active, upcomingCrisis: DINNER_BELL_CRISES[c.upcomingCrisisId], modifiers: active || { ovenSpeedMult: 1, knifeSpeedMult: 1, farmerSpeedMult: 1 } };
}
