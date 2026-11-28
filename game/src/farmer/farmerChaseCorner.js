export function updateFarmerChaseCorner(f, t, stageSpeedBonus = 0, crisisMod = {}, dt = 1 / 60) {
  if (f.stunTimer > 0) {
    f.stunTimer = Math.max(0, f.stunTimer - dt);
    f.vx *= 0.82;
    f.vy *= 0.82;
    return;
  }

  if (f.lungeState !== 'IDLE') return;

  if (f.lureTarget) {
    const dx = f.lureTarget.x - f.x;
    const dy = f.lureTarget.y - f.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 18) {
      const lureSpeed = 215;
      f.vx = (dx / dist) * lureSpeed;
      f.vy = (dy / dist) * lureSpeed;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.facing = f.vx >= 0 ? 1 : -1;
      f.lanternAngle = Math.atan2(f.vy, f.vx);
      f.stridePhase += lureSpeed * dt * 0.032;
    } else {
      f.vx = 0;
      f.vy = 0;
    }
    return;
  }

  if (f.mode !== 'CHASE') return;

  const leadX = t.x + t.vx * 0.28 + 18;
  const leadY = t.y + t.vy * 0.24;
  const dx = leadX - f.x;
  const dy = leadY - f.y;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const rubberBand = dist > 380 ? 35 : 0;
  const chaseSpeed = (224 + stageSpeedBonus + rubberBand) * (crisisMod.farmerSpeedMult || 1);

  const steerBlend = Math.min(1, dt * 8);
  f.vx += ((dx / dist) * chaseSpeed - f.vx) * steerBlend;
  f.vy += ((dy / dist) * chaseSpeed - f.vy) * steerBlend;
  f.x += f.vx * dt;
  f.y = Math.max(280, Math.min(560, f.y + f.vy * dt));
  f.facing = f.vx >= 0 ? 1 : -1;
  f.lanternAngle = Math.atan2(t.y - f.y, t.x - f.x);
  f.stridePhase += Math.hypot(f.vx, f.vy) * dt * 0.034;
}
