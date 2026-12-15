// Synthesized WebAudio sound: wooden postal stamps, glass hint tones, a short fanfare.
// No audio files, no looping music — silence keeps the inspection concentrated, and every
// sound has a visual equivalent on screen. Initialised on the first player interaction.

let context = null;
let muted = false;
try {
  muted = localStorage.getItem('whale-mail-muted') === '1';
} catch {
  muted = false;
}

export function isMuted() {
  return muted;
}

export function toggleMuted() {
  muted = !muted;
  try {
    localStorage.setItem('whale-mail-muted', muted ? '1' : '0');
  } catch {
    // Private mode: the setting simply does not persist.
  }
  return muted;
}

function ensureContext() {
  if (!context) {
    const AudioCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtor) return null;
    context = new AudioCtor();
  }
  if (context.state === 'suspended') context.resume();
  return context;
}

function tone(frequency, startOffset, duration, type = 'sine', gain = 0.16) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, start);
  envelope.gain.setValueAtTime(0, start);
  envelope.gain.linearRampToValueAtTime(gain, start + 0.012);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + duration);
  oscillator.connect(envelope).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + duration + 0.05);
}

function stampThump(startOffset = 0, gain = 0.22) {
  const ctx = ensureContext();
  if (!ctx || muted) return;
  const start = ctx.currentTime + startOffset;
  const oscillator = ctx.createOscillator();
  const envelope = ctx.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(150, start);
  oscillator.frequency.exponentialRampToValueAtTime(62, start + 0.11);
  envelope.gain.setValueAtTime(gain, start);
  envelope.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
  oscillator.connect(envelope).connect(ctx.destination);
  oscillator.start(start);
  oscillator.stop(start + 0.18);
}

const PENTATONIC = [523.25, 587.33, 659.25, 783.99, 880.0];

export const sounds = {
  /** Wooden stamp, then a bright two-note bell that climbs with the streak. */
  find(streak = 1) {
    stampThump(0);
    const base = PENTATONIC[Math.min(Math.max(streak - 1, 0), PENTATONIC.length - 1)];
    tone(base, 0.03, 0.22, 'triangle', 0.18);
    tone(base * 1.5, 0.1, 0.26, 'triangle', 0.14);
    if (streak >= 4) tone(base * 2, 0.16, 0.3, 'sine', 0.1);
  },
  miss() {
    tone(196, 0, 0.13, 'triangle', 0.14);
    tone(147, 0.07, 0.16, 'triangle', 0.12);
  },
  hint() {
    tone(1046.5, 0, 0.2, 'sine', 0.1);
    tone(1318.5, 0.11, 0.26, 'sine', 0.1);
  },
  focus() {
    tone(1568, 0, 0.28, 'sine', 0.11);
  },
  tick() {
    tone(1174.7, 0, 0.06, 'square', 0.045);
  },
  warning() {
    tone(880, 0, 0.12, 'triangle', 0.1);
    tone(880, 0.18, 0.12, 'triangle', 0.1);
  },
  levelComplete() {
    stampThump(0.24, 0.26);
    [523.25, 659.25, 783.99].forEach((f, i) => tone(f, i * 0.11, 0.34, 'triangle', 0.16));
  },
  victory() {
    [523.25, 587.33, 659.25, 783.99, 1046.5].forEach((f, i) => tone(f, i * 0.13, 0.42, 'triangle', 0.17));
    stampThump(0.68, 0.28);
  },
  timeUp() {
    [392, 329.63, 261.63].forEach((f, i) => tone(f, i * 0.16, 0.34, 'triangle', 0.14));
  },
  ui() {
    tone(740, 0, 0.07, 'triangle', 0.08);
  },
};
