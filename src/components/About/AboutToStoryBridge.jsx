import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutToStoryBridge.css';

gsap.registerPlugin(ScrollTrigger);

/* =========================================================================
   BRIDGE OPTION 01 — KINETIC ZOOM PORTAL
   Pinned 100vh seamless doorway:
   "STEP CLOSER." / "GET TO KNOW GRATA." shines in Switzer Bold chrome,
   scales smoothly toward viewer, then parts horizontally to reveal About 2
   ========================================================================= */
function BridgeOption01({ setCursorLabel }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.abg1-stage',
          start: 'top top',
          end: '+=180%',
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        '.abg1-line-top',
        { yPercent: 60, opacity: 0.15, scale: 0.86, backgroundPosition: '100% 50%' },
        { yPercent: 0, opacity: 1, scale: 1, backgroundPosition: '0% 50%', duration: 0.45, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.abg1-line-bot',
          { yPercent: 75, opacity: 0.12, scale: 0.86, backgroundPosition: '100% 50%' },
          { yPercent: 0, opacity: 1, scale: 1, backgroundPosition: '0% 50%', duration: 0.45, ease: 'power2.out' },
          0.08
        )
        .fromTo(
          '.abg1-axis',
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.35, ease: 'power2.out' },
          0.16
        )
        // Part open smoothly like a doorway into GRATA / HERLI below
        .to(
          '.abg1-line-top',
          { xPercent: -26, scale: 1.18, opacity: 0, duration: 0.42, ease: 'power2.in' },
          0.58
        )
        .to(
          '.abg1-line-bot',
          { xPercent: 26, scale: 1.18, opacity: 0, duration: 0.42, ease: 'power2.in' },
          0.58
        )
        .to(
          '.abg1-axis',
          { scaleX: 1.8, opacity: 0, duration: 0.36, ease: 'power2.in' },
          0.6
        );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="abg-root abg1-root">
      <div
        className="abg1-stage"
        onMouseEnter={() => setCursorLabel?.('SCROLL')}
        onMouseLeave={() => setCursorLabel?.('')}
      >
        <div className="abg1-core">
          <div className="abg-line-mask">
            <h2 className="abg-display abg1-line-top">STEP CLOSER.</h2>
          </div>
          <div className="abg1-axis" aria-hidden="true" />
          <div className="abg-line-mask">
            <h2 className="abg-display abg-display--dim abg1-line-bot">GET TO KNOW GRATA.</h2>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   BRIDGE OPTION 02 — SPLIT-VEIL HORIZON APERTURE
   Two monumental Switzer Bold halves converge from opposite edges, lock
   over a glowing icy-chrome horizon, then open vertically into About 2
   ========================================================================= */
