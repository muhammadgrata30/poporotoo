import { useLayoutEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './AboutDeepDive.css';

gsap.registerPlugin(ScrollTrigger);

const IDENTITY_LEDGER = [
  { key: 'FULL NAME', val: 'Muhammad Grata Herli' },
  { key: 'DISCIPLINE', val: 'Creative Technologist & Front-End Architect' },
  { key: 'BASED IN', val: 'Jakarta Selatan, Indonesia' },
  { key: 'MANTRA', val: 'Sometime you win, sometimes you learn.' },
];

const CRAFT_PILLARS = [
  {
    idx: '01',
    area: 'INTERACTION & MOTION CHOREOGRAPHY',
    detail: 'Lenis smooth scrolling, GSAP ScrollTrigger timelines, pinned narrative sequences, & tactile UI micro-physics.',
    tag: 'GSAP · LENIS',
  },
  {
    idx: '02',
    area: 'MODERN WEB ARCHITECTURE',
    detail: 'Performant component systems built across React, Next.js, Vue, TypeScript & structured backend APIs.',
    tag: 'REACT · NEXT.JS · VUE',
  },
  {
    idx: '03',
    area: 'REAL-TIME 3D & VISUAL DIRECTION',
    detail: 'Custom Three.js liquid-chrome shaders, atmospheric lighting rigs, editorial layout systems & typographic precision.',
    tag: 'WEBGL · THREE.JS',
  },
];

export default function AboutDeepDive({ setCursorLabel }) {
  const sectionRef = useRef(null);
  const curtainRef = useRef(null);
  const rimRef = useRef(null);
  const bodyRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return undefined;

    const ctx = gsap.context(() => {
      // Seamless "tarik selimut" obsidian curtain rising cleanly over tail of #about
      if (curtainRef.current) {
        gsap.set(curtainRef.current, { '--ad-curtain-top': '28%', y: 120 });

        const curtainTl = gsap.timeline({
          defaults: { force3D: true },
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 98%',
            end: 'top 8%',
            scrub: 1.7,
            invalidateOnRefresh: true,
          },
        });

        curtainTl
          .fromTo(
            curtainRef.current,
            { '--ad-curtain-top': '28%', y: 120 },
            { '--ad-curtain-top': '0%', y: 0, duration: 1, ease: 'power2.out' },
            0
          )
          .fromTo(
            bodyRef.current,
            { y: 54, opacity: 0.35 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.08
          );

        if (rimRef.current) {
          curtainTl
            .fromTo(rimRef.current, { opacity: 0.82, scaleX: 0.84 }, { opacity: 0.35, scaleX: 1, duration: 0.65 }, 0)
            .to(rimRef.current, { opacity: 0, duration: 0.35 }, 0.65);
        }
      }

      // Bidirectional scroll-linked typography & hairline reveal inside curtain
      gsap.fromTo(
        '.ad-rule-trace',
        { scaleX: 0 },
        {
          scaleX: 1,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 62%',
            end: 'top 15%',
            scrub: 1.45,
          },
        }
      );

      gsap.fromTo(
        '.ad-headline-line',
        { yPercent: 85, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          stagger: 0.09,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 68%',
            end: 'top 18%',
            scrub: 1.5,
          },
        }
      );

      gsap.fromTo(
        '.ad-narrative-block',
        { y: 28, opacity: 0.18 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.14,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.ad-narrative-col',
            start: 'top 80%',
            end: 'bottom 70%',
            scrub: 1.55,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} className="ad-root">
      <div ref={curtainRef} className="ad-curtain-panel">
        <div ref={rimRef} className="ad-curtain-rim" aria-hidden="true" />

        <div ref={bodyRef} className="ad-shell">
          {/* Masthead Index Bar */}
          <div className="ad-masthead">
            <div className="ad-masthead-left">
              <span className="ad-index">(02 · MORE ABOUT ME)</span>
              <span className="ad-kicker">EXTENDED BIOGRAPHY &amp; CRAFT</span>
            </div>
            <div className="ad-masthead-right">
              <span className="ad-beacon" aria-hidden="true" />
              <span>MUHAMMAD GRATA HERLI · JAKARTA</span>
            </div>
          </div>
          <div className="ad-rule ad-rule-trace" aria-hidden="true" />

          {/* Asymmetric 2-Column Editorial Spread */}
          <div className="ad-grid">
            {/* Left Anchor Statement + Identity Ledger */}
            <div className="ad-anchor-col">
              <h2 className="ad-headline">
                <span className="ad-headline-mask">
                  <span className="ad-headline-line">CRAFTING DIGITAL</span>
                </span>
                <span className="ad-headline-mask">
                  <span className="ad-headline-line">SYSTEMS WITH</span>
                </span>
                <span className="ad-headline-mask">
                  <span className="ad-headline-line ad-headline-line--dim">INTENTION &amp; SOUL.</span>
                </span>
              </h2>

              <blockquote className="ad-quote">
                Saya percaya kode bukan sekadar logika di balik layar — melainkan medium untuk
                menciptakan pengalaman visual yang terasa hidup, responsif, dan berkarakter.
              </blockquote>

              <dl className="ad-ledger">
                {IDENTITY_LEDGER.map((row) => (
                  <div key={row.key} className="ad-ledger-row">
                    <dt className="ad-ledger-key">{row.key}</dt>
                    <dd className="ad-ledger-val">{row.val}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Right Narrative Chapters + Pillars Table */}
            <div className="ad-narrative-col">
              <div className="ad-narrative-block">
                <span className="ad-chapter-label">01 / LATAR BELAKANG &amp; PENDEKATAN</span>
                <p className="ad-copy">
                  Berangkat dari rasa ingin tahu terhadap bagaimana sebuah antarmuka bisa terasa
                  begitu mulus dan elegan saat disentuh, saya mendalami dunia pengembangan web
                  modern — menggabungkan rekayasa komponen front-end bersama koreografi gerak presisi.
                  Bagi saya, detail terkecil seperti ritme scroll, pencahayaan chrome, hingga
                  keterbacaan tipografi adalah bagian utama dari kualitas sebuah karya.
                </p>
              </div>

              <div className="ad-narrative-block">
                <span className="ad-chapter-label">02 / CARA SAYA MEMBANGUN PRODUK</span>
                <p className="ad-copy">
                  Setiap proyek selalu dimulai dari kejelasan struktur, performa yang terjaga, dan
                  karakter visual yang kuat. Saya terbiasa merancang ekosistem aplikasi menggunakan
                  React, Next.js, Vue, serta animasi interaktif berbasis GSAP, Lenis, dan Three.js
                  WebGL agar pengguna tidak hanya melihat informasi, tetapi benar-benar merasakan alur
                  ceritanya dari awal hingga akhir.
                </p>
              </div>

              <div className="ad-narrative-block">
                <span className="ad-chapter-label">03 / FOKUS KAPABILITAS UTAMA</span>
                <div className="ad-pillars-table">
                  {CRAFT_PILLARS.map((item) => (
                    <div
                      key={item.idx}
                      className="ad-pillar-row"
                      onMouseEnter={() => setCursorLabel?.(item.tag)}
                      onMouseLeave={() => setCursorLabel?.('')}
                    >
                      <span className="ad-pillar-idx">{item.idx}</span>
                      <div className="ad-pillar-body">
                        <h3 className="ad-pillar-title">{item.area}</h3>
                        <p className="ad-pillar-desc">{item.detail}</p>
                      </div>
                      <span className="ad-pillar-tag">{item.tag}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
