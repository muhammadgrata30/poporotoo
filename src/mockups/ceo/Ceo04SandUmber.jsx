import React, { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
  scrollToSection,
} from '../shared/portfolioData';
import { useLenisGsap } from '../shared/useLenisGsap';
import './Ceo04SandUmber.css';

gsap.registerPlugin(ScrollTrigger);

const CHAPTERS = [
  {
    id: '01',
    title: 'BIOGRAPHY',
    heading: 'WHO IS MUHAMMAD GRATA HERLI.',
    body: PERSONA.bio,
  },
  {
    id: '02',
    title: 'DISCIPLINE',
    heading: 'BRIDGING UI/UX DESIGN & FRONTEND SYSTEMS.',
    body: 'Combining brutalist structural honesty with refined motion choreography — building interfaces with React, Next.js, GSAP ScrollTrigger, Lenis, and modern fullstack pipelines.',
  },
  {
    id: '03',
    title: 'PHILOSOPHY',
    heading: 'PURPOSE, CLARITY & ENDURING LEGACY.',
    body: PERSONA.manifesto,
  },
];

export default function Ceo04SandUmber() {
  useLenisGsap();
  const rootRef = useRef(null);
  const previewRef = useRef(null);
  const timeStr = useJakartaTime();
  const [activeChapter, setActiveChapter] = useState('01');
  const [hoveredWork, setHoveredWork] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.c4-stagger', {
        y: 34,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.c4-reveal').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%' },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const handleMouseMove = (e) => {
    if (!previewRef.current) return;
    gsap.to(previewRef.current, {
      x: e.clientX + 24,
      y: e.clientY - 90,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  return (
    <div ref={rootRef} className="c4-root" onMouseMove={handleMouseMove}>
      {/* Floating Cursor Preview for Works */}
      <div ref={previewRef} className={`c4-cursor-img ${hoveredWork ? 'is-on' : ''}`}>
        {hoveredWork && <img src={hoveredWork.image} alt={hoveredWork.name} />}
      </div>

      <header className="c4-header">
        <div className="c4-brand">MGH // DOSSIER 04</div>
        <nav className="c4-nav">
          <button onClick={() => scrollToSection('about')}>CHAPTERS</button>
          <button onClick={() => scrollToSection('projects')}>WORKS</button>
          <button onClick={() => scrollToSection('tech-stack')}>ARSENAL</button>
          <button onClick={() => scrollToSection('contact')}>CONTACT</button>
        </nav>
        <div className="c4-clock">{timeStr}</div>
      </header>

      {/* HERO */}
      <section id="hero" className="c4-hero">
        <div className="c4-hero-grid">
          <div>
            <span className="c4-kicker c4-stagger">(00) FOUNDER &amp; CREATIVE TECHNOLOGIST</span>
            <h1 className="c4-title c4-stagger">
              Muhammad
              <br />
              <span>Grata</span> Herli.
            </h1>
            <p className="c4-manifesto c4-stagger">{PERSONA.manifesto}</p>
            <button className="c4-btn c4-stagger" onClick={() => scrollToSection('about')}>
              READ CHAPTERS ↓
            </button>
          </div>
          <div className="c4-portrait-box c4-stagger">
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="c4-portrait-meta">
              <span>{PERSONA.location.toUpperCase()}</span>
              <span>{PERSONA.coords}</span>
            </div>
          </div>
        </div>
      </section>

      {/* INTERACTIVE CHAPTERS (Inspired by Daffascript /about & /daffa) */}
      <section id="about" className="c4-section c4-reveal">
        <div className="c4-sec-head">
          <span>(01) CHAPTERS // SELECT TO INSPECT</span>
          <span>{PERSONA.role.toUpperCase()}</span>
        </div>

        <div className="c4-chapter-tabs">
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              onClick={() => setActiveChapter(ch.id)}
              className={`c4-tab ${activeChapter === ch.id ? 'is-active' : ''}`}
            >
              <span>{ch.id}</span>
              <strong>{ch.title}</strong>
            </button>
          ))}
        </div>

        {CHAPTERS.filter((c) => c.id === activeChapter).map((ch) => (
          <div key={ch.id} className="c4-chapter-panel">
            <span className="c4-ch-label">CHAPTER {ch.id}</span>
            <h2>{ch.heading}</h2>
            <p>{ch.body}</p>
          </div>
        ))}
      </section>

      {/* WORKS WITH CURSOR PREVIEW */}
      <section id="projects" className="c4-section c4-reveal">
        <div className="c4-sec-head">
          <span>(02) SELECTED WORKS</span>
          <span>HOVER ROW TO PREVIEW</span>
        </div>
        <div className="c4-works-table">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="c4-work-row"
              onMouseEnter={() => setHoveredWork(p)}
              onMouseLeave={() => setHoveredWork(null)}
            >
              <span>0{i + 1}</span>
              <h3>{p.name}</h3>
              <p>{p.description}</p>
              <span>{p.year || '2026'}</span>
              <span>↗</span>
            </a>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="c4-section c4-reveal">
        <div className="c4-sec-head">
          <span>(03) ARSENAL &amp; TOOLS</span>
          <span>9 DISCIPLINES</span>
        </div>
        <div className="c4-stack-grid">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="c4-stack-cell">
              <strong>{t.name}</strong>
              <span>{t.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="c4-footer c4-reveal">
        <span className="c4-sec-head-min">(04) DIALOGUE</span>
        <a href={`mailto:${PERSONA.email}`} className="c4-footer-cta">
          Let&apos;s Talk ↗
        </a>
        <div className="c4-footer-row">
          <div className="c4-socials">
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