function BridgeOption02({ setCursorLabel }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.abg2-stage',
          start: 'top 88%',
          end: 'bottom 18%',
          scrub: 1.5,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo(
        '.abg2-upper',
        { xPercent: -24, opacity: 0.15, backgroundPosition: '100% 50%' },
        { xPercent: 0, opacity: 1, backgroundPosition: '0% 50%', duration: 0.5, ease: 'power2.out' },
        0
      )
        .fromTo(
          '.abg2-lower',
          { xPercent: 24, opacity: 0.15, backgroundPosition: '100% 50%' },
          { xPercent: 0, opacity: 1, backgroundPosition: '0% 50%', duration: 0.5, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.abg2-beam',
          { scaleX: 0 },
          { scaleX: 1, duration: 0.45, ease: 'power2.out' },
          0.1
        )
        .to('.abg2-upper', { yPercent: -35, opacity: 0.25, duration: 0.4, ease: 'power2.in' }, 0.62)
        .to('.abg2-lower', { yPercent: 35, opacity: 0.25, duration: 0.4, ease: 'power2.in' }, 0.62);
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="abg-root abg2-root">
      <div
        className="abg2-stage"
        onMouseEnter={() => setCursorLabel?.('CLOSER')}
        onMouseLeave={() => setCursorLabel?.('')}
      >
        <div className="abg2-stack">
          <h2 className="abg-display abg2-upper">LOOK CLOSER</h2>
          <div className="abg2-beam" aria-hidden="true">
            <span className="abg2-beam-star" />
          </div>
          <h2 className="abg-display abg-display--outline abg2-lower">BEHIND THE NAME.</h2>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   BRIDGE OPTION 03 — 3D PERSPECTIVE DEPTH TUNNEL
   Pinned 100vh Z-axis corridor where 3 Switzer Bold statements fly from
   deep 3D perspective into blinding chrome focus and past the camera
   ========================================================================= */
const TUNNEL_PHRASES = [
  'BEYOND THE SURFACE.',
  'CLOSER TO THE STORY.',
  'MEET THE REAL GRATA.',
];

function BridgeOption03({ setCursorLabel }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const planes = gsap.utils.toArray('.abg3-plane');
      if (!planes.length) return;

      planes.forEach((el) => {
        gsap.set(el, { z: -620, opacity: 0, scale: 0.72 });
      });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.abg3-stage',
          start: 'top top',
          end: '+=220%',
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      planes.forEach((el, idx) => {
        const start = idx * 0.34;
        tl.to(
          el,
          { z: 0, opacity: 1, scale: 1, duration: 0.24, ease: 'power2.out' },
          start
        ).to(
          el,
          { z: 340, opacity: 0, scale: 1.28, duration: 0.22, ease: 'power2.in' },
          start + 0.24
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="abg-root abg3-root">
      <div
        className="abg3-stage"
        onMouseEnter={() => setCursorLabel?.('DIVE IN')}
        onMouseLeave={() => setCursorLabel?.('')}
      >
        <div className="abg3-corridor">
          {TUNNEL_PHRASES.map((phrase, idx) => (
            <div key={phrase} className="abg3-plane">
              <h2 className={`abg-display abg3-text ${idx === 2 ? 'is-final' : ''}`}>
                {phrase}
              </h2>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   BRIDGE OPTION 04 — LIQUID-FILL INVITATION & CHROME SPOTLIGHT LENS
   Edge-to-edge Switzer Bold hollow typography fills left-to-right with
   luminous liquid white-chrome on scroll + cursor-tracked light lens
   ========================================================================= */
const LIQUID_LINES = ['TAKE A CLOSER', 'LOOK AT WHO', 'GRATA REALLY IS.'];

function BridgeOption04({ setCursorLabel }) {
  const rootRef = useRef(null);
  const lensRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.abg4-fill',
        { clipPath: 'inset(0% 100% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          stagger: 0.26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abg4-stage',
            start: 'top 78%',
            end: 'bottom 36%',
            scrub: 1.5,
            invalidateOnRefresh: true,
          },
        }
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleMove = (e) => {
    if (!lensRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    lensRef.current.style.setProperty('--lx', `${(e.clientX - rect.left).toFixed(1)}px`);
    lensRef.current.style.setProperty('--ly', `${(e.clientY - rect.top).toFixed(1)}px`);
  };

  return (
    <div ref={rootRef} className="abg-root abg4-root">
      <div
        className="abg4-stage"
        onMouseMove={handleMove}
        onMouseEnter={() => setCursorLabel?.('CLOSER')}
        onMouseLeave={() => setCursorLabel?.('')}
      >
        <div ref={lensRef} className="abg4-lens" aria-hidden="true" />
        <div className="abg4-shell">
          {LIQUID_LINES.map((line, idx) => (
            <div key={line} className={`abg4-row ${idx === 1 ? 'is-shift' : ''}`}>
              <span className="abg-display abg4-stroke">{line}</span>
              <span className="abg-display abg4-fill" aria-hidden="true">
                {line}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   BRIDGE OPTION 05 — VELOCITY COUNTER-RIVER & INVERSION BAND
   3 opposing Switzer Bold rivers skew dynamically with Lenis scroll speed;
   center band inverts cleanly on hover leading directly into GRATA / HERLI
   ========================================================================= */
function BridgeOption05({ setCursorLabel }) {
  const rootRef = useRef(null);
  const [centerHover, setCenterHover] = useState(false);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const tracks = gsap.utils.toArray('.abg5-track');
      const skewFns = tracks.map((el) =>
        gsap.quickTo(el, 'skewX', { duration: 0.48, ease: 'power3.out' })
      );

      tracks.forEach((track, idx) => {
        const dir = idx % 2 === 0 ? -1 : 1;
        gsap.fromTo(
          track,
          { xPercent: dir * -12 },
          {
            xPercent: dir * 12,
            ease: 'none',
            scrollTrigger: {
              trigger: '.abg5-stage',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.45,
              onUpdate: (self) => {
                const v = gsap.utils.clamp(-10, 10, self.getVelocity() / 260) * dir;
                skewFns[idx]?.(v);
              },
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="abg-root abg5-root">
      <div className="abg5-stage">
        <div className="abg5-band">
          <div className="abg5-track">
            <span className="abg-display abg-display--outline">CLOSER LOOK</span>
            <span className="abg5-star">✦</span>
            <span className="abg-display abg-display--outline">CLOSER LOOK</span>
            <span className="abg5-star">✦</span>
            <span className="abg-display abg-display--outline">CLOSER LOOK</span>
          </div>
        </div>

        <div
          className={`abg5-band abg5-band--center ${centerHover ? 'is-inverted' : ''}`}
          onMouseEnter={() => {
            setCenterHover(true);
            setCursorLabel?.('MEET GRATA');
          }}
          onMouseLeave={() => {
            setCenterHover(false);
            setCursorLabel?.('');
          }}
        >
          <span className="abg5-invert-bg" aria-hidden="true" />
          <div className="abg5-track abg5-track--center">
            <span className="abg-display abg5-center-word">GET TO KNOW GRATA</span>
            <span className="abg5-star">✦</span>
            <span className="abg-display abg5-center-word">GET TO KNOW GRATA</span>
            <span className="abg5-star">✦</span>
            <span className="abg-display abg5-center-word">GET TO KNOW GRATA</span>
          </div>
        </div>

        <div className="abg5-band">
          <div className="abg5-track">
            <span className="abg-display abg-display--outline">BEHIND THE CRAFT</span>
            <span className="abg5-star">✦</span>
            <span className="abg-display abg-display--outline">BEHIND THE CRAFT</span>
            <span className="abg5-star">✦</span>
            <span className="abg-display abg-display--outline">BEHIND THE CRAFT</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutToStoryBridge({ optionId = '1', setCursorLabel }) {
  switch (String(optionId)) {
    case '2':
      return <BridgeOption02 setCursorLabel={setCursorLabel} />;
    case '3':
      return <BridgeOption03 setCursorLabel={setCursorLabel} />;
    case '4':
      return <BridgeOption04 setCursorLabel={setCursorLabel} />;
    case '5':
      return <BridgeOption05 setCursorLabel={setCursorLabel} />;
    case '1':
    default:
      return <BridgeOption01 setCursorLabel={setCursorLabel} />;
  }
}
