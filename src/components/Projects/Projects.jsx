import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../../data/projects';
import ProjectModals from './ProjectModals';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export default function Projects({ setCursorLabel, transitionOption = '3' }) {
  const stageRef = useRef(null);
  const stRef = useRef(null);
  const ringOuterRef = useRef(null);
  const ringInnerRef = useRef(null);
  const ringsWrapRef = useRef(null);
  const horizonLineRef = useRef(null);
  const bottombarRef = useRef(null);
  const wordTopSlotRef = useRef(null);
  const wordBotSlotRef = useRef(null);
  const frameShellRef = useRef(null);
  const entrySpineRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [previewProject, setPreviewProject] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSwatchIndex, setActiveSwatchIndex] = useState(0);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray('.opt2-slide-plate');
      const images = gsap.utils.toArray('.opt2-slide-img');
      const totalTransitions = Math.max(1, projects.length - 1);

      // Ambient orbital ring motion (layered transparently on obsidian gallery tone)
      gsap.to(ringOuterRef.current, {
        rotation: 360,
        duration: 68,
        repeat: -1,
        ease: 'none',
        force3D: true,
      });

      gsap.to(ringInnerRef.current, {
        rotation: -360,
        duration: 52,
        repeat: -1,
        ease: 'none',
        force3D: true,
      });

      // Synchronized Portal -> Projects Entry Choreography (runs top 98% -> top 4% before pin)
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

      if (transitionOption === '1') {
        // OPT 01: Emerge smoothly forward from center obsidian depth
        entryTl
          .fromTo(
            ringsWrapRef.current,
            { scale: 0.68, opacity: 0.12 },
            { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
            0
          )
          .fromTo(
            frameShellRef.current,
            { scale: 0.86, opacity: 0.12 },
            { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' },
            0
          )
          .fromTo(
            wordTopSlotRef.current,
            { x: '-4vw', opacity: 0.15 },
            { x: '0vw', opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.05
          )
          .fromTo(
            wordBotSlotRef.current,
            { x: '4vw', opacity: 0.15 },
            { x: '0vw', opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.05
          )
          .fromTo(
            bottombarRef.current,
            { opacity: 0, y: 14 },
            { opacity: 1, y: 0, duration: 0.75, ease: 'power2.out' },
            0.2
          );
      } else if (transitionOption === '2') {
        // OPT 02: Vertical shutter slit unfold + editorial relay from ProjectsPortal
        entryTl
          .fromTo(
            entrySpineRef.current,
            { scaleY: 1, opacity: 0.88 },
            { scaleY: 0, opacity: 0, duration: 0.6, ease: 'power2.in' },
            0
          )
          .fromTo(
            frameShellRef.current,
            { '--frame-v': '46%', '--frame-h': '0%', y: 42 },
            { '--frame-v': '0%', '--frame-h': '0%', y: 0, duration: 1, ease: 'power2.out' },
            0.04
          )
          .fromTo(
            wordTopSlotRef.current,
            { x: '-7vw', opacity: 0.2 },
            { x: '0vw', opacity: 1, duration: 0.95, ease: 'power2.out' },
            0.05
          )
          .fromTo(
            wordBotSlotRef.current,
            { x: '7vw', opacity: 0.2 },
            { x: '0vw', opacity: 1, duration: 0.95, ease: 'power2.out' },
            0.05
          )
          .fromTo(
            ringsWrapRef.current,
            { opacity: 0.15, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 0.9, ease: 'power2.out' },
            0.1
          )
          .fromTo(
            bottombarRef.current,
            { opacity: 0, y: 16 },
            { opacity: 1, y: 0, duration: 0.7, ease: 'power2.out' },
            0.22
          );
      } else {
        // OPT 03: Silk veil reveal + horizontal silver horizon expansion
        entryTl
          .fromTo(
            horizonLineRef.current,
            { scaleX: 0.12, opacity: 0.85 },
            { scaleX: 1, opacity: 1, duration: 0.9, ease: 'power2.out' },
            0
          )
          .fromTo(
            frameShellRef.current,
            { '--frame-v': '0%', '--frame-h': '18%', opacity: 0.22 },
            { '--frame-v': '0%', '--frame-h': '0%', opacity: 1, duration: 1, ease: 'power2.out' },
            0.04
          )
          .fromTo(
            [wordTopSlotRef.current, wordBotSlotRef.current],
            { y: 24, opacity: 0.18 },
            { y: 0, opacity: 1, duration: 0.9, ease: 'power2.out' },
            0.08
          )
          .fromTo(
            ringsWrapRef.current,
            { opacity: 0.18 },
            { opacity: 1, duration: 0.85, ease: 'power1.out' },
            0.12
          )
          .fromTo(
            bottombarRef.current,
            { opacity: 0, y: 18 },
            { opacity: 1, y: 0, duration: 0.72, ease: 'power2.out' },
            0.22
          );
      }

      slides.forEach((slide, idx) => {
        gsap.set(slide, {
          clipPath: idx === 0 ? 'inset(0% 0% 0% 0%)' : 'inset(100% 0% 0% 0%)',
          zIndex: idx + 2,
          force3D: true,
        });
      });

      // Option 02 Pinned Exhibition Deck ScrollTrigger Timeline
      const tl = gsap.timeline({
        defaults: { force3D: true },
        scrollTrigger: {
          trigger: stageRef.current,
          start: 'top top',
          end: '+=380%',
          pin: true,
          pinSpacing: true,
          scrub: 2.1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const idx = Math.min(
              projects.length - 1,
              Math.max(0, Math.round(self.progress * totalTransitions))
            );
            setActiveIndex(idx);
          },
        },
      });
      stRef.current = tl.scrollTrigger;

      for (let i = 1; i < projects.length; i += 1) {
        const at = (i - 1) / totalTransitions;
        const stepDur = 1 / totalTransitions;

        tl.to(
          slides[i],
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: stepDur,
            ease: 'power1.inOut',
          },
          at
        ).fromTo(
          images[i],
          { scale: 0.96, opacity: 0.85 },
          {
            scale: 1.0,
            opacity: 1,
            duration: stepDur,
            ease: 'power1.inOut',
          },
          at
        );
      }
    }, stageRef);

    return () => ctx.revert();
  }, [transitionOption]);

  const activeProject = projects[activeIndex] || projects[0];

  const openPreview = (project) => {
    setSelectedProject(null);
    setPreviewDevice('desktop');
    setPreviewProject(project);
    setCursorLabel?.('');
  };

  return (
    <div ref={stageRef} className="opt2-main-stage">
      {transitionOption === '2' && (
        <div ref={entrySpineRef} className="proj-entry-spine" aria-hidden="true" />
      )}

      {/* Lightweight concentric orbital accents layered over unified obsidian tone */}
      <div className="proj-h-backdrop" aria-hidden="true">
        <div ref={ringsWrapRef} className="proj-h-rings-stage">
          <svg
            ref={ringOuterRef}
            className="proj-h-orbit-svg proj-h-orbit-outer"
            viewBox="0 0 800 800"
            fill="none"
          >
            <defs>
              <linearGradient id="obsidianRingA" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.2)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.05)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.16)" />
              </linearGradient>
            </defs>
            <circle
              cx="400"
              cy="400"
              r="380"
              stroke="url(#obsidianRingA)"
              strokeWidth="1.2"
              strokeDasharray="6 14"
            />
            <circle
              cx="400"
              cy="400"
              r="356"
              stroke="rgba(255, 255, 255, 0.045)"
              strokeWidth="0.75"
            />
          </svg>

          <svg
            ref={ringInnerRef}
            className="proj-h-orbit-svg proj-h-orbit-inner"
            viewBox="0 0 800 800"
            fill="none"
          >
            <defs>
              <linearGradient id="obsidianRingB" x1="100%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="rgba(255, 255, 255, 0.16)" />
                <stop offset="50%" stopColor="rgba(255, 255, 255, 0.04)" />
                <stop offset="100%" stopColor="rgba(255, 255, 255, 0.14)" />
              </linearGradient>
            </defs>
            <circle
              cx="400"
              cy="400"
              r="292"
              stroke="url(#obsidianRingB)"
              strokeWidth="1.1"
              strokeDasharray="96 36"
            />
          </svg>

          <div ref={horizonLineRef} className="proj-h-horizon-line" />
        </div>
      </div>

      {/* Option 02 Wide Spacious Staggered Switzer Display Typography Behind Frame */}
      <div className="opt2-main-words" aria-hidden="true">
        <div ref={wordTopSlotRef} className="opt2-word-slot opt2-main-word-top">
          <span key={`top-${activeProject.id}`} className="opt2-main-word">
            {activeProject.titleTop}
          </span>
        </div>
        <div ref={wordBotSlotRef} className="opt2-word-slot opt2-main-word-bottom">
          <span key={`bot-${activeProject.id}`} className="opt2-main-word">
            {activeProject.titleBottom}
          </span>
        </div>
      </div>

      {/* Option 02 Stacked Curtain-Wipe Exhibition Viewport (Wide, Centered, Uncropped) */}
      <div className="opt2-viewport-center">
        <div
          ref={frameShellRef}
          className="opt2-main-frame-shell"
          role="button"
          tabIndex={0}
          onClick={() => openPreview(activeProject)}
          onMouseEnter={() => setCursorLabel?.('LIVE PREVIEW')}
          onMouseLeave={() => setCursorLabel?.('')}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') openPreview(activeProject);
          }}
          aria-label={`Live preview of ${activeProject.name}`}
        >
          <div className="opt2-main-frame-bezel">
            {projects.map((proj) => (
              <div key={proj.id} className="opt2-slide-plate">
                <img
                  src={proj.image}
                  alt={proj.name}
                  decoding="async"
                  className="opt2-slide-img"
                />
              </div>
            ))}
            <span className="opt2-main-hover-badge">LIVE PREVIEW ↗</span>
          </div>
        </div>
      </div>

      {/* Clean Bottom-Right Live Preview Action Only */}
      <footer ref={bottombarRef} className="opt2-main-bottombar opt2-main-bottombar--end">
        <div className="opt2-main-actions">
          <button
            type="button"
            className="opt2-btn-primary"
            onClick={() => openPreview(activeProject)}
          >
            LIVE PREVIEW ↗
          </button>
        </div>
      </footer>

      <ProjectModals
        previewProject={previewProject}
        previewDevice={previewDevice}
        onDeviceChange={setPreviewDevice}
        onClosePreview={() => setPreviewProject(null)}
        selectedProject={selectedProject}
        activeSwatchIndex={activeSwatchIndex}
        onSwatchChange={setActiveSwatchIndex}
        onCloseDossier={() => setSelectedProject(null)}
        onOpenPreviewFromDossier={openPreview}
      />
    </div>
  );
}
