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
  const e = [];
  if (t.jumped) e.push('first_feather_flight');
  if (t.hid) e.push('barrel_bandit');
  if (t.luredJed) e.push('decoy_duper');
  if (t.jedSlipped) e.push('gravy_guffaw');
  if (t.maxStreak >= 3) e.push('close_shave_ace');
  if (t.maxStreak >= 5) e.push('streak_legend');
  if (t.ovenVaults >= 1) e.push('oven_vaulter');
  if (t.knifeDodges >= 3) e.push('blade_dancer');
  if (t.jarStuns >= 1) e.push('spice_alchemist');
  if (s.stagesCleared >= 1) e.push('farmyard_sprinter');
  if (s.stagesCleared >= 2) e.push('barn_breaker');
  if (s.stagesCleared >= 3) e.push('cellar_sneak');
  if (s.stagesCleared >= 4) e.push('pantry_phantom');
  if (s.escaped) e.push('freedom_flier');
  if (s.escaped && s.feathersLost === 0) e.push('untouched_plumage');
  if (t.decisionsMade >= 2) e.push('tactical_turkey');
  if (s.perksCount >= 3) e.push('perk_collector');
  if (s.totalScore >= 5000) e.push('high_roller_5k');
  if (s.totalScore >= 10000) e.push('legendary_10k');
  if (s.stagesCleared >= 2 || s.totalScore >= 8000) e.push('cinder_unlocker');
  return e;
}
