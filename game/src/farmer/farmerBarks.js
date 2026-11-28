export function createBarkSystem() { return { active: [], cooldowns: { bramble: 0, jed: 0 } }; }

const BARK_LINES = {
  jed_spot: ['Back in the roaster, featherweight!', 'My roaster pan is preheating!', "You ain't flyin' out this holler!"],
  jed_decoy: ['Did that cider barrel just cluck?', 'Drat! Bamboozled by poultry!', "Quit tossin' fluff at my boots!"],
  jed_slip: ['Whoa—my own Sunday gravy!', 'My knees! Who waxed this barn?!'],
  bramble_vault: ['Catch my tail-dust, Jed!', 'Too crispy to catch!', 'Watch the tail feathers, Jed!'],
  bramble_hit: ['Squawk! Watch the plumage!', 'Not my lucky tail feather!'],
  bramble_hide: ['Nobody here but old cider...', 'Quiet as a turnip...'],
};

export function triggerComicBark(barks, speaker, eventType, rng) {
  const lines = BARK_LINES[`${speaker}_${eventType}`];
  if (!lines || barks.cooldowns[speaker] > 0) return null;
  barks.cooldowns[speaker] = 2.4;
  barks.active = barks.active.filter((b) => b.speaker !== speaker);
  const entry = { speaker, text: rng ? rng.pick(lines) : lines[0], ttl: 2.3, maxTtl: 2.3 };
  barks.active.push(entry);
  return entry;
}

export function updateComicBarks(barks, dt) {
  barks.cooldowns.bramble = Math.max(0, barks.cooldowns.bramble - dt);
  barks.cooldowns.jed = Math.max(0, barks.cooldowns.jed - dt);
  for (let i = barks.active.length - 1; i >= 0; i -= 1) {
    barks.active[i].ttl -= dt;
    if (barks.active[i].ttl <= 0) barks.active.splice(i, 1);
  }
}
