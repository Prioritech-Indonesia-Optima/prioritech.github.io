"use client"

import React, { createContext, useContext, useSyncExternalStore, useCallback } from "react"
import { MotionConfig } from "framer-motion"

const THEME_EVENT = "prioritech-theme-change"

// The inline script in app/layout.tsx applies the .light class before React
// hydrates, so the class list is already correct on the client. Reading it
// synchronously (with a stable server snapshot) avoids the dark→light flash
// that a mount-time useEffect correction caused.
function subscribe(callback: () => void): () => void {
  window.addEventListener(THEME_EVENT, callback)
  return () => window.removeEventListener(THEME_EVENT, callback)
}

function getThemeSnapshot(): "dark" | "light" {
  return document.documentElement.classList.contains("light") ? "light" : "dark"
}

function getThemeServerSnapshot(): "dark" | "light" {
  return "dark"
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useSyncExternalStore(subscribe, getThemeSnapshot, getThemeServerSnapshot)

  const toggle = useCallback(() => {
    const next = getThemeSnapshot() === "dark" ? "light" : "dark"
    localStorage.setItem("prioritech-theme", next)
    document.documentElement.classList.toggle("light", next === "light")
    window.dispatchEvent(new Event(THEME_EVENT))
  }, [])

  return (
    <ThemeContext.Provider value={{ theme, toggle }}>
      {/* reducedMotion="user": every framer-motion animation/whileInView reveal
          collapses to its final state for users who prefer reduced motion. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
    </ThemeContext.Provider>
  )
}

const ThemeContext = createContext<{ theme: "dark" | "light"; toggle: () => void }>({
  theme: "dark",
  toggle: () => {},
})

export function useTheme() {
  return useContext(ThemeContext)
}

export function ThemeToggle() {
  const { theme, toggle } = useTheme()
  return (
    <button
      onClick={toggle}
      className="p-2 text-foreground/50 hover:text-foreground transition-colors"
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
    >
      {theme === "dark" ? (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="5" />
          <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
        </svg>
      ) : (
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  )
}
