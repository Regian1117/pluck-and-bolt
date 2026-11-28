export function createBarkSystem() {
  return {
    active: [],
    cooldowns: { barnaby: 0, jed: 0 },
  };
}

const BARK_LINES = {
  jed_spot: [
    'Hold it right there, supper!',
    'My roaster pan is preheating!',
    'You ain\'t flyin\' out this holler!',
  ],
  jed_decoy: [
    'Wait—is that just a feather?!',
    'Drat! Bamboozled by poultry!',
    'Quit tossin\' fluff at my boots!',
  ],
  jed_slip: [
    'Whoa—my own Sunday gravy!',
    'My knees! Who waxed this barn?!',
  ],
  barnaby_vault: [
    'Too crispy to catch!',
    'Gobble-gobble, goodbye!',
    'Watch the tail feathers, Jed!',
  ],
  barnaby_hit: [
    'Squawk! Watch the plumage!',
    'Not my lucky tail feather!',
  ],
  barnaby_hide: [
    'Nobody here but old cider...',
    'Quiet as a turnip...',
  ],
};

export function triggerComicBark(barks, speaker, eventType, rng) {
  const key = `${speaker}_${eventType}`;
  const lines = BARK_LINES[key];
  if (!lines || barks.cooldowns[speaker] > 0) return null;

  const text = rng ? rng.pick(lines) : lines[0];
  barks.cooldowns[speaker] = 2.4;
  barks.active = barks.active.filter((b) => b.speaker !== speaker);
  const entry = { speaker, text, ttl: 2.3, maxTtl: 2.3 };
  barks.active.push(entry);
  return entry;
}

export function updateComicBarks(barks, dt) {
  barks.cooldowns.barnaby = Math.max(0, barks.cooldowns.barnaby - dt);
  barks.cooldowns.jed = Math.max(0, barks.cooldowns.jed - dt);
  for (let i = barks.active.length - 1; i >= 0; i -= 1) {
    barks.active[i].ttl -= dt;
    if (barks.active[i].ttl <= 0) barks.active.splice(i, 1);
  }
}
