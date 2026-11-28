export function createTurkeyState(breedId = 'barnaby', startX = 220, startY = 360, extraFeathers = 0) {
  return {
    breedId,
    x: startX,
    y: startY,
    z: 0,
    vx: 0,
    vy: 0,
    vz: 0,
    facing: 1,
    feathers: 3 + extraFeathers,
    maxFeathers: 3 + extraFeathers,
    stamina: 100,
    exhaustedTimer: 0,
    sprinting: false,
    grounded: true,
    fluttering: false,
    coyoteTimer: 0,
    jumpBufferTimer: 0,
    airFlapsUsed: 0,
    maxAirFlaps: 1,
    hidingIn: null,
    hideTimer: 0,
    hideCooldown: 0,
    decoyCooldown: 0,
    invulnTimer: 0,
    slipTimer: 0,
    vaultTimer: 0,
    squashX: 1,
    squashY: 1,
    stridePhase: 0,
    noiseRadius: 0,
    speedBoostTimer: 0,
  };
}

export function updateTurkeyMovement(turkey, input, stats, modifiers = {}, dt = 1 / 60) {
  const PLAY_Y_MIN = 175;
  const PLAY_Y_MAX = 555;
  const WORLD_MIN_X = 60;
  const WORLD_MAX_X = modifiers.worldLength || 9600;

  if (turkey.invulnTimer > 0) turkey.invulnTimer = Math.max(0, turkey.invulnTimer - dt);
  if (turkey.slipTimer > 0) turkey.slipTimer = Math.max(0, turkey.slipTimer - dt);
  if (turkey.vaultTimer > 0) turkey.vaultTimer = Math.max(0, turkey.vaultTimer - dt);
  if (turkey.speedBoostTimer > 0) turkey.speedBoostTimer = Math.max(0, turkey.speedBoostTimer - dt);

  if (turkey.hidingIn) {
    turkey.vx = 0;
    turkey.vy = 0;
    turkey.squashX += (1.06 - turkey.squashX) * Math.min(1, dt * 12);
    turkey.squashY += (0.86 - turkey.squashY) * Math.min(1, dt * 12);
    return;
  }

  let speedMult = turkey.sprinting ? stats.sprintMult : 1;
  if (turkey.slipTimer > 0 && !modifiers.gravySlide) speedMult *= 0.52;
  if (turkey.slipTimer > 0 && modifiers.gravySlide) speedMult *= 1.25;
  if (turkey.vaultTimer > 0) speedMult *= 1.28;
  if (turkey.speedBoostTimer > 0) speedMult *= 1.22;

  const targetVx = input.moveX * stats.baseSpeed * speedMult;
  const targetVy = input.moveY * stats.baseSpeed * 0.78 * speedMult;
  const accel = turkey.grounded ? 16 : 9;
  const blend = Math.min(1, accel * dt);

  turkey.vx += (targetVx - turkey.vx) * blend;
  turkey.vy += (targetVy - turkey.vy) * blend;

  if (Math.abs(input.moveX) > 0.05) turkey.facing = input.moveX >= 0 ? 1 : -1;

  turkey.x = Math.max(WORLD_MIN_X, Math.min(WORLD_MAX_X, turkey.x + turkey.vx * dt));
  turkey.y = Math.max(PLAY_Y_MIN, Math.min(PLAY_Y_MAX, turkey.y + turkey.vy * dt));

  const speedMag = Math.hypot(turkey.vx, turkey.vy);
  if (turkey.grounded && speedMag > 15) {
    turkey.stridePhase += (speedMag / 34) * dt;
  }
  const targetSquashX = turkey.grounded ? 1 + Math.min(0.14, speedMag / 2200) : 0.92;
  const targetSquashY = turkey.grounded ? 1 - Math.min(0.12, speedMag / 2600) : 1.1;
  turkey.squashX += (targetSquashX - turkey.squashX) * Math.min(1, dt * 14);
  turkey.squashY += (targetSquashY - turkey.squashY) * Math.min(1, dt * 14);
}
