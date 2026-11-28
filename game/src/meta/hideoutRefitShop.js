import { PERK_CATALOG } from './perkCatalog.js';
import { DINNER_BELL_CRISES } from '../hazards/dinnerBellCrisis.js';
export function createHideoutShopOffer(stageCompleted, ownedPerkIds, upcomingCrisisId, rng) {
  const available = PERK_CATALOG.filter((p) => !ownedPerkIds.includes(p.id));
  const pool = available.length >= 3 ? available : PERK_CATALOG;
  const picks = rng.shuffle(pool).slice(0, 3);
  const crisis = DINNER_BELL_CRISES[upcomingCrisisId] || DINNER_BELL_CRISES.OVEN_PREHEAT_425;

  return {
    stageCompleted,
    nextStageNumber: stageCompleted + 1,
    choices: picks,
    crisisPreview: crisis,
    selectedIndex: 0,
  };
}

export function pickHideoutPerk(offer, choiceIndex, ownedPerkIds, turkey) {
  const chosen = offer?.choices?.[choiceIndex];
  if (!chosen) return null;

  if (!ownedPerkIds.includes(chosen.id)) {
    ownedPerkIds.push(chosen.id);
  }
  if (chosen.mod.healFeather && turkey) {
    turkey.maxFeathers = Math.min(5, turkey.maxFeathers + 1);
    turkey.feathers = Math.min(turkey.maxFeathers, turkey.feathers + chosen.mod.healFeather);
  }
  if (chosen.mod.refillStamina && turkey) {
    turkey.stamina = 100;
  }
  return chosen;
}

export function summarizeHideoutChoices(offer) {
  if (!offer?.choices) return [];
  return offer.choices.map((perk, idx) => ({
    slot: idx + 1,
    id: perk.id,
    name: perk.name,
    category: perk.category,
  }));
}
