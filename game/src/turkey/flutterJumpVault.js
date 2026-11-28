export function updateFlutterJumpVault(turkey, input, stats, tuning, dt) {
  const t = turkey;
  const GRAVITY = 1120;
  let jumpedNow = false;
  if (t.hidingIn) {
    t.z = 0;
    t.vz = 0;
    t.grounded = true;
    t.fluttering = false;
    return { jumpedNow: false, landedNow: false };
  }

  t.jumpBufferTimer = input.jumpPressed ? tuning.jumpBufferSec : Math.max(0, t.jumpBufferTimer - dt);
  t.coyoteTimer = t.grounded ? tuning.coyoteTimeSec : Math.max(0, t.coyoteTimer - dt);

  if (t.jumpBufferTimer > 0 && t.coyoteTimer > 0) {
    t.vz = stats.jumpVelocity;
    t.grounded = false;
    t.coyoteTimer = 0;
    t.jumpBufferTimer = 0;
    t.squashX = 0.84;
    t.squashY = 1.22;
    jumpedNow = true;
  } else if (input.jumpPressed && !t.grounded && t.airFlapsUsed < t.maxAirFlaps) {
    t.vz = Math.max(t.vz, stats.jumpVelocity * 0.72);
    t.airFlapsUsed += 1;
    t.squashX = 0.88;
    t.squashY = 1.18;
    jumpedNow = true;
  }

  t.fluttering = !t.grounded && input.jumpHeld && t.vz < 45;
  const activeGravity = t.fluttering ? GRAVITY * stats.flutterGravityMult : GRAVITY;
  t.vz -= activeGravity * dt;
  t.z += t.vz * dt;

  let landedNow = false;
  if (t.z <= 0) {
    if (!t.grounded && t.vz < -120) {
      t.squashX = 1.22;
      t.squashY = 0.80;
      landedNow = true;
    }
    t.z = 0;
    t.vz = 0;
    t.grounded = true;
    t.fluttering = false;
    t.airFlapsUsed = 0;
  }
  return { jumpedNow, landedNow };
}

export function triggerVaultBoost(turkey, boostVelocity = 290) {
  const t = turkey;
  t.vz = Math.max(t.vz, boostVelocity);
  t.grounded = false;
  t.vaultTimer = 0.75;
  t.squashX = 0.85;
  t.squashY = 1.20;
}
