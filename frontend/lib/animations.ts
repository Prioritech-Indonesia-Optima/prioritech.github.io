/**
 * Lightweight animation utilities to replace Framer Motion.
 * 
 * Provides hooks and helpers for common animations using Intersection Observer
 * and CSS transforms. GPU-accelerated and performant.
 */

import { useEffect, useRef, useState, RefObject } from 'react'

/**
 * Hook to detect when an element is in viewport.
 * Uses Intersection Observer for efficient visibility detection.
 * 
 * @param options - Intersection Observer options
 * @returns [ref, isInView] - Ref to attach to element and visibility state
 */
export function useInView(options?: IntersectionObserverInit): [RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting)
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px',
        ...options,
      }
    )

    observer.observe(element)

    return () => {
      observer.disconnect()
    }
  }, [options])

  return [ref, isInView]
}

/**
 * Hook for parallax scrolling effect.
 * Returns a transform value based on scroll position.
 * 
 * @param speed - Parallax speed multiplier (default: 0.5)
 * @returns Transform Y value
 */
export function useParallax(speed: number = 0.5): string {
  const [offsetY, setOffsetY] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      setOffsetY(window.scrollY * speed)
    }

    // Use passive listener for better scroll performance
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [speed])

  return `translateY(${offsetY}px)`
}

/**
 * Hook for scroll progress (0-1).
 * Useful for progress bars and scroll-based animations.
 * 
 * @returns Scroll progress as a number between 0 and 1
 */
export function useScrollProgress(): number {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight
      const scrollTop = window.scrollY
      const scrollableHeight = documentHeight - windowHeight
      const scrollProgress = scrollableHeight > 0 ? scrollTop / scrollableHeight : 0

      setProgress(Math.min(Math.max(scrollProgress, 0), 1))
    }

    // Throttle scroll event to every 16ms (60fps)
    let ticking = false
    const throttledHandleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          handleScroll()
          ticking = false
        })
        ticking = true
      }
    }

    window.addEventListener('scroll', throttledHandleScroll, { passive: true })
    handleScroll() // Initial calculation

    return () => {
      window.removeEventListener('scroll', throttledHandleScroll)
    }
  }, [])

  return progress
}

/**
 * CSS class names for common animations.
 * Use these with Tailwind or custom CSS.
 */
export const animationClasses = {
  fadeIn: 'animate-fade-in',
  fadeUp: 'animate-fade-up',
  scaleIn: 'animate-scale-in',
  slideInLeft: 'animate-slide-in-left',
  slideInRight: 'animate-slide-in-right',
} as const

/**
 * Helper to generate reveal animation style.
 * Apply to elements that should animate when in view.
 * 
 * @param isInView - Whether element is in viewport
 * @param delay - Animation delay in milliseconds
 * @returns Style object for reveal animation
 */
export function getRevealStyle(isInView: boolean, delay: number = 0) {
  return {
    opacity: isInView ? 1 : 0,
    transform: isInView ? 'translateY(0)' : 'translateY(20px)',
    transition: `opacity 0.6s ease-out ${delay}ms, transform 0.6s ease-out ${delay}ms`,
  }
}

/**
 * Hook for scroll-based navbar behavior.
 * Returns whether navbar should be in "scrolled" state.
 * 
 * @param threshold - Scroll threshold in pixels (default: 50)
 * @returns Whether scrolled past threshold
 */
export function useScrolled(threshold: number = 50): boolean {
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > threshold)
    }

    // Debounce for performance
    let timeoutId: NodeJS.Timeout
    const debouncedHandleScroll = () => {
      clearTimeout(timeoutId)
      timeoutId = setTimeout(handleScroll, 16) // ~60fps
    }

    window.addEventListener('scroll', debouncedHandleScroll, { passive: true })
    handleScroll() // Initial check

    return () => {
      window.removeEventListener('scroll', debouncedHandleScroll)
      clearTimeout(timeoutId)
    }
  }, [threshold])

  return isScrolled
}

/**
 * Hook for "one gesture = one stage" scroll telling.
 *
 * On fine-pointer devices (mouse/trackpad) a wheel gesture advances the page
 * one `[data-scene-step]` section at a time: short stage sections snap on any
 * gesture, while tall content sections scroll natively until their top or
 * bottom edge, then hand off to the neighbouring section with a smooth scroll.
 * Trackpad momentum is absorbed during the transition so one flick never
 * skips two stages.
 *
 * Touch devices keep native momentum scrolling, and users who prefer reduced
 * motion get plain native scrolling — no scroll-jacking.
 *
 * @param selector - Sections to snap between (default: all scene steps)
 */
