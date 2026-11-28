export function createDeterministicRng(seed = 1) {
  let state = (Number(seed) >>> 0) || 1;

  function next() {
    state = (state + 0x6D2B79F5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  function range(min, max) {
    return min + (max - min) * next();
  }

  function int(min, maxInclusive) {
    return Math.floor(range(min, maxInclusive + 1));
  }

  function chance(probability) {
    return next() < probability;
  }

  function pick(items) {
    if (!items || items.length === 0) return undefined;
    return items[Math.floor(next() * items.length)];
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(next() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  return {
    seed: state,
    next,
    range,
    int,
    chance,
    pick,
    shuffle,
  };
}

export function getDailySeed(date = new Date()) {
  const y = date.getUTCFullYear();
  const m = date.getUTCMonth() + 1;
  const d = date.getUTCDate();
  return (y * 10000 + m * 100 + d) >>> 0;
}
