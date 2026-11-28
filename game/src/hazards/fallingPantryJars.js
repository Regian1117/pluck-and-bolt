export function createPantryJarSpawner(x, y, interval = 3.6, phase = 0, spice = 'pepper') {
  return { x, y, interval, timer: phase, spice };
}

export function updateFallingPantryJars(spawners, fallingJars, clouds, turkey, farmer, decoys, dt) {
  let jarShattered = false; let farmerStunnedByJar = false; let turkeyHitByJar = false;

  for (const sp of spawners) {
    if (Math.abs(sp.x - turkey.x) > 700) continue;
    sp.timer += dt;
    if (sp.timer >= sp.interval) { sp.timer = 0; fallingJars.push({ x: sp.x, y: sp.y, z: 220, vz: -40, spice: sp.spice, deflected: false }); }
  }

  for (let i = fallingJars.length - 1; i >= 0; i -= 1) {
    const j = fallingJars[i];
    j.vz -= 420 * dt; j.z += j.vz * dt;
    for (const d of decoys) {
      if (!d.landed && Math.hypot(d.x - j.x, d.y - j.y) < 42 && Math.abs(d.z - j.z) < 46) j.deflected = true;
    }
    if (j.z <= 0) {
      jarShattered = true; clouds.push({ x: j.x, y: j.y, radius: 68, ttl: 3.0, type: j.spice });
      if (!j.deflected && !turkey.hidingIn && Math.hypot(turkey.x - j.x, turkey.y - j.y) < 34 && turkey.invulnTimer <= 0) turkeyHitByJar = true;
      if (Math.hypot(farmer.x - j.x, farmer.y - j.y) < 62) { farmer.stunTimer = Math.max(farmer.stunTimer, 1.5); farmerStunnedByJar = true; }
      fallingJars.splice(i, 1);
    }
  }

  for (let i = clouds.length - 1; i >= 0; i -= 1) { clouds[i].ttl -= dt; if (clouds[i].ttl <= 0) clouds.splice(i, 1); }
  return { jarShattered, farmerStunnedByJar, turkeyHitByJar };
}
