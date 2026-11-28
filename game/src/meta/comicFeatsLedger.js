export const COMIC_FEATS = Object.freeze([
  { id: 'first_feather_flight', name: 'First Feather Flight' },
  { id: 'barrel_bandit', name: 'Barrel Bandit' },
  { id: 'decoy_duper', name: 'Decoy Duper' },
  { id: 'gravy_guffaw', name: 'Gravy Guffaw' },
  { id: 'close_shave_ace', name: 'Close-Shave Ace' },
  { id: 'streak_legend', name: 'Untouchable Gobbler' },
  { id: 'oven_vaulter', name: '425F Daredevil' },
  { id: 'blade_dancer', name: 'Blade Dancer' },
  { id: 'spice_alchemist', name: 'Spice Alchemist' },
  { id: 'farmyard_sprinter', name: 'Farmyard Dasher' },
  { id: 'barn_breaker', name: 'Barn Breaker' },
  { id: 'cellar_sneak', name: 'Cellar Shadow' },
  { id: 'pantry_phantom', name: 'Pantry Phantom' },
  { id: 'freedom_flier', name: 'Freedom Flier' },
  { id: 'untouched_plumage', name: 'Full Plumage' },
  { id: 'tactical_turkey', name: 'Tactical Turkey' },
  { id: 'perk_collector', name: 'Hideout Regular' },
  { id: 'high_roller_5k', name: 'Blue-Ribbon Bird' },
  { id: 'legendary_10k', name: 'Hearth Hollow Legend' },
  { id: 'cinder_unlocker', name: 'Smokehouse Rogue' },
]);

export function createRunFeatTracker() {
  return {
    jumped: false,
    hid: false,
    luredJed: false,
    jedSlipped: false,
    maxStreak: 1,
    ovenVaults: 0,
    knifeDodges: 0,
    jarStuns: 0,
    decisionsMade: 0,
  };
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
