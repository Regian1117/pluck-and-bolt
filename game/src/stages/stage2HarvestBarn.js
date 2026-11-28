import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage2HarvestBarn(rng) {
  const startX = 2400;
  const endX = 4800;
  const covers = [];
  const knives = [];
  const spills = [];

  for (let x = startX + 260; x < endX - 220; x += 270) {
    covers.push(createCoverObject(rng.chance(0.55) ? 'barrel' : 'haybale', x + rng.range(-25, 25), rng.range(300, 530), true));
  }
  for (let x = startX + 440; x < endX - 240; x += 410) {
    knives.push(createCarvingKnife(x, rng.range(320, 510), 86, rng.range(2.3, 2.8), rng.range(0, 2)));
  }
  for (let x = startX + 540; x < endX - 320; x += 560) {
    spills.push({ type: 'gravy', x, y: rng.range(320, 515), radius: 48, farmerTrippedCooldown: 0 });
  }

  return {
    id: 2,
    name: 'Harvest Barn',
    shortName: 'BARN',
    startX,
    endX,
    farmerSpeedBonus: 12,
    covers,
    spills,
    ovens: [],
    knives,
    jarSpawners: [],
  };
}
