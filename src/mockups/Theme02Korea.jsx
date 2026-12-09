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
import './Theme02Korea.css';

function CeladonSilkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const pointer = { x: 0.5, y: 0.5 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e) => {
      pointer.x = e.clientX / window.innerWidth;
      pointer.y = e.clientY / window.innerHeight;
    };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);

    let t = 0;
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Obangsaek-inspired flowing celadon ribbons
      const ribbons = [
        { color: 'rgba(209, 56, 43, 0.14)', offset: 0 },
        { color: 'rgba(201, 147, 59, 0.14)', offset: 1.5 },
        { color: 'rgba(17, 21, 19, 0.08)', offset: 3.0 },
      ];

      ribbons.forEach((r) => {
        ctx.strokeStyle = r.color;
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x <= w; x += 12) {
          const y =
            h * 0.5 +
            Math.sin(x * 0.004 + t + r.offset) * (70 + pointer.y * 90) +
            Math.cos(x * 0.002 - t * 0.6) * 40;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });

      t += 0.015;
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="kr-canvas" />;
}

export default function Theme02Korea() {
  const rootRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.kr-stagger', {
        y: 30,
        opacity: 0,
        stagger: 0.08,
        duration: 0.85,
        ease: 'power3.out',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="kr-root">
      <div className="kr-split-shell">
        {/* STICKY LEFT HANOK ARCHITECTURAL COLUMN */}
        <aside className="kr-sticky-left">
          <div className="kr-left-top">
            <span className="kr-hangul-tag">서울 · 자카르타</span>
            <span className="kr-time">{timeStr}</span>
          </div>

          <div className="kr-portrait-box kr-stagger">
            <div className="kr-hanok-lattice" />
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="kr-obangsaek-bar">
              <i style={{ background: '#D1382B' }} />
              <i style={{ background: '#C9933B' }} />
              <i style={{ background: '#111513' }} />
              <i style={{ background: '#DDE5DF' }} />
            </div>
          </div>

          <div className="kr-left-foot">
            <strong>{PERSONA.name}</strong>
            <small>{PERSONA.role}</small>
            <nav className="kr-side-nav">
              <button onClick={() => scrollToSection('hero')}>ㄱ. INTRO</button>
              <button onClick={() => scrollToSection('about')}>ㄴ. BIO</button>
              <button onClick={() => scrollToSection('projects')}>ㄷ. WORKS</button>
              <button onClick={() => scrollToSection('tech-stack')}>ㄹ. STACK</button>
              <button onClick={() => scrollToSection('contact')}>ㅁ. CONTACT</button>
            </nav>
          </div>
        </aside>

        {/* SCROLLING RIGHT CELADON COLUMN */}
        <main className="kr-scroll-right">
          <section id="hero" className="kr-hero">
            <CeladonSilkCanvas />
            <div className="kr-hero-content">
              <span className="kr-eyebrow kr-stagger">NO. 02 // SEOUL CELADON PAVILION</span>
              <h1 className="kr-title kr-stagger">
                무하마드 그라타
                <br />
                <em>Muhammad Grata Herli.</em>
              </h1>
              <p className="kr-manifesto kr-stagger">{PERSONA.manifesto}</p>
              <button
                className="kr-cta kr-stagger"
                onClick={() => scrollToSection('projects')}
              >
                작품 보기 · EXPLORE WORKS ↗
              </button>
            </div>
          </section>

          <section id="about" className="kr-block">
            <div className="kr-block-head">
              <span>[ ㄴ ] BIOGRAPHY</span>
              <span>OBANGSAEK HARMONY</span>
            </div>
            <p className="kr-bio">{PERSONA.bio}</p>
          </section>

          <section id="projects" className="kr-block">
            <div className="kr-block-head">
              <span>[ ㄷ ] SELECTED WORKS</span>
              <span>OFFSET ARCHIVE</span>
            </div>
            <div className="kr-works-staggered">
              {projects.map((p, idx) => (
                <a
                  key={p.id}
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`kr-work-item ${idx % 2 === 1 ? 'is-shifted' : ''}`}
                >
                  <div className="kr-work-img">
                    <img src={p.image} alt={p.name} />
                  </div>
                  <div className="kr-work-meta">
                    <span>0{idx + 1} // {p.year || '2026'}</span>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <small>INSPECT ↗</small>
                  </div>
                </a>
              ))}
            </div>
          </section>

          <section id="tech-stack" className="kr-block">
            <div className="kr-block-head">
              <span>[ ㄹ ] ARSENAL &amp; TOOLS</span>
              <span>MODULAR MATRIX</span>
            </div>
            <div className="kr-stack-grid">
              {TECH_STACK.map((t) => (
                <div key={t.name} className="kr-stack-cell">
                  <strong>{t.name}</strong>
                  <span>{t.category}</span>
                </div>
              ))}
            </div>
          </section>

          <footer id="contact" className="kr-footer">
            <span>[ ㅁ ] DIALOGUE</span>
            <a href={`mailto:${PERSONA.email}`} className="kr-footer-big">
              함께 만들기 · LET&apos;S TALK ↗
            </a>
            <div className="kr-footer-links">
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                  {s.label} ↗
                </a>
              ))}
              <span>{PERSONA.email}</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
