export function createAudioMixer() {
  let ctx = null; let master = null; let music = null; let sfx = null; let muted = false;

  function ensureContext() {
    if (ctx) return ctx;
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC(); master = ctx.createGain(); music = ctx.createGain(); sfx = ctx.createGain();
      music.gain.value = 0.24; sfx.gain.value = 0.45;
      music.connect(master); sfx.connect(master); master.connect(ctx.destination);
      master.gain.value = muted ? 0 : 0.8;
      return ctx;
    } catch { return null; }
  }

  return {
    unlock() { const a = ensureContext(); if (a && a.state === 'suspended') a.resume().catch(() => {}); return a; },
    setMuted(next) { muted = Boolean(next); if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : 0.8, ctx.currentTime, 0.02); return muted; },
    toggleMute() { return this.setMuted(!muted); },
    isMuted: () => muted, getContext: () => ctx, getMusicBus: () => music, getSfxBus: () => sfx,
  };
}
