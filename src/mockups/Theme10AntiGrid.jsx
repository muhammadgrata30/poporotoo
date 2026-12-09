import React, { useEffect, useRef, useState } from 'react';
import {
  PERSONA,
  TECH_STACK,
  SOCIALS,
  projects,
  useJakartaTime,
} from './shared/portfolioData';
import './Theme10AntiGrid.css';

const INITIAL_WINDOWS = {
  hero: { x: 40, y: 74, z: 4 },
  portrait: { x: 640, y: 86, z: 3 },
  about: { x: 80, y: 400, z: 2 },
  projects: { x: 500, y: 310, z: 5 },
  stack: { x: 920, y: 120, z: 1 },
  contact: { x: 890, y: 460, z: 6 },
};

function KineticConstellationCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let rafId;
    const mouse = { x: -999, y: -999 };
    const pts = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      pts.length = 0;
      for (let i = 0; i < 36; i += 1) {
        pts.push({
          x: Math.random() * window.innerWidth,
          y: Math.random() * window.innerHeight,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
        });
      }
    };
    resize();

    const onMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);

    const draw = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      pts.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > window.innerWidth) p.vx *= -1;
        if (p.y < 0 || p.y > window.innerHeight) p.vy *= -1;

        const d = Math.hypot(p.x - mouse.x, p.y - mouse.y);
        if (d < 180) {
          ctx.strokeStyle = 'rgba(255, 59, 0, 0.35)';
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = idx % 2 === 0 ? '#0B0B0B' : '#0038FF';
        ctx.fillRect(p.x - 2, p.y - 2, 4, 4);
      });
      rafId = requestAnimationFrame(draw);
    };
    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="ag-canvas" />;
}

