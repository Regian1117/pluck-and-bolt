export function updateFarmerChaseCorner(farmer, turkey, stageBonus, crisisMod, dt) {
  const stageSpeedBonus = stageBonus ?? 0, crisisModifiers = crisisMod || {}; dt = dt ?? 1 / 60;
  if (farmer.chaseBoostTimer > 0) farmer.chaseBoostTimer = Math.max(0, farmer.chaseBoostTimer - dt);
  if (farmer.stunTimer > 0) {
    farmer.stunTimer = Math.max(0, farmer.stunTimer - dt);
    farmer.vx *= 0.82; farmer.vy *= 0.82;
    return;
  }
  if (farmer.lungeState !== 'IDLE') return;

  if (farmer.lureTarget) {
    const dx = farmer.lureTarget.x - farmer.x; const dy = farmer.lureTarget.y - farmer.y;
    const dist = Math.hypot(dx, dy);
    if (dist > 18) {
      const lureSpeed = 215;
      farmer.vx = (dx / dist) * lureSpeed; farmer.vy = (dy / dist) * lureSpeed;
      farmer.x += farmer.vx * dt; farmer.y += farmer.vy * dt;
      farmer.facing = farmer.vx >= 0 ? 1 : -1; farmer.lanternAngle = Math.atan2(farmer.vy, farmer.vx);
      farmer.stridePhase += lureSpeed * dt * 0.032;
    } else { farmer.vx = 0; farmer.vy = 0; }
    return;
  }

  if (farmer.mode !== 'CHASE') return;
  const dx = (turkey.x + turkey.vx * 0.28 + 18) - farmer.x;
  const dy = (turkey.y + turkey.vy * 0.24) - farmer.y;
  const dist = Math.max(1, Math.hypot(dx, dy));
  const boost = (dist > 380 ? 35 : 0) + (farmer.chaseBoostTimer > 0 ? 28 : 0);
  const chaseSpeed = (224 + stageSpeedBonus + boost) * (crisisModifiers.farmerSpeedMult || 1);
  const steerBlend = Math.min(1, dt * 8);
  farmer.vx += ((dx / dist) * chaseSpeed - farmer.vx) * steerBlend;
  farmer.vy += ((dy / dist) * chaseSpeed - farmer.vy) * steerBlend;
  farmer.x += farmer.vx * dt;
  farmer.y = Math.max(330, Math.min(560, farmer.y + farmer.vy * dt));
  farmer.facing = farmer.vx >= 0 ? 1 : -1;
  farmer.lanternAngle = Math.atan2(turkey.y - farmer.y, turkey.x - farmer.x);
  farmer.stridePhase += Math.hypot(farmer.vx, farmer.vy) * dt * 0.034;
}
