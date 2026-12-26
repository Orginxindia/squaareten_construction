import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import BonitaPortfolioModal from './BonitaPortfolioModal';
import karuppiahNagarPhase2Img from '../assets/Karuppiah Nagar Phase 02.jpg';

gsap.registerPlugin(ScrollTrigger);

// 5 Slides with complete metadata and tab linkage
const SHOWCASE_SLIDES = [
  {
    id: 'bonitaa-corporate-office',
    num: '01',
    tabLabel: 'Bonitaa Corporate Office',
    tabBadge: '✨ 17 Photos',
    img: '/assets/images/banner-bonitaa-corporate-office.jpg',
    alt: 'Bonitaa Skin and Hair Care Corporate Office Interior Portfolio — Coimbatore',
    isModalTrigger: true,
    badgeText: 'Explore 17 Photos'
  },
  {
    id: 'gated-communities-plots',
    num: '02',
    tabLabel: 'Karuppiah Nagar Enclave',
    tabBadge: 'Plots & Land',
    img: '/assets/images/plots-slide-1.png',
    alt: 'Invest In Land — Gated Communities & Strategic Land',
    path: '/projects/karuppiah-nagar',
    badgeText: 'Explore Layout'
  },
  {
    id: 'karuppiah-nagar-phase-02',
    num: '03',
    tabLabel: 'Karuppiah Nagar Phase 2',
    tabBadge: 'New Plots',
    img: karuppiahNagarPhase2Img,
    alt: 'Karuppiah Nagar Phase 02 — Premium Residential Plots for Sale, Podhumbu II Bit Village, Madurai North',
    path: '/projects/karuppiah-nagar',
    badgeText: 'Explore Phase 2'
  },
  {
    id: 'we-design-your-home',
    num: '04',
    tabLabel: 'We Design Your Home',
    tabBadge: 'Turnkey Design',
    img: '/assets/images/banner-we-design-your-home.jpg',
    alt: 'We Design Your Home — From Concept to Creation',
    path: '/consultancy',
    badgeText: 'Consult Us'
  },
  {
    id: 'we-are-hiring-engineer',
    num: '05',
    tabLabel: 'We Are Hiring',
    tabBadge: 'Careers',
    img: '/assets/images/banner-we-are-hiring.jpg',
    alt: 'We Are Hiring — Civil Site Engineer',
    path: '/careers',
    badgeText: 'Apply Now'
  }
];

// 5-second interval for automatic slideshow rotation
const SLIDE_INTERVAL_MS = 5000;

