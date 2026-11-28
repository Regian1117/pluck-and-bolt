export function updateFarmerLungeTrap(farmer, turkey, tuning, dt) {
  const f = farmer; const t = turkey;
  if (f.lungeCooldown > 0) f.lungeCooldown = Math.max(0, f.lungeCooldown - dt);
  if (f.stunTimer > 0) {
    f.lungeState = 'IDLE';
    f.lungeTimer = 0;
    return { hitTurkey: false, closeShave: false, lungedNow: false };
  }

  const dx = t.x - f.x;
  const dy = t.y - f.y;
  const dist = Math.hypot(dx, dy);

  if (f.lungeState === 'IDLE') {
    if (f.mode === 'CHASE' && !t.hidingIn && f.lungeCooldown <= 0 && dist < 138) {
      f.lungeState = 'WINDUP';
      f.lungeTimer = 0.42;
      const len = Math.max(1, dist);
      f.lungeDirX = dx / len;
      f.lungeDirY = dy / len;
      f.facing = f.lungeDirX >= 0 ? 1 : -1;
    }
    return { hitTurkey: false, closeShave: false, lungedNow: false };
  }

  f.lungeTimer -= dt;
  if (f.lungeState === 'WINDUP') {
    f.vx = 0;
    f.vy = 0;
    if (f.lungeTimer <= 0) {
      f.lungeState = 'LUNGE';
      f.lungeTimer = 0.24;
      return { hitTurkey: false, closeShave: false, lungedNow: true };
    }
    return { hitTurkey: false, closeShave: false, lungedNow: false };
  }

  if (f.lungeState === 'LUNGE') {
    const lungeSpeed = 435;
    f.x += f.lungeDirX * lungeSpeed * dt;
    f.y = Math.max(280, Math.min(560, f.y + f.lungeDirY * lungeSpeed * dt));
    f.stridePhase += dt * 16;

    const hitDist = Math.hypot(t.x - f.x, t.y - f.y);
    const hitTurkey = !t.hidingIn && t.z <= 28 && t.invulnTimer <= 0 && hitDist < tuning.farmerHitRadius;
    const closeShave = !hitTurkey && !t.hidingIn && hitDist < tuning.closeShaveRadius;
    if (f.lungeTimer <= 0) {
      f.lungeState = 'RECOVER';
      f.lungeTimer = 0.56;
      f.lungeCooldown = 1.45;
    }
    return { hitTurkey, closeShave, lungedNow: false };
  }

  if (f.lungeState === 'RECOVER' && f.lungeTimer <= 0) f.lungeState = 'IDLE';
  return { hitTurkey: false, closeShave: false, lungedNow: false };
}
