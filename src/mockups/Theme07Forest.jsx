import React, { useEffect, useRef } from 'react';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
  scrollToSection,
} from './shared/portfolioData';
import './Theme07Forest.css';

function MyceliumCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const mouse = { x: -999, y: -999 };
    const spores = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      spores.length = 0;
      for (let i = 0; i < 42; i += 1) {
        spores.push({
          x: Math.random() * canvas.offsetWidth,
          y: Math.random() * canvas.offsetHeight,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
        });
      }
    };
    resize();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < spores.length; i += 1) {
        const a = spores[i];
        a.x += a.vx;
        a.y += a.vy;
        if (a.x < 0 || a.x > w) a.vx *= -1;
        if (a.y < 0 || a.y > h) a.vy *= -1;

        const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (dm < 220) {
          ctx.strokeStyle = `rgba(184, 222, 111, ${(1 - dm / 220) * 0.55})`;
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(
            (a.x + mouse.x) / 2 + 18,
            (a.y + mouse.y) / 2 - 18,
            mouse.x,
            mouse.y
          );
          ctx.stroke();
        }

        for (let j = i + 1; j < spores.length; j += 1) {
          const b = spores[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 150) {
            ctx.strokeStyle = `rgba(184, 222, 111, ${(1 - d / 150) * 0.16})`;
            ctx.lineWidth = 0.8;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = 'rgba(184, 222, 111, 0.45)';
        ctx.beginPath();
        ctx.arc(a.x, a.y, 2, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fr-canvas" />;
}

export default function Theme07Forest() {
  const timeStr = useJakartaTime();

  return (
    <div className="fr-root">
      <header className="fr-header">
        <div className="fr-brand">HERBARIUM // MGH-CANOPY</div>
        <nav className="fr-nav">
          <button onClick={() => scrollToSection('about')}>TAXONOMY</button>
          <button onClick={() => scrollToSection('projects')}>SPECIMENS</button>
          <button onClick={() => scrollToSection('tech-stack')}>ROOTS</button>
          <button onClick={() => scrollToSection('contact')}>SEED</button>
        </nav>
        <div className="fr-clock">{timeStr}</div>
      </header>

      <section id="hero" className="fr-hero">
        <MyceliumCanvas />
        <div className="fr-hero-grid">
          <div>
            <span className="fr-kicker">NO. 07 — PRIMORDIAL MYCELIUM &amp; HERBARIUM</span>
            <h1 className="fr-title">
              Muhammad
              <br />
              <em>Grata</em> Herli.
            </h1>
            <p className="fr-manifesto">{PERSONA.manifesto}</p>
            <button className="fr-btn" onClick={() => scrollToSection('projects')}>
              INSPECT SPECIMENS ↗
            </button>
          </div>

          <div className="fr-specimen-card">
            <div className="fr-spec-label">SPECIMEN // HOMO TECHNOLOGICUS</div>
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="fr-spec-meta">
              <span>HABITAT: {PERSONA.location.toUpperCase()}</span>
              <span>{PERSONA.coords}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="fr-section">
        <span className="fr-tag">[ 01 ] BOTANICAL BIOGRAPHY</span>
        <p className="fr-bio">{PERSONA.bio}</p>
      </section>

      <section id="projects" className="fr-section">
        <span className="fr-tag">[ 02 ] PRESSED SPECIMEN PLATES</span>
        <div className="fr-plates">
          {projects.map((p, i) => (
            <a key={p.id} href={p.github} target="_blank" rel="noreferrer" className="fr-plate">
              <div className="fr-plate-head">
                <span>PLATE NO. 0{i + 1}</span>
                <span>{p.year || '2026'}</span>
              </div>
              <div className="fr-plate-img">
                <img src={p.image} alt={p.name} />
              </div>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <small>OPEN SPECIMEN ↗</small>
            </a>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="fr-section">
        <span className="fr-tag">[ 03 ] MYCELIUM ROOT SYSTEM</span>
        <div className="fr-roots-grid">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="fr-root-node">
              <strong>{t.name}</strong>
              <span>{t.category}</span>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="fr-footer">
        <span className="fr-tag">[ 04 ] PLANT A COLLABORATION</span>
        <a href={`mailto:${PERSONA.email}`} className="fr-footer-cta">
          Let&apos;s Grow Together ↗
        </a>
        <div className="fr-footer-row">
          <div className="fr-socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
          <span>{PERSONA.email}</span>
        </div>
      </footer>
    </div>
  );
}
