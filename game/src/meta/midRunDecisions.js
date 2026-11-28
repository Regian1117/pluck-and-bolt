export const DECISION_POOL = Object.freeze([
  { id: 'barrel_vs_oven', prompt: 'JED IS CLOSING IN!', option1: { label: 'BARREL (+3s)', effect: 'safe_hide', points: 250 }, option2: { label: 'VAULT +800', effect: 'vault_boost', points: 800 } },
  { id: 'grain_vs_gravy', prompt: 'FORK IN THE BARN!', option1: { label: 'SNACK CORN (+40 Stamina)', effect: 'stamina_boost', points: 300 }, option2: { label: 'KICK GRAVY POT (+650 PRANK)', effect: 'speed_prank', points: 650 } },
  { id: 'shelf_vs_pepper', prompt: 'PANTRY AMBUSH AHEAD!', option1: { label: 'DUCK BEHIND SACKS (+350 SAFE)', effect: 'invuln_short', points: 350 }, option2: { label: 'TOSS PEPPER (+900 DAREDEVIL)', effect: 'vault_boost', points: 900 } },
]);
export function createDecisionManager() {
  return { activeDecision: null, timer: 0, triggeredStages: new Set(), lastChosenLabel: '' };
}
export function updateMidRunDecisions(manager, stageIndex, progressRatio, input, turkey, _scoreLedger, rng, dt) {
  const mgr = manager, t = turkey;
  if (mgr.activeDecision) {
    mgr.timer -= dt;
    const chosen = input.choice1Pressed ? mgr.activeDecision.option1 : input.choice2Pressed ? mgr.activeDecision.option2 : null;
    if (chosen) {
      if (chosen.effect === 'safe_hide') t.invulnTimer = Math.max(t.invulnTimer, 3.0);
      else if (chosen.effect === 'invuln_short') t.invulnTimer = Math.max(t.invulnTimer, 2.2);
      else if (chosen.effect === 'stamina_boost') t.stamina = Math.min(100, t.stamina + 40);
      else if (chosen.effect === 'speed_prank') t.speedBoostTimer = 2.6;
      else if (chosen.effect === 'vault_boost') { t.vz = Math.max(t.vz, 310); t.grounded = false; t.vaultTimer = 0.85; }
      mgr.lastChosenLabel = chosen.label; mgr.activeDecision = null; return { resolved: chosen };
    }
    if (mgr.timer <= 0) mgr.activeDecision = null; return { resolved: null };
  }
  if (progressRatio > 0.56 && progressRatio < 0.72 && !mgr.triggeredStages.has(stageIndex)) {
    mgr.triggeredStages.add(stageIndex); mgr.activeDecision = DECISION_POOL[stageIndex % DECISION_POOL.length] || rng.pick(DECISION_POOL); mgr.timer = 6.5;
  }
  return { resolved: null };
}
