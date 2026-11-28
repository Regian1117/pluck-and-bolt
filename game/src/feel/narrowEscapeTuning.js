export const ESCAPE_TUNING = Object.freeze({
  coyoteTimeSec: 0.12,
  jumpBufferSec: 0.14,
  hurtboxRadius: 15,
  visualRadius: 24,
  farmerHitRadius: 30,
  closeShaveRadius: 68,
  hitInvulnSec: 1.55,
});

export function getShrunkHurtbox(turkey) {
  return {
    x: turkey.x,
    y: turkey.y,
    z: turkey.z,
    radius: ESCAPE_TUNING.hurtboxRadius,
  };
}

export function applyTurkeyDamage(turkey, extraInvulnSec = 0) {
  if (turkey.invulnTimer > 0 || turkey.hidingIn) return { damaged: false, caught: false };
  turkey.feathers = Math.max(0, turkey.feathers - 1);
  turkey.invulnTimer = ESCAPE_TUNING.hitInvulnSec + extraInvulnSec;
  turkey.speedBoostTimer = Math.max(turkey.speedBoostTimer, 0.85);
  return {
    damaged: true,
    caught: turkey.feathers <= 0,
    remainingFeathers: turkey.feathers,
  };
}
