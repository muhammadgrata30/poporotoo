import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../../data/projects';
import ProjectModals from './ProjectModals';
import Projects from './Projects';
import './ProjectsOptions.css';

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
 * OPTION 01 — Monumental Stagger Chapters (Matched 1:1 to Portal Architecture)
 * -------------------------------------------------------------------------- */
function OptionOneMonumental({ onPreview, onDossier }) {
  const rootRef = useRef(null);

  useLayoutEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return undefined;

    const ctx = gsap.context(() => {
      gsap.utils.toArray('.opt1-chapter').forEach((chapter) => {
        const frame = chapter.querySelector('.opt1-media-frame');
        const img = chapter.querySelector('.opt1-media-img');
        const wordTop = chapter.querySelector('.opt1-word-top');
        const wordBottom = chapter.querySelector('.opt1-word-bottom');
        const topBar = chapter.querySelector('.opt1-topbar');
        const bottomBar = chapter.querySelector('.opt1-bottombar');

        gsap.fromTo(
          frame,
          { clipPath: 'inset(18% 14% 18% 14% round 4px)' },
          {
            clipPath: 'inset(0% 0% 0% 0% round 0px)',
            ease: 'power2.out',
            scrollTrigger: {
              trigger: chapter,
              start: 'top 85%',
              end: 'center center',
              scrub: 0.9,
            },
          }
        );

        gsap.fromTo(
          img,
          { scale: 1.14, yPercent: -6 },
          {
            scale: 1.0,
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.0,
            },
          }
        );

        gsap.fromTo(
          wordTop,
          { x: '4vw' },
          {
            x: '-4vw',
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.0,
            },
          }
        );

        gsap.fromTo(
          wordBottom,
          { x: '-4vw' },
          {
            x: '4vw',
            ease: 'none',
            scrollTrigger: {
              trigger: chapter,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.0,
            },
          }
        );

        gsap.from([topBar, bottomBar], {
          opacity: 0,
          y: 12,
          duration: 0.75,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: chapter,
            start: 'top 72%',
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="opt1-root">
      {projects.map((project, index) => (
        <article key={project.id} className="opt1-chapter">
          {/* Exact Portal-matched Top 3-Column Micro Header */}
          <header className="opt-portal-topbar opt1-topbar">
            <span className="opt-mono-strong">MGH — WORK 0{index + 1}</span>
            <p className="opt-topbar-note">
              {project.subtitle}
              <br />
              {project.architecture}
            </p>
            <div className="opt-topbar-right">
              <span>{project.category}</span>
              <span>{project.year}</span>
            </div>
          </header>

          {/* Staggered Display Typography Behind Artwork */}
          <div className="opt1-stage">
            <div className="opt1-words" aria-hidden="true">
              <span className="opt-display-word opt1-word-top">{project.titleTop}</span>
              <span className="opt-display-word opt1-word-bottom">{project.titleBottom}</span>
            </div>

            <button
              type="button"
              className="opt1-media-frame"
              onClick={() => onPreview(project)}
              aria-label={`Live preview of ${project.name}`}
            >
              <img src={project.image} alt={project.name} className="opt1-media-img" />
              <span className="opt-plate-badge">PREVIEW WEBSITE ↗</span>
            </button>
          </div>

          {/* Exact Portal-matched Bottom 3-Column Micro Telemetry & Links */}
          <footer className="opt-portal-bottombar opt1-bottombar">
            <span className="opt-mono-strong">00{index + 1}</span>

            <div className="opt-bottom-center">
              <span>{project.location}</span>
              <span className="opt-bottom-line" aria-hidden="true" />
              <a href={project.liveUrl} target="_blank" rel="noreferrer" className="opt-inline-link">
                {project.domainLabel} ↗
              </a>
            </div>

            <div className="opt-bottom-actions">
              <button type="button" className="opt-action-primary" onClick={() => onPreview(project)}>
                LIVE PREVIEW ↗
              </button>
              <button type="button" className="opt-action-ghost" onClick={() => onDossier(project)}>
                DOSSIER
              </button>
            </div>
          </footer>
        </article>
      ))}
    </div>
  );
}

/* Option 02 is installed as the primary Projects component in Projects.jsx */

/* --------------------------------------------------------------------------
 * Root Switch Wrapper with Shared Live Preview & Case Dossier Modals
 * -------------------------------------------------------------------------- */
export default function ProjectsOptions({ optionId = '1' }) {
  const [previewProject, setPreviewProject] = useState(null);
  const [previewDevice, setPreviewDevice] = useState('desktop');
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeSwatchIndex, setActiveSwatchIndex] = useState(0);

  const openPreview = (project) => {
    setSelectedProject(null);
    setPreviewDevice('desktop');
    setPreviewProject(project);
  };

  const openDossier = (project) => {
    setPreviewProject(null);
    setActiveSwatchIndex(0);
    setSelectedProject(project);
  };

  return (
    <section className="projects-options-shell">
      {optionId === '1' && (
        <OptionOneMonumental onPreview={openPreview} onDossier={openDossier} />
      )}
      {optionId === '2' && <Projects />}
      {optionId === '3' && <Projects />}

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
    </section>
  );
}
