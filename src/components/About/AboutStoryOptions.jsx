import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MONOGRAPH_OBSESSION_LIST } from './aboutStoryData';
import './AboutStoryOptions.css';

gsap.registerPlugin(ScrollTrigger);

/* Reusable Animated 4-Point Chrome Star Cluster (used across all Monograph variants) */
function StarConstellation({ variant = 'default' }) {
  return (
    <div className={`aw2-star-strip aw2-star-strip--${variant}`} aria-hidden="true">
      <div className="aw2-star-constellation">
        <svg className="aw2-star-svg aw2-star-primary" viewBox="0 0 64 64" fill="none">
          <path
            d="M32 2C33.8 20.5 43.5 30.2 62 32C43.5 33.8 33.8 43.5 32 62C30.2 43.5 20.5 33.8 2 32C20.5 30.2 30.2 20.5 32 2Z"
            fill="#FFFFFF"
          />
        </svg>
        <svg className="aw2-star-svg aw2-star-secondary aw2-star-twinkle" viewBox="0 0 40 40" fill="none">
          <path
            d="M20 2C21.2 13.5 26.5 18.8 38 20C26.5 21.2 21.2 26.5 20 38C18.8 26.5 13.5 21.2 2 20C13.5 18.8 18.8 13.5 20 2Z"
            fill="#FFFFFF"
          />
        </svg>
        <svg className="aw2-star-svg aw2-star-micro aw2-star-twinkle" viewBox="0 0 24 24" fill="none">
          <path
            d="M12 1C12.8 8 16 11.2 23 12C16 12.8 12.8 16 12 23C11.2 16 8 12.8 1 12C8 11.2 11.2 8 12 1Z"
            fill="#D4F019"
          />
        </svg>
        <span className="aw2-star-dust aw2-star-twinkle" />
        <span className="aw2-star-dust aw2-star-dust--2 aw2-star-twinkle" />
        {(variant === 'galaxy' || variant === 'shooting') && (
          <svg className="aw2-star-svg aw2-star-extra aw2-star-twinkle" viewBox="0 0 24 24" fill="none">
            <path
              d="M12 1C12.8 8 16 11.2 23 12C16 12.8 12.8 16 12 23C11.2 16 8 12.8 1 12C8 11.2 11.2 8 12 1Z"
              fill="#FFFFFF"
            />
          </svg>
        )}
      </div>
      <span className="aw2-star-trail">
        {variant === 'shooting' && <span className="aw2-shooting-spark" />}
      </span>
    </div>
  );
}

/* Shared Essay Right Bio Copy (User's exact finalized paragraphs) */
function EssayRightBio({ starVariant = 'default' }) {
  return (
    <div className="aw2-essay-right">
      <p className="aw2-essay-p">
        Kenalin, gue Muhammad Grata Herli — Frontend Developer sekaligus UI/UX Designer.
        Ketertarikan gue di dunia visual dan web mulai dari bangku SMK Wikrama, terus makin
        kebentuk pas gue jalanin magang di PT. Daffascript Naga Asia. Dari situ gue banyak belajar
        gimana caranya ngeracik tampilan digital yang nggak cuma cakep secara visual, tapi juga
        nyaman dan asik pas dipakai.
      </p>
      <p className="aw2-essay-p aw2-essay-p--muted">
        Sekarang, lewat studio kecil gue yang namanya Graportico, gue bantu banyak brand sama
        personal buat bikin identitas visual dan website yang bener-bener ngewakilin karakter
        mereka. Buat gue, ngerjain karya digital itu soal ngulik detail — biar hasilnya punya ciri
        khas sendiri dan jauh dari kesan templat pasaran.
      </p>
      <StarConstellation variant={starVariant} />
    </div>
  );
}

/* =========================================================================
   BASELINE ACTIVE VERSION (Clean Horizontal Monograph)
   ========================================================================= */
