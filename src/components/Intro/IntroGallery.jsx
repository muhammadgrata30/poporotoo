import { useEffect, useRef, useState } from 'react';
import './IntroGallery.css';

const INTRO_STORAGE_KEY = 'grata_intro_option';

const REFERENCE_OPTIONS = [
  {
    id: '1',
    code: '01.',
    name: 'Typographic Collapse',
    refLabel: 'Ref 02 · Motion Split & Flash Reform',
    desc: 'Lima huruf raksasa G-R-A-T-A dengan motion-blur echo & star-flare meluncur masuk, runtuh ke titik pusat, lalu membentuk logo Grata® ke dalam Hero.',
  },
  {
    id: '2',
    code: '02.',
    name: 'Grid Displacement',
    refLabel: 'Ref 04 · Grata® | One of One® Pair',
    desc: 'Blok cermin 3D pecah menampilkan Grata® terlebih dahulu di tengah, lalu garis pembatas | menarik keluar logo One of One® dari belakang Grata® ke sisi kanan.',
  },
  {
    id: '3',
    code: '03.',
    name: 'Cinematic Flow',
    refLabel: 'Ref 06 · WebGL Liquid Chrome Wave',
    desc: 'Gelombang pita liquid-chrome 3D diagonal melintas dengan sorot lens-flare lembut, membawa logo Grata® mengalir langsung menjadi bagian Hero.',
  },
];

const UPGRADED_OPTIONS = [
  {
    id: '4',
    code: '04.',
    name: 'Chronograph Iris Aperture',
    refLabel: 'New · 10-Blade Optical Mechanical Shutter',
    desc: 'Tiga cincin horologi & 10 bilah rana lensa mekanis obsidian berputar mengunci f/1.4 sebelum membuka radial dengan bokeh chrome ke Grata®.',
  },
  {
    id: '5',
    code: '05.',
    name: 'Autograph Calligrapher',
    refLabel: 'New · Live Signature & Ink Shockwave',
    desc: 'Penggaris laser X/Y menyapu kanvas, pena cahaya menandatangani autograf asli Grata per goresan lalu gelombang kejut memunculkan Grata® ke Hero.',
  },
  {
    id: '6',
    code: '06.',
    name: 'Mercury Constellation',
    refLabel: 'New · Canvas2D Particle Vortex & Split',
    desc: '90 titik merkuri terhubung garis konstelasi berpusar ke inti gravitasi, membentuk filamen laser horizontal lalu membelah vertikal membuka Grata®.',
  },
  {
    id: '7',
    code: '07.',
    name: 'Monolith Blueprint Fold',
    refLabel: 'New · 6-Pillar 3D Accordion & Ticker Seams',
    desc: 'Enam pilar monolit obsidian 3D dengan teks vertikal bergerak melipat keluar seperti akordeon sambil memancarkan sinar backlight menuju Grata®.',
  },
  {
    id: '8',
    code: '08.',
    name: 'Prism Horizon Shutter',
    refLabel: 'New · Cinema Split & Wireframe Scan Wipe',
    desc: 'Garis horizon berlian membelah layar vertikal bak rana sinema, bingkai viewfinder mengunci, dan laser memindai logo Grata® penuh krom ke Hero.',
  },
];

function ScaledIntroPreview({ optionId, replayToken }) {
  const shellRef = useRef(null);
  const iframeRef = useRef(null);
  const [scale, setScale] = useState(0.3);

  useEffect(() => {
    const el = shellRef.current;
    if (!el) return undefined;

    const updateScale = () => {
      const w = el.clientWidth || 420;
      setScale(w / 1440);
    };
    updateScale();

    const ro = new ResizeObserver(updateScale);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    if (replayToken === 0) return;
    const win = iframeRef.current?.contentWindow;
    if (win) {
      win.postMessage({ type: 'GRATA_REPLAY_INTRO' }, window.location.origin);
    }
  }, [replayToken]);

  return (
    <div ref={shellRef} className="ig-frame-shell">
      <iframe
        ref={iframeRef}
        title={`Intro Option ${optionId} Live Preview`}
        src={`/?introOption=${optionId}&showcase=1`}
        className="ig-frame-iframe"
        style={{
          transform: `scale(${scale})`,
        }}
        loading="eager"
      />
      <span className="ig-live-badge">
        <span className="ig-live-dot" aria-hidden="true" />
        LIVE LOOP · INTRO → HERO
      </span>
    </div>
  );
}

