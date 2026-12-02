import type { LangMode } from '../data/gameData';

class StorybookSoundEngine {
  private ctx: AudioContext | null = null;
  public muted = false;

  private getContext(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playTone(
    freq: number,
    duration: number,
    type: OscillatorType = 'sine',
    startTimeOffset = 0,
    volume = 0.15,
    endFreq?: number
  ) {
    const ctx = this.getContext();
    if (!ctx) return;

    const now = ctx.currentTime + startTimeOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (endFreq !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
    }

    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(volume, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  public playPop() {
    this.playTone(430, 0.085, 'triangle', 0, 0.13, 640);
  }

  public playVaultClick() {
    this.playTone(220, 0.08, 'triangle', 0, 0.15, 150);
    this.playTone(540, 0.1, 'sine', 0.06, 0.12, 740);
  }

  public playMegaphonePop() {
    this.playTone(390, 0.11, 'sine', 0, 0.14, 680);
    this.playTone(680, 0.1, 'triangle', 0.07, 0.11, 880);
  }

  public playSafeShield() {
    this.playTone(440, 0.12, 'triangle', 0, 0.14);
    this.playTone(659.25, 0.16, 'sine', 0.07, 0.13);
  }

  public playTrapAlert() {
    // Playful detective "Aha! Trap spotted!" chime
    this.playTone(587.33, 0.1, 'triangle', 0, 0.14, 783.99);
    this.playTone(783.99, 0.12, 'triangle', 0.1, 0.14, 659.25);
  }

  public playWoodKnock() {
    // Hollow wooden bonk when Gorgon knocks weak wooden gate
    this.playTone(170, 0.11, 'triangle', 0, 0.18, 95);
    this.playTone(140, 0.13, 'sine', 0.12, 0.16, 85);
  }

  public playMetalClang() {
    // Sturdy metallic ping when hammer hits Iron/Steel gate
    this.playTone(520, 0.14, 'triangle', 0, 0.14, 410);
    this.playTone(980, 0.18, 'sine', 0.02, 0.09, 760);
  }

  public playMagicUpgrade() {
    // Sparkly forge upgrade chime
    this.playTone(523.25, 0.11, 'sine', 0, 0.12, 659.25);
    this.playTone(783.99, 0.16, 'triangle', 0.08, 0.13, 1046.5);
  }

  public playShieldBlast() {
    // Epic bouncy shield blast sending Gorgon flying!
    this.playTone(260, 0.18, 'triangle', 0, 0.17, 880);
    this.playTone(523.25, 0.2, 'sine', 0.12, 0.15, 1174.66);
    this.playTone(880, 0.32, 'triangle', 0.24, 0.14, 320);
  }

  public playRainbowMatch() {
    // Shimmering ascending rainbow harp glissando
    const scale = [523.25, 587.33, 659.25, 783.99, 880, 1046.5];
    scale.forEach((n, i) => {
      this.playTone(n, 0.22, 'sine', i * 0.055, 0.13);
      this.playTone(n * 2, 0.12, 'triangle', i * 0.055, 0.04);
    });
  }

  public playGateSmash() {
    // Dramatic cartoon wood smash crash!
    this.playTone(190, 0.18, 'sawtooth', 0, 0.14, 65);
    this.playTone(130, 0.24, 'triangle', 0.08, 0.18, 52);
    this.playTone(95, 0.22, 'square', 0.16, 0.09, 48);
  }

  public playArrowVolley() {
    // 4 rapid playful bow-twang arrow whooshes + hits!
    [0, 0.14, 0.28, 0.42].forEach((offset, idx) => {
      this.playTone(320 + idx * 70, 0.11, 'triangle', offset, 0.14, 880 + idx * 90);
      this.playTone(920 + idx * 80, 0.09, 'sine', offset + 0.09, 0.11, 520);
    });
  }

  public playSuccess() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, i) => {
      this.playTone(n, 0.24, 'triangle', i * 0.08, 0.15);
      this.playTone(n * 2, 0.14, 'sine', i * 0.08, 0.045);
    });
  }

  public playGentleOops() {
    this.playTone(340, 0.16, 'sine', 0, 0.13, 230);
    this.playTone(240, 0.22, 'triangle', 0.14, 0.12, 290);
  }

  public playVictory() {
    const melody: Array<[number, number, number]> = [
      [523.25, 0.0, 0.14],
      [659.25, 0.11, 0.14],
      [783.99, 0.22, 0.14],
      [1046.5, 0.34, 0.28],
      [783.99, 0.52, 0.12],
      [1046.5, 0.65, 0.45],
    ];
    melody.forEach(([freq, offset, dur]) => {
      this.playTone(freq, dur, 'triangle', offset, 0.16);
      this.playTone(freq * 1.5, dur * 0.6, 'sine', offset, 0.045);
    });
  }

  public stopSpeech() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }

  /** Speaks ONLY the currently selected language cleanly */
  public speak(text: string, langMode: LangMode) {
    if (this.muted) return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;

    const synth = window.speechSynthesis;
    synth.cancel();

    const voices = synth.getVoices();
    const prefix = langMode === 'bm' ? 'ms' : 'en';
    const voice =
      voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) ||
      (prefix === 'ms' ? voices.find((v) => v.lang.toLowerCase().startsWith('id')) : undefined);

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = langMode === 'bm' ? 'ms-MY' : 'en-US';
    if (voice) utterance.voice = voice;
    utterance.rate = 0.94;
    utterance.pitch = 1.06;

    synth.speak(utterance);
  }
}

export const soundEngine = new StorybookSoundEngine();
