import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

import Hero from './components/Hero/Hero';
import SiteBackgroundOptions from './components/Hero/SiteBackgroundOptions';
import { BG_OPTIONS_META } from './components/Hero/siteBackgroundData';
import HeroLiquidChrome from './components/Hero/HeroLiquidChrome';
import IntroCurtain from './components/Intro/IntroCurtain';
import IntroGallery from './components/Intro/IntroGallery';
import About from './components/About/About';
import AboutToStoryBridge from './components/About/AboutToStoryBridge';
import AboutStoryOptions from './components/About/AboutStoryOptions';
import AboutOptions from './components/About/AboutOptions';
import HeroAboutBridge from './components/About/HeroAboutBridge';
import ProjectsPortal from './components/Projects/ProjectsPortal';
import Projects from './components/Projects/Projects';
import ProjectsOptions from './components/Projects/ProjectsOptions';
import Contact from './components/Contact/Contact';
import SignatureBridge from './components/Contact/SignatureBridge';
import TechStack from './components/TechStack/TechStack';
import SkillsOptions from './components/TechStack/SkillsOptions';
import Certificates from './components/Certificates/Certificates';
import CertificatesPage from './components/Certificates/CertificatesPage';
import MockupSwitcher from './mockups/shared/MockupSwitcher';
import { GRADIENT_OPTIONS } from './styles/gradientOptionsData';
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

