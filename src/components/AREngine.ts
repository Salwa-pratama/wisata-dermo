'use client';

import { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { BATIK_MOTIFS, BatikMotif } from '@/data/batikMotifs';

// ── Types ────────────────────────────────────────────────────
export type ARStatus =
  | 'idle'
  | 'requesting-camera'
  | 'loading-model'
  | 'scanning'
  | 'detected'
  | 'lost'
  | 'error';

interface AREngineState {
  status: ARStatus;
  detectedMotif: BatikMotif | null;
  errorMessage: string | null;
  fps: number;
}

interface UseAREngineReturn extends AREngineState {
  videoRef: React.RefObject<HTMLVideoElement>;
  canvasRef: React.RefObject<HTMLCanvasElement>;
  overlayCanvasRef: React.RefObject<HTMLCanvasElement>;
  startAR: (motifId: string) => Promise<void>;
  stopAR: () => void;
  isRunning: boolean;
}

// ── Color analysis helper ─────────────────────────────────────
function analyzeColors(ctx: CanvasRenderingContext2D, w: number, h: number) {
  const data = ctx.getImageData(0, 0, w, h).data;
  let r = 0, g = 0, b = 0, n = 0;
  for (let i = 0; i < data.length; i += 40) {
    r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
  }
  return { r: r / n, g: g / n, b: b / n };
}

function matchMotif(color: { r: number; g: number; b: number }): BatikMotif {
  const { r, g, b } = color;
  if (b > r * 1.4 && b > g) return BATIK_MOTIFS[2]; // Mega Mendung - blue dominant
  if (g > r * 1.2 && g > b) return BATIK_MOTIFS[3]; // Truntum - green dominant
  if (r > 80 && b > 80 && b > g * 1.3) return BATIK_MOTIFS[4]; // Sidomukti - purple
  if (r < 50 && g < 50 && b < 50) return BATIK_MOTIFS[1]; // Parang - very dark
  return BATIK_MOTIFS[0]; // Kawung - default warm/gold
}

// ── AR Overlay Renderer (Canvas 2D) ─────────────────────────
function drawAROverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  motif: BatikMotif,
  frame: number,
  isDetected: boolean
) {
  ctx.clearRect(0, 0, w, h);
  if (!isDetected) return;

  const t = frame * 0.02;
  const cx = w / 2;
  const cy = h / 2;
  const gold = '#c9a84c';
  const goldDim = 'rgba(201,168,76,0.2)';
  const goldMid = 'rgba(201,168,76,0.5)';

  // ── Scan corner brackets ──
  const bSize = Math.min(w, h) * 0.12;
  const margin = Math.min(w, h) * 0.08;
  const bThick = 3;
  const corners = [
    [margin, margin],
    [w - margin, margin],
    [margin, h - margin],
    [w - margin, h - margin],
  ];
  const cornerDirs = [
    [1, 1], [-1, 1], [1, -1], [-1, -1],
  ];
  ctx.strokeStyle = gold;
  ctx.lineWidth = bThick;
  ctx.lineCap = 'round';
  corners.forEach(([x, y], i) => {
    const [dx, dy] = cornerDirs[i];
    ctx.beginPath();
    ctx.moveTo(x + dx * bSize, y);
    ctx.lineTo(x, y);
    ctx.lineTo(x, y + dy * bSize);
    ctx.stroke();
    // Animated ping
    ctx.beginPath();
    ctx.arc(x, y, 4 + Math.sin(t * 2 + i) * 2, 0, Math.PI * 2);
    ctx.fillStyle = gold;
    ctx.fill();
  });

  // ── Center crosshair ──
  const ringR = Math.min(w, h) * 0.06;
  ctx.beginPath();
  ctx.arc(cx, cy, ringR + Math.sin(t) * 3, 0, Math.PI * 2);
  ctx.strokeStyle = goldMid;
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Rotating dashes
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + t;
    const r1 = ringR + 8;
    const r2 = ringR + 14;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.strokeStyle = i % 2 === 0 ? gold : goldMid;
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // ── Horizontal scan line ──
  const scanY = ((Math.sin(t * 0.8) + 1) / 2) * h;
  const gradient = ctx.createLinearGradient(0, scanY - 2, 0, scanY + 2);
  gradient.addColorStop(0, 'transparent');
  gradient.addColorStop(0.5, 'rgba(201,168,76,0.6)');
  gradient.addColorStop(1, 'transparent');
  ctx.fillStyle = gradient;
  ctx.fillRect(margin, scanY - 2, w - margin * 2, 4);

  // ── Floating data nodes ──
  const nodes = [
    { angle: -0.7, label: motif.origin, icon: '📍' },
    { angle: 0.7, label: motif.discovered, icon: '📅' },
    { angle: Math.PI + 0.7, label: motif.rarity, icon: '✦' },
    { angle: Math.PI - 0.7, label: motif.dynasty, icon: '👑' },
  ];
  const nodeRadius = Math.min(w, h) * 0.35;

  nodes.forEach(({ angle, label, icon }, i) => {
    const na = angle + t * 0.3;
    const nx = cx + Math.cos(na) * nodeRadius;
    const ny = cy + Math.sin(na) * nodeRadius * 0.6;

    // Line to center
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(nx, ny);
    ctx.strokeStyle = 'rgba(201,168,76,0.15)';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Node circle
    ctx.beginPath();
    ctx.arc(nx, ny, 5, 0, Math.PI * 2);
    ctx.fillStyle = gold;
    ctx.fill();

    // Label pill background
    const padding = 8;
    const fontSize = Math.max(10, Math.min(w * 0.025, 14));
    ctx.font = `${fontSize}px 'JetBrains Mono', monospace`;
    const textW = ctx.measureText(label).width + padding * 2;
    const textH = fontSize + padding;
    const tx = nx - textW / 2;
    const ty = ny - textH - 8;

    ctx.fillStyle = 'rgba(5,4,10,0.85)';
    ctx.beginPath();
    roundRect(ctx, tx, ty, textW, textH, 4);
    ctx.fill();

    ctx.strokeStyle = 'rgba(201,168,76,0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.fillStyle = gold;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(label, nx, ty + textH / 2);
  });

  // ── Particle sparkles ──
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2 + t * 0.5;
    const r = (Math.sin(t + i * 0.8) * 0.5 + 0.5) * Math.min(w, h) * 0.4;
    const px = cx + Math.cos(a) * r;
    const py = cy + Math.sin(a) * r * 0.6;
    const alpha = (Math.sin(t * 2 + i) + 1) / 2;
    ctx.beginPath();
    ctx.arc(px, py, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(201,168,76,${alpha * 0.7})`;
    ctx.fill();
  }

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
}

// roundRect polyfill
function roundRect(
  ctx: CanvasRenderingContext2D,
  x: number, y: number, w: number, h: number, r: number
) {
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

// ── Main Hook ────────────────────────────────────────────────
export function useAREngine(): UseAREngineReturn {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const overlayCanvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const animFrameRef = useRef<number>(0);
  const frameRef = useRef(0);
  const detectionCountRef = useRef(0);
  const isRunningRef = useRef(false);

  const [state, setState] = useState<AREngineState>({
    status: 'idle',
    detectedMotif: null,
    errorMessage: null,
    fps: 0,
  });
  const [isRunning, setIsRunning] = useState(false);

  const stopAR = useCallback(() => {
    isRunningRef.current = false;
    cancelAnimationFrame(animFrameRef.current);
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    if (videoRef.current) videoRef.current.srcObject = null;
    setIsRunning(false);
    setState((s) => ({ ...s, status: 'idle', detectedMotif: null }));
  }, []);

  const startAR = useCallback(async (motifId: string) => {
    setState((s) => ({ ...s, status: 'requesting-camera', errorMessage: null }));

    try {
      // ── Camera acquisition ──
      const stream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: { ideal: 'environment' },
          width: { ideal: 1280 },
          height: { ideal: 720 },
        },
        audio: false,
      });

      streamRef.current = stream;

      if (!videoRef.current) throw new Error('Video element not ready');
      videoRef.current.srcObject = stream;
      await new Promise<void>((res, rej) => {
        videoRef.current!.onloadedmetadata = () => res();
        videoRef.current!.onerror = rej;
      });
      await videoRef.current.play();

      setState((s) => ({ ...s, status: 'scanning' }));
      isRunningRef.current = true;
      setIsRunning(true);

      // ── Detection loop ──
      let lastFpsTime = performance.now();
      let fpsFrames = 0;
      detectionCountRef.current = 0;

      const loop = () => {
        if (!isRunningRef.current) return;
        animFrameRef.current = requestAnimationFrame(loop);

        const video = videoRef.current;
        const canvas = canvasRef.current;
        const overlay = overlayCanvasRef.current;
        if (!video || !canvas || !overlay || video.readyState < 2) return;

        const vw = video.videoWidth;
        const vh = video.videoHeight;
        if (!vw || !vh) return;

        // Sync canvas sizes
        if (canvas.width !== vw || canvas.height !== vh) {
          canvas.width = vw;
          canvas.height = vh;
        }
        if (overlay.width !== vw || overlay.height !== vh) {
          overlay.width = vw;
          overlay.height = vh;
        }

        // Draw frame
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        ctx.drawImage(video, 0, 0, vw, vh);

        // Analyze center crop for pattern
        const cropW = Math.floor(vw * 0.6);
        const cropH = Math.floor(vh * 0.6);
        const cropX = Math.floor((vw - cropW) / 2);
        const cropY = Math.floor((vh - cropH) / 2);
        const cropCtx = document.createElement('canvas').getContext('2d')!;
        cropCtx.canvas.width = cropW;
        cropCtx.canvas.height = cropH;
        cropCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);
        const avgColor = analyzeColors(cropCtx, cropW, cropH);

        // Edge detection proxy: check variance
        const imageData = ctx.getImageData(cropX, cropY, cropW, cropH);
        let variance = 0;
        const d = imageData.data;
        for (let i = 0; i < d.length; i += 80) {
          const diff = d[i] - avgColor.r;
          variance += diff * diff;
        }
        variance /= d.length / 80;

        // Pattern detected if there's enough visual complexity
        const hasPattern = variance > 400;

        if (hasPattern) {
          detectionCountRef.current = Math.min(detectionCountRef.current + 1, 30);
        } else {
          detectionCountRef.current = Math.max(detectionCountRef.current - 1, 0);
        }

        const isDetected = detectionCountRef.current >= 20;
        const detectedMotif = isDetected ? matchMotif(avgColor) : null;

        // Draw AR overlay
        const overlayCtx = overlay.getContext('2d');
        if (overlayCtx) {
          drawAROverlay(overlayCtx, vw, vh, detectedMotif || BATIK_MOTIFS[0], frameRef.current, isDetected);
        }

        frameRef.current++;
        fpsFrames++;

        const now = performance.now();
        if (now - lastFpsTime > 1000) {
          const fps = Math.round((fpsFrames * 1000) / (now - lastFpsTime));
          fpsFrames = 0;
          lastFpsTime = now;
          setState((prev) => ({
            ...prev,
            status: isDetected ? 'detected' : 'scanning',
            detectedMotif,
            fps,
          }));
        }
      };

      loop();
    } catch (err: any) {
      console.error('AR Error:', err);
      setState((s) => ({
        ...s,
        status: 'error',
        errorMessage:
          err.name === 'NotAllowedError'
            ? 'Akses kamera ditolak. Izinkan kamera di pengaturan browser Anda.'
            : err.name === 'NotFoundError'
            ? 'Kamera tidak ditemukan pada perangkat ini.'
            : `Gagal memulai kamera: ${err.message}`,
      }));
    }
  }, []);

  useEffect(() => () => stopAR(), [stopAR]);

  return {
    ...state,
    videoRef,
    canvasRef,
    overlayCanvasRef,
    startAR,
    stopAR,
    isRunning,
  };
}
