export function updateFeatherDecoyThrow(turkey, input, decoys, stats, perks, dt) {
  const t = turkey;
  if (t.decoyCooldown > 0) {
    t.decoyCooldown = Math.max(0, t.decoyCooldown - dt);
  }
  let thrown = false;
  if (input.throwPressed && t.decoyCooldown <= 0 && !t.hidingIn) {
    const dx = input.aimX - t.x;
    const dy = input.aimY - t.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const throwDist = Math.min(280, Math.max(85, dist));
    decoys.push({
      x: t.x,
      y: t.y,
      z: 18,
      startX: t.x,
      startY: t.y,
      targetX: t.x + (dx / dist) * throwDist,
      targetY: Math.max(285, Math.min(555, t.y + (dy / dist) * throwDist)),
      flightTimer: 0,
      travelTime: 0.34,
      landed: false,
      ttl: perks.pepperCloudDecoy ? 5.2 : 4.2,
      pepperCloud: Boolean(perks.pepperCloudDecoy),
      spin: 0,
      luredFarmer: false,
    });
    t.decoyCooldown = stats.decoyCooldown;
    t.facing = dx >= 0 ? 1 : -1;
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
