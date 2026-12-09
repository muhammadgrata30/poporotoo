import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const FULL_NAME = 'MUHAMMAD GRATA HERLI';
const NAME_CHARS = Array.from(FULL_NAME);

// Exact polyline mask strokes traced over /grata-signature-white.png (731 x 517) in natural pen order
const STROKE_PATHS = [
  {
    d: 'M 308 12 L 155 188 L 22 356 L 340 278 L 656 205',
    dur: 0.72,
    ease: 'power1.inOut',
  },
  {
    d: 'M 250 228 L 326 192 L 348 295 L 308 380 L 182 448',
    dur: 0.48,
    ease: 'power2.inOut',
  },
  {
    d: 'M 340 152 L 380 280 L 392 150 L 426 285 L 448 205 L 478 278 L 418 52 L 548 272 L 582 254 L 475 300 L 401 315 L 310 375 L 182 448 L 415 345 L 460 338 L 720 232',
    dur: 0.96,
    ease: 'power1.inOut',
  },
  {
    d: 'M 418 52 L 454 285 L 488 512',
    dur: 0.36,
    ease: 'power3.out',
  },
];

export default function SignatureBridge() {
  const wrapRef = useRef(null);
  const pathRefs = useRef([]);
  const nibRef = useRef(null);
  const dividerRef = useRef(null);
  const nameRef = useRef(null);
  const charRefs = useRef([]);
  const caretWrapRef = useRef(null);
  const glowRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const paths = pathRefs.current.filter(Boolean);
    const chars = charRefs.current.filter(Boolean);
    if (!paths.length || !wrapRef.current) return undefined;

    const showTypedCount = (count) => {
      const clamped = Math.max(0, Math.min(NAME_CHARS.length, count));
      chars.forEach((el, idx) => {
        if (idx < clamped) {
          el.style.display = 'inline-block';
          const isHeadChar = clamped < NAME_CHARS.length && idx === clamped - 1;
          el.style.color = isHeadChar ? '#ffffff' : 'rgba(255, 255, 255, 0.92)';
          el.style.transform = isHeadChar ? 'translateY(-1px) scale(1.04)' : 'translateY(0) scale(1)';
        } else {
          el.style.display = 'none';
        }
      });
    };

    if (prefersReducedMotion) {
      paths.forEach((p) => {
        gsap.set(p, { strokeDasharray: 'none', strokeDashoffset: 0 });
      });
      if (nibRef.current) gsap.set(nibRef.current, { opacity: 0 });
      if (dividerRef.current) gsap.set(dividerRef.current, { scaleX: 1, opacity: 1 });
      if (caretWrapRef.current) gsap.set(caretWrapRef.current, { opacity: 0, display: 'none' });
      showTypedCount(NAME_CHARS.length);
      return undefined;
    }

    const ctx = gsap.context(() => {
      const lengths = paths.map((p) => p.getTotalLength());
      const resetAll = () => {
        paths.forEach((p, idx) => {
          const len = lengths[idx];
          gsap.set(p, { strokeDasharray: len + 4, strokeDashoffset: len + 4 });
        });
        if (nibRef.current) gsap.set(nibRef.current, { opacity: 0, scale: 1 });
        if (glowRef.current) gsap.set(glowRef.current, { scale: 0.72, opacity: 0.12 });
        if (dividerRef.current) gsap.set(dividerRef.current, { scaleX: 0, opacity: 0 });
        if (nameRef.current) gsap.set(nameRef.current, { opacity: 1 });
        if (caretWrapRef.current) gsap.set(caretWrapRef.current, { opacity: 0 });
        showTypedCount(0);
      };

      resetAll();

      const masterTl = gsap.timeline({
        scrollTrigger: {
          trigger: wrapRef.current,
          start: 'top top',
          end: '+=340%',
          pin: true,
          pinSpacing: true,
          scrub: 1.75,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      // Stage 1: Halo blooms as pen touches down
      if (glowRef.current) {
        masterTl.fromTo(
          glowRef.current,
          { scale: 0.72, opacity: 0.12 },
          { scale: 1.04, opacity: 0.92, duration: 1.8, ease: 'power2.out' },
          0
        );
      }

      // Sequential hand-drawn strokes so scrubbed forward & reverse stay deterministic
      let cursorTime = 0.15;
      STROKE_PATHS.forEach((spec, idx) => {
        const pathEl = paths[idx];
        const len = lengths[idx];
        if (!pathEl) return;

        masterTl.to(
          pathEl,
          {
            strokeDashoffset: 0,
            duration: spec.dur,
            ease: spec.ease,
            onUpdate() {
              if (!nibRef.current) return;
              const p = this.progress();
              if (p <= 0 || (p >= 1 && idx < paths.length - 1)) return;
              const currentOffset = parseFloat(gsap.getProperty(pathEl, 'strokeDashoffset')) || 0;
              const drawn = Math.max(0, Math.min(len, len - currentOffset));
              const pt = pathEl.getPointAtLength(drawn);
              gsap.set(nibRef.current, { x: pt.x, y: pt.y });
            },
          },
          cursorTime
        );

        cursorTime += spec.dur;
      });

      const strokesEnd = cursorTime;

      // Pen nib fades smoothly at start/end of strokes
      if (nibRef.current) {
        masterTl
          .fromTo(nibRef.current, { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.14 }, 0.15)
          .to(nibRef.current, { opacity: 0, scale: 0.35, duration: 0.22, ease: 'power2.out' }, strokesEnd);
      }

      // Stage 2: Divider rule draws outward right after the signature is complete
      const dividerStart = strokesEnd + 0.08;
      if (dividerRef.current) {
        masterTl.fromTo(
          dividerRef.current,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.36, ease: 'power2.out' },
          dividerStart
        );
      }

      // Stage 3: Typewriter character-by-character reveal of Muhammad Grata Herli
      const typeStart = dividerStart + 0.22;
      const typeDuration = 1.65;
      const typeState = { count: 0 };

      if (caretWrapRef.current) {
        masterTl.fromTo(
          caretWrapRef.current,
          { opacity: 0 },
          { opacity: 1, duration: 0.12, ease: 'none' },
          typeStart - 0.12
        );
      }

      masterTl.to(
        typeState,
        {
          count: NAME_CHARS.length,
          duration: typeDuration,
          ease: 'none',
          onUpdate: () => {
            showTypedCount(Math.round(typeState.count));
          },
        },
        typeStart
      );

      // Stage 4: Clean hold beat after typing completes, then remain pinned receding softly as #contact blanket curtain sweeps over screen
      const holdStart = typeStart + typeDuration;
      if (caretWrapRef.current) {
        masterTl.to(
          caretWrapRef.current,
          { opacity: 0, duration: 0.28, ease: 'power2.out' },
          holdStart + 0.26
        );
      }
      masterTl.to({}, { duration: 0.55 }, holdStart);

      // Final 100vh of pin (~29.4% of 340vh): stay pinned while Footer (#contact, marginTop: -100vh) pulls up over it!
      const curtainOverlapStart = holdStart + 0.55;
      masterTl.to(
        '.gf-signature-lockup',
        {
          scale: 0.93,
          opacity: 0.24,
          duration: curtainOverlapStart * (100 / 240),
          ease: 'none',
        },
        curtainOverlapStart
      );
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="gf-signature-bridge">
      <div ref={glowRef} className="gf-signature-halo" aria-hidden="true" />
      <div className="gf-signature-lockup">
        <svg
          className="gf-signature-svg"
          viewBox="0 0 731 517"
          role="img"
          aria-label="Muhammad Grata Herli Signature"
        >
          <defs>
            <mask
              id="grataSigDrawMask"
              maskUnits="userSpaceOnUse"
              x="-40"
              y="-40"
              width="811"
              height="597"
            >
              <rect x="-40" y="-40" width="811" height="597" fill="#000000" />
              {STROKE_PATHS.map((spec, idx) => (
                <path
                  key={spec.d}
                  ref={(el) => {
                    pathRefs.current[idx] = el;
                  }}
                  d={spec.d}
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="68"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </mask>
          </defs>

          {/* Subtle parchment silhouette guide */}
          <image
            href="/grata-signature-white.png"
            x="0"
            y="0"
            width="731"
            height="517"
            opacity="0.075"
          />

          {/* Live handwritten masked reveal of the authentic white signature */}
          <image
            href="/grata-signature-white.png"
            x="0"
            y="0"
            width="731"
            height="517"
            mask="url(#grataSigDrawMask)"
          />

          {/* Live glowing pen-nib spark gliding along each stroke as it signs */}
          <g ref={nibRef} className="gf-pen-nib" style={{ opacity: 0 }}>
            <circle r="18" fill="rgba(255, 255, 255, 0.16)" />
            <circle r="8" fill="rgba(255, 255, 255, 0.45)" />
            <circle r="3.5" fill="#ffffff" />
          </g>
        </svg>

        <div className="gf-signature-name-block">
          <div ref={dividerRef} className="gf-signature-divider" aria-hidden="true" />
          <p ref={nameRef} className="gf-signature-name" aria-label={FULL_NAME}>
            <span className="gf-typewriter-track" aria-hidden="true">
              {NAME_CHARS.map((ch, idx) => (
                <span
                  key={`${idx}-${ch}`}
                  ref={(el) => {
                    charRefs.current[idx] = el;
                  }}
                  className={ch === ' ' ? 'gf-type-char gf-type-space' : 'gf-type-char'}
                  style={{ display: 'none' }}
                >
                  {ch === ' ' ? '\u00A0' : ch}
                </span>
              ))}
              <span ref={caretWrapRef} className="gf-type-caret-wrap" style={{ opacity: 0 }}>
                <span className="gf-type-caret" />
              </span>
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}
