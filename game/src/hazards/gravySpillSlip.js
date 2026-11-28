export function createGravySpill(x, y, radius = 48) {
  return {
    type: 'gravy',
    x,
    y,
    radius,
    farmerTrippedCooldown: 0,
  };
}

export function updateGravySpills(spills, turkey, farmer, perks = {}, dt = 1 / 60) {
  let turkeySlipped = false;
  let farmerTripped = false;

  for (const s of spills) {
    if (s.farmerTrippedCooldown > 0) {
      s.farmerTrippedCooldown = Math.max(0, s.farmerTrippedCooldown - dt);
    }

    if (!turkey.hidingIn && turkey.z < 8) {
      const td = Math.hypot(turkey.x - s.x, turkey.y - s.y);
      if (td < s.radius * 0.85) {
        if (turkey.slipTimer <= 0) turkeySlipped = true;
        turkey.slipTimer = perks.gravySlide ? 0.55 : 0.45;
      }
    }

    if (farmer.stunTimer <= 0 && s.farmerTrippedCooldown <= 0) {
      const fd = Math.hypot(farmer.x - s.x, farmer.y - s.y);
      if (fd < s.radius * 0.82 && (farmer.mode === 'CHASE' || farmer.lungeState === 'LUNGE')) {
        farmer.stunTimer = 1.85;
        farmer.lungeState = 'IDLE';
        s.farmerTrippedCooldown = 4.5;
        farmerTripped = true;
      }
    }
  }

  return { turkeySlipped, farmerTripped };
}
