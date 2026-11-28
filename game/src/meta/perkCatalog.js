export const PERK_CATALOG = Object.freeze([
  { id: 'greased_feathers', name: 'Greased Feathers', category: 'Speed', mod: { speedPct: 0.14 } },
  { id: 'pepper_cloud_decoy', name: 'Pepper-Cloud Decoy', category: 'Stealth', mod: { pepperCloudDecoy: true } },
  { id: 'oven_mitt_boots', name: 'Oven Mitt Boots', category: 'Defense', mod: { jumpPct: 0.22, extraInvuln: 0.4 } },
  { id: 'double_flutter', name: 'Double Flutter', category: 'Aerial', mod: { extraAirFlap: 1, flutterBonus: 0.08 } },
  { id: 'gravy_slide', name: 'Gravy Slide', category: 'Speed', mod: { gravySlide: true } },
  { id: 'tin_pan_clang', name: 'Tin-Pan Clang', category: 'Decoy', mod: { decoyCdReducePct: 0.28 } },
  { id: 'second_wind_corn', name: 'Second-Wind Corn', category: 'Stamina', mod: { staminaBonus: 30, regenPct: 0.25 } },
  { id: 'barrel_dweller', name: 'Barrel Dweller', category: 'Stealth', mod: { hideBonusSec: 1.6 } },
  { id: 'basting_sprint', name: 'Basting Sprint', category: 'Speed', mod: { sprintBonus: 0.22 } },
  { id: 'cornmeal_cushions', name: 'Cornmeal Cushions', category: 'Defense', mod: { healFeather: 1 } },
  { id: 'plumage_flare', name: 'Plumage Flare', category: 'Style', mod: { styleMult: 0.35 } },
  { id: 'hollow_quill', name: 'Hollow Quill', category: 'Stamina', mod: { drainReducePct: 0.26 } },
  { id: 'apple_cider_swig', name: 'Apple Cider Swig', category: 'Stamina', mod: { speedPct: 0.10, refillStamina: true } },
  { id: 'scarecrow_strut', name: 'Scarecrow Strut', category: 'Aerial', mod: { jumpPct: 0.15, sprintBonus: 0.10 } },
  { id: 'skillet_parry', name: 'Skillet Parry', category: 'Defense', mod: { extraInvuln: 0.55 } },
  { id: 'wind_up_gizzard', name: 'Wind-Up Gizzard', category: 'Stamina', mod: { regenPct: 0.40 } },
  { id: 'smoke_signal_plume', name: 'Smoke-Signal Plume', category: 'Stealth', mod: { decoyCdReducePct: 0.20, hideBonusSec: 0.8 } },
  { id: 'hearth_hopper', name: 'Hearth Hopper', category: 'Aerial', mod: { flutterBonus: 0.12 } },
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
