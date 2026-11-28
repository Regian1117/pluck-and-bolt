import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createGravySpill } from '../hazards/gravySpillSlip.js';
export function buildStage1Farmyard(rng) {
  const startX = 0;
  const endX = 2400;
  const covers = [];
  const spills = [];

  for (let x = 420; x < endX - 240; x += 260) {
    const laneY = rng.range(300, 530);
    const kind = rng.chance(0.45) ? 'barrel' : 'haybale';
    covers.push(createCoverObject(kind, x + rng.range(-30, 30), laneY, true));
  }
  for (let x = 620; x < endX - 300; x += 480) {
    spills.push(createGravySpill(x + rng.range(-40, 40), rng.range(315, 520), 48));
  }

  return {
    id: 1,
    name: 'Hearth Hollow Farmyard',
    shortName: 'FARMYARD',
    startX,
    endX,
    farmerSpeedBonus: 0,
    covers,
    spills,
    ovens: [],
    knives: [],
    jarSpawners: [],
  };
}
