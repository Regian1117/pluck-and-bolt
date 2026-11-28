export function updateFlutterJumpVault(turkey, input, stats, tuning, dt) {
  const GRAVITY = 1120;
  let jumpedNow = false;

  if (turkey.hidingIn) {
    turkey.z = 0;
    turkey.vz = 0;
    turkey.grounded = true;
    turkey.fluttering = false;
    return { jumpedNow: false, landedNow: false };
  }

  if (input.jumpPressed) turkey.jumpBufferTimer = tuning.jumpBufferSec;
  else turkey.jumpBufferTimer = Math.max(0, turkey.jumpBufferTimer - dt);

  if (turkey.grounded) turkey.coyoteTimer = tuning.coyoteTimeSec;
  else turkey.coyoteTimer = Math.max(0, turkey.coyoteTimer - dt);

  if (turkey.jumpBufferTimer > 0 && turkey.coyoteTimer > 0) {
    turkey.vz = stats.jumpVelocity;
    turkey.grounded = false;
    turkey.coyoteTimer = 0;
    turkey.jumpBufferTimer = 0;
    turkey.squashX = 0.84;
    turkey.squashY = 1.22;
    jumpedNow = true;
  } else if (input.jumpPressed && !turkey.grounded && turkey.airFlapsUsed < turkey.maxAirFlaps) {
    turkey.vz = Math.max(turkey.vz, stats.jumpVelocity * 0.72);
    turkey.airFlapsUsed += 1;
    turkey.squashX = 0.88;
    turkey.squashY = 1.18;
    jumpedNow = true;
  }

  turkey.fluttering = !turkey.grounded && input.jumpHeld && turkey.vz < 45;
  const grav = turkey.fluttering ? GRAVITY * stats.flutterGravityMult : GRAVITY;
  turkey.vz -= grav * dt;
  turkey.z += turkey.vz * dt;

  let landedNow = false;
  if (turkey.z <= 0) {
    if (!turkey.grounded && turkey.vz < -120) {
      turkey.squashX = 1.22;
      turkey.squashY = 0.80;
      landedNow = true;
    }
    turkey.z = 0;
    turkey.vz = 0;
    turkey.grounded = true;
    turkey.fluttering = false;
    turkey.airFlapsUsed = 0;
  }

  return { jumpedNow, landedNow };
}

export function triggerVaultBoost(turkey, boostVelocity = 290) {
  turkey.vz = Math.max(turkey.vz, boostVelocity);
  turkey.grounded = false;
  turkey.vaultTimer = 0.75;
  turkey.squashX = 0.85;
  turkey.squashY = 1.20;
}
