/**
 * 100% Client-Side Royalty-Free Indian Wedding Audio Synthesizer (Web Audio API)
 * Generates warm Raga Bhupali (pentatonic Sa-Re-Ga-Pa-Dha) wedding melodies
 * for live preview and direct MediaStreamDestination muxing into Animated WhatsApp Videos.
 */

// Raga Bhupali frequencies (C major pentatonic: Sa, Re, Ga, Pa, Dha, Sa', Re', Ga')
const NOTES = {
  C3: 130.81,
  G3: 196.0,
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  G4: 392.0,
  A4: 440.0,
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  G5: 783.99,
};

function scheduleDrone(ctx, dest, startTime, durationSec, volume = 0.055) {
  const freqs = [NOTES.C3, NOTES.G3];
  freqs.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(freq, startTime);
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(420, startTime);
    filter.Q.setValueAtTime(1.5, startTime);

    const targetGain = idx === 0 ? volume : volume * 0.65;
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(targetGain, startTime + 0.55);
    gain.gain.setValueAtTime(targetGain, Math.max(startTime + 0.6, startTime + durationSec - 0.75));
    gain.gain.linearRampToValueAtTime(0.0001, startTime + durationSec);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.05);
  });
}

function scheduleShehnaiTrack(ctx, dest, startTime, durationSec) {
  scheduleDrone(ctx, dest, startTime, durationSec, 0.048);

  // Festive Raga Bhupali opening phrase (6 seconds)
  const phrase = [
    { f: NOTES.G4, t: 0.15, d: 0.55 },
    { f: NOTES.A4, t: 0.7, d: 0.45 },
    { f: NOTES.C5, t: 1.15, d: 0.75 },
    { f: NOTES.D5, t: 1.9, d: 0.45 },
    { f: NOTES.E5, t: 2.35, d: 0.8 },
    { f: NOTES.D5, t: 3.15, d: 0.4 },
    { f: NOTES.C5, t: 3.55, d: 0.55 },
    { f: NOTES.A4, t: 4.1, d: 0.45 },
    { f: NOTES.G4, t: 4.55, d: 0.5 },
    { f: NOTES.C5, t: 5.05, d: 0.85 },
  ];

  phrase.forEach(({ f, t, d }) => {
    if (t >= durationSec) return;
    const noteStart = startTime + t;
    const noteDur = Math.min(d, durationSec - t);

    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(f, noteStart);
    osc2.frequency.setValueAtTime(f * 2, noteStart);

    // Expressive gentle Indian reed vibrato
    lfo.frequency.setValueAtTime(5.4, noteStart);
    lfoGain.gain.setValueAtTime(f * 0.011, noteStart);
    lfo.connect(lfoGain);
    lfoGain.connect(osc.frequency);

    // Warm nasal bandpass shaping (soft shehnai timbre)
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(Math.min(f * 2.2, 1850), noteStart);
    filter.Q.setValueAtTime(1.8, noteStart);

    gain.gain.setValueAtTime(0.0001, noteStart);
    gain.gain.linearRampToValueAtTime(0.11, noteStart + 0.08);
    gain.gain.setValueAtTime(0.095, Math.max(noteStart + 0.1, noteStart + noteDur - 0.12));
    gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + noteDur + 0.06);

    const subGain = ctx.createGain();
    subGain.gain.setValueAtTime(0.25, noteStart);

    osc.connect(filter);
    osc2.connect(subGain);
    subGain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(noteStart);
    osc2.start(noteStart);
    lfo.start(noteStart);
    osc.stop(noteStart + noteDur + 0.1);
    osc2.stop(noteStart + noteDur + 0.1);
    lfo.stop(noteStart + noteDur + 0.1);
  });
}

