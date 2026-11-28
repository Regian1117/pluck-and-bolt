export const TOTAL_ROUTE_METERS = 750;
export const PIXELS_PER_METER = 16;
import { buildStage1Farmyard } from './stage1Farmyard.js';
import { buildStage2HarvestBarn } from './stage2HarvestBarn.js';
import { buildStage3CiderCellar } from './stage3CiderCellar.js';
import { buildStage4SpicePantry } from './stage4SpicePantry.js';
import { buildStage5RoastingKitchen } from './stage5RoastingKitchen.js';

export function createRouteProgression(rng) {
  return {
    stages: [buildStage1Farmyard(rng), buildStage2HarvestBarn(rng), buildStage3CiderCellar(rng), buildStage4SpicePantry(rng), buildStage5RoastingKitchen(rng)],
    currentStageIndex: 0, maxDistancePx: 0, completedStages: new Set(), totalLengthPx: TOTAL_ROUTE_METERS * PIXELS_PER_METER,
  };
}

export function updateRouteProgression(route, turkeyX) {
  route.maxDistancePx = Math.max(route.maxDistancePx, turkeyX);
  const meters = Math.min(TOTAL_ROUTE_METERS, Math.floor(route.maxDistancePx / PIXELS_PER_METER));
  const stage = route.stages[route.currentStageIndex];
  const stageProgress = Math.max(0, Math.min(1, (turkeyX - stage.startX) / (stage.endX - stage.startX)));
  let reachedStageExit = false; let reachedFreedomGate = false;

  if (route.currentStageIndex < 4 && turkeyX >= stage.endX - 40) { route.completedStages.add(stage.id); reachedStageExit = true; }
  else if (route.currentStageIndex === 4 && turkeyX >= (stage.freedomGateX || stage.endX - 80)) { route.completedStages.add(stage.id); reachedFreedomGate = true; }

  return { meters, stage, stageIndex: route.currentStageIndex, stageProgress, reachedStageExit, reachedFreedomGate };
}

export function advanceToNextStage(route) {
  if (route.currentStageIndex < route.stages.length - 1) route.currentStageIndex += 1;
  return route.stages[route.currentStageIndex];
}
