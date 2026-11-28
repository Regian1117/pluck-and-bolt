import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage2HarvestBarn(rng) {
  const startX = 2400;
  const endX = 4800;
  const covers = [];
  const knives = [];
  const spills = [];

  for (let x = startX + 260; x < endX - 220; x += 280) {
    const kind = rng.chance(0.55) ? 'barrel' : 'haybale';
    covers.push(createCoverObject(kind, x + rng.range(-25, 25), rng.range(215, 505), true));
  }

  for (let x = startX + 420; x < endX - 240; x += 360) {
    knives.push(createCarvingKnife(x, rng.range(235, 485), 84, rng.range(2.2, 2.7), rng.range(0, 2)));
  }

  for (let x = startX + 520; x < endX - 320; x += 560) {
    spills.push({ type: 'gravy', x, y: rng.range(240, 480), radius: 48, farmerTrippedCooldown: 0 });
  }

  return {
    id: 2,
    name: 'Harvest Barn',
    subtitle: 'Swinging rafter cleavers, cider vats, and golden grain chutes',
    startX,
    endX,
    farmerSpeedBonus: 14,
    palette: { skyTop: '#B5623A', skyBot: '#E8C594', ground: '#8F5A36', accent: '#D95D24' },
    covers,
    spills,
    ovens: [],
    knives,
    jarSpawners: [],
  };
}
