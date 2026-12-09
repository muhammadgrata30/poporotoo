import { useEffect, useRef } from 'react';

export default function SiteBackgroundOptions({ optionId = '2', nebulaTint = 'rgba(120, 224, 255, 0.08)' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mode = String(optionId);
    let rafId;
    let w = window.innerWidth;
    let h = window.innerHeight;

    const pointer = { x: w * 0.5, y: h * 0.5, tx: w * 0.5, ty: h * 0.5, nx: 0, ny: 0 };
    const ripples = [];

    // Pre-seeded deterministic-feel pools per mode
    const stars = Array.from({ length: 82 }, (_, i) => ({
      x: ((i * 73.13) % 100) / 100,
      y: ((i * 37.91 + 17) % 100) / 100,
      r: 0.65 + (i % 4) * 0.45,
      depth: 0.25 + (i % 4) * 0.25,
      phase: (i * 1.37) % (Math.PI * 2),
      isFourPoint: i % 9 === 0,
      vy: -0.00004 - (i % 3) * 0.00003,
    }));

    const shootingStars = [
      { x: 0.15, y: 0.1, vx: 0.007, vy: 0.0038, life: 0, delay: 1.5 },
      { x: 0.72, y: 0.08, vx: -0.0065, vy: 0.0042, life: 0, delay: 4.8 },
    ];

    const motes = Array.from({ length: 58 }, (_, i) => ({
      x: ((i * 41.7) % 100) / 100,
      y: ((i * 63.3) % 100) / 100,
      r: 0.7 + (i % 3) * 0.65,
      speed: 0.00012 + (i % 4) * 0.00007,
      phase: i * 0.9,
    }));

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth || window.innerWidth;
      h = canvas.offsetHeight || window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e) => {
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.nx = (e.clientX / (w || 1) - 0.5) * 2;
      pointer.ny = (e.clientY / (h || 1) - 0.5) * 2;
      if (mode === '7' && Math.random() < 0.18 && ripples.length < 14) {
        ripples.push({ x: e.clientX, y: e.clientY, r: 8, maxR: 180 + Math.random() * 140, alpha: 0.28 });
      }
    };

    const onClick = (e) => {
      if (mode === '7' && ripples.length < 18) {
        ripples.push({ x: e.clientX, y: e.clientY, r: 10, maxR: 320, alpha: 0.42 });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('click', onClick, { passive: true });

    const drawFourPointStar = (cx, cy, outerR, alpha, tint = '#ffffff') => {
      const inner = outerR * 0.18;
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = tint;
      ctx.beginPath();
      for (let i = 0; i < 8; i += 1) {
        const rad = i % 2 === 0 ? outerR : inner;
        const ang = (i * Math.PI) / 4;
        const px = cx + Math.cos(ang) * rad;
        const py = cy + Math.sin(ang) * rad;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let t = 0;

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      pointer.x += (pointer.tx - pointer.x) * 0.07;
      pointer.y += (pointer.ty - pointer.y) * 0.07;
      const scrollPhase = (window.scrollY || 0) * 0.0014;
      if (!prefersReduced) t += 0.011;

      /* --- 01: MIDNIGHT-TEAL TOPOGRAPHIC CONTOURS (#020024 -> #097694) --- */
      if (mode === '1') {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 12, pointer.x, pointer.y, w * 0.44);
        glow.addColorStop(0, 'rgba(128, 224, 255, 0.11)');
        glow.addColorStop(0.55, 'rgba(18, 122, 168, 0.04)');
        glow.addColorStop(1, 'rgba(2, 0, 36, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        const lines = 22;
        for (let i = 0; i < lines; i += 1) {
          const baseY = ((i + 0.5) / lines) * h;
          const isAccent = i % 6 === 3;
          ctx.beginPath();
          for (let x = 0; x <= w; x += 24) {
            const nx = x / w;
            const wave =
              Math.sin(nx * 4.5 + t * 0.65 + i * 0.32 + scrollPhase) * 26 +
              Math.cos(nx * 8.2 - t * 0.42 + i * 0.5) * 14;
            const distP = Math.hypot(x - pointer.x, baseY + wave - pointer.y);
            const push = distP < 240 ? Math.sin((1 - distP / 240) * Math.PI) * 34 : 0;
            const py = baseY + wave + push;
            if (x === 0) ctx.moveTo(x, py);
            else ctx.lineTo(x, py);
          }
          ctx.strokeStyle = isAccent
            ? 'rgba(130, 232, 255, 0.16)'
            : `rgba(220, 242, 255, ${0.045 + (i % 3) * 0.025})`;
          ctx.lineWidth = isAccent ? 1.2 : 0.85;
          ctx.stroke();
        }
      }

      /* --- 02: CELESTIAL STARFIELD & CONSTELLATION THREADS --- */
      if (mode === '2') {
        const nebula = ctx.createRadialGradient(w * 0.72, h * 0.34, 20, w * 0.72, h * 0.34, w * 0.52);
        nebula.addColorStop(0, nebulaTint);
        nebula.addColorStop(0.55, 'rgba(255, 255, 255, 0.02)');
        nebula.addColorStop(1, 'rgba(2, 0, 36, 0)');
        ctx.fillStyle = nebula;
        ctx.fillRect(0, 0, w, h);

        const pts = stars.map((s) => {
          if (!prefersReduced) {
            s.y = (s.y + s.vy + 1) % 1;
          }
          const sx = s.x * w + pointer.nx * 28 * s.depth;
          const sy = ((s.y - scrollPhase * 0.08 * s.depth) % 1 + 1) % 1 * h + pointer.ny * 22 * s.depth;
          return { ...s, sx, sy };
        });

        // Gossamer constellation lines near pointer
        ctx.lineWidth = 0.7;
        for (let i = 0; i < pts.length; i += 1) {
          const a = pts[i];
          const da = Math.hypot(a.sx - pointer.x, a.sy - pointer.y);
          if (da > 280) continue;
          for (let j = i + 1; j < pts.length; j += 1) {
            const b = pts[j];
            const d = Math.hypot(a.sx - b.sx, a.sy - b.sy);
            if (d < 150) {
              const alpha = (1 - d / 150) * (1 - da / 280) * 0.24;
              ctx.strokeStyle = `rgba(244, 242, 236, ${alpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(a.sx, a.sy);
              ctx.lineTo(b.sx, b.sy);
              ctx.stroke();
            }
          }
        }

        pts.forEach((p) => {
          const twinkle = 0.28 + 0.58 * (0.5 + 0.5 * Math.sin(t * 2.1 + p.phase));
          if (p.isFourPoint) {
            drawFourPointStar(p.sx, p.sy, 6.5 * p.depth + 2, twinkle * 0.85, p.phase > 4 ? '#d4f019' : '#ffffff');
          } else {
            ctx.fillStyle = `rgba(245, 244, 238, ${(twinkle * 0.65).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.sx, p.sy, p.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });

        // Subtle shooting stars
        shootingStars.forEach((sh) => {
          if (prefersReduced) return;
          sh.life += 0.016;
          if (sh.life > sh.delay) {
            const prog = sh.life - sh.delay;
            if (prog < 1.1) {
              const hx = (sh.x + sh.vx * prog * 60) * w;
              const hy = (sh.y + sh.vy * prog * 60) * h;
              const tx = hx - sh.vx * 11000;
              const ty = hy - sh.vy * 11000;
              const grad = ctx.createLinearGradient(tx, ty, hx, hy);
              grad.addColorStop(0, 'rgba(255,255,255,0)');
              grad.addColorStop(1, `rgba(255,255,255,${((1 - prog / 1.1) * 0.55).toFixed(3)})`);
              ctx.strokeStyle = grad;
              ctx.lineWidth = 1.25;
              ctx.beginPath();
              ctx.moveTo(tx, ty);
              ctx.lineTo(hx, hy);
              ctx.stroke();
            } else {
              sh.life = 0;
              sh.x = 0.1 + Math.random() * 0.8;
              sh.y = 0.04 + Math.random() * 0.25;
            }
          }
        });
      }

      /* --- 03: LIQUID CHROME SILK RIBBONS --- */
      if (mode === '3') {
        for (let r = 0; r < 6; r += 1) {
          const yCenter = h * (0.18 + r * 0.13);
          const grad = ctx.createLinearGradient(0, yCenter - 80, w, yCenter + 80);
          grad.addColorStop(0, 'rgba(255,255,255,0)');
          grad.addColorStop(0.35, r === 2 ? 'rgba(212, 240, 25, 0.06)' : 'rgba(240, 238, 232, 0.065)');
          grad.addColorStop(0.55, 'rgba(255, 255, 255, 0.12)');
          grad.addColorStop(1, 'rgba(255,255,255,0)');

          ctx.beginPath();
          for (let x = 0; x <= w; x += 22) {
            const p = x / w;
            const yTop =
              yCenter +
              Math.sin(p * 3.6 + t * (0.55 + r * 0.08) + scrollPhase + r) * (54 + r * 8) +
              pointer.ny * 26 * (r % 2 === 0 ? 1 : -1);
            if (x === 0) ctx.moveTo(x, yTop);
            else ctx.lineTo(x, yTop);
          }
          for (let x = w; x >= 0; x -= 22) {
            const p = x / w;
            const yBot =
              yCenter +
              32 +
              Math.sin(p * 3.6 + t * (0.55 + r * 0.08) + scrollPhase + r + 0.35) * (54 + r * 8) +
              pointer.ny * 26 * (r % 2 === 0 ? 1 : -1);
            ctx.lineTo(x, yBot);
          }
          ctx.closePath();
          ctx.fillStyle = grad;
          ctx.fill();
        }
      }

      /* --- 04: MAGNETIC ARCHITECTURAL DOT-MATRIX --- */
      if (mode === '4') {
        const gap = 46;
        const waveX = ((t * 0.18) % 1.4 - 0.2) * w;
        for (let y = gap * 0.5; y < h; y += gap) {
          for (let x = gap * 0.5; x < w; x += gap) {
            const dx = x - pointer.x;
            const dy = y - pointer.y;
            const dist = Math.hypot(dx, dy);
            let px = x;
            let py = y;
            let rad = 1.1;
            let alpha = 0.14;

            if (dist < 210) {
              const force = 1 - dist / 210;
              px += (dx / (dist || 1)) * force * 18;
              py += (dy / (dist || 1)) * force * 18;
              rad = 1.1 + force * 2.2;
              alpha = 0.16 + force * 0.62;
            }

            const radarDist = Math.abs(x + y * 0.35 - waveX);
            if (radarDist < 90) {
              alpha += (1 - radarDist / 90) * 0.18;
            }

            ctx.fillStyle = dist < 95 ? `rgba(212, 240, 25, ${alpha.toFixed(3)})` : `rgba(242, 240, 234, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(px, py, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }

      /* --- 05: VOLUMETRIC CATHEDRAL LIGHT SHAFTS --- */
      if (mode === '5') {
        for (let i = 0; i < 5; i += 1) {
          const sx = w * (0.14 + i * 0.21) + Math.sin(t * 0.35 + i) * 44 + pointer.nx * 24;
          const beamW = 90 + (i % 3) * 65;
          const grad = ctx.createLinearGradient(sx, 0, sx - h * 0.42, h);
          grad.addColorStop(0, i === 2 ? 'rgba(212, 240, 25, 0.065)' : 'rgba(244, 241, 232, 0.085)');
          grad.addColorStop(0.58, 'rgba(244, 241, 232, 0.025)');
          grad.addColorStop(1, 'rgba(11, 11, 10, 0)');

          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.moveTo(sx, 0);
          ctx.lineTo(sx + beamW, 0);
          ctx.lineTo(sx + beamW - h * 0.46, h);
          ctx.lineTo(sx - h * 0.46, h);
          ctx.closePath();
          ctx.fill();
        }

        motes.forEach((m) => {
          if (!prefersReduced) {
            m.y = (m.y - m.speed + 1) % 1;
          }
          const mx = m.x * w + Math.sin(t + m.phase) * 18;
          const my = m.y * h;
          const a = 0.14 + 0.28 * (0.5 + 0.5 * Math.sin(t * 1.8 + m.phase));
          ctx.fillStyle = `rgba(248, 245, 236, ${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(mx, my, m.r, 0, Math.PI * 2);
          ctx.fill();
        });
      }

      /* --- 06: 3D PERSPECTIVE WIREFRAME HORIZON --- */
      if (mode === '6') {
        const vpX = w * 0.5 + pointer.nx * 60;
        const vpY = h * 0.48 + pointer.ny * 36;
        const floorBottom = h * 1.05;
        const ceilTop = -h * 0.05;

        const hGrad = ctx.createRadialGradient(vpX, vpY, 10, vpX, vpY, w * 0.46);
        hGrad.addColorStop(0, 'rgba(245, 243, 236, 0.08)');
        hGrad.addColorStop(1, 'rgba(11, 11, 10, 0)');
        ctx.fillStyle = hGrad;
        ctx.fillRect(0, 0, w, h);

        // Radial perspective spokes
        const spokes = 16;
        ctx.strokeStyle = 'rgba(240, 238, 232, 0.065)';
        ctx.lineWidth = 0.9;
        for (let i = -spokes; i <= spokes; i += 1) {
          const spread = (i / spokes) * w * 1.35;
          ctx.beginPath();
          ctx.moveTo(vpX, vpY);
          ctx.lineTo(vpX + spread, floorBottom);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(vpX, vpY);
          ctx.lineTo(vpX + spread, ceilTop);
          ctx.stroke();
        }

        // Moving horizontal depth rings synced with scroll + time
        const rings = 12;
        const offset = (t * 0.22 + scrollPhase * 0.45) % 1;
        for (let r = 0; r < rings; r += 1) {
          const depth = (r + offset) / rings;
          const eased = depth * depth;
          const yFloor = vpY + (floorBottom - vpY) * eased;
          const yCeil = vpY + (ceilTop - vpY) * eased;
          const alpha = eased * 0.14;
          ctx.strokeStyle = r === 5 ? `rgba(212, 240, 25, ${(alpha * 0.9).toFixed(3)})` : `rgba(242, 240, 234, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(0, yFloor);
          ctx.lineTo(w, yFloor);
          ctx.moveTo(0, yCeil);
          ctx.lineTo(w, yCeil);
          ctx.stroke();
        }
      }

      /* --- 07: OBSIDIAN WATER CAUSTICS & GLASS RINGS --- */
      if (mode === '7') {
        const cx = w * 0.5 + pointer.nx * 30;
        const cy = h * 0.5 + pointer.ny * 24;
        for (let k = 0; k < 8; k += 1) {
          const prog = ((t * 0.14 + k / 8 + scrollPhase * 0.1) % 1);
          const rad = prog * Math.max(w, h) * 0.68;
          const alpha = Math.sin(prog * Math.PI) * 0.12;
          ctx.strokeStyle = k === 3 ? `rgba(212, 240, 25, ${alpha.toFixed(3)})` : `rgba(242, 240, 234, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.ellipse(cx, cy, rad, rad * 0.68, Math.sin(t * 0.2 + k) * 0.18, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Interactive pointer ripples
        for (let i = ripples.length - 1; i >= 0; i -= 1) {
          const rp = ripples[i];
          rp.r += 2.6;
          rp.alpha *= 0.968;
          if (rp.r > rp.maxR || rp.alpha < 0.01) {
            ripples.splice(i, 1);
            continue;
          }
          ctx.strokeStyle = `rgba(255, 255, 255, ${rp.alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      /* --- 08: ATELIER COSMOS HYBRID (GRID + CHROME STARS + AURORA MIST) --- */
      if (mode === '8') {
        // Aurora smoked mist pools
        const ax1 = w * (0.28 + Math.sin(t * 0.3) * 0.09) + pointer.nx * 26;
        const ay1 = h * (0.36 + Math.cos(t * 0.25) * 0.08) + pointer.ny * 22;
        const ag1 = ctx.createRadialGradient(ax1, ay1, 10, ax1, ay1, w * 0.44);
        ag1.addColorStop(0, 'rgba(240, 236, 224, 0.08)');
        ag1.addColorStop(0.55, 'rgba(130, 128, 122, 0.025)');
        ag1.addColorStop(1, 'rgba(11, 11, 10, 0)');
        ctx.fillStyle = ag1;
        ctx.fillRect(0, 0, w, h);

        const ax2 = w * (0.76 + Math.cos(t * 0.24) * 0.08) - pointer.nx * 20;
        const ay2 = h * (0.68 + Math.sin(t * 0.28) * 0.08) - pointer.ny * 18;
        const ag2 = ctx.createRadialGradient(ax2, ay2, 10, ax2, ay2, w * 0.38);
        ag2.addColorStop(0, 'rgba(212, 240, 25, 0.042)');
        ag2.addColorStop(1, 'rgba(11, 11, 10, 0)');
        ctx.fillStyle = ag2;
        ctx.fillRect(0, 0, w, h);

        // Ultra-fine architectural crosshairs
        ctx.strokeStyle = 'rgba(240, 238, 232, 0.045)';
        ctx.lineWidth = 1;
        for (let c = 1; c < 4; c += 1) {
          const x = (w / 4) * c + pointer.nx * 8;
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.lineTo(x, h);
          ctx.stroke();
        }
        for (let r = 1; r < 3; r += 1) {
          const y = (h / 3) * r + pointer.ny * 8;
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(w, y);
          ctx.stroke();
        }

        // Floating 4-point chrome stars + micro dust
        stars.slice(0, 48).forEach((s) => {
          const sx = s.x * w + pointer.nx * 22 * s.depth;
          const sy = ((s.y - scrollPhase * 0.06 * s.depth) % 1 + 1) % 1 * h + pointer.ny * 18 * s.depth;
          const tw = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.9 + s.phase));
          if (s.isFourPoint) {
            drawFourPointStar(sx, sy, 7 * s.depth + 2, tw * 0.9, s.phase > 4 ? '#d4f019' : '#ffffff');
          } else {
            ctx.fillStyle = `rgba(244, 242, 236, ${(tw * 0.52).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, s.r, 0, Math.PI * 2);
            ctx.fill();
          }
        });
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('click', onClick);
    };
  }, [optionId, nebulaTint]);

  return <canvas ref={canvasRef} className="hero-ambient-canvas" aria-hidden="true" />;
}
