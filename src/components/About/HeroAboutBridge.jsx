import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './HeroAboutBridge.css';

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
 * OPTION 01 — The Horizon Eclipse (3D Torsion + Split Horizon Aperture)
 * -------------------------------------------------------------------------- */
function BridgeOptionOne() {
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=160%',
          pin: true,
          pinSpacing: true,
          scrub: 1.05,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        '.br1-word-left',
        { x: '-14vw', opacity: 0.25 },
        { x: '0vw', opacity: 1, duration: 0.42, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.br1-word-right',
          { x: '14vw', opacity: 0.25 },
          { x: '0vw', opacity: 1, duration: 0.42, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.br1-horizon-rule',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: 'power2.inOut' },
          0.1
        )
        .fromTo(
          '.br1-telemetry',
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.25, ease: 'power2.out' },
          0.2
        )
        .to(
          '.br1-word-left',
          { y: '-16vh', opacity: 0, duration: 0.42, ease: 'power2.in' },
          0.56
        )
        .to(
          '.br1-word-right',
          { y: '16vh', opacity: 0, duration: 0.42, ease: 'power2.in' },
          0.56
        )
        .to(
          '.br1-horizon-rule',
          { scaleX: 0, opacity: 0, duration: 0.32, ease: 'power2.in' },
          0.66
        )
        .to(
          '.br1-telemetry',
          { opacity: 0, duration: 0.25, ease: 'power2.in' },
          0.7
        );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="hero-bridge-stage br1-stage">
      <div className="br-telemetry br1-telemetry">
        <span>01 // ECLIPSE TORSION</span>
        <span>CHAMBER 06.20° S</span>
      </div>

      <div className="br1-words" aria-label="From Form to Presence">
        <span className="br1-word br1-word-left">FORM</span>
        <div className="br1-horizon-rule" aria-hidden="true" />
        <span className="br1-word br1-word-right">PRESENCE</span>
      </div>

      <div className="br-footer-cue br1-telemetry">
        <span>CONVERGING 3D CHROME</span>
        <span>KEEP SCROLLING ↓</span>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * OPTION 02 — Clean Minimal Sculpture Stage (Large One of One® Logo Only)
 * -------------------------------------------------------------------------- */
function BridgeOptionTwo() {
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=215%',
          pin: true,
          pinSpacing: true,
          scrub: 1.85,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        '.br2-oneofone-logo',
        { scale: 0.84, opacity: 0 },
        { scale: 1.06, opacity: 1, duration: 0.48, ease: 'power2.out' },
        0.06
      ).to(
        '.br2-oneofone-logo',
        { scale: 1.38, opacity: 0, duration: 0.44, ease: 'power2.in' },
        0.58
      );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="hero-bridge-stage br2-stage">
      <div className="br2-center-copy">
        <img
          src="/one-of-one-white.png"
          alt="One of One®"
          width={1848}
          height={468}
          className="br2-oneofone-logo"
        />
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * OPTION 03 — Crystallization & Phase Shift (Prism Mullions + Fluid Damping)
 * -------------------------------------------------------------------------- */
function BridgeOptionThree() {
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=170%',
          pin: true,
          pinSpacing: true,
          scrub: 1.05,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        '.br3-pane-line',
        { scaleY: 0 },
        { scaleY: 1, stagger: 0.05, duration: 0.36, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.br3-title-word',
          { yPercent: 115 },
          { yPercent: 0, duration: 0.42, ease: 'power3.out' },
          0.12
        )
        .fromTo(
          '.br3-side-note',
          { opacity: 0, y: 16 },
          { opacity: 1, y: 0, stagger: 0.08, duration: 0.3, ease: 'power2.out' },
          0.2
        )
        .to(
          '.br3-title-word',
          { yPercent: -115, opacity: 0, duration: 0.35, ease: 'power2.in' },
          0.66
        )
        .to(
          ['.br3-side-note', '.br3-pane-line'],
          { opacity: 0, duration: 0.3, ease: 'power2.in' },
          0.68
        );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="hero-bridge-stage br3-stage">
      {/* 5 Architectural Vertical Prism Mullions */}
      <div className="br3-mullions" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((col) => (
          <span key={col} className="br3-pane-line" />
        ))}
      </div>

      <div className="br3-editorial-grid">
        <div className="br3-side-note br3-side-left">
          <span className="br3-code">PHASE 01 — 02</span>
          <p>Damping fluid turbulence into architectural stillness.</p>
        </div>

        <div className="br3-center-slot">
          <div className="br3-word-mask">
            <span className="br3-title-word">
              Sculpted <em>Stillness</em>
            </span>
          </div>
        </div>

        <div className="br3-side-note br3-side-right">
          <span className="br3-code">06.20° S · 106.84° E</span>
          <p>Preparing the halo frame for the founder dossier.</p>
        </div>
      </div>
    </div>
  );
}

export default function HeroAboutBridge({ optionId = '1' }) {
  if (optionId === '1') return <BridgeOptionOne />;
  if (optionId === '2') return <BridgeOptionTwo />;
  return <BridgeOptionThree />;
}
