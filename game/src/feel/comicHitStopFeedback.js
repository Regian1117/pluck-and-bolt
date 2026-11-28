export function createHitStopFeedback() { return { freezeTimer: 0, shakeMag: 0, shakeX: 0, shakeY: 0, flashAlpha: 0 }; }

export function triggerHitStop(feedback, freezeSec = 0.045, shake = 8, flash = 0.25) {
  const fb = feedback;
  fb.freezeTimer = Math.max(fb.freezeTimer, freezeSec); fb.shakeMag = Math.max(fb.shakeMag, shake); fb.flashAlpha = Math.max(fb.flashAlpha, flash);
}

export function updateHitStopFeedback(feedback, dt, stepIndex = 0) {
  const fb = feedback;
  let frozen = false;
  if (fb.freezeTimer > 0) { fb.freezeTimer = Math.max(0, fb.freezeTimer - dt); frozen = true; }
  if (fb.shakeMag > 0.2) {
    fb.shakeX = Math.sin(stepIndex * 2.7) * fb.shakeMag;
    fb.shakeY = Math.cos(stepIndex * 3.4) * fb.shakeMag * 0.7;
    fb.shakeMag *= Math.pow(0.06, dt);
  } else { fb.shakeMag = 0; fb.shakeX = 0; fb.shakeY = 0; }
  fb.flashAlpha = Math.max(0, fb.flashAlpha - dt * 1.9);
  return { frozen };
}
