import { createRoastingOven } from '../hazards/roastingOvenHazard.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage5RoastingKitchen(rng) {
  const startX = 9600; const endX = 12000;
  const covers = []; const ovens = []; const knives = []; const spills = [];
  for (let x = startX + 260; x < endX - 260; x += 330) {
    covers.push({ kind: 'barrel', x, y: rng.range(395, 545), radius: 30, hp: 99, hideable: true, occupied: false, broken: false, shakeTimer: 0 });
  }
  for (let x = startX + 340; x < endX - 260; x += 410) {
    ovens.push(createRoastingOven(x, rng.range(400, 535), rng.range(0, 2.5), 2.9));
  }
  for (let x = startX + 490; x < endX - 240; x += 430) {
    knives.push(createCarvingKnife(x, rng.range(400, 530), 92, 2.25, rng.range(0, 2)));
  }
  for (let x = startX + 600; x < endX - 300; x += 580) {
    spills.push({ type: 'gravy', x, y: rng.range(405, 540), radius: 52, farmerTrippedCooldown: 0 });
  }
  return {
    id: 5, name: 'Roasting Kitchen', shortName: 'KITCHEN', startX, endX, parTimeSec: 12, farmerSpeedBonus: 36,
    ambientMood: 'ember_hearth', covers, spills, ovens, knives, jarSpawners: [], freedomGateX: endX - 80,
    cagedPoults: [{ x: startX + 715, y: 526, freed: false }],
  };
}
