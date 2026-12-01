/**
 * Lightweight Web Audio API upbeat commercial background groove generator.
 * Produces a warm, modern retail showroom synth beat ducked gently behind voiceover.
 */
export class ShowroomMusicEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private stepTimer: number | null = null;
  private stepIndex = 0;
  private isMuted = false;
  private isMusicEnabled = true;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || (window as unknown as {webkitAudioContext?: typeof AudioContext}).webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.getTargetGain();
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  private getTargetGain(): number {
    if (this.isMuted || !this.isMusicEnabled) return 0;
    return 0.14;
  }

  public setMuted(muted: boolean) {
    this.isMuted = muted;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.getTargetGain(), this.ctx.currentTime, 0.05);
    }
  }

  public setMusicEnabled(enabled: boolean) {
    this.isMusicEnabled = enabled;
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(this.getTargetGain(), this.ctx.currentTime, 0.05);
    }
  }

  public start() {
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;
    if (this.stepTimer !== null) return;

    this.masterGain.gain.setTargetAtTime(this.getTargetGain(), ctx.currentTime, 0.08);

    // 118 BPM 8th-note grid (~254ms per step)
    const stepMs = 254;
    // Uplifting retail progression: Cmaj7 -> Am7 -> Fmaj7 -> G6
    const chordBass = [130.81, 130.81, 110.0, 110.0, 87.31, 87.31, 98.0, 98.0];
    const arpNotes = [
      523.25, 659.25, 783.99, 659.25,
      440.0, 523.25, 659.25, 523.25,
      349.23, 440.0, 523.25, 659.25,
      392.0, 493.88, 587.33, 783.99,
    ];

    const triggerStep = () => {
      if (!this.ctx || !this.masterGain) return;
      const now = this.ctx.currentTime;
      const step = this.stepIndex;

      // Soft warm kick pulse on quarter beats (even steps)
      if (step % 2 === 0) {
        const kickOsc = this.ctx.createOscillator();
        const kickGain = this.ctx.createGain();
        kickOsc.type = 'sine';
        kickOsc.frequency.setValueAtTime(115, now);
        kickOsc.frequency.exponentialRampToValueAtTime(46, now + 0.14);
        kickGain.gain.setValueAtTime(0.42, now);
        kickGain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
        kickOsc.connect(kickGain);
        kickGain.connect(this.masterGain);
        kickOsc.start(now);
        kickOsc.stop(now + 0.19);
      }

      // Crisp soft hi-hat shimmer on off-beats
      if (step % 2 === 1) {
        const hatOsc = this.ctx.createOscillator();
        const hatGain = this.ctx.createGain();
        hatOsc.type = 'triangle';
        hatOsc.frequency.setValueAtTime(4800, now);
        hatGain.gain.setValueAtTime(0.05, now);
        hatGain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);
        hatOsc.connect(hatGain);
        hatGain.connect(this.masterGain);
        hatOsc.start(now);
        hatOsc.stop(now + 0.06);
      }

      // Warm bass note every 2 steps
      if (step % 2 === 0) {
        const bassFreq = chordBass[Math.floor((step % 16) / 2)];
        const bassOsc = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bassOsc.type = 'triangle';
        bassOsc.frequency.setValueAtTime(bassFreq, now);
        bassGain.gain.setValueAtTime(0.22, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
        bassOsc.connect(bassGain);
        bassGain.connect(this.masterGain);
        bassOsc.start(now);
        bassOsc.stop(now + 0.44);
      }

      // Bright pluck arpeggio
      const arpFreq = arpNotes[step % arpNotes.length];
      const arpOsc = this.ctx.createOscillator();
      const arpGain = this.ctx.createGain();
      arpOsc.type = 'sine';
      arpOsc.frequency.setValueAtTime(arpFreq, now);
      arpGain.gain.setValueAtTime(0.11, now);
      arpGain.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
      arpOsc.connect(arpGain);
      arpGain.connect(this.masterGain);
      arpOsc.start(now);
      arpOsc.stop(now + 0.24);

      this.stepIndex = (this.stepIndex + 1) % 16;
    };

    triggerStep();
    this.stepTimer = window.setInterval(triggerStep, stepMs);
  }

  public stop() {
    if (this.stepTimer !== null) {
      window.clearInterval(this.stepTimer);
      this.stepTimer = null;
    }
    if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
    }
  }

  public reset() {
    this.stop();
    this.stepIndex = 0;
  }

  public destroy() {
    this.stop();
    if (this.ctx) {
      void this.ctx.close();
      this.ctx = null;
      this.masterGain = null;
    }
  }
}