function scheduleSitarTrack(ctx, dest, startTime, durationSec) {
  scheduleDrone(ctx, dest, startTime, durationSec, 0.045);

  const plucks = [
    { f: NOTES.C4, t: 0.1 },
    { f: NOTES.E4, t: 0.5 },
    { f: NOTES.G4, t: 0.9 },
    { f: NOTES.A4, t: 1.3 },
    { f: NOTES.C5, t: 1.75 },
    { f: NOTES.D5, t: 2.2 },
    { f: NOTES.E5, t: 2.65 },
    { f: NOTES.C5, t: 3.15 },
    { f: NOTES.A4, t: 3.6 },
    { f: NOTES.G4, t: 4.05 },
    { f: NOTES.E4, t: 4.5 },
    { f: NOTES.G4, t: 4.9 },
    { f: NOTES.C5, t: 5.3 },
  ];

  plucks.forEach(({ f, t }) => {
    if (t >= durationSec) return;
    const noteStart = startTime + t;
    const osc = ctx.createOscillator();
    const harm = ctx.createOscillator();
    const filter = ctx.createBiquadFilter();
    const gain = ctx.createGain();

    osc.type = 'sawtooth';
    harm.type = 'triangle';
    osc.frequency.setValueAtTime(f, noteStart);
    harm.frequency.setValueAtTime(f * 1.998, noteStart);

    // Bright pluck decaying to warm resonance
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(2800, noteStart);
    filter.frequency.exponentialRampToValueAtTime(650, noteStart + 0.75);

    gain.gain.setValueAtTime(0.0001, noteStart);
    gain.gain.linearRampToValueAtTime(0.12, noteStart + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, noteStart + 0.95);

    const hGain = ctx.createGain();
    hGain.gain.setValueAtTime(0.35, noteStart);

    osc.connect(filter);
    harm.connect(hGain);
    hGain.connect(filter);
    filter.connect(gain);
    gain.connect(dest);

    osc.start(noteStart);
    harm.start(noteStart);
    osc.stop(noteStart + 1.0);
    harm.stop(noteStart + 1.0);
  });

  // Soft auspicious temple bell shimmer at 0.2s and 3.2s
  [0.2, 3.2].forEach((t) => {
    if (t >= durationSec) return;
    const s = startTime + t;
    const bell = ctx.createOscillator();
    const bGain = ctx.createGain();
    bell.type = 'sine';
    bell.frequency.setValueAtTime(NOTES.G5 * 2, s);
    bGain.gain.setValueAtTime(0.0001, s);
    bGain.gain.linearRampToValueAtTime(0.045, s + 0.01);
    bGain.gain.exponentialRampToValueAtTime(0.0001, s + 1.4);
    bell.connect(bGain);
    bGain.connect(dest);
    bell.start(s);
    bell.stop(s + 1.45);
  });
}

function scheduleChimesTrack(ctx, dest, startTime, durationSec) {
  // Warm pad chord (C4 + E4 + G4)
  [NOTES.C4, NOTES.E4, NOTES.G4].forEach((freq) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(0.035, startTime + 0.7);
    gain.gain.setValueAtTime(0.035, Math.max(startTime + 0.8, startTime + durationSec - 0.8));
    gain.gain.linearRampToValueAtTime(0.0001, startTime + durationSec);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(startTime);
    osc.stop(startTime + durationSec + 0.05);
  });

  // Dreamy bansuri flute & harp chimes
  const chimes = [
    { f: NOTES.E5, t: 0.25, d: 0.9 },
    { f: NOTES.G5, t: 0.9, d: 0.85 },
    { f: NOTES.E5, t: 1.6, d: 0.8 },
    { f: NOTES.D5, t: 2.25, d: 0.85 },
    { f: NOTES.C5, t: 2.95, d: 1.0 },
    { f: NOTES.D5, t: 3.8, d: 0.8 },
    { f: NOTES.E5, t: 4.45, d: 0.85 },
    { f: NOTES.G5, t: 5.1, d: 1.0 },
  ];

  chimes.forEach(({ f, t, d }) => {
    if (t >= durationSec) return;
    const s = startTime + t;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(f, s);
    gain.gain.setValueAtTime(0.0001, s);
    gain.gain.linearRampToValueAtTime(0.09, s + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, s + d);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(s);
    osc.stop(s + d + 0.08);
  });
}

function scheduleTrack(ctx, dest, trackId, durationSec) {
  const master = ctx.createGain();
  const now = ctx.currentTime + 0.03;
  master.gain.setValueAtTime(0.0001, now);
  master.gain.linearRampToValueAtTime(0.9, now + 0.25);
  master.gain.setValueAtTime(0.9, Math.max(now + 0.3, now + durationSec - 0.55));
  master.gain.linearRampToValueAtTime(0.0001, now + durationSec);
  master.connect(dest);

  if (trackId === 'sitar') {
    scheduleSitarTrack(ctx, master, now, durationSec);
  } else if (trackId === 'chimes') {
    scheduleChimesTrack(ctx, master, now, durationSec);
  } else {
    scheduleShehnaiTrack(ctx, master, now, durationSec);
  }
}

/**
 * Starts a synthesized wedding music stream routed to a MediaStreamAudioDestinationNode
 * for muxing directly into MediaRecorder video export.
 */
export async function startWeddingMusicStream(trackId = 'shehnai', durationSec = 6.2) {
  if (!trackId || trackId === 'none') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
  const dest = ctx.createMediaStreamDestination();
  scheduleTrack(ctx, dest, trackId, durationSec);

  return {
    stream: dest.stream,
    stop: () => {
      try {
        ctx.close();
      } catch {
        // ignore
      }
    },
  };
}

/**
 * Plays a live speaker preview of the selected wedding music track inside the studio.
 */
export async function previewWeddingMusic(trackId = 'shehnai', durationSec = 5.8, onEnded) {
  if (!trackId || trackId === 'none') return null;
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;

  const ctx = new AudioCtx();
  if (ctx.state === 'suspended') {
    await ctx.resume();
  }
  scheduleTrack(ctx, ctx.destination, trackId, durationSec);

  const timer = setTimeout(() => {
    try {
      ctx.close();
    } catch {
      // ignore
    }
    if (onEnded) onEnded();
  }, Math.round(durationSec * 1000) + 120);

  return {
    stop: () => {
      clearTimeout(timer);
      try {
        ctx.close();
      } catch {
        // ignore
      }
    },
  };
}
