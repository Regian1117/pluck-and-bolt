export function createAudioMixer() {
  let ctx = null;
  let masterGain = null;
  let musicGain = null;
  let sfxGain = null;
  let muted = false;

  function ensureContext() {
    if (ctx) return ctx;
    const AudioCtx = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!AudioCtx) return null;
    try {
      ctx = new AudioCtx();
      masterGain = ctx.createGain();
      musicGain = ctx.createGain();
      sfxGain = ctx.createGain();
      musicGain.gain.value = 0.24;
      sfxGain.gain.value = 0.45;
      musicGain.connect(masterGain);
      sfxGain.connect(masterGain);
      masterGain.connect(ctx.destination);
      masterGain.gain.value = muted ? 0 : 0.8;
      return ctx;
    } catch {
      return null;
    }
  }

  return {
    unlock() {
      const audio = ensureContext();
      if (audio && audio.state === 'suspended') audio.resume().catch(() => {});
      return audio;
    },
    setMuted(nextMuted) {
      muted = Boolean(nextMuted);
      if (masterGain && ctx) {
        masterGain.gain.setTargetAtTime(muted ? 0 : 0.8, ctx.currentTime, 0.02);
      }
      return muted;
    },
    toggleMute() {
      return this.setMuted(!muted);
    },
    isMuted: () => muted,
    getContext: () => ctx,
    getMusicBus: () => musicGain,
    getSfxBus: () => sfxGain,
  };
}
