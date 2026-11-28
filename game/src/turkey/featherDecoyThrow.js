export function updateFeatherDecoyThrow(turkey, input, decoys, stats, perks, dt) {
  if (turkey.decoyCooldown > 0) turkey.decoyCooldown = Math.max(0, turkey.decoyCooldown - dt);

  let thrown = false;
  if (input.throwPressed && turkey.decoyCooldown <= 0 && !turkey.hidingIn) {
    const dx = input.aimX - turkey.x;
    const dy = input.aimY - turkey.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const throwDist = Math.min(280, Math.max(85, dist));
    const travelTime = 0.34;

    decoys.push({
      x: turkey.x,
      y: turkey.y,
      z: 18,
      startX: turkey.x,
      startY: turkey.y,
      targetX: turkey.x + (dx / dist) * throwDist,
      targetY: Math.max(180, Math.min(545, turkey.y + (dy / dist) * throwDist)),
      flightTimer: 0,
      travelTime,
      landed: false,
      ttl: perks.pepperCloudDecoy ? 5.2 : 4.2,
      pepperCloud: Boolean(perks.pepperCloudDecoy),
      spin: 0,
      luredFarmer: false,
    });

    turkey.decoyCooldown = stats.decoyCooldown;
    turkey.facing = dx >= 0 ? 1 : -1;
    thrown = true;
  }

  const cloudsSpawned = [];
  for (let i = decoys.length - 1; i >= 0; i -= 1) {
    const d = decoys[i];
    d.spin += dt * 11;
    if (!d.landed) {
      d.flightTimer += dt;
      const p = Math.min(1, d.flightTimer / d.travelTime);
      d.x = d.startX + (d.targetX - d.startX) * p;
      d.y = d.startY + (d.targetY - d.startY) * p;
      d.z = Math.sin(p * Math.PI) * 58;
      if (p >= 1) {
        d.landed = true;
        d.z = 0;
        if (d.pepperCloud) {
          cloudsSpawned.push({ x: d.x, y: d.y, radius: 74, ttl: 2.8, type: 'pepper' });
        }
      }
    } else {
      d.ttl -= dt;
      if (d.ttl <= 0) decoys.splice(i, 1);
    }
  }

  return { thrown, cloudsSpawned };
}
