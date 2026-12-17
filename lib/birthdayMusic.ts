// Music-box "Happy Birthday" synthesised with the Web Audio API (no audio file needed).
// If /happy-birthday.mp3 exists in /public it is used instead.
type Note = [number, number]; // [midi, beats]
const G4 = 67, A4 = 69, B4 = 71, C5 = 72, D5 = 74, E5 = 76, F5 = 77, G5 = 79;
const TUNE: Note[] = [
  [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [C5, 1], [B4, 2],
  [G4, 0.75], [G4, 0.25], [A4, 1], [G4, 1], [D5, 1], [C5, 2],
  [G4, 0.75], [G4, 0.25], [G5, 1], [E5, 1], [C5, 1], [B4, 1], [A4, 1],
  [F5, 0.75], [F5, 0.25], [E5, 1], [C5, 1], [D5, 1], [C5, 3],
];
const BEAT = 0.62;
const hz = (m: number) => 440 * Math.pow(2, (m - 69) / 12);

export class BirthdayMusic {
  private ctx: AudioContext | null = null;
  private master!: GainNode;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private audio: HTMLAudioElement | null = null;
  private useFile: boolean | null = null;
  playing = false;

  private async detectFile() {
    if (this.useFile !== null) return this.useFile;
    try { this.useFile = (await fetch("/happy-birthday.mp3", { method: "HEAD" })).ok; } catch { this.useFile = false; }
    return this.useFile;
  }

  private init() {
    if (this.ctx) return;
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = 0;
    // soft reverb from generated noise impulse
    const len = this.ctx.sampleRate * 2.6, ir = this.ctx.createBuffer(2, len, this.ctx.sampleRate);
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6); }
    const verb = this.ctx.createConvolver(); verb.buffer = ir;
    const wet = this.ctx.createGain(); wet.gain.value = 0.45;
    this.master.connect(this.ctx.destination);
    this.master.connect(verb); verb.connect(wet); wet.connect(this.ctx.destination);
  }

  private note(m: number, t: number, dur: number, vol = 0.22) {
    const ctx = this.ctx!, f = hz(m);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(dur, 0.5) * 1.6);
    g.connect(this.master);
    [[1, 1], [2.0, 0.35], [4.01, 0.12], [5.9, 0.05]].forEach(([mult, amp]) => {
      const o = ctx.createOscillator(); o.type = "sine"; o.frequency.value = f * mult;
      const og = ctx.createGain(); og.gain.value = amp; o.connect(og); og.connect(g);
      o.start(t); o.stop(t + Math.max(dur, 0.5) * 1.7);
    });
  }

  private pad(m: number, t: number, dur: number) {
    const ctx = this.ctx!, g = ctx.createGain();
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(0.045, t + 0.5);
    g.gain.linearRampToValueAtTime(0, t + dur);
    g.connect(this.master);
    const o = ctx.createOscillator(); o.type = "triangle"; o.frequency.value = hz(m);
    o.connect(g); o.start(t); o.stop(t + dur + 0.1);
  }

  private loop = () => {
    if (!this.playing || !this.ctx) return;
    let t = this.ctx.currentTime + 0.1;
    const start = t;
    TUNE.forEach(([m, b]) => { this.note(m, t, b * BEAT); t += b * BEAT; });
    // gentle chords under the tune: C, C, G, C ... (one per ~line)
    const line = (start2: number, root: number, dur: number) => { [0, 4, 7].forEach((i) => this.pad(root + i, start2, dur)); };
    const total = t - start, q = total / 4;
    line(start, 48, q); line(start + q, 55 - 12, q); line(start + 2 * q, 48, q); line(start + 3 * q, 53 - 12 + 12, q);
    this.timer = setTimeout(this.loop, (total + 1.8) * 1000);
  };

  async start() {
    if (this.playing) return;
    this.playing = true;
    if (await this.detectFile()) {
      this.audio ??= Object.assign(new Audio("/happy-birthday.mp3"), { loop: true, volume: 0.7 });
      await this.audio.play().catch(() => {});
      return;
    }
    this.init();
    await this.ctx!.resume();
    const now = this.ctx!.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setValueAtTime(this.master.gain.value, now);
    this.master.gain.linearRampToValueAtTime(0.9, now + 0.6);
    this.loop();
  }

  stop() {
    if (!this.playing) return;
    this.playing = false;
    if (this.timer) clearTimeout(this.timer);
    this.audio?.pause();
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.master.gain.cancelScheduledValues(now);
      this.master.gain.setValueAtTime(this.master.gain.value, now);
      this.master.gain.linearRampToValueAtTime(0, now + 0.4);
      // suspend after fade; notes already scheduled are silenced by the master gain
      setTimeout(() => { if (!this.playing) this.ctx?.suspend(); }, 500);
    }
  }
}
