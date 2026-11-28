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
    poultsFreed: 0,
  };
}

export function evaluateRunFeats(tracker, summary) {
  const checks = [
    tracker.jumped, tracker.hid, tracker.luredJed, tracker.jedSlipped, tracker.maxStreak >= 3, tracker.maxStreak >= 5,
    tracker.ovenVaults >= 1, tracker.knifeDodges >= 3, tracker.jarStuns >= 1,
    summary.stagesCleared >= 1, summary.stagesCleared >= 2, summary.stagesCleared >= 3, summary.stagesCleared >= 4,
    summary.escaped, summary.escaped && summary.feathersLost === 0, tracker.decisionsMade >= 2, summary.perksCount >= 3,
    summary.totalScore >= 5000, summary.totalScore >= 10000, summary.stagesCleared >= 2 || summary.totalScore >= 8000,
  ];
  return COMIC_FEATS.filter((_, index) => checks[index]).map((feat) => feat.id);
}
