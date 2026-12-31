// Gentle music-box lullaby + soft celebratory chimes synthesized with Web Audio (no audio files needed).

type ChordVoice = { bass: number; tones: [number, number] };

const CHORDS: Record<string, ChordVoice> = {
  D: { bass: 50, tones: [57, 62] },
  Bm: { bass: 47, tones: [54, 59] },
  G: { bass: 43, tones: [55, 59] },
  A: { bass: 45, tones: [57, 61] },
  Fsm: { bass: 42, tones: [57, 61] },
};

const PROGRESSION = ["D", "Bm", "G", "A", "D", "Fsm", "G", "A", "Bm", "G", "D", "A", "G", "A", "D", "D"];

// 16 bars in 3/4 (48 beats). null = sustain/rest.
const MELODY: (number | null)[] = [
  78, null, 76,
  74, null, null,
  79, null, 78,
  76, null, 73,
  74, null, 78,
  81, null, 78,
  79, null, 76,
  76, null, 69,
  71, 74, 78,
  79, null, 78,
  76, 78, 76,
  73, null, null,
  74, 76, 78,
  79, null, 76,
  78, null, 74,
  74, null, null,
];

function midiToFreq(midi: number): number {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

export class MusicBox {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private musicBus: GainNode | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private nextTime = 0;
  private beatIndex = 0;
  private playing = false;

  get isPlaying(): boolean {
    return this.playing;
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    const AudioCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return null;
    if (!this.ctx) {
      this.ctx = new AudioCtor();
    }
    if (this.ctx.state === "suspended") {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private createBell(ctx: AudioContext, dest: AudioNode, time: number, midi: number, volume: number, decay: number) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(midiToFreq(midi), time);

    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(Math.max(0.0002, volume), time + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + decay);

    osc.connect(gain);
    gain.connect(dest);
    osc.start(time);
    osc.stop(time + decay + 0.05);

    // Metallic "tine" overtone for music-box character
    const overtone = ctx.createOscillator();
    const overtoneGain = ctx.createGain();
    overtone.type = "sine";
    overtone.frequency.setValueAtTime(midiToFreq(midi) * 3, time);
    overtoneGain.gain.setValueAtTime(0.0001, time);
    overtoneGain.gain.exponentialRampToValueAtTime(Math.max(0.0001, volume * 0.14), time + 0.008);
    overtoneGain.gain.exponentialRampToValueAtTime(0.0001, time + 0.28);
    overtone.connect(overtoneGain);
    overtoneGain.connect(dest);
    overtone.start(time);
    overtone.stop(time + 0.35);
  }

  start(): void {
    if (this.playing) return;
    const ctx = this.ensureContext();
    if (!ctx) return;

    this.master = ctx.createGain();
    this.master.gain.setValueAtTime(0.0001, ctx.currentTime);
    this.master.gain.exponentialRampToValueAtTime(0.5, ctx.currentTime + 1.4);
    this.master.connect(ctx.destination);

    this.musicBus = ctx.createGain();
    this.musicBus.gain.value = 0.55;

    // Gentle echo/reverb-like space
    const delay = ctx.createDelay(1.0);
    delay.delayTime.value = 0.31;
    const feedback = ctx.createGain();
    feedback.gain.value = 0.28;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 2300;
    const wet = ctx.createGain();
    wet.gain.value = 0.34;

    this.musicBus.connect(this.master);
    this.musicBus.connect(delay);
    delay.connect(filter);
    filter.connect(feedback);
    feedback.connect(delay);
    filter.connect(wet);
    wet.connect(this.master);

    this.beatIndex = 0;
    this.nextTime = ctx.currentTime + 0.12;
    this.playing = true;
    this.schedule();
    this.timer = setInterval(() => this.schedule(), 100);
  }

  private schedule(): void {
    if (!this.ctx || !this.musicBus || !this.playing) return;
    const beatDuration = 60 / 86; // gentle 3/4 waltz tempo
    const lookahead = 0.35;

    while (this.nextTime < this.ctx.currentTime + lookahead) {
      const idx = this.beatIndex % MELODY.length;
      const bar = Math.floor(idx / 3) % PROGRESSION.length;
      const beatInBar = idx % 3;
      const chord = CHORDS[PROGRESSION[bar]];

      // Waltz accompaniment: soft bass on beat 1, light chord tones on 2 and 3
      if (beatInBar === 0) {
        this.createBell(this.ctx, this.musicBus, this.nextTime, chord.bass, 0.075, 2.2);
      } else {
        this.createBell(this.ctx, this.musicBus, this.nextTime, chord.tones[beatInBar - 1], 0.032, 1.3);
      }

      const note = MELODY[idx];
      if (note !== null) {
        this.createBell(this.ctx, this.musicBus, this.nextTime, note, 0.14, 2.1);
      }

      this.nextTime += beatDuration;
      this.beatIndex += 1;
    }
  }

  stop(): void {
    this.playing = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx && this.master) {
      const now = this.ctx.currentTime;
      const oldMaster = this.master;
      try {
        oldMaster.gain.cancelScheduledValues(now);
        oldMaster.gain.setValueAtTime(Math.max(0.0001, oldMaster.gain.value), now);
        oldMaster.gain.exponentialRampToValueAtTime(0.0001, now + 0.6);
        setTimeout(() => {
          try {
            oldMaster.disconnect();
          } catch {
            // already disconnected
          }
        }, 700);
      } catch {
        // ignore
      }
    }
    this.master = null;
    this.musicBus = null;
  }

  playChime(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const dest = ctx.destination;
    const notes = [74, 78, 81, 86, 88, 90];
    const start = ctx.currentTime + 0.02;
    notes.forEach((n, i) => {
      this.createBell(ctx, dest, start + i * 0.085, n, 0.075, 2.4);
    });
  }

  playStamp(): void {
    const ctx = this.ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(170, now);
    osc.frequency.exponentialRampToValueAtTime(62, now + 0.12);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.16, now + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.22);
  }

  dispose(): void {
    this.stop();
    if (this.ctx) {
      setTimeout(() => {
        void this.ctx?.close().catch(() => undefined);
      }, 800);
      this.ctx = null;
    }
  }
}
