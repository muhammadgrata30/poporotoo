import { useState } from 'react';
import { CEO_OPTIONS, FONT_OPTIONS, MOCKUP_OPTIONS } from './portfolioData';
import './MockupSwitcher.css';

export default function MockupSwitcher({ activeId, mode = 'mockup' }) {
  const [open, setOpen] = useState(false);
  const options =
    mode === 'ceo' ? CEO_OPTIONS : mode === 'font' ? FONT_OPTIONS : MOCKUP_OPTIONS;
  const paramName = mode === 'ceo' ? 'ceo' : mode === 'font' ? 'font' : 'mockup';

  const navigateTo = (id) => {
    const url = id ? `${window.location.pathname}?${paramName}=${id}` : window.location.pathname;
    window.location.assign(url);
  };

  const current = options.find((m) => m.id === activeId);

  return (
    <div className="mockup-switcher-root" data-lenis-prevent>
      {open && (
        <div className="mockup-switcher-panel">
          <div className="mockup-panel-header">
            <span>
              {mode === 'ceo'
                ? 'CALM BEIGE CEO OPTIONS (5)'
                : mode === 'font'
                  ? 'AWWWARDS FONT PAIRINGS (5)'
                  : 'AWWWARDS THEMES (10)'}
            </span>
            <button onClick={() => setOpen(false)} aria-label="Close switcher">
              ✕
            </button>
          </div>
          <div className="mockup-panel-list">
            {options.map((opt) => (
              <button
                key={opt.id}
                onClick={() => navigateTo(opt.id)}
                className={`mockup-panel-item ${opt.id === activeId ? 'is-active' : ''}`}
              >
                <span className="mockup-item-code">{opt.code}</span>
                <span className="mockup-item-info">
                  <strong>{opt.name}</strong>
                  <small>{opt.ref}</small>
                </span>
                <span className="mockup-item-swatches">
                  {opt.palette.map((c) => (
                    <i key={c} style={{ background: c }} />
                  ))}
                </span>
              </button>
            ))}
          </div>
          <div className="mockup-panel-footer">
            <button onClick={() => navigateTo(null)} className="mockup-orig-btn">
              ← Back to Original (Zen)
            </button>
          </div>
        </div>
      )}

      <button
        className="mockup-switcher-pill"
        onClick={() => setOpen((v) => !v)}
        title="Switch Awwwards Theme Mockup"
      >
        <span className="pill-dot" />
        <span className="pill-label">
          {current ? `OPT ${current.code} · ${current.name}` : 'MOCKUPS'}
        </span>
        <span className="pill-chevron">{open ? '▾' : '▴'}</span>
      </button>
    </div>
  );
}
