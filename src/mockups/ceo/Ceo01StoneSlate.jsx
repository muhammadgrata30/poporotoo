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
import './Ceo01StoneSlate.css';

gsap.registerPlugin(ScrollTrigger);

export default function Ceo01StoneSlate() {
  useLenisGsap();
  const rootRef = useRef(null);
  const aboutRef = useRef(null);
  const marqueeRef = useRef(null);
  const timeStr = useJakartaTime();

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Hero kinetic masked line reveal
      gsap.from('.c1-hero-line', {
        yPercent: 110,
        opacity: 0,
        stagger: 0.1,
        duration: 1.05,
        ease: 'power4.out',
      });

      gsap.from('.c1-portrait-curtain', {
        clipPath: 'inset(100% 0% 0% 0%)',
        duration: 1.2,
        ease: 'power3.inOut',
        delay: 0.15,
      });

      // 2. Pinned About word-by-word scroll scrub
      const words = gsap.utils.toArray('.c1-scrub-word');
      if (aboutRef.current && words.length) {
        gsap.to(words, {
          opacity: 1,
          color: '#111110',
          stagger: 0.04,
          scrollTrigger: {
            trigger: aboutRef.current,
            start: 'top top',
            end: '+=90%',
            pin: true,
            scrub: 0.7,
          },
        });
      }

      // 3. Projects curtain + parallax
      gsap.utils.toArray('.c1-work-row').forEach((row) => {
        const imgWrap = row.querySelector('.c1-work-img-wrap');
        const img = row.querySelector('.c1-work-img-wrap img');
        if (imgWrap) {
          gsap.fromTo(
            imgWrap,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.1,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 82%' },
            }
          );
        }
        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -12 },
            {
              yPercent: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        }
      });

      // 4. Tech stack continuous marquee
      if (marqueeRef.current) {
        gsap.to(marqueeRef.current, {
          xPercent: -50,
          duration: 24,
          ease: 'none',
          repeat: -1,
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="c1-root">
      <header className="c1-header">
        <div className="c1-brand">
          <span>MGH</span>
          <small>{PERSONA.location}</small>
        </div>
        <nav className="c1-nav">
          <button onClick={() => scrollToSection('about')}>About</button>
          <button onClick={() => scrollToSection('projects')}>Works</button>
          <button onClick={() => scrollToSection('tech-stack')}>Arsenal</button>
          <button onClick={() => scrollToSection('contact')}>Contact</button>
        </nav>
        <div className="c1-header-right">
          <span className="c1-time">{timeStr}</span>
          <a href={`mailto:${PERSONA.email}`} className="c1-pill-cta">
            Let&apos;s Talk
          </a>
        </div>
      </header>

      {/* HERO — Meet The Founder / Creative Technologist */}
      <section id="hero" className="c1-hero">
        <div className="c1-hero-top">
          <span className="c1-eyebrow">(00) CREATIVE TECHNOLOGIST &amp; UI/UX ARCHITECT</span>
          <h1 className="c1-title">
            <span className="c1-mask">
              <span className="c1-hero-line">MUHAMMAD</span>
            </span>
            <span className="c1-mask">
              <span className="c1-hero-line">
                <em>Grata</em> HERLI
              </span>
            </span>
          </h1>
        </div>

        <div className="c1-hero-grid">
          <div className="c1-hero-bio">
            <p className="c1-lead">{PERSONA.manifesto}</p>
            <div className="c1-meta-pairs">
              <div>
                <label>ROLE</label>
                <span>{PERSONA.role}</span>
              </div>
              <div>
                <label>BASE</label>
                <span>{PERSONA.coords}</span>
              </div>
              <div>
                <label>STATUS</label>
                <span className="c1-accent">{PERSONA.availability}</span>
              </div>
            </div>
            <button className="c1-btn" onClick={() => scrollToSection('projects')}>
              EXPLORE SELECTED WORKS ↗
            </button>
          </div>

          <div className="c1-portrait-curtain">
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="c1-portrait-cap">
              <span>{PERSONA.name.toUpperCase()}</span>
              <span>EST. {PERSONA.year}</span>
            </div>
          </div>
        </div>
      </section>

      {/* PINNED SCRUBBED ABOUT */}
      <section id="about" ref={aboutRef} className="c1-about">
        <div className="c1-sec-bar">
          <span>(01) ABOUT THE FOUNDER</span>
          <span>BIOGRAPHY &amp; DISCIPLINE</span>
        </div>
        <p className="c1-scrub-text">
          {PERSONA.bio.split(' ').map((word, idx) => (
            <span key={idx} className="c1-scrub-word">
              {word}{' '}
            </span>
          ))}
        </p>
      </section>

      {/* SELECTED WORKS */}
      <section id="projects" className="c1-projects">
        <div className="c1-sec-bar">
          <span>(02) SELECTED WORKS</span>
          <span>CURATED ARCHIVE</span>
        </div>

        <div className="c1-works-list">
          {projects.map((p, i) => (
            <a key={p.id} href={p.github} target="_blank" rel="noreferrer" className="c1-work-row">
              <div className="c1-work-img-wrap">
                <img src={p.image} alt={p.name} />
              </div>
              <div className="c1-work-info">
                <div className="c1-work-meta">
                  <span>0{i + 1}</span>
                  <span>{p.year || '2026'}</span>
                </div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
                <span className="c1-work-link">INSPECT CASE ↗</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* TECH STACK */}
      <section id="tech-stack" className="c1-tech">
        <div className="c1-sec-bar">
          <span>(03) ARSENAL &amp; TOOLS</span>
          <span>CORE DISCIPLINES</span>
        </div>
        <div className="c1-marquee-wrap">
          <div ref={marqueeRef} className="c1-marquee-track">
            {[...TECH_STACK, ...TECH_STACK].map((t, idx) => (
              <div key={`${t.name}-${idx}`} className="c1-tech-pill">
                <img src={`https://cdn.simpleicons.org/${t.slug}/203C3D`} alt={t.name} />
                <span>{t.name}</span>
                <small>{t.category}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="c1-footer">
        <div className="c1-sec-bar">
          <span>(04) DIALOGUE</span>
          <span>{timeStr}</span>
        </div>
        <a href={`mailto:${PERSONA.email}`} className="c1-footer-cta">
          Let&apos;s Build Together ↗
        </a>
        <div className="c1-footer-bottom">
          <div className="c1-socials">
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
