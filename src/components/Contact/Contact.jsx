import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

const FOOTER_SOCIALS = [
  { id: 'ig', label: 'Instagram', handle: '@grataherli', href: 'https://instagram.com/grataherli' },
  { id: 'tt', label: 'TikTok', handle: '@grata.builds', href: 'https://tiktok.com/@grata.builds' },
  { id: 'yt', label: 'YouTube', handle: '@GrataAtelier', href: 'https://youtube.com/@GrataAtelier' },
  { id: 'in', label: 'LinkedIn', handle: 'in/muhammad-grata-herli', href: 'https://linkedin.com/in/muhammad-grata-herli' },
];

const FOOTER_DIRECT = {
  email: 'hello@grataherli.studio',
  phone: '+62 812-3456-7890',
  phoneHref: 'tel:+6281234567890',
  location: 'Jakarta Selatan, DKI Jakarta — Indonesia',
};

function useJakartaClock() {
  const [timeStr, setTimeStr] = useState('--:--:--');

  useEffect(() => {
    const update = () => {
      try {
        const fmt = new Intl.DateTimeFormat('en-GB', {
          timeZone: 'Asia/Jakarta',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        });
        setTimeStr(fmt.format(new Date()));
      } catch {
        setTimeStr('00:00:00');
      }
    };
    update();
    const id = setInterval(update, 1000);
    return () => clearInterval(id);
  }, []);

  return timeStr;
}

function scrollToTopSmooth() {
  if (window.lenis) {
    window.lenis.scrollTo(0, { duration: 2.1, easing: (t) => 1 - Math.pow(1 - t, 4) });
  } else {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}

/* ============================================================================
 * Interactive Cutout Head Component (/grata-head-cutout.png)
 * Option 5 features playful continuous pop-up toy rock left/right + spring poke!
 * ============================================================================ */
function GrataHeadWidget({ variant = '5', setCursorLabel }) {
  const boxRef = useRef(null);
  const bobbleRef = useRef(null);
  const headRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || variant !== '5' || !bobbleRef.current) return undefined;

    const ctx = gsap.context(() => {
      // Pivots from chin base like a spring pop-up / bobblehead toy rocking left & right
      gsap.set(bobbleRef.current, {
        transformOrigin: '50% 92%',
        rotation: -6.5,
        y: 3,
      });

      const bobbleTl = gsap.timeline({ repeat: -1, yoyo: true });
      bobbleTl
        .to(bobbleRef.current, {
          rotation: 6.5,
          y: -5,
          scaleY: 1.03,
          duration: 0.72,
          ease: 'sine.inOut',
          force3D: true,
        })
        .to(bobbleRef.current, {
          rotation: -5.5,
          y: 2,
          scaleY: 0.98,
          duration: 0.68,
          ease: 'sine.inOut',
          force3D: true,
        });
    }, boxRef);

    return () => ctx.revert();
  }, [variant]);

  const handlePointerMove = (e) => {
    if (!boxRef.current || !headRef.current) return;
    const rect = boxRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const strength = variant === '4' ? 24 : 14;

    gsap.to(headRef.current, {
      x: nx * strength,
      y: ny * strength,
      rotation: nx * (variant === '5' ? 14 : variant === '4' ? 12 : 7),
      scale: variant === '5' || variant === '4' ? 1.08 : 1.05,
      duration: 0.35,
      ease: 'power3.out',
    });
  };

  const handlePointerLeave = () => {
    if (!headRef.current) return;
    gsap.to(headRef.current, {
      x: 0,
      y: 0,
      rotation: 0,
      scale: 1,
      duration: 0.75,
      ease: 'elastic.out(1.3, 0.38)',
    });
  };

  const triggerSpringBoing = () => {
    if (!headRef.current) return;
    gsap.fromTo(
      headRef.current,
      { rotation: -16, scale: 1.12, y: -10 },
      {
        rotation: 0,
        scale: 1,
        y: 0,
        duration: 0.95,
        ease: 'elastic.out(1.5, 0.28)',
      }
    );
  };

  return (
    <div
      ref={boxRef}
      className={`gf-head-widget gf-head-widget--opt${variant}`}
      onMouseMove={handlePointerMove}
      onClick={triggerSpringBoing}
      onMouseEnter={() => {
        setCursorLabel?.('BOING!');
        if (variant === '5') triggerSpringBoing();
      }}
      onMouseLeave={() => {
        setCursorLabel?.('');
        handlePointerLeave();
      }}
    >
      {variant === '2' && (
        <svg className="gf-orbital-badge" viewBox="0 0 220 220" aria-hidden="true">
          <defs>
            <path
              id="grataHeadOrbitPath"
              d="M 110, 110 m -84, 0 a 84,84 0 1,1 168,0 a 84,84 0 1,1 -168,0"
            />
          </defs>
          <text className="gf-orbital-text">
            <textPath href="#grataHeadOrbitPath">
              MUHAMMAD GRATA HERLI · CREATIVE DEVELOPER · JAKARTA ·
            </textPath>
          </text>
        </svg>
      )}

      {variant === '3' && <div className="gf-swiss-spotlight" aria-hidden="true" />}

      {variant === '5' && (
        <span className="gf-stamp-pill" aria-hidden="true">
          ATONGGG
        </span>
      )}

      <div className="gf-head-aura" aria-hidden="true" />
      <div ref={bobbleRef} className="gf-head-bobble-pivot">
        <img
          ref={headRef}
          src="/grata-head-cutout.png"
          alt="Muhammad Grata Herli"
          className="gf-head-img"
          loading="eager"
          decoding="async"
        />
      </div>
      <span className="gf-head-caption">MUHAMMAD GRATA H.</span>
    </div>
  );
}

