"use client"

import Link from "next/link"
import { ArrowUp, ArrowUpRight } from "lucide-react"
import { useTheme } from "./ThemeProvider"
import { scrollToTop } from "@/lib/animations"

export function Footer() {
  const currentYear = new Date().getFullYear()
  const { theme } = useTheme()

  // Theme-aware footer logo — horizontal wordmark (1868x301). Designer assets:
  // Asset 7 (light text) for dark mode, Asset 18 (ink text) for paper.
  // Rendered ~174-199px wide, so 450w covers DPR 2 and 900w covers DPR 3.
  const logo = theme === "dark"
    ? {
        src: "/prioritech-logo-footer.webp",
        srcSet: "/prioritech-logo-footer-450w.webp 450w, /prioritech-logo-footer-900w.webp 900w, /prioritech-logo-footer-1800w.webp 1800w",
        width: 1868,
        height: 301,
      }
    : {
        src: "/prioritech-logo-footer-dark.webp",
        srcSet: "/prioritech-logo-footer-dark-450w.webp 450w, /prioritech-logo-footer-dark-900w.webp 900w, /prioritech-logo-footer-dark-1800w.webp 1800w",
        width: 1868,
        height: 301,
      }

  return (
    <footer className="relative z-10 border-t border-border bg-background/80 backdrop-blur-sm">
      {/* Idle shimmer along the top hairline — slow gold drift, CSS-only */}
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px hairline-shimmer" />

      <div className="px-6 sm:px-12 lg:px-20 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <Link href="/" className="inline-flex items-center w-fit" aria-label="Prioritech — home">
            <img
              {...logo}
              sizes="(min-width: 768px) 200px, 172px"
              alt="Prioritech Indonesia Optima — Progress. Precision. Prioritech."
              className="h-7 w-auto md:h-8"
              loading="lazy"
              decoding="async"
            />
          </Link>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono" aria-label="Footer">
            <Link href="/about" className="text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/divisions" className="text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              Divisions
            </Link>
            <Link href="/projects" className="text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </Link>
            <Link href="/tech" className="text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              Tech
            </Link>
            <Link href="/contact" className="text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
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

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-accent text-xs font-mono transition-colors"
            aria-label="Scroll to top"
          >
            TOP
            <ArrowUp className="w-3 h-3 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-xs font-mono text-muted-foreground">
            © {currentYear} PT Prioritech Indonesia Optima
          </p>
          <p className="text-xs font-mono text-muted-foreground">
            Jakarta, Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}
