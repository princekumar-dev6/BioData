import { startWeddingMusicStream } from '@/lib/wedding-audio-synth';

/**
 * 100% Client-Side Animated WhatsApp Video Invite Generator
 * Records a smooth 6-second 720x1280 vertical 9:16 animated wedding invite
 * using HTML5 Canvas + Web Audio API + MediaRecorder (MP4 where supported, WebM fallback).
 */

const pickSupportedMimeType = (hasAudio = false) => {
  if (typeof MediaRecorder === 'undefined') return null;
  const candidates = hasAudio
    ? [
        { mime: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
        { mime: 'video/mp4', ext: 'mp4' },
        { mime: 'video/webm;codecs=vp9,opus', ext: 'webm' },
        { mime: 'video/webm;codecs=vp8,opus', ext: 'webm' },
        { mime: 'video/webm', ext: 'webm' },
      ]
    : [
        { mime: 'video/mp4;codecs=avc1.42E01E', ext: 'mp4' },
        { mime: 'video/mp4', ext: 'mp4' },
        { mime: 'video/webm;codecs=vp9', ext: 'webm' },
        { mime: 'video/webm;codecs=vp8', ext: 'webm' },
        { mime: 'video/webm', ext: 'webm' },
      ];
  for (const c of candidates) {
    try {
      if (MediaRecorder.isTypeSupported(c.mime)) return c;
    } catch {
      // continue
    }
  }
  return null;
};

const drawPetal = (ctx, size, color) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.ellipse(0, 0, size * 0.65, size * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();
};

const drawSparkle = (ctx, size, color) => {
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const ox = Math.cos(angle) * size;
    const oy = Math.sin(angle) * size;
    const ix = Math.cos(angle + Math.PI / 4) * (size * 0.28);
    const iy = Math.sin(angle + Math.PI / 4) * (size * 0.28);
    if (i === 0) ctx.moveTo(ox, oy);
    else ctx.lineTo(ox, oy);
    ctx.lineTo(ix, iy);
  }
  ctx.closePath();
  ctx.fill();
};

const drawMarigold = (ctx, size, color1, color2) => {
  ctx.fillStyle = color1;
  for (let i = 0; i < 6; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI) / 3);
    ctx.beginPath();
    ctx.ellipse(size * 0.45, 0, size * 0.42, size * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.fillStyle = color2;
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.28, 0, Math.PI * 2);
  ctx.fill();
};

