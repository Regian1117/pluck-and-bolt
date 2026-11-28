export function createRoastingOven(x, y, phase, cycleSec) {
  phase = phase ?? 0; cycleSec = cycleSec ?? 3.2;
  return {
    type: 'oven',
    x,
    y,
    width: 72,
    height: 54,
    phase,
    cycleSec,
    state: 'COOL',
    heatRadius: 96,
    vaulted: false,
    closeShaved: false,
  };
}

export function updateRoastingOvens(ovens, turkey, crisisState = {}, dt = 1 / 60) {
  const speedMult = crisisState.ovenSpeedMult || 1;
  const hitEvents = [];
  const closeShaves = [];
  const vaults = [];

  for (const oven of ovens) {
    oven.phase = (oven.phase + dt * speedMult) % oven.cycleSec;
    const ratio = oven.phase / oven.cycleSec;
    if (ratio < 0.45) oven.state = 'COOL';
    else if (ratio < 0.72) oven.state = 'PREHEAT';
    else oven.state = 'ROASTING';

    if (oven.state !== 'ROASTING' || turkey.hidingIn) {
      if (oven.state === 'COOL') {
        oven.vaulted = false;
        oven.closeShaved = false;
      }
      continue;
    }

    const dx = turkey.x - oven.x;
    const dy = turkey.y - (oven.y + 18);
    const dist = Math.hypot(dx, dy);
    if (Math.abs(dx) < 52 && Math.abs(dy) < 42 && turkey.z > 32 && !oven.vaulted) {
      oven.vaulted = true;
      vaults.push(oven);
      continue;
    }

    if (turkey.z < 26 && dist < oven.heatRadius * 0.62) {
      if (turkey.invulnTimer <= 0) hitEvents.push(oven);
    } else if (!oven.closeShaved && dist < oven.heatRadius * 1.05 && Math.abs(turkey.vx) > 40) {
      oven.closeShaved = true;
      closeShaves.push(oven);
    }
  }
  return { hitEvents, closeShaves, vaults };
}
