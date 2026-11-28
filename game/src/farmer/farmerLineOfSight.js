export function evaluateFarmerLineOfSight(farmer, turkey, covers, decoys, clouds, dt, noise) {
  const f = farmer; const t = turkey; noise = noise ?? null;
  let lure = null;
  for (const d of decoys) {
    if (Math.hypot(d.x - f.x, d.y - f.y) < 350) {
      lure = d;
      d.luredFarmer = true;
      break;
    }
  }
  f.lureTarget = lure;
  if (lure) {
    f.mode = 'LURED';
    f.alertLevel = Math.max(0.2, f.alertLevel - dt * 0.35);
    return { spotted: false, decoyed: true, heard: false };
  }

  const dx = t.x - f.x;
  const dy = t.y - f.y;
  const dist = Math.hypot(dx, dy);
  let occ = Boolean(t.hidingIn);
  if (!occ) {
    occ = covers.some((c) => !c.broken && segCircle(f.x, f.y, t.x, t.y, c.x, c.y, c.radius * 0.75));
  }
  if (!occ) {
    occ = clouds.some((c) => segCircle(f.x, f.y, t.x, t.y, c.x, c.y, c.radius * 0.85));
  }

  const angleToTurkey = Math.atan2(dy, dx);
  const angleDiff = Math.abs(Math.atan2(Math.sin(angleToTurkey - f.lanternAngle), Math.cos(angleToTurkey - f.lanternAngle)));
  const inCone = dist < 365 && angleDiff < 0.62 && !occ;
  const earR = noise ? noise.hearingRadiusPx + 65 : t.noiseRadius + 80;
  const loud = noise ? noise.noiseLevel >= 58 : t.sprinting;
  const heard = dist < earR && loud && !t.hidingIn;
  const close = dist < 110 && !t.hidingIn;

  if (inCone || heard || close) {
    f.alertLevel = Math.min(1, f.alertLevel + dt * 2.4);
    f.lastKnownX = t.x;
    f.lastKnownY = t.y;
    f.mode = 'CHASE';
  } else {
    f.alertLevel = Math.max(0, f.alertLevel - dt * 0.45);
    if (f.mode === 'CHASE' && f.alertLevel < 0.25) f.mode = 'SEARCH';
  }
  return { spotted: inCone || close, decoyed: false, heard };
}

function segCircle(ax, ay, bx, by, cx, cy, r) {
  const abx = bx - ax;
  const aby = by - ay;
  const len = abx * abx + aby * aby;
  if (len < 1) return false;
  const k = Math.max(0, Math.min(1, ((cx - ax) * abx + (cy - ay) * aby) / len));
  return Math.hypot(cx - (ax + abx * k), cy - (ay + aby * k)) <= r;
}
