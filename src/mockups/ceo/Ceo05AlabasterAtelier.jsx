import React, { useLayoutEffect, useRef } from 'react';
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
import './Ceo05AlabasterAtelier.css';

gsap.registerPlugin(ScrollTrigger);

export default function Ceo05AlabasterAtelier() {
  useLenisGsap();
  const rootRef = useRef(null);
  const portraitRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.c5-hero-in', {
        y: 38,
        opacity: 0,
        stagger: 0.09,
        duration: 1.0,
        ease: 'power3.out',
      });

      gsap.from('.c5-work-spread', {
        y: 44,
        opacity: 0,
        stagger: 0.14,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#projects', start: 'top 78%' },
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const handleTilt = (e) => {
    if (!portraitRef.current) return;
    const rect = portraitRef.current.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 12;
    gsap.to(portraitRef.current, { rotateX: rx, rotateY: ry, duration: 0.4, ease: 'power2.out' });
  };

  const resetTilt = () => {
    if (!portraitRef.current) return;
    gsap.to(portraitRef.current, {
      rotateX: 0,
      rotateY: 0,
      duration: 0.7,
      ease: 'elastic.out(1, 0.5)',
    });
  };

  return (
    <div ref={rootRef} className="c5-root">
      <header className="c5-header">
        <div className="c5-brand">ATELIER // MGH</div>
        <nav className="c5-nav">
          <button onClick={() => scrollToSection('about')}>FOUNDER</button>
          <button onClick={() => scrollToSection('projects')}>WORKS</button>
          <button onClick={() => scrollToSection('tech-stack')}>STACK</button>
          <button onClick={() => scrollToSection('contact')}>CONTACT</button>
        </nav>
        <div className="c5-time">{timeStr}</div>
      </header>

      {/* HERO */}
      <section id="hero" className="c5-hero">
        <div className="c5-hero-grid">
          <div>
            <span className="c5-tag c5-hero-in">(05) FOUNDER &amp; CREATIVE ENGINEER</span>
            <h1 className="c5-title c5-hero-in">
              Muhammad
              <br />
              <em>Grata</em> Herli.
            </h1>
            <p className="c5-manifesto c5-hero-in">{PERSONA.manifesto}</p>
            <div className="c5-cta-row c5-hero-in">
              <button className="c5-btn-forest" onClick={() => scrollToSection('projects')}>
                EXPLORE WORKS ↗
              </button>
              <span className="c5-avail">{PERSONA.availability}</span>
            </div>
          </div>

          <div
            className="c5-tilt-stage c5-hero-in"
            onMouseMove={handleTilt}
            onMouseLeave={resetTilt}
          >
            <div ref={portraitRef} className="c5-portrait-card">
              <img src="/dummy-portrait.png" alt={PERSONA.name} />
              <div className="c5-portrait-foot">
                <span>{PERSONA.roleShort.toUpperCase()}</span>
                <span>{PERSONA.location.toUpperCase()}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="c5-section">
        <span className="c5-tag">[ 01 ] ABOUT THE FOUNDER</span>
        <div className="c5-about-grid">
          <h2>
            Bridging <em>brutalist honesty</em> with calm digital craft.
          </h2>
          <p>{PERSONA.bio}</p>
        </div>
      </section>

      {/* WORKS */}
      <section id="projects" className="c5-section">
        <span className="c5-tag">[ 02 ] SELECTED WORKS</span>
        <div className="c5-works-grid">
          {projects.map((p, i) => (
            <a
              key={p.id}
              href={p.github}
              target="_blank"
              rel="noreferrer"
              className="c5-work-spread"
            >
              <div className="c5-work-img">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="c5-work-body">
                <span>0{i + 1} // {p.year || '2026'}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <small>OPEN REPOSITORY ↗</small>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* STACK */}
      <section id="tech-stack" className="c5-section">
        <span className="c5-tag">[ 03 ] ARSENAL &amp; TOOLS</span>
        <div className="c5-stack-strip">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="c5-stack-cell">
              <strong>{t.name}</strong>
              <span>{t.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="c5-footer">
        <div className="c5-footer-inner">
          <span className="c5-footer-tag">[ 04 ] LET&apos;S COLLABORATE</span>
          <a href={`mailto:${PERSONA.email}`} className="c5-footer-cta">
            Let&apos;s Talk ↗
          </a>
          <div className="c5-footer-row">
            <div className="c5-socials">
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
