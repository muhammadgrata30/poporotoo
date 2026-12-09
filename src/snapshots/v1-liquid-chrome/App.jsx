import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Hero from './components/Hero/Hero';
import About from './components/About/About';
import Projects from './components/Projects/Projects';
import Contact from './components/Contact/Contact';
import TechStack from './components/TechStack/TechStack';
import MockupSwitcher from './mockups/shared/MockupSwitcher';
import './styles/globals.css';

const Theme01Japan = lazy(() => import('./mockups/Theme01Japan'));
const Theme02Korea = lazy(() => import('./mockups/Theme02Korea'));
const Theme03Indonesia = lazy(() => import('./mockups/Theme03Indonesia'));
const Theme04America = lazy(() => import('./mockups/Theme04America'));
const Theme05Turkey = lazy(() => import('./mockups/Theme05Turkey'));
const Theme06Ocean = lazy(() => import('./mockups/Theme06Ocean'));
const Theme07Forest = lazy(() => import('./mockups/Theme07Forest'));
const Theme08City = lazy(() => import('./mockups/Theme08City'));
const Theme09Automotive = lazy(() => import('./mockups/Theme09Automotive'));
const Theme10AntiGrid = lazy(() => import('./mockups/Theme10AntiGrid'));

const Ceo01StoneSlate = lazy(() => import('./mockups/ceo/Ceo01StoneSlate'));
const Ceo02LinenTerracotta = lazy(() => import('./mockups/ceo/Ceo02LinenTerracotta'));
const Ceo03SageTravertine = lazy(() => import('./mockups/ceo/Ceo03SageTravertine'));
const Ceo04SandUmber = lazy(() => import('./mockups/ceo/Ceo04SandUmber'));
const Ceo05AlabasterAtelier = lazy(() => import('./mockups/ceo/Ceo05AlabasterAtelier'));

const MOCKUP_MAP = {
  '1': Theme01Japan,
  '2': Theme02Korea,
  '3': Theme03Indonesia,
  '4': Theme04America,
  '5': Theme05Turkey,
  '6': Theme06Ocean,
  '7': Theme07Forest,
  '8': Theme08City,
  '9': Theme09Automotive,
  '10': Theme10AntiGrid,
};

const CEO_MAP = {
  '1': Ceo01StoneSlate,
  '2': Ceo02LinenTerracotta,
  '3': Ceo03SageTravertine,
  '4': Ceo04SandUmber,
  '5': Ceo05AlabasterAtelier,
};

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const cursorPillRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState('');

  const { mockupId, ceoId, fontId } = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const mId = params.get('mockup');
    const cId = params.get('ceo');
    const fId = params.get('font');
    return {
      mockupId: mId && MOCKUP_MAP[mId] ? mId : null,
      ceoId: cId && CEO_MAP[cId] ? cId : null,
      fontId: ['1', '2', '3', '4', '5'].includes(fId) ? fId : null,
    };
  }, []);

  useEffect(() => {
    if (fontId) {
      document.documentElement.setAttribute('data-font', fontId);
      return () => document.documentElement.removeAttribute('data-font');
    }
    return undefined;
  }, [fontId]);

  const ActiveMockup = ceoId ? CEO_MAP[ceoId] : mockupId ? MOCKUP_MAP[mockupId] : null;
  const activeMode = ceoId ? 'ceo' : 'mockup';
  const activeId = ceoId || mockupId;

  // Initialize Lenis + ScrollTrigger only for the root portfolio (mockups manage their own)
  useEffect(() => {
    if (ActiveMockup) return undefined;

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 1.0,
      touchMultiplier: 1.5,
    });
    window.lenis = lenis;
    window.scrollTo(0, 0);

    lenis.on('scroll', ScrollTrigger.update);
    const tick = (time) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    // Contextual cursor follower
    const pill = cursorPillRef.current;
    const xTo = pill ? gsap.quickTo(pill, 'x', { duration: 0.22, ease: 'power3.out' }) : null;
    const yTo = pill ? gsap.quickTo(pill, 'y', { duration: 0.22, ease: 'power3.out' }) : null;

    const onMove = (e) => {
      if (xTo && yTo) {
        xTo(e.clientX);
        yTo(e.clientY);
      }
    };
    window.addEventListener('mousemove', onMove);

    return () => {
      window.removeEventListener('mousemove', onMove);
      gsap.ticker.remove(tick);
      window.lenis = null;
      lenis.destroy();
    };
  }, [ActiveMockup]);

  if (ActiveMockup) {
    return (
      <>
        <Suspense
          fallback={
            <div
              style={{
                minHeight: '100vh',
                display: 'grid',
                placeItems: 'center',
                background: '#EBE7DF',
                color: '#161513',
                fontFamily: 'DM Mono, monospace',
                fontSize: '12px',
              }}
            >
              LOADING OPTION 0{activeId}...
            </div>
          }
        >
          <ActiveMockup />
        </Suspense>
        <MockupSwitcher activeId={activeId} mode={activeMode} />
      </>
    );
  }

  return (
    <>
      <div className="atelier-grain" aria-hidden="true" />
      <div
        ref={cursorPillRef}
        className={`atelier-cursor-pill ${cursorLabel ? 'is-visible' : ''}`}
        aria-hidden="true"
      >
        {cursorLabel}
      </div>

      <main style={{ position: 'relative' }}>
        <section id="hero">
          <Hero setCursorLabel={setCursorLabel} />
        </section>
        <section id="about">
          <About />
        </section>
        <section id="projects">
          <Projects setCursorLabel={setCursorLabel} />
        </section>
        <section id="tech-stack">
          <TechStack />
        </section>
        <section id="contact">
          <Contact setCursorLabel={setCursorLabel} />
        </section>
      </main>
      {fontId && <MockupSwitcher activeId={fontId} mode="font" />}
    </>
  );
}
