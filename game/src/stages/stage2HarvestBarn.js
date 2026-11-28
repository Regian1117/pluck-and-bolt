import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage2HarvestBarn(rng) {
  const config = {
    id: 2,
    name: 'Harvest Barn',
    shortName: 'BARN',
    startX: 2400,
    endX: 4800,
    parTimeSec: 11,
    farmerSpeedBonus: 12,
    coverStep: 270,
    knifeStep: 410,
    spillStep: 560,
  };
  const covers = [];
  const knives = [];
  const spills = [];

  for (let x = config.startX + 260; x < config.endX - 220; x += config.coverStep) {
    const kind = rng.chance(0.55) ? 'barrel' : 'haybale';
    const cx = x + rng.range(-25, 25);
    const cy = rng.range(300, 530);
    covers.push(createCoverObject(kind, cx, cy, true));
  }

  for (let x = config.startX + 440; x < config.endX - 240; x += config.knifeStep) {
    const ky = rng.range(320, 510);
    const period = rng.range(2.3, 2.8);
    knives.push(createCarvingKnife(x, ky, 86, period, rng.range(0, 2)));
  }

  for (let x = config.startX + 540; x < config.endX - 320; x += config.spillStep) {
    spills.push({ type: 'gravy', x, y: rng.range(320, 515), radius: 48, farmerTrippedCooldown: 0 });
  }

  return {
    id: config.id,
    name: config.name,
    shortName: config.shortName,
    startX: config.startX,
    endX: config.endX,
    parTimeSec: config.parTimeSec,
    farmerSpeedBonus: config.farmerSpeedBonus,
    ambientMood: 'twilight_loft',
    covers,
    spills,
    ovens: [],
    knives,
    jarSpawners: [],
  };
}
