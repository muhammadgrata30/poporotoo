import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { founderProfile } from '../../data/projects';
import './About.css';
import './AboutOptions.css';

gsap.registerPlugin(ScrollTrigger);

const LEFT_COPY =
  "I didn't enter design and code just to ship pretty pixels. I architect digital spaces where bold typography, tactile 3D motion, and structural clarity converge to leave an unforgettable mark.";

const RIGHT_COPY =
  'From high-speed React & Next.js flagships to real-time WebGL sculptures and GSAP scroll choreography, every interface is engineered with soul, precision, and unmistakable presence.';

function renderWordSpans(text) {
  return text.split(' ').map((word, idx) => (
    <span key={`${word}-${idx}`} className="ab-word-token">
      {word}{' '}
    </span>
  ));
}

/* --------------------------------------------------------------------------
 * Custom Typography & Placement Variants for Founder Name & Role Subtitle
 * -------------------------------------------------------------------------- */
function AboutHeaderVariant({ titleOptionId, fallbackHeader }) {
  const wrapRef = useRef(null);

  useLayoutEffect(() => {
    if (!titleOptionId) return undefined;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      if (titleOptionId === '1') {
        gsap.fromTo(
          '.ab-hdr1-name',
          { x: -34, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: wrapRef.current, start: 'top 82%' },
          }
        );
        gsap.fromTo(
          '.ab-hdr1-rule',
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.85,
            ease: 'power2.out',
            scrollTrigger: { trigger: wrapRef.current, start: 'top 80%' },
          }
        );
      } else if (titleOptionId === '2') {
        gsap.fromTo(
          '.ab-hdr2-left',
          { x: -48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: wrapRef.current, start: 'top 82%' },
          }
        );
        gsap.fromTo(
          '.ab-hdr2-right',
          { x: 48, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: wrapRef.current, start: 'top 82%' },
          }
        );
        gsap.fromTo(
          '.ab-hdr2-role',
          { letterSpacing: '0.22em', opacity: 0 },
          {
            letterSpacing: '0.03em',
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
            scrollTrigger: { trigger: wrapRef.current, start: 'top 80%' },
          }
        );
      } else if (titleOptionId === '3') {
        gsap.fromTo(
          '.ab-hdr3-role-crown',
          { y: -16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            ease: 'power3.out',
            scrollTrigger: { trigger: wrapRef.current, start: 'top 84%' },
          }
        );
        gsap.fromTo(
          '.ab-hdr3-bottom-anchor',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.95,
            ease: 'power3.out',
            scrollTrigger: { trigger: wrapRef.current, start: 'top 76%' },
          }
        );
      }
    }, wrapRef);

    return () => ctx.revert();
  }, [titleOptionId]);

  if (!titleOptionId) {
    return fallbackHeader;
  }

  if (titleOptionId === '1') {
    return (
      <div ref={wrapRef} className="ab-hdr-opt1">
        <h2 className="ab-hdr1-name">
          Muhammad Grata <em>Herli</em>
        </h2>
        <span className="ab-hdr1-rule" aria-hidden="true" />
        <div className="ab-hdr1-meta">
          <span>CREATIVE TECHNOLOGIST</span>
          <span>JAKARTA · ID</span>
          <span>EST. 2026</span>
        </div>
      </div>
    );
  }

  if (titleOptionId === '2') {
    return (
      <div ref={wrapRef} className="ab-hdr-opt2">
        <div className="ab-hdr2-pillars">
          <span className="ab-hdr2-word ab-hdr2-left">MUHAMMAD GRATA</span>
          <span className="ab-hdr2-word ab-hdr2-right">HERLI</span>
        </div>
        <p className="ab-hdr2-role">Creative Technologist</p>
      </div>
    );
  }

  return (
    <div ref={wrapRef} className="ab-hdr-opt3">
      <p className="ab-hdr3-role-crown">— Creative Technologist · Jakarta, ID —</p>
      <div className="ab-hdr3-bottom-anchor">
        <h2 className="ab-hdr3-name">MUHAMMAD GRATA HERLI</h2>
        <span className="ab-hdr3-mono">ONE OF ONE // DESIGN &amp; ENGINEERING</span>
      </div>
    </div>
  );
}

