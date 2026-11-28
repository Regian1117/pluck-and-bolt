export function createDeterministicRng(seed = 1) {
  let state = (Number(seed) >>> 0) || 1;
  function next() {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  const range = (min, max) => min + (max - min) * next();
  const int = (min, maxInc) => Math.floor(range(min, maxInc + 1));
  const chance = (p) => next() < p;
  const pick = (items) => (!items?.length ? undefined : items[Math.floor(next() * items.length)]);
  function shuffle(items) {
    const c = items.slice();
    for (let i = c.length - 1; i > 0; i -= 1) { const j = Math.floor(next() * (i + 1)); [c[i], c[j]] = [c[j], c[i]]; }
    return c;
  }
  return { seed: state, next, range, int, chance, pick, shuffle };
}

export function getDailySeed(date = new Date()) {
  return (date.getUTCFullYear() * 10000 + (date.getUTCMonth() + 1) * 100 + date.getUTCDate()) >>> 0;
}
