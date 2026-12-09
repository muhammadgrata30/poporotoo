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
import './Ceo02LinenTerracotta.css';

gsap.registerPlugin(ScrollTrigger);

export default function Ceo02LinenTerracotta() {
  useLenisGsap();
  const rootRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.c2-fade-up', {
        y: 36,
        opacity: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'power3.out',
      });

      gsap.utils.toArray('.c2-scroll-reveal').forEach((el) => {
        gsap.from(el, {
          y: 42,
          opacity: 0,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 84%' },
        });
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="c2-root">
      <div className="c2-layout">
        {/* STICKY LEFT FOUNDER DOSSIER (Inspired by Meet Our CEO) */}
        <aside className="c2-sticky-dossier">
          <div className="c2-dossier-top">
            <span className="c2-mono-tag">FOUNDER DOSSIER // 02</span>
            <span className="c2-mono-tag">{timeStr}</span>
          </div>

          <div className="c2-portrait-card c2-fade-up">
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="c2-portrait-badge">
              <span>{PERSONA.roleShort.toUpperCase()}</span>
              <span>{PERSONA.location.toUpperCase()}</span>
            </div>
          </div>

          <div className="c2-dossier-foot">
            <strong>{PERSONA.name}</strong>
            <p>{PERSONA.role}</p>
            <nav className="c2-side-nav">
              <button onClick={() => scrollToSection('hero')}>01 INTRO</button>
              <button onClick={() => scrollToSection('about')}>02 STORY</button>
              <button onClick={() => scrollToSection('projects')}>03 WORKS</button>
              <button onClick={() => scrollToSection('tech-stack')}>04 STACK</button>
              <button onClick={() => scrollToSection('contact')}>05 TALK</button>
            </nav>
          </div>
        </aside>

        {/* SCROLLING RIGHT MONOGRAPH */}
        <main className="c2-main">
          <section id="hero" className="c2-hero">
            <span className="c2-eyebrow c2-fade-up">MEET THE CREATIVE TECHNOLOGIST</span>
            <h1 className="c2-title c2-fade-up">
              Muhammad
              <br />
              <em>Grata</em> Herli.
            </h1>
            <p className="c2-manifesto c2-fade-up">{PERSONA.manifesto}</p>
            <div className="c2-hero-actions c2-fade-up">
              <button className="c2-btn-rust" onClick={() => scrollToSection('projects')}>
                VIEW SELECTED WORKS ↗
              </button>
              <a href={`mailto:${PERSONA.email}`} className="c2-btn-line">
                {PERSONA.availability}
              </a>
            </div>
          </section>

          <section id="about" className="c2-section c2-scroll-reveal">
            <span className="c2-sec-tag">[ 01 ] BIOGRAPHY &amp; EXPERTISE</span>
            <blockquote className="c2-quote">
              “Every interface I build is a deliberate pursuit of depth, emotion, and enduring
              legacy.”
            </blockquote>
            <p className="c2-bio">{PERSONA.bio}</p>
          </section>

          <section id="projects" className="c2-section">
            <span className="c2-sec-tag">[ 02 ] SELECTED WORKS</span>
            <div className="c2-works">
              {projects.map((p, i) => (
                <a
                  key={p.id}
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className={`c2-work-card c2-scroll-reveal ${i % 2 === 1 ? 'is-offset' : ''}`}
                >
                  <div className="c2-work-thumb">
                    <img src={p.image} alt={p.name} />
                  </div>
                  <div className="c2-work-copy">
                    <div className="c2-work-meta">
                      <span>0{i + 1}</span>
                      <span>{p.year || '2026'}</span>
                    </div>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                    <small>INSPECT REPOSITORY ↗</small>
                  </div>
                </a>
              ))}
            </div>
          </section>

          <section id="tech-stack" className="c2-section c2-scroll-reveal">
            <span className="c2-sec-tag">[ 03 ] TECHNICAL DISCIPLINES</span>
            <div className="c2-stack-rows">
              {TECH_STACK.map((t, i) => (
                <div key={t.name} className="c2-stack-row">
                  <span>0{i + 1}</span>
                  <strong>{t.name}</strong>
                  <small>{t.category}</small>
                </div>
              ))}
            </div>
          </section>

          <footer id="contact" className="c2-footer c2-scroll-reveal">
            <span className="c2-sec-tag">[ 04 ] DIALOGUE</span>
            <a href={`mailto:${PERSONA.email}`} className="c2-footer-cta">
              Start a Conversation ↗
            </a>
            <div className="c2-footer-meta">
              <div className="c2-socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label} ↗
                  </a>
                ))}
              </div>
              <span>{PERSONA.email}</span>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
