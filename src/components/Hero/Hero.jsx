import { useEffect, useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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

export default function Hero({ setCursorLabel, introSettled = true }) {
  const heroRef = useRef(null);
  const timeRef = useRef(null);
  const enteredRef = useRef(false);

  // Live Asia/Jakarta digital clock (HH:MM:SS WIB)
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

  // Scroll parallax on Hero foreground
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion) {
        gsap.to('.hero-foreground-grid', {
          y: -52,
          ease: 'none',
          scrollTrigger: {
            trigger: heroRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: 1.65,
          },
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  // Coordinate Hero chrome header + Grata® headline reveal cleanly with Intro handoff
  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!heroRef.current) return undefined;

    const ctx = gsap.context(() => {
      if (prefersReducedMotion) {
        gsap.set('.hero-logo-wrap, .hero-nav-item, .hero-header-right, .hero-headline-logo-wrap', {
          opacity: 1,
          y: 0,
        });
        return;
      }

      if (!introSettled) {
        enteredRef.current = false;
        gsap.set('.hero-logo-wrap, .hero-nav-item, .hero-header-right', {
          opacity: 0,
          y: -14,
        });
        // Held hidden until IntroCurtain's Grata® wordmark lands right over .hero-headline-logo-img
        gsap.set('.hero-headline-logo-wrap', {
          opacity: 0,
          y: 0,
        });
        return;
      }

      if (enteredRef.current) return;
      enteredRef.current = true;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      // Instant alignment with intro handoff (or smooth pop-in if loaded directly without intro)
      tl.to('.hero-headline-logo-wrap', {
        opacity: 1,
        y: 0,
        duration: 0.35,
      })
        .to(
          '.hero-logo-wrap',
          {
            y: 0,
            opacity: 1,
            duration: 0.9,
          },
          0.08
        )
        .to(
          '.hero-nav-item, .hero-header-right',
          {
            y: 0,
            opacity: 1,
            stagger: 0.07,
            duration: 0.85,
          },
          0.16
        );
    }, heroRef);

    return () => ctx.revert();
  }, [introSettled]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: 0, duration: 2.0, easing: (t) => 1 - Math.pow(1 - t, 4) });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={heroRef} className="mgh-hero-root">
      {/* Top Editorial Navigation (Enlarged) */}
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
          <button type="button" className="hero-nav-item" onClick={() => scrollTo('projects-intro')}>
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

      {/* Main Desktop Editorial Stage */}
      <div className="hero-foreground-grid">
        <div className="hero-main-col">
          <h1 className="hero-headline hero-headline-logo-wrap">
            <img
              src="/grata-logo-white.png"
              alt="Grata® — Muhammad Grata Herli"
              width={1988}
              height={832}
              className="hero-headline-logo-img"
            />
          </h1>
        </div>
      </div>
    </div>
  );
}
