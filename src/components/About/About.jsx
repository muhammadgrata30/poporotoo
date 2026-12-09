import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

export default function About() {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const portraitWrapRef = useRef(null);
  const haloRef = useRef(null);
  const textColRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const ctx = gsap.context(() => {
      if (!prefersReducedMotion && stageRef.current) {
        // 1. Slow, graceful Lenis-scrubbed entrance (top 98% -> top 4%) so elements never pop suddenly
        const entryTl = gsap.timeline({
          defaults: { force3D: true },
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top 98%',
            end: 'top 4%',
            scrub: 1.9,
          },
        });

        entryTl
          .fromTo(
            '.ab-name-line-1',
            { x: -64, yPercent: 22, opacity: 0 },
            { x: 0, yPercent: 0, opacity: 1, duration: 0.72, ease: 'power2.inOut' },
            0.04
          )
          .fromTo(
            '.ab-name-line-2',
            { x: -48, yPercent: 22, opacity: 0 },
            { x: 0, yPercent: 0, opacity: 1, duration: 0.72, ease: 'power2.inOut' },
            0.14
          )
          .fromTo(
            '.ab-sparkle-star',
            { rotation: -120, scale: 0.4, opacity: 0 },
            { rotation: 0, scale: 1, opacity: 1, duration: 0.7, ease: 'power2.out' },
            0.22
          )
          .fromTo(
            '.ab-role-italic',
            { letterSpacing: '0.14em', y: 18, opacity: 0 },
            { letterSpacing: '-0.015em', y: 0, opacity: 1, duration: 0.68, ease: 'power2.out' },
            0.28
          )
          .fromTo(
            '.ab-portrait-img',
            { y: 68, scale: 0.92, opacity: 0.08 },
            { y: -12, scale: 1.0, opacity: 1, duration: 0.88, ease: 'power2.out' },
            0.06
          )
          .fromTo(
            haloRef.current,
            { scale: 0.68, opacity: 0 },
            { scale: 1.0, opacity: 0.9, duration: 0.85, ease: 'power2.out' },
            0.1
          );

        // Initial satin state for reversible name metallic gleam
        gsap.set(['.ab-name-line-1', '.ab-name-line-2'], {
          backgroundPosition: '100% 50%',
          filter: 'brightness(0.74) drop-shadow(0 0 0px rgba(255, 250, 236, 0))',
        });

        // 2. Extended Pinned Dwell Stage: Smoothly glides shine, word reveal, and portrait with Lenis
        const pinTl = gsap.timeline({
          defaults: { force3D: true },
          scrollTrigger: {
            trigger: stageRef.current,
            start: 'top top',
            end: '+=240%',
            pin: true,
            pinSpacing: true,
            scrub: 1.85,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        pinTl
          .fromTo(
            '.ab-name-line-1',
            {
              backgroundPosition: '100% 50%',
              filter: 'brightness(0.74) drop-shadow(0 0 0px rgba(255, 250, 236, 0))',
            },
            {
              backgroundPosition: '0% 50%',
              filter: 'brightness(1.38) drop-shadow(0 0 24px rgba(255, 248, 228, 0.45))',
              duration: 0.85,
              ease: 'power1.inOut',
            },
            0
          )
          .fromTo(
            '.ab-name-line-2',
            {
              backgroundPosition: '100% 50%',
              filter: 'brightness(0.7) drop-shadow(0 0 0px rgba(255, 250, 236, 0))',
            },
            {
              backgroundPosition: '0% 50%',
              filter: 'brightness(1.42) drop-shadow(0 0 28px rgba(255, 244, 214, 0.5))',
              duration: 0.85,
              ease: 'power1.inOut',
            },
            0.06
          )
          .to(
            '.ab-role-italic',
            {
              textShadow: '0 0 20px rgba(255, 248, 228, 0.35)',
              color: '#ffffff',
              duration: 0.75,
              ease: 'power1.inOut',
            },
            0.08
          )
          .to(
            '.ab-sparkle-star',
            { rotation: 135, scale: 1.16, duration: 0.85, ease: 'sine.inOut' },
            0.05
          )
          .to(
            '.ab-portrait-img',
            { y: -40, scale: 1.06, duration: 0.9, ease: 'sine.inOut' },
            0.05
          )
          .to(
            haloRef.current,
            { scale: 1.18, opacity: 1, duration: 0.9, ease: 'sine.inOut' },
            0.05
          );

        // 3. Interactive Pointer 3D Depth Parallax (Left Copy vs Halo vs Portrait)
        const xPort = gsap.quickTo(portraitWrapRef.current, 'x', { duration: 0.5, ease: 'power3.out' });
        const yPort = gsap.quickTo(portraitWrapRef.current, 'y', { duration: 0.5, ease: 'power3.out' });
        const xHalo = gsap.quickTo(haloRef.current, 'x', { duration: 0.85, ease: 'power3.out' });
        const yHalo = gsap.quickTo(haloRef.current, 'y', { duration: 0.85, ease: 'power3.out' });
        const xText = gsap.quickTo(textColRef.current, 'x', { duration: 0.65, ease: 'power3.out' });

        const onPointerMove = (e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          xPort(nx * 14);
          yPort(ny * 8);
          xHalo(-nx * 22);
          yHalo(-ny * 14);
          xText(-nx * 6);
        };

        window.addEventListener('pointermove', onPointerMove, { passive: true });
        return () => window.removeEventListener('pointermove', onPointerMove);
      }

      return undefined;
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="atelier-about">
      {/* Pinned Asymmetric About Stage (Left Typography | Right 4x HD Cutout + 3D Liquid Chrome) */}
      <div ref={stageRef} className="about-hero-stage">
        <div className="ab-split-grid">
          {/* Left Editorial Column (z-index: 10) */}
          <div ref={textColRef} className="ab-editorial-left">
            <div className="ab-headline-block">
              <div className="ab-name-row">
                <span className="ab-name-line ab-name-line-1">MUHAMMAD</span>
                <svg
                  className="ab-sparkle-star"
                  viewBox="0 0 40 40"
                  width="36"
                  height="36"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M20 0L23.8 16.2L40 20L23.8 23.8L20 40L16.2 23.8L0 20L16.2 16.2L20 0Z"
                    fill="#FFFFFF"
                  />
                </svg>
              </div>
              <span className="ab-name-line ab-name-line-2">GRATA HERLI</span>
              <p className="ab-role-italic">Creative Technologist</p>
            </div>
          </div>

          {/* Right Portrait Spacer Column (Portrait sits cleanly aligned right in front of 3D chrome z-index: 2) */}
          <div className="ab-editorial-right-spacer" aria-hidden="true" />
        </div>

        {/* Volumetric Rim Backlight & 4x Ultra-HD Portrait Layer (Strictly Above 3D Chrome) */}
        <div ref={haloRef} className="ab-right-halo" aria-hidden="true" />
        <div ref={portraitWrapRef} className="about-portrait-stage">
          <img
            src="/grata-portrait.png"
            alt="Muhammad Grata Herli"
            width={3212}
            height={4096}
            className="about-portrait-cutout ab-portrait-img"
          />
        </div>
      </div>
    </div>
  );
}
