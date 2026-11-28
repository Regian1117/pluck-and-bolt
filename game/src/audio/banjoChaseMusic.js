export function createBanjoChaseMusic(mixer) {
  let step = 0;
  let accum = 0;
  let playing = false;
  const SCALE = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];
  const MELODY = [0, 2, 4, 2, 5, 4, 2, 1, 0, 3, 4, 5, 7, 5, 4, 2];
  const BASS = [130.81, 0, 196.0, 0, 146.83, 0, 196.0, 0];

  function pluckNote(freq, dur, waveType, peakGain) {
    const ctx = mixer.getContext();
    const bus = mixer.getMusicBus();
    if (!ctx || !bus || mixer.isMuted() || freq <= 0) return;

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = waveType;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(peakGain, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
    osc.connect(gain);
    gain.connect(bus);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  }

  return {
    setPlaying(active) {
      playing = Boolean(active);
    },
    update(dt, dangerRatio = 0) {
      if (!playing || !mixer.getContext() || mixer.isMuted()) return;
      const bpm = 128 + dangerRatio * 58;
      const stepSec = 60 / bpm / 2;
      accum += dt;
      while (accum >= stepSec) {
        accum -= stepSec;
        const leadFreq = SCALE[MELODY[step % MELODY.length]];
        pluckNote(leadFreq, stepSec * 0.85, 'triangle', 0.16);
        const bassFreq = BASS[step % BASS.length];
        if (bassFreq > 0) {
          pluckNote(bassFreq, stepSec * 1.4, 'sawtooth', 0.08);
        }
        step = (step + 1) % 64;
      }
    },
  };
}