export default function Theme10AntiGrid() {
  const timeStr = useJakartaTime();
  const [windows, setWindows] = useState(INITIAL_WINDOWS);
  const [topZ, setTopZ] = useState(10);
  const dragRef = useRef(null);

  const bringToFront = (key) => {
    setTopZ((z) => {
      const next = z + 1;
      setWindows((prev) => ({
        ...prev,
        [key]: { ...prev[key], z: next },
      }));
      return next;
    });
  };

  const startDrag = (key, e) => {
    e.stopPropagation();
    const startX = e.clientX;
    const startY = e.clientY;
    const orig = windows[key];
    bringToFront(key);

    dragRef.current = { key, startX, startY, origX: orig.x, origY: orig.y };

    const onMove = (ev) => {
      if (!dragRef.current) return;
      const dx = ev.clientX - dragRef.current.startX;
      const dy = ev.clientY - dragRef.current.startY;
      setWindows((prev) => ({
        ...prev,
        [key]: {
          ...prev[key],
          x: Math.max(8, dragRef.current.origX + dx),
          y: Math.max(48, dragRef.current.origY + dy),
        },
      }));
    };

    const onUp = () => {
      dragRef.current = null;
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div className="ag-root">
      <KineticConstellationCanvas />

      {/* Top Anti-Grid Bar */}
      <header className="ag-topbar">
        <div className="ag-title-chip">
          <span>NO. 10 // NON-LINEAR SPATIAL DESK (DRAG WINDOWS ANYWHERE)</span>
        </div>
        <div className="ag-top-actions">
          <span>{timeStr}</span>
          <button onClick={() => setWindows(INITIAL_WINDOWS)}>RESET DESK ↺</button>
        </div>
      </header>

      {/* Window 1: Hero Identity */}
      <div
        className="ag-win ag-win-hero"
        style={{ left: windows.hero.x, top: windows.hero.y, zIndex: windows.hero.z }}
        onPointerDown={() => bringToFront('hero')}
      >
        <div className="ag-win-bar" onPointerDown={(e) => startDrag('hero', e)}>
          <span>01 // IDENTITY.EXE</span>
          <span>DRAG ≡</span>
        </div>
        <div className="ag-win-body">
          <span className="ag-red-pill">{PERSONA.availability}</span>
          <h1>
            MUHAMMAD
            <br />
            <em>GRATA</em> HERLI.
          </h1>
          <p>{PERSONA.manifesto}</p>
        </div>
      </div>

      {/* Window 2: Portrait */}
      <div
        className="ag-win ag-win-portrait"
        style={{ left: windows.portrait.x, top: windows.portrait.y, zIndex: windows.portrait.z }}
        onPointerDown={() => bringToFront('portrait')}
      >
        <div className="ag-win-bar" onPointerDown={(e) => startDrag('portrait', e)}>
          <span>02 // SUBJECT.RAW</span>
          <span>DRAG ≡</span>
        </div>
        <div className="ag-win-body ag-portrait-pad">
          <img src="/dummy-portrait.png" alt={PERSONA.name} />
          <small>{PERSONA.coords}</small>
        </div>
      </div>

      {/* Window 3: About */}
      <div
        className="ag-win ag-win-about"
        style={{ left: windows.about.x, top: windows.about.y, zIndex: windows.about.z }}
        onPointerDown={() => bringToFront('about')}
      >
        <div className="ag-win-bar" onPointerDown={(e) => startDrag('about', e)}>
          <span>03 // BIOGRAPHY.TXT</span>
          <span>DRAG ≡</span>
        </div>
        <div className="ag-win-body">
          <p className="ag-bio-text">{PERSONA.bio}</p>
        </div>
      </div>

      {/* Window 4: Selected Works */}
      <div
        className="ag-win ag-win-works"
        style={{ left: windows.projects.x, top: windows.projects.y, zIndex: windows.projects.z }}
        onPointerDown={() => bringToFront('projects')}
      >
        <div className="ag-win-bar" onPointerDown={(e) => startDrag('projects', e)}>
          <span>04 // SELECTED_WORKS.DIR</span>
          <span>DRAG ≡</span>
        </div>
        <div className="ag-win-body ag-works-list">
          {projects.map((p, i) => (
            <a key={p.id} href={p.github} target="_blank" rel="noreferrer" className="ag-work-row">
              <span>0{i + 1}</span>
              <strong>{p.name}</strong>
              <small>{p.year || '2026'} ↗</small>
            </a>
          ))}
        </div>
      </div>

      {/* Window 5: Tech Stack */}
      <div
        className="ag-win ag-win-stack"
        style={{ left: windows.stack.x, top: windows.stack.y, zIndex: windows.stack.z }}
        onPointerDown={() => bringToFront('stack')}
      >
        <div className="ag-win-bar" onPointerDown={(e) => startDrag('stack', e)}>
          <span>05 // ARSENAL.SYS</span>
          <span>DRAG ≡</span>
        </div>
        <div className="ag-win-body ag-stack-tags">
          {TECH_STACK.map((t) => (
            <span key={t.name}>{t.name}</span>
          ))}
        </div>
      </div>

      {/* Window 6: Contact */}
      <div
        className="ag-win ag-win-contact"
        style={{ left: windows.contact.x, top: windows.contact.y, zIndex: windows.contact.z }}
        onPointerDown={() => bringToFront('contact')}
      >
        <div className="ag-win-bar ag-bar-red" onPointerDown={(e) => startDrag('contact', e)}>
          <span>06 // DISPATCH.SH</span>
          <span>DRAG ≡</span>
        </div>
        <div className="ag-win-body">
          <a href={`mailto:${PERSONA.email}`} className="ag-mail-big">
            LET&apos;S TALK ↗
          </a>
          <div className="ag-socials">
            {SOCIALS.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer">
                {s.label} ↗
              </a>
            ))}
          </div>
          <small className="ag-email-raw">{PERSONA.email}</small>
        </div>
      </div>

      {/* Bottom-Left Quick Focus Dock */}
      <div className="ag-dock">
        {Object.keys(INITIAL_WINDOWS).map((k) => (
          <button key={k} onClick={() => bringToFront(k)}>
            {k.toUpperCase()}
          </button>
        ))}
      </div>
    </div>
  );
}
