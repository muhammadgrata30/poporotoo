import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import CertificateFrame from './CertificateFrame';
import './CertificatesPageVariants.css';

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
 * VIEW ALL OPTION 02 — HERO SPOTLIGHT + STAGGERED PARALLAX MASONRY
 * -------------------------------------------------------------------------- */
function ViewAllOptionTwo({ certs, onInspect, setCursorLabel }) {
  const rootRef = useRef(null);
  const hero = certs[0];
  const rest = certs.slice(1);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.certpv2-reveal', {
        y: 28,
        opacity: 0,
        duration: 0.78,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to('.certpv2-col-offset', {
        y: -36,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top center',
          end: 'bottom bottom',
          scrub: 0.9,
        },
      });
    }, rootRef);

    return () => ctx.revert();
  }, [certs]);

  if (!hero) return null;

  return (
    <div ref={rootRef} className="certpv2-root">
      {/* Top Spotlight Banner */}
      <article
        className="certpv2-hero-card certpv2-reveal"
        role="button"
        tabIndex={0}
        onClick={() => onInspect(hero)}
        onMouseEnter={() => setCursorLabel?.('INSPECT LEAD')}
        onMouseLeave={() => setCursorLabel?.('')}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') onInspect(hero);
        }}
      >
        <div className="certpv2-hero-frame">
          <CertificateFrame cert={hero} variant="arc" />
        </div>
        <div className="certpv2-hero-copy">
          <span className="certpv-badge">FEATURED CREDENTIAL · {hero.num}</span>
          <h2 className="certpv2-hero-title">{hero.title}</h2>
          <p className="certpv2-hero-desc">{hero.description}</p>
          <div className="certpv-tags">
            {hero.skills.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <span className="certpv2-hero-cta">OPEN VERIFICATION SHEET ↗</span>
        </div>
      </article>

      {/* Asymmetric Masonry Grid */}
      <div className="certpv2-masonry">
        {rest.map((cert, i) => (
          <article
            key={cert.id}
            className={`certpv2-tile certpv2-reveal ${i % 2 === 1 ? 'certpv2-col-offset' : ''}`}
            role="button"
            tabIndex={0}
            onClick={() => onInspect(cert)}
            onMouseEnter={() => setCursorLabel?.('VIEW CERT')}
            onMouseLeave={() => setCursorLabel?.('')}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') onInspect(cert);
            }}
          >
            <CertificateFrame cert={cert} variant="arc" compact />
            <div className="certp-card-meta">
              <span className="certp-card-title">{cert.title}</span>
              <span className="certp-card-sub">
                {cert.issuer} · {cert.credentialId}
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * VIEW ALL OPTION 03 — INTERACTIVE INDEX LEDGER + LIVE EXHIBITION FRAME
 * -------------------------------------------------------------------------- */
function ViewAllOptionThree({ certs, onInspect, setCursorLabel }) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const current = certs[selectedIdx] || certs[0];

  if (!current) return null;

  return (
    <div className="certpv3-split">
      <div className="certpv3-ledger" role="list">
        {certs.map((cert, idx) => {
          const active = idx === selectedIdx;
          return (
            <button
              key={cert.id}
              type="button"
              className={`certpv3-row ${active ? 'is-active' : ''}`}
              onMouseEnter={() => {
                setSelectedIdx(idx);
                setCursorLabel?.('INSPECT');
              }}
              onMouseLeave={() => setCursorLabel?.('')}
              onClick={() => onInspect(cert)}
            >
              <span className="certpv3-num">{cert.num}</span>
              <div className="certpv3-row-main">
                <span className="certpv3-row-title">{cert.title}</span>
                <span className="certpv3-row-sub">
                  {cert.issuer} · {cert.category}
                </span>
              </div>
              <span className="certpv3-year">{cert.year}</span>
              <span className="certpv3-arrow" aria-hidden="true">
                ↗
              </span>
            </button>
          );
        })}
      </div>

      <div className="certpv3-preview-sticky">
        <div
          key={current.id}
          className="certpv3-preview-card"
          role="button"
          tabIndex={0}
          onClick={() => onInspect(current)}
          onMouseEnter={() => setCursorLabel?.('OPEN FULL')}
          onMouseLeave={() => setCursorLabel?.('')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onInspect(current);
          }}
        >
          <CertificateFrame cert={current} variant="loupe" />
          <div className="certpv3-preview-caption">
            <p>{current.description}</p>
            <div className="certpv-tags">
              {current.skills.map((s) => (
                <span key={s}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* --------------------------------------------------------------------------
 * VIEW ALL OPTION 04 — OPPOSING DUAL-LANE KINETIC SHOWCASE
 * -------------------------------------------------------------------------- */
function ViewAllOptionFour({ certs, onInspect, setCursorLabel }) {
  const wrapRef = useRef(null);

  const half = Math.ceil(certs.length / 2);
  const lanes = [
    { id: 'a', items: certs.slice(0, half), fromX: '2vw', toX: '-4vw' },
    { id: 'b', items: certs.slice(half), fromX: '-4vw', toX: '2vw' },
  ].filter((lane) => lane.items.length > 0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.certpv4-lane').forEach((el, idx) => {
        gsap.fromTo(
          el,
          { x: idx === 0 ? '1.6vw' : '-1.6vw' },
          {
            x: idx === 0 ? '-1.6vw' : '1.6vw',
            ease: 'none',
            scrollTrigger: {
              trigger: wrapRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.0,
            },
          }
        );
      });
    }, wrapRef);

    return () => ctx.revert();
  }, [certs]);

  return (
    <div ref={wrapRef} className="certpv4-root">
      {lanes.map((lane) => (
        <div key={lane.id} className={`certpv4-lane certpv4-lane--${lane.id}`}>
          {lane.items.map((cert) => (
            <article
              key={cert.id}
              className="certpv4-card"
              role="button"
              tabIndex={0}
              onClick={() => onInspect(cert)}
              onMouseEnter={() => setCursorLabel?.('INSPECT CERT')}
              onMouseLeave={() => setCursorLabel?.('')}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') onInspect(cert);
              }}
            >
              <CertificateFrame cert={cert} variant="vault" compact />
              <div className="certp-card-meta">
                <span className="certp-card-title">{cert.title}</span>
                <span className="certp-card-sub">
                  {cert.issuer} · {cert.year}
                </span>
              </div>
            </article>
          ))}
        </div>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------------------
 * VIEW ALL OPTION 05 — ARCHITECTURAL BENTO VITRINE VAULT
 * -------------------------------------------------------------------------- */
function ViewAllOptionFive({ certs, onInspect, setCursorLabel }) {
  const bentoRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.from('.certpv5-tile', {
        y: 30,
        opacity: 0,
        scale: 0.97,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });
    }, bentoRef);

    return () => ctx.revert();
  }, [certs]);

  return (
    <div ref={bentoRef} className="certpv5-bento">
      {certs.map((cert, idx) => (
        <article
          key={cert.id}
          className={`certpv5-tile ${idx === 0 ? 'certpv5-tile--wide' : ''}`}
          role="button"
          tabIndex={0}
          onClick={() => onInspect(cert)}
          onMouseEnter={() => setCursorLabel?.('VIEW VITRINE')}
          onMouseLeave={() => setCursorLabel?.('')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') onInspect(cert);
          }}
        >
          <div className="certpv5-frame-box">
            <CertificateFrame cert={cert} variant="prism" compact={idx !== 0} />
          </div>

          <div className="certpv5-meta">
            <span className="certpv-badge">
              {cert.num} // {cert.category}
            </span>
            <h3 className="certpv5-title">{cert.title}</h3>
            {idx === 0 && <p className="certpv5-desc">{cert.description}</p>}
            <span className="certp-card-sub">
              {cert.issuer} · {cert.credentialId}
            </span>
          </div>
        </article>
      ))}
    </div>
  );
}

export default function CertificatesPageVariants({ optionId, certs, onInspect, setCursorLabel }) {
  if (optionId === '2') {
    return <ViewAllOptionTwo certs={certs} onInspect={onInspect} setCursorLabel={setCursorLabel} />;
  }
  if (optionId === '3') {
    return <ViewAllOptionThree certs={certs} onInspect={onInspect} setCursorLabel={setCursorLabel} />;
  }
  if (optionId === '4') {
    return <ViewAllOptionFour certs={certs} onInspect={onInspect} setCursorLabel={setCursorLabel} />;
  }
  return <ViewAllOptionFive certs={certs} onInspect={onInspect} setCursorLabel={setCursorLabel} />;
}
