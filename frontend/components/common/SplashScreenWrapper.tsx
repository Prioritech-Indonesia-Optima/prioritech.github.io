"use client"

import { useState, useEffect, useCallback } from "react"
import { SplashScreen } from "./SplashScreen"

/**
 * Wrapper component that manages splash screen display logic.
 * 
 * Shows splash screen only once per session using sessionStorage.
 * 
 * The page content is always rendered visible underneath — the splash is an
 * opaque overlay on top. Previously content sat at opacity:0 until the splash
 * finished, which blanked the first paint and delayed LCP by 1.5s+ for every
 * first-time visitor.
 */
export function SplashScreenWrapper({ children }: { children: React.ReactNode }) {
  const [showSplash, setShowSplash] = useState(false)

  useEffect(() => {
    // Check if splash has been shown this session
    const hasShownSplash = sessionStorage.getItem("prioritech-splash-shown")

    // For development, always show splash (remove this line for production)
    const forceShow = process.env.NODE_ENV === "development"

    if (!hasShownSplash || forceShow) {
      setShowSplash(true)
      if (!forceShow) {
        sessionStorage.setItem("prioritech-splash-shown", "true")
      }
    }
  }, [])

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false)
  }, [])

  return (
    <>
      {children}
      {showSplash && <SplashScreen show={showSplash} onComplete={handleSplashComplete} />}
    </>
  )
}

