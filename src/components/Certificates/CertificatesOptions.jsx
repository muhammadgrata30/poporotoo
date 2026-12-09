import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { certificates } from '../../data/certificates';
import CertificateFrame from './CertificateFrame';
import './CertificatesOptions.css';

gsap.registerPlugin(ScrollTrigger);

const journeyCerts = certificates.filter((c) => c.featuredInJourney);

function CertTopbar({ optionLabel, onOpenAll, setCursorLabel }) {
  return (
    <header className="cert-topbar">
      <div className="cert-topbar-left">
        <span className="cert-sec-label">
          {optionLabel ? `CERTIFICATES · ${optionLabel}` : 'CERTIFICATES'}
        </span>
      </div>

      <button
        type="button"
        className="cert-viewall-link"
        onClick={() => {
          setCursorLabel?.('');
          onOpenAll?.();
        }}
        onMouseEnter={() => setCursorLabel?.('VIEW ARCHIVE')}
        onMouseLeave={() => setCursorLabel?.('')}
      >
        <span>VIEW ALL</span>
        <span aria-hidden="true">→</span>
      </button>
    </header>
  );
}

/* ============================================================================
 * OPTION 02 — CYBERNETIC CAROUSEL ARC (3D Cylindrical Helix Turntable + Dial)
 * ============================================================================ */
