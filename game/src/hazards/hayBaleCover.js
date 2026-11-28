export function createCoverObject(kind, x, y, hideable = true) {
  const sizes = {
    barrel: { radius: 28, hp: 99 },
    haybale: { radius: 34, hp: 2 },
    spicesack: { radius: 30, hp: 3 },
  };
  const cfg = sizes[kind] || sizes.haybale;
  return {
    kind,
    x,
    y,
    radius: cfg.radius,
    hp: cfg.hp,
    hideable,
    occupied: false,
    broken: false,
    shakeTimer: 0,
  };
}

export function updateHayBaleCover(covers, farmer, dt) {
  let brokeCover = false;
  for (const c of covers) {
    if (c.shakeTimer > 0) c.shakeTimer = Math.max(0, c.shakeTimer - dt);
    if (c.broken) continue;

    if (farmer.lungeState === 'LUNGE' && Math.hypot(farmer.x - c.x, farmer.y - c.y) < c.radius + 18) {
      c.hp -= 1;
      c.shakeTimer = 0.25;
      if (c.hp <= 0) {
        c.broken = true;
        c.occupied = false;
        brokeCover = true;
      }
    }
  }
  return { brokeCover };
}