export async function recordAnimatedInviteVideo({
  baseCanvas,
  theme,
  animation = 'petals',
  musicTrack = 'shehnai',
  durationMs = 6000,
  onProgress,
}) {
  const W = 720;
  const H = 1280;
  const outCanvas = document.createElement('canvas');
  outCanvas.width = W;
  outCanvas.height = H;
  const ctx = outCanvas.getContext('2d');

  // Seed deterministic festive particles
  const particleCount = animation === 'none' ? 0 : 28;
  const particles = Array.from({ length: particleCount }, (_, i) => ({
    x: ((i * 137.5) % W),
    y: ((i * 97) % (H + 120)) - 100,
    speedY: 1.4 + (i % 5) * 0.45,
    swayAmp: 14 + (i % 4) * 8,
    swayFreq: 0.002 + (i % 3) * 0.0007,
    phase: i * 0.9,
    rot: i * 0.6,
    rotSpeed: (i % 2 === 0 ? 1 : -1) * (0.015 + (i % 3) * 0.01),
    size: 8 + (i % 5) * 2.5,
    color: i % 2 === 0 ? (theme.particle || '#D97706') : (theme.particle2 || '#BE185D'),
    color2: i % 2 === 0 ? (theme.particle2 || '#EA580C') : (theme.particle || '#F59E0B'),
    alpha: 0.55 + (i % 4) * 0.1,
  }));

  const videoStream = outCanvas.captureStream(30);

  let musicSession = null;
  if (musicTrack && musicTrack !== 'none') {
    try {
      musicSession = await startWeddingMusicStream(musicTrack, durationMs / 1000 + 0.35);
    } catch {
      musicSession = null;
    }
  }

  let hasAudio = Boolean(musicSession?.stream?.getAudioTracks?.().length);
  let format = pickSupportedMimeType(hasAudio);
  if (!format && hasAudio) {
    musicSession?.stop();
    musicSession = null;
    hasAudio = false;
    format = pickSupportedMimeType(false);
  }
  if (!format) {
    throw new Error('Your browser does not support video recording. Please download HD PNG or PDF instead.');
  }

  let recorder;
  try {
    const recordStream = hasAudio
      ? new MediaStream([
          ...videoStream.getVideoTracks(),
          ...musicSession.stream.getAudioTracks(),
        ])
      : videoStream;
    recorder = new MediaRecorder(recordStream, {
      mimeType: format.mime,
      videoBitsPerSecond: 2_800_000,
      ...(hasAudio ? { audioBitsPerSecond: 128_000 } : {}),
    });
  } catch {
    // Graceful fallback to silent video if browser rejects audio+video muxing
    musicSession?.stop();
    musicSession = null;
    hasAudio = false;
    format = pickSupportedMimeType(false);
    if (!format) {
      throw new Error('Your browser does not support video recording. Please download HD PNG or PDF instead.');
    }
    recorder = new MediaRecorder(videoStream, {
      mimeType: format.mime,
      videoBitsPerSecond: 2_800_000,
    });
  }

  const chunks = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const cleanup = () => {
    try {
      musicSession?.stop();
    } catch {
      // ignore
    }
    try {
      videoStream.getTracks().forEach((t) => t.stop());
    } catch {
      // ignore
    }
  };

  return new Promise((resolve, reject) => {
    recorder.onerror = (e) => {
      cleanup();
      reject(e.error || new Error('Video recording failed'));
    };
    recorder.onstop = () => {
      cleanup();
      const blob = new Blob(chunks, { type: format.mime });
      resolve({ blob, ext: format.ext, hasAudio });
    };

    recorder.start(200);
    const startTime = performance.now();

    const renderFrame = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      if (onProgress) onProgress(Math.round(progress * 100));

      // Background base
      ctx.fillStyle = theme.bg || '#FFFBF4';
      ctx.fillRect(0, 0, W, H);

      // Gentle luxury zoom-in reveal in first 1.1s
      const introT = Math.min(elapsed / 1100, 1);
      const easeOut = 1 - Math.pow(1 - introT, 3);
      const zoom = 1.045 - 0.045 * easeOut;

      ctx.save();
      ctx.globalAlpha = Math.min(0.15 + 0.85 * easeOut, 1);
      ctx.translate(W / 2, H / 2);
      ctx.scale(zoom, zoom);
      ctx.drawImage(baseCanvas, -W / 2, -H / 2, W, H);
      ctx.restore();

      // Subtle diagonal golden shimmer sweep (from 1.2s to 3.8s and 4.2s to 6s)
      const shimmerPhase = (elapsed % 3200) / 3200;
      const sweepX = -W * 0.5 + shimmerPhase * (W * 2.2);
      const grad = ctx.createLinearGradient(sweepX - 110, 0, sweepX + 110, H * 0.45);
      grad.addColorStop(0, 'rgba(255, 240, 190, 0)');
      grad.addColorStop(0.5, 'rgba(255, 240, 190, 0.13)');
      grad.addColorStop(1, 'rgba(255, 240, 190, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, W, H);

      // Animated particles
      for (const p of particles) {
        p.y += p.speedY;
        p.rot += p.rotSpeed;
        if (p.y > H + 40) p.y = -35;
        const drawX = p.x + Math.sin(elapsed * p.swayFreq + p.phase) * p.swayAmp;

        ctx.save();
        ctx.translate(drawX, p.y);
        ctx.rotate(p.rot);
        ctx.globalAlpha = p.alpha * easeOut;

        if (animation === 'sparkles') {
          drawSparkle(ctx, p.size, p.color);
        } else if (animation === 'marigold' || animation === 'floral') {
          drawMarigold(ctx, p.size, p.color, p.color2);
        } else {
          drawPetal(ctx, p.size, p.color);
        }
        ctx.restore();
      }

      if (elapsed < durationMs) {
        requestAnimationFrame(renderFrame);
      } else {
        recorder.stop();
      }
    };

    requestAnimationFrame(renderFrame);
  });
}
