import { useEffect, useRef } from 'react';
import { SIGNATURE_STROKE_PATHS } from './introTimelines';

const IRIS_BLADES = Array.from({ length: 10 }, (_, idx) => idx);
const MONOLITH_COLS = [
  { id: '01', ticker: 'CREATIVE DEV · WEBGL · GSAP · MOTION · ARCHITECT · ' },
  { id: '02', ticker: 'OBSIDIAN · CHROME · PRECISION · INTERACTION · ' },
  { id: '03', ticker: 'REACT · NEXT.JS · THREE.JS · FLUID SHADERS · ' },
  { id: '04', ticker: 'SYSTEMS · INTERFACE · EDITORIAL · DIGITAL CRAFT · ' },
  { id: '05', ticker: 'JAKARTA · STUDIO · FLAGSHIP · EXPERIENCES · ' },
  { id: '06', ticker: 'DESIGN · DEVELOP · INNOVATE · GRATA® · ' },
];

function MercurySwarmCanvas({ phaseStateRef }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round((canvas.clientWidth || window.innerWidth) * dpr);
      canvas.height = Math.round((canvas.clientHeight || window.innerHeight) * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const nodes = Array.from({ length: 88 }, (_, i) => {
      const goldenAngle = i * 2.39996323;
      const radialBias = Math.sqrt((i + 1) / 88);
      return {
        angle: goldenAngle,
        radiusFactor: radialBias * 0.46,
        speed: 0.55 + (i % 5) * 0.18,
        size: 1.4 + (i % 4) * 0.75,
        shimmer: (i * 0.7) % (Math.PI * 2),
      };
    });

    let rafId = 0;
    let time = 0;

    const render = () => {
      rafId = window.requestAnimationFrame(render);
      time += 0.016;
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.5;
      const minDim = Math.min(w, h);

      ctx.clearRect(0, 0, w, h);

      const collapse = phaseStateRef.current?.collapse ?? 0;
      const disperse = phaseStateRef.current?.disperse ?? 0;
      const spinBoost = 1 + collapse * 3.6;

      const pts = [];
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const a = n.angle + time * n.speed * spinBoost;
        const spiralShrink = Math.max(0.015, 1 - collapse * 0.94) + disperse * 1.45;
        const r = minDim * n.radiusFactor * spiralShrink;
        const x = cx + Math.cos(a) * r * (1.28 - collapse * 0.25);
        const y = cy + Math.sin(a) * r;
        const alpha =
          Math.max(0, 1 - disperse * 1.15) * (0.48 + 0.52 * Math.sin(time * 3 + n.shimmer));
        pts.push({ x, y, size: n.size * (1 - collapse * 0.25), alpha });
      }

      if (collapse < 0.88 && disperse < 0.8) {
        const maxDist = minDim * (0.145 * (1 - collapse * 0.5));
        ctx.lineWidth = 0.75;
        for (let i = 0; i < pts.length; i += 1) {
          for (let j = i + 1; j < Math.min(pts.length, i + 10); j += 1) {
            const dx = pts[i].x - pts[j].x;
            const dy = pts[i].y - pts[j].y;
            const d = Math.hypot(dx, dy);
            if (d < maxDist) {
              const linkAlpha = (1 - d / maxDist) * 0.24 * (1 - disperse);
              ctx.strokeStyle = `rgba(255, 255, 255, ${linkAlpha.toFixed(3)})`;
              ctx.beginPath();
              ctx.moveTo(pts[i].x, pts[i].y);
              ctx.lineTo(pts[j].x, pts[j].y);
              ctx.stroke();
            }
          }
        }
      }

      for (let i = 0; i < pts.length; i += 1) {
        const p = pts[i];
        if (p.alpha <= 0.02) continue;
        ctx.fillStyle = `rgba(255, 255, 255, ${p.alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    render();

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [phaseStateRef]);

  return <canvas ref={canvasRef} className="inv-mercury-canvas" aria-hidden="true" />;
}

function CenteredChromeLockup({ handoffLogoRef, taglineRef, tagline }) {
  return (
    <div className="inv-center-lockup">
      <div ref={handoffLogoRef} className="ic-handoff-logo ic-handoff-logo--chrome inv-logo">
        <div className="ic-chrome-logo-mask" role="img" aria-label="Grata®">
          <img src="/grata-logo-white.png" alt="Grata®" className="ic-logo-base-img" />
        </div>
      </div>
      <p ref={taglineRef} className="ic-tagline inv-tagline">
        {tagline}
      </p>
    </div>
  );
}

export function IntroNewStage({
  optionId,
  handoffLogoRef,
  taglineRef,
  swarmStateRef,
}) {
  if (optionId === '4') {
    return (
      <div className="inv-stage inv-stage--iris">
        <svg className="inv-iris-rings" viewBox="0 0 800 800" aria-hidden="true">
          <g className="inv-ring-outer" style={{ transformOrigin: '400px 400px' }}>
            <circle cx="400" cy="400" r="340" fill="none" stroke="rgba(255,255,255,0.14)" strokeWidth="1" strokeDasharray="4 10" />
            <circle cx="400" cy="400" r="356" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
          </g>
          <g className="inv-ring-mid" style={{ transformOrigin: '400px 400px' }}>
            <circle cx="400" cy="400" r="245" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" strokeDasharray="64 22 10 22" />
          </g>
          <g className="inv-ring-inner" style={{ transformOrigin: '400px 400px' }}>
            <circle cx="400" cy="400" r="158" fill="none" stroke="rgba(255,255,255,0.34)" strokeWidth="1.4" strokeDasharray="16 8" />
          </g>
        </svg>

        <div className="inv-iris-telemetry" aria-hidden="true">
          <span>OPTICAL SHUTTER // SYNC</span>
          <span className="inv-fstop-val">F/16.0 · 1/4000S</span>
        </div>

        <div className="inv-iris-blades" aria-hidden="true">
          {IRIS_BLADES.map((i) => (
            <div key={i} className="inv-iris-blade">
              <div className="inv-iris-blade-face" />
            </div>
          ))}
        </div>

        <CenteredChromeLockup
          handoffLogoRef={handoffLogoRef}
          taglineRef={taglineRef}
          tagline="Optics of Craft & Motion."
        />
      </div>
    );
  }

  if (optionId === '5') {
    return (
      <div className="inv-stage inv-stage--autograph">
        <div className="inv-ruler inv-ruler--x" aria-hidden="true" />
        <div className="inv-ruler inv-ruler--y" aria-hidden="true" />
        <div className="inv-sig-ripple" aria-hidden="true" />

        <div className="inv-sig-crown" aria-hidden="true">
          <svg className="inv-sig-svg" viewBox="0 0 731 517">
            <defs>
              <mask id="introSigDrawMask" maskUnits="userSpaceOnUse" x="-40" y="-40" width="811" height="597">
                <rect x="-40" y="-40" width="811" height="597" fill="#000000" />
                {SIGNATURE_STROKE_PATHS.map((spec) => (
                  <path
                    key={spec.d}
                    className="inv-sig-path"
                    d={spec.d}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="68"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ))}
              </mask>
            </defs>
            <image href="/grata-signature-white.png" x="0" y="0" width="731" height="517" opacity="0.06" />
            <image
              href="/grata-signature-white.png"
              x="0"
              y="0"
              width="731"
              height="517"
              mask="url(#introSigDrawMask)"
            />
            <g className="inv-sig-nib" style={{ opacity: 0 }}>
              <circle r="20" fill="rgba(255,255,255,0.2)" />
              <circle r="9" fill="rgba(255,255,255,0.55)" />
              <circle r="4" fill="#ffffff" />
            </g>
          </svg>
        </div>

        <CenteredChromeLockup
          handoffLogoRef={handoffLogoRef}
          taglineRef={taglineRef}
          tagline="Muhammad Grata Herli · Signature Edition"
        />
      </div>
    );
  }

  if (optionId === '6') {
    return (
      <div className="inv-stage inv-stage--mercury">
        <MercurySwarmCanvas phaseStateRef={swarmStateRef} />
        <div className="inv-mercury-core" aria-hidden="true" />
        <div className="inv-mercury-laser" aria-hidden="true" />

        <div className="inv-coord-badge" aria-hidden="true">
          <span>-6.2088° S · 106.8456° E</span>
          <span>CONVERGENCE · 090 NODES</span>
        </div>

        <CenteredChromeLockup
          handoffLogoRef={handoffLogoRef}
          taglineRef={taglineRef}
          tagline="Digital Architect & Creative Engineer."
        />
      </div>
    );
  }

  if (optionId === '7') {
    return (
      <div className="inv-stage inv-stage--monolith">
        <div className="inv-monolith-rays" aria-hidden="true" />

        <CenteredChromeLockup
          handoffLogoRef={handoffLogoRef}
          taglineRef={taglineRef}
          tagline="Monolith Digital Craft."
        />

        <div className="inv-monolith-grid" aria-hidden="true">
          {MONOLITH_COLS.map((col, idx) => (
            <div key={col.id} className="inv-monolith-col">
              <span className="inv-col-index">COL.{col.id}</span>
              <div className={`inv-col-ticker ${idx % 2 === 0 ? 'is-up' : 'is-down'}`}>
                <span>{col.ticker.repeat(4)}</span>
              </div>
              <span className="inv-col-index inv-col-index--bot">GRATA // ARCH</span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="inv-stage inv-stage--prism">
      <div className="inv-prism-aurora" aria-hidden="true" />
      <div className="inv-prism-filament" aria-hidden="true" />
      <div className="inv-shutter-panel inv-shutter-panel--top" aria-hidden="true" />
      <div className="inv-shutter-panel inv-shutter-panel--bot" aria-hidden="true" />

      <div className="inv-brackets-wrap" aria-hidden="true">
        <span className="inv-bracket inv-bracket--tl" />
        <span className="inv-bracket inv-bracket--tr" />
        <span className="inv-bracket inv-bracket--bl" />
        <span className="inv-bracket inv-bracket--br" />
      </div>

      <div className="inv-center-lockup">
        <div ref={handoffLogoRef} className="ic-handoff-logo ic-handoff-logo--chrome inv-prism-logo-box">
          <div className="ic-chrome-logo-mask inv-prism-solid" role="img" aria-label="Grata®">
            <img src="/grata-logo-white.png" alt="Grata®" className="ic-logo-base-img" />
          </div>
          <div className="inv-prism-scan-bar" aria-hidden="true" />
        </div>
        <p ref={taglineRef} className="ic-tagline inv-tagline">
          Precision. Aesthetics. Velocity.
        </p>
      </div>
    </div>
  );
}
