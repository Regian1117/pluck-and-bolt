export function createComicFoleySynth(mixer) {
  function tone(freqStart, freqEnd, dur, type = 'triangle', vol = 0.28) {
    const ctx = mixer.getContext();
    const bus = mixer.getSfxBus();
    if (!ctx || !bus || mixer.isMuted()) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(Math.max(40, freqStart), now);
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, freqEnd), now + dur);
    gain.gain.setValueAtTime(vol, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    gobble() {
      tone(520, 390, 0.08, 'sawtooth', 0.18);
      setTimeout(() => tone(470, 610, 0.11, 'triangle', 0.2), 65);
    },
    flutter() {
      tone(280, 560, 0.12, 'sine', 0.22);
    },
    decoy() {
      tone(420, 790, 0.14, 'triangle', 0.22);
    },
    hide() {
      tone(290, 145, 0.15, 'sine', 0.22);
    },
    closeShave() {
      tone(640, 980, 0.13, 'triangle', 0.24);
    },
    slip() {
      tone(540, 180, 0.24, 'sawtooth', 0.2);
    },
    hit() {
      tone(240, 75, 0.26, 'sawtooth', 0.34);
    },
    bell() {
      tone(880, 860, 0.32, 'sine', 0.26);
    },
    victory() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        setTimeout(() => tone(f, f * 1.02, 0.22, 'triangle', 0.24), idx * 95);
      });
    },
    caught() {
      tone(210, 92, 0.45, 'sawtooth', 0.3);
    },
  };
}
