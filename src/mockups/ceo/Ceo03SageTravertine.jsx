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
import './Ceo03SageTravertine.css';

gsap.registerPlugin(ScrollTrigger);

export default function Ceo03SageTravertine() {
  useLenisGsap();
  const rootRef = useRef(null);
  const worksPinRef = useRef(null);
  const trackRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.c3-hero-anim', {
        y: 44,
        opacity: 0,
        stagger: 0.09,
        duration: 1.0,
        ease: 'power3.out',
      });

      gsap.from('.c3-about-panel', {
        y: 50,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: { trigger: '#about', start: 'top 78%' },
      });

      if (worksPinRef.current && trackRef.current) {
        const dist = trackRef.current.scrollWidth - window.innerWidth + 120;
        if (dist > 0) {
          gsap.to(trackRef.current, {
            x: -dist,
            ease: 'none',
            scrollTrigger: {
              trigger: worksPinRef.current,
              pin: true,
              scrub: 0.85,
              start: 'top top',
              end: () => `+=${dist}`,
              invalidateOnRefresh: true,
            },
          });
        }
      }
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="c3-root">
      <header className="c3-nav-bar">
        <div className="c3-logo">GRATA // ATELIER</div>
        <nav className="c3-nav">
          <button onClick={() => scrollToSection('about')}>Biography</button>
          <button onClick={() => scrollToSection('projects')}>Works</button>
          <button onClick={() => scrollToSection('tech-stack')}>Stack</button>
          <button onClick={() => scrollToSection('contact')}>Contact</button>
        </nav>
        <div className="c3-time">{timeStr}</div>
      </header>

      {/* HERO */}
      <section id="hero" className="c3-hero">
        <div className="c3-hero-grid">
          <div>
            <span className="c3-tag c3-hero-anim">03 // MEET THE FOUNDER &amp; DESIGNER</span>
            <h1 className="c3-title c3-hero-anim">
              Muhammad
              <br />
              <em>Grata</em> Herli.
            </h1>
            <p className="c3-lead c3-hero-anim">{PERSONA.manifesto}</p>
            <div className="c3-cta-group c3-hero-anim">
              <button className="c3-btn-sage" onClick={() => scrollToSection('projects')}>
                EXPLORE WORKS →
              </button>
              <span className="c3-avail">{PERSONA.availability}</span>
            </div>
          </div>

          <div className="c3-portrait-arch c3-hero-anim">
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="c3-arch-meta">
              <span>{PERSONA.roleShort.toUpperCase()}</span>
              <span>{PERSONA.location.toUpperCase()}</span>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="c3-about">
        <div className="c3-about-panel">
          <span className="c3-tag">(01) ABOUT MUHAMMAD GRATA HERLI</span>
          <p className="c3-bio">{PERSONA.bio}</p>
          <div className="c3-facts">
            <div>
              <label>DISCIPLINE</label>
              <span>{PERSONA.role}</span>
            </div>
            <div>
              <label>COORDINATES</label>
              <span>{PERSONA.coords}</span>
            </div>
            <div>
              <label>EMAIL</label>
              <span>{PERSONA.email}</span>
            </div>
          </div>
        </div>
      </section>

      {/* PINNED HORIZONTAL WORKS */}
      <section id="projects" ref={worksPinRef} className="c3-works-pin">
        <div className="c3-works-head">
          <span>(02) SELECTED WORKS — SCROLL HORIZONTALLY</span>
          <span>{projects.length} ARCHIVES</span>
        </div>
        <div ref={trackRef} className="c3-works-track">
          {projects.map((p, i) => (
            <a key={p.id} href={p.github} target="_blank" rel="noreferrer" className="c3-slide">
              <div className="c3-slide-img">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="c3-slide-body">
                <span>0{i + 1} // {p.year || '2026'}</span>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <small>VIEW REPOSITORY ↗</small>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="c3-stack">
        <span className="c3-tag">(03) ARSENAL &amp; TOOLS</span>
        <div className="c3-stack-grid">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="c3-stack-item">
              <strong>{t.name}</strong>
              <span>{t.category}</span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="c3-footer">
        <span className="c3-tag">(04) DIALOGUE</span>
        <a href={`mailto:${PERSONA.email}`} className="c3-footer-cta">
          Let&apos;s Collaborate ↗
        </a>
        <div className="c3-footer-row">
          <div className="c3-socials">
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
