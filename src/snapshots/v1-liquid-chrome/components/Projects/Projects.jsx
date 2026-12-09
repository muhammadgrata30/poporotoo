import { useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { projects } from '../../data/projects';
import './Projects.css';

gsap.registerPlugin(ScrollTrigger);

export default function Projects({ setCursorLabel }) {
  const containerRef = useRef(null);
  const [selectedProject, setSelectedProject] = useState(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.atelier-project-row').forEach((row) => {
        const frame = row.querySelector('.proj-img-frame');
        const img = row.querySelector('.proj-img-inner');
        const line = row.querySelector('.proj-divider');

        if (frame) {
          gsap.fromTo(
            frame,
            { clipPath: 'inset(100% 0% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              duration: 1.15,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 82%' },
            }
          );
        }

        if (img) {
          gsap.fromTo(
            img,
            { yPercent: -12 },
            {
              yPercent: 12,
              ease: 'none',
              scrollTrigger: {
                trigger: row,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.75,
              },
            }
          );
        }

        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.0,
              ease: 'power3.out',
              scrollTrigger: { trigger: row, start: 'top 86%' },
            }
          );
        }
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className="atelier-projects">
      <div className="proj-header">
        <div>
          <span className="proj-eyebrow">(02) SELECTED WORKS · 2025—2026</span>
          <h2 className="proj-heading">
            Crafted Digital <em>Flagships</em>
          </h2>
        </div>
        <p className="proj-sub">
          Case studies spanning WebGL product flagships, architectural monographs, and production
          design systems.
        </p>
      </div>

      <div className="proj-list">
        {projects.map((project, i) => (
          <article
            key={project.id}
            className={`atelier-project-row ${i % 2 === 1 ? 'is-flipped' : ''}`}
            onClick={() => setSelectedProject(project)}
            onMouseEnter={() => setCursorLabel?.('VIEW CASE')}
            onMouseLeave={() => setCursorLabel?.('')}
          >
            <div className="proj-divider" />

            <div className="proj-media">
              <div className="proj-img-frame">
                <div
                  className="proj-img-inner"
                  style={{ backgroundImage: `url(${project.image})` }}
                />
              </div>
            </div>

            <div className="proj-content">
              <div className="proj-meta-top">
                <span>0{i + 1}</span>
                <span>{project.category}</span>
                <span>{project.year}</span>
              </div>

              <h3 className="proj-title">{project.name}</h3>
              <p className="proj-desc">{project.description}</p>

              <div className="proj-stack-tags">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="proj-actions">
                <button
                  type="button"
                  className="proj-open-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedProject(project);
                  }}
                >
                  READ CASE DOSSIER ↗
                </button>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="proj-repo-link"
                  onClick={(e) => e.stopPropagation()}
                >
                  GITHUB REPO →
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Interactive Case Study Drawer */}
      {selectedProject && (
        <div
          className="case-drawer-backdrop"
          data-lenis-prevent
          onClick={() => setSelectedProject(null)}
        >
          <div className="case-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-topbar">
              <span>CASE DOSSIER // {selectedProject.year}</span>
              <button onClick={() => setSelectedProject(null)}>CLOSE ✕</button>
            </div>

            <div className="drawer-hero-img">
              <img src={selectedProject.image} alt={selectedProject.name} />
            </div>

            <div className="drawer-body">
              <span className="drawer-cat">{selectedProject.category}</span>
              <h2>{selectedProject.name}</h2>
              <p className="drawer-summary">{selectedProject.description}</p>

              <div className="drawer-specs">
                <div>
                  <label>ROLE</label>
                  <span>{selectedProject.role}</span>
                </div>
                <div>
                  <label>STATUS</label>
                  <span>{selectedProject.status}</span>
                </div>
                <div>
                  <label>DELIVERABLES</label>
                  <span>{selectedProject.deliverables.join(' · ')}</span>
                </div>
              </div>

              <div className="drawer-challenge">
                <label>ARCHITECTURAL CHALLENGE</label>
                <p>{selectedProject.challenge}</p>
              </div>

              <div className="drawer-footer">
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="drawer-github-btn"
                >
                  VIEW SOURCE ON GITHUB ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
