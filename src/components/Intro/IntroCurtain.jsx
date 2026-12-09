import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import IntroChromeCanvas from './IntroChromeCanvas';
import { IntroNewStage } from './IntroNewVariants';
import { NEW_OPTION_IDS, buildNewOptionTimeline } from './introTimelines';
import './IntroCurtain.css';
import './IntroNewVariants.css';

const INTRO_META = {
  '1': {
    code: '01.',
    title: 'Typographic Collapse',
    subtitle: 'Typography splits and reforms into the Grata logo.',
  },
  '2': {
    code: '02.',
    title: 'Grid Displacement',
    subtitle: 'The grid breaks apart, revealing Grata.',
  },
  '3': {
    code: '03.',
    title: 'Cinematic Flow',
    subtitle: 'A smooth flow transitions into the hero section.',
  },
  '4': {
    code: '04.',
    title: 'Chronograph Iris Aperture',
    subtitle: '10-blade optical aperture snaps open into Grata.',
  },
  '5': {
    code: '05.',
    title: 'Autograph Calligrapher',
    subtitle: 'Authentic handwritten signature sparks into Grata.',
  },
  '6': {
    code: '06.',
    title: 'Mercury Constellation',
    subtitle: 'Particle swarm implodes and cleaves open Grata.',
  },
  '7': {
    code: '07.',
    title: 'Monolith Blueprint Fold',
    subtitle: '6-pillar 3D accordion folds open with backlight rays.',
  },
  '8': {
    code: '08.',
    title: 'Prism Horizon Shutter',
    subtitle: 'Split horizon chamber scans molten chrome Grata.',
  },
};

const COLLAPSE_LETTERS = [
  { char: 'G', x: '-31vw', y: '-6vh', scale: 1.15, blur: 6, opacity: 0.48, delay: 0, hasEcho: true },
  { char: 'R', x: '-14vw', y: '8vh', scale: 0.96, blur: 0, opacity: 0.96, delay: 0.08, hasFlare: true },
  { char: 'A', x: '2vw', y: '-11vh', scale: 1.08, blur: 4, opacity: 0.28, delay: 0.14 },
  { char: 'T', x: '17vw', y: '2vh', scale: 1.04, blur: 0, opacity: 0.92, delay: 0.2, hasFlare: true },
  { char: 'A', x: '31vw', y: '14vh', scale: 0.94, blur: 2, opacity: 0.56, delay: 0.26 },
];

const GRID_COLS = 9;
const GRID_ROWS = 5;

function StarFlare({ className = '', style }) {
  return (
    <span className={`ic-star-flare ${className}`} style={style} aria-hidden="true">
      <span className="ic-flare-h" />
      <span className="ic-flare-v" />
      <span className="ic-flare-core" />
    </span>
  );
}

