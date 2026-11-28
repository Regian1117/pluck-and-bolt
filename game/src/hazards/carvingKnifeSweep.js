export function createCarvingKnife(x, y, radius, period, phase) {
  const sweepRadius = radius ?? 86; period = period ?? 2.4; phase = phase ?? 0;
  return {
    type: 'knife',
    x,
    y,
    sweepRadius,
    period,
    phase,
    angle: 0,
    bladeX: x,
    bladeY: y,
    activeSwing: false,
    telegraphing: false,
    closeShaved: false,
  };
}

export function updateCarvingKnives(knives, turkey, crisisState = {}, dt = 1 / 60) {
  const speedMult = crisisState.knifeSpeedMult || 1;
  const hitEvents = [];
  const closeShaves = [];

  for (const k of knives) {
    k.phase = (k.phase + dt * speedMult) % k.period;
    const norm = k.phase / k.period;
    if (norm < 0.35) {
      k.telegraphing = true;
      k.activeSwing = false;
      k.angle = -Math.PI * 0.72;
      k.closeShaved = false;
    } else if (norm < 0.72) {
      k.telegraphing = false;
      k.activeSwing = true;
      const swingP = (norm - 0.35) / 0.37;
      k.angle = -Math.PI * 0.72 + Math.sin(swingP * Math.PI) * Math.PI * 1.44;
    } else {
      k.telegraphing = false;
      k.activeSwing = false;
      k.angle = -Math.PI * 0.72;
    }

    k.bladeX = k.x + Math.cos(k.angle) * k.sweepRadius;
    k.bladeY = k.y + Math.sin(k.angle) * k.sweepRadius * 0.68;
    if (!k.activeSwing || turkey.hidingIn || turkey.z > 38) continue;

    const dist = Math.hypot(turkey.x - k.bladeX, turkey.y - k.bladeY);
    if (dist < 24 && turkey.invulnTimer <= 0) hitEvents.push(k);
    else if (!k.closeShaved && dist < 56) {
      k.closeShaved = true;
      closeShaves.push(k);
    }
  }
  return { hitEvents, closeShaves };
}