function SharedDossier({ activeChapter, setActiveChapter }) {
  const dossierRef = useRef(null);
  const contentRef = useRef(null);

  const currentChapter =
    founderProfile.chapters.find((c) => c.id === activeChapter) || founderProfile.chapters[0];

  const handleTabSelect = (id) => {
    if (id === activeChapter) return;
    setActiveChapter(id);
    if (contentRef.current) {
      gsap.fromTo(
        contentRef.current,
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out', clearProps: 'transform' }
      );
    }
  };

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.ab-opt-pillar-line').forEach((line) => {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: { trigger: line, start: 'top 88%' },
          }
        );
      });

      gsap.from('.ab-opt-pillar-row', {
        y: 28,
        opacity: 0,
        stagger: 0.1,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.ab-opt-pillars-list', start: 'top 82%' },
      });
    }, dossierRef);

    return () => ctx.revert();
  }, []);

  return (
    <div id="about-dossier" ref={dossierRef} className="ab-opt-dossier-wrap">
      <div className="ab-opt-dossier-grid">
        <div className="ab-opt-dossier-left">
          <span className="ab-opt-dossier-eyebrow">02 // ARCHITECTURAL PRACTICE</span>
          <div className="ab-opt-dossier-tabs">
            {founderProfile.chapters.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => handleTabSelect(ch.id)}
                className={`ab-opt-dossier-tab ${activeChapter === ch.id ? 'is-active' : ''}`}
              >
                <span className="ab-tab-num">{ch.id}</span>
                <span className="ab-tab-label">{ch.label}</span>
              </button>
            ))}
          </div>
        </div>

        <div ref={contentRef} className="ab-opt-dossier-right">
          <h3 className="ab-opt-chapter-heading">{currentChapter.heading}</h3>
          <p className="ab-opt-chapter-body">{currentChapter.body}</p>
        </div>
      </div>

      <div className="ab-opt-pillars-list">
        {founderProfile.pillars.map((pillar) => (
          <div key={pillar.code} className="ab-opt-pillar-row">
            <div className="ab-opt-pillar-line" aria-hidden="true" />
            <span className="ab-opt-pillar-code">{pillar.code}</span>
            <h4 className="ab-opt-pillar-title">{pillar.title}</h4>
            <p className="ab-opt-pillar-desc">{pillar.desc}</p>
            <div className="ab-opt-pillar-tools">
              {pillar.tools.map((t) => (
                <span key={t}>{t}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * OPTION 01 — Living Editorial Split + Cursor Parallax + Word Illumination
 * -------------------------------------------------------------------------- */
function AboutOptionOne({ titleOptionId = null }) {
  const stageRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const rimHaloRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Pin #about with extended breathing space for scrubbed word-by-word lighting
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=155%',
          pin: true,
          pinSpacing: true,
          scrub: 0.9,
          anticipatePin: 1,
        },
      });

      // Masked header entrance as About reaches viewport top
      gsap.fromTo(
        '.ab1-title-line',
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 68%',
            end: 'top 15%',
            scrub: 0.65,
          },
        }
      );

      // Scrubbed word-by-word optical focus across both flanking manifestos during the pin
      tl.fromTo(
        '.ab1-flank-left .ab-word-token',
        { opacity: 0.18, y: 8 },
        { opacity: 1, y: 0, stagger: 0.018, duration: 0.45, ease: 'power2.out' },
        0.04
      )
        .fromTo(
          '.ab1-flank-right .ab-word-token',
          { opacity: 0.18, y: 8 },
          { opacity: 1, y: 0, stagger: 0.018, duration: 0.45, ease: 'power2.out' },
          0.32
        )
        .fromTo(
          '.ab1-rule-bar',
          { scaleX: 0 },
          { scaleX: 1, stagger: 0.18, duration: 0.35, ease: 'power2.inOut' },
          0.08
        )
        .to(
          rimHaloRef.current,
          { scale: 1.16, opacity: 0.95, duration: 0.85, ease: 'sine.inOut' },
          0.05
        );

      // Gentle levitation + crisp pointer parallax separating portrait from background halo
      gsap.to('.ab1-portrait-img', {
        y: -12,
        duration: 3.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const xPortrait = gsap.quickTo(portraitWrapRef.current, 'x', { duration: 0.55, ease: 'power3.out' });
      const yPortrait = gsap.quickTo(portraitWrapRef.current, 'y', { duration: 0.55, ease: 'power3.out' });
      const xHalo = gsap.quickTo(rimHaloRef.current, 'x', { duration: 0.85, ease: 'power3.out' });
      const yHalo = gsap.quickTo(rimHaloRef.current, 'y', { duration: 0.85, ease: 'power3.out' });

      const onMove = (e) => {
        const nx = (e.clientX / window.innerWidth - 0.5) * 2;
        const ny = (e.clientY / window.innerHeight - 0.5) * 2;
        xPortrait(nx * 16);
        yPortrait(ny * 10);
        xHalo(-nx * 24);
        yHalo(-ny * 16);
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      return () => window.removeEventListener('pointermove', onMove);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="about-hero-stage ab-opt-stage ab1-stage">
      {/* Warm Volumetric Rim Halo Separating Ultra-HD Portrait from 3D Chrome */}
      <div ref={rimHaloRef} className="ab1-rim-halo" aria-hidden="true" />

      <div ref={portraitWrapRef} className="about-portrait-stage ab1-portrait-wrap">
        <img
          src="/grata-portrait.png"
          alt="Muhammad Grata Herli"
          width={2409}
          height={3072}
          className="about-portrait-cutout ab1-portrait-img"
        />
      </div>

      {/* Subtle Corner Spatial Coordinates */}
      <div className="ab-corner-meta ab-corner-meta--tl" aria-hidden="true">
        01 // FOUNDER PORTRAIT
      </div>
      <div className="ab-corner-meta ab-corner-meta--tr" aria-hidden="true">
        LAT 06.20° S · LON 106.84° E
      </div>

      <div className="about-centered-layout ab1-layout">
        <div className="about-center-header">
          <AboutHeaderVariant
            titleOptionId={titleOptionId}
            fallbackHeader={
              <h2 className="about-center-title ab1-title">
                <span className="ab-title-mask">
                  <span className="ab1-title-line">MUHAMMAD GRATA HERLI</span>
                </span>
                <span className="ab-title-mask">
                  <em className="ab1-title-line">CREATIVE TECHNOLOGIST</em>
                </span>
              </h2>
            }
          />
        </div>

        <div className="about-flank-grid ab1-flank-grid">
          <div className="about-flank-left ab1-flank-left">
            <span className="ab1-rule-bar" aria-hidden="true" />
            <p className="about-flank-copy ab-word-copy">{renderWordSpans(LEFT_COPY)}</p>
          </div>

          <div className="about-center-spacer" aria-hidden="true" />

          <div className="about-flank-right ab1-flank-right">
            <span className="ab1-rule-bar ab1-rule-bar--right" aria-hidden="true" />
            <p className="about-flank-copy ab-word-copy">{renderWordSpans(RIGHT_COPY)}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * OPTION 02 — Cinematic Spotlight & 3-Act Scrubbed Morph Stage
 * -------------------------------------------------------------------------- */
function AboutOptionTwo({ titleOptionId = null }) {
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.to('.ab2-orbital-ring', {
        rotation: 360,
        duration: 46,
        repeat: -1,
        ease: 'none',
        force3D: true,
      });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=185%',
          pin: true,
          pinSpacing: true,
          scrub: 1.05,
          anticipatePin: 1,
        },
      });

      // Act 1 (0.00 -> 0.32): Portrait rises through optical spotlight; title converges cleanly
      tl.fromTo(
        '.ab2-portrait-img',
        { scale: 0.92, y: 26, opacity: 0.72 },
        { scale: 1.0, y: 0, opacity: 1, duration: 0.32, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.ab2-spotlight-cone',
          { opacity: 0.15, scaleY: 0.7 },
          { opacity: 1, scaleY: 1, duration: 0.34, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.ab2-center-title',
          { letterSpacing: '0.12em', opacity: 0.35 },
          { letterSpacing: '-0.025em', opacity: 1, duration: 0.32, ease: 'power2.out' },
          0
        )
        // Act 2 (0.28 -> 0.78): Alternating Spotlight Focus between Left Manifesto and Right Craft
        .fromTo(
          '.ab2-flank-left',
          { x: -38, opacity: 0.12 },
          { x: 0, opacity: 1, duration: 0.28, ease: 'power2.out' },
          0.18
        )
        .fromTo(
          '.ab2-vertical-bar--left',
          { scaleY: 0 },
          { scaleY: 1, duration: 0.26, ease: 'power2.out' },
          0.2
        )
        .to(
          '.ab2-flank-left',
          { opacity: 0.42, duration: 0.22, ease: 'power1.inOut' },
          0.52
        )
        .fromTo(
          '.ab2-flank-right',
          { x: 38, opacity: 0.12 },
          { x: 0, opacity: 1, duration: 0.28, ease: 'power2.out' },
          0.42
        )
        .fromTo(
          '.ab2-vertical-bar--right',
          { scaleY: 0 },
          { scaleY: 1, duration: 0.26, ease: 'power2.out' },
          0.44
        )
        // Act 3 (0.76 -> 1.00): Bring both flanks to full clarity & settle halo ring
        .to('.ab2-flank-left', { opacity: 0.96, duration: 0.2, ease: 'power2.out' }, 0.76)
        .to('.ab2-orbital-ring', { scale: 1.08, duration: 0.5, ease: 'sine.inOut' }, 0.45);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="about-hero-stage ab-opt-stage ab2-stage">
      {/* Vertical Studio Overhead Softbox Beam & Rotating Brass-Silver Optical Ring */}
      <div className="ab2-spotlight-cone" aria-hidden="true" />
      <svg className="ab2-orbital-ring" viewBox="0 0 700 700" fill="none" aria-hidden="true">
        <circle
          cx="350"
          cy="350"
          r="316"
          stroke="rgba(236, 222, 198, 0.2)"
          strokeWidth="1"
          strokeDasharray="4 14"
        />
        <circle cx="350" cy="350" r="250" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="0.9" />
      </svg>

      <div className="about-portrait-stage">
        <img
          src="/grata-portrait.png"
          alt="Muhammad Grata Herli"
          width={2409}
          height={3072}
          className="about-portrait-cutout ab2-portrait-img"
        />
      </div>

      <div className="about-centered-layout ab2-layout">
        <div className="about-center-header">
          <AboutHeaderVariant
            titleOptionId={titleOptionId}
            fallbackHeader={
              <h2 className="about-center-title ab2-center-title">
                MUHAMMAD GRATA HERLI
                <br />
                <em>CREATIVE TECHNOLOGIST</em>
              </h2>
            }
          />
        </div>

        <div className="about-flank-grid ab2-flank-grid">
          <div className="about-flank-left ab2-flank-left ab2-flank-card">
            <span className="ab2-vertical-bar ab2-vertical-bar--left" aria-hidden="true" />
            <span className="ab2-act-label">ACT I // PHILOSOPHY</span>
            <p className="about-flank-copy">{LEFT_COPY}</p>
          </div>

          <div className="about-center-spacer" aria-hidden="true" />

          <div className="about-flank-right ab2-flank-right ab2-flank-card">
            <span className="ab2-vertical-bar ab2-vertical-bar--right" aria-hidden="true" />
            <span className="ab2-act-label">ACT II // ENGINEERING</span>
            <p className="about-flank-copy">{RIGHT_COPY}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * OPTION 03 — Brutalist-Luxury Kinetic Watermark Halo & Counter-Parallax
 * -------------------------------------------------------------------------- */
function AboutOptionThree({ titleOptionId = null }) {
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Continuous monumental outline watermark bands drifting counter-direction
      gsap.to('.ab3-marquee-row--top', {
        xPercent: -25,
        duration: 28,
        repeat: -1,
        ease: 'none',
        force3D: true,
      });

      gsap.fromTo(
        '.ab3-marquee-row--bottom',
        { xPercent: -25 },
        {
          xPercent: 0,
          duration: 32,
          repeat: -1,
          ease: 'none',
          force3D: true,
        }
      );

      gsap.to('.ab3-portrait-img', {
        y: -14,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=160%',
          pin: true,
          pinSpacing: true,
          scrub: 1.0,
          anticipatePin: 1,
        },
      });

      // Architectural aperture shutter frames + horizontal flank counter-drift
      tl.fromTo(
        '.ab3-shutter-ring',
        { scale: 0.72, rotation: -24, opacity: 0.25 },
        { scale: 1.06, rotation: 36, opacity: 1, duration: 0.85, ease: 'power1.inOut' },
        0
      )
        .fromTo(
          '.ab3-flank-left',
          { x: -42, opacity: 0.3 },
          { x: 10, opacity: 1, duration: 0.65, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.ab3-flank-right',
          { x: 42, opacity: 0.3 },
          { x: -10, opacity: 1, duration: 0.65, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.ab3-title-word',
          { yPercent: 90, opacity: 0 },
          { yPercent: 0, opacity: 1, stagger: 0.08, duration: 0.4, ease: 'power3.out' },
          0
        )
        .fromTo(
          '.ab3-horizon-tick',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.6, ease: 'power2.inOut' },
          0.1
        );
    }, stageRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={stageRef} className="about-hero-stage ab-opt-stage ab3-stage">
      {/* Subtle Architectural Outlined Watermark Kinetic Tracks Behind Chrome & Portrait */}
      <div className="ab3-marquee-backdrop" aria-hidden="true">
        <div className="ab3-marquee-row ab3-marquee-row--top">
          <span>ONE OF ONE · CREATIVE TECHNOLOGIST · ONE OF ONE · CREATIVE TECHNOLOGIST ·&nbsp;</span>
          <span>ONE OF ONE · CREATIVE TECHNOLOGIST · ONE OF ONE · CREATIVE TECHNOLOGIST ·&nbsp;</span>
        </div>
        <div className="ab3-marquee-row ab3-marquee-row--bottom">
          <span>DESIGN · CODE · WEBGL · GSAP CHOREOGRAPHY · DESIGN · CODE · WEBGL ·&nbsp;</span>
          <span>DESIGN · CODE · WEBGL · GSAP CHOREOGRAPHY · DESIGN · CODE · WEBGL ·&nbsp;</span>
        </div>
      </div>

      {/* Warm Obsidian-Champagne Shutter Halo Behind Shoulders */}
      <div className="ab3-shutter-ring" aria-hidden="true" />
      <div className="ab3-horizon-tick" aria-hidden="true" />

      <div className="about-portrait-stage">
        <img
          src="/grata-portrait.png"
          alt="Muhammad Grata Herli"
          width={2409}
          height={3072}
          className="about-portrait-cutout ab3-portrait-img"
        />
      </div>

      <div className="about-centered-layout ab3-layout">
        <div className="about-center-header">
          <AboutHeaderVariant
            titleOptionId={titleOptionId}
            fallbackHeader={
              <h2 className="about-center-title">
                <span className="ab-title-mask">
                  <span className="ab3-title-word">MUHAMMAD GRATA HERLI</span>
                </span>
                <span className="ab-title-mask">
                  <em className="ab3-title-word">CREATIVE TECHNOLOGIST</em>
                </span>
              </h2>
            }
          />
        </div>

        <div className="about-flank-grid ab3-flank-grid">
          <div className="about-flank-left ab3-flank-left ab3-flank-panel">
            <p className="about-flank-copy">{LEFT_COPY}</p>
          </div>

          <div className="about-center-spacer" aria-hidden="true" />

          <div className="about-flank-right ab3-flank-right ab3-flank-panel">
            <p className="about-flank-copy">{RIGHT_COPY}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutOptions({ optionId = '1', titleOptionId = null }) {
  const [activeChapter, setActiveChapter] = useState('01');

  return (
    <div className="atelier-about ab-opt-root">
      {optionId === '1' && <AboutOptionOne titleOptionId={titleOptionId} />}
      {optionId === '2' && <AboutOptionTwo titleOptionId={titleOptionId} />}
      {optionId === '3' && <AboutOptionThree titleOptionId={titleOptionId} />}
      <SharedDossier activeChapter={activeChapter} setActiveChapter={setActiveChapter} />
    </div>
  );
}
