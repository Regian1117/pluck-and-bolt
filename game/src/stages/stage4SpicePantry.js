import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createPantryJarSpawner } from '../hazards/fallingPantryJars.js';
export function buildStage4SpicePantry(rng) {
  const config = {
    id: 4,
    name: 'Spice Pantry',
    shortName: 'PANTRY',
    startX: 7200,
    endX: 9600,
    parTimeSec: 11,
    farmerSpeedBonus: 28,
    coverStep: 260,
    jarStep: 310,
    ovenStep: 700,
  };
  const covers = [];
  const jarSpawners = [];
  const ovens = [];

  for (let x = config.startX + 240; x < config.endX - 220; x += config.coverStep) {
    const kind = rng.chance(0.65) ? 'spicesack' : 'barrel';
    covers.push(createCoverObject(kind, x, rng.range(300, 530), true));
  }

  for (let x = config.startX + 340; x < config.endX - 220; x += config.jarStep) {
    const spice = rng.chance(0.55) ? 'pepper' : 'flour';
    jarSpawners.push(createPantryJarSpawner(x, rng.range(310, 520), rng.range(2.8, 3.6), rng.range(0, 2.5), spice));
  }

  for (let x = config.startX + 760; x < config.endX - 300; x += config.ovenStep) {
    ovens.push({ type: 'oven', x, y: rng.range(330, 510), width: 84, height: 64, phase: rng.range(0, 2.5), cycleSec: 3.2, state: 'COOL', heatRadius: 102, vaulted: false, closeShaved: false });
  }

  return {
    id: config.id,
    name: config.name,
    shortName: config.shortName,
    startX: config.startX,
    endX: config.endX,
    parTimeSec: config.parTimeSec,
    farmerSpeedBonus: config.farmerSpeedBonus,
    ambientMood: 'warm_spice',
    covers,
    spills: [],
    ovens,
    knives: [],
    jarSpawners,
  };
}
