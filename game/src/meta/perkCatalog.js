export const PERK_CATALOG = Object.freeze([
  { id: 'greased_feathers', name: 'Greased Feathers', category: 'Speed', desc: '+14% base run speed across every corridor.', mod: { speedPct: 0.14 } },
  { id: 'pepper_cloud_decoy', name: 'Pepper-Cloud Decoy', category: 'Stealth', desc: 'Thrown decoys burst into a vision-blocking pepper cloud.', mod: { pepperCloudDecoy: true } },
  { id: 'oven_mitt_boots', name: 'Oven Mitt Boots', category: 'Defense', desc: '+22% jump impulse and +0.4s invulnerability frames.', mod: { jumpPct: 0.22, extraInvuln: 0.4 } },
  { id: 'double_flutter', name: 'Double Flutter', category: 'Aerial', desc: '+1 extra mid-air wing flap and softer glide descent.', mod: { extraAirFlap: 1, flutterBonus: 0.08 } },
  { id: 'gravy_slide', name: 'Gravy Slide', category: 'Speed', desc: 'Gravy spills boost Barnaby speed by 25% instead of slowing.', mod: { gravySlide: true } },
  { id: 'tin_pan_clang', name: 'Tin-Pan Clang', category: 'Decoy', desc: 'Decoy cooldown reduced by 28% for nonstop distractions.', mod: { decoyCdReducePct: 0.28 } },
  { id: 'second_wind_corn', name: 'Second-Wind Corn', category: 'Stamina', desc: '+30 max feather stamina and +25% stamina recovery.', mod: { staminaBonus: 30, regenPct: 0.25 } },
  { id: 'barrel_dweller', name: 'Barrel Dweller', category: 'Stealth', desc: '+1.6s longer safe hiding inside barrels and haystacks.', mod: { hideBonusSec: 1.6 } },
  { id: 'basting_sprint', name: 'Basting Sprint', category: 'Speed', desc: '+0.22 sprint speed multiplier during Shift dashes.', mod: { sprintBonus: 0.22 } },
  { id: 'cornmeal_cushions', name: 'Cornmeal Cushions', category: 'Defense', desc: '+1 Lucky Tail Feather immediately (up to max 5).', mod: { healFeather: 1 } },
  { id: 'plumage_flare', name: 'Plumage Flare', category: 'Style', desc: 'Close-shave and oven-vault bonuses award +35% more points.', mod: { styleMult: 0.35 } },
  { id: 'hollow_quill', name: 'Hollow Quill', category: 'Stamina', desc: 'Sprint stamina drains 26% slower.', mod: { drainReducePct: 0.26 } },
  { id: 'apple_cider_swig', name: 'Apple Cider Swig', category: 'Stamina', desc: 'Instant full stamina + +10% base run speed.', mod: { speedPct: 0.10, refillStamina: true } },
  { id: 'scarecrow_strut', name: 'Scarecrow Strut', category: 'Aerial', desc: '+15% jump height and +10% faster sprint.', mod: { jumpPct: 0.15, sprintBonus: 0.10 } },
  { id: 'skillet_parry', name: 'Skillet Parry', category: 'Defense', desc: 'Longer +0.55s recovery window after taking a hit.', mod: { extraInvuln: 0.55 } },
  { id: 'wind_up_gizzard', name: 'Wind-Up Gizzard', category: 'Stamina', desc: '+40% faster stamina regen when jogging or hiding.', mod: { regenPct: 0.40 } },
  { id: 'smoke_signal_plume', name: 'Smoke-Signal Plume', category: 'Stealth', desc: 'Decoys recharge 20% faster and grant +0.8s hide duration.', mod: { decoyCdReducePct: 0.20, hideBonusSec: 0.8 } },
  { id: 'hearth_hopper', name: 'Hearth Hopper', category: 'Aerial', desc: '+0.12 stronger flutter glide over ovens and cleavers.', mod: { flutterBonus: 0.12 } },
]);

export function applyPerkEffects(ownedIds = []) {
  const combined = {
    speedPct: 0,
    sprintBonus: 0,
    staminaBonus: 0,
    drainReducePct: 0,
    regenPct: 0,
    jumpPct: 0,
    flutterBonus: 0,
    hideBonusSec: 0,
    decoyCdReducePct: 0,
    extraAirFlap: 0,
    extraInvuln: 0,
    styleMult: 0,
    pepperCloudDecoy: false,
    gravySlide: false,
  };

  for (const id of ownedIds) {
    const perk = PERK_CATALOG.find((p) => p.id === id);
    if (!perk) continue;
    for (const [key, val] of Object.entries(perk.mod)) {
      if (typeof val === 'boolean') combined[key] = combined[key] || val;
      else if (typeof val === 'number' && key in combined) combined[key] += val;
    }
  }
  return combined;
}
