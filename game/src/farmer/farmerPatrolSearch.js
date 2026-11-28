export function createFarmerState(startX = 40, startY = 420) {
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

export function updateFarmerPatrolSearch(f, t, rng, dt) {
  if (f.stunTimer > 0 || f.lungeState !== 'IDLE') return;

  if (f.mode === 'SEARCH') {
    const dx = f.lastKnownX - f.x;
    const dy = f.lastKnownY - f.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 28) {
      f.vx = (dx / dist) * 165;
      f.vy = (dy / dist) * 165;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.facing = f.vx >= 0 ? 1 : -1;
      f.lanternAngle = Math.atan2(f.vy, f.vx);
    } else {
      f.vx = 0;
      f.vy = 0;
      f.lanternAngle += f.searchSweepDir * dt * 2.1;
      if (Math.abs(f.lanternAngle) > 1.1) f.searchSweepDir *= -1;
      if (f.alertLevel <= 0.05) f.mode = 'PATROL';
    }
  } else {
    const dx = Math.max(f.x, t.x - 240) - f.x;
    const dy = (420 + Math.sin((f.x + rng.next() * 4) * 0.004) * 95) - f.y;
    const spd = dx > 120 ? 185 : 132;
    const len = Math.max(1, Math.hypot(dx, dy));
    f.vx = (dx / len) * spd;
    f.vy = (dy / len) * spd * 0.65;
    f.x += f.vx * dt;
    f.y = Math.max(280, Math.min(555, f.y + f.vy * dt));
    f.facing = f.vx >= 0 ? 1 : -1;
    f.lanternAngle = Math.atan2(f.vy, Math.max(20, f.vx));
  }
  f.stridePhase += Math.hypot(f.vx, f.vy) * dt * 0.03;
}