function OptionTwoArc({ onInspect, onOpenAll, setCursorLabel }) {
  const stageRef = useRef(null);
  const stRef = useRef(null);
  const cardRefs = useRef([]);
  const dialRingRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = journeyCerts.length;
    const maxStep = Math.max(1, total - 1);

    const layoutArc = (pos) => {
      const mobile = window.innerWidth <= 920;
      const radiusX = mobile ? window.innerWidth * 0.65 : Math.min(window.innerWidth * 0.34, 480);

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rel = idx - pos; // 0 is dead center spotlight
        const clamped = Math.max(-1.35, Math.min(2.8, rel));
        const angleRad = clamped * 0.54;
        const x = Math.sin(angleRad) * radiusX;
        const z = (Math.cos(angleRad) - 1) * 260;
        const scale = Math.max(0.58, 1 - Math.abs(clamped) * 0.19);
        const rotateY = -clamped * 24;
        const opacity =
          clamped < 0
            ? Math.max(0, 1 - Math.pow(-clamped, 1.35) * 1.05)
            : Math.max(0, 1 - clamped * 0.3);

        gsap.set(el, {
          x,
          y: Math.abs(clamped) * 12,
          z,
          scale,
          rotationY: rotateY,
          opacity,
          zIndex: Math.round(30 - Math.abs(clamped) * 8),
          pointerEvents: Math.abs(rel) < 0.35 ? 'auto' : 'none',
          force3D: true,
        });
      });

      if (dialRingRef.current) {
        gsap.set(dialRingRef.current, { rotation: (pos / maxStep) * 180 });
      }
    };

    layoutArc(0);
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const state = { pos: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: `+=${maxStep * 95}%`,
          pin: true,
          pinSpacing: true,
          scrub: 1.05,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveIndex(Math.min(total - 1, Math.max(0, Math.round(self.progress * maxStep))));
          },
          onRefresh: () => layoutArc(state.pos),
        },
      });
      stRef.current = tl.scrollTrigger;
      tl.to(state, { pos: maxStep, duration: 1, ease: 'none', onUpdate: () => layoutArc(state.pos) }, 0);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const jumpTo = (idx) => {
    const st = stRef.current;
    if (!st) return;
    const y = st.start + (st.end - st.start) * (idx / Math.max(1, journeyCerts.length - 1));
    if (window.lenis) window.lenis.scrollTo(y, { duration: 1.0 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const activeCert = journeyCerts[activeIndex] || journeyCerts[0];

  return (
    <div ref={stageRef} className="cert-opt-stage cert2-stage">
      <CertTopbar optionLabel="02 ORBITAL ARC" onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />

      <div className="cert-main-grid">
        <div className="cert-left-col">
          <div className="cert2-dial-row">
            <div className="cert2-dial-orb">
              <div ref={dialRingRef} className="cert2-dial-ring" />
              <span>{activeCert.num}</span>
            </div>
            <span className="cert2-dial-meta">{activeCert.category} · VERIFIED</span>
          </div>

          <h2 className="cert-display-title">
            Verified Craft
            <span className="cert-title-line2">In Orbit.</span>
          </h2>

          <p className="cert-subtitle">
            Each credential curves cleanly through spotlight before rotating into the archive.
          </p>

          <div className="cert-active-readout">
            <span className="cert-readout-tag">{activeCert.issuer}</span>
            <p className="cert-readout-title">{activeCert.title}</p>
          </div>

          <nav className="cert-index-rail" aria-label="Arc slide selector">
            {journeyCerts.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                className={`cert-index-btn ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => jumpTo(idx)}
              >
                {c.num}
              </button>
            ))}
          </nav>
        </div>

        <div className="cert2-arc-viewport">
          <div className="cert2-spotlight-floor" aria-hidden="true" />
          <div className="cert2-arc-perspective">
            {journeyCerts.map((cert, idx) => (
              <div
                key={cert.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="cert2-arc-slot"
                role="button"
                tabIndex={activeIndex === idx ? 0 : -1}
                onClick={() => {
                  setCursorLabel?.('');
                  onInspect(cert);
                }}
                onMouseEnter={() => setCursorLabel?.('INSPECT CERT')}
                onMouseLeave={() => setCursorLabel?.('')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onInspect(cert);
                }}
              >
                <CertificateFrame cert={cert} variant="arc" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * OPTION 03 — OPTICAL LOUPE FILMSTRIP (Horizontal Pinned Rail + Center Loupe)
 * ============================================================================ */
function OptionThreeLoupe({ onInspect, onOpenAll, setCursorLabel }) {
  const stageRef = useRef(null);
  const stRef = useRef(null);
  const trackRef = useRef(null);
  const ghostTextRef = useRef(null);
  const cardRefs = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = journeyCerts.length;
    const maxStep = Math.max(1, total - 1);

    const layoutLoupe = (pos) => {
      const mobile = window.innerWidth <= 768;
      const gap = mobile ? Math.min(window.innerWidth * 0.88, 360) : 540;

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const dist = idx - pos;
        const absDist = Math.abs(dist);
        const focus = Math.max(0, 1 - absDist * 0.85);
        const x = dist * gap;
        const scale = 0.84 + focus * 0.22 + (dist < 0 ? Math.min(0.12, -dist * 0.1) : 0);
        const opacity =
          dist < 0
            ? Math.max(0, 1 - Math.pow(-dist, 1.2) * 1.15)
            : Math.max(0.28, 1 - dist * 0.36);

        gsap.set(el, {
          x,
          scale,
          opacity,
          rotationY: dist * -8,
          zIndex: Math.round(25 - absDist * 5),
          pointerEvents: absDist < 0.45 ? 'auto' : 'none',
          force3D: true,
        });
      });

      if (ghostTextRef.current) {
        gsap.set(ghostTextRef.current, { xPercent: -pos * 9 });
      }
    };

    layoutLoupe(0);
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const state = { pos: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: `+=${maxStep * 100}%`,
          pin: true,
          pinSpacing: true,
          scrub: 1.0,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveIndex(Math.min(total - 1, Math.max(0, Math.round(self.progress * maxStep))));
          },
          onRefresh: () => layoutLoupe(state.pos),
        },
      });
      stRef.current = tl.scrollTrigger;
      tl.to(state, { pos: maxStep, duration: 1, ease: 'none', onUpdate: () => layoutLoupe(state.pos) }, 0);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const jumpTo = (idx) => {
    const st = stRef.current;
    if (!st) return;
    const y = st.start + (st.end - st.start) * (idx / Math.max(1, journeyCerts.length - 1));
    if (window.lenis) window.lenis.scrollTo(y, { duration: 1.0 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const activeCert = journeyCerts[activeIndex] || journeyCerts[0];

  return (
    <div ref={stageRef} className="cert-opt-stage cert3-stage">
      <CertTopbar optionLabel="03 OPTICAL LOUPE" onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />

      <div ref={ghostTextRef} className="cert3-ghost-bg" aria-hidden="true">
        CREDENTIALS ARCHIVE · SELECTED HONORS ·
      </div>

      <div className="cert3-center-stage">
        {/* Fixed center optical reticle framing whichever cert advances into center */}
        <div className="cert3-loupe-reticle" aria-hidden="true">
          <span className="cert3-reticle-tag">OPTICAL FOCUS · {activeCert.num}</span>
        </div>

        <div ref={trackRef} className="cert3-film-track">
          {journeyCerts.map((cert, idx) => (
            <div
              key={cert.id}
              ref={(el) => {
                cardRefs.current[idx] = el;
              }}
              className="cert3-film-card"
              role="button"
              tabIndex={activeIndex === idx ? 0 : -1}
              onClick={() => {
                setCursorLabel?.('');
                onInspect(cert);
              }}
              onMouseEnter={() => setCursorLabel?.('INSPECT CERT')}
              onMouseLeave={() => setCursorLabel?.('')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onInspect(cert);
              }}
            >
              <CertificateFrame cert={cert} variant="loupe" />
            </div>
          ))}
        </div>
      </div>

      <footer className="cert3-bottombar">
        <div className="cert3-bottom-meta">
          <span className="cert3-meta-title">{activeCert.title}</span>
          <span className="cert3-meta-sub">
            {activeCert.issuer} · {activeCert.credentialId}
          </span>
        </div>

        <nav className="cert-index-rail" aria-label="Loupe filmstrip index">
          {journeyCerts.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              className={`cert-index-btn ${activeIndex === idx ? 'is-active' : ''}`}
              onClick={() => jumpTo(idx)}
            >
              {c.num}
            </button>
          ))}
        </nav>

        <span className="cert-scroll-hint">FILMSTRIP TRACK · SCROLL ↓</span>
      </footer>
    </div>
  );
}

/* ============================================================================
 * OPTION 04 — ELEVATED VAULT STACK (Odometer Counter + Left-Banking Deck)
 * ============================================================================ */
function OptionFourVault({ onInspect, onOpenAll, setCursorLabel }) {
  const stageRef = useRef(null);
  const cardRefs = useRef([]);
  const odometerRef = useRef(null);
  const haloOuterRef = useRef(null);
  const haloInnerRef = useRef(null);
  const floorGlowRef = useRef(null);
  const progressBarRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = journeyCerts.length;
    const maxStep = Math.max(1, total - 1);

    const layoutVault = (pos) => {
      const mobile = window.innerWidth <= 920;
      const exitX = mobile ? -window.innerWidth * 0.82 : -Math.min(window.innerWidth * 0.48, 660);

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rel = idx - pos;

        if (rel < 0) {
          const t = Math.min(1, -rel);
          const eased = 1 - Math.pow(1 - t, 2);
          gsap.set(el, {
            x: exitX * eased,
            y: -28 * eased,
            rotationZ: -7 * eased,
            rotationX: 5 * (1 - eased),
            scale: 1 + 0.08 * eased,
            opacity: Math.max(0, 1 - Math.pow(t, 1.18) * 1.16),
            zIndex: 40 + idx,
            pointerEvents: t < 0.35 ? 'auto' : 'none',
            force3D: true,
          });
        } else {
          gsap.set(el, {
            x: rel * 28,
            y: -rel * 24,
            rotationZ: rel * 1.7,
            rotationX: 6.5,
            scale: Math.max(0.76, 1 - rel * 0.068),
            opacity: rel > 3.8 ? 0 : Math.max(0.18, 1 - rel * 0.19),
            zIndex: Math.round(30 - rel * 5),
            pointerEvents: rel < 0.35 ? 'auto' : 'none',
            force3D: true,
          });
        }
      });

      if (odometerRef.current) {
        gsap.set(odometerRef.current, { yPercent: -(pos / total) * 100 });
      }
      if (progressBarRef.current) {
        gsap.set(progressBarRef.current, { scaleX: Math.max(0.06, pos / maxStep) });
      }
    };

    layoutVault(0);
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Autonomous slow orbital ambient motion around the vault stack
      if (haloOuterRef.current) {
        gsap.to(haloOuterRef.current, {
          rotation: 360,
          duration: 54,
          repeat: -1,
          ease: 'none',
          force3D: true,
        });
      }
      if (haloInnerRef.current) {
        gsap.to(haloInnerRef.current, {
          rotation: -360,
          duration: 40,
          repeat: -1,
          ease: 'none',
          force3D: true,
        });
      }

      // Pre-pin Lenis-scrubbed entrance into #certificates (top 98% -> top 4%) so transition feels smooth & unhurried
      const entryTl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top 98%',
          end: 'top 4%',
          scrub: 2.15,
          invalidateOnRefresh: true,
        },
      });

      entryTl
        .fromTo(
          '.cert4-left-col',
          { x: -42, opacity: 0.08 },
          { x: 0, opacity: 1, duration: 0.85, ease: 'power2.out' },
          0.04
        )
        .fromTo(
          '.cert4-deck-perspective',
          { y: 64, scale: 0.91, opacity: 0.12 },
          { y: 0, scale: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
          0.06
        )
        .fromTo(
          '.cert4-surround-rings',
          { scale: 0.78, opacity: 0 },
          { scale: 1, opacity: 1, duration: 0.85, ease: 'power2.out' },
          0.08
        )
        .fromTo(
          '.cert-topbar',
          { y: -14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' },
          0.16
        );

      const state = { pos: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: `+=${maxStep * 135}%`,
          pin: true,
          pinSpacing: true,
          scrub: 2.2,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveIndex(Math.min(total - 1, Math.max(0, Math.round(self.progress * maxStep))));
          },
          onRefresh: () => layoutVault(state.pos),
        },
      });
      tl.to(state, { pos: maxStep, duration: 1, ease: 'none', onUpdate: () => layoutVault(state.pos) }, 0);

      if (floorGlowRef.current) {
        tl.fromTo(
          floorGlowRef.current,
          { opacity: 0.65, scale: 0.94 },
          { opacity: 1, scale: 1.08, duration: 1, ease: 'none' },
          0
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const activeCert = journeyCerts[activeIndex] || journeyCerts[0];

  return (
    <div ref={stageRef} className="cert-opt-stage cert4-stage">
      {/* Precision ambient framing crosshairs */}
      <span className="cert4-crosshair cert4-crosshair--tl" aria-hidden="true" />
      <span className="cert4-crosshair cert4-crosshair--br" aria-hidden="true" />

      <CertTopbar onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />

      <div className="cert-main-grid cert4-grid">
        <div className="cert-left-col cert4-left-col">
          <div className="cert4-odometer-row">
            <div className="cert4-odometer-window" aria-hidden="true">
              <div ref={odometerRef} className="cert4-odometer-strip">
                {journeyCerts.map((c) => (
                  <span key={c.id}>{c.num}</span>
                ))}
              </div>
            </div>
            <span className="cert4-odometer-total">/ 0{journeyCerts.length}</span>
          </div>

          <h2 className="cert-display-title cert4-display-title">
            Honors &amp;
            <span className="cert-title-line2">Certifications.</span>
          </h2>

          <div key={activeCert.id} className="cert4-active-detail">
            <div className="cert4-detail-meta">
              <span className="cert4-detail-cat">{activeCert.category}</span>
              <span className="cert4-detail-sep" aria-hidden="true">·</span>
              <span className="cert4-detail-id">{activeCert.credentialId}</span>
            </div>
            <p className="cert4-detail-title">{activeCert.title}</p>
            <span className="cert4-detail-issuer">
              {activeCert.issuer} — {activeCert.dateLabel || activeCert.year}
            </span>
          </div>

          <div className="cert4-progress-wrap">
            <div className="cert4-progress-track">
              <div ref={progressBarRef} className="cert4-progress-fill" />
            </div>
            <span className="cert4-scroll-caption">SCROLL TO ADVANCE · CLICK CARD TO INSPECT</span>
          </div>
        </div>

        <div className="cert4-vault-stage">
          {/* Surrounding counter-rotating orbital halo rings + floor spotlight */}
          <div className="cert4-surround-rings" aria-hidden="true">
            <svg ref={haloOuterRef} className="cert4-halo-svg cert4-halo-outer" viewBox="0 0 800 800" fill="none">
              <circle cx="400" cy="400" r="372" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="5 12" />
              <circle cx="400" cy="400" r="342" stroke="rgba(255,255,255,0.05)" strokeWidth="0.8" />
            </svg>
            <svg ref={haloInnerRef} className="cert4-halo-svg cert4-halo-inner" viewBox="0 0 800 800" fill="none">
              <circle cx="400" cy="400" r="286" stroke="rgba(212,240,25,0.18)" strokeWidth="1" strokeDasharray="72 34" />
            </svg>
            <div ref={floorGlowRef} className="cert4-spotlight-floor" />
          </div>

          <div className="cert4-deck-perspective">
            {journeyCerts.map((cert, idx) => (
              <div
                key={cert.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="cert4-vault-slot"
                role="button"
                tabIndex={activeIndex === idx ? 0 : -1}
                onClick={() => {
                  setCursorLabel?.('');
                  onInspect(cert);
                }}
                onMouseEnter={() => setCursorLabel?.('INSPECT CERT')}
                onMouseLeave={() => setCursorLabel?.('')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onInspect(cert);
                }}
              >
                <CertificateFrame cert={cert} variant="vault" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * OPTION 05 — PRISM MONOLITH STAGE (Volumetric Spotlight Vitrine + Seal)
 * ============================================================================ */
function OptionFivePrism({ onInspect, onOpenAll, setCursorLabel }) {
  const stageRef = useRef(null);
  const stRef = useRef(null);
  const cardRefs = useRef([]);
  const sealRef = useRef(null);
  const barRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = journeyCerts.length;
    const maxStep = Math.max(1, total - 1);

    const layoutPrism = (pos) => {
      const mobile = window.innerWidth <= 920;
      const exitX = mobile ? -window.innerWidth * 0.7 : -Math.min(window.innerWidth * 0.36, 480);

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rel = idx - pos;

        if (rel < 0) {
          const t = Math.min(1, -rel);
          const eased = 1 - Math.pow(1 - t, 1.8);
          gsap.set(el, {
            x: exitX * eased,
            scale: 1 + 0.12 * eased,
            rotationY: -8 + 10 * eased,
            opacity: Math.max(0, 1 - Math.pow(t, 1.25) * 1.15),
            zIndex: 35 + idx,
            pointerEvents: t < 0.3 ? 'auto' : 'none',
            force3D: true,
          });
        } else {
          gsap.set(el, {
            x: rel * (mobile ? 48 : 130),
            y: rel * 10,
            scale: Math.max(0.68, 1 - rel * 0.16),
            rotationY: -8 - rel * 6,
            opacity: rel > 2.4 ? 0 : Math.max(0, 1 - rel * 0.42),
            zIndex: Math.round(30 - rel * 6),
            pointerEvents: rel < 0.35 ? 'auto' : 'none',
            force3D: true,
          });
        }
      });

      if (sealRef.current) gsap.set(sealRef.current, { rotation: pos * 65 });
      if (barRef.current) gsap.set(barRef.current, { scaleX: pos / maxStep });
    };

    layoutPrism(0);
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const state = { pos: 0 };
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: `+=${maxStep * 95}%`,
          pin: true,
          pinSpacing: true,
          scrub: 1.05,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            setActiveIndex(Math.min(total - 1, Math.max(0, Math.round(self.progress * maxStep))));
          },
          onRefresh: () => layoutPrism(state.pos),
        },
      });
      stRef.current = tl.scrollTrigger;
      tl.to(state, { pos: maxStep, duration: 1, ease: 'none', onUpdate: () => layoutPrism(state.pos) }, 0);
    }, stageRef);

    return () => ctx.revert();
  }, []);

  const jumpTo = (idx) => {
    const st = stRef.current;
    if (!st) return;
    const y = st.start + (st.end - st.start) * (idx / Math.max(1, journeyCerts.length - 1));
    if (window.lenis) window.lenis.scrollTo(y, { duration: 1.0 });
    else window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const activeCert = journeyCerts[activeIndex] || journeyCerts[0];

  return (
    <div ref={stageRef} className="cert-opt-stage cert5-stage">
      <div className="cert5-progress-rail" aria-hidden="true">
        <div ref={barRef} className="cert5-progress-fill" />
      </div>

      <CertTopbar optionLabel="05 PRISM VITRINE" onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />

      <div className="cert-main-grid">
        <div className="cert-left-col">
          <div className="cert5-seal-row">
            <svg ref={sealRef} className="cert5-seal-svg" viewBox="0 0 64 64" fill="none">
              <circle cx="32" cy="32" r="28" stroke="rgba(255,255,255,0.4)" strokeWidth="1" strokeDasharray="3 5" />
              <circle cx="32" cy="32" r="18" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
              <line x1="32" y1="2" x2="32" y2="12" stroke="#d4f019" strokeWidth="1.5" />
            </svg>
            <span className="cert-readout-tag">GALLERY VITRINE // {activeCert.num}</span>
          </div>

          <h2 className="cert-display-title">
            Craft
            <span className="cert-title-line2">Certified.</span>
          </h2>

          <p className="cert-subtitle">{activeCert.description}</p>

          <div className="cert-active-readout">
            <span className="cert-readout-tag">{activeCert.issuer} · {activeCert.year}</span>
            <p className="cert-readout-title">{activeCert.title}</p>
          </div>

          <nav className="cert-index-rail" aria-label="Prism slide selector">
            {journeyCerts.map((c, idx) => (
              <button
                key={c.id}
                type="button"
                className={`cert-index-btn ${activeIndex === idx ? 'is-active' : ''}`}
                onClick={() => jumpTo(idx)}
              >
                {c.num}
              </button>
            ))}
          </nav>
        </div>

        <div className="cert5-vitrine-stage">
          <div className="cert5-volumetric-cone" aria-hidden="true" />
          <div className="cert5-vitrine-perspective">
            {journeyCerts.map((cert, idx) => (
              <div
                key={cert.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="cert5-vitrine-slot"
                role="button"
                tabIndex={activeIndex === idx ? 0 : -1}
                onClick={() => {
                  setCursorLabel?.('');
                  onInspect(cert);
                }}
                onMouseEnter={() => setCursorLabel?.('INSPECT CERT')}
                onMouseLeave={() => setCursorLabel?.('')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') onInspect(cert);
                }}
              >
                <CertificateFrame cert={cert} variant="prism" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CertificatesOptions({ optionId, onInspect, onOpenAll, setCursorLabel }) {
  if (optionId === '2') {
    return <OptionTwoArc onInspect={onInspect} onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />;
  }
  if (optionId === '3') {
    return <OptionThreeLoupe onInspect={onInspect} onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />;
  }
  if (optionId === '4') {
    return <OptionFourVault onInspect={onInspect} onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />;
  }
  return <OptionFivePrism onInspect={onInspect} onOpenAll={onOpenAll} setCursorLabel={setCursorLabel} />;
}
