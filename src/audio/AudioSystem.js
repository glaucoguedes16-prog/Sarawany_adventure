export class AudioSystem {
  constructor(settings) {
    this.muted = Boolean(settings?.muted);
    this.volume = settings?.volume ?? 0.65;
    this.ctx = null;
    this.isUrbanMode = false;
    this.urbanTimer = null;
    this.urbanStep = 0;

    this.bgm = new Audio('./assets/audio/lofi_forest_theme.wav');
    this.bgm.loop = true;
    this.bgm.volume = this.muted ? 0 : this.volume * 0.45;

    this.sfxFiles = {
      jump: './assets/audio/sfx_jump.wav',
      land: './assets/audio/sfx_land.wav',
      collect: './assets/audio/sfx_collect.wav',
      discovery: './assets/audio/sfx_discovery.wav',
      camera: './assets/audio/sfx_camera.wav',
      hurt: './assets/audio/sfx_hurt.wav',
      victory: './assets/audio/sfx_victory.wav'
    };
  }

  unlock() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      this.ctx = new Ctx();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    this._syncBgmPlayback();
  }

  setStageMode(isUrban) {
    if (this.isUrbanMode === Boolean(isUrban)) return;
    this.isUrbanMode = Boolean(isUrban);
    this._syncBgmPlayback();
  }

  _syncBgmPlayback() {
    if (this.muted) {
      this.bgm.pause();
      this._stopUrbanAmbient();
      return;
    }
    if (this.isUrbanMode) {
      this.bgm.pause();
      this._startUrbanAmbient();
    } else {
      this._stopUrbanAmbient();
      if (this.bgm.paused) {
        this.bgm.play().catch(() => {});
      }
    }
  }

  _startUrbanAmbient() {
    if (this.urbanTimer) return;
    // Gentle warm Brazilian community acoustic/lofi progression + soft urban birds
    const chords = [
      [261.63, 329.63, 392.00, 493.88], // Cmaj7
      [220.00, 261.63, 329.63, 392.00], // Am7
      [174.61, 220.00, 261.63, 329.63], // Fmaj7
      [196.00, 246.94, 293.66, 349.23]  // G7
    ];

    const playStep = () => {
      if (this.muted || !this.isUrbanMode || !this.ctx) return;
      const now = this.ctx.currentTime;
      const chord = chords[this.urbanStep % chords.length];
      this.urbanStep++;

      chord.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + idx * 0.06);
        gain.gain.setValueAtTime(0.001, now + idx * 0.06);
        gain.gain.linearRampToValueAtTime(0.028 * this.volume, now + idx * 0.06 + 0.12);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + 1.55);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(now + idx * 0.06);
        osc.stop(now + 1.6);
      });

      // Occasional gentle neighborhood bird chirp (sabiá / bem-te-vi)
      if (this.urbanStep % 2 === 0) {
        const bOsc = this.ctx.createOscillator();
        const bGain = this.ctx.createGain();
        bOsc.type = 'triangle';
        const t0 = now + 0.65;
        bOsc.frequency.setValueAtTime(1480, t0);
        bOsc.frequency.exponentialRampToValueAtTime(1920, t0 + 0.09);
        bOsc.frequency.exponentialRampToValueAtTime(1320, t0 + 0.22);
        bGain.gain.setValueAtTime(0.014 * this.volume, t0);
        bGain.gain.exponentialRampToValueAtTime(0.0005, t0 + 0.24);
        bOsc.connect(bGain);
        bGain.connect(this.ctx.destination);
        bOsc.start(t0);
        bOsc.stop(t0 + 0.25);
      }
    };

    playStep();
    this.urbanTimer = setInterval(playStep, 1750);
  }

  _stopUrbanAmbient() {
    if (this.urbanTimer) {
      clearInterval(this.urbanTimer);
      this.urbanTimer = null;
    }
  }

  setMuted(muted) {
    this.muted = muted;
    this.bgm.volume = this.muted ? 0 : this.volume * 0.45;
    this._syncBgmPlayback();
  }

  playTextBlip(pitch = 520) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(pitch + (Math.random() * 45 - 22), now);
    gain.gain.setValueAtTime(0.025 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.045);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.05);
  }

  playSfx(name) {
    if (this.muted) return;
    const src = this.sfxFiles[name];
    if (src) {
      const a = new Audio(src);
      a.volume = Math.min(1, this.volume * 0.75);
      a.play().catch(() => this._synthFallback(name));
    } else {
      this._synthFallback(name);
    }
  }

  _synthFallback(name) {
    if (!this.ctx || this.muted) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    const freqs = { jump: [320, 560], collect: [520, 780], discovery: [440, 880], hurt: [220, 110] };
    const [f1, f2] = freqs[name] || [440, 660];
    osc.frequency.setValueAtTime(f1, now);
    osc.frequency.exponentialRampToValueAtTime(f2, now + 0.14);
    gain.gain.setValueAtTime(0.12 * this.volume, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }
}
