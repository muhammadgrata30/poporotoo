import { useEffect, useRef } from 'react';

export default function HeroAmbientBg() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId;
    const pointer = { tx: 0, ty: 0, sx: 0, sy: 0 };

    const particles = Array.from({ length: 34 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      depth: 0.35 + (i % 3) * 0.35,
      vx: (Math.random() - 0.5) * 0.00018,
      vy: -0.00008 - Math.random() * 0.00016,
      r: 0.8 + (i % 3) * 0.55,
      phase: Math.random() * Math.PI * 2,
    }));

    const pulses = [
      { axis: 'x', lineIndex: 2, progress: 0.1, speed: 0.0022 },
      { axis: 'y', lineIndex: 2, progress: 0.65, speed: 0.0017 },
    ];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onPointerMove = (e) => {
      pointer.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    let t = 0;
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      pointer.sx += (pointer.tx - pointer.sx) * 0.04;
      pointer.sy += (pointer.ty - pointer.sy) * 0.04;

      if (!prefersReducedMotion) t += 0.012;

      // LAYER 01 — Slowly shifting ambient light pools (autonomous)
      const light1X = w * (0.68 + Math.sin(t * 0.35) * 0.06) + pointer.sx * 18;
      const light1Y = h * (0.48 + Math.cos(t * 0.28) * 0.06) + pointer.sy * 14;
      const g1 = ctx.createRadialGradient(light1X, light1Y, 20, light1X, light1Y, w * 0.48);
      g1.addColorStop(0, 'rgba(230, 223, 210, 0.055)');
      g1.addColorStop(0.55, 'rgba(139, 134, 125, 0.018)');
      g1.addColorStop(1, 'rgba(11, 11, 10, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, w, h);

      const light2X = w * (0.24 + Math.cos(t * 0.22) * 0.05) - pointer.sx * 12;
      const light2Y = h * (0.65 + Math.sin(t * 0.25) * 0.05) - pointer.sy * 10;
      const g2 = ctx.createRadialGradient(light2X, light2Y, 10, light2X, light2Y, w * 0.36);
      g2.addColorStop(0, 'rgba(212, 240, 25, 0.022)');
      g2.addColorStop(1, 'rgba(11, 11, 10, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, w, h);

      // LAYER 03 — Thin architectural grid + orbital paths + light pulses
      const cols = 4;
      const rows = 3;
      const offsetX = pointer.sx * 8;
      const offsetY = pointer.sy * 8;

      ctx.strokeStyle = 'rgba(239, 235, 227, 0.055)';
      ctx.lineWidth = 1;

      for (let c = 1; c < cols; c += 1) {
        const x = (w / cols) * c + offsetX * 0.6;
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }

      for (let r = 1; r < rows; r += 1) {
        const y = (h / rows) * r + offsetY * 0.6;
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Animated intersection crosses
      for (let c = 1; c < cols; c += 1) {
        for (let r = 1; r < rows; r += 1) {
          const ix = (w / cols) * c + offsetX * 0.6;
          const iy = (h / rows) * r + offsetY * 0.6;
          const pulseAlpha = 0.14 + 0.14 * Math.sin(t * 1.4 + c + r);
          ctx.fillStyle = `rgba(239, 235, 227, ${pulseAlpha})`;
          ctx.fillRect(ix - 1.5, iy - 1.5, 3, 3);
        }
      }

      // Subtle slowly rotating orbital rings behind 3D sculpture
      const orbitCx = w * 0.68 + pointer.sx * 16;
      const orbitCy = h * 0.52 + pointer.sy * 16;
      ctx.save();
      ctx.translate(orbitCx, orbitCy);
      ctx.rotate(t * 0.08);
      ctx.strokeStyle = 'rgba(239, 235, 227, 0.045)';
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.34, 0, Math.PI * 1.35);
      ctx.stroke();

      ctx.rotate(-t * 0.14);
      ctx.strokeStyle = 'rgba(212, 240, 25, 0.05)';
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.44, 0.4, Math.PI * 1.15);
      ctx.stroke();
      ctx.restore();

      // Travelling light pulses along grid lines
      pulses.forEach((p) => {
        if (!prefersReducedMotion) {
          p.progress = (p.progress + p.speed) % 1;
        }
        if (p.axis === 'x') {
          const lx = (w / cols) * p.lineIndex + offsetX * 0.6;
          const ly = p.progress * h;
          const grad = ctx.createLinearGradient(lx, ly - 48, lx, ly + 48);
          grad.addColorStop(0, 'rgba(239, 235, 227, 0)');
          grad.addColorStop(0.5, 'rgba(239, 235, 227, 0.24)');
          grad.addColorStop(1, 'rgba(239, 235, 227, 0)');
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(lx, ly - 48);
          ctx.lineTo(lx, ly + 48);
          ctx.stroke();
        } else {
          const ly = (h / rows) * p.lineIndex + offsetY * 0.6;
          const lx = p.progress * w;
          const grad = ctx.createLinearGradient(lx - 60, ly, lx + 60, ly);
          grad.addColorStop(0, 'rgba(212, 240, 25, 0)');
          grad.addColorStop(0.5, 'rgba(212, 240, 25, 0.2)');
          grad.addColorStop(1, 'rgba(212, 240, 25, 0)');
          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(lx - 60, ly);
          ctx.lineTo(lx + 60, ly);
          ctx.stroke();
        }
      });

      // LAYER 02 & 04 — Sparse multi-depth particles with parallax
      particles.forEach((pt) => {
        if (!prefersReducedMotion) {
          pt.x += pt.vx;
          pt.y += pt.vy;
          if (pt.x < 0) pt.x = 1;
          if (pt.x > 1) pt.x = 0;
          if (pt.y < 0) pt.y = 1;
        }
        const px = pt.x * w + pointer.sx * 24 * pt.depth;
        const py = pt.y * h + pointer.sy * 24 * pt.depth;
        const alpha = 0.08 + 0.1 * Math.sin(t * 1.2 + pt.phase);
        ctx.fillStyle = `rgba(239, 235, 227, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, pt.r, 0, Math.PI * 2);
        ctx.fill();
      });

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-ambient-canvas" aria-hidden="true" />;
}
