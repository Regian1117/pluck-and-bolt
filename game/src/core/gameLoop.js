export function createGameLoop({ fixedDt = 1 / 60, maxFrameDt = 0.05, update, render }) {
  let rafId = 0;
  let running = false;
  let paused = false;
  let lastTime = 0;
  let accumulator = 0;
  let totalSteps = 0;

  function stepOnce(dt = fixedDt) {
    totalSteps += 1;
    update(dt, totalSteps);
  }

  function frame(now) {
    if (!running) return;
    if (!lastTime) lastTime = now;
    const rawDt = Math.min(maxFrameDt, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;

    if (!paused) {
      accumulator += rawDt;
      let guard = 0;
      while (accumulator >= fixedDt && guard < 4) {
        stepOnce(fixedDt);
        accumulator -= fixedDt;
        guard += 1;
      }
      if (guard >= 4) accumulator = 0;
    }

    render(accumulator / fixedDt, paused);
    rafId = requestAnimationFrame(frame);
  }

  return {
    start() {
      if (running) return;
      running = true;
      lastTime = 0;
      accumulator = 0;
      rafId = requestAnimationFrame(frame);
    },
    stop() {
      running = false;
      if (rafId) cancelAnimationFrame(rafId);
      rafId = 0;
    },
    setPaused(nextPaused) {
      paused = Boolean(nextPaused);
      if (!paused) lastTime = 0;
    },
    isPaused() {
      return paused;
    },
    stepOnce,
    stepMany(count, dt = fixedDt) {
      for (let i = 0; i < count; i += 1) stepOnce(dt);
    },
    getStepCount() {
      return totalSteps;
    },
  };
}
