import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
  scrollToSection,
} from './shared/portfolioData';
import './Theme06Ocean.css';

function BathymetryCanvas() {
  const mountRef = useRef(null);

  useEffect(() => {
    const el = mountRef.current;
    if (!el) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(55, el.clientWidth / el.clientHeight, 0.1, 100);
    camera.position.set(0, 2.2, 5.2);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(el.clientWidth, el.clientHeight);
    el.appendChild(renderer.domElement);

    const geo = new THREE.PlaneGeometry(14, 10, 54, 40);
    geo.rotateX(-Math.PI / 2);
    const pos = geo.attributes.position;
    const baseZ = [];
    for (let i = 0; i < pos.count; i += 1) {
      baseZ.push(pos.getY(i));
    }

    const mat = new THREE.MeshBasicMaterial({
      color: '#00f5d4',
      wireframe: true,
      transparent: true,
      opacity: 0.28,
    });
    const mesh = new THREE.Mesh(geo, mat);
    scene.add(mesh);

    const mouse = { x: 0, y: 0 };
    const onMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('mousemove', onMove);

    const onResize = () => {
      if (!el) return;
      camera.aspect = el.clientWidth / el.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(el.clientWidth, el.clientHeight);
    };
    window.addEventListener('resize', onResize);

    let t = 0;
    let rafId;
    const animate = () => {
      t += 0.022;
      for (let i = 0; i < pos.count; i += 1) {
        const x = pos.getX(i);
        const z = pos.getZ(i);
        const y =
          Math.sin(x * 0.65 + t) * 0.45 +
          Math.cos(z * 0.75 + t * 0.8) * 0.35 +
          Math.sin((x + z) * 0.35 - t) * 0.2;
        pos.setY(i, y);
      }
      pos.needsUpdate = true;
      camera.position.x += (mouse.x * 0.9 - camera.position.x) * 0.04;
      camera.lookAt(0, 0, 0);
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('resize', onResize);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === el) el.removeChild(renderer.domElement);
    };
  }, []);

  return <div ref={mountRef} className="oc-three-bg" />;
}

export default function Theme06Ocean() {
  const timeStr = useJakartaTime();
  const [depth, setDepth] = useState(0);
  const [pings, setPings] = useState([]);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? window.scrollY / max : 0;
      setDepth(Math.round(pct * 4000));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerSonar = (e) => {
    const id = Date.now() + Math.random();
    setPings((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
    setTimeout(() => {
      setPings((prev) => prev.filter((p) => p.id !== id));
    }, 1100);
  };

  return (
    <div className="oc-root" onClick={triggerSonar}>
      {/* Click Sonar Pings */}
      {pings.map((p) => (
        <span key={p.id} className="oc-sonar-ring" style={{ left: p.x, top: p.y }} />
      ))}

      {/* Left Bathymetric Depth Gauge */}
      <aside className="oc-depth-gauge">
        <span>0M</span>
        <div className="oc-gauge-track">
          <div className="oc-gauge-fill" style={{ height: `${(depth / 4000) * 100}%` }} />
        </div>
        <strong>-{depth}M</strong>
      </aside>

      <header className="oc-topbar">
        <div className="oc-brand">SONAR // ABYSS-MGH</div>
        <nav className="oc-nav">
          <button onClick={() => scrollToSection('about')}>200M BIO</button>
          <button onClick={() => scrollToSection('projects')}>1800M TRENCH</button>
          <button onClick={() => scrollToSection('tech-stack')}>3000M RIG</button>
          <button onClick={() => scrollToSection('contact')}>4000M BASE</button>
        </nav>
        <div className="oc-clock">{timeStr}</div>
      </header>

      <section id="hero" className="oc-hero">
        <BathymetryCanvas />
        <div className="oc-hero-grid">
          <div>
            <span className="oc-kicker">NO. 06 — ABYSSAL BATHYMETRY &amp; SONAR (CLICK TO PING)</span>
            <h1 className="oc-title">
              MUHAMMAD
              <br />
              <span>GRATA</span> HERLI.
            </h1>
            <p className="oc-manifesto">{PERSONA.manifesto}</p>
            <button className="oc-btn" onClick={() => scrollToSection('projects')}>
              DESCEND TO WORKS ↓
            </button>
          </div>
          <div className="oc-dive-pod">
            <img src="/dummy-portrait.png" alt={PERSONA.name} />
            <div className="oc-pod-hud">
              <span>PRESSURE: {(1 + depth * 0.1).toFixed(1)} ATM</span>
              <span>{PERSONA.coords}</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="oc-section">
        <span className="oc-zone-tag">ZONE 01 // MESOPELAGIC (-800M)</span>
        <p className="oc-bio">{PERSONA.bio}</p>
      </section>

      <section id="projects" className="oc-section">
        <span className="oc-zone-tag">ZONE 02 // BATHYPELAGIC ARCHIVE (-1800M)</span>
        <div className="oc-sonar-list">
          {projects.map((p, i) => (
            <a key={p.id} href={p.github} target="_blank" rel="noreferrer" className="oc-sonar-row">
              <span className="oc-s-idx">PING 0{i + 1}</span>
              <img src={p.image} alt={p.name} />
              <div>
                <h3>{p.name}</h3>
                <p>{p.description}</p>
              </div>
              <span className="oc-s-link">INSPECT ↗</span>
            </a>
          ))}
        </div>
      </section>

      <section id="tech-stack" className="oc-section">
        <span className="oc-zone-tag">ZONE 03 // SUBMERSIBLE RIG (-3000M)</span>
        <div className="oc-rig-grid">
          {TECH_STACK.map((t) => (
            <div key={t.name} className="oc-rig-node">
              <strong>{t.name}</strong>
              <small>{t.category}</small>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="oc-footer">
        <span className="oc-zone-tag">ZONE 04 // HADAL FLOOR (-4000M)</span>
        <a href={`mailto:${PERSONA.email}`} className="oc-footer-cta">
          TRANSMIT SONAR // LET&apos;S TALK ↗
        </a>
        <div className="oc-footer-meta">
          <div className="oc-socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
          <span>{PERSONA.email}</span>
        </div>
      </footer>
    </div>
  );
}
