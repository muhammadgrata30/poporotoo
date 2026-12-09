import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { certificates } from '../../data/certificates';
import CertificateFrame from './CertificateFrame';
import CertificateModal from './CertificateModal';
import CertificatesOptions from './CertificatesOptions';
import './Certificates.css';

gsap.registerPlugin(ScrollTrigger);

const journeyCerts = certificates.filter((c) => c.featuredInJourney);

function OptionOneJourney({ onInspect, onOpenAll, setCursorLabel }) {
  const sectionRef = useRef(null);
  const stRef = useRef(null);
  const cardRefs = useRef([]);
  const beamRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const total = journeyCerts.length;
    const maxStep = Math.max(1, total - 1);

    const layoutDeck = (pos) => {
      const mobile = window.innerWidth <= 920;
      const stepX = mobile ? 46 : Math.min(window.innerWidth * 0.115, 160);
      const stepY = mobile ? -8 : -14;
      const exitX = mobile ? -window.innerWidth * 0.72 : -Math.min(window.innerWidth * 0.38, 520);

      cardRefs.current.forEach((el, idx) => {
        if (!el) return;
        const rel = idx - pos;

        if (rel < 0) {
          // Active front card advances forward & sweeps left until completely vanished; reverses on scroll-up
          const t = Math.min(1, -rel);
          const eased = 1 - Math.pow(1 - t, 1.85);
          const x = exitX * eased;
          const y = -16 * eased;
          const scale = 1 + 0.14 * eased;
          const rotateY = -14 + 12 * eased;
          const opacity = Math.max(0, 1 - Math.pow(t, 1.2) * 1.15);

          gsap.set(el, {
            x,
            y,
            scale,
            rotationY: rotateY,
            rotationX: 2 * (1 - eased),
            opacity,
            zIndex: 30 + idx,
            pointerEvents: opacity > 0.35 ? 'auto' : 'none',
            force3D: true,
          });
        } else {
          // Stacked cards behind advance smoothly along diagonal perspective queue toward slot 0
          const x = rel * stepX;
          const y = rel * stepY;
          const scale = Math.max(0.56, 1 - rel * 0.135);
          const rotateY = -14 - rel * 2.4;
          const opacity = rel > 3.6 ? 0 : Math.max(0, 1 - rel * 0.22);

          gsap.set(el, {
            x,
            y,
            scale,
            rotationY: rotateY,
            rotationX: 2.5,
            opacity,
            zIndex: Math.round(25 - rel * 4),
            pointerEvents: rel < 0.35 ? 'auto' : 'none',
            force3D: true,
          });
        }
      });
    };

    layoutDeck(0);
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const deckState = { pos: 0 };

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: `+=${maxStep * 95}%`,
          pin: true,
          pinSpacing: true,
          scrub: 1.05,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const nextIdx = Math.min(
              total - 1,
              Math.max(0, Math.round(self.progress * maxStep))
            );
            setActiveIndex(nextIdx);
          },
          onRefresh: () => layoutDeck(deckState.pos),
        },
      });

      stRef.current = tl.scrollTrigger;

      tl.to(
        deckState,
        {
          pos: maxStep,
          duration: 1,
          ease: 'none',
          onUpdate: () => layoutDeck(deckState.pos),
        },
        0
      );

      if (beamRef.current) {
        tl.fromTo(
          beamRef.current,
          { opacity: 0.58, scaleX: 0.92 },
          { opacity: 0.92, scaleX: 1.08, duration: 1, ease: 'none' },
          0
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const jumpToCert = (idx) => {
    const st = stRef.current;
    const maxStep = Math.max(1, journeyCerts.length - 1);
    if (!st) return;
    const progress = idx / maxStep;
    const targetY = st.start + (st.end - st.start) * progress;
    if (window.lenis) {
      window.lenis.scrollTo(targetY, { duration: 1.05 });
    } else {
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    }
  };

  const activeCert = journeyCerts[activeIndex] || journeyCerts[0];

  return (
    <div ref={sectionRef} className="cert-journey-stage">
      {/* Top 2-column Mono Bar matching Image 2 + Portfolio Font System */}
      <header className="cert-topbar">
        <div className="cert-topbar-left">
          <span className="cert-sec-index">(04)</span>
          <span className="cert-sec-label">CERTIFICATES</span>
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

      {/* Main Split Showcase: Left Narrative + Index / Right 3D Advancing Diagonal Stack */}
      <div className="cert-main-grid">
        <div className="cert-left-col">
          <div className="cert-heading-block">
            <h2 className="cert-display-title">
              My Certifications
              <span className="cert-title-line2">Journey.</span>
            </h2>

            <p className="cert-subtitle">
              A collection of achievements
              <br />
              that mark my growth and dedication.
            </p>
          </div>

          <div className="cert-active-readout">
            <span className="cert-readout-tag">
              {activeCert.num} / 0{journeyCerts.length} · {activeCert.category}
            </span>
            <p className="cert-readout-title">{activeCert.title}</p>
            <span className="cert-readout-issuer">
              {activeCert.issuer} — {activeCert.credentialId}
            </span>
          </div>

          <div className="cert-left-footer">
            <nav className="cert-index-rail" aria-label="Certificate index selector">
              {journeyCerts.map((cert, idx) => (
                <button
                  key={cert.id}
                  type="button"
                  className={`cert-index-btn ${activeIndex === idx ? 'is-active' : ''}`}
                  onClick={() => jumpToCert(idx)}
                >
                  {cert.num}
                </button>
              ))}
            </nav>

            <span className="cert-scroll-hint">SCROLL TO ADVANCE DECK ↓</span>
          </div>
        </div>

        <div className="cert-stage-right">
          {/* Diagonal illuminated floor beam matching Image 2 */}
          <div ref={beamRef} className="cert-floor-beam" aria-hidden="true" />

          <div className="cert-deck-perspective">
            {journeyCerts.map((cert, idx) => (
              <div
                key={cert.id}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                className="cert-deck-slot"
                role="button"
                tabIndex={activeIndex === idx ? 0 : -1}
                onClick={() => {
                  setCursorLabel?.('');
                  onInspect(cert);
                }}
                onMouseEnter={() => setCursorLabel?.('INSPECT CERT')}
                onMouseLeave={() => setCursorLabel?.('')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onInspect(cert);
                  }
                }}
                aria-label={`Inspect ${cert.title}`}
              >
                <CertificateFrame cert={cert} variant="monolith" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Certificates({ optionId = '1', onOpenAll, setCursorLabel }) {
  const [inspectCert, setInspectCert] = useState(null);

  return (
    <>
      {optionId === '1' ? (
        <OptionOneJourney
          onInspect={setInspectCert}
          onOpenAll={onOpenAll}
          setCursorLabel={setCursorLabel}
        />
      ) : (
        <CertificatesOptions
          optionId={optionId}
          onInspect={setInspectCert}
          onOpenAll={onOpenAll}
          setCursorLabel={setCursorLabel}
        />
      )}

      <CertificateModal cert={inspectCert} onClose={() => setInspectCert(null)} />
    </>
  );
}
