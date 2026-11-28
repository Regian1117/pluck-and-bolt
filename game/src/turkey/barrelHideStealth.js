export function updateBarrelHideStealth(turkey, input, covers, stats, dt) {
  const t = turkey;
  if (t.hideCooldown > 0) {
    t.hideCooldown = Math.max(0, t.hideCooldown - dt);
  }
  let entered = false;
  let exited = false;

  if (t.hidingIn) {
    t.hideTimer -= dt;
    const movedOut = Math.abs(input.moveX) > 0.65 || Math.abs(input.moveY) > 0.65;
    const expiredGrace = movedOut && t.hideTimer < stats.hideDuration - 0.35;
    if (input.hidePressed || input.jumpPressed || t.hideTimer <= 0 || expiredGrace) {
      t.hidingIn.occupied = false;
      t.hidingIn = null;
      t.hideTimer = 0;
      t.hideCooldown = 0.65;
      t.squashX = 0.88;
      t.squashY = 1.18;
      exited = true;
    }
    return { entered, exited, hiding: Boolean(t.hidingIn), hideableNearby: null };
  }

  let nearest = null;
  let bestDist = 66;
  for (const obj of covers) {
    if (!obj.hideable || obj.broken) continue;
    const d = Math.hypot(obj.x - t.x, obj.y - t.y);
    if (d < bestDist) {
      bestDist = d;
      nearest = obj;
    }
  }

  if (input.hidePressed && nearest && t.hideCooldown <= 0 && t.z < 20) {
    t.hidingIn = nearest;
    t.x = nearest.x;
    t.y = nearest.y;
    t.hideTimer = stats.hideDuration;
    nearest.occupied = true;
    entered = true;
  }

  return {
    entered,
    exited,
    hiding: Boolean(t.hidingIn),
    hideableNearby: nearest,
  };
}
