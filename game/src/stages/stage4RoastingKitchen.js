import { createRoastingOven } from '../hazards/roastingOvenHazard.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage4RoastingKitchen(rng) {
  const startX = 7200;
  const endX = 9600;
  const covers = [];
  const ovens = [];
  const knives = [];
  const spills = [];

  for (let x = startX + 260; x < endX - 260; x += 330) {
    covers.push({ kind: 'barrel', x, y: rng.range(220, 500), radius: 28, hp: 99, hideable: true, occupied: false, broken: false, shakeTimer: 0 });
  }

  for (let x = startX + 340; x < endX - 260; x += 410) {
    ovens.push(createRoastingOven(x, rng.range(235, 485), rng.range(0, 2.5), 2.9));
  }

  for (let x = startX + 490; x < endX - 240; x += 430) {
    knives.push(createCarvingKnife(x, rng.range(235, 485), 88, 2.25, rng.range(0, 2)));
  }

  for (let x = startX + 600; x < endX - 300; x += 580) {
    spills.push({ type: 'gravy', x, y: rng.range(235, 485), radius: 50, farmerTrippedCooldown: 0 });
  }

  return {
    id: 4,
    name: 'Roasting Kitchen',
    subtitle: '425°F cast-iron ovens, carving blitz, and the Freedom Gate ahead!',
    startX,
    endX,
    farmerSpeedBonus: 36,
    palette: { skyTop: '#5E231D', skyBot: '#C96333', ground: '#593327', accent: '#FFD87A' },
    covers,
    spills,
    ovens,
    knives,
    jarSpawners: [],
    freedomGateX: endX - 70,
  };
}