export default function PlotsShowcase() {
  const sectionRef = useRef(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isBonitaModalOpen, setIsBonitaModalOpen] = useState(false);
  const touchStartX = useRef(null);

  // 5-second automatic slideshow rotation (resets when slide changes manually)
  useEffect(() => {
    if (isPaused || isBonitaModalOpen) return;

    const interval = setInterval(() => {
      setCurrentSlide(prev => (prev + 1) % SHOWCASE_SLIDES.length);
    }, SLIDE_INTERVAL_MS);

    return () => clearInterval(interval);
  }, [currentSlide, isPaused, isBonitaModalOpen]);

  const handlePrev = useCallback(() => {
    setCurrentSlide(prev => (prev === 0 ? SHOWCASE_SLIDES.length - 1 : prev - 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentSlide(prev => (prev + 1) % SHOWCASE_SLIDES.length);
  }, []);

  // Bottom tab click handler: switches slide immediately
  const handleTabClick = (idx, isModalTrigger) => {
    if (idx === currentSlide && isModalTrigger) {
      setIsBonitaModalOpen(true);
    } else {
      setCurrentSlide(idx);
    }
  };

  // Touch swipe support for mobile
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  // Entrance animations via GSAP
  useEffect(() => {
    if (!sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.plots-showcase__header-new',
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%'
          }
        }
      );

      gsap.fromTo(
        '.plots-showcase__carousel-wrapper',
        { opacity: 0, scale: 0.98 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const activeSlideData = SHOWCASE_SLIDES[currentSlide];

  return (
    <section className="plots-showcase-section-new" ref={sectionRef} id="plots-showcase">
      <div className="plots-showcase__header-new">
        <div className="container">
          <span className="section__label">Plots & Enclaves</span>
          <h2 className="section__title">Gated Communities & Strategic Land</h2>
          <p className="plots-showcase__subtitle-new">
            Discover our luxury villa layouts, turnkey interior portfolios, and premium plotting landmarks across South India.
          </p>
        </div>
      </div>

      {/* Main Full-Width Visual Showcase (Responsive Clamp Frame) */}
      <div
        className="plots-showcase__carousel-wrapper"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div className="plots-showcase__slides-track">
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <div
                key={slide.id}
                className={`plots-showcase__slide-bg ${isActive ? 'is-active' : ''}`}
                aria-hidden={!isActive}
              >
                {/* Ambient blurred backdrop in the background matching banner colors */}
                <img
                  src={slide.img}
                  alt=""
                  aria-hidden="true"
                  className="plots-showcase__ambient-backdrop"
                  loading="lazy"
                  decoding="async"
                />

                {/* Foreground Banner Content */}
                {slide.isModalTrigger ? (
                  <div
                    onClick={() => setIsBonitaModalOpen(true)}
                    className="plots-showcase__slide-link"
                    title={slide.alt}
                    role="button"
                    tabIndex={isActive ? 0 : -1}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') setIsBonitaModalOpen(true);
                    }}
                  >
                    <img
                      src={slide.img}
                      alt={slide.alt}
                      className="plots-showcase__bg-img-active"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />

                    {/* Glowing hotspot over the golden CLICK HERE button on the poster */}
                    <div
                      className="bonita-button-hotspot"
                      title="Click to view all 17 interior photos"
                      role="button"
                      tabIndex={isActive ? 0 : -1}
                    />
                  </div>
                ) : (
                  <Link
                    to={slide.path}
                    className="plots-showcase__slide-link"
                    title={slide.alt}
                    tabIndex={isActive ? 0 : -1}
                  >
                    <img
                      src={slide.img}
                      alt={slide.alt}
                      className="plots-showcase__bg-img-active"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      decoding="async"
                    />
                  </Link>
                )}

                {/* Subtle blueprint grid overlay */}
                <div className="plots-showcase__bg-blueprint-lines" />
              </div>
            );
          })}
        </div>

        {/* Previous Navigation Arrow */}
        <button
          type="button"
          className="plots-showcase__nav-arrow plots-showcase__nav-arrow--prev"
          onClick={handlePrev}
          aria-label="Previous Slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        {/* Next Navigation Arrow */}
        <button
          type="button"
          className="plots-showcase__nav-arrow plots-showcase__nav-arrow--next"
          onClick={handleNext}
          aria-label="Next Slide"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>

        {/* Navigation Dots Indicator */}
        <div className="plots-showcase__dots" role="tablist" aria-label="Slide navigation">
          {SHOWCASE_SLIDES.map((slide, idx) => {
            const isActive = idx === currentSlide;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                aria-label={`Go to slide ${idx + 1}: ${slide.tabLabel}`}
                className={`plots-showcase__dot ${isActive ? 'is-active' : ''}`}
                onClick={() => setCurrentSlide(idx)}
              />
            );
          })}
        </div>

        {/* Slideshow Progress Bar */}
        <div className="plots-showcase__progress-bar-container">
          <div
            className="plots-showcase__progress-bar"
            style={{
              width: `${((currentSlide + 1) / SHOWCASE_SLIDES.length) * 100}%`,
              transition: 'width 0.4s ease'
            }}
          />
        </div>

        {/* Floating Action Callout Badge on Current Slide */}
        <div className="plots-showcase__content-card-simple">
          {activeSlideData.isModalTrigger ? (
            <button
              type="button"
              onClick={() => setIsBonitaModalOpen(true)}
              className="btn plots-showcase__more-details-btn"
              style={{ cursor: 'pointer', border: 'none' }}
              title="Open full 17-photo gallery"
            >
              <span>{activeSlideData.badgeText}</span>
              <span>➔</span>
            </button>
          ) : (
            <Link
              to={activeSlideData.path}
              className="btn plots-showcase__more-details-btn"
              title={activeSlideData.alt}
            >
              <span>{activeSlideData.badgeText}</span>
              <span>➔</span>
            </Link>
          )}
        </div>
      </div>

      {/* ============================================================
          Slideshow Below Bar: Interactive Tabs directly switching slides
          ============================================================ */}
      <div className="plots-showcase__tabs-container">
        <div className="container">
          <div className="plots-showcase__tabs-inner">
            {SHOWCASE_SLIDES.map((slide, idx) => {
              const isActive = idx === currentSlide;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleTabClick(idx, slide.isModalTrigger)}
                  className={`plots-showcase__tab-btn ${isActive ? 'is-active' : ''}`}
                  aria-selected={isActive}
                  role="tab"
                  title={slide.alt}
                >
                  {isActive && <span className="plots-showcase__tab-live-dot" />}
                  <span className="plots-showcase__tab-num">{slide.num}</span>
                  <span>{slide.tabLabel}</span>
                  <span className="plots-showcase__tab-badge">{slide.tabBadge}</span>
                </button>
              );
            })}

            {/* Play / Pause Rotation Toggle */}
            <button
              type="button"
              onClick={() => setIsPaused(prev => !prev)}
              className="plots-showcase__control-btn"
              title={isPaused ? 'Resume 5-second automatic slideshow' : 'Pause automatic rotation'}
            >
              {isPaused ? (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="5 3 19 12 5 21 5 3" />
                  </svg>
                  <span>Play</span>
                </>
              ) : (
                <>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <rect x="6" y="4" width="4" height="16" />
                    <rect x="14" y="4" width="4" height="16" />
                  </svg>
                  <span>5s Auto</span>
                </>
              )}
            </button>

            {/* View All Projects Direct Link */}
            <Link
              to="/projects"
              className="plots-showcase__tab-btn plots-showcase__tab-link"
              title="Browse full construction and plotting portfolio"
            >
              <span>All Projects</span>
              <span>➔</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Full Interior Portfolio Modal for Bonitaa Corporate Office */}
      <BonitaPortfolioModal
        isOpen={isBonitaModalOpen}
        onClose={() => setIsBonitaModalOpen(false)}
      />
    </section>
  );
}
