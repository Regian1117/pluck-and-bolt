export function createFloatingCallouts() {
  return [];
}

export function spawnComicCallout(pool, text, x, y, tone = 'butter') {
  pool.push({
    text,
    x,
    y,
    vy: -42,
    ttl: 1.15,
    maxTtl: 1.15,
    tone,
  });
  if (pool.length > 18) pool.shift();
}

export function updateFloatingCallouts(pool, dt) {
  for (let i = pool.length - 1; i >= 0; i -= 1) {
    const c = pool[i];
    c.y += c.vy * dt;
    c.vy *= Math.pow(0.25, dt);
    c.ttl -= dt;
    if (c.ttl <= 0) pool.splice(i, 1);
  }
}
