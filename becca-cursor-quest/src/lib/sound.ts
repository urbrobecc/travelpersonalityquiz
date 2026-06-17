// Lightweight synthesized game sounds via the Web Audio API.
// No external/copyrighted audio assets — everything is generated on the fly.

type Wave = OscillatorType;

class SoundEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private _muted = false;

  private ensure(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AC =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.18;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  get muted() {
    return this._muted;
  }

  setMuted(value: boolean) {
    this._muted = value;
    if (this.master) this.master.gain.value = value ? 0 : 0.18;
  }

  toggleMuted() {
    this.setMuted(!this._muted);
    return this._muted;
  }

  // Unlock audio on first user gesture (autoplay policies).
  unlock() {
    this.ensure();
  }

  private blip(
    freq: number,
    duration: number,
    type: Wave = "square",
    delay = 0,
    vol = 1
  ) {
    const ctx = this.ensure();
    if (!ctx || !this.master || this._muted) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = ctx.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(vol, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);
    osc.connect(gain);
    gain.connect(this.master);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  hover() {
    this.blip(520, 0.06, "triangle", 0, 0.5);
  }

  click() {
    this.blip(660, 0.08, "square", 0, 0.7);
    this.blip(990, 0.06, "square", 0.04, 0.5);
  }

  // Rising arpeggio for advancing worlds.
  next() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => this.blip(n, 0.12, "square", i * 0.07, 0.6));
  }

  // Bright sparkle for collecting a power-up.
  collect() {
    this.blip(880, 0.08, "triangle", 0, 0.6);
    this.blip(1318.5, 0.1, "triangle", 0.06, 0.5);
    this.blip(1760, 0.12, "triangle", 0.12, 0.4);
  }

  // Soft confirm when revealing a location/initiative.
  reveal() {
    this.blip(440, 0.1, "sine", 0, 0.5);
    this.blip(660, 0.12, "sine", 0.06, 0.4);
  }

  // Triumphant fanfare for the final scorecard.
  fanfare() {
    const seq: [number, number][] = [
      [523.25, 0],
      [659.25, 0.12],
      [783.99, 0.24],
      [1046.5, 0.36],
      [783.99, 0.5],
      [1046.5, 0.62],
      [1318.5, 0.78],
    ];
    seq.forEach(([f, d]) => this.blip(f, 0.22, "square", d, 0.55));
  }

  // Ticking tally used for animated score bars.
  tally() {
    this.blip(1200, 0.03, "square", 0, 0.25);
  }

  start() {
    this.blip(392, 0.1, "square", 0, 0.6);
    this.blip(523.25, 0.1, "square", 0.08, 0.6);
    this.blip(659.25, 0.14, "square", 0.16, 0.6);
    this.blip(880, 0.2, "square", 0.26, 0.6);
  }
}

export const sound = new SoundEngine();
