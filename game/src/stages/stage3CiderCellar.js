import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage3CiderCellar(rng) {
  const config = {
    id: 3,
    name: 'Cider Cellar',
    shortName: 'CELLAR',
    startX: 4800,
    endX: 7200,
    parTimeSec: 11,
    farmerSpeedBonus: 20,
    barrelStep: 240,
    knifeStep: 380,
    spillStep: 470,
  };
  const covers = [];
  const knives = [];
  const spills = [];

  for (let x = config.startX + 230; x < config.endX - 200; x += config.barrelStep) {
    const bx = x + rng.range(-20, 20);
    const by = rng.range(340, 535);
    covers.push(createCoverObject('barrel', bx, by, true));
  }

  for (let x = config.startX + 380; x < config.endX - 240; x += config.knifeStep) {
    const ky = rng.range(345, 520);
    const period = rng.range(2.2, 2.6);
    knives.push(createCarvingKnife(x, ky, 88, period, rng.range(0, 2)));
  }

  for (let x = config.startX + 460; x < config.endX - 280; x += config.spillStep) {
    spills.push({ type: 'gravy', x, y: rng.range(320, 520), radius: 52, farmerTrippedCooldown: 0 });
  }

  return {
    id: config.id,
    name: config.name,
    shortName: config.shortName,
    startX: config.startX,
    endX: config.endX,
    parTimeSec: config.parTimeSec,
    farmerSpeedBonus: config.farmerSpeedBonus,
    ambientMood: 'amber_vault',
    covers,
    spills,
    ovens: [],
    knives,
    jarSpawners: [],
  };
}
