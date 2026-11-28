export function loadSaveProgress(key = 'pluck_bolt_hearth_hollow_v1') {
  const def = { bestScore: 0, dailyBestScore: 0, dailyDateKey: '', totalEscapes: 0, totalRuns: 0, unlockedBreeds: ['bramble', 'pippin'], unlockedFeats: [], selectedBreed: 'bramble' };
  try {
    const p = JSON.parse(globalThis.localStorage?.getItem(key) || 'null');
    if (!p) return def;
    return { ...def, ...p, selectedBreed: p.selectedBreed || 'bramble', unlockedBreeds: Array.isArray(p.unlockedBreeds) ? [...new Set(['bramble', 'pippin', ...p.unlockedBreeds])] : def.unlockedBreeds, unlockedFeats: Array.isArray(p.unlockedFeats) ? p.unlockedFeats : [] };
  } catch { return def; }
}
export function saveProgressSnapshot(data, key = 'pluck_bolt_hearth_hollow_v1') { try { globalThis.localStorage?.setItem(key, JSON.stringify(data)); return true; } catch { return false; } }
export function recordCompletedRun(progress, summary, dailyDateKey = '') {
  const next = { ...progress, totalRuns: (progress.totalRuns || 0) + 1, totalEscapes: (progress.totalEscapes || 0) + (summary.escaped ? 1 : 0), bestScore: Math.max(progress.bestScore || 0, summary.totalScore || 0), unlockedFeats: [...new Set([...(progress.unlockedFeats || []), ...(summary.newFeats || [])])], unlockedBreeds: [...new Set([...(progress.unlockedBreeds || []), ...(summary.newBreeds || [])])] };
  if (dailyDateKey) { next.dailyBestScore = next.dailyDateKey !== dailyDateKey ? (summary.totalScore || 0) : Math.max(next.dailyBestScore || 0, summary.totalScore || 0); next.dailyDateKey = dailyDateKey; }
  saveProgressSnapshot(next); return next;
}
