import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
  scrollToSection,
} from './shared/portfolioData';
import './Theme05Turkey.css';

function GirihTessellationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const pointer = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
    };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);

    let angle = 0;
    const drawStar = (cx, cy, outerR, innerR, points, rot, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rot);
      ctx.strokeStyle = `rgba(204, 107, 58, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let i = 0; i < points * 2; i += 1) {
        const r = i % 2 === 0 ? outerR : innerR;
        const a = (i * Math.PI) / points;
        const x = Math.cos(a) * r;
        const y = Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      const gap = 140;
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dist = Math.hypot(x - pointer.x, y - pointer.y);
          const boost = Math.max(0, 1 - dist / 300);
          drawStar(
            x,
            y,
            52 + boost * 14,
            24 + boost * 10,
            10,
            angle + boost * 0.6,
            0.14 + boost * 0.48
          );
          drawStar(x, y, 26, 12, 10, -angle * 1.4, 0.1 + boost * 0.3);
        }
      }

      angle += 0.0022;
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="tr-canvas" />;
}

export default function Theme05Turkey() {
  const rootRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.tr-rise', {
        y: 34,
        opacity: 0,
        stagger: 0.09,
        duration: 0.9,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="tr-root">
      <header className="tr-header">
        <div className="tr-brand">BOSPHORUS // MGH-2026</div>
        <nav className="tr-nav">
          <button onClick={() => scrollToSection('about')}>FELSEFE</button>
          <button onClick={() => scrollToSection('projects')}>ESERLER</button>
          <button onClick={() => scrollToSection('tech-stack')}>TEKNİK</button>
          <button onClick={() => scrollToSection('contact')}>İLETİŞİM</button>
        </nav>
        <div className="tr-clock">{timeStr}</div>
      </header>

      {/* HERO */}
      <section id="hero" className="tr-hero">
        <GirihTessellationCanvas />
        <div className="tr-hero-grid">
          <div className="tr-hero-copy">
            <span className="tr-kicker tr-rise">NO. 05 — OTTOMAN 10-FOLD GIRIH GEOMETRY</span>
            <h1 className="tr-title tr-rise">
              Muhammad
              <br />
              <em>Grata</em> Herli.
            </h1>
            <p className="tr-manifesto tr-rise">{PERSONA.manifesto}</p>
            <button className="tr-btn-copper tr-rise" onClick={() => scrollToSection('projects')}>
              ESERLERİ KEŞFET · EXPLORE ↗
            </button>
          </div>

          <div className="tr-iwan-arch tr-rise">
            <div className="tr-arch-inner">
              <img src="/dummy-portrait.png" alt={PERSONA.name} />
            </div>
            <div className="tr-arch-foot">
              <span>{PERSONA.roleShort.toUpperCase()}</span>
              <span>{PERSONA.coords}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="tr-section">
        <div className="tr-sec-head">
          <span>[ I ] BIOGRAPHY &amp; TESSELLATION</span>
          <span>ISTANBUL — JAKARTA</span>
        </div>
        <p className="tr-bio">{PERSONA.bio}</p>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="tr-section">
        <div className="tr-sec-head">
          <span>[ II ] SELECTED WORKS</span>
          <span>COPPER ARCHIVE</span>
        </div>
        <div className="tr-works-grid">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="tr-work-arch"
            >
              <div className="tr-work-img">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="tr-work-body">
                <span>0{i + 1} // {p.year || '2026'}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <small>OPEN REPOSITORY ↗</small>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="tr-section">
        <div className="tr-sec-head">
          <span>[ III ] ARSENAL &amp; TOOLS</span>
          <span>9 MODULES</span>
        </div>
        <div className="tr-tiles">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="tr-tile">
              <strong>{t.name}</strong>
              <span>{t.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="tr-footer">
        <span>[ IV ] DİYALOG</span>
        <a href={`mailto:${PERSONA.email}`} className="tr-footer-cta">
          LET&apos;S TALK ↗
        </a>
        <div className="tr-footer-row">
          <div className="tr-socials">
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
