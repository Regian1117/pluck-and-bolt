export const COMIC_FEATS = Object.freeze([
  { id: 'first_feather_flight', name: 'First Feather Flight', desc: 'First flutter jump.' },
  { id: 'barrel_bandit', name: 'Barrel Bandit', desc: 'Hide in barrel or hay.' },
  { id: 'decoy_duper', name: 'Decoy Duper', desc: 'Lure Jed with decoy.' },
  { id: 'gravy_guffaw', name: 'Gravy Guffaw', desc: 'Trip Jed on gravy.' },
  { id: 'close_shave_ace', name: 'Close-Shave Ace', desc: 'Hit x3 streak.' },
  { id: 'streak_legend', name: 'Untouchable Gobbler', desc: 'Hit x5 streak.' },
  { id: 'oven_vaulter', name: '425F Daredevil', desc: 'Vault a roasting oven.' },
  { id: 'blade_dancer', name: 'Blade Dancer', desc: 'Dodge 3 carving knives.' },
  { id: 'spice_alchemist', name: 'Spice Alchemist', desc: 'Stun Jed with spice jar.' },
  { id: 'farmyard_sprinter', name: 'Farmyard Dasher', desc: 'Clear Stage 1.' },
  { id: 'barn_breaker', name: 'Barn Breaker', desc: 'Clear Stage 2.' },
  { id: 'cellar_sneak', name: 'Cellar Shadow', desc: 'Clear Stage 3.' },
  { id: 'pantry_phantom', name: 'Pantry Phantom', desc: 'Clear Stage 4.' },
  { id: 'freedom_flier', name: 'Freedom Flier', desc: 'Escape at 750m!' },
  { id: 'untouched_plumage', name: 'Full Plumage', desc: 'Escape with 0 hits.' },
  { id: 'tactical_turkey', name: 'Tactical Turkey', desc: 'Make 2 run decisions.' },
  { id: 'perk_collector', name: 'Hideout Regular', desc: 'Equip 3 perks.' },
  { id: 'high_roller_5k', name: 'Blue-Ribbon Bird', desc: 'Score 5,000+ pts.' },
  { id: 'legendary_10k', name: 'Hearth Hollow Legend', desc: 'Score 10,000+ pts.' },
  { id: 'cinder_unlocker', name: 'Smokehouse Rogue', desc: 'Unlock Cinder.' },
]);

export function createRunFeatTracker() {
  return { jumped: false, hid: false, luredJed: false, jedSlipped: false, maxStreak: 1, ovenVaults: 0, knifeDodges: 0, jarStuns: 0, decisionsMade: 0 };
}

export function evaluateRunFeats(t, s) {
  const checks = [
    t.jumped, t.hid, t.luredJed, t.jedSlipped, t.maxStreak >= 3, t.maxStreak >= 5,
    t.ovenVaults >= 1, t.knifeDodges >= 3, t.jarStuns >= 1,
    s.stagesCleared >= 1, s.stagesCleared >= 2, s.stagesCleared >= 3, s.stagesCleared >= 4,
    s.escaped, s.escaped && s.feathersLost === 0, t.decisionsMade >= 2, s.perksCount >= 3,
    s.totalScore >= 5000, s.totalScore >= 10000, s.stagesCleared >= 2 || s.totalScore >= 8000,
  ];
  return COMIC_FEATS.filter((_, i) => checks[i]).map((f) => f.id);
}
