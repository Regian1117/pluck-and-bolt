export const PERK_CATALOG = Object.freeze([
  { id: 'greased_feathers', name: 'Greased Feathers', category: 'Speed', desc: '+14% run speed.', mod: { speedPct: 0.14 } },
  { id: 'pepper_cloud_decoy', name: 'Pepper-Cloud Decoy', category: 'Stealth', desc: 'Decoys pop pepper clouds.', mod: { pepperCloudDecoy: true } },
  { id: 'oven_mitt_boots', name: 'Oven Mitt Boots', category: 'Defense', desc: '+22% jump, +0.4s shield.', mod: { jumpPct: 0.22, extraInvuln: 0.4 } },
  { id: 'double_flutter', name: 'Double Flutter', category: 'Aerial', desc: '+1 air flap & soft glide.', mod: { extraAirFlap: 1, flutterBonus: 0.08 } },
  { id: 'gravy_slide', name: 'Gravy Slide', category: 'Speed', desc: 'Gravy boosts speed +25%.', mod: { gravySlide: true } },
  { id: 'tin_pan_clang', name: 'Tin-Pan Clang', category: 'Decoy', desc: '-28% decoy cooldown.', mod: { decoyCdReducePct: 0.28 } },
  { id: 'second_wind_corn', name: 'Second-Wind Corn', category: 'Stamina', desc: '+30 stamina, +25% regen.', mod: { staminaBonus: 30, regenPct: 0.25 } },
  { id: 'barrel_dweller', name: 'Barrel Dweller', category: 'Stealth', desc: '+1.6s barrel hide time.', mod: { hideBonusSec: 1.6 } },
  { id: 'basting_sprint', name: 'Basting Sprint', category: 'Speed', desc: '+22% sprint dash.', mod: { sprintBonus: 0.22 } },
  { id: 'cornmeal_cushions', name: 'Cornmeal Cushions', category: 'Defense', desc: '+1 Lucky Tail Feather.', mod: { healFeather: 1 } },
  { id: 'plumage_flare', name: 'Plumage Flare', category: 'Style', desc: '+35% close-shave points.', mod: { styleMult: 0.35 } },
  { id: 'hollow_quill', name: 'Hollow Quill', category: 'Stamina', desc: '-26% sprint drain.', mod: { drainReducePct: 0.26 } },
  { id: 'apple_cider_swig', name: 'Apple Cider Swig', category: 'Stamina', desc: 'Full stamina & +10% speed.', mod: { speedPct: 0.10, refillStamina: true } },
  { id: 'scarecrow_strut', name: 'Scarecrow Strut', category: 'Aerial', desc: '+15% jump & +10% sprint.', mod: { jumpPct: 0.15, sprintBonus: 0.10 } },
  { id: 'skillet_parry', name: 'Skillet Parry', category: 'Defense', desc: '+0.55s hit recovery.', mod: { extraInvuln: 0.55 } },
  { id: 'wind_up_gizzard', name: 'Wind-Up Gizzard', category: 'Stamina', desc: '+40% stamina regen.', mod: { regenPct: 0.40 } },
  { id: 'smoke_signal_plume', name: 'Smoke-Signal Plume', category: 'Stealth', desc: '-20% decoy CD, +0.8s hide.', mod: { decoyCdReducePct: 0.20, hideBonusSec: 0.8 } },
  { id: 'hearth_hopper', name: 'Hearth Hopper', category: 'Aerial', desc: '+0.12 flutter glide.', mod: { flutterBonus: 0.12 } },
]);

export function applyPerkEffects(ownedIds = []) {
  const out = { speedPct: 0, sprintBonus: 0, staminaBonus: 0, drainReducePct: 0, regenPct: 0, jumpPct: 0, flutterBonus: 0, hideBonusSec: 0, decoyCdReducePct: 0, extraAirFlap: 0, extraInvuln: 0, styleMult: 0, pepperCloudDecoy: false, gravySlide: false };
  for (const id of ownedIds) {
    const p = PERK_CATALOG.find((x) => x.id === id);
    if (!p) continue;
    for (const [k, v] of Object.entries(p.mod)) {
      if (typeof v === 'boolean') out[k] = out[k] || v;
      else if (typeof v === 'number' && k in out) out[k] += v;
    }
  }
  return out;
}
