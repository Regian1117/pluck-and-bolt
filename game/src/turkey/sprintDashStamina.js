export function updateSprintDashStamina(turkey, input, stats, dt) {
  const t = turkey;
  if (t.exhaustedTimer > 0) t.exhaustedTimer = Math.max(0, t.exhaustedTimer - dt);
  const moving = Math.hypot(input.moveX, input.moveY) > 0.1;
  const canSprint = !t.hidingIn && t.exhaustedTimer <= 0 && t.stamina > 2 && moving;

  if (input.sprint && canSprint) {
    t.sprinting = true; t.stamina = Math.max(0, t.stamina - stats.staminaDrain * dt); t.noiseRadius = 215;
    if (t.stamina <= 0.1) { t.sprinting = false; t.exhaustedTimer = 1.15; }
  } else {
    t.sprinting = false;
    t.stamina = Math.min(stats.maxStamina, t.stamina + (t.hidingIn ? stats.staminaRegen * 1.45 : stats.staminaRegen) * dt);
    t.noiseRadius = moving ? 75 : 22;
  }
  return { staminaRatio: t.stamina / Math.max(1, stats.maxStamina), exhausted: t.exhaustedTimer > 0 };
}
