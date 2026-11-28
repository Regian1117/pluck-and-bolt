export function createNoiseStealthState() {
  return {
    noiseLevel: 12,
    label: 'QUIET',
    hearingRadiusMeters: 3.5,
    hearingRadiusPx: 56,
  };
}

export function updateNoiseStealthMeter(noiseState, turkey, input, jumped, landed, threwDecoy, dt = 1 / 60) {
  const ns = noiseState;
  let target = 14;
  if (turkey.hidingIn) {
    target = 0;
  } else if (turkey.sprinting) {
    target = 86;
  } else if (Math.hypot(input?.moveX || 0, input?.moveY || 0) > 0.1) {
    target = 36;
  }

  if (jumped) ns.noiseLevel = Math.min(100, Math.max(ns.noiseLevel, 64));
  if (landed) ns.noiseLevel = Math.min(100, Math.max(ns.noiseLevel, 78));
  if (threwDecoy) ns.noiseLevel = Math.min(100, Math.max(ns.noiseLevel, 55));

  const rate = target < ns.noiseLevel ? 7.5 : 12;
  const next = ns.noiseLevel + (target - ns.noiseLevel) * Math.min(1, dt * rate);
  ns.noiseLevel = Math.max(0, Math.min(100, next));

  if (turkey.hidingIn) {
    ns.label = 'HIDDEN';
    ns.hearingRadiusMeters = 0;
  } else if (ns.noiseLevel >= 65) {
    ns.label = 'LOUD';
    ns.hearingRadiusMeters = 14.5;
  } else if (ns.noiseLevel >= 32) {
    ns.label = 'ALERT';
    ns.hearingRadiusMeters = 7.5;
  } else {
    ns.label = 'QUIET';
    ns.hearingRadiusMeters = 3.2;
  }

  ns.hearingRadiusPx = Math.round(ns.hearingRadiusMeters * 16);
  turkey.noiseRadius = ns.hearingRadiusPx;
  return ns;
}
