export function updateFarmerChaseCorner(farmer, turkey, stageSpeedBonus = 0, crisisMod = {}, dt = 1 / 60) {
  if (farmer.stunTimer > 0) {
    farmer.stunTimer = Math.max(0, farmer.stunTimer - dt);
    farmer.vx *= 0.82;
    farmer.vy *= 0.82;
    return;
  }

  if (farmer.lungeState !== 'IDLE') return;

  if (farmer.lureTarget) {
    const dx = farmer.lureTarget.x - farmer.x;
    const dy = farmer.lureTarget.y - farmer.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 18) {
      const spd = 215;
      farmer.vx = (dx / dist) * spd;
      farmer.vy = (dy / dist) * spd;
      farmer.x += farmer.vx * dt;
      farmer.y += farmer.vy * dt;
      farmer.facing = farmer.vx >= 0 ? 1 : -1;
      farmer.lanternAngle = Math.atan2(farmer.vy, farmer.vx);
      farmer.stridePhase += spd * dt * 0.032;
    } else {
      farmer.vx = 0;
      farmer.vy = 0;
    }
    return;
  }

  if (farmer.mode !== 'CHASE') return;

  const leadX = turkey.x + turkey.vx * 0.28 + 18;
  const leadY = turkey.y + turkey.vy * 0.24;
  const dx = leadX - farmer.x;
  const dy = leadY - farmer.y;
  const dist = Math.max(1, Math.hypot(dx, dy));

  const rubberBand = dist > 380 ? 35 : 0;
  const chaseSpeed = (224 + stageSpeedBonus + rubberBand) * (crisisMod.farmerSpeedMult || 1);

  farmer.vx += ((dx / dist) * chaseSpeed - farmer.vx) * Math.min(1, dt * 8);
  farmer.vy += ((dy / dist) * chaseSpeed - farmer.vy) * Math.min(1, dt * 8);

  farmer.x += farmer.vx * dt;
  farmer.y = Math.max(178, Math.min(552, farmer.y + farmer.vy * dt));
  farmer.facing = farmer.vx >= 0 ? 1 : -1;
  farmer.lanternAngle = Math.atan2(turkey.y - farmer.y, turkey.x - farmer.x);
  farmer.stridePhase += Math.hypot(farmer.vx, farmer.vy) * dt * 0.034;
}
