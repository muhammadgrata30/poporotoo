import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroLiquidChrome from './HeroLiquidChrome';
import HeroAmbientBg from './HeroAmbientBg';
import './Hero.css';

gsap.registerPlugin(ScrollTrigger);

function MagneticButton({ children, className = '', onClick, onMouseEnter, onMouseLeave }) {
  const btnRef = useRef(null);

  const handleMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.28;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
    gsap.to(btnRef.current, { x: dx, y: dy, duration: 0.45, ease: 'power3.out' });
  };

  const handleLeave = (e) => {
    if (!btnRef.current) return;
    gsap.to(btnRef.current, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.45)' });
    onMouseLeave?.(e);
  };

  return (
    <button
      ref={btnRef}
      type="button"
      className={className}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseEnter={onMouseEnter}
      onMouseLeave={handleLeave}
    >
      {children}
    </button>
  );
}

export default function Hero({ setCursorLabel }) {
  const heroRef = useRef(null);
  const timeRef = useRef(null);

  useEffect(() => {
    const updateClock = () => {
      if (!timeRef.current) return;
      const fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      });
      timeRef.current.textContent = `${fmt.format(new Date())} WIB`;
    };
    updateClock();
    const id = setInterval(updateClock, 1000);
    return () => clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.from('.hero-logo-wrap', {
          y: -14,
          opacity: 0,
          duration: 0.75,
        })
          .from(
            '.hero-nav-item, .hero-header-right',
            {
              y: -12,
              opacity: 0,
              stagger: 0.05,
              duration: 0.65,
            },
            '-=0.55'
          )
          .from(
            '.hero-headline-logo-wrap',
            {
              y: 36,
              opacity: 0,
              duration: 0.95,
            },
            '-=0.45'
          )
          .from(
            '.hero-desc-block',
            {
              y: 22,
              opacity: 0,
              duration: 0.8,
              ease: 'power3.out',
            },
            '-=0.55'
          )
          .from(
            '.hero-stats-row, .hero-scroll-cue',
            {
              y: 16,
              opacity: 0,
              stagger: 0.08,
              duration: 0.75,
              ease: 'power3.out',
            },
            '-=0.55'
          );

        gsap.to('.hero-foreground-grid', {
          y: -36,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: 0, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={heroRef} className="mgh-hero-root">
      <HeroAmbientBg />
      <HeroLiquidChrome />

      {/* Top Editorial Navigation */}
      <header className="mgh-header">
        <button
          type="button"
          className="hero-logo-wrap"
          onClick={() => scrollTo('hero')}
          onMouseEnter={() => setCursorLabel?.('MGH')}
          onMouseLeave={() => setCursorLabel?.('')}
          aria-label="Muhammad Grata Herli Home"
        >
          <span className="hero-logo-plate">
            <img
              src="/grata-logo-white.png"
              alt="Grata® Logo"
              width={1988}
              height={832}
              className="hero-logo-img"
            />
          </span>
        </button>

        <nav className="mgh-nav" aria-label="Primary Navigation">
          <button type="button" className="hero-nav-item" onClick={() => scrollTo('about')}>
            Founder
          </button>
          <button type="button" className="hero-nav-item" onClick={() => scrollTo('projects')}>
            Selected Works
          </button>
          <button type="button" className="hero-nav-item" onClick={() => scrollTo('tech-stack')}>
            Capabilities
          </button>
          <button type="button" className="hero-nav-item" onClick={() => scrollTo('contact')}>
            Contact
          </button>
        </nav>

        <div className="hero-header-right">
          <div className="hero-loc-meta">
            <span className="loc-city">Jakarta, Indonesia</span>
            <span ref={timeRef} className="loc-time">
              00:00:00 WIB
            </span>
          </div>

          <MagneticButton
            className="hero-dialogue-pill"
            onClick={() => scrollTo('contact')}
            onMouseEnter={() => setCursorLabel?.('DIALOGUE')}
            onMouseLeave={() => setCursorLabel?.('')}
          >
            <span>Start a Dialogue</span>
            <span aria-hidden="true">↗</span>
          </MagneticButton>
        </div>
      </header>

      {/* Main 1440x900 Desktop Editorial Stage */}
      <div className="hero-foreground-grid">
        <div className="hero-main-col">
          {/* Ultra-HD Pure White Grata® Logo Headline */}
          <h1 className="hero-headline hero-headline-logo-wrap">
            <img
              src="/grata-logo-white.png"
              alt="Grata® — Muhammad Grata Herli"
              width={1988}
              height={832}
              className="hero-headline-logo-img"
            />
          </h1>

          {/* Description */}
          <p className="hero-desc-block">
            I&apos;m Muhammad Grata Herli, a creative technologist bridging design, technology, and
            human emotion to create meaningful digital experiences.
          </p>
        </div>

        {/* Bottom Bar: Project Statistics + Scroll Indicator */}
        <div className="hero-bottom-bar">
          <div className="hero-stats-row">
            <div className="hero-stat-item">
              <strong>04+</strong>
              <span>YEARS IN DESIGN &amp; CODE</span>
            </div>
            <span className="stat-divider" aria-hidden="true" />
            <div className="hero-stat-item">
              <strong>18+</strong>
              <span>DIGITAL SYSTEMS SHIPPED</span>
            </div>
            <span className="stat-divider" aria-hidden="true" />
            <div className="hero-stat-item">
              <strong>60FPS</strong>
              <span>MOTION-FIRST ENGINEERING</span>
            </div>
          </div>

          <button
            type="button"
            className="hero-scroll-cue"
            onClick={() => scrollTo('about')}
            onMouseEnter={() => setCursorLabel?.('SCROLL')}
            onMouseLeave={() => setCursorLabel?.('')}
          >
            <span>Scroll to explore</span>
            <span className="scroll-ring">
              <i className="scroll-dot" />
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
