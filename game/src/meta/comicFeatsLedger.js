export const COMIC_FEATS = Object.freeze([
  { id: 'first_feather_flight', name: 'First Feather Flight', desc: 'Complete your first flutter jump.' },
  { id: 'barrel_bandit', name: 'Barrel Bandit', desc: 'Hide inside a cider barrel or hay bale.' },
  { id: 'decoy_duper', name: 'Decoy Duper', desc: 'Lure Farmer Jed with a thrown feather decoy.' },
  { id: 'gravy_guffaw', name: 'Gravy Guffaw', desc: 'Watch Farmer Jed slip on a gravy spill.' },
  { id: 'close_shave_ace', name: 'Close-Shave Ace', desc: 'Score a x3 Close-Shave streak.' },
  { id: 'streak_legend', name: 'Untouchable Gobbler', desc: 'Hit the maximum x5 Close-Shave streak.' },
  { id: 'oven_vaulter', name: '425°F Daredevil', desc: 'Vault cleanly over a roaring roasting oven.' },
  { id: 'blade_dancer', name: 'Blade Dancer', desc: 'Dodge 3 sweeping carving knives in one run.' },
  { id: 'spice_alchemist', name: 'Spice Alchemist', desc: 'Stun Farmer Jed with a falling pantry jar.' },
  { id: 'farmyard_sprinter', name: 'Farmyard Dasher', desc: 'Clear Stage 1: Hearth Hollow Farmyard.' },
  { id: 'barn_breaker', name: 'Barn Breaker', desc: 'Clear Stage 2: Harvest Barn.' },
  { id: 'pantry_phantom', name: 'Pantry Phantom', desc: 'Clear Stage 3: Spice Pantry.' },
  { id: 'freedom_flier', name: 'Freedom Flier', desc: 'Escape through the Freedom Gate at 600m!' },
  { id: 'untouched_plumage', name: 'Full Plumage', desc: 'Escape without losing a single tail feather.' },
  { id: 'tactical_turkey', name: 'Tactical Turkey', desc: 'Make 2 mid-run split decisions in one run.' },
  { id: 'perk_collector', name: 'Hideout Regular', desc: 'Equip 3 Hideout Refit perks in one escape.' },
  { id: 'high_roller_5k', name: 'Blue-Ribbon Bird', desc: 'Reach 5,000+ points in a single run.' },
  { id: 'legendary_10k', name: 'Hearth Hollow Legend', desc: 'Reach 10,000+ points in a single run.' },
  { id: 'cinder_unlocker', name: 'Smokehouse Rogue', desc: 'Unlock Cinder by clearing Stage 2 or hitting 8,000 pts.' },
  { id: 's_rank_escape', name: 'Golden Drumstick S-Rank', desc: 'Earn an S Rank on the Freedom Gate scorecard.' },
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

export function evaluateRunFeats(tracker, stats) {
  const earned = [];
  if (tracker.jumped) earned.push('first_feather_flight');
  if (tracker.hid) earned.push('barrel_bandit');
  if (tracker.luredJed) earned.push('decoy_duper');
  if (tracker.jedSlipped) earned.push('gravy_guffaw');
  if (tracker.maxStreak >= 3) earned.push('close_shave_ace');
  if (tracker.maxStreak >= 5) earned.push('streak_legend');
  if (tracker.ovenVaults >= 1) earned.push('oven_vaulter');
  if (tracker.knifeDodges >= 3) earned.push('blade_dancer');
  if (tracker.jarStuns >= 1) earned.push('spice_alchemist');
  if (stats.stagesCleared >= 1) earned.push('farmyard_sprinter');
  if (stats.stagesCleared >= 2) earned.push('barn_breaker');
  if (stats.stagesCleared >= 3) earned.push('pantry_phantom');
  if (stats.escaped) earned.push('freedom_flier');
  if (stats.escaped && stats.feathersLost === 0) earned.push('untouched_plumage');
  if (tracker.decisionsMade >= 2) earned.push('tactical_turkey');
  if (stats.perksCount >= 3) earned.push('perk_collector');
  if (stats.totalScore >= 5000) earned.push('high_roller_5k');
  if (stats.totalScore >= 10000) earned.push('legendary_10k');
  if (stats.stagesCleared >= 2 || stats.totalScore >= 8000) earned.push('cinder_unlocker');
  if (stats.rank === 'S') earned.push('s_rank_escape');
  return earned;
}
