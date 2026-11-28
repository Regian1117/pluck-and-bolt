export function createGameLoop({ fixedDt = 1 / 60, maxFrameDt = 0.05, update, render }) {
  let rafId = 0; let running = false; let paused = false; let lastTime = 0; let acc = 0; let totalSteps = 0;

  function stepOnce(dt = fixedDt) { totalSteps += 1; update(dt, totalSteps); }

  function frame(now) {
    if (!running) return;
    if (!lastTime) lastTime = now;
    const rawDt = Math.min(maxFrameDt, Math.max(0, (now - lastTime) / 1000));
    lastTime = now;
    if (!paused) {
      acc += rawDt;
      let g = 0;
      while (acc >= fixedDt && g < 4) { stepOnce(fixedDt); acc -= fixedDt; g += 1; }
      if (g >= 4) acc = 0;
    }
    render(acc / fixedDt, paused);
    rafId = requestAnimationFrame(frame);
  }

  return {
    start() { if (running) return; running = true; lastTime = 0; acc = 0; rafId = requestAnimationFrame(frame); },
    stop() { running = false; if (rafId) cancelAnimationFrame(rafId); rafId = 0; },
    setPaused(next) { paused = Boolean(next); if (!paused) lastTime = 0; },
    isPaused: () => paused,
    stepOnce,
    stepMany(count, dt = fixedDt) { for (let i = 0; i < count; i += 1) stepOnce(dt); },
    getStepCount: () => totalSteps,
  };
}