/* ============================================================================
 * Main Footer Component (Default Option 05 + Smooth Curtain Rise Reveal)
 * ============================================================================ */
export default function Contact({ optionId = '5', setCursorLabel }) {
  const footerRef = useRef(null);
  const curtainPanelRef = useRef(null);
  const curtainRimRef = useRef(null);
  const shellRef = useRef(null);
  const wordmarkRef = useRef(null);
  const fillWordRef = useRef(null);
  const [copied, setCopied] = useState(false);
  const wibTime = useJakartaClock();

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      // Blanket curtain ascending smoothly over pinned #signature-bridge as user scrolls into #contact
      if (curtainPanelRef.current) {
        gsap.set(curtainPanelRef.current, { '--curtain-top': '0%', y: 0 });

        const curtainTl = gsap.timeline({
          defaults: { force3D: true },
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top bottom',
            end: 'top top',
            scrub: 1.5,
            invalidateOnRefresh: true,
          },
        });

        curtainTl.fromTo(
          shellRef.current,
          { y: 56, opacity: 0.48 },
          { y: 0, opacity: 1, duration: 1, ease: 'power2.out' },
          0
        );

        if (curtainRimRef.current) {
          curtainTl
            .fromTo(curtainRimRef.current, { opacity: 0.95, scaleX: 0.88 }, { opacity: 0.55, scaleX: 1, duration: 0.65 }, 0)
            .to(curtainRimRef.current, { opacity: 0.14, duration: 0.35 }, 0.65);
        }
      }

      if (wordmarkRef.current) {
        gsap.fromTo(
          wordmarkRef.current,
          { yPercent: 12, opacity: 0.45 },
          {
            yPercent: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 78%',
              end: 'bottom bottom',
              scrub: 1.4,
            },
          }
        );
      }

      if (optionId === '2' && fillWordRef.current) {
        gsap.fromTo(
          fillWordRef.current,
          { '--word-fill': '100%' },
          {
            '--word-fill': '0%',
            ease: 'none',
            scrollTrigger: {
              trigger: footerRef.current,
              start: 'top 72%',
              end: 'bottom bottom',
              scrub: 0.9,
            },
          }
        );
      }
    }, footerRef);

    return () => ctx.revert();
  }, [optionId]);

  const copyEmail = () => {
    navigator.clipboard?.writeText(FOOTER_DIRECT.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer ref={footerRef} className={`gf-root gf-root--opt${optionId}`}>
      <div ref={curtainPanelRef} className="gf-curtain-panel">
        <div ref={curtainRimRef} className="gf-curtain-rim" aria-hidden="true" />

        <div ref={shellRef} className="gf-shell">
          {/* TOP HEADER ROW */}
          <div className="gf-top-row">
            <div className="gf-statement">
              <span>SOMETIME YOU WIN,</span>
              <span className="gf-statement-accent">SOMETIMES YOU LEARN.</span>
            </div>

            <div className="gf-top-pills">
              {FOOTER_SOCIALS.slice(0, 3).map((soc) => (
                <a
                  key={soc.id}
                  href={soc.href}
                  target="_blank"
                  rel="noreferrer"
                  className="gf-top-pill"
                  onMouseEnter={() => setCursorLabel?.(soc.label.toUpperCase())}
                  onMouseLeave={() => setCursorLabel?.('')}
                >
                  <span className="gf-pill-tag">{soc.id.toUpperCase()}</span>
                  <span>{soc.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* MIDDLE GRID */}
          <div className="gf-mid-grid">
            <div className="gf-info-columns">
              <div className="gf-col">
                <div className="gf-col-head">
                  <h3 className="gf-col-title">DIRECT CONTACT</h3>
                  <span className="gf-col-badge">JAKARTA</span>
                </div>

                <p className="gf-col-addr">{FOOTER_DIRECT.location}</p>

                <div className="gf-contact-stack">
                  <a
                    href={`mailto:${FOOTER_DIRECT.email}`}
                    className="gf-contact-link"
                    onMouseEnter={() => setCursorLabel?.('SEND EMAIL')}
                    onMouseLeave={() => setCursorLabel?.('')}
                  >
                    <span className="gf-link-kicker">EMAIL</span>
                    <span className="gf-link-val">{FOOTER_DIRECT.email}</span>
                  </a>

                  <a
                    href={FOOTER_DIRECT.phoneHref}
                    className="gf-contact-link"
                    onMouseEnter={() => setCursorLabel?.('CALL / WA')}
                    onMouseLeave={() => setCursorLabel?.('')}
                  >
                    <span className="gf-link-kicker">PHONE</span>
                    <span className="gf-link-val">{FOOTER_DIRECT.phone}</span>
                  </a>

                  <button type="button" onClick={copyEmail} className="gf-copy-chip">
                    {copied ? 'EMAIL COPIED ✓' : 'COPY EMAIL ADDRESS'}
                  </button>
                </div>
              </div>

              <div className="gf-col">
                <div className="gf-col-head">
                  <h3 className="gf-col-title">SOCIALS</h3>
                  <span className="gf-col-badge">CONNECT</span>
                </div>

                <ul className="gf-social-list">
                  {FOOTER_SOCIALS.map((soc) => (
                    <li key={soc.id}>
                      <a
                        href={soc.href}
                        target="_blank"
                        rel="noreferrer"
                        className="gf-social-item"
                        onMouseEnter={() => setCursorLabel?.('OPEN')}
                        onMouseLeave={() => setCursorLabel?.('')}
                      >
                        <span className="gf-social-name">{soc.label}</span>
                        <span className="gf-social-handle">{soc.handle}</span>
                        <span className="gf-social-arrow" aria-hidden="true">
                          ↗
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="gf-right-head">
              <GrataHeadWidget variant={optionId} setCursorLabel={setCursorLabel} />
            </div>
          </div>

          {optionId === '4' && (
            <div className="gf-marquee-band" aria-hidden="true">
              <div className="gf-marquee-track">
                <span>MUHAMMAD GRATA HERLI · CREATIVE DEVELOPER · JAKARTA · FRONTEND &amp; WEBGL · </span>
                <span>MUHAMMAD GRATA HERLI · CREATIVE DEVELOPER · JAKARTA · FRONTEND &amp; WEBGL · </span>
              </div>
            </div>
          )}

          {/* BOTTOM META ROW */}
          <div className="gf-bottom-bar">
            <span className="gf-copyright">
              Copyright © 2026 Muhammad Grata Herli. All rights reserved.
            </span>

            <div className="gf-bottom-utils">
              <span className="gf-clock">
                <span className="gf-clock-dot" aria-hidden="true" />
                Jakarta {wibTime} WIB
              </span>
              <button
                type="button"
                onClick={scrollToTopSmooth}
                className="gf-top-btn"
                aria-label="Scroll back to top"
                onMouseEnter={() => setCursorLabel?.('BACK TO TOP')}
                onMouseLeave={() => setCursorLabel?.('')}
              >
                ↑
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM MONUMENTAL WORDMARK */}
        <div ref={wordmarkRef} className="gf-wordmark-stage" aria-label="GRATA">
          <div className="gf-wordmark-glow" aria-hidden="true" />
          {optionId === '2' ? (
            <div className="gf-wordmark-outline-wrap">
              <span className="gf-wordmark-text gf-wordmark-outline">GRATA</span>
              <span ref={fillWordRef} className="gf-wordmark-text gf-wordmark-fill" aria-hidden="true">
                GRATA
              </span>
            </div>
          ) : (
            <span className="gf-wordmark-text">GRATA</span>
          )}
        </div>
      </div>
    </footer>
  );
}
