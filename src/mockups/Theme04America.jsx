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
import './Theme04America.css';

function HalftoneRadarCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const mouse = { x: -999, y: -999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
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

      const gap = 28;
      for (let x = gap / 2; x < w; x += gap) {
        for (let y = gap / 2; y < h; y += gap) {
          const dist = Math.hypot(x - mouse.x, y - mouse.y);
          const near = Math.max(0, 1 - dist / 200);
          ctx.fillStyle =
            near > 0.2
              ? `rgba(223, 41, 29, ${0.22 + near * 0.65})`
              : 'rgba(14, 14, 14, 0.12)';
          ctx.beginPath();
          ctx.arc(x, y, 1.5 + near * 4.5, 0, Math.PI * 2);
          ctx.fill();
        }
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

  return <canvas ref={canvasRef} className="us-canvas" />;
}

export default function Theme04America() {
  const rootRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to('.us-ticker-track', {
        xPercent: -50,
        duration: 18,
        ease: 'none',
        repeat: -1,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="us-root">
      {/* Broadsheet Masthead */}
      <header className="us-masthead">
        <div className="us-mast-meta">
          <span>VOL. XXVI // NO. 04</span>
          <span>APOLLO-NY BROADSHEET</span>
          <span>{timeStr}</span>
        </div>
        <div className="us-mast-title">THE GRATA DISPATCH</div>
        <nav className="us-mast-nav">
          <button onClick={() => scrollToSection('about')}>EDITORIAL</button>
          <button onClick={() => scrollToSection('projects')}>DISPATCHES</button>
          <button onClick={() => scrollToSection('tech-stack')}>TELEMETRY</button>
          <button onClick={() => scrollToSection('contact')}>WIRE</button>
        </nav>
      </header>

      {/* Ticker Tape */}
      <div className="us-ticker">
        <div className="us-ticker-track">
          <span>
            ★ BREAKING: {PERSONA.name.toUpperCase()} — {PERSONA.availability} — JAKARTA //{' '}
            {PERSONA.coords} ★ UI/UX &amp; FRONTEND ARCHITECTURE ★
          </span>
          <span>
            ★ BREAKING: {PERSONA.name.toUpperCase()} — {PERSONA.availability} — JAKARTA //{' '}
            {PERSONA.coords} ★ UI/UX &amp; FRONTEND ARCHITECTURE ★
          </span>
        </div>
      </div>

      {/* HERO BROADSHEET FRONT PAGE */}
      <section id="hero" className="us-hero">
        <HalftoneRadarCanvas />
        <div className="us-frontpage">
          <div className="us-col-lead">
            <span className="us-red-stamp">FRONT PAGE // {PERSONA.year}</span>
            <h1 className="us-headline">
              MUHAMMAD
              <br />
              GRATA HERLI
            </h1>
            <p className="us-subhead">{PERSONA.manifesto}</p>
            <button className="us-btn-red" onClick={() => scrollToSection('projects')}>
              READ SELECTED WORKS ↗
            </button>
          </div>

          <div className="us-col-photo">
            <div className="us-photo-box">
              <img src="/dummy-portrait.png" alt={PERSONA.name} />
              <div className="us-photo-cap">
                FIG. A — {PERSONA.roleShort.toUpperCase()} ({PERSONA.location})
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="us-section">
        <div className="us-sec-rule">SECTION A // BIOGRAPHY &amp; EDITORIAL</div>
        <div className="us-columns-2">
          <p className="us-editorial-lead">{PERSONA.bio}</p>
          <div className="us-flight-box">
            <div>
              <label>MISSION STATUS</label>
              <strong>{PERSONA.availability}</strong>
            </div>
            <div>
              <label>COORDINATES</label>
              <strong>{PERSONA.coords}</strong>
            </div>
            <div>
              <label>DISCIPLINE</label>
              <strong>{PERSONA.role}</strong>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="us-section">
        <div className="us-sec-rule">SECTION B // SELECTED DISPATCHES</div>
        <div className="us-news-grid">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="us-news-item"
            >
              <div className="us-news-meta">
                <span>ARCHIVE 0{i + 1}</span>
                <span>{p.year || '2026'}</span>
              </div>
              <img src={p.image} alt={p.name} />
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <span className="us-read-more">OPEN REPOSITORY →</span>
            </a>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="us-section">
        <div className="us-sec-rule">SECTION C // SYSTEMS TELEMETRY</div>
        <div className="us-spec-strip">
          {TECH_STACK.map((t, i) => (
            <div key={t.name} className="us-spec-cell">
              <span>SYS-0{i + 1}</span>
              <strong>{t.name}</strong>
              <small>{t.category}</small>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="us-footer">
        <a href={`mailto:${PERSONA.email}`} className="us-footer-banner">
          SEND A WIRE // LET&apos;S TALK ↗
        </a>
        <div className="us-footer-meta">
          <div className="us-footer-socials">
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
