import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createPantryJarSpawner } from '../hazards/fallingPantryJars.js';
export function buildStage4SpicePantry(rng) {
  const startX = 7200;
  const endX = 9600;
  const covers = [];
  const jarSpawners = [];
  const ovens = [];

  for (let x = startX + 240; x < endX - 220; x += 260) {
    covers.push(createCoverObject(rng.chance(0.65) ? 'spicesack' : 'barrel', x, rng.range(300, 530), true));
  }
  for (let x = startX + 340; x < endX - 220; x += 310) {
    jarSpawners.push(createPantryJarSpawner(x, rng.range(310, 520), rng.range(2.8, 3.6), rng.range(0, 2.5), rng.chance(0.55) ? 'pepper' : 'flour'));
  }
  for (let x = startX + 760; x < endX - 300; x += 700) {
    ovens.push({ type: 'oven', x, y: rng.range(330, 510), width: 84, height: 64, phase: rng.range(0, 2.5), cycleSec: 3.2, state: 'COOL', heatRadius: 102, vaulted: false, closeShaved: false });
  }

  return {
    id: 4,
    name: 'Spice Pantry',
    shortName: 'PANTRY',
    startX,
    endX,
    farmerSpeedBonus: 28,
    covers,
    spills: [],
    ovens,
    knives: [],
    jarSpawners,
  };
}
