"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X, ArrowUpRight } from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"
import { useTheme, ThemeToggle } from "./ThemeProvider"
import { useScrolled, useScrollProgress } from "@/lib/animations"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const isScrolled = useScrolled(50)
  const scrollProgress = useScrollProgress()
  const pathname = usePathname()
  const mobileMenuRef = useRef<HTMLDivElement>(null)
  const { theme } = useTheme()

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!mobileMenuOpen) return
    const previousActive = document.activeElement as HTMLElement | null
    document.body.style.overflow = "hidden"

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileMenuOpen(false)
      if (e.key === "Tab" && mobileMenuRef.current) {
        const focusables = mobileMenuRef.current.querySelectorAll<HTMLElement>(
          'a, button, [tabindex]:not([tabindex="-1"])'
        )
        if (focusables.length === 0) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener("keydown", handleKey)
    requestAnimationFrame(() => {
      mobileMenuRef.current?.querySelector<HTMLElement>("a, button")?.focus()
    })

    return () => {
      document.body.style.overflow = ""
      document.removeEventListener("keydown", handleKey)
      previousActive?.focus()
    }
  }, [mobileMenuOpen])

  const navigation = [
    { name: "About", href: "/about" },
    { name: "Divisions", href: "/divisions" },
    { name: "Projects", href: "/projects" },
    { name: "Tech", href: "/tech" },
    { name: "Contact", href: "/contact" },
  ]

  const isActive = (href: string) => pathname.startsWith(href)

  // Theme-aware navbar logo. Designer assets (logos/new): Asset 10 = light-text
  // horizontal lockup for dark surfaces, Asset 19 = ink-text twin for paper.
  // Both share the 1481x504 native box, so themes swap without layout shift.
  // Plain <img> (not next/image): next/image strips custom srcSet in this
  // setup, and static export serves pre-generated variants as-is. Rendered at
  // ~106-129px wide, so the 450w variant covers every DPR.
  const logo = theme === "dark"
    ? {
        src: "/prioritech-logo-navbar.webp",
        srcSet: "/prioritech-logo-navbar-450w.webp 450w, /prioritech-logo-navbar-900w.webp 900w, /prioritech-logo-navbar.webp 1481w",
        width: 1481,
        height: 504,
      }
    : {
        src: "/prioritech-logo-navbar-dark.webp",
        srcSet: "/prioritech-logo-navbar-dark-450w.webp 450w, /prioritech-logo-navbar-dark-900w.webp 900w, /prioritech-logo-navbar-dark.webp 1481w",
        width: 1481,
        height: 504,
      }
  const logoSizes = "(min-width: 768px) 130px, 108px"
  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-background/80 backdrop-blur-md border-b border-border"
            : "bg-transparent border-b border-transparent"
        }`}
      >
        <div className="flex items-center justify-between gap-4 px-6 sm:px-12 lg:px-20 h-16">
          <Link href="/" className="flex items-center shrink-0" aria-label="Prioritech — home">
            <img
              {...logo}
              sizes={logoSizes}
              alt="Prioritech Indonesia Optima"
              className="h-9 w-auto md:h-11 logo-breathe"
              fetchPriority="high"
              decoding="async"
            />
          </Link>

          <nav className="hidden md:flex items-center gap-8 font-mono" aria-label="Primary">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`text-xs tracking-wide transition-colors ${
                  isActive(item.href)
                    ? "text-accent"
                    : "text-foreground/50 hover:text-foreground"
                }`}
              >
                {item.name}
              </Link>
            ))}
            <a
              href="https://code.prioritech.co.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs tracking-wide text-accent/90 hover:text-accent transition-colors"
            >
              code.prioritech
              <ArrowUpRight className="w-3 h-3" />
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              className="md:hidden text-foreground/70 p-2"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Gold scroll-progress hairline — scroll-driven, GPU-friendly scaleX */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 right-0 h-px bg-accent origin-left"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            ref={mobileMenuRef}
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="md:hidden fixed inset-0 z-50 bg-background/95 backdrop-blur-lg"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center justify-between gap-4 px-6 sm:px-12 lg:px-20 h-16">
              <img
                {...logo}
                sizes={logoSizes}
                alt="Prioritech"
                className="h-8 w-auto"
                decoding="async"
              />
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <button
                  className="text-foreground/70 p-2"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <nav
              aria-label="Mobile primary"
              className="flex flex-col items-center justify-center h-[calc(100vh-128px)] gap-8 font-mono"
            >
              {navigation.map((item, i) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={item.href}
                    className={`text-lg transition-colors ${
                      isActive(item.href) ? "text-accent" : "text-foreground/70"
                    }`}
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navigation.length * 0.05, duration: 0.3 }}
              >
                <a
                  href="https://code.prioritech.co.id"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-lg text-accent transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  code.prioritech
                  <ArrowUpRight className="w-4 h-4" />
                </a>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
