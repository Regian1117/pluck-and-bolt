import { createRoastingOven } from '../hazards/roastingOvenHazard.js';
import { createCarvingKnife } from '../hazards/carvingKnifeSweep.js';
export function buildStage5RoastingKitchen(rng) {
  const config = {
    id: 5,
    name: 'Roasting Kitchen',
    shortName: 'KITCHEN',
    startX: 9600,
    endX: 12000,
    parTimeSec: 12,
    farmerSpeedBonus: 36,
    coverStep: 330,
    ovenStep: 410,
    knifeStep: 430,
    spillStep: 580,
  };
  const covers = [];
  const ovens = [];
  const knives = [];
  const spills = [];

  for (let x = config.startX + 260; x < config.endX - 260; x += config.coverStep) {
    covers.push({ kind: 'barrel', x, y: rng.range(305, 525), radius: 30, hp: 99, hideable: true, occupied: false, broken: false, shakeTimer: 0 });
  }

  for (let x = config.startX + 340; x < config.endX - 260; x += config.ovenStep) {
    ovens.push(createRoastingOven(x, rng.range(325, 515), rng.range(0, 2.5), 2.9));
  }

  for (let x = config.startX + 490; x < config.endX - 240; x += config.knifeStep) {
    knives.push(createCarvingKnife(x, rng.range(320, 510), 92, 2.25, rng.range(0, 2)));
  }

  for (let x = config.startX + 600; x < config.endX - 300; x += config.spillStep) {
    spills.push({ type: 'gravy', x, y: rng.range(320, 515), radius: 52, farmerTrippedCooldown: 0 });
  }

  return {
    id: config.id,
    name: config.name,
    shortName: config.shortName,
    startX: config.startX,
    endX: config.endX,
    parTimeSec: config.parTimeSec,
    farmerSpeedBonus: config.farmerSpeedBonus,
    ambientMood: 'ember_hearth',
    covers,
    spills,
    ovens,
    knives,
    jarSpawners: [],
    freedomGateX: config.endX - 80,
  };
}
