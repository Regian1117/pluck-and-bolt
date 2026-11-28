export function createTurkeyState(breedId, startX, startY, extraFeathers) {
  breedId = breedId ?? 'bramble'; startX = startX ?? 220; startY = startY ?? 410; extraFeathers = extraFeathers ?? 0;
  return {
    breedId, x: startX, y: startY, z: 0, vx: 0, vy: 0, vz: 0, facing: 1,
    feathers: 3 + extraFeathers, maxFeathers: 3 + extraFeathers, stamina: 100, exhaustedTimer: 0,
    sprinting: false, grounded: true, fluttering: false, coyoteTimer: 0, jumpBufferTimer: 0,
    airFlapsUsed: 0, maxAirFlaps: 1, hidingIn: null, hideTimer: 0, hideCooldown: 0, decoyCooldown: 0,
    invulnTimer: 0, slipTimer: 0, vaultTimer: 0, squashX: 1, squashY: 1, stridePhase: 0, noiseRadius: 56, speedBoostTimer: 0,
  };
}

export function updateTurkeyMovement(turkey, input, stats, modifiers = {}, dt = 1 / 60) {
  const t = turkey; const mod = modifiers;
  if (t.invulnTimer > 0) t.invulnTimer = Math.max(0, t.invulnTimer - dt);
  if (t.slipTimer > 0) t.slipTimer = Math.max(0, t.slipTimer - dt);
  if (t.vaultTimer > 0) t.vaultTimer = Math.max(0, t.vaultTimer - dt);
  if (t.speedBoostTimer > 0) t.speedBoostTimer = Math.max(0, t.speedBoostTimer - dt);

  if (t.hidingIn) {
    t.vx = 0; t.vy = 0;
    t.squashX += (1.05 - t.squashX) * Math.min(1, dt * 12);
    t.squashY += (0.88 - t.squashY) * Math.min(1, dt * 12);
    return;
  }

  let mult = t.sprinting ? stats.sprintMult : 1;
  if (t.slipTimer > 0) mult *= mod.gravySlide ? 1.25 : 0.52;
  if (t.vaultTimer > 0) mult *= 1.28;
  if (t.speedBoostTimer > 0) mult *= 1.22;

  const blend = Math.min(1, (t.grounded ? 16 : 9) * dt);
  t.vx += (input.moveX * stats.baseSpeed * mult - t.vx) * blend;
  t.vy += (input.moveY * stats.baseSpeed * 0.78 * mult - t.vy) * blend;
  if (Math.abs(input.moveX) > 0.05) t.facing = input.moveX >= 0 ? 1 : -1;

  t.x = Math.max(60, Math.min(mod.worldLength || 12000, t.x + t.vx * dt));
  t.y = Math.max(278, Math.min(560, t.y + t.vy * dt));

  const spd = Math.hypot(t.vx, t.vy);
  if (t.grounded && spd > 15) t.stridePhase += (spd / 34) * dt;
  const tx = t.grounded ? 1 + Math.min(0.14, spd / 2200) : 0.92;
  const ty = t.grounded ? 1 - Math.min(0.12, spd / 2600) : 1.1;
  t.squashX += (tx - t.squashX) * Math.min(1, dt * 14);
  t.squashY += (ty - t.squashY) * Math.min(1, dt * 14);
}
