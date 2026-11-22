let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function tone(freq: number, durationMs: number, type: OscillatorType = 'sine', volume = 0.06, delaySec = 0): void {
  const ctx = getCtx();
  if (!ctx) return;
  try {
    const start = ctx.currentTime + delaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(volume, start);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationMs / 1000 + 0.02);
  } catch {
    // ignore audio failure
  }
}

export const gameAudio = {
  pop(muted: boolean) {
    if (muted) return;
    tone(580, 75, 'triangle', 0.07);
    tone(760, 85, 'sine', 0.05, 0.04);
  },
  slide(muted: boolean) {
    if (muted) return;
    tone(320, 45, 'sine', 0.04);
  },
  match(muted: boolean) {
    if (muted) return;
    tone(523.25, 90, 'triangle', 0.06, 0);
    tone(659.25, 110, 'triangle', 0.06, 0.06);
  },
  signal(muted: boolean) {
    if (muted) return;
    tone(880, 110, 'sine', 0.08);
  },
  win(muted: boolean) {
    if (muted) return;
    tone(523.25, 110, 'triangle', 0.07, 0);
    tone(659.25, 110, 'triangle', 0.07, 0.09);
    tone(783.99, 140, 'triangle', 0.08, 0.18);
    tone(1046.5, 220, 'triangle', 0.08, 0.28);
  },
  gameOver(muted: boolean) {
    if (muted) return;
    tone(330, 120, 'sawtooth', 0.045, 0);
    tone(220, 220, 'sawtooth', 0.045, 0.11);
  },
};
