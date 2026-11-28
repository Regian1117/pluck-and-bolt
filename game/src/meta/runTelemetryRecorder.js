export function createRunTelemetry() {
  return { elapsedSec: 0, sampleTimer: 0, samples: [], stageTimes: [0, 0, 0, 0, 0], totalCloseShaves: 0, totalVaults: 0, totalDecoys: 0, feathersLost: 0 };
}

export function sampleRunTelemetry(telemetry, state, dt) {
  const tel = telemetry;
  tel.elapsedSec += dt;
  tel.stageTimes[Math.min(4, Math.max(0, state.stageIndex || 0))] += dt;
  tel.sampleTimer += dt;
  if (tel.sampleTimer >= 0.75) {
    tel.sampleTimer -= 0.75;
    tel.samples.push({ t: Number(tel.elapsedSec.toFixed(1)), meters: state.meters, jedDist: Math.round(Math.max(0, state.turkeyX - state.farmerX)), streak: state.streak || 1 });
    if (tel.samples.length > 140) tel.samples.shift();
  }
}

export function summarizeTelemetry(telemetry) {
  const tel = telemetry;
  const minDist = tel.samples.reduce((m, s) => Math.min(m, s.jedDist), 999);
  return {
    elapsedSec: Number(tel.elapsedSec.toFixed(1)), stageTimes: tel.stageTimes.map((t) => Number(t.toFixed(1))),
    samples: tel.samples, closestCallPx: minDist === 999 ? 0 : minDist,
    totalCloseShaves: tel.totalCloseShaves, totalVaults: tel.totalVaults, totalDecoys: tel.totalDecoys, feathersLost: tel.feathersLost,
  };
}
