import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FULL_STACK_SKILLS } from './skillsData';
import { TechBrandLogo } from './TechLogos';
import './TechStack.css';

gsap.registerPlugin(ScrollTrigger);

const TOTAL_ITEMS = FULL_STACK_SKILLS.length;
const STEP_ANGLE = 360 / TOTAL_ITEMS;

function getCircularDist(idx, activeIdx) {
  const diff = Math.abs(idx - activeIdx);
  return Math.min(diff, TOTAL_ITEMS - diff);
}

export default function TechStack({ setCursorLabel }) {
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

      gsap.fromTo(
        '.ts-cyl-headline',
        {
          backgroundPosition: '100% 50%',
          filter: 'brightness(0.76) drop-shadow(0 0 0px rgba(255, 250, 236, 0))',
        },
        {
          backgroundPosition: '0% 50%',
          filter: 'brightness(1.36) drop-shadow(0 0 22px rgba(255, 248, 228, 0.42))',
          ease: 'none',
          scrollTrigger: {
            trigger: '.ts-cyl-stage',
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
          trigger: '.ts-cyl-stage',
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

            if (rootRef.current) {
              const frac = rawFloat - Math.floor(rawFloat);
              const langShine = (1 - frac) * 100;
              const headShine = (((1 - self.progress * 3) % 1) + 1) % 1 * 100;
              rootRef.current.style.setProperty('--lang-shine-pos', `${langShine.toFixed(1)}% 50%`);
              rootRef.current.style.setProperty('--head-shine-pos', `${headShine.toFixed(1)}% 50%`);
            }
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      tl.to(drumRef.current, { rotationX: last * STEP_ANGLE, duration: 1, ease: 'none' }, 0)
        .fromTo('.ts-cyl-watermark', { xPercent: 8 }, { xPercent: -8, duration: 1, ease: 'none' }, 0);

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
    <div ref={rootRef} className="ts-cyl-root">
      <div className="ts-cyl-stage" style={{ '--skill-accent': activeSkill.accent }}>
        <div key={activeSkill.id} className="ts-cyl-watermark" aria-hidden="true">
          {activeSkill.name}
        </div>

        <header className="ts-cyl-header">
          <h2 className="ts-cyl-headline">LANGUAGES I FREQUENTLY USE</h2>
        </header>

        <div className="ts-cyl-viewport">
          <div ref={tiltRef} className="ts-cyl-tilt">
            <div ref={drumRef} className="ts-cyl-drum">
              {FULL_STACK_SKILLS.map((skill, idx) => {
                const dist = getCircularDist(idx, activeIndex);
                const isFront = idx === activeIndex;
                const zBoost = isFront ? 30 : 0;
                const opacity = dist === 0 ? 1 : dist === 1 ? 0.38 : dist === 2 ? 0.14 : dist === 3 ? 0.05 : 0;
                return (
                  <button
                    key={skill.id}
                    type="button"
                    className={`ts-cyl-face ${isFront ? 'is-front' : ''}`}
                    style={{
                      transform: `rotateX(${-idx * STEP_ANGLE}deg) translateZ(${drumRadius + zBoost}px)`,
                      opacity,
                      '--node-accent': skill.accent,
                    }}
                    onClick={() => jumpTo(idx)}
                    onMouseEnter={() => setCursorLabel?.(skill.name)}
                    onMouseLeave={() => setCursorLabel?.('')}
                  >
                    <span className="ts-cyl-beam-top" aria-hidden="true" />
                    <span className="ts-cyl-face-inner">
                      <span className="ts-cyl-logo-badge">
                        <TechBrandLogo id={skill.id} size={isFront ? 50 : 34} />
                      </span>
                      <span className="ts-cyl-name">{skill.name}</span>
                      <span className="ts-cyl-cat">{skill.category}</span>
                    </span>
                    <span className="ts-cyl-beam-bot" aria-hidden="true" />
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
