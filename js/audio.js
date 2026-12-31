(function () {
  let ctx = null;
  let tickToggle = false;

  function ensureContext() {
    const settings = window.PartiApp.Store.getSettings();
    if (!settings.sound) return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      ctx = new AudioCtx();
    }
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  }

  function playTone(freq, duration, type, gainVal, delay) {
    const audio = ensureContext();
    if (!audio) return;
    const start = audio.currentTime + (delay || 0);
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.exponentialRampToValueAtTime(gainVal || 0.22, start + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

    osc.connect(gain);
    gain.connect(audio.destination);
    osc.start(start);
    osc.stop(start + duration + 0.02);
  }

  function vibrate(pattern) {
    const settings = window.PartiApp.Store.getSettings();
    if (!settings.vibration) return;
    if (navigator.vibrate) {
      try {
        navigator.vibrate(pattern);
      } catch (e) {
        // Ignore unsupported vibration errors
      }
    }
  }

  window.PartiApp.Audio = {
    vibrate,

    tap() {
      playTone(520, 0.045, 'triangle', 0.12);
      vibrate(12);
    },

    beep(high) {
      playTone(high ? 880 : 620, 0.09, 'sine', 0.22);
      vibrate(high ? 28 : 15);
    },

    correct() {
      playTone(660, 0.12, 'sine', 0.24, 0);
      playTone(990, 0.22, 'sine', 0.26, 0.08);
      vibrate([35, 30, 50]);
    },

    pass() {
      playTone(360, 0.11, 'triangle', 0.2, 0);
      playTone(280, 0.14, 'triangle', 0.18, 0.07);
      vibrate(25);
    },

    tick(urgency) {
      // urgency: 0..1
      tickToggle = !tickToggle;
      const base = tickToggle ? 740 : 540;
      const freq = base + (urgency || 0) * 320;
      playTone(freq, 0.055, 'square', 0.16);
      vibrate(15);
    },

    explosion() {
      const audio = ensureContext();
      vibrate([180, 50, 260, 50, 320]);
      if (!audio) return;

      const now = audio.currentTime;
      // White noise burst
      const bufferSize = Math.floor(audio.sampleRate * 0.9);
      const buffer = audio.createBuffer(1, bufferSize, audio.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (audio.sampleRate * 0.22));
      }
      const noise = audio.createBufferSource();
      noise.buffer = buffer;

      const filter = audio.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(1200, now);
      filter.frequency.exponentialRampToValueAtTime(110, now + 0.85);

      const noiseGain = audio.createGain();
      noiseGain.gain.setValueAtTime(0.55, now);
      noiseGain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);

      noise.connect(filter);
      filter.connect(noiseGain);
      noiseGain.connect(audio.destination);
      noise.start(now);

      // Sub-bass boom
      const osc = audio.createOscillator();
      const oscGain = audio.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(140, now);
      osc.frequency.exponentialRampToValueAtTime(32, now + 0.65);
      oscGain.gain.setValueAtTime(0.42, now);
      oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.7);
      osc.connect(oscGain);
      oscGain.connect(audio.destination);
      osc.start(now);
      osc.stop(now + 0.72);
    },

    timeUp() {
      playTone(520, 0.16, 'sawtooth', 0.22, 0);
      playTone(440, 0.16, 'sawtooth', 0.22, 0.18);
      playTone(330, 0.34, 'sawtooth', 0.25, 0.36);
      vibrate([120, 60, 120, 60, 220]);
    },

    reveal() {
      playTone(440, 0.09, 'sine', 0.16, 0);
      playTone(660, 0.14, 'sine', 0.18, 0.07);
      vibrate(20);
    },

    error() {
      playTone(210, 0.18, 'sawtooth', 0.2);
      vibrate([60, 40, 60]);
    }
  };
})();
