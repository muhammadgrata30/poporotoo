import React, { useEffect, useRef, useState } from 'react';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
  scrollToSection,
} from './shared/portfolioData';
import './Theme09Automotive.css';

function WindTunnelCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const mouse = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    const streams = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      streams.length = 0;
      for (let i = 0; i < 65; i += 1) {
        streams.push({
          x: Math.random() * canvas.offsetWidth,
          y: Math.random() * canvas.offsetHeight,
          speed: 4 + Math.random() * 6,
          len: 28 + Math.random() * 55,
          isRed: i % 5 === 0,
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
      ctx.fillStyle = 'rgba(10, 11, 13, 0.28)';
      ctx.fillRect(0, 0, w, h);

      streams.forEach((s) => {
        s.x += s.speed;
        const dx = s.x - mouse.x;
        const dy = s.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        let deflect = 0;
        if (dist < 160) {
          deflect = (dy >= 0 ? 1 : -1) * (1 - dist / 160) * 18;
        }
        s.y += deflect * 0.15;

        if (s.x > w + s.len) {
          s.x = -s.len;
          s.y = Math.random() * h;
        }

        ctx.strokeStyle = s.isRed ? 'rgba(225, 6, 0, 0.72)' : 'rgba(245, 245, 247, 0.22)';
        ctx.lineWidth = s.isRed ? 1.8 : 1;
        ctx.beginPath();
        ctx.moveTo(s.x - s.len, s.y);
        ctx.lineTo(s.x, s.y + deflect * 0.25);
        ctx.stroke();
      });

      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="au-canvas" />;
}

export default function Theme09Automotive() {
  const timeStr = useJakartaTime();
  const [rpm, setRpm] = useState(1800);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? window.scrollY / max : 0;
      setRpm(Math.round(1800 + pct * 10200));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const rpmPct = Math.min(100, Math.round((rpm / 12000) * 100));

  return (
    <div className="au-root">
      <header className="au-pitwall">
        <div className="au-team">
          <span className="au-rosso-bar" />
          <strong>MGH MOTORSPORT // AERO-26</strong>
        </div>

        <div className="au-rpm-hud">
          <span>RPM {rpm.toLocaleString()}</span>
          <div className="au-rpm-bar">
            <div className="au-rpm-fill" style={{ width: `${rpmPct}%` }} />
          </div>
          <span className="au-gear">GEAR {Math.min(8, Math.max(1, Math.ceil(rpmPct / 14)))}</span>
        </div>

        <nav className="au-nav">
          <button onClick={() => scrollToSection('about')}>CHASSIS</button>
          <button onClick={() => scrollToSection('projects')}>SECTORS</button>
          <button onClick={() => scrollToSection('tech-stack')}>SPEC</button>
          <button onClick={() => scrollToSection('contact')}>RADIO</button>
        </nav>
        <div className="au-clock">{timeStr}</div>
      </header>

      <section id="hero" className="au-hero">
        <WindTunnelCanvas />
        <div className="au-hero-grid">
          <div>
            <span className="au-kicker">NO. 09 — CARBON AERO &amp; WIND-TUNNEL TELEMETRY</span>
            <h1 className="au-title">
              MUHAMMAD
              <br />
              <span>GRATA</span> HERLI.
            </h1>
            <p className="au-manifesto">{PERSONA.manifesto}</p>
            <button className="au-btn-rosso" onClick={() => scrollToSection('projects')}>
              ENTER PIT WALL ↗
            </button>
          </div>
          <div className="au-cockpit-frame">
            <div className="au-aero-stripe" />
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="au-cockpit-foot">
              <span>DRIVER // {PERSONA.roleShort.toUpperCase()}</span>
              <span className="au-yellow">DRAG COEFF: 0.21</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="au-section">
        <div className="au-sec-tag">[ S1 ] CHASSIS &amp; PHILOSOPHY</div>
        <p className="au-bio">{PERSONA.bio}</p>
      </section>

      <section id="projects" className="au-section">
        <div className="au-sec-tag">[ S2 ] SECTOR TIMING // SELECTED WORKS</div>
        <div className="au-sectors">
          {projects.map((p, i) => (
            <a key={p.id} href={p.github} target="_blank" rel="noreferrer" className="au-sector-row">
              <span className="au-sec-badge">SECTOR 0{i + 1}</span>
              <img src={p.image} alt={p.name} />
              <div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
              <span className="au-lap-time">{p.year || '2026'}</span>
              <span className="au-pit-go">TELEMETRY ↗</span>
            </a>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="au-section">
        <div className="au-sec-tag">[ S3 ] POWERTRAIN &amp; STACK</div>
        <div className="au-spec-grid">
          {TECH_STACK.map((t, i) => (
            <div key={t.name} className="au-spec-tile">
              <span>MOD-0{i + 1}</span>
              <strong>{t.name}</strong>
              <small>{t.category}</small>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="au-footer">
        <span className="au-sec-tag">[ S4 ] TEAM RADIO // OPEN CHANNEL</span>
        <a href={`mailto:${PERSONA.email}`} className="au-footer-cta">
          BOX THIS LAP — LET&apos;S TALK ↗
        </a>
        <div className="au-footer-meta">
          <div className="au-socials">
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
