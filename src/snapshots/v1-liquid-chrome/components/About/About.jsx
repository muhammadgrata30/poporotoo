import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { founderProfile } from '../../data/projects';
import './About.css';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT =
  'I am Muhammad Grata Herli — a Creative Technologist orchestrating calm, high-craft digital products where structural honesty meets tactile motion.';

const HIGHLIGHT_WORDS = ['Muhammad', 'Grata', 'Herli', 'structural', 'honesty', 'tactile', 'motion.'];

export default function About() {
  const containerRef = useRef(null);
  const pinStageRef = useRef(null);
  const [activeChapter, setActiveChapter] = useState('01');

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const words = gsap.utils.toArray('.about-scrub-word');
      if (pinStageRef.current && words.length) {
        gsap.to(words, {
          opacity: 1,
          stagger: 0.05,
          scrollTrigger: {
            trigger: pinStageRef.current,
            start: 'top top',
            end: '+=85%',
            pin: true,
            scrub: 0.7,
          },
        });
      }

      gsap.from('.about-pillar-row', {
        y: 36,
        opacity: 0,
        stagger: 0.12,
        duration: 0.85,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.about-dossier-wrap',
          start: 'top 78%',
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const currentChapter =
    founderProfile.chapters.find((c) => c.id === activeChapter) || founderProfile.chapters[0];

  return (
    <div ref={containerRef} className="atelier-about">
      {/* Pinned Scrubbed Statement */}
      <div ref={pinStageRef} className="about-pin-stage">
        <div className="about-top-bar">
          <span>(01) FOUNDER STATEMENT</span>
          <span>JAKARTA · {founderProfile.coords}</span>
        </div>

        <p className="about-statement">
          {STATEMENT.split(' ').map((word, idx) => {
            const isSerif = HIGHLIGHT_WORDS.includes(word);
            return (
              <span
                key={idx}
                className={`about-scrub-word ${isSerif ? 'is-clay-serif' : ''}`}
              >
                {word}{' '}
              </span>
            );
          })}
        </p>

        <div className="about-bottom-bar">
          <span>SCROLL TO UNLOCK CHAPTERS</span>
          <span>↓</span>
        </div>
      </div>

      {/* Interactive Chapters + Pillars Dossier */}
      <div className="about-dossier-wrap">
        <div className="about-dossier-grid">
          <div className="dossier-left">
            <span className="dossier-eyebrow">CHAPTERS // STORY &amp; METHOD</span>
            <div className="dossier-tabs">
              {founderProfile.chapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => setActiveChapter(ch.id)}
                  className={`dossier-tab ${activeChapter === ch.id ? 'is-active' : ''}`}
                >
                  <span className="tab-num">{ch.id}</span>
                  <span className="tab-label">{ch.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="dossier-right">
            <span className="chapter-code">CHAPTER {currentChapter.id} — {currentChapter.label}</span>
            <h2 className="chapter-heading">{currentChapter.heading}</h2>
            <p className="chapter-body">{currentChapter.body}</p>
          </div>
        </div>

        {/* 3 Core Engineering & Design Pillars */}
        <div className="about-pillars-list">
          {founderProfile.pillars.map((pillar) => (
            <div key={pillar.code} className="about-pillar-row">
              <span className="pillar-code">{pillar.code}</span>
              <h3 className="pillar-title">{pillar.title}</h3>
              <p className="pillar-desc">{pillar.desc}</p>
              <div className="pillar-tools">
                {pillar.tools.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
