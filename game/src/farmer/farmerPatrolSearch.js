export function createFarmerState(startX = 40, startY = 360) {
  return {
    x: startX,
    y: startY,
    vx: 0,
    vy: 0,
    facing: 1,
    mode: 'PATROL',
    lungeState: 'IDLE',
    lungeTimer: 0,
    lungeDirX: 1,
    lungeDirY: 0,
    lungeCooldown: 0,
    stunTimer: 0,
    alertLevel: 0,
    lanternAngle: 0,
    searchSweepDir: 1,
    lastKnownX: startX + 180,
    lastKnownY: startY,
    lureTarget: null,
    stridePhase: 0,
    spottedRecently: false,
  };
}

export function updateFarmerPatrolSearch(farmer, turkey, rng, dt) {
  if (farmer.stunTimer > 0 || farmer.lungeState !== 'IDLE') return;

  if (farmer.mode === 'SEARCH') {
    const dx = farmer.lastKnownX - farmer.x;
    const dy = farmer.lastKnownY - farmer.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 28) {
      const spd = 165;
      farmer.vx = (dx / dist) * spd;
      farmer.vy = (dy / dist) * spd;
      farmer.x += farmer.vx * dt;
      farmer.y += farmer.vy * dt;
      farmer.facing = farmer.vx >= 0 ? 1 : -1;
      farmer.lanternAngle = Math.atan2(farmer.vy, farmer.vx);
    } else {
      farmer.vx = 0;
      farmer.vy = 0;
      farmer.lanternAngle += farmer.searchSweepDir * dt * 2.1;
      if (Math.abs(farmer.lanternAngle) > 1.1) farmer.searchSweepDir *= -1;
      if (farmer.alertLevel <= 0.05) farmer.mode = 'PATROL';
    }
  } else {
    const targetX = Math.max(farmer.x, turkey.x - 240);
    const dx = targetX - farmer.x;
    const desiredY = 360 + Math.sin((farmer.x + rng.next() * 4) * 0.004) * 105;
    const dy = desiredY - farmer.y;
    const spd = dx > 120 ? 185 : 132;
    const len = Math.max(1, Math.hypot(dx, dy));
    farmer.vx = (dx / len) * spd;
    farmer.vy = (dy / len) * spd * 0.65;
    farmer.x += farmer.vx * dt;
    farmer.y = Math.max(185, Math.min(545, farmer.y + farmer.vy * dt));
    farmer.facing = farmer.vx >= 0 ? 1 : -1;
    farmer.lanternAngle = Math.atan2(farmer.vy, Math.max(20, farmer.vx));
  }

  farmer.stridePhase += Math.hypot(farmer.vx, farmer.vy) * dt * 0.03;
}
