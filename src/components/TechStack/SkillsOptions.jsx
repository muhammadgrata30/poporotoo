import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FULL_STACK_SKILLS } from './skillsData';
import { TechBrandLogo } from './TechLogos';
import './SkillsOptions.css';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_ITEMS = FULL_STACK_SKILLS.length; // Exact original 12 languages/skills
const STEP_ANGLE = 360 / TOTAL_ITEMS; // 30 deg per face
const DRUM_RADIUS = 310;

/* Shared circular distance helper for smooth depth opacity */
function getCircularDist(idx, activeIdx) {
  const diff = Math.abs(idx - activeIdx);
  return Math.min(diff, TOTAL_ITEMS - diff);
}

/* =========================================================================
   UPGRADE 01 — MONOLITH FULL-BLEED 3D CYLINDER
   Headline cleanly at top · Full-width 100vw 20-item 3D cylinder drum
   Dynamic brand studio spotlight · Interactive 3D pointer yaw
   ========================================================================= */
function CylinderUpgrade01({ setCursorLabel }) {
  const rootRef = useRef(null);
  const drumRef = useRef(null);
  const tiltRef = useRef(null);
  const stRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const last = TOTAL_ITEMS - 1;
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.cyl-stage',
          start: 'top top',
          end: '+=275%',
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(last, Math.max(0, Math.round(self.progress * last)));
            setActiveIndex(idx);
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      tl.to(drumRef.current, { rotationX: last * STEP_ANGLE, duration: 1, ease: 'none' }, 0);

      if (tiltRef.current) {
        const rotY = gsap.quickTo(tiltRef.current, 'rotationY', { duration: 0.55, ease: 'power3.out' });
        const onMove = (e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          rotY(nx * 9);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
      }
      return undefined;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeSkill = FULL_STACK_SKILLS[activeIndex] || FULL_STACK_SKILLS[0];

  const jumpTo = (idx) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (!st || !window.lenis) return;
    const targetY = st.start + (st.end - st.start) * (idx / (TOTAL_ITEMS - 1));
    window.lenis.scrollTo(targetY, { duration: 0.9 });
  };

  return (
    <div ref={rootRef} className="cyl-root cyl-v1">
      <div className="cyl-stage" style={{ '--skill-accent': activeSkill.accent }}>
        <div className="cyl-v1-spot" aria-hidden="true" />

        <header className="cyl-top-header">
          <h2 className="cyl-headline">
            Languages I <em>Frequently</em> Use
          </h2>
        </header>

        <div className="cyl-viewport">
          <div ref={tiltRef} className="cyl-tilt">
            <div ref={drumRef} className="cyl-drum">
              {FULL_STACK_SKILLS.map((skill, idx) => {
                const dist = getCircularDist(idx, activeIndex);
                const isFront = idx === activeIndex;
                const opacity = dist === 0 ? 1 : dist === 1 ? 0.45 : dist === 2 ? 0.18 : dist === 3 ? 0.06 : 0;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`cyl-face cyl-v1-face ${isFront ? 'is-front' : ''}`}
                    style={{
                      transform: `rotateX(${-idx * STEP_ANGLE}deg) translateZ(${DRUM_RADIUS}px)`,
                      opacity,
                      '--node-accent': skill.accent,
                    }}
                    onClick={() => jumpTo(idx)}
                    onMouseEnter={() => setCursorLabel?.(skill.name)}
                    onMouseLeave={() => setCursorLabel?.('')}
                  >
                    <span className="cyl-face-inner">
                      <span className="cyl-logo-wrap">
                        <TechBrandLogo id={skill.id} size={isFront ? 54 : 38} />
                      </span>
                      <span className="cyl-name">{skill.name}</span>
                      <span className="cyl-cat">{skill.category}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   UPGRADE 02 — STARK NEGATIVE-INVERSION LEICA VIEWFINDER DRUM
   Headline at top · Off-center faces stay hollow chrome outline while
   the active center band snaps into stark alabaster-white negative inversion
   ========================================================================= */
function CylinderUpgrade02({ setCursorLabel }) {
  const rootRef = useRef(null);
  const drumRef = useRef(null);
  const tiltRef = useRef(null);
  const stRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const last = TOTAL_ITEMS - 1;
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.cyl-stage',
          start: 'top top',
          end: '+=275%',
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(last, Math.max(0, Math.round(self.progress * last)));
            setActiveIndex(idx);
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      tl.to(drumRef.current, { rotationX: last * STEP_ANGLE, duration: 1, ease: 'none' }, 0);

      if (tiltRef.current) {
        const rotY = gsap.quickTo(tiltRef.current, 'rotationY', { duration: 0.55, ease: 'power3.out' });
        const onMove = (e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          rotY(nx * 7);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
      }
      return undefined;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeSkill = FULL_STACK_SKILLS[activeIndex] || FULL_STACK_SKILLS[0];

  const jumpTo = (idx) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (!st || !window.lenis) return;
    const targetY = st.start + (st.end - st.start) * (idx / (TOTAL_ITEMS - 1));
    window.lenis.scrollTo(targetY, { duration: 0.9 });
  };

  return (
    <div ref={rootRef} className="cyl-root cyl-v2">
      <div className="cyl-stage" style={{ '--skill-accent': activeSkill.accent }}>
        <header className="cyl-top-header cyl-top-header--left">
          <h2 className="cyl-headline">
            Languages I <em>Frequently</em> Use
          </h2>
        </header>

        <div className="cyl-viewport">
          <div ref={tiltRef} className="cyl-tilt">
            <div ref={drumRef} className="cyl-drum">
              {FULL_STACK_SKILLS.map((skill, idx) => {
                const dist = getCircularDist(idx, activeIndex);
                const isFront = idx === activeIndex;
                const opacity = dist === 0 ? 1 : dist === 1 ? 0.52 : dist === 2 ? 0.22 : dist === 3 ? 0.08 : 0;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`cyl-face cyl-v2-face ${isFront ? 'is-front' : ''}`}
                    style={{
                      transform: `rotateX(${-idx * STEP_ANGLE}deg) translateZ(${DRUM_RADIUS}px)`,
                      opacity,
                      '--node-accent': skill.accent,
                    }}
                    onClick={() => jumpTo(idx)}
                    onMouseEnter={() => setCursorLabel?.(skill.name)}
                    onMouseLeave={() => setCursorLabel?.('')}
                  >
                    <span className="cyl-v2-bg" aria-hidden="true" />
                    <span className="cyl-face-inner">
                      <span className="cyl-logo-wrap">
                        <TechBrandLogo id={skill.id} size={isFront ? 52 : 36} />
                      </span>
                      <span className="cyl-name cyl-v2-name">{skill.name}</span>
                      <span className="cyl-cat cyl-v2-cat">{skill.category}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   UPGRADE 03 — DUAL-DEPTH WATERMARK & 3D Z-POP CYLINDER (ACTIVE MAIN)
   - Unified About/Project Switzer Bold typography (zero serif/mixed fonts)
   - Scroll-scrubbed metallic chrome shining on top headline & every language
   - Responsive viewport-fitted 3D radius (100% fits 720p..4K screens)
   - Dedicated crisp brand logo per language (all 20 technologies)
   ========================================================================= */
function CylinderUpgrade03({ setCursorLabel }) {
  const rootRef = useRef(null);
  const drumRef = useRef(null);
  const tiltRef = useRef(null);
  const stRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [drumRadius, setDrumRadius] = useState(() =>
    typeof window !== 'undefined'
      ? Math.round(Math.min(280, Math.max(190, window.innerHeight * 0.3)))
      : 260
  );

  useEffect(() => {
    const onResize = () => {
      setDrumRadius(Math.round(Math.min(280, Math.max(190, window.innerHeight * 0.3))));
    };
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const last = TOTAL_ITEMS - 1;

      // Reversible metallic chrome shining on entry into section
      gsap.fromTo(
        '.cyl-v3-headline',
        {
          backgroundPosition: '100% 50%',
          filter: 'brightness(0.76) drop-shadow(0 0 0px rgba(255, 250, 236, 0))',
        },
        {
          backgroundPosition: '0% 50%',
          filter: 'brightness(1.36) drop-shadow(0 0 22px rgba(255, 248, 228, 0.42))',
          ease: 'none',
          scrollTrigger: {
            trigger: '.cyl-stage',
            start: 'top 90%',
            end: 'top 10%',
            scrub: 1.5,
            invalidateOnRefresh: true,
          },
        }
      );

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.cyl-stage',
          start: 'top top',
          end: '+=275%',
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const rawFloat = self.progress * last;
            const idx = Math.min(last, Math.max(0, Math.round(rawFloat)));
            setActiveIndex(idx);

            // Continuous metallic chrome shining sweep across headline & every rolling language
            if (rootRef.current) {
              const frac = rawFloat - Math.floor(rawFloat);
              const langShine = (1 - frac) * 100;
              const headShine = ((1 - self.progress * 3) % 1 + 1) % 1 * 100;
              rootRef.current.style.setProperty('--lang-shine-pos', `${langShine.toFixed(1)}% 50%`);
              rootRef.current.style.setProperty('--head-shine-pos', `${headShine.toFixed(1)}% 50%`);
            }
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      tl.to(drumRef.current, { rotationX: last * STEP_ANGLE, duration: 1, ease: 'none' }, 0)
        .fromTo('.cyl-v3-watermark', { xPercent: 8 }, { xPercent: -8, duration: 1, ease: 'none' }, 0);

      if (tiltRef.current) {
        const rotY = gsap.quickTo(tiltRef.current, 'rotationY', { duration: 0.55, ease: 'power3.out' });
        const rotZ = gsap.quickTo(tiltRef.current, 'rotationZ', { duration: 0.55, ease: 'power3.out' });
        const onMove = (e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          rotY(nx * 7);
          rotZ(ny * 1.4);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
      }
      return undefined;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeSkill = FULL_STACK_SKILLS[activeIndex] || FULL_STACK_SKILLS[0];

  const jumpTo = (idx) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (!st || !window.lenis) return;
    const targetY = st.start + (st.end - st.start) * (idx / (TOTAL_ITEMS - 1));
    window.lenis.scrollTo(targetY, { duration: 0.9 });
  };

  return (
    <div ref={rootRef} className="cyl-root cyl-v3">
      <div className="cyl-stage" style={{ '--skill-accent': activeSkill.accent }}>
        {/* Colossal Live Background Watermark fitted cleanly inside viewport */}
        <div key={activeSkill.id} className="cyl-v3-watermark" aria-hidden="true">
          {activeSkill.name}
        </div>

        <header className="cyl-top-header cyl-v3-header">
          <h2 className="cyl-headline cyl-v3-headline">
            LANGUAGES I FREQUENTLY USE
          </h2>
        </header>

        <div className="cyl-viewport cyl-v3-viewport">
          <div ref={tiltRef} className="cyl-tilt cyl-v3-tilt">
            <div ref={drumRef} className="cyl-drum cyl-v3-drum">
              {FULL_STACK_SKILLS.map((skill, idx) => {
                const dist = getCircularDist(idx, activeIndex);
                const isFront = idx === activeIndex;
                const zBoost = isFront ? 30 : 0;
                const opacity = dist === 0 ? 1 : dist === 1 ? 0.38 : dist === 2 ? 0.14 : dist === 3 ? 0.05 : 0;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`cyl-face cyl-v3-face ${isFront ? 'is-front' : ''}`}
                    style={{
                      transform: `rotateX(${-idx * STEP_ANGLE}deg) translateZ(${drumRadius + zBoost}px)`,
                      opacity,
                      '--node-accent': skill.accent,
                    }}
                    onClick={() => jumpTo(idx)}
                    onMouseEnter={() => setCursorLabel?.(skill.name)}
                    onMouseLeave={() => setCursorLabel?.('')}
                  >
                    <span className="cyl-v3-beam-top" aria-hidden="true" />
                    <span className="cyl-face-inner cyl-v3-face-inner">
                      <span className="cyl-logo-wrap cyl-v3-logo-badge">
                        <TechBrandLogo id={skill.id} size={isFront ? 50 : 34} />
                      </span>
                      <span className="cyl-name cyl-v3-name">{skill.name}</span>
                      <span className="cyl-cat cyl-v3-cat">{skill.category}</span>
                    </span>
                    <span className="cyl-v3-beam-bot" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   UPGRADE 04 — OPTICAL GLASS APERTURE LENS CYLINDER
   Headline at top · Central fixed architectural glass lens bar tracks
   cursor specular sheen while all 20 items roll behind & magnify through it
   ========================================================================= */
function CylinderUpgrade04({ setCursorLabel }) {
  const rootRef = useRef(null);
  const drumRef = useRef(null);
  const lensBarRef = useRef(null);
  const stRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const last = TOTAL_ITEMS - 1;
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.cyl-stage',
          start: 'top top',
          end: '+=275%',
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(last, Math.max(0, Math.round(self.progress * last)));
            setActiveIndex(idx);
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      tl.to(drumRef.current, { rotationX: last * STEP_ANGLE, duration: 1, ease: 'none' }, 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeSkill = FULL_STACK_SKILLS[activeIndex] || FULL_STACK_SKILLS[0];

  const handleStageMove = (e) => {
    if (!lensBarRef.current) return;
    const pct = (e.clientX / window.innerWidth) * 100;
    lensBarRef.current.style.setProperty('--lx', `${pct.toFixed(1)}%`);
  };

  const jumpTo = (idx) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (!st || !window.lenis) return;
    const targetY = st.start + (st.end - st.start) * (idx / (TOTAL_ITEMS - 1));
    window.lenis.scrollTo(targetY, { duration: 0.9 });
  };

  return (
    <div ref={rootRef} className="cyl-root cyl-v4" onMouseMove={handleStageMove}>
      <div className="cyl-stage" style={{ '--skill-accent': activeSkill.accent }}>
        <header className="cyl-top-header">
          <h2 className="cyl-headline">
            Languages I <em>Frequently</em> Use
          </h2>
        </header>

        <div className="cyl-viewport cyl-v4-viewport">
          {/* Fixed Architectural Optical Glass Lens Aperture */}
          <div ref={lensBarRef} className="cyl-v4-lens-bar" aria-hidden="true" />

          <div className="cyl-tilt">
            <div ref={drumRef} className="cyl-drum">
              {FULL_STACK_SKILLS.map((skill, idx) => {
                const dist = getCircularDist(idx, activeIndex);
                const isFront = idx === activeIndex;
                const opacity = dist === 0 ? 1 : dist === 1 ? 0.38 : dist === 2 ? 0.16 : dist === 3 ? 0.05 : 0;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`cyl-face cyl-v4-face ${isFront ? 'is-front' : ''}`}
                    style={{
                      transform: `rotateX(${-idx * STEP_ANGLE}deg) translateZ(${DRUM_RADIUS}px)`,
                      opacity,
                      '--node-accent': skill.accent,
                    }}
                    onClick={() => jumpTo(idx)}
                    onMouseEnter={() => setCursorLabel?.(skill.name)}
                    onMouseLeave={() => setCursorLabel?.('')}
                  >
                    <span className="cyl-face-inner">
                      <span className="cyl-logo-wrap">
                        <TechBrandLogo id={skill.id} size={isFront ? 62 : 34} />
                      </span>
                      <span className="cyl-name cyl-v4-name">{skill.name}</span>
                      <span className="cyl-cat cyl-v4-cat">{skill.category}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   UPGRADE 05 — HYPER-VELOCITY WARP CYLINDER + FLOATING EMBLEM PLATE
   Headline at top · Lenis scroll velocity dynamically warps cylinder
   scale & skew · Hovering any face glides a floating 3D logo badge
   ========================================================================= */
function CylinderUpgrade05({ setCursorLabel }) {
  const rootRef = useRef(null);
  const drumRef = useRef(null);
  const warpRef = useRef(null);
  const badgeRef = useRef(null);
  const stRef = useRef(null);
  const quickXRef = useRef(null);
  const quickYRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredSkill, setHoveredSkill] = useState(null);

  useEffect(() => {
    if (!badgeRef.current) return;
    quickXRef.current = gsap.quickTo(badgeRef.current, 'x', { duration: 0.34, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(badgeRef.current, 'y', { duration: 0.34, ease: 'power3.out' });
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const last = TOTAL_ITEMS - 1;
      const skewTo = warpRef.current
        ? gsap.quickTo(warpRef.current, 'skewX', { duration: 0.48, ease: 'power3.out' })
        : null;
      const scaleTo = warpRef.current
        ? gsap.quickTo(warpRef.current, 'scale', { duration: 0.52, ease: 'power3.out' })
        : null;

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.cyl-stage',
          start: 'top top',
          end: '+=275%',
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(last, Math.max(0, Math.round(self.progress * last)));
            setActiveIndex(idx);
            const rawVel = self.getVelocity();
            const clampedSkew = gsap.utils.clamp(-10, 10, rawVel / 280);
            const speedNorm = Math.min(1, Math.abs(rawVel) / 2600);
            skewTo?.(clampedSkew);
            scaleTo?.(1 - speedNorm * 0.08);
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      tl.to(drumRef.current, { rotationX: last * STEP_ANGLE, duration: 1, ease: 'none' }, 0);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeSkill = FULL_STACK_SKILLS[activeIndex] || FULL_STACK_SKILLS[0];

  const handleStageMove = (e) => {
    if (!rootRef.current || !quickXRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    quickXRef.current(e.clientX - rect.left + 30);
    quickYRef.current(e.clientY - rect.top - 75);
  };

  const jumpTo = (idx) => {
    setActiveIndex(idx);
    const st = stRef.current;
    if (!st || !window.lenis) return;
    const targetY = st.start + (st.end - st.start) * (idx / (TOTAL_ITEMS - 1));
    window.lenis.scrollTo(targetY, { duration: 0.9 });
  };

  return (
    <div ref={rootRef} className="cyl-root cyl-v5" onMouseMove={handleStageMove}>
      {/* Floating Cursor-Tracked Emblem Badge */}
      <div
        ref={badgeRef}
        className={`cyl-v5-badge ${hoveredSkill ? 'is-visible' : ''}`}
        style={{ '--skill-accent': hoveredSkill?.accent || '#ffffff' }}
        aria-hidden="true"
      >
        {hoveredSkill && (
          <>
            <TechBrandLogo id={hoveredSkill.id} size={58} />
            <span className="cyl-v5-badge-name">{hoveredSkill.name}</span>
          </>
        )}
      </div>

      <div className="cyl-stage" style={{ '--skill-accent': activeSkill.accent }}>
        <div className="cyl-v1-spot" aria-hidden="true" />

        <header className="cyl-top-header">
          <h2 className="cyl-headline">
            Languages I <em>Frequently</em> Use
          </h2>
        </header>

        <div className="cyl-viewport">
          <div ref={warpRef} className="cyl-tilt">
            <div ref={drumRef} className="cyl-drum">
              {FULL_STACK_SKILLS.map((skill, idx) => {
                const dist = getCircularDist(idx, activeIndex);
                const isFront = idx === activeIndex;
                const opacity = dist === 0 ? 1 : dist === 1 ? 0.44 : dist === 2 ? 0.18 : dist === 3 ? 0.06 : 0;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`cyl-face cyl-v5-face ${isFront ? 'is-front' : ''}`}
                    style={{
                      transform: `rotateX(${-idx * STEP_ANGLE}deg) translateZ(${DRUM_RADIUS}px)`,
                      opacity,
                      '--node-accent': skill.accent,
                    }}
                    onClick={() => jumpTo(idx)}
                    onMouseEnter={() => {
                      setHoveredSkill(skill);
                      setCursorLabel?.(skill.name);
                    }}
                    onMouseLeave={() => {
                      setHoveredSkill(null);
                      setCursorLabel?.('');
                    }}
                  >
                    <span className="cyl-face-inner">
                      <span className="cyl-logo-wrap">
                        <TechBrandLogo id={skill.id} size={isFront ? 54 : 36} />
                      </span>
                      <span className="cyl-name">{skill.name}</span>
                      <span className="cyl-v5-rule" aria-hidden="true" />
                      <span className="cyl-cat">{skill.category}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SkillsOptions({ optionId = '1', setCursorLabel }) {
  switch (String(optionId)) {
    case '2':
      return <CylinderUpgrade02 setCursorLabel={setCursorLabel} />;
    case '3':
      return <CylinderUpgrade03 setCursorLabel={setCursorLabel} />;
    case '4':
      return <CylinderUpgrade04 setCursorLabel={setCursorLabel} />;
    case '5':
      return <CylinderUpgrade05 setCursorLabel={setCursorLabel} />;
    case '1':
    default:
      return <CylinderUpgrade01 setCursorLabel={setCursorLabel} />;
  }
}
