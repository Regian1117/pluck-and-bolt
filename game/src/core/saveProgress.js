export function loadSaveProgress(storageKey = 'pluck_bolt_hearth_hollow_v1') {
  const defaults = {
    bestScore: 0,
    dailyBestScore: 0,
    dailyDateKey: '',
    totalEscapes: 0,
    totalRuns: 0,
    unlockedBreeds: ['barnaby', 'pippin'],
    unlockedFeats: [],
    selectedBreed: 'barnaby',
  };

  try {
    const raw = globalThis.localStorage?.getItem(storageKey);
    if (!raw) return defaults;
    const parsed = JSON.parse(raw);
    return {
      ...defaults,
      ...parsed,
      unlockedBreeds: Array.isArray(parsed.unlockedBreeds)
        ? Array.from(new Set(['barnaby', 'pippin', ...parsed.unlockedBreeds]))
        : defaults.unlockedBreeds,
      unlockedFeats: Array.isArray(parsed.unlockedFeats) ? parsed.unlockedFeats : [],
    };
  } catch {
    return defaults;
  }
}

export function saveProgressSnapshot(data, storageKey = 'pluck_bolt_hearth_hollow_v1') {
  try {
    globalThis.localStorage?.setItem(storageKey, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

export function recordCompletedRun(progress, summary, dailyDateKey = '') {
  const next = {
    ...progress,
    totalRuns: (progress.totalRuns || 0) + 1,
    totalEscapes: (progress.totalEscapes || 0) + (summary.escaped ? 1 : 0),
    bestScore: Math.max(progress.bestScore || 0, summary.totalScore || 0),
    unlockedFeats: Array.from(new Set([...(progress.unlockedFeats || []), ...(summary.newFeats || [])])),
    unlockedBreeds: Array.from(new Set([...(progress.unlockedBreeds || []), ...(summary.newBreeds || [])])),
  };

  if (dailyDateKey) {
    if (next.dailyDateKey !== dailyDateKey) {
      next.dailyDateKey = dailyDateKey;
      next.dailyBestScore = summary.totalScore || 0;
    } else {
      next.dailyBestScore = Math.max(next.dailyBestScore || 0, summary.totalScore || 0);
    }
  }

  saveProgressSnapshot(next);
  return next;
}
