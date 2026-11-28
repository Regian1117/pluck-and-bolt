import { createCoverObject } from '../hazards/hayBaleCover.js';
import { createPantryJarSpawner } from '../hazards/fallingPantryJars.js';
export function buildStage3SpicePantry(rng) {
  const startX = 4800;
  const endX = 7200;
  const covers = [];
  const jarSpawners = [];
  const ovens = [];

  for (let x = startX + 240; x < endX - 220; x += 270) {
    covers.push(createCoverObject(rng.chance(0.65) ? 'spicesack' : 'barrel', x, rng.range(210, 505), true));
  }

  for (let x = startX + 340; x < endX - 220; x += 310) {
    const spice = rng.chance(0.55) ? 'pepper' : 'flour';
    jarSpawners.push(createPantryJarSpawner(x, rng.range(220, 500), rng.range(2.9, 3.8), rng.range(0, 2.5), spice));
  }

  for (let x = startX + 780; x < endX - 300; x += 720) {
    ovens.push({ type: 'oven', x, y: rng.range(240, 470), width: 72, height: 54, phase: rng.range(0, 2.5), cycleSec: 3.3, state: 'COOL', heatRadius: 92, vaulted: false, closeShaved: false });
  }

  return {
    id: 3,
    name: 'Spice Pantry',
    subtitle: 'Tumbling pepper jars, flour-sack cover, and narrow pantry aisles',
    startX,
    endX,
    farmerSpeedBonus: 26,
    palette: { skyTop: '#8C4D3B', skyBot: '#DFB68A', ground: '#7D4E35', accent: '#B8292F' },
    covers,
    spills: [],
    ovens,
    knives: [],
    jarSpawners,
  };
}
