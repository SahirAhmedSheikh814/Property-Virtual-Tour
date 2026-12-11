/**
 * Lightweight, zero-asset ambient soundscape synthesizer using Web Audio API.
 * Produces a subtle warm architectural lounge pad when toggled on by the user.
 */
class AmbientSoundController {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private nodes: AudioNode[] = [];
  private playing = false;

  isPlaying(): boolean {
    return this.playing;
  }

  toggle(): boolean {
    if (this.playing) {
      this.stop();
    } else {
      this.start();
    }
    return this.playing;
  }

  start() {
    if (this.playing) return;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = this.ctx ?? new AudioCtx();
    this.ctx = ctx;

    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, ctx.currentTime);
    master.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 1.4);

    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(420, ctx.currentTime);

    filter.connect(master);
    master.connect(ctx.destination);

    // Warm major-9th architectural pad frequencies (C3, G3, D4, E4)
    const freqs = [130.81, 196.0, 293.66, 329.63];
    const created: AudioNode[] = [filter, master];

    freqs.forEach((f, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = idx % 2 === 0 ? "sine" : "triangle";
      osc.frequency.setValueAtTime(f, ctx.currentTime);
      gain.gain.setValueAtTime(idx === 0 ? 0.4 : 0.2, ctx.currentTime);

      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      created.push(osc, gain);
    });

    this.masterGain = master;
    this.nodes = created;
    this.playing = true;
  }

  stop() {
    if (!this.playing || !this.ctx || !this.masterGain) {
      this.playing = false;
      return;
    }

    const ctx = this.ctx;
    const master = this.masterGain;
    const nodesToStop = [...this.nodes];

    try {
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.45);
    } catch {
      // Ignore ramp errors
    }

    window.setTimeout(() => {
      nodesToStop.forEach((node) => {
        try {
          if ("stop" in node && typeof (node as OscillatorNode).stop === "function") {
            (node as OscillatorNode).stop();
          }
          node.disconnect();
        } catch {
          // Ignore cleanup errors
        }
      });
    }, 500);

    this.nodes = [];
    this.masterGain = null;
    this.playing = false;
  }
}

export const ambientSound = new AmbientSoundController();
