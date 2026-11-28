import { PERK_CATALOG } from './perkCatalog.js';
import { DINNER_BELL_CRISES } from '../hazards/dinnerBellCrisis.js';
export function createHideoutShopOffer(stageCompleted, ownedPerkIds, upcomingCrisisId, rng) {
  const avail = PERK_CATALOG.filter((p) => !ownedPerkIds.includes(p.id));
  const picks = rng.shuffle(avail.length >= 3 ? avail : PERK_CATALOG).slice(0, 3);
  return { stageCompleted, nextStageNumber: stageCompleted + 1, choices: picks, crisisPreview: DINNER_BELL_CRISES[upcomingCrisisId] || DINNER_BELL_CRISES.OVEN_PREHEAT_425, selectedIndex: 0 };
}

export function pickHideoutPerk(offer, idx, ownedIds, turkey) {
  const chosen = offer?.choices?.[idx];
  if (!chosen) return null;
  if (!ownedIds.includes(chosen.id)) ownedIds.push(chosen.id);
  if (chosen.mod.healFeather && turkey) { turkey.maxFeathers = Math.min(5, turkey.maxFeathers + 1); turkey.feathers = Math.min(turkey.maxFeathers, turkey.feathers + chosen.mod.healFeather); }
  if (chosen.mod.refillStamina && turkey) turkey.stamina = 100;
  return chosen;
}
