// Small synthesised UI sounds. Off by default, and silent until the visitor interacts.
const STORAGE_KEY = "portfolio-sound";
const MIN_GAP_MS = 40;

// Each note: [frequency in Hz, start offset, duration, peak volume, wave type]
const SOUNDS = {
  hover: [[1400, 0, 0.03, 0.02, "sine"]],
  select: [
    [440, 0, 0.09, 0.05, "triangle"],
    [660, 0.05, 0.12, 0.05, "triangle"],
  ],
  unlock: [
    [523.25, 0, 0.35, 0.05, "triangle"],
    [659.25, 0.08, 0.35, 0.05, "triangle"],
    [783.99, 0.16, 0.4, 0.05, "triangle"],
    [1046.5, 0.24, 0.7, 0.06, "sine"],
  ],
};

const listeners = new Set();
let context = null;
let lastPlayed = 0;
let interacted = false;
let enabled = false;

try {
  enabled = localStorage.getItem(STORAGE_KEY) === "on";
} catch {
  // Storage can be blocked; sound then lasts for this visit only.
}

if (typeof window !== "undefined") {
  const markInteracted = () => {
    interacted = true;
    window.removeEventListener("pointerdown", markInteracted, true);
    window.removeEventListener("keydown", markInteracted, true);
  };
  window.addEventListener("pointerdown", markInteracted, true);
  window.addEventListener("keydown", markInteracted, true);
}

export const isSoundOn = () => enabled;

export function setSoundOn(on) {
  enabled = Boolean(on);
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // See above.
  }
  listeners.forEach((fn) => fn(enabled));
}

/** Calls fn(isOn) on every change. Returns an unsubscribe function. */
export function subscribeSound(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** name: "hover" | "select" | "unlock" */
export function playSound(name) {
  const notes = SOUNDS[name];
  const AudioContext = window.AudioContext || window.webkitAudioContext;
  if (!enabled || !interacted || !notes || !AudioContext) return;
  if (name === "hover" && performance.now() - lastPlayed < MIN_GAP_MS) return;
  lastPlayed = performance.now();

  context ??= new AudioContext();
  if (context.state === "suspended") context.resume().catch(() => {});

  notes.forEach(([frequency, offset, duration, volume, type]) => {
    const start = context.currentTime + offset;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    oscillator.type = type;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    oscillator.connect(gain).connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + duration + 0.02);
  });
}