function MonographBase({ setCursorLabel }) {
  const rootRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const track = rootRef.current.querySelector('.aw2-track');
      if (!track) return;
      const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: '.aw2-pin-stage',
          start: 'top top',
          end: () => `+=${Math.max(2200, getTravel() * 1.15)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: () => -getTravel(), ease: 'none', duration: 1 }, 0)
        .fromTo('.aw2-cover-portrait', { xPercent: -6, scale: 1.12 }, { xPercent: 8, scale: 1.02, ease: 'none', duration: 0.45 }, 0)
        .fromTo('.aw2-star-primary', { rotation: -90, scale: 0.72, opacity: 0.35 }, { rotation: 270, scale: 1.08, opacity: 1, ease: 'none', duration: 0.75 }, 0.15)
        .fromTo('.aw2-star-secondary', { rotation: 120, scale: 0.65, opacity: 0.25 }, { rotation: -210, scale: 1.12, opacity: 0.95, ease: 'none', duration: 0.75 }, 0.18);

      gsap.to('.aw2-star-twinkle', {
        opacity: 0.28,
        scale: 0.76,
        duration: 1.8,
        stagger: { each: 0.45, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeObsession = MONOGRAPH_OBSESSION_LIST[hoveredIdx] || MONOGRAPH_OBSESSION_LIST[0];

  return (
    <div ref={rootRef} className="aw2-root">
      <div className="aw2-pin-stage">
        <div className="aw2-track">
          <div className="aw2-panel aw2-panel--cover">
            <div className="aw2-cover-back-type" aria-hidden="true"><span>GRATA</span></div>
            <div className="aw2-cover-frame">
              <img src="/grata-monograph-portrait.png" alt="Muhammad Grata Herli" className="aw2-cover-portrait" />
            </div>
            <div className="aw2-cover-front-type" aria-hidden="true"><span>HERLI</span></div>
          </div>

          <div className="aw2-panel aw2-panel--essay">
            <div className="aw2-essay-grid">
              <div className="aw2-essay-left">
                <h2 className="aw2-essay-statement">
                  &ldquo;When life is rough, <em>Pray.</em>
                  <br />
                  When life is great. <em>Pray</em>&rdquo;
                </h2>
              </div>
              <EssayRightBio />
            </div>
          </div>

          <div className="aw2-panel aw2-panel--index">
            <div className="aw2-index-layout">
              <div className="aw2-index-words">
                {MONOGRAPH_OBSESSION_LIST.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  const shift = hoveredIdx === idx ? 0 : idx < hoveredIdx ? -10 : 10;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`aw2-index-word-btn ${isHovered ? 'is-active' : ''}`}
                      style={{ transform: `translateY(${shift}px)` }}
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setCursorLabel?.('VIEW');
                      }}
                      onMouseLeave={() => setCursorLabel?.('')}
                      onClick={() => setHoveredIdx(idx)}
                    >
                      <span className="aw2-index-giant">{item.word}</span>
                    </button>
                  );
                })}
              </div>
              <div key={activeObsession.id} className="aw2-index-detail">
                <p className="aw2-index-insight">{activeObsession.insight}</p>
                <img src="/one-of-one-white.png" alt="One of One" className="aw2-one-of-one" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LEVEL-MAX OPTION 01 — VELOCITY WARP & METALLIC CHROME SHINE MONOGRAPH
   - Counter-drifting GRATA / HERLI typography across the portrait
   - Lenis scroll-velocity skewX & depth breath on entire horizontal reel
   - Scroll-scrubbed metallic chrome shining on quote & magnetic index words
   ========================================================================= */
function MonographUpgrade01({ setCursorLabel }) {
  const rootRef = useRef(null);
  const trackRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const track = trackRef.current;
      if (!track) return;
      const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth);
      const skewTo = gsap.quickTo(track, 'skewX', { duration: 0.48, ease: 'power3.out' });

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.aw2-pin-stage',
          start: 'top top',
          end: () => `+=${Math.max(2500, getTravel() * 1.2)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const v = gsap.utils.clamp(-5.5, 5.5, -self.getVelocity() / 460);
            skewTo(v);
            if (rootRef.current) {
              const shine = (1 - ((self.progress * 2.2) % 1)) * 100;
              rootRef.current.style.setProperty('--mono-shine', `${shine.toFixed(1)}% 50%`);
            }
          },
        },
      });

      tl.to(track, { x: () => -getTravel(), ease: 'none', duration: 1 }, 0)
        .fromTo('.aw2-cover-back-type', { xPercent: -14 }, { xPercent: 18, ease: 'none', duration: 0.45 }, 0)
        .fromTo('.aw2-cover-front-type', { xPercent: 14 }, { xPercent: -20, ease: 'none', duration: 0.45 }, 0)
        .fromTo('.aw2-cover-portrait', { scale: 1.16, yPercent: 5 }, { scale: 1, yPercent: -4, ease: 'none', duration: 0.45 }, 0)
        .fromTo('.aw2-star-primary', { rotation: -120, scale: 0.7 }, { rotation: 300, scale: 1.12, ease: 'none', duration: 0.8 }, 0.15)
        .fromTo('.aw2-star-secondary', { rotation: 160 }, { rotation: -240, ease: 'none', duration: 0.8 }, 0.18);

      gsap.to('.aw2-star-twinkle', {
        opacity: 0.25,
        scale: 0.72,
        duration: 1.6,
        stagger: { each: 0.38, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeObsession = MONOGRAPH_OBSESSION_LIST[hoveredIdx] || MONOGRAPH_OBSESSION_LIST[0];

  return (
    <div ref={rootRef} className="aw2-root aw2-u1">
      <div className="aw2-pin-stage">
        <div ref={trackRef} className="aw2-track">
          <div className="aw2-panel aw2-panel--cover">
            <div className="aw2-cover-back-type aw2-u1-chrome-type" aria-hidden="true"><span>GRATA</span></div>
            <div className="aw2-cover-frame">
              <img src="/grata-monograph-portrait.png" alt="Muhammad Grata Herli" className="aw2-cover-portrait" />
            </div>
            <div className="aw2-cover-front-type" aria-hidden="true"><span>HERLI</span></div>
          </div>

          <div className="aw2-panel aw2-panel--essay">
            <div className="aw2-essay-grid">
              <div className="aw2-essay-left">
                <h2 className="aw2-essay-statement aw2-u1-shine-quote">
                  &ldquo;When life is rough, <em>Pray.</em>
                  <br />
                  When life is great. <em>Pray</em>&rdquo;
                </h2>
              </div>
              <EssayRightBio />
            </div>
          </div>

          <div className="aw2-panel aw2-panel--index">
            <div className="aw2-index-layout">
              <div className="aw2-index-words">
                {MONOGRAPH_OBSESSION_LIST.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  const shift = hoveredIdx === idx ? 0 : idx < hoveredIdx ? -14 : 14;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`aw2-index-word-btn aw2-u1-btn ${isHovered ? 'is-active' : 'is-receded'}`}
                      style={{ transform: `translateY(${shift}px)` }}
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setCursorLabel?.(item.word);
                      }}
                      onMouseLeave={() => setCursorLabel?.('')}
                      onClick={() => setHoveredIdx(idx)}
                    >
                      <span className="aw2-index-giant aw2-u1-giant">{item.word}</span>
                    </button>
                  );
                })}
              </div>
              <div key={activeObsession.id} className="aw2-index-detail aw2-u1-detail">
                <p className="aw2-index-insight">{activeObsession.insight}</p>
                <img src="/one-of-one-white.png" alt="One of One" className="aw2-one-of-one" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LEVEL-MAX OPTION 02 — LIQUID MERCURY PORTRAIT & NEGATIVE INVERSION STRIPS
   - Real-time SVG feTurbulence + feDisplacementMap liquid hover on portrait
   - Panel 3 converts 4 pillars into Stark-White Negative Inversion Strips
   ========================================================================= */
