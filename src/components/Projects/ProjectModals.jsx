import './ProjectModals.css';

export default function ProjectModals({
  previewProject,
  previewDevice,
  onDeviceChange,
  onClosePreview,
  selectedProject,
  activeSwatchIndex,
  onSwatchChange,
  onCloseDossier,
  onOpenPreviewFromDossier,
}) {
  return (
    <>
      {/* Interactive Live Website Preview Modal */}
      {previewProject && (
        <div
          className="live-preview-backdrop"
          data-lenis-prevent
          onClick={onClosePreview}
        >
          <div className="live-preview-shell" onClick={(e) => e.stopPropagation()}>
            <div className="live-preview-toolbar">
              <div className="live-preview-meta">
                <span className="live-preview-dot" aria-hidden="true" />
                <span className="live-preview-title">{previewProject.name}</span>
                <span className="live-preview-domain">{previewProject.domainLabel}</span>
              </div>

              <div className="live-preview-controls">
                <div className="device-toggle" role="group" aria-label="Viewport size">
                  <button
                    type="button"
                    className={previewDevice === 'desktop' ? 'is-active' : ''}
                    onClick={() => onDeviceChange('desktop')}
                  >
                    DESKTOP
                  </button>
                  <button
                    type="button"
                    className={previewDevice === 'mobile' ? 'is-active' : ''}
                    onClick={() => onDeviceChange('mobile')}
                  >
                    MOBILE
                  </button>
                </div>

                <a
                  href={previewProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="live-preview-open-tab"
                >
                  OPEN FULL SITE ↗
                </a>

                <button type="button" className="live-preview-close" onClick={onClosePreview}>
                  CLOSE ✕
                </button>
              </div>
            </div>

            <div className="live-preview-viewport">
              <iframe
                key={previewProject.previewUrl}
                src={previewProject.previewUrl}
                title={`Live interactive preview of ${previewProject.name}`}
                className={`live-preview-iframe ${previewDevice === 'mobile' ? 'is-mobile' : ''}`}
              />
            </div>
          </div>
        </div>
      )}

      {/* Project Case Dossier Slide-Over Drawer */}
      {selectedProject && (
        <div
          className="case-drawer-backdrop"
          data-lenis-prevent
          onClick={onCloseDossier}
        >
          <div className="case-drawer-panel" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-topbar">
              <span>
                WEB DOSSIER // {String(selectedProject.id).padStart(2, '0')} —{' '}
                {selectedProject.location}
              </span>
              <button type="button" onClick={onCloseDossier}>
                CLOSE ✕
              </button>
            </div>

            <div className="drawer-hero-img">
              <img src={selectedProject.image} alt={selectedProject.name} />
            </div>

            <div className="drawer-body">
              <span className="drawer-cat">
                {selectedProject.category} · {selectedProject.year}
              </span>
              <h2>{selectedProject.name}</h2>
              <p className="drawer-subtitle">{selectedProject.subtitle}</p>
              <p className="drawer-summary">{selectedProject.description}</p>

              {selectedProject.swatches && (
                <div className="drawer-swatch-block">
                  <label>
                    ART DIRECTION PALETTE —{' '}
                    {selectedProject.swatches[activeSwatchIndex]?.label}
                  </label>
                  <div className="drawer-swatch-row">
                    {selectedProject.swatches.map((swatch, idx) => (
                      <button
                        key={swatch.label}
                        type="button"
                        className={`drawer-swatch-btn ${activeSwatchIndex === idx ? 'is-selected' : ''}`}
                        onClick={() => onSwatchChange(idx)}
                      >
                        <span
                          className="drawer-swatch-chip"
                          style={{ background: swatch.hex }}
                          aria-hidden="true"
                        />
                        <span>{swatch.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="drawer-specs">
                <div>
                  <label>ROLE</label>
                  <span>{selectedProject.role}</span>
                </div>
                <div>
                  <label>ARCHITECTURE</label>
                  <span>{selectedProject.architecture}</span>
                </div>
                <div>
                  <label>DELIVERABLES</label>
                  <span>{selectedProject.deliverables.join(' · ')}</span>
                </div>
              </div>

              <div className="drawer-challenge">
                <label>DESIGN &amp; ENGINEERING CHALLENGE</label>
                <p>{selectedProject.challenge}</p>
              </div>

              <div className="drawer-footer drawer-footer-actions">
                <button
                  type="button"
                  className="drawer-github-btn"
                  onClick={() => onOpenPreviewFromDossier(selectedProject)}
                >
                  LAUNCH LIVE PREVIEW ↗
                </button>
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="drawer-secondary-link"
                >
                  OPEN WEBSITE ↗
                </a>
                <a
                  href={selectedProject.github}
                  target="_blank"
                  rel="noreferrer"
                  className="drawer-secondary-link"
                >
                  GITHUB ↗
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
