// A slow cycle in D, with an upper melody spaced between the chord changes.
const phrases = [
  { chord: [38, 45, 54, 64], bells: [[2, 69], [5.5, 76]] },
  { chord: [35, 42, 50, 57], bells: [[3, 74]] },
  { chord: [43, 50, 59, 66], bells: [[1, 71], [6, 66]] },
  { chord: [45, 52, 59, 62], bells: [[4, 64]] },
];

export function createScore() {
  const audio = new (window.AudioContext || window.webkitAudioContext)();
  const master = audio.createGain();
  master.gain.value = 0;
  master.connect(audio.destination);

  const tone = audio.createBiquadFilter();
  tone.frequency.value = 760;
  tone.Q.value = -2;
  tone.connect(master);

  // Build a stereo reverb tail and a quiet bed of wind from the same noise.
  const noise = audio.createBuffer(2, audio.sampleRate * 3, audio.sampleRate);
  const impulse = audio.createBuffer(2, noise.length, audio.sampleRate);
  for (let channel = 0; channel < 2; channel++) {
    const air = noise.getChannelData(channel);
    const tail = impulse.getChannelData(channel);
    for (let i = 0; i < air.length; i++) {
      air[i] = Math.random() * 2 - 1;
      tail[i] = air[i] * (1 - i / air.length) ** 5;
    }
  }
  const space = audio.createConvolver();
  space.buffer = impulse;
  const wet = audio.createGain();
  wet.gain.value = 0.52;
  tone.connect(space).connect(wet).connect(master);

  const wind = audio.createBufferSource();
  const breeze = audio.createGain();
  breeze.gain.value = 0.035;
  wind.buffer = noise;
  wind.loop = true;
  wind.connect(breeze).connect(tone);
  wind.start();

  const pad = audio.createPeriodicWave(
    new Float32Array(9), new Float32Array([0, 1, 0.52, 0.29, 0.15, 0.12, 0.08, 0.06, 0.04]),
  );
  const bell = audio.createPeriodicWave(
    new Float32Array(6), new Float32Array([0, 1, 0.15, 0, 0.06, 0.02]),
  );

  function voice(note, time, level, isBell = false) {
    const envelope = audio.createGain();
    envelope.connect(tone);
    const gain = envelope.gain;
    gain.setValueAtTime(0, time);
    if (isBell) {
      gain.linearRampToValueAtTime(level, time + 0.09);
      gain.exponentialRampToValueAtTime(0.0001, time + 7);
    } else {
      gain.linearRampToValueAtTime(level, time + (time < 1 ? 1.4 : 3.5));
      gain.setValueAtTime(level, time + 9);
      gain.linearRampToValueAtTime(0, time + 14);
    }

    // Slightly different pitches on the two sides make a soft, moving chord.
    for (const side of [-1, 1]) {
      const source = audio.createOscillator();
      source.setPeriodicWave(isBell ? bell : pad);
      source.frequency.value = 440 * 2 ** ((note - 69) / 12);
      source.detune.value = side * (isBell ? 1.2 : 3.5);
      const pan = audio.createStereoPanner();
      pan.pan.value = side * 0.7;
      source.connect(pan).connect(envelope);
      source.start(time);
      source.stop(time + (isBell ? 7 : 14));
    }
  }

  let phrase = 0;
  let next = 0;
  function schedule() {
    if (next > audio.currentTime + 2) return;
    next = Math.max(next, audio.currentTime);
    const { chord, bells } = phrases[phrase];
    chord.forEach((note, i) => voice(note, next, [0.29, 0.21, 0.17, 0.1][i]));
    bells.forEach(([offset, note]) => voice(note, next + offset, 0.08, true));
    next += 10;
    phrase = (phrase + 1) % phrases.length;
  }

  let enabled = false;
  let timer;
  let suspend;
  function sync() {
    clearInterval(timer);
    clearTimeout(suspend);
    const now = audio.currentTime;
    if (enabled && !document.hidden) {
      const ready = audio.resume();
      master.gain.setTargetAtTime(0.16, now, 0.32);
      schedule();
      timer = setInterval(schedule, 1000);
      return ready;
    }
    master.gain.setTargetAtTime(0, now, 0.035);
    suspend = setTimeout(() => audio.suspend(), 240);
  }
  document.addEventListener("visibilitychange", sync);

  return {
    async start() {
      enabled = true;
      await sync();
    },
    stop() {
      enabled = false;
      sync();
    },
    setProgress(value) {
      // Open the harmonics and lift the wind as the camera passes the ring.
      if (!enabled || document.hidden) return;
      const distance = (value - 0.31) / 0.14;
      const lift = Math.exp(-distance * distance);
      tone.frequency.setTargetAtTime(760 + 1320 * lift + 220 * value, audio.currentTime, 0.21);
      breeze.gain.setTargetAtTime(0.035 + 0.13 * lift, audio.currentTime, 0.19);
    },
    destroy() {
      document.removeEventListener("visibilitychange", sync);
      clearInterval(timer);
      clearTimeout(suspend);
      audio.close();
    },
  };
}
