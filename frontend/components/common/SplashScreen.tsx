"use client"

import { useEffect, useState } from "react"

interface SplashScreenProps {
  onComplete: () => void
  show: boolean
}

/**
 * Lightweight CSS-only splash screen with iris reveal effect.
 * 
 * Features:
 * - Pure CSS animations (no Framer Motion)
 * - 1.5s total duration (fast and captivating)
 * - Iris open effect from center
 * - GPU-accelerated transforms
 * - <50KB overhead
 * 
 * Animation sequence:
 * 1. Iris opens from center (0-0.5s)
 * 2. Logo fades in with subtle glow (0.3-1s)
 * 3. Brief hold (1-1.3s)
 * 4. Fade out (1.3-1.5s)
 * 
 * @param onComplete - Callback when animation completes
 * @param show - Whether to display the splash screen
 */
export function SplashScreen({ onComplete, show }: SplashScreenProps) {
  // Only rendered client-side (after the wrapper's effect), so reading the
  // class list directly is safe and avoids the wrong-logo flash a
  // mount-time effect caused.
  const [isLight] = useState(
    () => typeof document !== "undefined" && document.documentElement.classList.contains("light")
  )

  useEffect(() => {
    if (show) {
      const timer = setTimeout(() => {
        onComplete()
      }, 1500) // 1.5s total duration

      return () => clearTimeout(timer)
    }
  }, [show, onComplete])

  if (!show) return null

  // Stacked lockup for the centered brand moment: Asset 15 (light text on
  // near-black) / Asset 20-black (ink text on paper). Both ~square.
  const logo = isLight
    ? {
        src: "/prioritech-logo-splash-light.webp",
        srcSet: "/prioritech-logo-splash-light-450w.webp 450w, /prioritech-logo-splash-light-900w.webp 900w, /prioritech-logo-splash-light.webp 1481w",
        width: 909,
        height: 1083,
      }
    : {
        src: "/prioritech-logo-splash.webp",
        srcSet: "/prioritech-logo-splash-450w.webp 450w, /prioritech-logo-splash-900w.webp 900w, /prioritech-logo-splash.webp 1481w",
        width: 970,
        height: 1070,
      }

  return (
    <div className="splash-screen-container">
      {/* Iris reveal overlay */}
      <div className="splash-iris" />
      
      {/* Background with subtle gradient */}
      <div className="splash-background">
        <div className="splash-gradient" />
      </div>
      
      {/* Logo container */}
      <div className="splash-content">
        <div className="splash-logo-wrapper">
          <img
            {...logo}
            alt="Prioritech Indonesia Optima — Progress. Precision. Prioritech."
            sizes="(max-width: 360px) 70vw, (max-width: 640px) 60vw, (max-width: 1024px) 45vw, 420px"
            className="splash-logo"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
      
      <style jsx>{`
        .splash-screen-container {
          position: fixed;
          inset: 0;
          z-index: 50;
          overflow: hidden;
          pointer-events: none;
        }
        
        .splash-background {
          position: absolute;
          inset: 0;
          background-color: var(--background, #0a0a0a);
          animation: splash-fade-out 0.3s ease-in 1.2s forwards;
        }
        
        .splash-gradient {
          position: absolute;
          inset: 0;
          background: radial-gradient(
            circle at center,
            rgba(218, 165, 32, 0.12) 0%,
            rgba(218, 165, 32, 0.06) 30%,
            transparent 70%
          );
          animation: splash-pulse 2s ease-in-out infinite;
        }
        
        .splash-iris {
          position: absolute;
          inset: 0;
          background-color: var(--background, #0a0a0a);
          clip-path: circle(0% at center);
          animation: iris-open 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
          will-change: clip-path;
        }
        
        .splash-content {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: splash-fade-out 0.2s ease-in 1.3s forwards;
        }

        .splash-logo-wrapper {
          position: relative;
          width: 100%;
          max-width: 420px;
          display: flex;
          justify-content: center;
          opacity: 0;
          transform: scale(0.95);
          animation: logo-reveal 0.7s cubic-bezier(0.4, 0, 0.2, 1) 0.3s forwards;
          will-change: opacity, transform;
        }

        /* Fluid logo sizing — stacked lockup scales on width AND height so it
           never overflows short/landscape viewports */
        .splash-logo {
          width: clamp(200px, 60vw, 420px);
          max-width: 100%;
          max-height: 62vh;
          height: auto;
          filter: drop-shadow(0 0 20px rgba(218, 165, 32, 0.3));
        }

        /* Slightly tighter on landscape phones so logo fits above keyboard area */
        @media (orientation: landscape) and (max-height: 500px) {
          .splash-logo {
            width: clamp(160px, 34vh, 320px);
            max-height: 70vh;
          }
        }
        
        @keyframes iris-open {
          0% {
            clip-path: circle(0% at center);
          }
          100% {
            clip-path: circle(150% at center);
          }
        }
        
        @keyframes logo-reveal {
          0% {
            opacity: 0;
            transform: scale(0.95);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        
        @keyframes splash-fade-out {
          0% {
            opacity: 1;
          }
          100% {
            opacity: 0;
          }
        }
        
        @keyframes splash-pulse {
          0%, 100% {
            opacity: 0.6;
            transform: scale(1);
          }
          50% {
            opacity: 1;
            transform: scale(1.05);
          }
        }
        
        @media (prefers-reduced-motion: reduce) {
          .splash-iris,
          .splash-logo-wrapper,
          .splash-background,
          .splash-content,
          .splash-gradient {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
          }
        }
      `}</style>
    </div>
  )
}
