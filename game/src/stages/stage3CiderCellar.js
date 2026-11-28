import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage3CiderCellar(rng) {
  const startX = 4800;
  const endX = 7200;
  const covers = [];
  const knives = [];
  const spills = [];

  for (let x = startX + 230; x < endX - 200; x += 240) {
    covers.push(createCoverObject('barrel', x + rng.range(-20, 20), rng.range(295, 530), true));
  }
  for (let x = startX + 380; x < endX - 240; x += 380) {
    knives.push(createCarvingKnife(x, rng.range(320, 515), 88, rng.range(2.2, 2.6), rng.range(0, 2)));
  }
  for (let x = startX + 460; x < endX - 280; x += 470) {
    spills.push({ type: 'gravy', x, y: rng.range(320, 520), radius: 52, farmerTrippedCooldown: 0 });
  }

  return {
    id: 3,
    name: 'Cider Cellar',
    shortName: 'CELLAR',
    startX,
    endX,
    farmerSpeedBonus: 20,
    covers,
    spills,
    ovens: [],
    knives,
    jarSpawners: [],
  };
}