function IntroOptionCard({
  opt,
  activeOptionId,
  justSelectedId,
  replayToken,
  onReplay,
  onChoose,
}) {
  const isSelected = activeOptionId === opt.id;
  const isJustConfirmed = justSelectedId === opt.id;

  return (
    <article className={`ig-card ${isSelected ? 'is-selected' : ''}`}>
      <div className="ig-card-top">
        <div className="ig-card-heading">
          <span className="ig-card-code">{opt.code}</span>
          <div>
            <h2 className="ig-card-name">{opt.name}</h2>
            <p className="ig-card-ref">{opt.refLabel}</p>
          </div>
        </div>
        {isSelected && <span className="ig-active-tag">✓ AKTIF DI MAIN</span>}
      </div>

      <ScaledIntroPreview optionId={opt.id} replayToken={replayToken} />

      <p className="ig-card-desc">{opt.desc}</p>

      <div className="ig-card-actions">
        <button
          type="button"
          className="ig-btn ig-btn--sm ig-btn--ghost"
          onClick={() => onReplay(opt.id)}
        >
          REPLAY ↺
        </button>

        <a href={`/?introOption=${opt.id}`} className="ig-btn ig-btn--sm ig-btn--ghost">
          FULLSCREEN ↗
        </a>

        <button
          type="button"
          className={`ig-btn ig-btn--sm ${isSelected ? 'ig-btn--selected' : 'ig-btn--primary'}`}
          onClick={() => onChoose(opt.id, false)}
        >
          {isJustConfirmed
            ? 'TERPASANG ✓'
            : isSelected
              ? 'TERPILIH'
              : 'PILIH OPSI INI ✓'}
        </button>
      </div>

      {isSelected && (
        <button
          type="button"
          className="ig-launch-bar"
          onClick={() => onChoose(opt.id, true)}
        >
          TEST LANGSUNG MASUK KE PORTOFOLIO DENGAN OPSI {opt.id} →
        </button>
      )}
    </article>
  );
}

export default function IntroGallery({ activeOptionId, onSelectOption, onOpenMain }) {
  const [replayTokens, setReplayTokens] = useState({
    '1': 0,
    '2': 0,
    '3': 0,
    '4': 0,
    '5': 0,
    '6': 0,
    '7': 0,
    '8': 0,
  });
  const [justSelectedId, setJustSelectedId] = useState(null);

  const replayOne = (id) => {
    setReplayTokens((prev) => ({ ...prev, [id]: prev[id] + 1 }));
  };

  const syncReplayAll = () => {
    setReplayTokens((prev) => {
      const next = {};
      Object.keys(prev).forEach((k) => {
        next[k] = prev[k] + 1;
      });
      return next;
    });
  };

  const handleChoose = (id, goMain = false) => {
    try {
      window.localStorage.setItem(INTRO_STORAGE_KEY, id);
    } catch {
      // Ignore storage failures in restricted contexts
    }
    onSelectOption?.(id);
    setJustSelectedId(id);

    if (goMain) {
      onOpenMain?.(id);
    } else {
      window.setTimeout(() => setJustSelectedId((cur) => (cur === id ? null : cur)), 1800);
    }
  };

  return (
    <div className="ig-page">
      <div className="atelier-unified-backdrop" aria-hidden="true" />
      <div className="ig-grid-bg" aria-hidden="true" />

      <div className="ig-container">
        <header className="ig-header">
          <div className="ig-header-copy">
            <span className="ig-eyebrow">GRATA® PORTFOLIO · INTRO DIRECTION STUDIO (8 LIVE OPTIONS)</span>
            <h1 className="ig-title">Pilih Intro Terbaik dari 8 Opsi Live</h1>
            <p className="ig-subtitle">
              Tersedia <strong>3 Opsi Referensi Awal</strong> +{' '}
              <strong>5 Opsi Upgrade Ekstra Animasi</strong> yang semuanya menyatu dengan tema
              obsidian-chrome dan langsung bertransisi masuk ke Hero.
            </p>
          </div>

          <div className="ig-header-actions">
            <button type="button" className="ig-btn ig-btn--ghost" onClick={syncReplayAll}>
              SYNC REPLAY ALL ↺
            </button>
            <a href="/" className="ig-btn ig-btn--primary">
              BUKA PORTOFOLIO UTAMA →
            </a>
          </div>
        </header>

        <div className="ig-group-block">
          <div className="ig-group-head">
            <span className="ig-group-kicker">01 — 03 · REFERENCE CLASSICS</span>
            <span className="ig-group-note">Sesuai 3 desain referensi utama</span>
          </div>
          <section className="ig-cards-grid" aria-label="Reference Intro Options">
            {REFERENCE_OPTIONS.map((opt) => (
              <IntroOptionCard
                key={opt.id}
                opt={opt}
                activeOptionId={activeOptionId}
                justSelectedId={justSelectedId}
                replayToken={replayTokens[opt.id]}
                onReplay={replayOne}
                onChoose={handleChoose}
              />
            ))}
          </section>
        </div>

        <div className="ig-group-block">
          <div className="ig-group-head">
            <span className="ig-group-kicker">04 — 08 · 5 UPGRADED ARCHITECTURAL CONCEPTS</span>
            <span className="ig-group-note">Multi-layer animasi ekstra sinematik + transisi Hero</span>
          </div>
          <section className="ig-cards-grid" aria-label="Upgraded Signature Intro Options">
            {UPGRADED_OPTIONS.map((opt) => (
              <IntroOptionCard
                key={opt.id}
                opt={opt}
                activeOptionId={activeOptionId}
                justSelectedId={justSelectedId}
                replayToken={replayTokens[opt.id]}
                onReplay={replayOne}
                onChoose={handleChoose}
              />
            ))}
          </section>
        </div>
      </div>
    </div>
  );
}