function MonographUpgrade02({ setCursorLabel }) {
  const rootRef = useRef(null);
  const turbRef = useRef(null);
  const dispRef = useRef(null);
  const rippleRef = useRef({ scale: 0, freq: 0.012 });
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const track = rootRef.current.querySelector('.aw2-track');
      if (!track) return;
      const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.aw2-pin-stage',
          start: 'top top',
          end: () => `+=${Math.max(2500, getTravel() * 1.2)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: () => -getTravel(), ease: 'none', duration: 1 }, 0)
        .fromTo('.aw2-cover-portrait', { scale: 1.1 }, { scale: 1, ease: 'none', duration: 0.45 }, 0)
        .fromTo('.aw2-essay-left', { yPercent: 12 }, { yPercent: -10, ease: 'none', duration: 0.5 }, 0.2)
        .fromTo('.aw2-essay-right', { yPercent: -8 }, { yPercent: 8, ease: 'none', duration: 0.5 }, 0.2)
        .fromTo('.aw2-star-primary', { rotation: -90 }, { rotation: 270, ease: 'none', duration: 0.75 }, 0.15);

      gsap.to('.aw2-star-twinkle', {
        opacity: 0.25,
        scale: 0.75,
        duration: 1.7,
        stagger: { each: 0.4, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const syncFilter = () => {
    if (dispRef.current) dispRef.current.setAttribute('scale', rippleRef.current.scale.toFixed(1));
    if (turbRef.current) {
      const f = rippleRef.current.freq;
      turbRef.current.setAttribute('baseFrequency', `${f.toFixed(4)} ${(f * 1.4).toFixed(4)}`);
    }
  };

  const handlePortraitMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = Math.abs((e.clientX - rect.left) / rect.width - 0.5);
    const ny = Math.abs((e.clientY - rect.top) / rect.height - 0.5);
    gsap.to(rippleRef.current, {
      scale: 28,
      freq: 0.014 + nx * 0.02 + ny * 0.015,
      duration: 0.4,
      ease: 'power2.out',
      overwrite: 'auto',
      onUpdate: syncFilter,
    });
  };

  const handlePortraitLeave = () => {
    setCursorLabel?.('');
    gsap.to(rippleRef.current, {
      scale: 0,
      freq: 0.012,
      duration: 0.8,
      ease: 'expo.out',
      overwrite: 'auto',
      onUpdate: syncFilter,
    });
  };

  const activeObsession = MONOGRAPH_OBSESSION_LIST[hoveredIdx] || MONOGRAPH_OBSESSION_LIST[0];

  return (
    <div ref={rootRef} className="aw2-root aw2-u2">
      <svg className="aw2-svg-defs" aria-hidden="true">
        <defs>
          <filter id="aw2-mercury-filter" x="-15%" y="-15%" width="130%" height="130%">
            <feTurbulence ref={turbRef} type="fractalNoise" baseFrequency="0.012 0.017" numOctaves="2" seed="9" result="n" />
            <feDisplacementMap ref={dispRef} in="SourceGraphic" in2="n" scale="0" xChannelSelector="R" yChannelSelector="G" />
          </filter>
        </defs>
      </svg>

      <div className="aw2-pin-stage">
        <div className="aw2-track">
          <div className="aw2-panel aw2-panel--cover">
            <div className="aw2-cover-back-type" aria-hidden="true"><span>GRATA</span></div>
            <div
              className="aw2-cover-frame aw2-u2-mercury-frame"
              onMouseEnter={() => setCursorLabel?.('RIPPLE')}
              onMouseMove={handlePortraitMove}
              onMouseLeave={handlePortraitLeave}
            >
              <img
                src="/grata-monograph-portrait.png"
                alt="Muhammad Grata Herli"
                className="aw2-cover-portrait aw2-u2-mercury-img"
              />
            </div>
            <div className="aw2-cover-front-type" aria-hidden="true"><span>HERLI</span></div>
          </div>

          <div className="aw2-panel aw2-panel--essay">
            <div className="aw2-essay-grid">
              <div className="aw2-essay-left">
                <h2 className="aw2-essay-statement">
                  &ldquo;When life is rough, <em>Pray.</em>
                  <br />
                  When life is great. <em>Pray</em>&rdquo;
                </h2>
              </div>
              <EssayRightBio />
            </div>
          </div>

          <div className="aw2-panel aw2-panel--index">
            <div className="aw2-index-layout aw2-u2-index-layout">
              <div className="aw2-u2-strips">
                {MONOGRAPH_OBSESSION_LIST.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`aw2-u2-strip ${isHovered ? 'is-active' : ''}`}
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setCursorLabel?.(item.word);
                      }}
                      onMouseLeave={() => setCursorLabel?.('')}
                      onClick={() => setHoveredIdx(idx)}
                    >
                      <span className="aw2-u2-strip-bg" aria-hidden="true" />
                      <span className="aw2-u2-strip-word">{item.word}</span>
                    </button>
                  );
                })}
              </div>
              <div key={activeObsession.id} className="aw2-index-detail aw2-u2-detail">
                <p className="aw2-index-insight">{activeObsession.insight}</p>
                <img src="/one-of-one-white.png" alt="One of One" className="aw2-one-of-one" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LEVEL-MAX OPTION 03 — 3D HOLOGRAPHIC DIORAMA & LIQUID-FILL QUOTE
   - Panel 1: True 3D layered parallax stage (GRATA -80px, Portrait 0px, HERLI +70px)
     tilting live with pointer (gsap.quickTo)
   - Panel 2: Hollow-to-solid scrubbed liquid-white fill across the quote + galaxy stars
   - Panel 3: Floating cursor-tracked monochrome plate + magnetic push words
   ========================================================================= */
function MonographUpgrade03({ setCursorLabel }) {
  const rootRef = useRef(null);
  const dioramaRef = useRef(null);
  const floatRef = useRef(null);
  const quickXRef = useRef(null);
  const quickYRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [plateVisible, setPlateVisible] = useState(false);

  useEffect(() => {
    if (!floatRef.current) return;
    quickXRef.current = gsap.quickTo(floatRef.current, 'x', { duration: 0.36, ease: 'power3.out' });
    quickYRef.current = gsap.quickTo(floatRef.current, 'y', { duration: 0.36, ease: 'power3.out' });
  }, []);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const track = rootRef.current.querySelector('.aw2-track');
      if (!track) return;
      const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.aw2-pin-stage',
          start: 'top top',
          end: () => `+=${Math.max(2500, getTravel() * 1.2)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: () => -getTravel(), ease: 'none', duration: 1 }, 0)
        .fromTo('.aw2-u3-quote-fill', { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', duration: 0.42 }, 0.22)
        .fromTo('.aw2-star-primary', { rotation: -90 }, { rotation: 315, ease: 'none', duration: 0.8 }, 0.15);

      gsap.to('.aw2-star-twinkle', {
        opacity: 0.2,
        scale: 0.7,
        duration: 1.5,
        stagger: { each: 0.3, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });

      if (dioramaRef.current) {
        const rotX = gsap.quickTo(dioramaRef.current, 'rotationX', { duration: 0.55, ease: 'power3.out' });
        const rotY = gsap.quickTo(dioramaRef.current, 'rotationY', { duration: 0.55, ease: 'power3.out' });
        const onMove = (e) => {
          const nx = (e.clientX / window.innerWidth - 0.5) * 2;
          const ny = (e.clientY / window.innerHeight - 0.5) * 2;
          rotY(nx * 12);
          rotX(-ny * 8);
        };
        window.addEventListener('pointermove', onMove, { passive: true });
        return () => window.removeEventListener('pointermove', onMove);
      }
      return undefined;
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleStageMove = (e) => {
    if (!rootRef.current || !quickXRef.current) return;
    const rect = rootRef.current.getBoundingClientRect();
    quickXRef.current(e.clientX - rect.left + 26);
    quickYRef.current(e.clientY - rect.top - 72);
  };

  const activeObsession = MONOGRAPH_OBSESSION_LIST[hoveredIdx] || MONOGRAPH_OBSESSION_LIST[0];

  return (
    <div ref={rootRef} className="aw2-root aw2-u3" onMouseMove={handleStageMove}>
      <div ref={floatRef} className={`aw2-u3-float-pill ${plateVisible ? 'is-visible' : ''}`} aria-hidden="true">
        <span>{activeObsession.word}</span>
      </div>

      <div className="aw2-pin-stage">
        <div className="aw2-track">
          <div className="aw2-panel aw2-panel--cover aw2-u3-cover">
            <div ref={dioramaRef} className="aw2-u3-diorama">
              <div className="aw2-cover-back-type aw2-u3-back" aria-hidden="true"><span>GRATA</span></div>
              <div className="aw2-cover-frame aw2-u3-mid">
                <img src="/grata-monograph-portrait.png" alt="Muhammad Grata Herli" className="aw2-cover-portrait" />
              </div>
              <div className="aw2-cover-front-type aw2-u3-front" aria-hidden="true"><span>HERLI</span></div>
            </div>
          </div>

          <div className="aw2-panel aw2-panel--essay">
            <div className="aw2-essay-grid">
              <div className="aw2-essay-left">
                <div className="aw2-u3-quote-stack">
                  <h2 className="aw2-essay-statement aw2-u3-quote-stroke">
                    &ldquo;When life is rough, <em>Pray.</em>
                    <br />
                    When life is great. <em>Pray</em>&rdquo;
                  </h2>
                  <h2 className="aw2-essay-statement aw2-u3-quote-fill" aria-hidden="true">
                    &ldquo;When life is rough, <em>Pray.</em>
                    <br />
                    When life is great. <em>Pray</em>&rdquo;
                  </h2>
                </div>
              </div>
              <EssayRightBio starVariant="galaxy" />
            </div>
          </div>

          <div className="aw2-panel aw2-panel--index">
            <div className="aw2-index-layout">
              <div className="aw2-index-words">
                {MONOGRAPH_OBSESSION_LIST.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  const shift = hoveredIdx === idx ? 0 : idx < hoveredIdx ? -12 : 12;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`aw2-index-word-btn ${isHovered ? 'is-active' : ''}`}
                      style={{ transform: `translateY(${shift}px)` }}
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setPlateVisible(true);
                        setCursorLabel?.('');
                      }}
                      onMouseLeave={() => setPlateVisible(false)}
                      onClick={() => setHoveredIdx(idx)}
                    >
                      <span className="aw2-index-giant">{item.word}</span>
                    </button>
                  );
                })}
              </div>
              <div key={activeObsession.id} className="aw2-index-detail">
                <p className="aw2-index-insight">{activeObsession.insight}</p>
                <img src="/one-of-one-white.png" alt="One of One" className="aw2-one-of-one" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LEVEL-MAX OPTION 04 — CINEMA SHUTTER GATE & 3D KINETIC FLIP MONOGRAPH
   - Panel 1: Cinema letterbox shutters part open smoothly as section pins
   - Panel 2: Vertical luminous hairline curtain + shooting star streak
   - Panel 3: 3D rotating-door kinetic hover flip (rotateX) on 4 giant words
   ========================================================================= */
