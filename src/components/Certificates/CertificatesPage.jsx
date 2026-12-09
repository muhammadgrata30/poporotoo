import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { certificates } from '../../data/certificates';
import CertificateFrame from './CertificateFrame';
import CertificateModal from './CertificateModal';
import CertificatesPageVariants from './CertificatesPageVariants';
import './CertificatesPage.css';

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES = ['ALL', 'WEB & TECH', 'CREATIVE MEDIA', 'SEMINAR & K3'];

export default function CertificatesPage({ optionId = '3', onBack, setCursorLabel }) {
  const pageRef = useRef(null);
  const gridRef = useRef(null);

  const [activeCategory, setActiveCategory] = useState('ALL');
  const [inspectCert, setInspectCert] = useState(null);

  const visibleCerts = useMemo(() => {
    if (activeCategory === 'ALL') return certificates;
    return certificates.filter((c) => c.category === activeCategory);
  }, [activeCategory]);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.certp-stagger-in', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (optionId === '1') {
        gsap.fromTo(
          '.certp-grid-card',
          { y: 34, opacity: 0, scale: 0.96 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: {
              trigger: gridRef.current,
              start: 'top 88%',
            },
          }
        );
      }
    }, pageRef);

    return () => ctx.revert();
  }, [activeCategory, optionId]);

  const scrollToGrid = () => {
    const el = gridRef.current;
    if (!el) return;
    if (window.lenis) {
      window.lenis.scrollTo(el, { offset: -40, duration: 1.0 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div ref={pageRef} className="certp-root">
      {/* Top 2-column Exhibition Header matching Photo 1 & Site Navigation */}
      <header className="certp-topbar">
        <div className="certp-topbar-left">
          <span className="certp-mono-dim">(04)</span>
          <span className="certp-mono-bright">CERTIFICATES ARCHIVE</span>
        </div>

        <button
          type="button"
          className="certp-back-btn"
          onClick={() => {
            setCursorLabel?.('');
            onBack?.();
          }}
          onMouseEnter={() => setCursorLabel?.('RETURN HOME')}
          onMouseLeave={() => setCursorLabel?.('')}
        >
          <span aria-hidden="true">←</span>
          <span>BACK TO PORTFOLIO</span>
        </button>
      </header>

      {optionId === '1' ? (
        /* Option 01: Side-by-Side Editorial + 3x2 Framed Gallery Grid */
        <div className="certp-showcase-shell">
          <aside className="certp-left-col">
            <div className="certp-title-wrap certp-stagger-in">
              <h1 className="certp-display-title">
                Credentials
                <span className="certp-title-line2">That Matter.</span>
              </h1>

              <p className="certp-subtitle">
                Selected certifications that reflect
                <br />
                my expertise and commitment.
              </p>
            </div>

            <div className="certp-filters certp-stagger-in" role="tablist" aria-label="Filter certificates">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`certp-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="certp-left-actions certp-stagger-in">
              <button
                type="button"
                className="certp-explore-cta"
                onClick={scrollToGrid}
                onMouseEnter={() => setCursorLabel?.('EXPLORE ALL')}
                onMouseLeave={() => setCursorLabel?.('')}
              >
                <span>EXPLORE CERTIFICATES</span>
                <span aria-hidden="true">→</span>
              </button>

              <span className="certp-crosshair" aria-hidden="true" />
            </div>
          </aside>

          <section ref={gridRef} className="certp-grid" aria-label="Full Certificates Collection">
            {visibleCerts.map((cert) => (
              <article
                key={cert.id}
                className="certp-grid-card"
                role="button"
                tabIndex={0}
                onClick={() => {
                  setCursorLabel?.('');
                  setInspectCert(cert);
                }}
                onMouseEnter={() => setCursorLabel?.('VIEW CERT')}
                onMouseLeave={() => setCursorLabel?.('')}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setInspectCert(cert);
                  }
                }}
                aria-label={`Inspect ${cert.title}`}
              >
                <CertificateFrame cert={cert} variant="monolith" compact />

                <div className="certp-card-meta">
                  <span className="certp-card-title">{cert.title}</span>
                  <span className="certp-card-sub">
                    {cert.issuer} · {cert.credentialId}
                  </span>
                </div>
              </article>
            ))}
          </section>
        </div>
      ) : (
        /* Options 02 – 05: Shared Header Banner + Dedicated Variant Showcase */
        <div className="certp-variant-container">
          <div className="certp-variant-hero certp-stagger-in">
            <div>
              <h1 className="certp-display-title">
                Credentials <span className="certp-title-line2">That Matter.</span>
              </h1>
              <p className="certp-subtitle">
                Selected certifications that reflect my expertise and commitment.
              </p>
            </div>

            <div className="certp-filters" role="tablist" aria-label="Filter certificates">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat}
                  className={`certp-filter-pill ${activeCategory === cat ? 'is-active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <section ref={gridRef} aria-label="Full Certificates Collection">
            <CertificatesPageVariants
              optionId={optionId}
              certs={visibleCerts}
              onInspect={(cert) => {
                setCursorLabel?.('');
                setInspectCert(cert);
              }}
              setCursorLabel={setCursorLabel}
            />
          </section>
        </div>
      )}

      <CertificateModal cert={inspectCert} onClose={() => setInspectCert(null)} />
    </div>
  );
}
