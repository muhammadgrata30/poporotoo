import { useEffect } from 'react';
import CertificateFrame from './CertificateFrame';
import './CertificateModal.css';

export default function CertificateModal({ cert, onClose }) {
  useEffect(() => {
    if (!cert) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cert, onClose]);

  if (!cert) return null;

  return (
    <div
      className="cert-modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${cert.title} Credential Details`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div className="cert-modal-panel">
        <div className="cert-modal-header">
          <div className="cert-modal-id">
            <span>CERT — {cert.num}</span>
            <span className="cert-modal-sep" aria-hidden="true">/</span>
            <span>{cert.credentialId}</span>
          </div>
          <button type="button" className="cert-modal-close" onClick={onClose}>
            CLOSE [ESC]
          </button>
        </div>

        <div className="cert-modal-body">
          <div className="cert-modal-visual">
            <CertificateFrame cert={cert} showPlaque={false} />
          </div>

          <div className="cert-modal-info">
            <span className="cert-modal-cat">
              {cert.category} · {cert.year}
            </span>
            <h3 className="cert-modal-title">{cert.title}</h3>
            <p className="cert-modal-issuer">Issued by {cert.issuer}</p>
            <p className="cert-modal-desc">{cert.description}</p>

            <div className="cert-modal-skills">
              {cert.skills.map((skill) => (
                <span key={skill} className="cert-modal-chip">
                  {skill}
                </span>
              ))}
            </div>

            <div className="cert-modal-actions">
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer"
                className="cert-modal-verify-btn"
              >
                VERIFY CREDENTIAL ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