export default function IntroCurtain({
  optionId = '2',
  onHeroHandoff,
  onComplete,
}) {
  const rootRef = useRef(null);
  const handoffLogoRef = useRef(null);
  const taglineRef = useRef(null);
  const progressRatioRef = useRef(0);
  const tlRef = useRef(null);
  const completedRef = useRef(false);

  // Option 1 refs
  const collapseStageRef = useRef(null);
  const letterRefs = useRef([]);
  const centerBurstRef = useRef(null);

  // Option 2 refs
  const gridTileRefs = useRef([]);
  const gridPipeRef = useRef(null);
  const gridPartnerRef = useRef(null);

  // Option 3 refs
  const flowWaveBeamRef = useRef(null);
  const flowFlareRef = useRef(null);
  const flowMaskGroupRef = useRef(null);
  const swarmStateRef = useRef({ collapse: 0, disperse: 0 });

  const [dismissed, setDismissed] = useState(false);

  const gridTiles = useMemo(() => {
    const items = [];
    const cx = (GRID_COLS - 1) / 2;
    const cy = (GRID_ROWS - 1) / 2;

    for (let r = 0; r < GRID_ROWS; r += 1) {
      for (let c = 0; c < GRID_COLS; c += 1) {
        const dx = c - cx;
        const dy = r - cy;
        const dist = Math.hypot(dx, dy);
        // Deterministic organic shatter vectors away from center
        const seed = Math.sin((r + 1) * 19.31 + (c + 1) * 43.17);
        const angle = Math.atan2(dy, dx);
        const rimVariant = (r * GRID_COLS + c) % 4;
        items.push({
          id: `${r}-${c}`,
          r,
          c,
          dist,
          dx: Math.cos(angle) * (60 + dist * 46) + seed * 18,
          dy: Math.sin(angle) * (50 + dist * 40) + Math.cos(seed * 4) * 18,
          rotX: (dy * 8 + seed * 12) * -1,
          rotY: dx * 9 + seed * 10,
          z: 95 + (1 - Math.min(1, dist / 5)) * 120 + seed * 35,
          rimVariant,
          hasGlint: (r === 1 && c === 4) || (r === 2 && c === 3) || (r === 3 && c === 2),
        });
      }
    }
    return items;
  }, []);

  const finishIntro = (skipImmediately = false) => {
    if (completedRef.current) return;
    completedRef.current = true;
    window.lenis?.start?.();
    onHeroHandoff?.();

    if (skipImmediately || !rootRef.current) {
      setDismissed(true);
      onComplete?.();
      return;
    }

    gsap.to(rootRef.current, {
      opacity: 0,
      duration: 0.42,
      ease: 'power2.out',
      onComplete: () => {
        setDismissed(true);
        onComplete?.();
      },
    });
  };

  const flyLogoToHeroHeadline = (tl, atTime) => {
    const logoEl = handoffLogoRef.current;
    if (!logoEl) return;

    tl.to(
      logoEl,
      {
        duration: 1.42,
        ease: 'power2.inOut',
        x: () => {
          const heroTarget = document.querySelector('.hero-headline-logo-img');
          if (!heroTarget) return 0;
          const cur = logoEl.getBoundingClientRect();
          const tgt = heroTarget.getBoundingClientRect();
          // Offset relative to current gsap transforms
          const curX = Number(gsap.getProperty(logoEl, 'x')) || 0;
          return curX + (tgt.left + tgt.width / 2 - (cur.left + cur.width / 2));
        },
        y: () => {
          const heroTarget = document.querySelector('.hero-headline-logo-img');
          if (!heroTarget) return 0;
          const cur = logoEl.getBoundingClientRect();
          const tgt = heroTarget.getBoundingClientRect();
          const curY = Number(gsap.getProperty(logoEl, 'y')) || 0;
          return curY + (tgt.top + tgt.height / 2 - (cur.top + cur.height / 2));
        },
        scale: () => {
          const heroTarget = document.querySelector('.hero-headline-logo-img');
          if (!heroTarget) return 1;
          const baseW = logoEl.offsetWidth || 1;
          const tgt = heroTarget.getBoundingClientRect();
          return tgt.width / baseW;
        },
      },
      atTime
    );
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    window.lenis?.scrollTo?.(0, { immediate: true });
    window.lenis?.stop?.();
    return () => {
      window.lenis?.start?.();
    };
  }, []);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      finishIntro(true);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => finishIntro(false),
      });
      tlRef.current = tl;

      const progState = { val: 0 };
      const totalTimelineProgDuration = optionId === '2' ? 5.15 : 2.65;
      tl.to(
        progState,
        {
          val: 1,
          duration: totalTimelineProgDuration,
          ease: 'power2.inOut',
          onUpdate: () => {
            progressRatioRef.current = progState.val;
          },
        },
        0
      );

      // OPTION 01 — TYPOGRAPHIC COLLAPSE
      if (optionId === '1') {
        const letters = letterRefs.current.filter(Boolean);
        gsap.set(handoffLogoRef.current, { opacity: 0, scale: 0.72, y: 18 });

        letters.forEach((el, idx) => {
          const spec = COLLAPSE_LETTERS[idx];
          gsap.set(el, {
            x: spec.x,
            y: `calc(${spec.y} + ${(idx % 2 === 0 ? -18 : 18)}vh)`,
            scale: spec.scale,
            opacity: 0,
            filter: `blur(${spec.blur + 16}px)`,
          });

          // Kinetic entrance into staggered architecture
          tl.to(
            el,
            {
              y: spec.y,
              opacity: spec.opacity,
              filter: `blur(${spec.blur}px)`,
              duration: 0.92,
              ease: 'power3.out',
            },
            0.08 + spec.delay
          );
        });

        // Subtle Grata preview whisper beneath staggered chrome letters (matches Image 1)
        tl.to(
          handoffLogoRef.current,
          { opacity: 0.95, scale: 0.76, y: 8, duration: 0.7, ease: 'power2.out' },
          0.55
        );

        // Collapse phase: all 5 monumental block letters slam radially inward & dissolve into flash
        const collapseStart = 1.52;
        letters.forEach((el, idx) => {
          tl.to(
            el,
            {
              x: 0,
              y: 0,
              scaleX: 0.22,
              scaleY: 1.18,
              opacity: 0,
              filter: 'blur(24px)',
              duration: 0.62,
              ease: 'power4.in',
            },
            collapseStart + idx * 0.03
          );
        });

        if (centerBurstRef.current) {
          tl.fromTo(
            centerBurstRef.current,
            { scale: 0.2, opacity: 0 },
            { scale: 1.55, opacity: 1, duration: 0.28, ease: 'power2.out' },
            collapseStart + 0.42
          ).to(
            centerBurstRef.current,
            { scale: 2.4, opacity: 0, duration: 0.45, ease: 'power2.out' },
            collapseStart + 0.7
          );
        }

        // Authentic Grata® reforms crisp in center and morphs straight to Hero headline
        tl.to(
          handoffLogoRef.current,
          { opacity: 1, scale: 1.05, y: 0, duration: 0.45, ease: 'expo.out' },
          collapseStart + 0.48
        );

        tl.to(
          '.ic-blueprint-grid',
          { opacity: 0, duration: 0.45, ease: 'power2.out' },
          collapseStart + 0.88
        );

        flyLogoToHeroHeadline(tl, collapseStart + 0.88);
      }

      // OPTION 02 — GRID DISPLACEMENT (Grata® first -> "|" divider -> One of One® slowly emerges from behind to right)
      else if (optionId === '2') {
        const tiles = gridTileRefs.current.filter(Boolean);
        const logoEl = handoffLogoRef.current;
        const pipeEl = gridPipeRef.current;
        const partnerEl = gridPartnerRef.current;

        const grataW = logoEl?.offsetWidth || 320;
        const partnerW = partnerEl?.offsetWidth || 365;
        const gap = Math.min(48, Math.max(18, window.innerWidth * 0.028));
        const totalW = grataW + gap + 2 + gap + partnerW;
        const grataShiftX = -(totalW / 2) + grataW / 2;
        const pipeShiftX = -(totalW / 2) + grataW + gap;
        const partnerShiftX = totalW / 2 - partnerW / 2;

        gsap.set(logoEl, { xPercent: -50, yPercent: -50, x: 0, y: 0, opacity: 0, scale: 0.88 });
        gsap.set(pipeEl, { xPercent: -50, yPercent: -50, x: pipeShiftX, y: 0, scaleY: 0, opacity: 0 });
        gsap.set(partnerEl, {
          xPercent: -50,
          yPercent: -50,
          x: 0,
          y: 0,
          opacity: 0,
          scale: 0.92,
          clipPath: 'inset(0% 100% 0% 0%)',
        });

        // Stage 1: Tiles flicker in along specular scan wave
        tiles.forEach((tile, i) => {
          const meta = gridTiles[i];
          tl.fromTo(
            tile,
            { opacity: 0.35, z: -30 },
            { opacity: 1, z: 0, duration: 0.42, ease: 'power2.out' },
            0.05 + meta.dist * 0.05
          );
        });

        // Stage 2: Radial 3D cubic displacement fractures outward, revealing Grata® ALONE smoothly
        const breakStart = 0.72;
        tiles.forEach((tile, i) => {
          const meta = gridTiles[i];
          const isCenterZone = meta.dist < 2.25;

          tl.to(
            tile,
            {
              x: isCenterZone ? meta.dx * 1.48 : meta.dx * 0.6,
              y: isCenterZone ? meta.dy * 1.48 : meta.dy * 0.6,
              z: meta.z,
              rotateX: meta.rotX,
              rotateY: meta.rotY,
              scale: isCenterZone ? 0.72 : 0.9,
              opacity: isCenterZone ? 0.08 : 0.7,
              duration: 1.28,
              ease: 'power3.inOut',
            },
            breakStart + meta.dist * 0.08
          );
        });

        tl.to(
          logoEl,
          { opacity: 1, scale: 1, duration: 1.12, ease: 'power3.out' },
          breakStart + 0.36
        );

        // Stage 3: Deliberate solo beat -> Grata® eases slowly left -> "|" grows -> One of One® slowly emerges from behind to right!
        const collabStart = 2.75;
        tl.to(
          logoEl,
          { x: grataShiftX, duration: 1.18, ease: 'power2.inOut' },
          collabStart
        )
          .to(
            pipeEl,
            { scaleY: 1, opacity: 1, duration: 0.78, ease: 'expo.out' },
            collabStart + 0.25
          )
          .fromTo(
            partnerEl,
            {
              x: grataShiftX * 0.55,
              opacity: 1,
              scale: 0.92,
              clipPath: 'inset(0% 100% 0% 0%)',
            },
            {
              x: partnerShiftX,
              opacity: 1,
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.58,
              ease: 'power2.out',
            },
            collabStart + 0.36
          );

        // Stage 4: Generous hold on Grata® | One of One®, then slow smooth morph of Grata® into Hero
        const exitStart = 5.35;
        tiles.forEach((tile, i) => {
          const meta = gridTiles[i];
          tl.to(
            tile,
            {
              x: meta.dx * 2.5,
              y: meta.dy * 2.5,
              z: meta.z + 180,
              opacity: 0,
              duration: 0.95,
              ease: 'power2.in',
            },
            exitStart + (5 - meta.dist) * 0.03
          );
        });

        tl.to(
          [
            pipeEl,
            partnerEl,
            '.ic-blueprint-grid',
          ],
          { opacity: 0, duration: 0.72, ease: 'power2.out' },
          exitStart + 0.08
        );

        flyLogoToHeroHeadline(tl, exitStart + 0.16);
      }

      // OPTION 04 - 08 — UPGRADED ARCHITECTURAL CHROME SUITE
      else if (NEW_OPTION_IDS.includes(optionId)) {
        buildNewOptionTimeline({
          tl,
          rootEl: rootRef.current,
          optionId,
          handoffLogoEl: handoffLogoRef.current,
          taglineEl: taglineRef.current,
          swarmStateRef,
          flyLogoToHeroHeadline,
        });
      }

      // OPTION 03 — CINEMATIC FLOW (Default seamless entrance into Hero)
      else {
        gsap.set(flowMaskGroupRef.current, {
          clipPath: 'inset(0% 100% 0% 0%)',
          x: -26,
          opacity: 0.35,
        });
        gsap.set(taglineRef.current, { opacity: 0, y: 10 });
        if (flowWaveBeamRef.current) {
          gsap.set(flowWaveBeamRef.current, { scaleX: 0, opacity: 0.9 });
        }

        // Diagonal light ridge slash ignites the liquid-chrome ribbon
        if (flowWaveBeamRef.current) {
          tl.to(
            flowWaveBeamRef.current,
            { scaleX: 1.05, opacity: 0.85, duration: 1.2, ease: 'expo.out' },
            0.06
          );
        }

        if (flowFlareRef.current) {
          tl.fromTo(
            flowFlareRef.current,
            { left: '26vw', bottom: '4vh', opacity: 0, scale: 0.5 },
            { left: '37vw', bottom: '8vh', opacity: 1, scale: 1.15, duration: 0.95, ease: 'power2.out' },
            0.12
          ).to(
            flowFlareRef.current,
            { left: '61vw', bottom: '56vh', opacity: 0.92, scale: 1.35, duration: 1.35, ease: 'power1.inOut' },
            1.05
          );
        }

        // Grata® + Design. Develop. Innovate. glide cleanly out of dark liquid gradient
        tl.to(
          flowMaskGroupRef.current,
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            x: 0,
            opacity: 1,
            duration: 1.05,
            ease: 'power3.out',
          },
          0.32
        ).to(
          taglineRef.current,
          { opacity: 1, y: 0, duration: 0.78, ease: 'power3.out' },
          0.62
        );

        // Seamless morph into Hero headline + dissolve overlays into HeroLiquidChrome
        const handoffStart = 2.35;
        tl.to(
          [
            taglineRef.current,
            flowWaveBeamRef.current,
            flowFlareRef.current,
            '.ic-flow-sky-arc',
            '.ic-webgl-layer',
          ],
          { opacity: 0, duration: 0.58, ease: 'power2.inOut' },
          handoffStart
        );

        flyLogoToHeroHeadline(tl, handoffStart + 0.05);
      }
    }, rootRef);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [optionId]);

  if (dismissed) return null;

  const meta = INTRO_META[optionId] || INTRO_META['3'];

  return (
    <div
      ref={rootRef}
      className={`ic-root ic-root--opt${optionId}`}
      role="dialog"
      aria-modal="true"
      aria-label={`Portfolio Intro — ${meta.title}`}
    >
      <div className="ic-obsidian-bg" aria-hidden="true" />
      <div className="ic-blueprint-grid" aria-hidden="true" />

      {/* OPTION 01: TYPOGRAPHIC COLLAPSE */}
      {optionId === '1' && (
        <>
          <IntroChromeCanvas variant="collapse" progressRef={progressRatioRef} />
          <div ref={collapseStageRef} className="ic-collapse-stage" aria-hidden="true">
            {COLLAPSE_LETTERS.map((item, idx) => (
              <div
                key={`${item.char}-${idx}`}
                ref={(el) => {
                  letterRefs.current[idx] = el;
                }}
                className="ic-collapse-letter-wrap"
              >
                {item.hasEcho && (
                  <span className="ic-collapse-glyph ic-collapse-glyph--echo">{item.char}</span>
                )}
                <span className="ic-collapse-glyph">{item.char}</span>
                {item.hasFlare && <StarFlare className="ic-flare--glyph" />}
              </div>
            ))}
            <div ref={centerBurstRef} className="ic-collapse-burst" />
          </div>

          <div className="ic-center-lockup ic-center-lockup--collapse">
            <div ref={handoffLogoRef} className="ic-handoff-logo">
              <div className="ic-chrome-logo-mask" role="img" aria-label="Grata®">
                <img
                  src="/grata-logo-white.png"
                  alt="Grata®"
                  className="ic-logo-base-img"
                />
              </div>
            </div>
          </div>
        </>
      )}

      {/* OPTION 02: GRID DISPLACEMENT */}
      {optionId === '2' && (
        <>
          <div className="ic-grid-center-reveal">
            <div className="ic-grid-pair-stage">
              <div
                ref={handoffLogoRef}
                className="ic-handoff-logo ic-handoff-logo--chrome ic-grid-grata-front"
              >
                <div className="ic-chrome-logo-mask" role="img" aria-label="Grata®">
                  <img
                    src="/grata-logo-white.png"
                    alt="Grata®"
                    className="ic-logo-base-img"
                  />
                </div>
                <StarFlare className="ic-flare--logo-tl" />
                <StarFlare className="ic-flare--logo-mid" />
              </div>

              <div ref={gridPipeRef} className="ic-grid-pair-divider" aria-hidden="true" />

              <div ref={gridPartnerRef} className="ic-grid-partner-back">
                <div
                  className="ic-chrome-logo-mask ic-chrome-logo-mask--oneofone"
                  role="img"
                  aria-label="One of One®"
                >
                  <img
                    src="/one-of-one-white.png"
                    alt="One of One®"
                    className="ic-logo-base-img"
                  />
                </div>
              </div>
            </div>
          </div>

          <div className="ic-grid-viewport" aria-hidden="true">
            <div className="ic-grid-matrix">
              {gridTiles.map((tile, idx) => (
                <div
                  key={tile.id}
                  ref={(el) => {
                    gridTileRefs.current[idx] = el;
                  }}
                  className={`ic-grid-tile ic-grid-tile--rim${tile.rimVariant}`}
                >
                  <div className="ic-tile-bevel" />
                  {tile.hasGlint && <StarFlare className="ic-flare--tile" />}
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {/* OPTION 03: CINEMATIC FLOW */}
      {optionId === '3' && (
        <>
          <svg
            className="ic-flow-sky-arc"
            viewBox="0 0 1440 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              d="M 190 320 Q 560 40 940 165"
              fill="none"
              stroke="rgba(255, 255, 255, 0.08)"
              strokeWidth="1"
            />
          </svg>

          <IntroChromeCanvas variant="flow" progressRef={progressRatioRef} />

          <div ref={flowWaveBeamRef} className="ic-flow-diagonal-beam" aria-hidden="true" />
          <div ref={flowFlareRef} className="ic-flow-floating-flare" aria-hidden="true">
            <StarFlare />
          </div>

          <div className="ic-flow-lockup">
            <div ref={flowMaskGroupRef} className="ic-flow-reveal-wrap">
              <div ref={handoffLogoRef} className="ic-handoff-logo ic-handoff-logo--chrome">
                <div className="ic-chrome-logo-mask" role="img" aria-label="Grata®">
                  <img
                    src="/grata-logo-white.png"
                    alt="Grata®"
                    className="ic-logo-base-img"
                  />
                </div>
              </div>
              <p ref={taglineRef} className="ic-tagline ic-tagline--flow">
                Design. Develop. Innovate.
              </p>
            </div>
          </div>
        </>
      )}

      {/* OPTIONS 04 - 08 */}
      {NEW_OPTION_IDS.includes(optionId) && (
        <IntroNewStage
          optionId={optionId}
          handoffLogoRef={handoffLogoRef}
          taglineRef={taglineRef}
          swarmStateRef={swarmStateRef}
        />
      )}
    </div>
  );
}
