import { useEffect, useRef } from 'react';

const TOTAL_FRAMES = 72;

function getFrameUrl(index) {
  const num = String(index + 1).padStart(3, '0');
  return `/media/hero-sequence/frame-${num}.webp`;
}

function drawCoverImage(ctx, img, canvasWidth, canvasHeight, shiftXRatio, offsetX, offsetY, zoom) {
  const imgRatio = img.naturalWidth / img.naturalHeight;
  const canvasRatio = canvasWidth / canvasHeight;

  let drawW;
  let drawH;
  if (canvasRatio > imgRatio) {
    drawW = canvasWidth * zoom;
    drawH = drawW / imgRatio;
  } else {
    drawH = canvasHeight * zoom;
    drawW = drawH * imgRatio;
  }

  const extraW = drawW - canvasWidth;
  const x = -extraW * shiftXRatio + offsetX;
  const y = (canvasHeight - drawH) * 0.5 + offsetY;

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, x, y, drawW, drawH);
}

export default function HeroSequence({ scrollProgressRef }) {
  const canvasRef = useRef(null);
  const framesRef = useRef(new Array(TOTAL_FRAMES));
  const pointerRef = useRef({ targetX: 0, targetY: 0, x: 0, y: 0 });
  const smoothedScrollRef = useRef(0);
  const lastDrawnKeyRef = useRef('');

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return undefined;

    let cancelled = false;
    let rafId = 0;

    const resizeCanvas = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const nextW = Math.max(1, Math.round(rect.width * dpr));
      const nextH = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== nextW || canvas.height !== nextH) {
        canvas.width = nextW;
        canvas.height = nextH;
        lastDrawnKeyRef.current = '';
      }
    };

    resizeCanvas();
    const resizeObserver = new ResizeObserver(resizeCanvas);
    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    const onPointerMove = (event) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      pointerRef.current.targetX = (event.clientX / w - 0.5) * 2;
      pointerRef.current.targetY = (event.clientY / h - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const loadFrame = (index) => {
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        framesRef.current[index] = img;
        if (index === 0) {
          lastDrawnKeyRef.current = '';
        }
      };
      img.src = getFrameUrl(index);
    };

    loadFrame(0);
    for (let i = 1; i < TOTAL_FRAMES; i += 1) {
      loadFrame(i);
    }

    const findNearestLoadedFrame = (targetIndex) => {
      const frames = framesRef.current;
      if (frames[targetIndex]) return { img: frames[targetIndex], idx: targetIndex };
      for (let offset = 1; offset < TOTAL_FRAMES; offset += 1) {
        const back = targetIndex - offset;
        if (back >= 0 && frames[back]) return { img: frames[back], idx: back };
        const fwd = targetIndex + offset;
        if (fwd < TOTAL_FRAMES && frames[fwd]) return { img: frames[fwd], idx: fwd };
      }
      return null;
    };

    const tick = () => {
      if (cancelled) return;

      const rawTarget = Math.min(1, Math.max(0, scrollProgressRef?.current ?? 0));
      smoothedScrollRef.current += (rawTarget - smoothedScrollRef.current) * 0.16;
      if (Math.abs(rawTarget - smoothedScrollRef.current) < 0.0004) {
        smoothedScrollRef.current = rawTarget;
      }

      const p = pointerRef.current;
      p.x += (p.targetX - p.x) * 0.08;
      p.y += (p.targetY - p.y) * 0.08;

      const targetIndex = Math.min(
        TOTAL_FRAMES - 1,
        Math.max(0, Math.round(smoothedScrollRef.current * (TOTAL_FRAMES - 1))),
      );

      const resolved = findNearestLoadedFrame(targetIndex);
      if (resolved) {
        const isCompact = canvas.width < canvas.height * 1.1;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const pxX = Math.round(-p.x * 12 * dpr);
        const pxY = Math.round(-p.y * 8 * dpr);
        const shiftXRatio = isCompact ? 0.68 : 0.5;
        const offsetY = isCompact ? canvas.height * 0.14 + pxY : pxY;
        const drawKey = `${resolved.idx}:${pxX}:${pxY}:${canvas.width}x${canvas.height}`;

        if (drawKey !== lastDrawnKeyRef.current) {
          drawCoverImage(ctx, resolved.img, canvas.width, canvas.height, shiftXRatio, pxX, offsetY, 1.035);
          lastDrawnKeyRef.current = drawKey;
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      resizeObserver.disconnect();
    };
  }, [scrollProgressRef]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-sequence-canvas"
      aria-label="Scroll-driven photorealistic ice cream sequence with melted chocolate pour, mid-air toppings, and sundae bowl"
    />
  );
}
