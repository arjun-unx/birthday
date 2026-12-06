/**
 * An original, generative music-box lullaby made with the Web Audio API.
 * No audio files and no copyrighted music: every note is synthesised in the browser.
 */

const NOTE: Record<string, number> = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
  C3: 130.81, F3: 174.61, G3: 196.0, A3: 220.0,
};

// I – vi – IV – V in C major, arpeggiated, with a gentle melody on top.
const BARS: { bass: string; arp: string[]; melody: (string | null)[] }[] = [
  { bass: "C3", arp: ["C4", "E4", "G4", "C5"], melody: ["E5", null, "G5", null, "E5", null, "D5", null] },
  { bass: "A3", arp: ["A4", "C5", "E5", "C5"], melody: ["C5", null, null, "E5", "D5", null, "C5", null] },
  { bass: "F3", arp: ["F4", "A4", "C5", "A4"], melody: ["A5", null, "G5", null, "F5", null, "E5", null] },
  { bass: "G3", arp: ["G4", "B4", "D5", "B4"], melody: ["D5", null, null, null, "G4", null, null, null] },
];

const STEP = 0.32; // seconds per eighth note

export class MusicBox {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private nextTime = 0;
  private step = 0;
  private muted = false;
  playing = false;
  private listeners = new Set<() => void>();

  /** Subscribe to play/pause/mute changes (so every control shows the real state). */
  subscribe(fn: () => void) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }
  private emit() {
    this.listeners.forEach((l) => l());
  }
  get isMuted() {
    return this.muted;
  }

  private init() {
    if (this.ctx) return;
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ctx = new Ctx();
    const master = ctx.createGain();
    master.gain.value = this.muted ? 0 : 0.16;

    // simple generated reverb
    const len = ctx.sampleRate * 2.6;
    const impulse = ctx.createBuffer(2, len, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = impulse.getChannelData(c);
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
    }
    const verb = ctx.createConvolver();
    verb.buffer = impulse;
    const wet = ctx.createGain();
    wet.gain.value = 0.45;
    master.connect(ctx.destination);
    master.connect(verb);
    verb.connect(wet);
    wet.connect(ctx.destination);
    this.ctx = ctx;
    this.master = master;
  }

  private note(freq: number, time: number, vel: number, len = 1.8) {
    const ctx = this.ctx!;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, time);
    g.gain.linearRampToValueAtTime(vel, time + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0001, time + len);
    g.connect(this.master!);
    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = "triangle";
    o2.frequency.value = freq * 2.01;
    const g2 = ctx.createGain();
    g2.gain.value = 0.18;
    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    o1.start(time);
    o2.start(time);
    o1.stop(time + len + 0.05);
    o2.stop(time + len + 0.05);
  }

  private schedule = () => {
    const ctx = this.ctx!;
    while (this.nextTime < ctx.currentTime + 0.6) {
      const bar = BARS[Math.floor(this.step / 8) % BARS.length];
      const i = this.step % 8;
      if (i === 0) this.note(NOTE[bar.bass], this.nextTime, 0.28, 3);
      this.note(NOTE[bar.arp[i % 4]], this.nextTime, 0.1, 1.4);
      const m = bar.melody[i];
      if (m) this.note(NOTE[m], this.nextTime, 0.22, 2.2);
      this.nextTime += STEP;
      this.step++;
    }
  };

  /**
   * Starts the music. Call it directly from a tap/click handler: iOS Safari only
   * lets audio start inside a user gesture. Resolves true only if audio is really running.
   */
  async play(): Promise<boolean> {
    this.init();
    const ctx = this.ctx!;
    try {
      if (ctx.state !== "running") await ctx.resume();
    } catch {
      /* resume refused */
    }
    if (ctx.state !== "running") {
      this.playing = false;
      this.emit();
      return false;
    }
    if (!this.timer) {
      this.nextTime = ctx.currentTime + 0.1;
      this.timer = setInterval(this.schedule, 150);
    }
    this.playing = true;
    this.emit();
    return true;
  }

  pause() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null;
    this.playing = false;
    this.ctx?.suspend();
    this.emit();
  }

  setMuted(m: boolean) {
    this.muted = m;
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.16, this.ctx.currentTime, 0.1);
    this.emit();
  }
}

let shared: MusicBox | null = null;
export function getMusicBox() {
  if (!shared) shared = new MusicBox();
  return shared;
}
