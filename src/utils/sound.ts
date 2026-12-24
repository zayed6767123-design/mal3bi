let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  gainValue = 0.06,
  delay = 0
) {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainValue, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export const sfx = {
  tap(enabled: boolean) {
    if (!enabled) return;
    playTone(520, 0.07, 'triangle', 0.035);
  },
  reveal(enabled: boolean) {
    if (!enabled) return;
    playTone(392, 0.14, 'triangle', 0.05, 0);
    playTone(523.25, 0.18, 'triangle', 0.05, 0.07);
    playTone(659.25, 0.28, 'sine', 0.055, 0.14);
  },
  lockBid(enabled: boolean) {
    if (!enabled) return;
    playTone(440, 0.09, 'sine', 0.05, 0);
    playTone(660, 0.15, 'triangle', 0.045, 0.06);
  },
  sold(enabled: boolean) {
    if (!enabled) return;
    playTone(293.66, 0.16, 'triangle', 0.06, 0);
    playTone(440, 0.22, 'triangle', 0.06, 0.08);
    playTone(587.33, 0.32, 'sine', 0.07, 0.16);
  },
  tie(enabled: boolean) {
    if (!enabled) return;
    playTone(330, 0.14, 'sawtooth', 0.025, 0);
    playTone(311, 0.2, 'sawtooth', 0.025, 0.12);
  },
  victory(enabled: boolean) {
    if (!enabled) return;
    playTone(392, 0.18, 'triangle', 0.06, 0);
    playTone(493.88, 0.18, 'triangle', 0.06, 0.1);
    playTone(587.33, 0.22, 'triangle', 0.06, 0.2);
    playTone(783.99, 0.55, 'sine', 0.075, 0.32);
  },
};
