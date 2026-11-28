export function createFarmerState(startX = 40, startY = 420) {
  return {
    x: startX, y: startY, vx: 0, vy: 0, facing: 1, mode: 'PATROL',
    lungeState: 'IDLE', lungeTimer: 0, lungeDirX: 1, lungeDirY: 0, lungeCooldown: 0,
    stunTimer: 0, chaseBoostTimer: 0, alertLevel: 0, lanternAngle: 0, searchSweepDir: 1,
    lastKnownX: startX + 180, lastKnownY: startY, lureTarget: null, stridePhase: 0, spottedRecently: false,
  };
}

export function updateFarmerPatrolSearch(farmer, turkey, rng, dt) {
  if (farmer.stunTimer > 0 || farmer.lungeState !== 'IDLE') return;
  if (farmer.mode === 'SEARCH') {
    const dx = farmer.lastKnownX - farmer.x; const dy = farmer.lastKnownY - farmer.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 28) {
      farmer.vx = (dx / dist) * 165; farmer.vy = (dy / dist) * 165;
      farmer.x += farmer.vx * dt; farmer.y += farmer.vy * dt;
      farmer.facing = farmer.vx >= 0 ? 1 : -1; farmer.lanternAngle = Math.atan2(farmer.vy, farmer.vx);
    } else {
      farmer.vx = 0; farmer.vy = 0;
      farmer.lanternAngle += farmer.searchSweepDir * dt * 2.1;
      if (Math.abs(farmer.lanternAngle) > 1.1) farmer.searchSweepDir *= -1;
      if (farmer.alertLevel <= 0.05) farmer.mode = 'PATROL';
    }
  } else {
    const dx = Math.max(farmer.x, turkey.x - 240) - farmer.x;
    const dy = (420 + Math.sin((farmer.x + rng.next() * 4) * 0.004) * 95) - farmer.y;
    const speed = dx > 120 ? 185 : 132;
    const len = Math.max(1, Math.hypot(dx, dy));
    farmer.vx = (dx / len) * speed; farmer.vy = (dy / len) * speed * 0.65;
    farmer.x += farmer.vx * dt;
    farmer.y = Math.max(330, Math.min(555, farmer.y + farmer.vy * dt));
    farmer.facing = farmer.vx >= 0 ? 1 : -1;
    farmer.lanternAngle = Math.atan2(farmer.vy, Math.max(20, farmer.vx));
  }
  farmer.stridePhase += Math.hypot(farmer.vx, farmer.vy) * dt * 0.03;
}
