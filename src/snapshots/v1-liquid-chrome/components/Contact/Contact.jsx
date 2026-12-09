import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { founderProfile, socialLinks } from '../../data/projects';
import './Contact.css';

gsap.registerPlugin(ScrollTrigger);

export default function Contact({ setCursorLabel }) {
  const containerRef = useRef(null);
  const cardRef = useRef(null);
  const [copied, setCopied] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      if (cardRef.current) {
        gsap.fromTo(
          cardRef.current,
          { scale: 0.96, borderRadius: '36px' },
          {
            scale: 1,
            borderRadius: '0px',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 85%',
              end: 'top 25%',
              scrub: 0.8,
            },
          }
        );
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const copyEmail = () => {
    navigator.clipboard?.writeText(founderProfile.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  return (
    <footer ref={containerRef} className="atelier-footer-wrap">
      <div ref={cardRef} className="atelier-footer-card">
        <div className="footer-inner">
          <div className="footer-top">
            <span className="footer-eyebrow">(04) START A CONVERSATION</span>
            <h2 className="footer-headline">
              Let&apos;s build something <em>enduring</em>.
            </h2>
            <p className="footer-note">
              Available for product design, interactive web flagships, and frontend architecture
              commissions.
            </p>
          </div>

          <div className="footer-email-bar">
            <a
              href={`mailto:${founderProfile.email}`}
              className="footer-mailto"
              onMouseEnter={() => setCursorLabel?.('SEND MAIL')}
              onMouseLeave={() => setCursorLabel?.('')}
            >
              {founderProfile.email} ↗
            </a>
            <button type="button" onClick={copyEmail} className="footer-copy-btn">
              {copied ? 'COPIED TO CLIPBOARD ✓' : 'COPY ADDRESS'}
            </button>
          </div>

          <div className="footer-socials">
            {socialLinks.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="footer-social-row"
              >
                <span className="social-name">{s.label}</span>
                <span className="social-handle">{s.handle}</span>
                <span className="social-arrow">↗</span>
              </a>
            ))}
          </div>

          <div className="footer-colophon">
            <span>© 2026 {founderProfile.name.toUpperCase()}</span>
            <span>{founderProfile.location.toUpperCase()} · {founderProfile.timezone}</span>
            <span>{founderProfile.coords}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
