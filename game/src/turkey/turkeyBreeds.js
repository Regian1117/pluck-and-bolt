export const TURKEY_BREEDS = Object.freeze([
  { id: 'bramble', name: 'Bramble', title: 'Copper-Crest Runner', tagline: 'Balanced stride, brisk flutter, steady decoy aim.', plumage: '#C85A26', accent: '#FFD87A', unlockedByDefault: true, unlockHint: 'Starter hero',
    stats: { baseSpeed: 248, sprintMult: 1.56, maxStamina: 100, staminaDrain: 34, staminaRegen: 26, jumpVelocity: 435, flutterGravityMult: 0.42, hideDuration: 3.4, decoyCooldown: 3.6, extraFeathers: 0 } },
  { id: 'pippin', name: 'Pippin', title: 'Bantam Rocket', tagline: 'Nimble sprint bursts & tight turn control.', plumage: '#D97B29', accent: '#9CC76A', unlockedByDefault: true, unlockHint: 'Starter sprinter',
    stats: { baseSpeed: 270, sprintMult: 1.66, maxStamina: 92, staminaDrain: 38, staminaRegen: 30, jumpVelocity: 420, flutterGravityMult: 0.48, hideDuration: 2.9, decoyCooldown: 3.3, extraFeathers: 0 } },
  { id: 'cinder', name: 'Cinder', title: 'Smokehouse Rogue', tagline: 'Longer barrel stealth & quick decoy recharge.', plumage: '#5B463C', accent: '#F28F3B', unlockedByDefault: false, unlockHint: 'Clear Stage 2 or 8,000 pts',
    stats: { baseSpeed: 242, sprintMult: 1.52, maxStamina: 105, staminaDrain: 31, staminaRegen: 27, jumpVelocity: 430, flutterGravityMult: 0.44, hideDuration: 4.5, decoyCooldown: 2.4, extraFeathers: 0 } },
  { id: 'duchess', name: 'Duchess', title: 'Prize Orchard Hen', tagline: 'Soaring flutter glide & +1 Lucky Feather.', plumage: '#8F3230', accent: '#FFE599', unlockedByDefault: false, unlockHint: 'Escape Hearth Hollow',
    stats: { baseSpeed: 240, sprintMult: 1.50, maxStamina: 112, staminaDrain: 30, staminaRegen: 28, jumpVelocity: 465, flutterGravityMult: 0.30, hideDuration: 3.6, decoyCooldown: 3.1, extraFeathers: 1 } },
]);

export function getBreedById(id) {
  return TURKEY_BREEDS.find((b) => b.id === id) || TURKEY_BREEDS[0];
}

export function getBreedStats(id, mods = {}) {
  const s = getBreedById(id).stats;
  return {
    ...s,
    baseSpeed: s.baseSpeed * (1 + (mods.speedPct || 0)),
    sprintMult: s.sprintMult + (mods.sprintBonus || 0),
    maxStamina: s.maxStamina + (mods.staminaBonus || 0),
    staminaDrain: s.staminaDrain * (1 - (mods.drainReducePct || 0)),
    staminaRegen: s.staminaRegen * (1 + (mods.regenPct || 0)),
    jumpVelocity: s.jumpVelocity * (1 + (mods.jumpPct || 0)),
    flutterGravityMult: Math.max(0.2, s.flutterGravityMult - (mods.flutterBonus || 0)),
    hideDuration: s.hideDuration + (mods.hideBonusSec || 0),
    decoyCooldown: Math.max(1.2, s.decoyCooldown * (1 - (mods.decoyCdReducePct || 0))),
  };
}
