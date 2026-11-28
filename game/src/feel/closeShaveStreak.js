export function createCloseShaveStreak() {
  return {
    multiplier: 1,
    timer: 0,
    maxTimer: 4.5,
    totalCount: 0,
  };
}

export function registerCloseShave(streak, basePoints = 200, styleBonusPct = 0) {
  streak.multiplier = Math.min(5, streak.multiplier + 1);
  streak.timer = streak.maxTimer;
  streak.totalCount += 1;
  const award = Math.round(basePoints * streak.multiplier * (1 + styleBonusPct));
  return {
    award,
    multiplier: streak.multiplier,
  };
}

export function updateCloseShaveStreak(streak, dt) {
  if (streak.timer > 0) {
    streak.timer -= dt;
    if (streak.timer <= 0) {
      streak.timer = 0;
      streak.multiplier = 1;
    }
  }
  return {
    multiplier: streak.multiplier,
    ratio: streak.maxTimer > 0 ? streak.timer / streak.maxTimer : 0,
  };
}
