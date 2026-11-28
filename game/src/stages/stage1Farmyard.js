import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createGravySpill } from '../hazards/gravySpillSlip.js';
export function buildStage1Farmyard(rng) {
  const startX = 0;
  const endX = 2400;
  const covers = [];
  const spills = [];

  for (let x = 420; x < endX - 240; x += 260) {
    const laneY = rng.range(215, 505);
    const kind = rng.chance(0.45) ? 'barrel' : 'haybale';
    covers.push(createCoverObject(kind, x + rng.range(-30, 30), laneY, true));
  }

  for (let x = 620; x < endX - 300; x += 480) {
    spills.push(createGravySpill(x + rng.range(-40, 40), rng.range(240, 480), 46));
  }

  return {
    id: 1,
    name: 'Hearth Hollow Farmyard',
    subtitle: 'Split-rail fences, cider barrels, and hay-bale blind spots',
    startX,
    endX,
    farmerSpeedBonus: 0,
    palette: { skyTop: '#F3B47A', skyBot: '#F7EEDB', ground: '#C89B62', accent: '#4A6B49' },
    covers,
    spills,
    ovens: [],
    knives: [],
    jarSpawners: [],
  };
}
