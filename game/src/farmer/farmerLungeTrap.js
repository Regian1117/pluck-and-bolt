export function updateFarmerLungeTrap(farmer, turkey, tuning, dt) {
  if (farmer.lungeCooldown > 0) farmer.lungeCooldown = Math.max(0, farmer.lungeCooldown - dt);

  if (farmer.stunTimer > 0) {
    farmer.lungeState = 'IDLE';
    farmer.lungeTimer = 0;
    return { hitTurkey: false, closeShave: false, lungedNow: false };
  }

  const dx = turkey.x - farmer.x;
  const dy = turkey.y - farmer.y;
  const dist = Math.hypot(dx, dy);

  if (farmer.lungeState === 'IDLE') {
    if (farmer.mode === 'CHASE' && !turkey.hidingIn && farmer.lungeCooldown <= 0 && dist < 138) {
      farmer.lungeState = 'WINDUP';
      farmer.lungeTimer = 0.42;
      const len = Math.max(1, dist);
      farmer.lungeDirX = dx / len;
      farmer.lungeDirY = dy / len;
      farmer.facing = farmer.lungeDirX >= 0 ? 1 : -1;
    }
    return { hitTurkey: false, closeShave: false, lungedNow: false };
  }

  farmer.lungeTimer -= dt;
  if (farmer.lungeState === 'WINDUP') {
    farmer.vx = 0;
    farmer.vy = 0;
    if (farmer.lungeTimer <= 0) {
      farmer.lungeState = 'LUNGE';
      farmer.lungeTimer = 0.24;
      return { hitTurkey: false, closeShave: false, lungedNow: true };
    }
    return { hitTurkey: false, closeShave: false, lungedNow: false };
  }

  if (farmer.lungeState === 'LUNGE') {
    const lungeSpeed = 435;
    farmer.x += farmer.lungeDirX * lungeSpeed * dt;
    farmer.y = Math.max(175, Math.min(555, farmer.y + farmer.lungeDirY * lungeSpeed * dt));
    farmer.stridePhase += dt * 16;

    const hitDist = Math.hypot(turkey.x - farmer.x, turkey.y - farmer.y);
    const airborneSafe = turkey.z > 28;
    const hitTurkey = !turkey.hidingIn && !airborneSafe && turkey.invulnTimer <= 0 && hitDist < tuning.farmerHitRadius;
    const closeShave = !hitTurkey && !turkey.hidingIn && hitDist < tuning.closeShaveRadius;

    if (farmer.lungeTimer <= 0) {
      farmer.lungeState = 'RECOVER';
      farmer.lungeTimer = 0.56;
      farmer.lungeCooldown = 1.45;
    }
    return { hitTurkey, closeShave, lungedNow: false };
  }

  if (farmer.lungeState === 'RECOVER' && farmer.lungeTimer <= 0) {
    farmer.lungeState = 'IDLE';
  }
  return { hitTurkey: false, closeShave: false, lungedNow: false };
}
