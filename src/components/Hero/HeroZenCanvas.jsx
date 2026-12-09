import React, { useEffect, useRef } from 'react';

/**
 * Master-Level Japanese Zen Background Canvas:
 * Supports main engines ('sumi', 'waves', 'komorebi', 'kanji', 'sakura')
 * Plus 5 Elevated Haute-Couture Zen Drift (桜吹雪) Sub-Styles:
 *  - 'gold': 金粉桜吹雪 (24K Gold Foil Flakes + Frosted Petals + Golden Magnetic Vortex)
 *  - 'ink': 墨桜水墨 (Calligraphic Sumi-e Ink Petals with Bleeding Watercolor Trails)
 *  - 'yozakura': 夜桜幽玄 (Midnight Bioluminescent Petals + Floating Firefly Spores)
 *  - 'origami': 折紙幾何 (Geometric Washi Paper Facets & Cranes with 2.5D Tumble)
 *  - 'momiji': 紅葉秋嵐 (Kyoto Autumn Maple Leaves with 3-Layer Depth of Field & Cyclone Vortex)
 */
export default function HeroZenCanvas({ activeAnim = 'sakura', driftStyle = 'gold' }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    let width = (canvas.width = Math.floor(canvas.offsetWidth * dpr || window.innerWidth * dpr));
    let height = (canvas.height = Math.floor(canvas.offsetHeight * dpr || window.innerHeight * dpr));

    const resize = () => {
      if (!canvas) return;
      width = canvas.width = Math.floor(canvas.offsetWidth * dpr);
      height = canvas.height = Math.floor(canvas.offsetHeight * dpr);
    };
    window.addEventListener('resize', resize, { passive: true });

    // Mouse & physics tracker
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      velX: 0,
      velY: 0,
      speed: 0,
      isDown: false,
      clickShock: 0,
    };

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (width / rect.width);
      const y = (e.clientY - rect.top) * (height / rect.height);
      mouse.velX = x - mouse.targetX;
      mouse.velY = y - mouse.targetY;
      mouse.speed = Math.hypot(mouse.velX, mouse.velY);
      mouse.targetX = x;
      mouse.targetY = y;
    };

    const handlePointerDown = () => {
      mouse.isDown = true;
      mouse.clickShock = 1.0;
    };
    const handlePointerUp = () => {
      mouse.isDown = false;
    };

    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointerup', handlePointerUp);

    // ─────────────────────────────────────────────────────────────
    // MAIN ENGINES: 1. SUMI, 2. WAVES, 3. KOMOREBI, 4. KANJI
    // ─────────────────────────────────────────────────────────────
    const inkDrops = [];
    for (let i = 0; i < 24; i++) {
      inkDrops.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 40 + Math.random() * 90,
        maxRadius: 120 + Math.random() * 160,
        alpha: 0.08 + Math.random() * 0.12,
        decay: 0.0004 + Math.random() * 0.0006,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
      });
    }

    const renderSumi = () => {
      ctx.fillStyle = 'rgba(247, 246, 242, 0.08)';
      ctx.fillRect(0, 0, width, height);

      if (mouse.speed > 6 || mouse.isDown) {
        if (inkDrops.length < 60) {
          inkDrops.push({
            x: mouse.x + (Math.random() - 0.5) * 40,
            y: mouse.y + (Math.random() - 0.5) * 40,
            radius: 20 + Math.random() * 30,
            maxRadius: mouse.isDown ? 240 : 130 + Math.random() * 100,
            alpha: mouse.isDown ? 0.35 : 0.18,
            decay: 0.0008,
            vx: mouse.velX * 0.02 + (Math.random() - 0.5) * 0.5,
            vy: mouse.velY * 0.02 + (Math.random() - 0.5) * 0.5,
          });
        }
      }

      for (let i = inkDrops.length - 1; i >= 0; i--) {
        const d = inkDrops[i];
        d.x += d.vx;
        d.y += d.vy;
        d.radius += (d.maxRadius - d.radius) * 0.02;
        d.alpha -= d.decay;
        if (d.alpha <= 0) {
          inkDrops.splice(i, 1);
          continue;
        }

        const grad = ctx.createRadialGradient(d.x, d.y, 0, d.x, d.y, d.radius);
        grad.addColorStop(0, `rgba(18, 19, 21, ${d.alpha * 1.5})`);
        grad.addColorStop(0.35, `rgba(28, 30, 34, ${d.alpha * 0.9})`);
        grad.addColorStop(0.7, `rgba(60, 62, 68, ${d.alpha * 0.3})`);
        grad.addColorStop(1, 'rgba(247, 246, 242, 0)');

        ctx.beginPath();
        ctx.arc(d.x, d.y, d.radius, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
      }
    };

    const renderWaves = (time) => {
      ctx.clearRect(0, 0, width, height);
      const lineCount = 28;
      const spacing = height / (lineCount + 2);
      ctx.lineWidth = 1.2;

      for (let i = 0; i < lineCount; i++) {
        const baseY = spacing * (i + 1.5);
        ctx.beginPath();
        const isAccent = i % 7 === 0;
        ctx.strokeStyle = isAccent ? 'rgba(217, 56, 30, 0.35)' : 'rgba(18, 19, 21, 0.12)';

        for (let x = 0; x <= width; x += 15) {
          const wave1 = Math.sin(x * 0.003 + time * 1.2 + i * 0.25) * 14;
          const wave2 = Math.cos(x * 0.006 - time * 0.8 + i * 0.15) * 8;
          const dx = x - mouse.x;
          const dy = baseY - mouse.y;
          const dist = Math.hypot(dx, dy);
          let mouseDistort = 0;
          if (dist < 320) {
            mouseDistort = Math.sin((320 - dist) * 0.03 - time * 4.0) * (320 - dist) * 0.22;
          }
          const y = baseY + wave1 + wave2 + mouseDistort;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }
    };

    const leaves = [];
    for (let i = 0; i < 22; i++) {
      leaves.push({
        baseX: width * 0.65 + (Math.random() - 0.5) * (width * 0.5),
        baseY: height * 0.35 + (Math.random() - 0.5) * (height * 0.5),
        sizeX: 60 + Math.random() * 110,
        sizeY: 30 + Math.random() * 50,
        angle: Math.random() * Math.PI,
        speed: 0.6 + Math.random() * 0.8,
        opacity: 0.04 + Math.random() * 0.06,
      });
    }

    const renderKomorebi = (time) => {
      ctx.clearRect(0, 0, width, height);
      const sunGrad = ctx.createRadialGradient(
        width * 0.85 + (mouse.x - width / 2) * 0.08,
        height * 0.15 + (mouse.y - height / 2) * 0.08,
        0,
        width * 0.85,
        height * 0.15,
        width * 0.8
      );
      sunGrad.addColorStop(0, 'rgba(255, 250, 240, 0.45)');
      sunGrad.addColorStop(0.5, 'rgba(255, 245, 230, 0.12)');
      sunGrad.addColorStop(1, 'rgba(247, 246, 242, 0)');
      ctx.fillStyle = sunGrad;
      ctx.fillRect(0, 0, width, height);

      leaves.forEach((l, idx) => {
        const swayX = Math.sin(time * l.speed + idx) * 25 + (mouse.x - width / 2) * 0.04;
        const swayY = Math.cos(time * l.speed * 0.8 + idx) * 18 + (mouse.y - height / 2) * 0.04;
        const currentAngle = l.angle + Math.sin(time * 0.6 + idx) * 0.18;

        ctx.save();
        ctx.translate(l.baseX + swayX, l.baseY + swayY);
        ctx.rotate(currentAngle);
        ctx.fillStyle = `rgba(18, 20, 24, ${l.opacity})`;
        ctx.beginPath();
        ctx.ellipse(0, 0, l.sizeX, l.sizeY, 0, 0, Math.PI * 2);
        ctx.filter = 'blur(16px)';
        ctx.fill();
        ctx.restore();
      });
      ctx.filter = 'none';
    };

    const kanjiLines = [
      '構想 • 余白 • 調和 • 職人 • 一期一会 • 侘寂 • 静寂 • 永遠',
      'ARCHITECTURE • STILLNESS • ENDURING • CRAFT • POETRY',
      '無為自然 • 洗練 • 禅美 • 陰翳礼讃 • 空間 • 呼吸 • 精神',
      'MUHAMMAD GRATA HERLI • STUDIO EST 2026 • JAKARTA TOKYO',
      '間 • 白銀比 • 枯淡 • 幽玄 • 直観 • 伝統 • 革新 • 結実',
    ];

    const renderKanji = (time) => {
      ctx.clearRect(0, 0, width, height);
      ctx.font = '300 24px "Noto Serif JP", "Cormorant Garamond", serif';
      ctx.letterSpacing = '0.35em';

      kanjiLines.forEach((line, idx) => {
        const speed = (idx % 2 === 0 ? 1 : -1) * (18 + idx * 4);
        const offsetX = ((time * speed) % (width * 1.5)) - width * 0.25;
        const baseY = height * (0.2 + idx * 0.16);
        const waveY = Math.sin(time * 1.2 + idx * 0.8) * 16;
        const isVermilion = idx === 1;

        ctx.fillStyle = isVermilion ? 'rgba(217, 56, 30, 0.22)' : 'rgba(18, 19, 21, 0.08)';

        ctx.save();
        ctx.rotate(-0.04);
        ctx.fillText(line, offsetX, baseY + waveY);
        ctx.fillText(line, offsetX + width * 1.2, baseY + waveY);
        ctx.restore();
      });
    };

    // ─────────────────────────────────────────────────────────────
    // 🌸 ZEN DRIFT 5 ELEVATED STYLES
    // ─────────────────────────────────────────────────────────────

    // 1. 金粉 (KINPAKU GOLD FLAKE & PETALS)
    const goldFlakes = [];
    for (let i = 0; i < 50; i++) {
      goldFlakes.push({
        x: Math.random() * width,
        y: Math.random() * height,
        isPetal: i % 3 === 0,
        size: i % 3 === 0 ? 10 + Math.random() * 12 : 3 + Math.random() * 5,
        speedY: 0.6 + Math.random() * 0.9,
        speedX: -0.3 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: 0.015 + Math.random() * 0.025,
        flip: Math.random() * Math.PI,
        sparkle: Math.random() * Math.PI,
        aspectRatio: 0.5 + Math.random() * 0.5,
      });
    }

    const renderZenGold = (time) => {
      ctx.clearRect(0, 0, width, height);

      goldFlakes.forEach((p) => {
        p.sparkle += 0.04;
        const shimmer = Math.sin(p.sparkle) * 0.35 + 0.65;

        // Interactive gold magnetic vortex
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);

        let vortexX = 0;
        let vortexY = 0;
        if (dist < 340 && dist > 10) {
          // Tangential swirl + pull
          const force = (340 - dist) / 340;
          vortexX = (-dy / dist) * force * 3.5 + (dx / dist) * force * 1.2;
          vortexY = (dx / dist) * force * 3.5 + (dy / dist) * force * 1.2;
        }

        // Shockwave burst
        if (mouse.clickShock > 0.05) {
          const push = ((380 - Math.min(dist, 380)) / 380) * mouse.clickShock * 12;
          p.x -= (dx / Math.max(dist, 1)) * push;
          p.y -= (dy / Math.max(dist, 1)) * push;
        }

        p.y += p.speedY + vortexY;
        p.x += p.speedX + Math.sin(time * 0.9 + p.size) * 0.8 + vortexX;
        p.rot += p.rotSpeed;
        p.flip += 0.025;

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
        }
        if (p.x > width + 30) p.x = -20;
        if (p.x < -30) p.x = width + 20;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.sin(p.flip), 1);

        if (p.isPetal) {
          // Frosted translucent petal with gold leaf trim
          ctx.fillStyle = `rgba(240, 235, 228, ${0.4 * shimmer})`;
          ctx.strokeStyle = `rgba(212, 175, 55, ${0.65 * shimmer})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.6, p.size * 0.8, p.size * 0.8, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.8, -p.size * 0.8, -p.size * 0.6, 0, -p.size);
          ctx.fill();
          ctx.stroke();
        } else {
          // 24K Gold foil leaf fragment
          const goldGrad = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
          goldGrad.addColorStop(0, `rgba(255, 235, 160, ${0.9 * shimmer})`);
          goldGrad.addColorStop(0.5, `rgba(212, 175, 55, ${0.95 * shimmer})`);
          goldGrad.addColorStop(1, `rgba(163, 128, 84, ${0.7 * shimmer})`);

          ctx.fillStyle = goldGrad;
          ctx.beginPath();
          // Irregular gold foil polygon
          ctx.moveTo(-p.size * 0.8, -p.size * 0.5);
          ctx.lineTo(p.size * 0.6, -p.size * 0.8);
          ctx.lineTo(p.size * 0.9, p.size * 0.4);
          ctx.lineTo(-p.size * 0.4, p.size * 0.9);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      });
    };

    // 2. 墨桜 (SUMI-E INK PETALS WITH WATERCOLOR TRAILS)
    const inkPetals = [];
    for (let i = 0; i < 35; i++) {
      inkPetals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 9 + Math.random() * 11,
        speedY: 0.5 + Math.random() * 0.8,
        speedX: -0.3 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: 0.01 + Math.random() * 0.02,
        flip: Math.random() * Math.PI,
        history: [],
      });
    }

    const renderZenInk = (time) => {
      // Soft trailing accumulation for ink bleeding
      ctx.fillStyle = 'rgba(247, 246, 242, 0.07)';
      ctx.fillRect(0, 0, width, height);

      inkPetals.forEach((p) => {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time * 0.7 + p.size) * 0.9;
        p.rot += p.rotSpeed;
        p.flip += 0.02;

        // Leave faint trailing ink wash
        p.history.push({ x: p.x, y: p.y });
        if (p.history.length > 8) p.history.shift();

        if (p.y > height + 20) {
          p.y = -20;
          p.x = Math.random() * width;
          p.history = [];
        }
        if (p.x > width + 20) p.x = -20;
        if (p.x < -20) p.x = width + 20;

        // Draw bleeding brushstroke trail
        if (p.history.length > 2) {
          ctx.beginPath();
          ctx.moveTo(p.history[0].x, p.history[0].y);
          for (let h = 1; h < p.history.length; h++) {
            ctx.lineTo(p.history[h].x, p.history[h].y);
          }
          ctx.strokeStyle = 'rgba(20, 22, 26, 0.04)';
          ctx.lineWidth = p.size * 0.6;
          ctx.lineCap = 'round';
          ctx.stroke();
        }

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(Math.sin(p.flip), 1);

        // Sumi-e black calligraphic petal
        ctx.fillStyle = 'rgba(18, 20, 24, 0.28)';
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.5, p.size * 0.85, p.size * 0.85, 0, p.size);
        ctx.bezierCurveTo(-p.size * 0.85, p.size * 0.85, -p.size * 0.85, -p.size * 0.5, 0, -p.size);
        ctx.fill();

        // Tip accent in vermilion ink
        ctx.fillStyle = 'rgba(217, 56, 30, 0.45)';
        ctx.beginPath();
        ctx.arc(0, p.size * 0.7, p.size * 0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      });
    };

    // 3. 夜桜 (YOZAKURA MIDNIGHT BIOLUMINESCENCE)
    const yozakuraPetals = [];
    for (let i = 0; i < 40; i++) {
      yozakuraPetals.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 8 + Math.random() * 12,
        speedY: 0.55 + Math.random() * 0.85,
        speedX: -0.4 + Math.random() * 0.8,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: 0.012 + Math.random() * 0.02,
        flip: Math.random() * Math.PI,
        glowPulse: Math.random() * Math.PI,
        isFirefly: i % 4 === 0,
      });
    }

    const renderZenYozakura = (time) => {
      // Midnight dark indigo atmospheric base
      ctx.fillStyle = 'rgba(12, 16, 22, 0.14)';
      ctx.fillRect(0, 0, width, height);

      yozakuraPetals.forEach((p) => {
        p.glowPulse += 0.035;
        const pulse = Math.sin(p.glowPulse) * 0.3 + 0.7;

        // Proximity to mouse lantern
        const dist = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        const mouseGlow = dist < 240 ? ((240 - dist) / 240) * 0.6 : 0;

        if (p.isFirefly) {
          // Floating firefly spore drifting upward
          p.y -= 0.4;
          p.x += Math.sin(time * 1.5 + p.size) * 0.8;
          if (p.y < -20) p.y = height + 20;

          ctx.save();
          ctx.beginPath();
          ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(180, 230, 255, ${0.85 * pulse + mouseGlow})`;
          ctx.shadowBlur = 14;
          ctx.shadowColor = 'rgba(120, 210, 255, 0.9)';
          ctx.fill();
          ctx.restore();
        } else {
          p.y += p.speedY;
          p.x += p.speedX + Math.sin(time * 0.8 + p.size) * 0.8;
          p.rot += p.rotSpeed;
          p.flip += 0.02;

          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -20;
          if (p.x < -20) p.x = width + 20;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.scale(Math.sin(p.flip), 1);

          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(150, 190, 240, 0.6)';
          ctx.fillStyle = `rgba(200, 225, 250, ${0.45 * pulse + mouseGlow})`;

          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.bezierCurveTo(p.size * 0.8, -p.size * 0.6, p.size * 0.8, p.size * 0.8, 0, p.size);
          ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.8, -p.size * 0.8, -p.size * 0.6, 0, -p.size);
          ctx.fill();
          ctx.restore();
        }
      });
    };

    // 4. 折紙 (ORIGAMI GEOMETRIC WASHI PAPER DRIFT)
    const origamiPieces = [];
    for (let i = 0; i < 32; i++) {
      origamiPieces.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 14 + Math.random() * 14,
        speedY: 0.7 + Math.random() * 0.9,
        speedX: -0.3 + Math.random() * 0.6,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: 0.015 + Math.random() * 0.025,
        flip: Math.random() * Math.PI,
        type: i % 3, // 0: crane facet, 1: folded diamond, 2: split triangle
      });
    }

    const renderZenOrigami = (time) => {
      ctx.clearRect(0, 0, width, height);

      origamiPieces.forEach((p) => {
        // High velocity mouse aerodynamic flick
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.hypot(dx, dy);

        let windFlutter = 0;
        if (dist < 260) {
          const push = ((260 - dist) / 260) * 4.0;
          p.x += (dx / Math.max(dist, 1)) * push;
          p.y += (dy / Math.max(dist, 1)) * push;
          windFlutter = 0.08;
        }

        p.y += p.speedY;
        p.x += p.speedX + Math.sin(time * 1.1 + p.size) * 1.1;
        p.rot += p.rotSpeed + windFlutter;
        p.flip += 0.03 + windFlutter;

        if (p.y > height + 25) {
          p.y = -25;
          p.x = Math.random() * width;
        }
        if (p.x > width + 25) p.x = -25;
        if (p.x < -25) p.x = width + 25;

        const flipScale = Math.sin(p.flip);

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(flipScale, 1);

        // Folded paper micro-shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
        ctx.beginPath();
        ctx.ellipse(3, 6, p.size * 0.8, p.size * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();

        if (p.type === 0) {
          // Origami Crane / Diamond Facet (Two-tone creased shading)
          // Front white washi face
          ctx.fillStyle = flipScale > 0 ? 'rgba(250, 248, 242, 0.85)' : 'rgba(217, 56, 30, 0.75)';
          ctx.strokeStyle = 'rgba(40, 42, 46, 0.25)';
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size * 0.7, 0);
          ctx.lineTo(0, p.size * 0.6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Creased shaded wing
          ctx.fillStyle = flipScale > 0 ? 'rgba(228, 224, 215, 0.75)' : 'rgba(180, 40, 20, 0.65)';
          ctx.beginPath();
          ctx.moveTo(0, -p.size);
          ctx.lineTo(-p.size * 0.7, 0);
          ctx.lineTo(0, p.size * 0.6);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        } else {
          // Creased Geometric Triangle
          ctx.fillStyle = flipScale > 0 ? 'rgba(245, 242, 235, 0.85)' : 'rgba(30, 32, 36, 0.55)';
          ctx.strokeStyle = 'rgba(217, 56, 30, 0.4)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(-p.size * 0.6, -p.size * 0.5);
          ctx.lineTo(p.size * 0.7, -p.size * 0.2);
          ctx.lineTo(0, p.size * 0.7);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }

        ctx.restore();
      });
    };

    // 5. 桜紅葉 (SAKURA BLOSSOM & AUTUMN VORTEX WITH 3-LAYER DEPTH OF FIELD)
    const sakuraPalettes = [
      {
        core: 'rgba(217, 56, 30, 0.95)',
        mid: 'rgba(255, 180, 195, 0.88)',
        edge: 'rgba(255, 245, 248, 0.82)',
        vein: 'rgba(217, 56, 30, 0.35)',
        stamen: 'rgba(217, 56, 30, 0.8)',
        anther: 'rgba(240, 190, 60, 0.95)',
      },
      {
        core: 'rgba(195, 48, 22, 0.95)',
        mid: 'rgba(242, 155, 80, 0.86)',
        edge: 'rgba(255, 235, 210, 0.82)',
        vein: 'rgba(180, 42, 18, 0.4)',
        stamen: 'rgba(212, 140, 45, 0.85)',
        anther: 'rgba(255, 215, 0, 1)',
      },
      {
        core: 'rgba(217, 56, 30, 0.8)',
        mid: 'rgba(248, 240, 243, 0.92)',
        edge: 'rgba(255, 255, 255, 0.88)',
        vein: 'rgba(210, 160, 172, 0.32)',
        stamen: 'rgba(217, 56, 30, 0.65)',
        anther: 'rgba(235, 185, 65, 0.95)',
      },
    ];

    const momijiColors = [
      'rgba(217, 56, 30, 0.85)', // Vermilion scarlet
      'rgba(212, 140, 45, 0.85)', // Burnt golden amber
      'rgba(165, 42, 42, 0.85)', // Kyoto deep crimson
      'rgba(38, 40, 44, 0.75)',  // Charcoal sumi
    ];

    // Helper: Draw intact 5-petal Sakura blossom flower with signature cleft notches
    const drawFullSakuraBlossom = (ctx, r, palette) => {
      // 5 notched petals
      for (let i = 0; i < 5; i++) {
        const angle = (i * Math.PI * 2) / 5;
        ctx.save();
        ctx.rotate(angle);

        const grad = ctx.createRadialGradient(0, 0, r * 0.08, 0, -r * 0.65, r * 0.9);
        grad.addColorStop(0, palette.core);
        grad.addColorStop(0.55, palette.mid);
        grad.addColorStop(1, palette.edge);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        // Signature notched tip petal
        ctx.bezierCurveTo(-r * 0.38, -r * 0.28, -r * 0.44, -r * 0.74, -r * 0.16, -r);
        ctx.quadraticCurveTo(0, -r * 0.82, r * 0.16, -r);
        ctx.bezierCurveTo(r * 0.44, -r * 0.74, r * 0.38, -r * 0.28, 0, 0);
        ctx.closePath();
        ctx.fill();

        // Subtle petal vein
        ctx.strokeStyle = palette.vein;
        ctx.lineWidth = Math.max(0.6, r * 0.025);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -r * 0.78);
        ctx.stroke();

        ctx.restore();
      }

      // Radiating floral stamens & golden anthers
      ctx.save();
      const stamenCount = 10;
      for (let s = 0; s < stamenCount; s++) {
        const sa = (s * Math.PI * 2) / stamenCount;
        const sLen = r * 0.28;
        ctx.strokeStyle = palette.stamen;
        ctx.lineWidth = Math.max(0.5, r * 0.02);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        const sx = Math.cos(sa) * sLen;
        const sy = Math.sin(sa) * sLen;
        ctx.lineTo(sx, sy);
        ctx.stroke();

        // Golden anther dot at tip
        ctx.fillStyle = palette.anther;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(1.2, r * 0.04), 0, Math.PI * 2);
        ctx.fill();
      }

      // Core floral pistil
      ctx.fillStyle = palette.core;
      ctx.beginPath();
      ctx.arc(0, 0, r * 0.12, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };

    // Helper: Single notched Sakura petal
    const drawSingleSakuraPetal = (ctx, r, palette) => {
      const grad = ctx.createRadialGradient(0, 0, r * 0.1, 0, -r * 0.6, r * 0.85);
      grad.addColorStop(0, palette.core);
      grad.addColorStop(0.55, palette.mid);
      grad.addColorStop(1, palette.edge);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-r * 0.44, -r * 0.32, -r * 0.48, -r * 0.78, -r * 0.16, -r);
      ctx.quadraticCurveTo(0, -r * 0.84, r * 0.16, -r);
      ctx.bezierCurveTo(r * 0.48, -r * 0.78, r * 0.44, -r * 0.32, 0, 0);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = palette.vein;
      ctx.lineWidth = Math.max(0.6, r * 0.025);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, -r * 0.8);
      ctx.stroke();
    };

    // Helper: Momiji Japanese maple leaf
    const drawMomijiLeaf = (ctx, r, color) => {
      ctx.fillStyle = color;
      ctx.beginPath();
      for (let pt = 0; pt < 5; pt++) {
        const a = (pt / 5) * Math.PI * 1.5 - Math.PI * 0.75;
        const len = pt === 2 ? r * 1.15 : pt === 1 || pt === 3 ? r * 0.92 : r * 0.68;
        const tipX = Math.cos(a) * len;
        const tipY = Math.sin(a) * len;
        if (pt === 0) ctx.moveTo(0, r * 0.2);
        ctx.quadraticCurveTo(tipX * 0.5, tipY * 0.8, tipX, tipY);
        ctx.quadraticCurveTo(tipX * 0.7, tipY * 0.4, 0, r * 0.2);
      }
      ctx.fill();
    };

    // Initialize 48 floral items in 3 depth layers
    const momijiLeaves = [];
    for (let i = 0; i < 48; i++) {
      // 3 depth tiers: 0 = far background, 1 = midground, 2 = foreground macro
      const tier = i < 18 ? 0 : i < 38 ? 1 : 2;
      const kind = i % 3 === 0 ? 'blossom' : i % 3 === 1 ? 'petal' : 'maple';
      
      momijiLeaves.push({
        tier,
        kind,
        x: Math.random() * width,
        y: Math.random() * height,
        size:
          kind === 'blossom'
            ? (tier === 2 ? 34 + Math.random() * 14 : tier === 1 ? 22 + Math.random() * 8 : 12 + Math.random() * 6)
            : kind === 'petal'
            ? (tier === 2 ? 24 + Math.random() * 10 : tier === 1 ? 15 + Math.random() * 6 : 8 + Math.random() * 4)
            : (tier === 2 ? 30 + Math.random() * 12 : tier === 1 ? 18 + Math.random() * 7 : 10 + Math.random() * 5),
        speedY: tier === 2 ? 1.4 : tier === 1 ? 0.95 : 0.55,
        speedX: (Math.random() - 0.5) * 0.8,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (0.015 + Math.random() * 0.02) * (tier === 2 ? 1.3 : 1),
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.02 + Math.random() * 0.02,
        tilt: Math.random() * Math.PI * 2,
        tiltSpeed: 0.015 + Math.random() * 0.015,
        palette: sakuraPalettes[i % sakuraPalettes.length],
        mapleColor: momijiColors[i % momijiColors.length],
      });
    }

    // 25 Golden Pollen & Dust Particles
    const pollenParticles = [];
    for (let i = 0; i < 28; i++) {
      pollenParticles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: 1.5 + Math.random() * 2.5,
        speedY: 0.3 + Math.random() * 0.6,
        speedX: (Math.random() - 0.5) * 0.5,
        alpha: 0.3 + Math.random() * 0.5,
        pulse: Math.random() * Math.PI * 2,
      });
    }

    const renderZenMomiji = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Mouse interactive autumn cyclone vortex & click shockwave
      const cycloneStrength = Math.min(mouse.speed * 0.05 + mouse.clickShock * 3.5, 5.0);

      // Render floating golden pollen dust in background
      pollenParticles.forEach((sp) => {
        sp.y += sp.speedY;
        sp.x += sp.speedX + Math.sin(time * 1.5 + sp.pulse) * 0.5;
        sp.pulse += 0.03;
        if (sp.y > height + 10) { sp.y = -10; sp.x = Math.random() * width; }
        const pulseAlpha = sp.alpha * (0.6 + Math.sin(sp.pulse) * 0.4);
        ctx.fillStyle = `rgba(235, 195, 80, ${pulseAlpha})`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      });

      momijiLeaves.forEach((p) => {
        const dx = mouse.x - p.x;
        const dy = mouse.y - p.y;
        const dist = Math.hypot(dx, dy);

        let vortexX = 0;
        let vortexY = 0;
        if (dist < 340 && dist > 15) {
          const force = ((340 - dist) / 340) * cycloneStrength;
          // Tangential rotational vortex + suction
          vortexX = ((-dy / dist) * 4.5 + (dx / dist) * 1.2) * force;
          vortexY = ((dx / dist) * 4.5 + (dy / dist) * 1.2) * force;
        }

        // Click shockwave expansion
        if (mouse.clickShock > 0.05 && dist < 380 && dist > 10) {
          const shockForce = (1 - dist / 380) * mouse.clickShock * 12.0;
          vortexX -= (dx / dist) * shockForce;
          vortexY -= (dy / dist) * shockForce;
        }

        p.y += p.speedY + vortexY;
        p.x += p.speedX + Math.sin(time * 0.85 + p.size) * 1.1 + vortexX;
        p.rot += p.rotSpeed + cycloneStrength * 0.01;
        p.flip += p.flipSpeed;
        p.tilt += p.tiltSpeed;

        if (p.y > height + 60) {
          p.y = -60;
          p.x = Math.random() * width;
        }
        if (p.x > width + 60) p.x = -60;
        if (p.x < -60) p.x = width + 60;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        // Realistic 3D tumbling across X and Y axes
        ctx.scale(Math.sin(p.flip), Math.cos(p.tilt));

        // High-performance depth-of-field opacity without costly ctx.filter
        const opacity = p.tier === 2 ? 0.45 : p.tier === 1 ? 0.88 : 0.28;
        ctx.globalAlpha = opacity;

        // Draw shape: full sakura blossom, single petal, or momiji leaf
        if (p.kind === 'blossom') {
          drawFullSakuraBlossom(ctx, p.size, p.palette);
        } else if (p.kind === 'petal') {
          drawSingleSakuraPetal(ctx, p.size, p.palette);
        } else {
          drawMomijiLeaf(ctx, p.size, p.mapleColor);
        }

        ctx.globalAlpha = 1;
        ctx.restore();
      });
    };

    // ─────────────────────────────────────────────────────────────
    // MAIN RAF LOOP (WITH OFFSCREEN PAUSE VIA INTERSECTION OBSERVER)
    // ─────────────────────────────────────────────────────────────
    let startTime = performance.now();
    let frameId = null;
    let isVisible = true;

    const animate = (now) => {
      if (!isVisible) {
        frameId = null;
        return;
      }
      frameId = requestAnimationFrame(animate);
      const time = (now - startTime) * 0.001;

      mouse.x += (mouse.targetX - mouse.x) * 0.08;
      mouse.y += (mouse.targetY - mouse.y) * 0.08;
      mouse.velX *= 0.88;
      mouse.velY *= 0.88;
      mouse.clickShock *= 0.92;

      if (activeAnim === 'waves') {
        renderWaves(time);
      } else if (activeAnim === 'komorebi') {
        renderKomorebi(time);
      } else if (activeAnim === 'kanji') {
        renderKanji(time);
      } else if (activeAnim === 'sumi') {
        renderSumi(time);
      } else {
        // ZEN DRIFT (5 SUB-STYLES)
        if (driftStyle === 'ink') {
          renderZenInk(time);
        } else if (driftStyle === 'yozakura') {
          renderZenYozakura(time);
        } else if (driftStyle === 'origami') {
          renderZenOrigami(time);
        } else if (driftStyle === 'momiji') {
          renderZenMomiji(time);
        } else {
          // Default: 24K Gold Leaf Flakes
          renderZenGold(time);
        }
      }
    };

    // Start RAF loop
    frameId = requestAnimationFrame(animate);

    // Pause canvas calculation when user scrolls down to other sections
    let observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !frameId) {
          startTime = performance.now();
          frameId = requestAnimationFrame(animate);
        } else if (!isVisible && frameId) {
          cancelAnimationFrame(frameId);
          frameId = null;
        }
      }, { threshold: 0.05 });
      observer.observe(canvas);
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      if (observer) observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, [activeAnim, driftStyle]);

  return (
    <canvas
      ref={canvasRef}
      className="hero-zen-2d-canvas"
      title="Interactive Japanese Zen Canvas • Move mouse to create wind vortex • Click for pulse"
    />
  );
}
