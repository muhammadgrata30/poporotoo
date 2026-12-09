import React, { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
  scrollToSection,
} from './shared/portfolioData';
import './Theme01Japan.css';

gsap.registerPlugin(ScrollTrigger);

function KaresansuiInkCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const mouse = { x: -999, y: -999, vx: 0, vy: 0 };
    const drops = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = canvas.offsetWidth * dpr;
      canvas.height = canvas.offsetHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      mouse.vx = nx - mouse.x;
      mouse.vy = ny - mouse.y;
      mouse.x = nx;
      mouse.y = ny;
    };

    const onClick = (e) => {
      const rect = canvas.getBoundingClientRect();
      drops.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        r: 4,
        alpha: 0.7,
      });
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    window.addEventListener('click', onClick);

    let t = 0;
    const draw = () => {
      const w = canvas.offsetWidth;
      const h = canvas.offsetHeight;
      ctx.clearRect(0, 0, w, h);

      // Karesansui raked concrete/sand lines that bend around cursor
      ctx.strokeStyle = 'rgba(12, 12, 12, 0.11)';
      ctx.lineWidth = 1;
      const gap = 22;

      for (let y = gap; y < h; y += gap) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 14) {
          const dx = x - mouse.x;
          const dy = y - mouse.y;
          const dist = Math.hypot(dx, dy);
          const pull = dist < 190 ? Math.sin((1 - dist / 190) * Math.PI) * 26 : 0;
          const wave = Math.sin(x * 0.008 + t + y * 0.02) * 2.5;
          const py = y + wave + (dy >= 0 ? pull : -pull);
          if (x === 0) ctx.moveTo(x, py);
          else ctx.lineTo(x, py);
        }
        ctx.stroke();
      }

      // Sumi-e ink ripples on click
      for (let i = drops.length - 1; i >= 0; i -= 1) {
        const d = drops[i];
        d.r += 3.2;
        d.alpha *= 0.965;
        ctx.strokeStyle = `rgba(201, 42, 29, ${d.alpha})`;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.stroke();
        if (d.alpha < 0.02) drops.splice(i, 1);
      }

      t += 0.012;
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('click', onClick);
    };
  }, []);

  return <canvas ref={canvasRef} className="jp-canvas" />;
}

export default function Theme01Japan() {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const worksWrapRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.jp-reveal', {
        yPercent: 100,
        opacity: 0,
        stagger: 0.09,
        duration: 1.0,
        ease: 'power4.out',
      });

      if (worksWrapRef.current && trackRef.current) {
        const scrollDist = trackRef.current.scrollWidth - window.innerWidth + 160;
        if (scrollDist > 0) {
          gsap.to(trackRef.current, {
            x: -scrollDist,
            ease: 'none',
            scrollTrigger: {
              trigger: worksWrapRef.current,
              pin: true,
              scrub: 0.8,
              start: 'top top',
              end: () => `+=${scrollDist}`,
              invalidateOnRefresh: true,
            },
          });
        }
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="jp-root">
      {/* Vertical Tategaki Right Spine */}
      <aside className="jp-tategaki-spine" aria-hidden="true">
        <span>枯山水・東京コンクリート建築</span>
        <span className="jp-spine-red">印・グラタ</span>
        <span>二〇二六</span>
      </aside>

      {/* Top Brutalist Concrete Bar */}
      <header className="jp-header">
        <div className="jp-hanko-mark">
          <span className="jp-seal">印</span>
          <span>MGH // TOKYO-JKT</span>
        </div>
        <nav className="jp-nav">
          <button onClick={() => scrollToSection('about')}>思想 PHILOSOPHY</button>
          <button onClick={() => scrollToSection('projects')}>作品 WORKS</button>
          <button onClick={() => scrollToSection('tech-stack')}>技術 STACK</button>
          <button onClick={() => scrollToSection('contact')}>対話 CONTACT</button>
        </nav>
        <div className="jp-clock">{timeStr}</div>
      </header>

      {/* HERO */}
      <section id="hero" className="jp-hero">
        <KaresansuiInkCanvas />

        <div className="jp-hero-inner">
          <div className="jp-hero-left">
            <div className="jp-kicker jp-reveal">
              <span>NO. 01</span>
              <span>—</span>
              <span>KARESANSUI CONCRETE ARCHITECTURE</span>
            </div>

            <h1 className="jp-title">
              <span className="jp-mask">
                <span className="jp-reveal">MUHAMMAD</span>
              </span>
              <span className="jp-mask">
                <span className="jp-reveal jp-title-kanji">グラタ・ヘルリ</span>
              </span>
              <span className="jp-mask">
                <span className="jp-reveal">GRATA HERLI.</span>
              </span>
            </h1>

            <p className="jp-manifesto jp-reveal">{PERSONA.manifesto}</p>

            <div className="jp-actions jp-reveal">
              <button className="jp-btn-solid" onClick={() => scrollToSection('projects')}>
                作品を見る · EXPLORE WORKS →
              </button>
              <span className="jp-hint">CLICK ANYWHERE FOR SUMI-E INK RIPPLE</span>
            </div>
          </div>

          <div className="jp-hero-monolith jp-reveal">
            <div className="jp-concrete-slit" />
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="jp-monolith-caption">
              <span>{PERSONA.roleShort.toUpperCase()}</span>
              <span>{PERSONA.coords}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="jp-about">
        <div className="jp-sec-index">
          <span>壱 // 01</span>
          <span>BIOGRAPHY &amp; PHILOSOPHY</span>
        </div>
        <div className="jp-about-grid">
          <div className="jp-about-kanji">間と構造</div>
          <p className="jp-about-copy">{PERSONA.bio}</p>
        </div>
      </section>

      {/* HORIZONTAL SCROLL PROJECTS */}
      <section id="projects" ref={worksWrapRef} className="jp-works-pin">
        <div className="jp-works-head">
          <span>弐 // 02 — SELECTED WORKS (SCROLL HORIZONTALLY)</span>
          <span>{projects.length} ARCHIVES</span>
        </div>

        <div ref={trackRef} className="jp-works-track">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="jp-work-panel"
            >
              <div className="jp-work-num">0{i + 1}</div>
              <div className="jp-work-img">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="jp-work-info">
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span>
                  {p.year || '2026'} · VIEW REPO ↗
                </span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="jp-tech">
        <div className="jp-sec-index">
          <span>参 // 03</span>
          <span>ARSENAL &amp; TOOLS</span>
        </div>
        <div className="jp-tech-rows">
          {TECH_STACK.map((t, idx) => (
            <div key={t.name} className="jp-tech-row">
              <span className="jp-tr-idx">0{idx + 1}</span>
              <span className="jp-tr-name">{t.name}</span>
              <span className="jp-tr-cat">{t.category}</span>
              <span className="jp-tr-lvl">{t.level}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="jp-footer">
        <div className="jp-footer-top">
          <span>肆 // 04 — DIALOGUE</span>
          <a href={`mailto:${PERSONA.email}`} className="jp-footer-cta">
            対話する · LET&apos;S TALK ↗
          </a>
        </div>
        <div className="jp-footer-bottom">
          <div className="jp-footer-socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
          <div className="jp-footer-mail">
            <span>{PERSONA.email}</span>
            <span>{PERSONA.availability}</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
