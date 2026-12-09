import { useEffect, useRef } from 'react';

/**
 * Lightweight 2D canvas rendering warm volumetric studio light beams,
 * brushed metallic bokeh dust motes, and subtle perimeter gallery reflections
 * across all four margins without GPU blur overhead.
 */
export default function ShowcaseLuxuryCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = null;
    let isVisible = true;
    const pointer = { tx: 0, ty: 0, sx: 0, sy: 0 };

    const motes = Array.from({ length: 38 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.35 + (i % 4) * 0.22,
      vx: (Math.random() - 0.5) * 0.00014,
      vy: -0.00006 - Math.random() * 0.00012,
      radius: 0.75 + (i % 3) * 0.6,
      phase: Math.random() * Math.PI * 2,
      warm: i % 3 !== 0,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.02 }
    );
    observer.observe(canvas);

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let t = 0;

    const drawVolumetricRay = (w, h, cx, widthTop, widthBot, alpha, warmTint) => {
      ctx.save();
      const grad = ctx.createLinearGradient(cx, 0, cx + w * 0.08, h);
      const colorBase = warmTint ? '224, 206, 174' : '228, 232, 238';
      grad.addColorStop(0, `rgba(${colorBase}, ${alpha})`);
      grad.addColorStop(0.55, `rgba(${colorBase}, ${alpha * 0.42})`);
      grad.addColorStop(1, `rgba(${colorBase}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(cx - widthTop * 0.5, -20);
      ctx.lineTo(cx + widthTop * 0.5, -20);
      ctx.lineTo(cx + widthBot * 0.5 + w * 0.09, h + 20);
      ctx.lineTo(cx - widthBot * 0.5 + w * 0.09, h + 20);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    const draw = () => {
      if (isVisible) {
        const w = canvas.offsetWidth;
        const h = canvas.offsetHeight;
        ctx.clearRect(0, 0, w, h);

        pointer.sx += (pointer.tx - pointer.sx) * 0.035;
        pointer.sy += (pointer.ty - pointer.sy) * 0.035;

        if (!prefersReducedMotion) t += 0.01;

        // Left & Right Perimeter Studio Light Washes (prevents flat black edges)
        const leftX = w * (0.06 + Math.sin(t * 0.28) * 0.03) + pointer.sx * 14;
        const leftY = h * (0.45 + Math.cos(t * 0.22) * 0.08) + pointer.sy * 12;
        const leftGlow = ctx.createRadialGradient(leftX, leftY, 0, leftX, leftY, w * 0.44);
        leftGlow.addColorStop(0, 'rgba(208, 188, 152, 0.13)');
        leftGlow.addColorStop(0.45, 'rgba(148, 134, 110, 0.05)');
        leftGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = leftGlow;
        ctx.fillRect(0, 0, w, h);

        const rightX = w * (0.94 + Math.cos(t * 0.24) * 0.03) - pointer.sx * 16;
        const rightY = h * (0.55 + Math.sin(t * 0.26) * 0.08) - pointer.sy * 12;
        const rightGlow = ctx.createRadialGradient(rightX, rightY, 0, rightX, rightY, w * 0.46);
        rightGlow.addColorStop(0, 'rgba(218, 224, 232, 0.12)');
        rightGlow.addColorStop(0.48, 'rgba(155, 162, 174, 0.045)');
        rightGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = rightGlow;
        ctx.fillRect(0, 0, w, h);

        // Soft Overhead Volumetric Architectural Light Shafts
        drawVolumetricRay(
          w,
          h,
          w * (0.24 + Math.sin(t * 0.18) * 0.035) + pointer.sx * 10,
          w * 0.11,
          w * 0.24,
          0.042,
          true
        );
        drawVolumetricRay(
          w,
          h,
          w * (0.52 + Math.cos(t * 0.15) * 0.025) - pointer.sx * 8,
          w * 0.16,
          w * 0.32,
          0.05,
          false
        );
        drawVolumetricRay(
          w,
          h,
          w * (0.8 + Math.sin(t * 0.21 + 1.2) * 0.035) + pointer.sx * 12,
          w * 0.1,
          w * 0.22,
          0.038,
          true
        );

        // Luminous Champagne / Silver Exhibition Dust Motes
        for (let i = 0; i < motes.length; i += 1) {
          const p = motes[i];
          if (!prefersReducedMotion) {
            p.x += p.vx;
            p.y += p.vy;
            if (p.x < -0.04) p.x = 1.04;
            if (p.x > 1.04) p.x = -0.04;
            if (p.y < -0.04) p.y = 1.04;
          }

          const px = p.x * w + pointer.sx * 18 * p.z;
          const py = p.y * h + pointer.sy * 14 * p.z;
          const twinkle = 0.22 + 0.28 * Math.sin(t * 1.4 + p.phase);

          ctx.beginPath();
          ctx.arc(px, py, p.radius, 0, Math.PI * 2);
          ctx.fillStyle = p.warm
            ? `rgba(236, 218, 186, ${twinkle})`
            : `rgba(235, 240, 248, ${twinkle * 0.9})`;
          ctx.fill();
        }
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="proj-h-luxury-canvas" aria-hidden="true" />;
}
