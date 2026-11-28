export function createHitStopFeedback() {
  return {
    freezeTimer: 0,
    shakeMag: 0,
    shakeX: 0,
    shakeY: 0,
    flashAlpha: 0,
  };
}

export function triggerHitStop(feedback, freezeSec = 0.045, shake = 8, flash = 0.25) {
  feedback.freezeTimer = Math.max(feedback.freezeTimer, freezeSec);
  feedback.shakeMag = Math.max(feedback.shakeMag, shake);
  feedback.flashAlpha = Math.max(feedback.flashAlpha, flash);
}

export function updateHitStopFeedback(feedback, dt, stepIndex = 0) {
  let frozen = false;
  if (feedback.freezeTimer > 0) {
    feedback.freezeTimer = Math.max(0, feedback.freezeTimer - dt);
    frozen = true;
  }

  if (feedback.shakeMag > 0.2) {
    feedback.shakeX = Math.sin(stepIndex * 2.7) * feedback.shakeMag;
    feedback.shakeY = Math.cos(stepIndex * 3.4) * feedback.shakeMag * 0.7;
    feedback.shakeMag *= Math.pow(0.06, dt);
  } else {
    feedback.shakeMag = 0;
    feedback.shakeX = 0;
    feedback.shakeY = 0;
  }

  feedback.flashAlpha = Math.max(0, feedback.flashAlpha - dt * 1.9);
  return { frozen };
}
