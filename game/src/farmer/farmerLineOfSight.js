export function evaluateFarmerLineOfSight(farmer, turkey, coverObjects, decoys, clouds, dt) {
  let activeLure = null;
  for (const d of decoys) {
    if (Math.hypot(d.x - farmer.x, d.y - farmer.y) < 330) {
      activeLure = d;
      d.luredFarmer = true;
      break;
    }
  }
  farmer.lureTarget = activeLure;
  if (activeLure) {
    farmer.mode = 'LURED';
    farmer.alertLevel = Math.max(0.2, farmer.alertLevel - dt * 0.35);
    return { spotted: false, decoyed: true, heard: false };
  }

  const dx = turkey.x - farmer.x;
  const dy = turkey.y - farmer.y;
  const dist = Math.hypot(dx, dy);

  let occluded = Boolean(turkey.hidingIn);
  if (!occluded) {
    for (const cover of coverObjects) {
      if (cover.broken) continue;
      if (segmentHitsCircle(farmer.x, farmer.y, turkey.x, turkey.y, cover.x, cover.y, cover.radius * 0.72)) {
        occluded = true;
        break;
      }
    }
  }
  if (!occluded) {
    for (const c of clouds) {
      if (segmentHitsCircle(farmer.x, farmer.y, turkey.x, turkey.y, c.x, c.y, c.radius * 0.85)) {
        occluded = true;
        break;
      }
    }
  }

  const angleToTurkey = Math.atan2(dy, dx);
  const angleDiff = Math.abs(Math.atan2(Math.sin(angleToTurkey - farmer.lanternAngle), Math.cos(angleToTurkey - farmer.lanternAngle)));
  const inCone = dist < 340 && angleDiff < 0.62 && !occluded;
  const heardSprint = dist < turkey.noiseRadius + 80 && turkey.sprinting && !turkey.hidingIn;
  const closeBody = dist < 110 && !turkey.hidingIn;

  const detected = inCone || heardSprint || closeBody;
  if (detected) {
    farmer.alertLevel = Math.min(1, farmer.alertLevel + dt * 2.4);
    farmer.lastKnownX = turkey.x;
    farmer.lastKnownY = turkey.y;
    farmer.mode = 'CHASE';
  } else {
    farmer.alertLevel = Math.max(0, farmer.alertLevel - dt * 0.45);
    if (farmer.mode === 'CHASE' && farmer.alertLevel < 0.25) farmer.mode = 'SEARCH';
  }

  return { spotted: inCone || closeBody, decoyed: false, heard: heardSprint };
}

function segmentHitsCircle(ax, ay, bx, by, cx, cy, r) {
  const abx = bx - ax;
  const aby = by - ay;
  const lenSq = abx * abx + aby * aby;
  if (lenSq < 1) return false;
  const t = Math.max(0, Math.min(1, ((cx - ax) * abx + (cy - ay) * aby) / lenSq));
  const px = ax + abx * t;
  const py = ay + aby * t;
  return Math.hypot(cx - px, cy - py) <= r;
}
