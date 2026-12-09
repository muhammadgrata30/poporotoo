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
import './Theme03Indonesia.css';

function WayangKawungCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const lamp = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.45 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      lamp.x = e.clientX - rect.left;
      lamp.y = e.clientY - rect.top;
    };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);

    let rot = 0;
    const drawKawungPetal = (cx, cy, r, angle, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angle);
      ctx.strokeStyle = `rgba(216, 163, 72, ${alpha})`;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(r * 0.52, 0, r * 0.48, r * 0.22, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    };

    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Blencong oil lamp radial glow
      const grad = ctx.createRadialGradient(lamp.x, lamp.y, 10, lamp.x, lamp.y, 340);
      grad.addColorStop(0, 'rgba(216, 163, 72, 0.22)');
      grad.addColorStop(0.5, 'rgba(22, 38, 62, 0.12)');
      grad.addColorStop(1, 'rgba(18, 16, 14, 0)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      // Parametric Kawung Motif Grid illuminated by cursor
      const step = 92;
      for (let x = step / 2; x < w; x += step) {
        for (let y = step / 2; y < h; y += step) {
          const dist = Math.hypot(x - lamp.x, y - lamp.y);
          const lit = Math.max(0.06, 0.48 - dist / 520);
          const spin = rot + (dist < 240 ? (1 - dist / 240) * 0.9 : 0);
          for (let k = 0; k < 4; k += 1) {
            drawKawungPetal(x, y, 32, spin + (k * Math.PI) / 2, lit);
          }
        }
      }

      rot += 0.0025;
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="id-canvas" />;
}

export default function Theme03Indonesia() {
  const rootRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.id-rise', {
        y: 40,
        opacity: 0,
        stagger: 0.1,
        duration: 0.95,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="id-root">
      <header className="id-topbar">
        <div className="id-emblem">
          <span className="id-gunungan">▲</span>
          <span>NUSANTARA // MGH-2026</span>
        </div>
        <nav className="id-nav">
          <button onClick={() => scrollToSection('about')}>FALSAFAH</button>
          <button onClick={() => scrollToSection('projects')}>KARYA</button>
          <button onClick={() => scrollToSection('tech-stack')}>PERKAKAS</button>
          <button onClick={() => scrollToSection('contact')}>DIALOG</button>
        </nav>
        <div className="id-clock">{timeStr}</div>
      </header>

      {/* HERO BLENCONG STAGE */}
      <section id="hero" className="id-hero">
        <WayangKawungCanvas />

        <div className="id-stage-grid">
          <div className="id-stage-copy">
            <span className="id-kicker id-rise">
              NO. 03 — WAYANG BLENCONG &amp; PARAMETRIC KAWUNG
            </span>
            <h1 className="id-title id-rise">
              Muhammad
              <br />
              <em>Grata</em> Herli.
            </h1>
            <p className="id-manifesto id-rise">{PERSONA.manifesto}</p>
            <div className="id-cta-wrap id-rise">
              <button className="id-btn-gold" onClick={() => scrollToSection('projects')}>
                JELAJAHI KARYA ↗
              </button>
              <span className="id-lamp-note">GERAKKAN KURSOR UNTUK MENYALAKAN BLENCONG</span>
            </div>
          </div>

          <div className="id-gunungan-frame id-rise">
            <div className="id-gunungan-arch">
              <img src="/dummy-portrait.png" alt={PERSONA.name} />
            </div>
            <div className="id-frame-caption">
              <span>{PERSONA.location.toUpperCase()}</span>
              <span>{PERSONA.coords}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="id-section id-about">
        <div className="id-sec-head">
          <span>[ 01 ] FALSAFAH &amp; BIOGRAFI</span>
          <span>SOGAN GOLD &amp; BASALT</span>
        </div>
        <div className="id-pendopo-bio">
          <blockquote>
            “Karya digital yang bermakna lahir dari ketegangan antara kejujuran struktur dan
            keanggunan yang abadi.”
          </blockquote>
          <p>{PERSONA.bio}</p>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="id-section">
        <div className="id-sec-head">
          <span>[ 02 ] KARYA TERPILIH</span>
          <span>ARSIP DIGITAL</span>
        </div>
        <div className="id-works-list">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="id-work-row"
            >
              <span className="id-w-num">0{i + 1}</span>
              <div className="id-w-thumb">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="id-w-body">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
              <span className="id-w-year">{p.year || '2026'}</span>
              <span className="id-w-arrow">↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="id-section">
        <div className="id-sec-head">
          <span>[ 03 ] PERKAKAS &amp; TEKNOLOGI</span>
          <span>ARSENAL</span>
        </div>
        <div className="id-stack-band">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="id-stack-pill">
              <span className="id-dot" />
              <strong>{t.name}</strong>
              <small>{t.category}</small>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="id-footer">
        <div className="id-footer-inner">
          <span>[ 04 ] MARI BERKOLABORASI</span>
          <a href={`mailto:${PERSONA.email}`} className="id-footer-cta">
            MULAI DIALOG ↗
          </a>
          <div className="id-footer-row">
            <div className="id-socials">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} ↗
                </a>
              ))}
            </div>
            <span>{PERSONA.email}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