function MonographUpgrade04({ setCursorLabel }) {
  const rootRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const track = rootRef.current.querySelector('.aw2-track');
      if (!track) return;
      const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.aw2-pin-stage',
          start: 'top top',
          end: () => `+=${Math.max(2600, getTravel() * 1.22)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.fromTo('.aw2-u4-shutter-top', { scaleY: 1 }, { scaleY: 0, ease: 'power2.out', duration: 0.16 }, 0)
        .fromTo('.aw2-u4-shutter-bot', { scaleY: 1 }, { scaleY: 0, ease: 'power2.out', duration: 0.16 }, 0)
        .to(track, { x: () => -getTravel(), ease: 'none', duration: 0.9 }, 0.1)
        .fromTo('.aw2-u4-divider', { scaleY: 0 }, { scaleY: 1, ease: 'power2.out', duration: 0.3 }, 0.25)
        .fromTo('.aw2-star-primary', { rotation: -90 }, { rotation: 320, ease: 'none', duration: 0.8 }, 0.18);

      gsap.to('.aw2-star-twinkle', {
        opacity: 0.24,
        scale: 0.74,
        duration: 1.65,
        stagger: { each: 0.35, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const activeObsession = MONOGRAPH_OBSESSION_LIST[hoveredIdx] || MONOGRAPH_OBSESSION_LIST[0];

  return (
    <div ref={rootRef} className="aw2-root aw2-u4">
      <div className="aw2-pin-stage">
        <div className="aw2-u4-shutter aw2-u4-shutter-top" aria-hidden="true" />
        <div className="aw2-u4-shutter aw2-u4-shutter-bot" aria-hidden="true" />

        <div className="aw2-track">
          <div className="aw2-panel aw2-panel--cover">
            <div className="aw2-u4-rim-light" aria-hidden="true" />
            <div className="aw2-cover-back-type" aria-hidden="true"><span>GRATA</span></div>
            <div className="aw2-cover-frame">
              <img src="/grata-monograph-portrait.png" alt="Muhammad Grata Herli" className="aw2-cover-portrait" />
            </div>
            <div className="aw2-cover-front-type" aria-hidden="true"><span>HERLI</span></div>
          </div>

          <div className="aw2-panel aw2-panel--essay">
            <div className="aw2-essay-grid aw2-u4-essay-grid">
              <div className="aw2-essay-left">
                <h2 className="aw2-essay-statement">
                  &ldquo;When life is rough, <em>Pray.</em>
                  <br />
                  When life is great. <em>Pray</em>&rdquo;
                </h2>
              </div>
              <div className="aw2-u4-divider" aria-hidden="true" />
              <EssayRightBio starVariant="shooting" />
            </div>
          </div>

          <div className="aw2-panel aw2-panel--index">
            <div className="aw2-index-layout">
              <div className="aw2-index-words">
                {MONOGRAPH_OBSESSION_LIST.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`aw2-u4-flip-btn ${isHovered ? 'is-active' : ''}`}
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setCursorLabel?.('FLIP');
                      }}
                      onMouseLeave={() => setCursorLabel?.('')}
                      onClick={() => setHoveredIdx(idx)}
                    >
                      <span className="aw2-u4-flip-inner">
                        <span className="aw2-u4-face aw2-u4-face--outline">{item.word}</span>
                        <span className="aw2-u4-face aw2-u4-face--solid" aria-hidden="true">{item.word}</span>
                      </span>
                    </button>
                  );
                })}
              </div>
              <div key={activeObsession.id} className="aw2-index-detail">
                <p className="aw2-index-insight">{activeObsession.insight}</p>
                <img src="/one-of-one-white.png" alt="One of One" className="aw2-one-of-one" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* =========================================================================
   LEVEL-MAX OPTION 05 — CHROME SPOTLIGHT AURA & ELASTIC TRACKING MONOGRAPH
   - Panel 1: Pointer-tracked Chrome Spotlight Aura illuminates portrait & HERLI
   - Panel 2: Reactive hover-bloom star strip + luminous quote echo
   - Panel 3: Elastic letter-tracking expansion on hover + glowing accent beam
   ========================================================================= */
function MonographUpgrade05({ setCursorLabel }) {
  const rootRef = useRef(null);
  const spotRef = useRef(null);
  const [hoveredIdx, setHoveredIdx] = useState(0);

  useLayoutEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return undefined;

    const ctx = gsap.context(() => {
      const track = rootRef.current.querySelector('.aw2-track');
      if (!track) return;
      const getTravel = () => Math.max(0, track.scrollWidth - window.innerWidth);

      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: '.aw2-pin-stage',
          start: 'top top',
          end: () => `+=${Math.max(2500, getTravel() * 1.2)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1.5,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      tl.to(track, { x: () => -getTravel(), ease: 'none', duration: 1 }, 0)
        .fromTo('.aw2-cover-portrait', { scale: 1.14, xPercent: -6 }, { scale: 1, xPercent: 8, ease: 'none', duration: 0.45 }, 0)
        .fromTo('.aw2-star-primary', { rotation: -90 }, { rotation: 360, ease: 'none', duration: 0.8 }, 0.15);

      gsap.to('.aw2-star-twinkle', {
        opacity: 0.22,
        scale: 0.72,
        duration: 1.55,
        stagger: { each: 0.35, repeat: -1, yoyo: true },
        ease: 'sine.inOut',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const handleCoverMove = (e) => {
    if (!spotRef.current) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotRef.current.style.setProperty('--cx', `${x.toFixed(1)}px`);
    spotRef.current.style.setProperty('--cy', `${y.toFixed(1)}px`);
  };

  const activeObsession = MONOGRAPH_OBSESSION_LIST[hoveredIdx] || MONOGRAPH_OBSESSION_LIST[0];

  return (
    <div ref={rootRef} className="aw2-root aw2-u5">
      <div className="aw2-pin-stage">
        <div className="aw2-track">
          <div className="aw2-panel aw2-panel--cover" onMouseMove={handleCoverMove}>
            <div ref={spotRef} className="aw2-u5-spotlight" aria-hidden="true" />
            <div className="aw2-cover-back-type" aria-hidden="true"><span>GRATA</span></div>
            <div className="aw2-cover-frame">
              <img src="/grata-monograph-portrait.png" alt="Muhammad Grata Herli" className="aw2-cover-portrait aw2-u5-portrait" />
            </div>
            <div className="aw2-cover-front-type aw2-u5-front" aria-hidden="true"><span>HERLI</span></div>
          </div>

          <div className="aw2-panel aw2-panel--essay">
            <div className="aw2-essay-grid">
              <div className="aw2-essay-left">
                <h2 className="aw2-essay-statement aw2-u5-quote">
                  &ldquo;When life is rough, <em>Pray.</em>
                  <br />
                  When life is great. <em>Pray</em>&rdquo;
                </h2>
              </div>
              <EssayRightBio starVariant="bloom" />
            </div>
          </div>

          <div className="aw2-panel aw2-panel--index">
            <div className="aw2-index-layout">
              <div className="aw2-index-words">
                {MONOGRAPH_OBSESSION_LIST.map((item, idx) => {
                  const isHovered = hoveredIdx === idx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`aw2-u5-elastic-btn ${isHovered ? 'is-active' : ''}`}
                      onMouseEnter={() => {
                        setHoveredIdx(idx);
                        setCursorLabel?.('EXPAND');
                      }}
                      onMouseLeave={() => setCursorLabel?.('')}
                      onClick={() => setHoveredIdx(idx)}
                    >
                      <span className="aw2-u5-elastic-word">{item.word}</span>
                      <span className="aw2-u5-elastic-beam" aria-hidden="true" />
                    </button>
                  );
                })}
              </div>
              <div key={activeObsession.id} className="aw2-index-detail">
                <p className="aw2-index-insight">{activeObsession.insight}</p>
                <img src="/one-of-one-white.png" alt="One of One" className="aw2-one-of-one" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutStoryOptions({ optionId = 'base', setCursorLabel }) {
  switch (String(optionId)) {
    case '1':
      return <MonographUpgrade01 setCursorLabel={setCursorLabel} />;
    case '2':
      return <MonographUpgrade02 setCursorLabel={setCursorLabel} />;
    case '3':
      return <MonographUpgrade03 setCursorLabel={setCursorLabel} />;
    case '4':
      return <MonographUpgrade04 setCursorLabel={setCursorLabel} />;
    case '5':
      return <MonographUpgrade05 setCursorLabel={setCursorLabel} />;
    case 'base':
    default:
      return <MonographBase setCursorLabel={setCursorLabel} />;
  }
}
