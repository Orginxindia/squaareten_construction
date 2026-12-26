/* ============================================================
   DOCUMENT MODAL — Legal & layout document modal
   ============================================================ */
import { useState } from 'react';
import karuppiahNagarBrochurePdf from '../assets/KARUPPIAH NAGAR LAYOUT FINAL UPDATED (27-07-2026).pdf';
import karuppiahNagarPhase2Img from '../assets/Karuppiah Nagar Phase 02.jpg';

const DOCUMENTS = [
  {
    id: 'layout-plan',
    type: 'pdf',
    title: 'Layout Plan (PDF)',
    description: 'Official DTCP-approved layout plan with plot dimensions and road details.',
    modalTitle: 'Layout Plan — Karuppiah Nagar',
    modalDesc: 'Download the official DTCP-approved layout document for your reference.',
    file: karuppiahNagarBrochurePdf,
    filename: 'KARUPPIAH NAGAR LAYOUT FINAL UPDATED (27-07-2026).pdf',
  },
  {
    id: 'phase-2',
    type: 'image',
    title: 'Phase 2',
    description: 'Official DTCP & TNRERA-approved Phase 02 layout plan with plot dimensions and road details.',
    modalTitle: 'Phase 2 — Karuppiah Nagar',
    modalDesc: 'View and download the official Phase 02 layout plan for your reference.',
    file: karuppiahNagarPhase2Img,
    filename: 'Karuppiah Nagar Phase 02.jpg',
  },
];

export default function DocumentModal() {
  const [activeDoc, setActiveDoc] = useState(null);
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    if (!activeDoc) return;
    setIsDownloading(true);
    try {
      const response = await fetch(activeDoc.file);
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = activeDoc.filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);
    } catch {
      // Fallback: open in new tab
      window.open(activeDoc.file, '_blank');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className="kn-documents" id="kn-documents">
      <div className="kn-container">
        <div className="kn-section-header">
          <span className="kn-section-tag">Project Documents</span>
          <h2 className="kn-section-title">Legal & Layout Documents</h2>
          <p className="kn-section-desc">Download the official DTCP-approved layout plan and project documents.</p>
        </div>

        <div className="kn-docs__grid">
          {DOCUMENTS.map((doc) => (
            <div key={doc.id} className="kn-docs__card" onClick={() => setActiveDoc(doc)}>
              <div className="kn-docs__card-icon">
                {doc.type === 'image' ? (
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" ry="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <polyline points="21 15 16 10 5 21" />
                  </svg>
                ) : (
                  <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1.5">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                    <polyline points="14,2 14,8 20,8" />
                    <line x1="16" y1="13" x2="8" y2="13" />
                    <line x1="16" y1="17" x2="8" y2="17" />
                    <polyline points="10,9 9,9 8,9" />
                  </svg>
                )}
              </div>
              <h3 className="kn-docs__card-title">{doc.title}</h3>
              <p className="kn-docs__card-desc">{doc.description}</p>
              <span className="kn-docs__card-action">View & Download →</span>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeDoc && (
        <div className="kn-modal-overlay" onClick={() => setActiveDoc(null)}>
          <div
            className={`kn-modal${activeDoc.type === 'image' ? ' kn-modal--wide' : ''}`}
            onClick={e => e.stopPropagation()}
          >
            <button className="kn-modal__close" onClick={() => setActiveDoc(null)} aria-label="Close">✕</button>
            <h3 className="kn-modal__title">{activeDoc.modalTitle}</h3>
            <p className="kn-modal__desc">{activeDoc.modalDesc}</p>
            <div className="kn-modal__preview">
              {activeDoc.type === 'image' ? (
                <img
                  src={activeDoc.file}
                  alt={activeDoc.modalTitle}
                  className="kn-modal__preview-img"
                />
              ) : (
                <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="var(--color-accent)" strokeWidth="1">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" />
                  <polyline points="14,2 14,8 20,8" />
                </svg>
              )}
              <span>{activeDoc.filename}</span>
            </div>
            <button
              onClick={handleDownload}
              disabled={isDownloading}
              className="kn-btn kn-btn--primary kn-modal__download"
            >
              {isDownloading
                ? '⏳ Downloading...'
                : activeDoc.type === 'image'
                  ? '⬇ Download Image'
                  : '⬇ Download PDF'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
