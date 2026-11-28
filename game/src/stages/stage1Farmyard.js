import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createGravySpill } from '../hazards/gravySpillSlip.js';
export function buildStage1Farmyard(rng) {
  const config = {
    id: 1,
    name: 'Hearth Hollow Farmyard',
    shortName: 'FARMYARD',
    startX: 0,
    endX: 2400,
    parTimeSec: 12,
    farmerSpeedBonus: 0,
    coverStep: 260,
    spillStep: 480,
    laneMinY: 345,
    laneMaxY: 540,
  };
  const covers = [];
  const spills = [];

  for (let x = 420; x < config.endX - 240; x += config.coverStep) {
    const kind = rng.chance(0.45) ? 'barrel' : 'haybale';
    const cx = x + rng.range(-30, 30);
    const cy = rng.range(config.laneMinY, config.laneMaxY);
    covers.push(createCoverObject(kind, cx, cy, true));
  }

  for (let x = 620; x < config.endX - 300; x += config.spillStep) {
    const sx = x + rng.range(-40, 40);
    const sy = rng.range(315, 520);
    spills.push(createGravySpill(sx, sy, 48));
  }

  return {
    id: config.id,
    name: config.name,
    shortName: config.shortName,
    startX: config.startX,
    endX: config.endX,
    parTimeSec: config.parTimeSec,
    farmerSpeedBonus: config.farmerSpeedBonus,
    ambientMood: 'sunlit_orchard',
    covers,
    spills,
    ovens: [],
    knives: [],
    jarSpawners: [],
  };
}
