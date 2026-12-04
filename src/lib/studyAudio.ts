import type { StudyRoomTrackId } from '../types';

export interface StudyTrackMeta {
  id: StudyRoomTrackId;
  title: string;
  titleBn: string;
  subtitle: string;
  subtitleBn: string;
  bpm: number;
}

export const STUDY_ROOM_TRACKS: readonly StudyTrackMeta[] = [
  {
    id: 'lofi_rain',
    title: 'Lo-Fi Rain & Rhodes',
    titleBn: 'লো-ফাই বৃষ্টি ও রোডস',
    subtitle: 'Warm mellow chords + soft rain ambience',
    subtitleBn: 'হালকা বৃষ্টির শব্দ ও শান্ত কর্ড',
    bpm: 72,
  },
  {
    id: 'piano_night',
    title: 'Midnight Study Keys',
    titleBn: 'রাতের পিয়ানো',
    subtitle: 'Soft felt-piano arpeggios for late revision',
    subtitleBn: 'গভীর রাতে পড়ার জন্য মৃদু পিয়ানো সুর',
    bpm: 64,
  },
  {
    id: 'synth_focus',
    title: 'Alpha Deep Focus',
    titleBn: 'আলফা ডিপ ফোকাস',
    subtitle: 'Steady warm harmonic pad for STEM problem-solving',
    subtitleBn: 'গণিত ও বিজ্ঞানের জন্য স্থির ফোকাস প্যাড',
    bpm: 60,
  },
  {
    id: 'brown_noise',
    title: 'Library Brown Noise',
    titleBn: 'লাইব্রেরি ব্রাউন নয়েজ',
    subtitle: 'Velvety low-frequency blanket to mask distractions',
    subtitleBn: 'মনোযোগ ধরে রাখতে শান্ত ব্রাউন নয়েজ',
    bpm: 0,
  },
  {
    id: 'silent',
    title: 'Silent Co-Working',
    titleBn: 'নীরব কো-ওয়ার্কিং',
    subtitle: 'Zero audio — synchronized timer & accountability only',
    subtitleBn: 'শব্দহীন নীরব পড়াশোনা — শুধু টাইমার ও লক্ষ্য',
    bpm: 0,
  },
] as const;

const RHODES_PROGRESSION: number[][] = [
  [174.61, 220.0, 261.63, 329.63], // Fmaj7
  [164.81, 196.0, 246.94, 293.66], // Em7
  [146.83, 174.61, 220.0, 261.63], // Dm7
  [130.81, 164.81, 196.0, 246.94], // Cmaj7
];

const PIANO_ARPEGGIO = [
  261.63, 329.63, 392.0, 493.88,
  293.66, 349.23, 440.0, 523.25,
  220.0, 261.63, 329.63, 392.0,
  196.0, 246.94, 293.66, 392.0,
];

class StudyRoomAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeNodes: AudioNode[] = [];
  private schedulerTimer: number | null = null;
  private activeTrack: StudyRoomTrackId = 'silent';
  private playing = false;
  private volume = 0.45;
  private stepCounter = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const Ctor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      this.ctx = new Ctor();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.setValueAtTime(this.volume, this.ctx.currentTime);
      this.masterGain.connect(this.ctx.destination);
    }
    return this.ctx;
  }

  public isRunning(): boolean {
    return Boolean(this.ctx && this.ctx.state === 'running');
  }

  public async unlock(): Promise<boolean> {
    const ctx = this.ensureContext();
    if (!ctx) return false;
    if (ctx.state === 'suspended') {
      try {
        await ctx.resume();
      } catch {
        return false;
      }
    }
    return ctx.state === 'running';
  }

  public setVolume(nextVol: number): void {
    this.volume = Math.max(0, Math.min(1, nextVol));
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  private clearActiveSources(): void {
    if (this.schedulerTimer !== null) {
      window.clearInterval(this.schedulerTimer);
      this.schedulerTimer = null;
    }
    for (const node of this.activeNodes) {
      try {
        const stoppable = node as AudioNode & { stop?: () => void };
        if (typeof stoppable.stop === 'function') {
          stoppable.stop();
        }
        node.disconnect();
      } catch {
        // Ignore already-stopped nodes
      }
    }
    this.activeNodes = [];
  }

  private createBrownNoiseBuffer(ctx: AudioContext, seconds = 6): AudioBuffer {
    const sampleRate = ctx.sampleRate;
    const length = sampleRate * seconds;
    const buffer = ctx.createBuffer(1, length, sampleRate);
    const data = buffer.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.8;
    }
    return buffer;
  }

  private playWarmNote(
    ctx: AudioContext,
    dest: AudioNode,
    freq: number,
    durationSec: number,
    gainPeak: number,
    wave: OscillatorType = 'sine'
  ): void {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const env = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(freq, now);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.min(1800, freq * 3.2), now);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(gainPeak, now + 0.09);
    env.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(filter);
    filter.connect(env);
    env.connect(dest);

    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  }

  private startTrackGraph(trackId: StudyRoomTrackId, elapsedRoomSec: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    this.clearActiveSources();
    this.activeTrack = trackId;

    if (trackId === 'silent') {
      return;
    }

    if (trackId === 'brown_noise' || trackId === 'lofi_rain') {
      const source = ctx.createBufferSource();
      source.buffer = this.createBrownNoiseBuffer(ctx, 8);
      source.loop = true;

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(trackId === 'brown_noise' ? 320 : 620, ctx.currentTime);

      const noiseGain = ctx.createGain();
      noiseGain.gain.setValueAtTime(trackId === 'brown_noise' ? 0.36 : 0.14, ctx.currentTime);

      source.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(this.masterGain);
      source.start();
      this.activeNodes.push(source, filter, noiseGain);
    }

    if (trackId === 'lofi_rain') {
      const dest = this.masterGain;
      this.stepCounter = Math.max(0, Math.floor(elapsedRoomSec / 3.5));
      const triggerChord = () => {
        if (!this.playing || !this.ctx || this.ctx.state !== 'running') return;
        const chord = RHODES_PROGRESSION[this.stepCounter % RHODES_PROGRESSION.length];
        this.stepCounter += 1;
        chord.forEach((freq, idx) => {
          window.setTimeout(() => {
            if (!this.playing || !this.ctx) return;
            this.playWarmNote(this.ctx, dest, freq, 3.2, 0.055, 'triangle');
          }, idx * 45);
        });
      };
      triggerChord();
      this.schedulerTimer = window.setInterval(triggerChord, 3500);
    } else if (trackId === 'piano_night') {
      const dest = this.masterGain;
      this.stepCounter = Math.max(0, Math.floor(elapsedRoomSec / 0.9));
      const triggerNote = () => {
        if (!this.playing || !this.ctx || this.ctx.state !== 'running') return;
        const freq = PIANO_ARPEGGIO[this.stepCounter % PIANO_ARPEGGIO.length];
        this.stepCounter += 1;
        this.playWarmNote(this.ctx, dest, freq, 1.9, 0.075, 'sine');
        if (this.stepCounter % 4 === 1) {
          this.playWarmNote(this.ctx, dest, freq * 0.5, 2.8, 0.05, 'triangle');
        }
      };
      triggerNote();
      this.schedulerTimer = window.setInterval(triggerNote, 900);
    } else if (trackId === 'synth_focus') {
      const padGain = ctx.createGain();
      padGain.gain.setValueAtTime(0.06, ctx.currentTime);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(480, ctx.currentTime);

      padGain.connect(filter);
      filter.connect(this.masterGain);

      const freqs = [110, 164.81, 220, 220.6];
      for (const f of freqs) {
        const osc = ctx.createOscillator();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(f, ctx.currentTime);
        osc.connect(padGain);
        osc.start();
        this.activeNodes.push(osc);
      }
      this.activeNodes.push(padGain, filter);
    }
  }

  public async sync(params: {
    playing: boolean;
    trackId: StudyRoomTrackId;
    elapsedSec: number;
    volume: number;
    allowStartAttempt?: boolean;
  }): Promise<boolean> {
    this.setVolume(params.volume);

    if (!params.playing || params.trackId === 'silent') {
      this.playing = false;
      this.activeTrack = params.trackId;
      this.clearActiveSources();
      return true;
    }

    const ctx = this.ensureContext();
    if (!ctx) return false;

    if (ctx.state === 'suspended' && params.allowStartAttempt) {
      try {
        await ctx.resume();
      } catch {
        // Autoplay policy requires direct user click
      }
    }

    if (ctx.state !== 'running') {
      return false;
    }

    const needsRestart = !this.playing || this.activeTrack !== params.trackId;
    this.playing = true;
    if (needsRestart) {
      this.startTrackGraph(params.trackId, params.elapsedSec);
    }
    return true;
  }

  public stop(): void {
    this.playing = false;
    this.clearActiveSources();
  }

  public playCompletionBell(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain || ctx.state !== 'running') return;
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((f, idx) => {
      window.setTimeout(() => {
        if (!this.ctx || !this.masterGain) return;
        this.playWarmNote(this.ctx, this.masterGain, f, 1.4, 0.14, 'triangle');
      }, idx * 140);
    });
  }
}

export const studyAudioEngine = new StudyRoomAudioEngine();
