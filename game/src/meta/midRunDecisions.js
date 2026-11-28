export const DECISION_POOL = Object.freeze([
  {
    id: 'barrel_vs_oven',
    prompt: 'JED IS CLOSING IN!',
    option1: { label: 'HIDE IN BARREL (+3s safe)', effect: 'safe_hide', points: 250 },
    option2: { label: 'VAULT OVER OVEN (+800 STYLE)', effect: 'vault_boost', points: 800 },
  },
  {
    id: 'grain_vs_gravy',
    prompt: 'FORK IN THE BARN!',
    option1: { label: 'SNACK CORN (+40 Stamina)', effect: 'stamina_boost', points: 300 },
    option2: { label: 'KICK GRAVY POT (+650 PRANK)', effect: 'speed_prank', points: 650 },
  },
  {
    id: 'shelf_vs_pepper',
    prompt: 'PANTRY AMBUSH AHEAD!',
    option1: { label: 'DUCK BEHIND SACKS (+350 SAFE)', effect: 'invuln_short', points: 350 },
    option2: { label: 'TOSS PEPPER (+900 DAREDEVIL)', effect: 'vault_boost', points: 900 },
  },
]);

export function createDecisionManager() {
  return {
    activeDecision: null,
    timer: 0,
    triggeredStages: new Set(),
    lastChosenLabel: '',
  };
}

export function updateMidRunDecisions(manager, stageIndex, progressRatio, input, turkey, scoreLedger, rng, dt) {
  if (manager.activeDecision) {
    manager.timer -= dt;
    let chosen = null;
    if (input.choice1Pressed) chosen = manager.activeDecision.option1;
    else if (input.choice2Pressed) chosen = manager.activeDecision.option2;

    if (chosen) {
      if (chosen.effect === 'safe_hide') turkey.invulnTimer = Math.max(turkey.invulnTimer, 3.0);
      else if (chosen.effect === 'invuln_short') turkey.invulnTimer = Math.max(turkey.invulnTimer, 2.2);
      else if (chosen.effect === 'stamina_boost') turkey.stamina = Math.min(100, turkey.stamina + 40);
      else if (chosen.effect === 'speed_prank') turkey.speedBoostTimer = 2.6;
      else if (chosen.effect === 'vault_boost') {
        turkey.vz = Math.max(turkey.vz, 310);
        turkey.grounded = false;
        turkey.speedBoostTimer = 2.2;
      }
      if (scoreLedger) scoreLedger.bonuses += chosen.points;
      manager.lastChosenLabel = chosen.label;
      manager.activeDecision = null;
      manager.timer = 0;
      return { resolved: chosen };
    }

    if (manager.timer <= 0) manager.activeDecision = null;
    return { resolved: null };
  }

  if (progressRatio > 0.56 && !manager.triggeredStages.has(stageIndex)) {
    manager.triggeredStages.add(stageIndex);
    manager.activeDecision = rng.pick(DECISION_POOL);
    manager.timer = 5.5;
  }

  return { resolved: null };
}
