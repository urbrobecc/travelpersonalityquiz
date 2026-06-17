// Tiny synthesized sound effects via the Web Audio API (no audio files).
// Subtle, playful, and easily muted.

class SoundEngine {
  private ctx: AudioContext | null = null;
  private gain: GainNode | null = null;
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
      this.gain = this.ctx.createGain();
      this.gain.gain.value = 0.14;
      this.gain.connect(this.ctx.destination);
    }
    if (this.ctx.state === "suspended") void this.ctx.resume();
    return this.ctx;
  }

  get muted() {
    return this._muted;
  }

  setMuted(v: boolean) {
    this._muted = v;
    if (this.gain) this.gain.gain.value = v ? 0 : 0.14;
  }

  toggle() {
    this.setMuted(!this._muted);
    return this._muted;
  }

  unlock() {
    this.ensure();
  }

  private tone(
    freq: number,
    dur: number,
    type: OscillatorType = "square",
    delay = 0,
    vol = 1,
    glideTo?: number
  ) {
    const ctx = this.ensure();
    if (!ctx || !this.gain || this._muted) return;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    const t0 = ctx.currentTime + delay;
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (glideTo) osc.frequency.exponentialRampToValueAtTime(glideTo, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(this.gain);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  }

  hover() {
    this.tone(560, 0.05, "triangle", 0, 0.4);
  }

  click() {
    this.tone(680, 0.07, "square", 0, 0.6);
  }

  // Mario-ish "boing" jump.
  jump() {
    this.tone(330, 0.16, "square", 0, 0.6, 760);
  }

  reveal() {
    this.tone(523.25, 0.09, "triangle", 0, 0.5);
    this.tone(783.99, 0.1, "triangle", 0.05, 0.4);
  }

  coin() {
    this.tone(987.77, 0.07, "square", 0, 0.5);
    this.tone(1318.51, 0.12, "square", 0.06, 0.45);
  }

  win() {
    const seq: [number, number][] = [
      [523.25, 0],
      [659.25, 0.12],
      [783.99, 0.24],
      [1046.5, 0.38],
      [1318.51, 0.54],
    ];
    seq.forEach(([f, d]) => this.tone(f, 0.22, "square", d, 0.5));
  }
}

export const sound = new SoundEngine();
