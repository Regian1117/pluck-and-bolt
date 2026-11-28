export function createScoreLedger() {
  return {
    distanceMeters: 0,
    distancePoints: 0,
    closeShaves: 0,
    vaults: 0,
    pranks: 0,
    stageClears: 0,
    escapeBonus: 0,
    bonuses: 0,
  };
}

export function recordScoreEvent(ledger, category, amount) {
  if (category === 'closeShave') ledger.closeShaves += amount;
  else if (category === 'vault') ledger.vaults += amount;
  else if (category === 'prank') ledger.pranks += amount;
  else if (category === 'stageClear') ledger.stageClears += amount;
  else if (category === 'escape') ledger.escapeBonus += amount;
  else ledger.bonuses += amount;
}

export function computeRankGrade(totalScore, escaped) {
  if (escaped && totalScore >= 11500) return 'S';
  if (totalScore >= 8200) return 'A';
  if (totalScore >= 4600) return 'B';
  return 'C';
}

export function reconcileFinalScore(ledger, meters, escaped) {
  ledger.distanceMeters = meters;
  ledger.distancePoints = meters * 10;
  const totalScore =
    ledger.distancePoints +
    ledger.closeShaves +
    ledger.vaults +
    ledger.pranks +
    ledger.stageClears +
    ledger.escapeBonus +
    ledger.bonuses;

  const rank = computeRankGrade(totalScore, escaped);
  return {
    ...ledger,
    totalScore,
    rank,
    escaped,
  };
}