const VALID_INTRO_IDS = ['1', '2', '3', '4', '5', '6', '7', '8'];
const VALID_GRADIENT_IDS = GRADIENT_OPTIONS.map((g) => g.id);

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const cursorPillRef = useRef(null);
  const [cursorLabel, setCursorLabel] = useState('');
  const [activePage, setActivePage] = useState(() =>
    new URLSearchParams(window.location.search).get('page') === 'certificates' ? 'certificates' : null
  );

  const {
    mockupId,
    ceoId,
    fontId,
    isEmbed,
    introOptionId,
    isIntroGallery,
    isIntroShowcase,
    skipIntro,
    projectsOptionId,
    portalOptionId,
    certOptionId,
    footerOptionId,
    bridgeOptionId,
    aboutOptionId,
    aboutTitleOptionId,
    aboutBridgeOptionId,
    storyOptionId,
    bgOptionId,
    gradientOptionId,
    skillsOptionId,
  } = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    const pathname = window.location.pathname.replace(/\/+$/, '');
    const mId = params.get('mockup');
    const cId = params.get('ceo');
    const fId = params.get('font');
    const iOpt = params.get('introOption');
    const iGallery =
      pathname === '/intro-options' ||
      iOpt === 'all' ||
      params.get('intro') === 'all' ||
      params.get('introGallery') === '1';
    const iShowcase = params.get('showcase') === '1';
    const sIntro = params.get('skipIntro') === '1';
    const pOpt = params.get('projectsOption');
    const ptOpt = params.get('portalOption');
    const crtOpt = params.get('certOption');
    const ftOpt = params.get('footerOption');
    const bOpt = params.get('bridgeOption');
    const aOpt = params.get('aboutOption');
    const tOpt = params.get('aboutTitleOption');
    const abOpt = params.get('aboutBridgeOption');
    const stOpt = params.get('storyOption');
    const bgOpt = params.get('bgOption');
    const grOpt = params.get('gradientOption');
    const sOpt = params.get('skillsOption');
    return {
      mockupId: mId && MOCKUP_MAP[mId] ? mId : null,
      ceoId: cId && CEO_MAP[cId] ? cId : null,
      fontId: ['1', '2', '3', '4', '5'].includes(fId) ? fId : null,
      isEmbed: params.get('embed') === '1',
      introOptionId: VALID_INTRO_IDS.includes(iOpt) ? iOpt : null,
      isIntroGallery: iGallery,
      isIntroShowcase: iShowcase,
      skipIntro: sIntro,
      projectsOptionId: ['1', '2', '3'].includes(pOpt) ? pOpt : null,
      portalOptionId: ['1', '2', '3'].includes(ptOpt) ? ptOpt : null,
      certOptionId: ['1', '2', '3', '4', '5'].includes(crtOpt) ? crtOpt : null,
      footerOptionId: ['1', '2', '3', '4', '5'].includes(ftOpt) ? ftOpt : null,
      bridgeOptionId: ['1', '2', '3'].includes(bOpt) ? bOpt : null,
      aboutOptionId: ['1', '2', '3'].includes(aOpt) ? aOpt : null,
      aboutTitleOptionId: ['1', '2', '3'].includes(tOpt) ? tOpt : null,
      aboutBridgeOptionId: ['1', '2', '3', '4', '5'].includes(abOpt) ? abOpt : null,
      storyOptionId: ['1', '2', '3', '4', '5'].includes(stOpt) ? stOpt : null,
      bgOptionId: ['1', '2', '3', '4', '5', '6', '7', '8'].includes(bgOpt) ? bgOpt : null,
      gradientOptionId: VALID_GRADIENT_IDS.includes(grOpt) ? grOpt : null,
      skillsOptionId: ['1', '2', '3', '4', '5'].includes(sOpt) ? sOpt : null,
    };
  }, []);

  const activeGradient = gradientOptionId
    ? GRADIENT_OPTIONS.find((g) => g.id === gradientOptionId) || null
    : null;
  const defaultNebula = 'rgba(235, 232, 222, 0.055)';

  const [savedIntroOption, setSavedIntroOption] = useState(() => {
    try {
      const stored = window.localStorage.getItem('grata_intro_option');
      return VALID_INTRO_IDS.includes(stored) ? stored : '2';
    } catch {
      return '2';
    }
  });

  const activeIntroId = introOptionId || savedIntroOption;

  const hasLowerSectionPreview = Boolean(
    projectsOptionId ||
      portalOptionId ||
      certOptionId ||
      footerOptionId ||
      bridgeOptionId ||
      aboutOptionId ||
      aboutTitleOptionId ||
      aboutBridgeOptionId ||
      storyOptionId ||
      bgOptionId ||
      gradientOptionId ||
      skillsOptionId ||
      mockupId ||
      ceoId ||
      fontId
  );

  const shouldPlayIntro =
    !isIntroGallery &&
    (Boolean(introOptionId) || (!skipIntro && !hasLowerSectionPreview && !activePage));
  const [introMounted, setIntroMounted] = useState(shouldPlayIntro);
  const [heroIntroSettled, setHeroIntroSettled] = useState(!shouldPlayIntro);
  const [introReplayKey, setIntroReplayKey] = useState(0);

  const replayIntro = () => {
    window.scrollTo(0, 0);
    window.lenis?.scrollTo?.(0, { immediate: true });
    setHeroIntroSettled(false);
    setIntroMounted(true);
    setIntroReplayKey((prev) => prev + 1);
  };

  useEffect(() => {
    if (!isIntroShowcase) return undefined;
    const onMsg = (e) => {
      if (e.origin === window.location.origin && e.data?.type === 'GRATA_REPLAY_INTRO') {
        replayIntro();
      }
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, [isIntroShowcase]);

  useEffect(() => {
    if (!isIntroShowcase || introMounted) return undefined;
    const timer = window.setTimeout(() => {
      replayIntro();
    }, 1850);
    return () => window.clearTimeout(timer);
  }, [isIntroShowcase, introMounted]);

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

  const activeAboutStage = aboutOptionId || (aboutTitleOptionId ? '2' : null);

  const buildAboutPreviewUrl = (stageOpt, titleOpt) => {
    const sp = new URLSearchParams();
    if (stageOpt) sp.set('aboutOption', stageOpt);
    if (titleOpt) sp.set('aboutTitleOption', titleOpt);
    const qs = sp.toString();
    return qs ? `/?${qs}` : '/';
  };
  useEffect(() => {
    const onPopState = () => {
      const page = new URLSearchParams(window.location.search).get('page');
      setActivePage(page === 'certificates' ? 'certificates' : null);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    if (ActiveMockup || isIntroGallery || isIntroShowcase) return undefined;

    if ('scrollRestoration' in history) {
      history.scrollRestoration = 'manual';
    }

    const lenis = new Lenis({
      lerp: 0.048,
      smoothWheel: true,
      syncTouch: true,
      syncTouchLerp: 0.05,
      wheelMultiplier: 0.54,
      touchMultiplier: 0.85,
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
      ScrollTrigger.refresh();
    };
  }, [ActiveMockup, activePage, isIntroGallery, isIntroShowcase]);

  const buildCertUrl = (opt, isArchivePage) => {
    const sp = new URLSearchParams();
    if (isArchivePage) sp.set('page', 'certificates');
    if (opt) sp.set('certOption', opt);
    const qs = sp.toString();
    return qs ? `/?${qs}` : '/';
  };

  const openCertificatesArchive = () => {
    window.history.pushState({}, '', buildCertUrl(certOptionId, true));
    setActivePage('certificates');
    window.scrollTo(0, 0);
  };

  const returnToPortfolio = () => {
    window.history.pushState({}, '', buildCertUrl(certOptionId, false));
    setActivePage(null);
    requestAnimationFrame(() => {
      setTimeout(() => {
        const el = document.getElementById('certificates');
        if (el && window.lenis) window.lenis.scrollTo(el, { duration: 0.9 });
        else el?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    });
  };

  const certSwitcherHud = certOptionId ? (
    <div className="cert-opt-switcher" role="navigation" aria-label="Certificates 5 Options">
      {activePage !== 'certificates' && (
        <button
          type="button"
          onClick={() => {
            const el = document.getElementById('certificates');
            if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.05 });
            else el?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          JUMP TO CERTS ↓
        </button>
      )}
      {['1', '2', '3', '4', '5'].map((opt) => (
        <a
          key={opt}
          href={buildCertUrl(opt, activePage === 'certificates')}
          className={certOptionId === opt ? 'is-active' : ''}
        >
          0{opt}
        </a>
      ))}
      <a href={buildCertUrl(certOptionId, activePage !== 'certificates')}>
        {activePage === 'certificates' ? '← MAIN CERTS' : 'VIEW ALL →'}
      </a>
      <a href="/">← HOME</a>
    </div>
  ) : null;

  if (isIntroGallery) {
    return (
      <IntroGallery
        activeOptionId={savedIntroOption}
        onSelectOption={(chosenId) => setSavedIntroOption(chosenId)}
        onOpenMain={() => {
          window.location.href = '/';
        }}
      />
    );
  }

  if (isIntroShowcase) {
    return (
      <>
        <div className="atelier-grain" aria-hidden="true" />
        <main style={{ position: 'relative' }}>
          <div
            className="atelier-unified-backdrop"
            style={activeGradient ? { background: activeGradient.siteBg } : undefined}
            aria-hidden="true"
          />
          <SiteBackgroundOptions
            optionId={bgOptionId || '2'}
            nebulaTint={activeGradient ? activeGradient.nebula : defaultNebula}
          />
          <div className="hero-about-stage-band" style={{ position: 'relative', background: 'transparent' }}>
            <HeroLiquidChrome bridgeMode="2" compact />
            <section id="hero" style={{ position: 'relative', zIndex: 5 }}>
              <Hero setCursorLabel={setCursorLabel} introSettled={heroIntroSettled} />
            </section>
          </div>
        </main>
        {introMounted && (
          <IntroCurtain
            key={`${activeIntroId}-${introReplayKey}`}
            optionId={activeIntroId}
            isPreviewMode={false}
            isShowcaseMode
            onHeroHandoff={() => setHeroIntroSettled(true)}
            onComplete={() => {
              setHeroIntroSettled(true);
              setIntroMounted(false);
            }}
          />
        )}
      </>
    );
  }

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
        {!isEmbed && <MockupSwitcher activeId={activeId} mode={activeMode} />}
      </>
    );
  }

  if (projectsOptionId) {
    return (
      <>
        <div className="atelier-grain" aria-hidden="true" />
        <main style={{ position: 'relative', background: '#000000' }}>
          <section id="projects-intro" style={{ position: 'relative', zIndex: 10, background: '#000000' }}>
            <ProjectsPortal />
          </section>
          <ProjectsOptions optionId={projectsOptionId} />
        </main>
        <div className="projects-opt-switcher" role="navigation" aria-label="Projects Section Options">
          <a href="/?projectsOption=1" className={projectsOptionId === '1' ? 'is-active' : ''}>
            OPT 01 · STAGGER
          </a>
          <a href="/?projectsOption=2" className={projectsOptionId === '2' ? 'is-active' : ''}>
            OPT 02 · PINNED DECK
          </a>
          <a href="/?projectsOption=3" className={projectsOptionId === '3' ? 'is-active' : ''}>
            OPT 03 · HORIZONTAL
          </a>
          <a href="/">← MAIN</a>
        </div>
      </>
    );
  }

  if (activePage === 'certificates') {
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
          <div
            className="atelier-unified-backdrop"
            style={activeGradient ? { background: activeGradient.siteBg } : undefined}
            aria-hidden="true"
          />
          <SiteBackgroundOptions
            optionId={bgOptionId || '2'}
            nebulaTint={activeGradient ? activeGradient.nebula : defaultNebula}
          />
          <CertificatesPage
            optionId={certOptionId || '3'}
            onBack={returnToPortfolio}
            setCursorLabel={setCursorLabel}
          />
        </main>
        {certSwitcherHud}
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
        <div
          className="atelier-unified-backdrop"
          style={activeGradient ? { background: activeGradient.siteBg } : undefined}
          aria-hidden="true"
        />
        <SiteBackgroundOptions
          optionId={bgOptionId || '2'}
          nebulaTint={activeGradient ? activeGradient.nebula : defaultNebula}
        />
        <div
          className="hero-about-stage-band"
          style={{
            position: 'relative',
            background: 'transparent',
          }}
        >
          <HeroLiquidChrome bridgeMode={bridgeOptionId || '2'} />
          <section id="hero" style={{ position: 'relative', zIndex: 5 }}>
            <Hero setCursorLabel={setCursorLabel} introSettled={heroIntroSettled} />
          </section>
          <section id="hero-bridge" style={{ position: 'relative', zIndex: 5 }}>
            <HeroAboutBridge optionId={bridgeOptionId || '2'} />
          </section>
          <section id="about" style={{ position: 'relative', zIndex: 5 }}>
            {activeAboutStage ? (
              <AboutOptions optionId={activeAboutStage} titleOptionId={aboutTitleOptionId} />
            ) : (
              <About />
            )}
          </section>
        </div>
        <section id="about-bridge" style={{ position: 'relative', zIndex: 11, background: 'transparent' }}>
          <AboutToStoryBridge optionId={aboutBridgeOptionId || '1'} setCursorLabel={setCursorLabel} />
        </section>
        <section id="about-story" style={{ position: 'relative', zIndex: 12, background: 'transparent' }}>
          <AboutStoryOptions optionId={storyOptionId || '1'} setCursorLabel={setCursorLabel} />
        </section>
        <section id="tech-stack" style={{ position: 'relative', zIndex: 5, background: 'transparent' }}>
          {skillsOptionId ? (
            <SkillsOptions optionId={skillsOptionId} setCursorLabel={setCursorLabel} />
          ) : (
            <TechStack setCursorLabel={setCursorLabel} />
          )}
        </section>
        <section id="projects-intro" style={{ position: 'relative', zIndex: 5, background: 'transparent' }}>
          <ProjectsPortal optionId={portalOptionId || '3'} />
        </section>
        <section id="projects" style={{ position: 'relative', zIndex: 5, background: 'transparent' }}>
          <Projects setCursorLabel={setCursorLabel} transitionOption={portalOptionId || '3'} />
        </section>
        {/* Dummy Breathing Space between Projects & Certificates */}
        <section
          id="certificates-spacer"
          className="cert-dummy-spacer"
          style={{ position: 'relative', zIndex: 5 }}
          aria-hidden="true"
        >
          <div className="cert-dummy-axis" />
        </section>
        <section id="certificates" style={{ position: 'relative', zIndex: 5, background: 'transparent' }}>
          <Certificates
            optionId={certOptionId || '4'}
            onOpenAll={openCertificatesArchive}
            setCursorLabel={setCursorLabel}
          />
        </section>
        <section id="signature-bridge" style={{ position: 'relative', zIndex: 5, background: 'transparent' }}>
          <SignatureBridge />
        </section>
        <section
          id="contact"
          style={{
            position: 'relative',
            zIndex: 30,
            marginTop: '-100vh',
            background: 'transparent',
            ...(activeGradient ? { '--footer-gradient': activeGradient.footerBg } : {}),
          }}
        >
          <Contact optionId={footerOptionId || '5'} setCursorLabel={setCursorLabel} />
        </section>
      </main>
      {fontId && <MockupSwitcher activeId={fontId} mode="font" />}
      {bridgeOptionId && (
        <div className="bridge-opt-switcher" role="navigation" aria-label="Hero to About Bridge Options">
          <a href="/?bridgeOption=1" className={bridgeOptionId === '1' ? 'is-active' : ''}>
            OPT 01 · ECLIPSE
          </a>
          <a href="/?bridgeOption=2" className={bridgeOptionId === '2' ? 'is-active' : ''}>
            OPT 02 · ORBITAL DIVE
          </a>
          <a href="/?bridgeOption=3" className={bridgeOptionId === '3' ? 'is-active' : ''}>
            OPT 03 · CRYSTALLIZE
          </a>
          <a href="/">← MAIN</a>
        </div>
      )}
      {(aboutOptionId || aboutTitleOptionId) && (
        <div className="about-opt-switcher" role="navigation" aria-label="About Options">
          <div className="about-opt-row">
            <span className="about-opt-group-label">STAGE:</span>
            <a
              href={buildAboutPreviewUrl('1', aboutTitleOptionId)}
              className={activeAboutStage === '1' ? 'is-active' : ''}
            >
              01 · WORD
            </a>
            <a
              href={buildAboutPreviewUrl('2', aboutTitleOptionId)}
              className={activeAboutStage === '2' ? 'is-active' : ''}
            >
              02 · 3-ACT
            </a>
            <a
              href={buildAboutPreviewUrl('3', aboutTitleOptionId)}
              className={activeAboutStage === '3' ? 'is-active' : ''}
            >
              03 · HALO
            </a>
            <button
              type="button"
              onClick={() => {
                const el = document.getElementById('about');
                if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.1 });
                else el?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              JUMP TO ABOUT ↓
            </button>
          </div>

          <div className="about-opt-row">
            <span className="about-opt-group-label">NAME FONT:</span>
            <a
              href={buildAboutPreviewUrl(activeAboutStage, null)}
              className={!aboutTitleOptionId ? 'is-active' : ''}
            >
              DEFAULT
            </a>
            <a
              href={buildAboutPreviewUrl(aboutOptionId, '1')}
              className={aboutTitleOptionId === '1' ? 'is-active' : ''}
            >
              01 · BOSKA LEFT
            </a>
            <a
              href={buildAboutPreviewUrl(aboutOptionId, '2')}
              className={aboutTitleOptionId === '2' ? 'is-active' : ''}
            >
              02 · SPLIT PILLAR
            </a>
            <a
              href={buildAboutPreviewUrl(aboutOptionId, '3')}
              className={aboutTitleOptionId === '3' ? 'is-active' : ''}
            >
              03 · CREST BASE
            </a>
            <a href="/">← MAIN</a>
          </div>
        </div>
      )}
      {portalOptionId && (
        <div className="portal-opt-switcher" role="navigation" aria-label="Projects Transition Options">
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('projects-intro');
              if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.1 });
              else el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            JUMP TO TRANSITION ↓
          </button>
          <a href="/?portalOption=1" className={portalOptionId === '1' ? 'is-active' : ''}>
            OPT 01 · DEPTH DIVE
          </a>
          <a href="/?portalOption=2" className={portalOptionId === '2' ? 'is-active' : ''}>
            OPT 02 · MONOLITH
          </a>
          <a href="/?portalOption=3" className={portalOptionId === '3' ? 'is-active' : ''}>
            OPT 03 · SILK VEIL
          </a>
          <a href="/">← MAIN</a>
        </div>
      )}
      {certSwitcherHud}
      {gradientOptionId && activeGradient && (
        <div className="grad-opt-switcher" role="navigation" aria-label="15 Site & Footer Gradient Options">
          <div className="grad-opt-top">
            <span className="grad-opt-title">
              GRADIENT {activeGradient.code} · {activeGradient.name}
            </span>
            <div className="grad-opt-actions">
              <button
                type="button"
                className="is-jump"
                onClick={() => {
                  const el = document.getElementById('contact');
                  if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.1 });
                  else el?.scrollIntoView({ behavior: 'smooth' });
                }}
              >
                CEK FOOTER ↓
              </button>
              <a href="/">← MAIN</a>
            </div>
          </div>
          <div className="grad-opt-row">
            {GRADIENT_OPTIONS.map((g) => (
              <a
                key={g.id}
                href={`/?gradientOption=${g.id}`}
                className={gradientOptionId === g.id ? 'is-active' : ''}
                title={`${g.code} · ${g.name}`}
              >
                <span className="grad-swatch" style={{ background: g.swatch }} aria-hidden="true" />
                <span>{g.code}</span>
              </a>
            ))}
          </div>
        </div>
      )}
      {aboutBridgeOptionId && (
        <div className="abg-opt-switcher" role="navigation" aria-label="About Bridge 5 Options">
          <button
            type="button"
            className="is-jump"
            onClick={() => {
              const el = document.getElementById('about-bridge');
              if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.05 });
              else el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            JUMP TO BRIDGE ↓
          </button>
          {['1', '2', '3', '4', '5'].map((opt) => (
            <a
              key={opt}
              href={`/?aboutBridgeOption=${opt}`}
              className={aboutBridgeOptionId === opt ? 'is-active' : ''}
            >
              0{opt}
            </a>
          ))}
          <a href="/">← MAIN</a>
        </div>
      )}
      {bgOptionId && (
        <div
          className={`bg-opt-switcher ${storyOptionId ? 'is-stacked' : ''}`}
          role="navigation"
          aria-label="Global Background 8 Options"
        >
          <span className="bg-opt-label">
            BG · {BG_OPTIONS_META.find((b) => b.id === bgOptionId)?.name || 'CUSTOM'}
          </span>
          {BG_OPTIONS_META.map((bg) => (
            <a
              key={bg.id}
              href={`/?bgOption=${bg.id}${storyOptionId ? `&storyOption=${storyOptionId}` : ''}`}
              className={bgOptionId === bg.id ? 'is-active' : ''}
            >
              {bg.code}
            </a>
          ))}
          <a href="/">← MAIN</a>
        </div>
      )}
      {storyOptionId && (
        <div className="story-opt-switcher" role="navigation" aria-label="About Me 5 Options">
          <button
            type="button"
            className="is-jump"
            onClick={() => {
              const el = document.getElementById('about-story');
              if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.05 });
              else el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            JUMP TO ABOUT ME ↓
          </button>
          {['1', '2', '3', '4', '5'].map((opt) => (
            <a
              key={opt}
              href={`/?storyOption=${opt}${bgOptionId ? `&bgOption=${bgOptionId}` : ''}`}
              className={storyOptionId === opt ? 'is-active' : ''}
            >
              0{opt}
            </a>
          ))}
          <a href="/">← MAIN</a>
        </div>
      )}
      {footerOptionId && (
        <div className="footer-opt-switcher" role="navigation" aria-label="Footer 5 Options">
          <button
            type="button"
            onClick={() => {
              const el = document.getElementById('contact');
              if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.05 });
              else el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            JUMP TO FOOTER ↓
          </button>
          {['1', '2', '3', '4', '5'].map((opt) => (
            <a
              key={opt}
              href={`/?footerOption=${opt}`}
              className={footerOptionId === opt ? 'is-active' : ''}
            >
              0{opt}
            </a>
          ))}
          <a href="/">← MAIN</a>
        </div>
      )}
      {skillsOptionId && (
        <div className="skills-opt-switcher" role="navigation" aria-label="Skills 5 Options">
          <button
            type="button"
            className="is-jump"
            onClick={() => {
              const el = document.getElementById('tech-stack');
              if (el && window.lenis) window.lenis.scrollTo(el, { duration: 1.1 });
              else el?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            JUMP TO SKILLS ↓
          </button>
          {['1', '2', '3', '4', '5'].map((opt) => (
            <a
              key={opt}
              href={`/?skillsOption=${opt}`}
              className={skillsOptionId === opt ? 'is-active' : ''}
            >
              0{opt}
            </a>
          ))}
          <a href="/">← MAIN</a>
        </div>
      )}
      {introMounted && (
        <IntroCurtain
          key={`${activeIntroId}-${introReplayKey}`}
          optionId={activeIntroId}
          isPreviewMode={Boolean(introOptionId)}
          onHeroHandoff={() => setHeroIntroSettled(true)}
          onComplete={() => {
            setHeroIntroSettled(true);
            setIntroMounted(false);
          }}
        />
      )}
      {introOptionId && (
        <div className="intro-opt-switcher" role="navigation" aria-label="Intro Animation Options">
          <button type="button" className="is-replay" onClick={replayIntro}>
            REPLAY ↺
          </button>
          <a href="/intro-options">⊞ ALL 8</a>
          {VALID_INTRO_IDS.map((opt) => (
            <a
              key={opt}
              href={`/?introOption=${opt}`}
              className={introOptionId === opt ? 'is-active' : ''}
            >
              0{opt}
            </a>
          ))}
          <button
            type="button"
            className="is-apply"
            onClick={() => {
              try {
                window.localStorage.setItem('grata_intro_option', introOptionId);
              } catch {
                // ignore
              }
              setSavedIntroOption(introOptionId);
              window.location.href = '/';
            }}
          >
            {savedIntroOption === introOptionId ? 'AKTIF DI MAIN ✓' : 'PILIH OPSI INI ✓'}
          </button>
          <a href="/">← MAIN</a>
        </div>
      )}
    </>
  );
}
