export function updateFarmerChaseCorner(f, t, stageSpeedBonus = 0, crisisMod = {}, dt = 1 / 60) {
  if (f.stunTimer > 0) {
    f.stunTimer = Math.max(0, f.stunTimer - dt);
    f.vx *= 0.82; f.vy *= 0.82; return;
  }
  if (f.lungeState !== 'IDLE') return;

  if (f.lureTarget) {
    const dx = f.lureTarget.x - f.x; const dy = f.lureTarget.y - f.y; const dist = Math.hypot(dx, dy);
    if (dist > 18) {
      f.vx = (dx / dist) * 215; f.vy = (dy / dist) * 215;
      f.x += f.vx * dt; f.y += f.vy * dt;
      f.facing = f.vx >= 0 ? 1 : -1; f.lanternAngle = Math.atan2(f.vy, f.vx); f.stridePhase += 215 * dt * 0.032;
    } else { f.vx = 0; f.vy = 0; }
    return;
  }

  if (f.mode !== 'CHASE') return;
  const dx = t.x + t.vx * 0.28 + 18 - f.x;
  const dy = t.y + t.vy * 0.24 - f.y;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const spd = (224 + stageSpeedBonus + (dist > 380 ? 35 : 0)) * (crisisMod.farmerSpeedMult || 1);

  f.vx += ((dx / dist) * spd - f.vx) * Math.min(1, dt * 8);
  f.vy += ((dy / dist) * spd - f.vy) * Math.min(1, dt * 8);
  f.x += f.vx * dt; f.y = Math.max(280, Math.min(560, f.y + f.vy * dt));
  f.facing = f.vx >= 0 ? 1 : -1;
  f.lanternAngle = Math.atan2(t.y - f.y, t.x - f.x);
  f.stridePhase += Math.hypot(f.vx, f.vy) * dt * 0.034;
}