export function useStageScroll(selector: string = '[data-scene-step]'): void {
  useEffect(() => {
    if (typeof window === 'undefined') return
    // Touch/coarse pointers keep native momentum scrolling.
    if (!window.matchMedia('(pointer: fine)').matches) return
    // Motion-sensitive users get plain native scrolling (no scroll-jacking).
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const sections = Array.from(document.querySelectorAll<HTMLElement>(selector))
    if (sections.length < 2) return

    let tops: number[] = []
    let heights: number[] = []
    const measure = () => {
      const scrollY = window.scrollY
      tops = sections.map((el) => el.getBoundingClientRect().top + scrollY)
      heights = sections.map((el) => el.offsetHeight)
    }
    measure()

    let navigating = false
    let navTimer: NodeJS.Timeout | undefined
    let acc = 0
    let accTimer: NodeJS.Timeout | undefined

    const release = () => {
      navigating = false
      if (navTimer) clearTimeout(navTimer)
    }

    const goTo = (index: number) => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight
      const target = Math.max(0, Math.min(maxScroll, tops[index]))
      navigating = true
      if (navTimer) clearTimeout(navTimer)
      window.scrollTo({ top: target, behavior: 'smooth' })
      // scrollend releases the lock where supported; the timer is the fallback.
      navTimer = setTimeout(release, 900)
    }

    const onWheel = (e: WheelEvent) => {
      if (navigating) {
        // Absorb trackpad momentum so one gesture never skips two stages.
        e.preventDefault()
        return
      }
      const unit = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? window.innerHeight : 1
      const delta = e.deltaY * unit
      acc += delta
      if (accTimer) clearTimeout(accTimer)
      accTimer = setTimeout(() => { acc = 0 }, 180)

      // One notch (~100px) or a small trackpad flick triggers the advance.
      if (Math.abs(acc) < 60) return

      const y = window.scrollY
      let idx = 0
      for (let i = 0; i < tops.length; i++) {
        if (y >= tops[i] - 4) idx = i
      }
      const vh = window.innerHeight
      // Short "stage" sections snap anywhere; tall sections snap only near
      // their edges so their content is never skipped.
      const short = heights[idx] <= vh * 1.25
      let next = -1
      if (delta > 0) {
        if (idx < sections.length - 1 && (short || y >= tops[idx] + heights[idx] - vh * 0.65)) next = idx + 1
      } else if (idx > 0 && (short || y <= tops[idx] + vh * 0.35)) {
        next = idx - 1
      }
      if (next < 0) return
      e.preventDefault()
      acc = 0
      goTo(next)
    }

    window.addEventListener('wheel', onWheel, { passive: false })
    if ('onscrollend' in window) {
      window.addEventListener('scrollend', release)
    }
    let resizeRaf = 0
    const onResize = () => {
      cancelAnimationFrame(resizeRaf)
      resizeRaf = requestAnimationFrame(measure)
    }
    window.addEventListener('resize', onResize)
    const ro = new ResizeObserver(onResize)
    ro.observe(document.documentElement)
    document.fonts?.ready.then(measure).catch(() => {})

    return () => {
      window.removeEventListener('wheel', onWheel)
      if ('onscrollend' in window) {
        window.removeEventListener('scrollend', release)
      }
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(resizeRaf)
      if (accTimer) clearTimeout(accTimer)
      if (navTimer) clearTimeout(navTimer)
      ro.disconnect()
    }
  }, [selector])
}

/**
 * Hook for typewriter effect.
 * Reveals text character by character.
 * 
 * @param text - Full text to reveal
 * @param speed - Characters per second (default: 20)
 * @returns Current displayed text
 */
/**
 * Magnetic hover effect — element gently follows the cursor when near it.
 * Returns a ref to attach and a style object with the current translate.
 *
 * @param strength - Pull strength (0-1). 0.3 is subtle, 0.6 noticeable.
 * @param radius - Activation radius in pixels.
 */
export function useMagneticHover<T extends HTMLElement = HTMLDivElement>(
  strength: number = 0.3,
  radius: number = 120
): {
  ref: RefObject<T | null>
  style: React.CSSProperties
} {
  const ref = useRef<T>(null)
  const [offset, setOffset] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return

    // Skip on touch devices (no hover) and reduced motion users
    if (typeof window !== 'undefined') {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      if (window.matchMedia('(hover: none)').matches) return
    }

    let frame = 0
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width / 2
      const cy = rect.top + rect.height / 2
      const dx = e.clientX - cx
      const dy = e.clientY - cy
      const dist = Math.sqrt(dx * dx + dy * dy)
      if (dist > radius) {
        if (offset.x !== 0 || offset.y !== 0) setOffset({ x: 0, y: 0 })
        return
      }
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        setOffset({ x: dx * strength, y: dy * strength })
      })
    }

    const handleLeave = () => {
      cancelAnimationFrame(frame)
      setOffset({ x: 0, y: 0 })
    }

    window.addEventListener('mousemove', handleMove, { passive: true })
    el.addEventListener('mouseleave', handleLeave)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
      cancelAnimationFrame(frame)
    }
  }, [strength, radius, offset.x, offset.y])

  return {
    ref,
    style: {
      transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
      transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      willChange: 'transform',
    },
  }
}

/**
 * Smooth scroll to top with reduced-motion fallback.
 */
export function scrollToTop(): void {
  if (typeof window === 'undefined') return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
}

export function useTypewriter(text: string, speed: number = 20): string {
  const [displayedText, setDisplayedText] = useState('')

  useEffect(() => {
    let currentIndex = 0
    const intervalMs = 1000 / speed

    const interval = setInterval(() => {
      if (currentIndex <= text.length) {
        setDisplayedText(text.slice(0, currentIndex))
        currentIndex++
      } else {
        clearInterval(interval)
      }
    }, intervalMs)

    return () => {
      clearInterval(interval)
    }
  }, [text, speed])

  return displayedText
}
