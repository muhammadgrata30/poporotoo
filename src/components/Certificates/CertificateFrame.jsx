import './CertificateFrame.css';

/**
 * Shared architectural glass-and-chrome passe-partout wrapper ("bungkusan gambar")
 * so both curated artworks and real certificate photo scans look like framed gallery exhibits.
 */
export default function CertificateFrame({
  cert,
  compact = false,
  variant = 'monolith',
  className = '',
  showPlaque = true,
}) {
  return (
    <div
      className={`cert-frame-wrap cert-frame--${variant} ${compact ? 'is-compact' : ''} ${className}`.trim()}
    >
      {/* Precision architectural corner brackets */}
      <span className="cert-frame-corner cert-frame-corner--tl" aria-hidden="true" />
      <span className="cert-frame-corner cert-frame-corner--tr" aria-hidden="true" />
      <span className="cert-frame-corner cert-frame-corner--bl" aria-hidden="true" />
      <span className="cert-frame-corner cert-frame-corner--br" aria-hidden="true" />

      {/* Recessed inner obsidian mat + glass aperture */}
      <div className="cert-frame-bezel">
        <div className="cert-frame-aperture">
          <img
            src={cert.image}
            alt={`${cert.title} — ${cert.issuer}`}
            className="cert-frame-img"
            loading="lazy"
            decoding="async"
          />
          <div className="cert-frame-glare" aria-hidden="true" />
          <div className="cert-frame-vignette" aria-hidden="true" />
        </div>

        {showPlaque && (
          <div className="cert-frame-plaque">
            <span className="cert-plaque-id">
              {cert.num} · {cert.issuer}
            </span>
            <span className="cert-plaque-year">{cert.year}</span>
          </div>
        )}
      </div>

      {/* Luminous bottom edge bounce light matching diagonal gallery floor spotlight */}
      <span className="cert-frame-rim-light" aria-hidden="true" />
    </div>
  );
}
