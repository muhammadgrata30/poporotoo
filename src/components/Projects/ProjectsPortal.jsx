import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ProjectsPortal.css';

gsap.registerPlugin(ScrollTrigger);

export default function ProjectsPortal({ optionId = '3' }) {
  const portalRef = useRef(null);
  const mediaStageRef = useRef(null);
  const heroImgRef = useRef(null);
  const frameOutlineRef = useRef(null);
  const wordTopRef = useRef(null);
  const wordBottomRef = useRef(null);
  const exitOverlayRef = useRef(null);

  // Transition handoff layer refs (merged seamlessly with #projects below)
  const depthVeilRef = useRef(null);
  const irisRingRef = useRef(null);
  const bladeTopRef = useRef(null);
  const bladeBottomRef = useRef(null);
  const verticalSpineRef = useRef(null);
  const silkVeilRef = useRef(null);
  const horizonFlareRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Animate CSS custom properties so top/right/bottom/left ALWAYS expand symmetrically from center
      gsap.set(mediaStageRef.current, {
        '--inset-v': '35%',
        '--inset-h': '36%',
      });
      gsap.set(heroImgRef.current, {
        scale: 0.86,
        transformOrigin: '50% 50%',
      });

      // Pre-pin Lenis-scrubbed entrance into #projects-intro (top 96% -> top 4%)
      const preEntryTl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: portalRef.current,
          start: 'top 96%',
          end: 'top 4%',
          scrub: 2.1,
          invalidateOnRefresh: true,
        },
      });

      preEntryTl
        .fromTo(
          [mediaStageRef.current, frameOutlineRef.current],
          { y: 42, scale: 0.9, opacity: 0.12 },
          { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.portal-typography-stage',
          { y: 28, opacity: 0.1 },
          { y: 0, opacity: 1, duration: 0.85, ease: 'power2.out' },
          0.06
        );

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: portalRef.current,
          start: 'top top',
          end: '+=380%',
          pin: true,
          pinSpacing: true,
          scrub: 2.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Stage 1 (0.04 -> 0.54): Symmetric 4-edge expansion until gallery photo fills 100% of screen
      tl.to(
        frameOutlineRef.current,
        {
          opacity: 0,
          scale: 1.18,
          duration: 0.24,
          ease: 'power1.out',
        },
        0.04
      )
        .to(
          wordTopRef.current,
          {
            x: '-3vw',
            y: '-2vh',
            duration: 0.5,
            ease: 'none',
          },
          0.04
        )
        .to(
          wordBottomRef.current,
          {
            x: '3vw',
            y: '2vh',
            duration: 0.5,
            ease: 'none',
          },
          0.04
        )
        .to(
          mediaStageRef.current,
          {
            '--inset-v': '0%',
            '--inset-h': '0%',
            duration: 0.5,
            ease: 'power1.inOut',
          },
          0.04
        )
        .to(
          heroImgRef.current,
          {
            scale: 1.0,
            duration: 0.5,
            ease: 'power1.inOut',
          },
          0.04
        )
        // Stage 2 (0.54 -> 0.70): Extended calm fullscreen dwell before handoff transition begins
        .to(
          heroImgRef.current,
          {
            scale: 1.05,
            duration: 0.16,
            ease: 'none',
          },
          0.54
        )
        .fromTo(
          exitOverlayRef.current,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.16,
            ease: 'power2.out',
          },
          0.54
        );

      // Stage 3 (0.70 -> 1.00): Run handoff transition ONLY AFTER photo has filled the screen
      if (optionId === '1') {
        // OPT 01: Depth Dive + Expanding Center Iris Halo
        tl.to(
          heroImgRef.current,
          {
            scale: 1.24,
            duration: 0.3,
            ease: 'power2.in',
          },
          0.7
        )
          .fromTo(
            depthVeilRef.current,
            { opacity: 0 },
            { opacity: 1, duration: 0.26, ease: 'power1.inOut' },
            0.74
          )
          .fromTo(
            irisRingRef.current,
            { scale: 0.32, opacity: 0 },
            { scale: 1.38, opacity: 0.52, duration: 0.18, ease: 'power2.out' },
            0.72
          )
          .to(
            irisRingRef.current,
            { scale: 1.85, opacity: 0, duration: 0.12, ease: 'power1.in' },
            0.88
          )
          .to(
            exitOverlayRef.current,
            { opacity: 0, y: -12, duration: 0.14, ease: 'power1.in' },
            0.84
          );
      } else if (optionId === '2') {
        // OPT 02: Monolith Shutter Blades + Vertical Silver Light Spine
        tl.to(
          heroImgRef.current,
          {
            scale: 1.1,
            duration: 0.3,
            ease: 'none',
          },
          0.7
        )
          .fromTo(
            bladeTopRef.current,
            { yPercent: -100 },
            { yPercent: 0, duration: 0.26, ease: 'power2.inOut' },
            0.72
          )
          .fromTo(
            bladeBottomRef.current,
            { yPercent: 100 },
            { yPercent: 0, duration: 0.26, ease: 'power2.inOut' },
            0.72
          )
          .fromTo(
            verticalSpineRef.current,
            { scaleY: 0, opacity: 0 },
            { scaleY: 1, opacity: 0.85, duration: 0.22, ease: 'power2.out' },
            0.78
          )
          .to(
            exitOverlayRef.current,
            { opacity: 0, y: 12, duration: 0.14, ease: 'power1.in' },
            0.82
          );
      } else {
        // OPT 03: Silk Veil Morph + Silver Horizon Light Sweep (begins strictly after fullscreen fill)
        tl.to(
          heroImgRef.current,
          {
            scale: 1.14,
            duration: 0.3,
            ease: 'power1.in',
          },
          0.7
        )
          .fromTo(
            silkVeilRef.current,
            { opacity: 0, yPercent: 18 },
            { opacity: 1, yPercent: 0, duration: 0.26, ease: 'power1.inOut' },
            0.72
          )
          .fromTo(
            horizonFlareRef.current,
            { scaleX: 0.08, opacity: 0 },
            { scaleX: 1, opacity: 0.72, duration: 0.2, ease: 'power2.out' },
            0.76
          )
          .to(
            horizonFlareRef.current,
            { opacity: 0.18, duration: 0.08, ease: 'none' },
            0.92
          )
          .to(
            exitOverlayRef.current,
            { opacity: 0, y: -8, duration: 0.14, ease: 'power1.in' },
            0.84
          );
      }
    }, portalRef);

    return () => ctx.revert();
  }, [optionId]);

  return (
    <div ref={portalRef} className="projects-portal-section">
      {/* Monumental Two-Line Staggered Display Typography (Remains visible behind opening art frame) */}
      <div className="portal-typography-stage" aria-label="Selected Web Projects">
        <span ref={wordTopRef} className="portal-display-word portal-word-top">
          SELECTED
        </span>
        <span ref={wordBottomRef} className="portal-display-word portal-word-bottom">
          PROJECTS
        </span>
      </div>

      {/* Subtle hairline outline around centered art window at rest */}
      <div ref={frameOutlineRef} className="portal-frame-outline" aria-hidden="true" />

      {/* Scroll-Driven Smooth Fullscreen Expanding Art Aperture */}
      <div ref={mediaStageRef} className="portal-media-stage">
        <img
          ref={heroImgRef}
          src="/projects/portal-art.jpg"
          alt="Classical marble sculptures illuminated in dramatic gallery spotlighting"
          className="portal-hero-img"
        />
        <div className="portal-media-vignette" aria-hidden="true" />

        {/* Option 01 Handoff Layers: Obsidian radial depth dissolve + luminous center iris ring */}
        {optionId === '1' && (
          <>
            <div ref={depthVeilRef} className="portal-depth-veil" aria-hidden="true" />
            <div ref={irisRingRef} className="portal-iris-ring" aria-hidden="true" />
          </>
        )}

        {/* Option 02 Handoff Layers: Twin obsidian shutter blades + continuous vertical spine */}
        {optionId === '2' && (
          <>
            <div ref={bladeTopRef} className="portal-blade portal-blade--top" aria-hidden="true" />
            <div ref={bladeBottomRef} className="portal-blade portal-blade--bottom" aria-hidden="true" />
            <div ref={verticalSpineRef} className="portal-vertical-spine" aria-hidden="true" />
          </>
        )}

        {/* Option 03 Handoff Layers: Rising velvet mist + sweeping horizontal silver horizon */}
        {optionId === '3' && (
          <>
            <div ref={silkVeilRef} className="portal-silk-veil" aria-hidden="true" />
            <div ref={horizonFlareRef} className="portal-horizon-flare" aria-hidden="true" />
          </>
        )}
      </div>

      {/* Handoff Bridge Caption appearing cleanly during fullscreen dwell */}
      <div ref={exitOverlayRef} className="portal-exit-overlay" aria-hidden="true">
        <div className="portal-exit-inner">
          <span className="portal-exit-kicker">SCROLL TO EXPLORE WORKS</span>
          <span className="portal-exit-sub">04 INTERACTIVE WEBSITES &amp; CASE STUDIES ↓</span>
        </div>
      </div>
    </div>
  );
}
