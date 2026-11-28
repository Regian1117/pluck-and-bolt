export function createRunTelemetry() {
  return {
    elapsedSec: 0,
    sampleTimer: 0,
    samples: [],
    stageTimes: [0, 0, 0, 0],
    totalCloseShaves: 0,
    totalVaults: 0,
    totalDecoys: 0,
    feathersLost: 0,
  };
}

export function sampleRunTelemetry(telemetry, state, dt) {
  telemetry.elapsedSec += dt;
  const idx = Math.min(3, Math.max(0, state.stageIndex || 0));
  telemetry.stageTimes[idx] += dt;
  telemetry.sampleTimer += dt;

  if (telemetry.sampleTimer >= 0.75) {
    telemetry.sampleTimer -= 0.75;
    telemetry.samples.push({
      t: Number(telemetry.elapsedSec.toFixed(1)),
      meters: state.meters,
      jedDist: Math.round(Math.max(0, state.turkeyX - state.farmerX)),
      streak: state.streak || 1,
    });
    if (telemetry.samples.length > 140) telemetry.samples.shift();
  }
}

export function summarizeTelemetry(telemetry) {
  const minJedDist = telemetry.samples.reduce((m, s) => Math.min(m, s.jedDist), 999);
  return {
    elapsedSec: Number(telemetry.elapsedSec.toFixed(1)),
    stageTimes: telemetry.stageTimes.map((t) => Number(t.toFixed(1))),
    samples: telemetry.samples,
    closestCallPx: minJedDist === 999 ? 0 : minJedDist,
    totalCloseShaves: telemetry.totalCloseShaves,
    totalVaults: telemetry.totalVaults,
    totalDecoys: telemetry.totalDecoys,
    feathersLost: telemetry.feathersLost,
  };
}
