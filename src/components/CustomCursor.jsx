/* ============================================================
   CURSOR — Custom Premium Cursor (Desktop Only)
   Direct DOM version with zero React re-renders on mousemove
   Runs at full display refresh rate with smooth trailing follower
   ============================================================ */
import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const circleRef = useRef(null);

  useEffect(() => {
    // Only enable on desktop with fine mouse pointer
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    const isMobile = window.innerWidth < 1024;
    const hasFinePointer = window.matchMedia && window.matchMedia('(pointer: fine)').matches;

    if (isTouch || isMobile || !hasFinePointer) {
      return;
    }

    const dot = dotRef.current;
    const circle = circleRef.current;
    if (!dot || !circle) return;

    // Add class to html & body
    document.documentElement.classList.add('has-custom-cursor');
    document.body.classList.add('has-custom-cursor');

    // Create inline styles for cursors dynamically
    let style = document.getElementById('custom-cursor-style');
    if (!style) {
      style = document.createElement('style');
      style.id = 'custom-cursor-style';
      style.textContent = `
        @media (pointer: fine) {
          html.has-custom-cursor,
          html.has-custom-cursor body,
          html.has-custom-cursor a,
          html.has-custom-cursor button,
          html.has-custom-cursor [role="button"],
          html.has-custom-cursor .btn {
            cursor: none !important;
          }
          html.has-custom-cursor input,
          html.has-custom-cursor textarea,
          html.has-custom-cursor select {
            cursor: text !important;
          }
        }
        
        .cursor-dot {
          position: fixed;
          top: 0;
          left: 0;
          width: 7px;
          height: 7px;
          background: #c9a86a;
          border-radius: 50%;
          pointer-events: none !important;
          z-index: 100000;
          transform: translate(-50%, -50%);
          will-change: transform;
          opacity: 0;
          transition: opacity 0.2s ease;
          box-shadow: 0 0 8px rgba(201, 168, 106, 0.8);
        }
        
        .cursor-circle {
          position: fixed;
          top: 0;
          left: 0;
          width: 38px;
          height: 38px;
          border: 1.5px solid rgba(201, 168, 106, 0.55);
          border-radius: 50%;
          pointer-events: none !important;
          z-index: 99999;
          transform: translate(-50%, -50%);
          will-change: transform;
          opacity: 0;
          transition: 
            width 0.25s cubic-bezier(0.16, 1, 0.3, 1),
            height 0.25s cubic-bezier(0.16, 1, 0.3, 1),
            opacity 0.25s ease,
            border-color 0.25s ease,
            background-color 0.25s ease;
        }
        
        .cursor-circle.is-hovering {
          width: 56px;
          height: 56px;
          opacity: 0.8 !important;
          border-color: #e5c98e;
          background-color: rgba(201, 168, 106, 0.08);
        }
        
        .cursor-circle.is-clicking {
          width: 26px;
          height: 26px;
          opacity: 0.95 !important;
          border-color: #ffd700;
          background-color: rgba(201, 168, 106, 0.2);
        }
      `;
      document.head.appendChild(style);
    }

    let mouseX = -100;
    let mouseY = -100;
    let circleX = -100;
    let circleY = -100;
    let isInitialized = false;
    let rafId = null;

    // Direct synchronous transform on mouse move for zero lag
    const onMouseMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;

      if (!isInitialized) {
        circleX = mouseX;
        circleY = mouseY;
        isInitialized = true;
        dot.style.opacity = '1';
        circle.style.opacity = '0.5';
      }

      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%)`;
      if (dot.style.opacity !== '1') {
        dot.style.opacity = '1';
      }
      if (circle.style.opacity === '0') {
        circle.style.opacity = '0.5';
      }
    };

    // RAF loop for smooth trailing follower ring
    const render = () => {
      if (isInitialized) {
        circleX += (mouseX - circleX) * 0.18;
        circleY += (mouseY - circleY) * 0.18;
        circle.style.transform = `translate3d(${circleX}px, ${circleY}px, 0) translate(-50%, -50%)`;
      }
      rafId = requestAnimationFrame(render);
    };

    // Delegated hover detection without React state changes
    const onMouseOver = (e) => {
      const target = e.target;
      if (target && target.closest) {
        const isInteractive = target.closest(
          'a, button, .btn, .carousel__arrow, .carousel__dot, .service-card, .navbar__link, [data-hover-cursor], .plots-showcase__tab-btn, [role="button"]'
        );
        if (isInteractive) {
          circle.classList.add('is-hovering');
        }
      }
    };

    const onMouseOut = (e) => {
      const target = e.target;
      if (target && target.closest) {
        const isInteractive = target.closest(
          'a, button, .btn, .carousel__arrow, .carousel__dot, .service-card, .navbar__link, [data-hover-cursor], .plots-showcase__tab-btn, [role="button"]'
        );
        if (isInteractive) {
          circle.classList.remove('is-hovering');
        }
      }
    };

    const onMouseDown = () => circle.classList.add('is-clicking');
    const onMouseUp = () => circle.classList.remove('is-clicking');

    const onMouseLeaveDoc = () => {
      dot.style.opacity = '0';
      circle.style.opacity = '0';
    };

    const onMouseEnterDoc = () => {
      if (isInitialized) {
        dot.style.opacity = '1';
        circle.style.opacity = '0.5';
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', onMouseOver, { passive: true });
    window.addEventListener('mouseout', onMouseOut, { passive: true });
    window.addEventListener('mousedown', onMouseDown, { passive: true });
    window.addEventListener('mouseup', onMouseUp, { passive: true });
    document.addEventListener('mouseleave', onMouseLeaveDoc);
    document.addEventListener('mouseenter', onMouseEnterDoc);

    rafId = requestAnimationFrame(render);

    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      document.body.classList.remove('has-custom-cursor');
      const s = document.getElementById('custom-cursor-style');
      if (s) s.remove();

      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
      window.removeEventListener('mouseout', onMouseOut);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      document.removeEventListener('mouseleave', onMouseLeaveDoc);
      document.removeEventListener('mouseenter', onMouseEnterDoc);

      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []); // Run ONCE on mount, NEVER teardown on hover/click!

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={circleRef} className="cursor-circle" />
    </>
  );
}
