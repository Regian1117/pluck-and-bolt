export function updateBarrelHideStealth(turkey, input, coverObjects, stats, dt) {
  if (turkey.hideCooldown > 0) turkey.hideCooldown = Math.max(0, turkey.hideCooldown - dt);

  let entered = false;
  let exited = false;

  if (turkey.hidingIn) {
    turkey.hideTimer -= dt;
    const movedOut = Math.abs(input.moveX) > 0.65 || Math.abs(input.moveY) > 0.65;
    if (input.hidePressed || input.jumpPressed || turkey.hideTimer <= 0 || (movedOut && turkey.hideTimer < stats.hideDuration - 0.35)) {
      turkey.hidingIn.occupied = false;
      turkey.hidingIn = null;
      turkey.hideTimer = 0;
      turkey.hideCooldown = 0.65;
      turkey.squashX = 0.88;
      turkey.squashY = 1.18;
      exited = true;
    }
    return { entered, exited, hiding: Boolean(turkey.hidingIn), hideableNearby: null };
  }

  let nearest = null;
  let bestDist = 66;
  for (const obj of coverObjects) {
    if (!obj.hideable || obj.broken) continue;
    const d = Math.hypot(obj.x - turkey.x, obj.y - turkey.y);
    if (d < bestDist) {
      bestDist = d;
      nearest = obj;
    }
  }

  if (input.hidePressed && nearest && turkey.hideCooldown <= 0 && turkey.z < 20) {
    turkey.hidingIn = nearest;
    turkey.x = nearest.x;
    turkey.y = nearest.y;
    turkey.hideTimer = stats.hideDuration;
    nearest.occupied = true;
    entered = true;
  }

  return { entered, exited, hiding: Boolean(turkey.hidingIn), hideableNearby: nearest };
}
