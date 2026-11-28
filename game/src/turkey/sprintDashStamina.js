export function updateSprintDashStamina(turkey, input, stats, dt) {
  if (turkey.exhaustedTimer > 0) {
    turkey.exhaustedTimer = Math.max(0, turkey.exhaustedTimer - dt);
  }

  const moving = Math.hypot(input.moveX, input.moveY) > 0.1;
  const canSprint = !turkey.hidingIn && turkey.exhaustedTimer <= 0 && turkey.stamina > 2 && moving;

  if (input.sprint && canSprint) {
    turkey.sprinting = true;
    turkey.stamina = Math.max(0, turkey.stamina - stats.staminaDrain * dt);
    turkey.noiseRadius = 215;
    if (turkey.stamina <= 0.1) {
      turkey.sprinting = false;
      turkey.exhaustedTimer = 1.15;
    }
  } else {
    turkey.sprinting = false;
    const regenRate = turkey.hidingIn ? stats.staminaRegen * 1.45 : stats.staminaRegen;
    turkey.stamina = Math.min(stats.maxStamina, turkey.stamina + regenRate * dt);
    turkey.noiseRadius = moving ? 75 : 22;
  }

  return {
    staminaRatio: turkey.stamina / Math.max(1, stats.maxStamina),
    exhausted: turkey.exhaustedTimer > 0,
  };
}
