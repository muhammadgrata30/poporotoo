import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
  scrollToSection,
} from './shared/portfolioData';
import './Theme08City.css';

function BrutalistSkyline3D() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(6, 5, 7);
    camera.lookAt(0, 0.8, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const cityGroup = new THREE.Group();
    const amberMat = new THREE.MeshBasicMaterial({ color: '#ff9f0a', wireframe: true });
    const cyanMat = new THREE.MeshBasicMaterial({
      color: '#00c2ff',
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });

    for (let x = -3; x <= 3; x += 1) {
      for (let z = -3; z <= 3; z += 1) {
        const h = 0.6 + Math.abs(Math.sin(x * 1.7 + z * 2.3)) * 3.2;
        const geo = new THREE.BoxGeometry(0.72, h, 0.72);
        const tower = new THREE.Mesh(geo, (x + z) % 3 === 0 ? amberMat : cyanMat);
        tower.position.set(x * 0.95, h / 2, z * 0.95);
        cityGroup.add(tower);
      }
    }
    scene.add(cityGroup);

    const pointer = { x: 0, y: 0 };
    const onMove = (e) => {
      pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMove);

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const animate = () => {
      cityGroup.rotation.y += 0.003;
      cityGroup.rotation.x += (pointer.y * 0.12 - cityGroup.rotation.x) * 0.04;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      amberMat.dispose();
      cyanMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="ct-three-bg" />;
}

export default function Theme08City() {
  const timeStr = useJakartaTime();

  return (
    <div className="ct-root">
      <header className="ct-topbar">
        <div className="ct-line-badge">
          <span className="ct-line-dot" />
          <span>METRO LINE MGH-08 // JAKARTA</span>
        </div>
        <nav className="ct-nav">
          <button onClick={() => scrollToSection('about')}>ST.01 BIO</button>
          <button onClick={() => scrollToSection('projects')}>ST.02 WORKS</button>
          <button onClick={() => scrollToSection('tech-stack')}>ST.03 GRID</button>
          <button onClick={() => scrollToSection('contact')}>ST.04 TERMINAL</button>
        </nav>
        <div className="ct-clock">{timeStr}</div>
      </header>

      <section id="hero" className="ct-hero">
        <BrutalistSkyline3D />
        <div className="ct-hero-grid">
          <div>
            <span className="ct-kicker">NO. 08 — MEGALOPOLIS SKYLINE &amp; TRANSIT ARCHITECTURE</span>
            <h1 className="ct-title">
              MUHAMMAD
              <br />
              <span>GRATA</span> HERLI.
            </h1>
            <p className="ct-manifesto">{PERSONA.manifesto}</p>
            <button className="ct-btn" onClick={() => scrollToSection('projects')}>
              BOARD TRANSIT LINE →
            </button>
          </div>
          <div className="ct-billboard">
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="ct-billboard-foot">
              <span>SECTOR: {PERSONA.location.toUpperCase()}</span>
              <span>{PERSONA.coords}</span>
            </div>
          </div>
        </div>
      </section>

      <div className="ct-transit-spine">
        <section id="about" className="ct-station">
          <div className="ct-station-node">ST.01</div>
          <div className="ct-station-body">
            <span className="ct-st-label">BIOGRAPHY &amp; URBANISM</span>
            <p className="ct-bio">{PERSONA.bio}</p>
          </div>
        </section>

        <section id="projects" className="ct-station">
          <div className="ct-station-node">ST.02</div>
          <div className="ct-station-body">
            <span className="ct-st-label">TRANSIT STATIONS // SELECTED WORKS</span>
            <div className="ct-stations-list">
              {projects.map((p, i) => (
                <a key={p.id} href={p.github} target="_blank" rel="noreferrer" className="ct-stop">
                  <span className="ct-stop-code">M-0{i + 1}</span>
                  <img src={p.image} alt={p.name} />
                  <div>
                    <h3>{p.name}</h3>
                    <p>{p.description}</p>
                  </div>
                  <span className="ct-stop-go">EXIT ↗</span>
                </a>
              ))}
            </div>
          </div>
        </section>

        <section id="tech-stack" className="ct-station">
          <div className="ct-station-node">ST.03</div>
          <div className="ct-station-body">
            <span className="ct-st-label">INFRASTRUCTURE // ARSENAL</span>
            <div className="ct-grid">
              {TECH_STACK.map((t) => (
                <div key={t.name} className="ct-node">
                  <strong>{t.name}</strong>
                  <span>{t.category}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <footer id="contact" className="ct-station ct-terminal">
          <div className="ct-station-node">ST.04</div>
          <div className="ct-station-body">
            <span className="ct-st-label">CENTRAL TERMINAL // CONTACT</span>
            <a href={`mailto:${PERSONA.email}`} className="ct-footer-cta">
              LET&apos;S TALK ↗
            </a>
            <div className="ct-footer-meta">
              <div className="ct-socials">
                {SOCIALS.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                    {s.label} ↗
                  </a>
                ))}
              </div>
              <span>{PERSONA.email}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
