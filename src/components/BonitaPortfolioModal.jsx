import { useState, useEffect, useCallback } from 'react';
import { BONITAA_OFFICE_IMAGES } from '../data/bonitaImages';

export default function BonitaPortfolioModal({ isOpen, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('slideshow'); // 'slideshow' | 'grid'

  const handlePrev = useCallback(() => {
    setCurrentIndex(prev => (prev === 0 ? BONITAA_OFFICE_IMAGES.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentIndex(prev => (prev + 1) % BONITAA_OFFICE_IMAGES.length);
  }, []);

  // Keyboard navigation (Escape to close, arrows to slide)
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft') handlePrev();
      else if (e.key === 'ArrowRight') handleNext();
    };

    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose, handlePrev, handleNext]);

  if (!isOpen) return null;

  const activeImage = BONITAA_OFFICE_IMAGES[currentIndex];

  return (
    <div 
      className="bonita-modal-overlay"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 99999,
        background: 'rgba(5, 5, 5, 0.92)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.25rem',
        animation: 'modalFadeIn 0.3s ease-out'
      }}
    >
      <div 
        className="bonita-modal-container"
        style={{
          width: '100%',
          maxWidth: '1240px',
          maxHeight: '94vh',
          display: 'flex',
          flexDirection: 'column',
          background: '#121212',
          border: '1px solid rgba(201, 168, 106, 0.25)',
          borderRadius: '16px',
          overflow: 'hidden',
          boxShadow: '0 30px 90px rgba(0, 0, 0, 0.8), 0 0 40px rgba(201, 168, 106, 0.1)'
        }}
      >
        {/* Modal Top Bar */}
        <div style={{
          padding: '1rem 1.5rem',
          borderBottom: '1px solid rgba(201, 168, 106, 0.15)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          background: 'rgba(22, 22, 22, 0.9)'
        }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ 
                color: '#C9A86A', 
                fontSize: '0.75rem', 
                fontWeight: 700, 
                letterSpacing: '2px', 
                textTransform: 'uppercase' 
              }}>
                Interior Portfolio Showcase
              </span>
              <span style={{ color: 'rgba(255,255,255,0.3)' }}>•</span>
              <span style={{ color: '#A8A8A8', fontSize: '0.8rem' }}>Coimbatore Corporate Office</span>
            </div>
            <h2 style={{
              margin: '2px 0 0',
              fontFamily: 'var(--font-heading, Cormorant Garamond, serif)',
              fontSize: '1.4rem',
              color: '#FFFFFF',
              letterSpacing: '0.5px'
            }}>
              Bonitaa Skin & Hair Care — Complete Interior Tour
            </h2>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* View Mode Toggle */}
            <div style={{
              display: 'flex',
              background: 'rgba(0,0,0,0.4)',
              border: '1px solid rgba(201, 168, 106, 0.2)',
              borderRadius: '20px',
              padding: '2px'
            }}>
              <button
                type="button"
                onClick={() => setViewMode('slideshow')}
                style={{
                  padding: '5px 12px',
                  borderRadius: '18px',
                  border: 'none',
                  background: viewMode === 'slideshow' ? '#C9A86A' : 'transparent',
                  color: viewMode === 'slideshow' ? '#121212' : '#A8A8A8',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                Slideshow
              </button>
              <button
                type="button"
                onClick={() => setViewMode('grid')}
                style={{
                  padding: '5px 12px',
                  borderRadius: '18px',
                  border: 'none',
                  background: viewMode === 'grid' ? '#C9A86A' : 'transparent',
                  color: viewMode === 'grid' ? '#121212' : '#A8A8A8',
                  fontSize: '0.75rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  transition: 'all 0.2s'
                }}
              >
                All 17 Photos Grid
              </button>
            </div>

            {/* Counter */}
            <span style={{
              fontSize: '0.85rem',
              color: '#C9A86A',
              fontWeight: 600,
              letterSpacing: '1px'
            }}>
              {currentIndex + 1} / {BONITAA_OFFICE_IMAGES.length}
            </span>

            {/* Close Button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '50%',
                background: 'rgba(255, 255, 255, 0.08)',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                color: '#FFFFFF',
                fontSize: '18px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(201, 168, 106, 0.25)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(255, 255, 255, 0.08)'}
            >
              ✕
            </button>
          </div>
        </div>

        {/* Modal Main Content */}
        {viewMode === 'slideshow' ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            flex: 1,
            overflow: 'hidden'
          }}>
            {/* Featured Image Stage */}
            <div style={{
              position: 'relative',
              flex: 1,
              minHeight: '440px',
              maxHeight: '62vh',
              background: '#090909',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              overflow: 'hidden'
            }}>
              <img
                src={activeImage.src}
                alt={activeImage.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '62vh',
                  objectFit: 'contain',
                  display: 'block',
                  animation: 'imageFadeIn 0.3s ease-out'
                }}
              />

              {/* Prev Button */}
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous photo"
                style={{
                  position: 'absolute',
                  left: '1.25rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  background: 'rgba(18, 18, 18, 0.75)',
                  border: '1px solid rgba(201, 168, 106, 0.3)',
                  color: '#C9A86A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backdropFilter: 'blur(8px)'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#C9A86A'; e.currentTarget.style.color = '#121212'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(18, 18, 18, 0.75)'; e.currentTarget.style.color = '#C9A86A'; }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>

              {/* Next Button */}
              <button
                type="button"
                onClick={handleNext}
                aria-label="Next photo"
                style={{
                  position: 'absolute',
                  right: '1.25rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: '46px',
                  height: '46px',
                  borderRadius: '50%',
                  background: 'rgba(18, 18, 18, 0.75)',
                  border: '1px solid rgba(201, 168, 106, 0.3)',
                  color: '#C9A86A',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.2s',
                  backdropFilter: 'blur(8px)'
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#C9A86A'; e.currentTarget.style.color = '#121212'; }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(18, 18, 18, 0.75)'; e.currentTarget.style.color = '#C9A86A'; }}
              >
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9 18 15 12 9 6" />
                </svg>
              </button>

              {/* Caption Overlay */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 70%, transparent 100%)',
                padding: '1.5rem 1.5rem 0.8rem',
                display: 'flex',
                alignItems: 'flex-end',
                justifyContent: 'space-between',
                pointerEvents: 'none'
              }}>
                <div>
                  <h3 style={{
                    color: '#FFFFFF',
                    fontSize: '1.15rem',
                    margin: 0,
                    fontWeight: 600,
                    letterSpacing: '0.5px'
                  }}>
                    {activeImage.title}
                  </h3>
                  <p style={{
                    color: '#C9A86A',
                    fontSize: '0.85rem',
                    margin: '3px 0 0',
                    opacity: 0.9
                  }}>
                    {activeImage.subtitle}
                  </p>
                </div>
                <span style={{
                  color: '#A8A8A8',
                  fontSize: '0.75rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase'
                }}>
                  Photo {currentIndex + 1} of {BONITAA_OFFICE_IMAGES.length}
                </span>
              </div>
            </div>

            {/* Bottom Filmstrip Thumbnails */}
            <div style={{
              background: '#161616',
              padding: '10px 14px',
              borderTop: '1px solid rgba(201, 168, 106, 0.15)',
              display: 'flex',
              gap: '10px',
              overflowX: 'auto',
              scrollbarWidth: 'thin'
            }}>
              {BONITAA_OFFICE_IMAGES.map((img, idx) => {
                const isSelected = idx === currentIndex;
                return (
                  <button
                    key={img.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    style={{
                      flex: '0 0 76px',
                      height: '52px',
                      padding: 0,
                      borderRadius: '6px',
                      overflow: 'hidden',
                      border: isSelected ? '2px solid #C9A86A' : '1px solid rgba(255,255,255,0.15)',
                      opacity: isSelected ? 1 : 0.55,
                      cursor: 'pointer',
                      background: '#000',
                      transition: 'all 0.2s ease',
                      outline: 'none'
                    }}
                    title={img.title}
                  >
                    <img 
                      src={img.src} 
                      alt={img.title}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      loading="lazy"
                    />
                  </button>
                );
              })}
            </div>
          </div>
        ) : (
          /* Grid View Mode */
          <div style={{
            padding: '1.5rem',
            overflowY: 'auto',
            maxHeight: '75vh',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '16px'
          }}>
            {BONITAA_OFFICE_IMAGES.map((img, idx) => (
              <div
                key={img.id}
                onClick={() => {
                  setCurrentIndex(idx);
                  setViewMode('slideshow');
                }}
                style={{
                  background: '#181818',
                  border: '1px solid rgba(201, 168, 106, 0.15)',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  cursor: 'pointer',
                  transition: 'transform 0.2s, border-color 0.2s'
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.transform = 'translateY(-3px)';
                  e.currentTarget.style.borderColor = '#C9A86A';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.transform = 'none';
                  e.currentTarget.style.borderColor = 'rgba(201, 168, 106, 0.15)';
                }}
              >
                <div style={{ width: '100%', height: '170px', overflow: 'hidden' }}>
                  <img
                    src={img.src}
                    alt={img.title}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    loading="lazy"
                  />
                </div>
                <div style={{ padding: '10px 12px' }}>
                  <h4 style={{ color: '#FFFFFF', fontSize: '0.9rem', margin: 0, fontWeight: 600 }}>{img.title}</h4>
                  <p style={{ color: '#C9A86A', fontSize: '0.75rem', margin: '4px 0 0', opacity: 0.85 }}>{img.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.98); }
          to { opacity: 1; transform: scale(1); }
        }
        @keyframes imageFadeIn {
          from { opacity: 0.6; }
          to { opacity: 1; }
        }
      `}</style>
    </div>
  );
}

