'use client';

import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
  useReducedMotion,
} from 'framer-motion';
import { ArrowDown, Sparkles, ShoppingBag } from 'lucide-react';
import type { Product } from '@/data/products';
import ProductTextOverlays from '@/components/ProductTextOverlays';

interface ProductBottleScrollProps {
  product: Product;
  onQuickAcquire: () => void;
}

/**
 * Draws a high-craft procedural luxury bottle, floating green apples,
 * condensation droplets, and golden-green liquid splash synchronized to
 * scroll progress (0..1) whenever static .webp frames are unavailable.
 */
function drawProceduralSequenceFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
  timeSec: number
) {
  ctx.clearRect(0, 0, width, height);

  const bgGrad = ctx.createRadialGradient(
    width * 0.5,
    height * (0.46 - progress * 0.06),
    width * 0.04,
    width * 0.5,
    height * 0.5,
    Math.max(width, height) * 0.72
  );
  bgGrad.addColorStop(0, `rgba(28, 92, 62, ${0.42 + progress * 0.18})`);
  bgGrad.addColorStop(0.42, 'rgba(11, 36, 25, 0.85)');
  bgGrad.addColorStop(0.85, 'rgba(5, 8, 6, 0.98)');
  bgGrad.addColorStop(1, '#050806');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  const minDim = Math.min(width, height);
  const cx = width * 0.5;
  const cy = height * 0.52;

  const halo = ctx.createRadialGradient(
    cx,
    cy,
    minDim * 0.02,
    cx,
    cy,
    minDim * 0.44
  );
  halo.addColorStop(0, 'rgba(120, 185, 87, 0.28)');
  halo.addColorStop(0.45, 'rgba(201, 164, 92, 0.12)');
  halo.addColorStop(1, 'rgba(5, 8, 6, 0)');
  ctx.fillStyle = halo;
  ctx.beginPath();
  ctx.arc(cx, cy, minDim * 0.44, 0, Math.PI * 2);
  ctx.fill();

  const splashIntensity = Math.sin(progress * Math.PI);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate((progress - 0.5) * 0.35);

  for (let r = 0; r < 2; r++) {
    const dir = r === 0 ? 1 : -1;
    const ribbonGrad = ctx.createLinearGradient(
      -minDim * 0.34,
      -minDim * 0.2,
      minDim * 0.34,
      minDim * 0.2
    );
    ribbonGrad.addColorStop(0, 'rgba(120, 185, 87, 0.05)');
    ribbonGrad.addColorStop(
      0.45,
      r === 0 ? 'rgba(120, 185, 87, 0.62)' : 'rgba(201, 164, 92, 0.55)'
    );
    ribbonGrad.addColorStop(0.75, 'rgba(245, 243, 233, 0.35)');
    ribbonGrad.addColorStop(1, 'rgba(120, 185, 87, 0.04)');

    ctx.strokeStyle = ribbonGrad;
    ctx.lineWidth = minDim * (0.012 + splashIntensity * 0.014);
    ctx.lineCap = 'round';
    ctx.beginPath();
    const rx = minDim * (0.23 + r * 0.05 + splashIntensity * 0.04);
    const ry = minDim * (0.1 + r * 0.03);
    for (let t = -2.2; t <= 2.2; t += 0.12) {
      const wave =
        Math.sin(t * 2.4 + progress * 8 + timeSec * 1.1) *
        minDim *
        0.022 *
        (0.4 + splashIntensity);
      const px = Math.cos(t + progress * 2.2 * dir) * rx;
      const py =
        Math.sin(t + progress * 2.2 * dir) * ry + wave + dir * minDim * 0.04;
      if (t === -2.2) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
  }
  ctx.restore();

  const apples = [
    {
      x: cx - minDim * (0.28 + Math.sin(progress * 3.1) * 0.04),
      y: cy - minDim * (0.16 - progress * 0.12) + Math.sin(timeSec * 1.2) * 8,
      r: minDim * 0.058,
      rot: -0.25 + progress * 0.8,
    },
    {
      x: cx + minDim * (0.29 + Math.cos(progress * 2.6) * 0.04),
      y: cy + minDim * (0.12 - progress * 0.15) + Math.cos(timeSec * 1.0) * 9,
      r: minDim * 0.068,
      rot: 0.3 - progress * 0.9,
    },
    {
      x: cx - minDim * (0.21 - progress * 0.05),
      y: cy + minDim * (0.24 - progress * 0.08) + Math.sin(timeSec * 1.4 + 1) * 6,
      r: minDim * 0.038,
      rot: 0.5 + progress * 1.2,
    },
  ];

  for (const apple of apples) {
    ctx.save();
    ctx.translate(apple.x, apple.y);
    ctx.rotate(apple.rot);

    const aGrad = ctx.createRadialGradient(
      -apple.r * 0.32,
      -apple.r * 0.32,
      apple.r * 0.1,
      0,
      0,
      apple.r * 1.1
    );
    aGrad.addColorStop(0, '#B5E28A');
    aGrad.addColorStop(0.45, '#78B957');
    aGrad.addColorStop(0.85, '#1D5E3A');
    aGrad.addColorStop(1, '#081B12');

    ctx.fillStyle = aGrad;
    ctx.beginPath();
    ctx.moveTo(0, -apple.r * 0.78);
    ctx.bezierCurveTo(
      apple.r * 0.95,
      -apple.r * 1.05,
      apple.r * 1.15,
      apple.r * 0.45,
      0,
      apple.r * 0.92
    );
    ctx.bezierCurveTo(
      -apple.r * 1.15,
      apple.r * 0.45,
      -apple.r * 0.95,
      -apple.r * 1.05,
      0,
      -apple.r * 0.78
    );
    ctx.fill();

    ctx.fillStyle = 'rgba(245, 243, 233, 0.34)';
    ctx.beginPath();
    ctx.ellipse(
      -apple.r * 0.34,
      -apple.r * 0.25,
      apple.r * 0.18,
      apple.r * 0.32,
      -0.4,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.strokeStyle = '#C9A45C';
    ctx.lineWidth = Math.max(1.5, apple.r * 0.08);
    ctx.beginPath();
    ctx.moveTo(0, -apple.r * 0.72);
    ctx.quadraticCurveTo(
      apple.r * 0.08,
      -apple.r * 1.05,
      apple.r * 0.2,
      -apple.r * 1.15
    );
    ctx.stroke();

    ctx.fillStyle = '#78B957';
    ctx.beginPath();
    ctx.ellipse(
      apple.r * 0.26,
      -apple.r * 0.95,
      apple.r * 0.26,
      apple.r * 0.11,
      -0.45,
      0,
      Math.PI * 2
    );
    ctx.fill();
    ctx.restore();
  }

  const bottleScale = 0.94 + Math.sin(progress * Math.PI) * 0.08;
  const bottleTilt = Math.sin(progress * Math.PI * 2) * 0.045;
  const bH = minDim * 0.62 * bottleScale;
  const bW = bH * 0.31;

  ctx.save();
  ctx.translate(cx, cy + (0.5 - progress) * minDim * 0.03);
  ctx.rotate(bottleTilt);

  const shadowGrad = ctx.createRadialGradient(
    0,
    bH * 0.56,
    bW * 0.1,
    0,
    bH * 0.56,
    bW * 1.25
  );
  shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.72)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, bH * 0.56, bW * 1.25, bH * 0.06, 0, 0, Math.PI * 2);
  ctx.fill();

  const drawBottlePath = () => {
    ctx.beginPath();
    ctx.moveTo(-bW * 0.21, -bH * 0.48);
    ctx.lineTo(bW * 0.21, -bH * 0.48);
    ctx.lineTo(bW * 0.22, -bH * 0.28);
    ctx.bezierCurveTo(
      bW * 0.25,
      -bH * 0.2,
      bW * 0.5,
      -bH * 0.16,
      bW * 0.5,
      -bH * 0.04
    );
    ctx.lineTo(bW * 0.49, bH * 0.42);
    ctx.quadraticCurveTo(bW * 0.48, bH * 0.49, bW * 0.36, bH * 0.5);
    ctx.lineTo(-bW * 0.36, bH * 0.5);
    ctx.quadraticCurveTo(-bW * 0.48, bH * 0.49, -bW * 0.49, bH * 0.42);
    ctx.lineTo(-bW * 0.5, -bH * 0.04);
    ctx.bezierCurveTo(
      -bW * 0.5,
      -bH * 0.16,
      -bW * 0.25,
      -bH * 0.2,
      -bW * 0.22,
      -bH * 0.28
    );
    ctx.closePath();
  };

  drawBottlePath();
  const glassGrad = ctx.createLinearGradient(-bW * 0.5, 0, bW * 0.5, 0);
  glassGrad.addColorStop(0, 'rgba(11, 36, 25, 0.92)');
  glassGrad.addColorStop(0.22, 'rgba(120, 185, 87, 0.36)');
  glassGrad.addColorStop(0.5, 'rgba(201, 164, 92, 0.22)');
  glassGrad.addColorStop(0.8, 'rgba(18, 61, 43, 0.78)');
  glassGrad.addColorStop(1, 'rgba(5, 16, 11, 0.95)');
  ctx.fillStyle = glassGrad;
  ctx.fill();

  ctx.save();
  drawBottlePath();
  ctx.clip();

  const liquidTop = -bH * (0.21 - Math.sin(progress * Math.PI) * 0.03);
  const liquidGrad = ctx.createLinearGradient(0, liquidTop, 0, bH * 0.48);
  liquidGrad.addColorStop(0, 'rgba(162, 214, 108, 0.65)');
  liquidGrad.addColorStop(0.35, 'rgba(120, 185, 87, 0.52)');
  liquidGrad.addColorStop(0.75, 'rgba(201, 164, 92, 0.45)');
  liquidGrad.addColorStop(1, 'rgba(11, 36, 25, 0.92)');
  ctx.fillStyle = liquidGrad;
  ctx.beginPath();
  ctx.moveTo(-bW * 0.55, liquidTop + Math.sin(progress * 6) * 4);
  ctx.quadraticCurveTo(
    0,
    liquidTop - 6,
    bW * 0.55,
    liquidTop - Math.sin(progress * 6) * 4
  );
  ctx.lineTo(bW * 0.55, bH * 0.52);
  ctx.lineTo(-bW * 0.55, bH * 0.52);
  ctx.closePath();
  ctx.fill();

  const rimHighlight = ctx.createLinearGradient(-bW * 0.48, 0, -bW * 0.25, 0);
  rimHighlight.addColorStop(0, 'rgba(245, 243, 233, 0.42)');
  rimHighlight.addColorStop(0.5, 'rgba(245, 243, 233, 0.08)');
  rimHighlight.addColorStop(1, 'rgba(245, 243, 233, 0)');
  ctx.fillStyle = rimHighlight;
  ctx.fillRect(-bW * 0.48, -bH * 0.46, bW * 0.24, bH * 0.92);

  const sweepX = Math.sin(progress * Math.PI * 2 - 0.8) * 0.35 * bW;
  const sweepGrad = ctx.createLinearGradient(
    sweepX - bW * 0.14,
    0,
    sweepX + bW * 0.14,
    0
  );
  sweepGrad.addColorStop(0, 'rgba(245, 243, 233, 0)');
  sweepGrad.addColorStop(0.5, 'rgba(245, 243, 233, 0.26)');
  sweepGrad.addColorStop(1, 'rgba(245, 243, 233, 0)');
  ctx.fillStyle = sweepGrad;
  ctx.fillRect(sweepX - bW * 0.14, -bH * 0.48, bW * 0.28, bH * 0.96);

  ctx.restore();

  drawBottlePath();
  ctx.strokeStyle = 'rgba(245, 243, 233, 0.28)';
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.strokeStyle = 'rgba(245, 243, 233, 0.22)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(-bW * 0.32, bH * 0.46);
  ctx.quadraticCurveTo(0, bH * 0.38, bW * 0.32, bH * 0.46);
  ctx.stroke();

  const capGrad = ctx.createLinearGradient(-bW * 0.23, 0, bW * 0.23, 0);
  capGrad.addColorStop(0, '#6B5224');
  capGrad.addColorStop(0.32, '#E7CC8A');
  capGrad.addColorStop(0.6, '#C9A45C');
  capGrad.addColorStop(1, '#543F19');
  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.roundRect(-bW * 0.23, -bH * 0.54, bW * 0.46, bH * 0.085, 5);
  ctx.fill();

  const labelW = bW * 0.78;
  const labelH = bH * 0.34;
  const labelY = -bH * 0.04;
  ctx.fillStyle = 'rgba(7, 22, 15, 0.92)';
  ctx.strokeStyle = 'rgba(201, 164, 92, 0.65)';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.roundRect(-labelW / 2, labelY, labelW, labelH, 6);
  ctx.fill();
  ctx.stroke();

  ctx.textAlign = 'center';
  ctx.fillStyle = '#C9A45C';
  ctx.font = `500 ${Math.max(9, Math.round(bW * 0.08))}px Outfit, sans-serif`;
  ctx.fillText('ORCHARD RESERVE', 0, labelY + labelH * 0.26);

  ctx.fillStyle = '#F5F3E9';
  ctx.font = `300 ${Math.max(15, Math.round(bW * 0.2))}px Outfit, sans-serif`;
  ctx.fillText('VERDÉ', 0, labelY + labelH * 0.56);

  ctx.fillStyle = '#78B957';
  ctx.font = `400 ${Math.max(8, Math.round(bW * 0.072))}px Outfit, sans-serif`;
  ctx.fillText('PURE APPLE JUICE', 0, labelY + labelH * 0.78);

  for (let i = 0; i < 38; i++) {
    const seed = Math.sin(i * 78.233) * 43758.5453;
    const fx = (seed - Math.floor(seed)) * 0.82 - 0.41;
    const seed2 = Math.sin(i * 19.913) * 23421.631;
    const fy = (seed2 - Math.floor(seed2)) * 0.54 - 0.08;
    const r = ((i % 4) + 1.2) * (bW * 0.011);

    ctx.fillStyle = 'rgba(245, 243, 233, 0.45)';
    ctx.beginPath();
    ctx.arc(fx * bW, fy * bH, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(120, 185, 87, 0.25)';
    ctx.beginPath();
    ctx.arc(fx * bW + r * 0.3, fy * bH + r * 0.35, r * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  for (let i = 0; i < 24; i++) {
    const angle = (i / 24) * Math.PI * 2 + progress * 1.4;
    const dist = minDim * (0.22 + ((i * 17) % 10) * 0.025);
    const dx = cx + Math.cos(angle) * dist * 1.15;
    const dy =
      cy +
      Math.sin(angle) * dist * 0.85 +
      Math.sin(timeSec * 1.5 + i) * 6;
    const radius = ((i % 3) + 1) * 1.4;
    ctx.fillStyle =
      i % 3 === 0 ? 'rgba(201, 164, 92, 0.45)' : 'rgba(120, 185, 87, 0.45)';
    ctx.beginPath();
    ctx.arc(dx, dy, radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

export default function ProductBottleScroll({
  product,
  onQuickAcquire,
}: ProductBottleScrollProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const framesRef = useRef<(HTMLImageElement | null)[]>(
    Array(product.totalFrames).fill(null)
  );
  const failedRef = useRef<boolean[]>(Array(product.totalFrames).fill(false));
  const hasRealFramesRef = useRef(false);

  const targetFrameRef = useRef(0);
  const currentFrameRef = useRef(0);
  const progressRef = useRef(0);

  const [loadProgress, setLoadProgress] = useState(0);
  const [isReady, setIsReady] = useState(false);
  const [sequenceMode, setSequenceMode] = useState<
    'loading' | 'frames' | 'procedural'
  >('loading');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const heroOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const heroY = useTransform(
    scrollYProgress,
    [0, 0.08],
    prefersReducedMotion ? [0, 0] : [0, -36]
  );
  const scrollHintOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (latest) => {
      const clamped = Math.max(0, Math.min(1, latest));
      progressRef.current = clamped;
      targetFrameRef.current = clamped * (product.totalFrames - 1);
    });
    return () => unsubscribe();
  }, [scrollYProgress, product.totalFrames]);

  useEffect(() => {
    let cancelled = false;
    const total = product.totalFrames;
    let completed = 0;
    let loadedCount = 0;

    const loadSingleFrame = (index: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = `${product.folderPath}/${index + 1}.webp`;

        img.onload = () => {
          if (cancelled) return;
          framesRef.current[index] = img;
          hasRealFramesRef.current = true;
          loadedCount += 1;
          completed += 1;
          setLoadProgress(Math.round((completed / total) * 100));
          resolve();
        };

        img.onerror = () => {
          if (cancelled) return;
          failedRef.current[index] = true;
          completed += 1;
          setLoadProgress(Math.round((completed / total) * 100));
          resolve();
        };
      });

    async function preloadAll() {
      const priorityIndices = [0, 14, 29, 44, 59, 74, 89, 104, 119].filter(
        (i) => i < total
      );
      await Promise.all(priorityIndices.map(loadSingleFrame));

      if (cancelled) return;

      if (!hasRealFramesRef.current && failedRef.current[0]) {
        setSequenceMode('procedural');
        setLoadProgress(100);
        setIsReady(true);
        return;
      }

      setSequenceMode('frames');
      setIsReady(true);

      const prioritySet = new Set(priorityIndices);
      const remaining: number[] = [];
      for (let i = 0; i < total; i++) {
        if (!prioritySet.has(i)) remaining.push(i);
      }

      const batchSize = 10;
      for (let i = 0; i < remaining.length; i += batchSize) {
        if (cancelled) return;
        const batch = remaining.slice(i, i + batchSize);
        await Promise.all(batch.map(loadSingleFrame));
      }

      if (!cancelled && loadedCount === 0) {
        setSequenceMode('procedural');
      }
    }

    preloadAll();

    return () => {
      cancelled = true;
    };
  }, [product.folderPath, product.totalFrames]);

  const findNearestFrame = useCallback(
    (targetIdx: number): HTMLImageElement | null => {
      const frames = framesRef.current;
      if (frames[targetIdx]) return frames[targetIdx];

      for (let offset = 1; offset < product.totalFrames; offset++) {
        if (targetIdx - offset >= 0 && frames[targetIdx - offset]) {
          return frames[targetIdx - offset];
        }
        if (
          targetIdx + offset < product.totalFrames &&
          frames[targetIdx + offset]
        ) {
          return frames[targetIdx + offset];
        }
      }
      return null;
    },
    [product.totalFrames]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = 0;
    let logicalWidth = 0;
    let logicalHeight = 0;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);

      logicalWidth = rect.width;
      logicalHeight = rect.height;

      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const render = (now: number) => {
      if (prefersReducedMotion) {
        currentFrameRef.current = targetFrameRef.current;
      } else {
        const diff = targetFrameRef.current - currentFrameRef.current;
        if (Math.abs(diff) > 0.002) {
          currentFrameRef.current += diff * 0.14;
        } else {
          currentFrameRef.current = targetFrameRef.current;
        }
      }

      const frameIndex = Math.max(
        0,
        Math.min(product.totalFrames - 1, Math.round(currentFrameRef.current))
      );

      if (logicalWidth > 0 && logicalHeight > 0) {
        if (hasRealFramesRef.current) {
          const img = findNearestFrame(frameIndex);
          ctx.clearRect(0, 0, logicalWidth, logicalHeight);

          if (img && img.complete && img.naturalWidth > 0) {
            const imgAspect = img.naturalWidth / img.naturalHeight;
            const canvasAspect = logicalWidth / logicalHeight;
            let drawW = logicalWidth;
            let drawH = logicalHeight;
            let offsetX = 0;
            let offsetY = 0;

            if (imgAspect > canvasAspect) {
              drawW = logicalWidth;
              drawH = logicalWidth / imgAspect;
              offsetY = (logicalHeight - drawH) / 2;
            } else {
              drawH = logicalHeight;
              drawW = logicalHeight * imgAspect;
              offsetX = (logicalWidth - drawW) / 2;
            }

            ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

            const vignette = ctx.createRadialGradient(
              logicalWidth * 0.5,
              logicalHeight * 0.5,
              Math.min(drawW, drawH) * 0.24,
              logicalWidth * 0.5,
              logicalHeight * 0.5,
              Math.max(drawW, drawH) * 0.54
            );
            vignette.addColorStop(0, 'rgba(11, 36, 25, 0)');
            vignette.addColorStop(0.62, 'rgba(11, 36, 25, 0.16)');
            vignette.addColorStop(1, 'rgba(5, 8, 6, 0.72)');
            ctx.fillStyle = vignette;
            ctx.fillRect(offsetX, offsetY, drawW, drawH);
          } else {
            drawProceduralSequenceFrame(
              ctx,
              logicalWidth,
              logicalHeight,
              currentFrameRef.current / (product.totalFrames - 1),
              prefersReducedMotion ? 0 : now * 0.001
            );
          }
        } else {
          drawProceduralSequenceFrame(
            ctx,
            logicalWidth,
            logicalHeight,
            currentFrameRef.current / (product.totalFrames - 1),
            prefersReducedMotion ? 0 : now * 0.001
          );
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [findNearestFrame, product.totalFrames, prefersReducedMotion]);

  return (
    <section
      id="home"
      ref={containerRef}
      aria-label="VERDÉ Cinematic Bottle Experience"
      className="relative w-full h-[500vh] bg-verde-black"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Ambient radial emerald glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(18, 61, 43, 0.38) 0%, rgba(5, 8, 6, 0.94) 72%)',
          }}
        />

        {/* HTML5 Canvas Sequence Engine with elliptical studio feathering */}
        <canvas
          ref={canvasRef}
          className="relative z-10 block h-full w-full"
          style={{
            WebkitMaskImage:
              'radial-gradient(ellipse 78% 76% at 50% 52%, #000000 44%, rgba(0,0,0,0.68) 68%, rgba(0,0,0,0.12) 88%, transparent 98%)',
            maskImage:
              'radial-gradient(ellipse 78% 76% at 50% 52%, #000000 44%, rgba(0,0,0,0.68) 68%, rgba(0,0,0,0.12) 88%, transparent 98%)',
          }}
          aria-hidden="true"
        />

        {/* Editorial contrast scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[15] h-80 bg-gradient-to-b from-verde-black/95 via-verde-black/65 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-48 bg-gradient-to-t from-verde-black/95 via-verde-black/55 to-transparent"
        />

        {/* Loading indicator */}
        <AnimatePresence>
          {!isReady && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{
                opacity: 0,
                transition: { duration: 0.6, ease: 'easeOut' },
              }}
              className="absolute inset-0 z-40 flex flex-col items-center justify-center bg-verde-black/95 backdrop-blur-md"
            >
              <div className="flex flex-col items-center gap-4 px-6 text-center">
                <span className="verde-eyebrow text-verde-gold">
                  Preparing Reserve Cellar
                </span>
                <p className="text-3xl font-light tracking-[0.22em] text-verde-ivory">
                  VERDÉ
                </p>
                <div className="h-[2px] w-56 overflow-hidden rounded-full bg-verde-forest/60">
                  <div
                    className="h-full bg-gradient-to-r from-verde-apple via-verde-gold to-verde-ivory transition-all duration-200"
                    style={{ width: `${Math.max(12, loadProgress)}%` }}
                  />
                </div>
                <span className="text-xs tracking-widest text-verde-ivory/60">
                  {loadProgress}%
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Initial Hero Title Overlay */}
        <motion.div
          style={{ opacity: heroOpacity, y: heroY }}
          className="absolute inset-0 z-20 flex flex-col justify-between pt-24 pb-10 px-6 md:px-14 lg:px-20 pointer-events-none"
        >
          <div className="flex flex-col items-center text-center mt-2 md:mt-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-verde-apple/30 bg-verde-emerald/60 px-4 py-1.5 backdrop-blur-md mb-5">
              <Sparkles className="h-3.5 w-3.5 text-verde-gold" />
              <span className="verde-eyebrow text-verde-ivory/90">
                VERDÉ Orchard Reserve
              </span>
            </div>

            <h1 className="verde-headline font-light text-verde-ivory tracking-tight max-w-4xl [text-shadow:0_2px_28px_rgba(5,8,6,0.92)]">
              Nature, Bottled to{' '}
              <span className="verde-text-shimmer font-normal [text-shadow:none]">
                Perfection.
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm md:text-base text-verde-ivory/85 font-light leading-relaxed [text-shadow:0_1px_16px_rgba(5,8,6,0.95)]">
              {product.tagline} Experience luminous golden-green apple juice in
              sculpted emerald glass.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pointer-events-auto">
            <div className="verde-glass rounded-full px-5 py-2.5 flex items-center gap-4">
              <div>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-verde-ivory/55">
                  {product.name}
                </span>
                <span className="text-base font-medium text-verde-gold">
                  {product.price}
                </span>
              </div>
              <div className="h-6 w-px bg-verde-ivory/15" />
              <button
                type="button"
                onClick={onQuickAcquire}
                className="inline-flex items-center gap-2 rounded-full bg-verde-apple/90 hover:bg-verde-apple px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-verde-black transition-all duration-300"
              >
                <ShoppingBag className="h-3.5 w-3.5" />
                Discover
              </button>
            </div>

            <motion.div
              style={{ opacity: scrollHintOpacity }}
              className="flex items-center gap-3 text-xs uppercase tracking-[0.25em] text-verde-ivory/65"
            >
              <span>Scroll to Unveil</span>
              <span className="flex h-8 w-8 items-center justify-center rounded-full border border-verde-ivory/20 animate-bounce">
                <ArrowDown className="h-3.5 w-3.5 text-verde-gold" />
              </span>
            </motion.div>
          </div>
        </motion.div>

        {/* 4 Scroll-Driven Editorial Story Overlays */}
        <ProductTextOverlays
          storySections={product.storySections}
          scrollYProgress={scrollYProgress}
        />

        {/* Sequence telemetry badge */}
        <div className="pointer-events-none absolute bottom-5 left-6 z-20 hidden md:flex items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-verde-ivory/40">
          <span className="h-1.5 w-1.5 rounded-full bg-verde-apple/80 animate-pulse" />
          <span>
            {sequenceMode === 'frames'
              ? '120-Frame Optical Sequence'
              : 'Interactive Studio Render'}
          </span>
        </div>
      </div>
    </section>
  );
}
