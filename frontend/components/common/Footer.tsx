"use client"

import Link from "next/link"
import { ArrowUp } from "lucide-react"

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative z-10 border-t border-border bg-background/80 backdrop-blur-sm">
      <div className="px-6 sm:px-12 lg:px-20 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono font-bold text-foreground">PRIORITECH</span>
            <span className="text-[9px] font-mono text-muted-foreground/70 tracking-wider">
              INDONESIA OPTIMA
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3 font-mono" aria-label="Footer">
            <Link href="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              About
            </Link>
            <Link href="/divisions" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Divisions
            </Link>
            <Link href="/projects" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Projects
            </Link>
            <Link href="/tech" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Tech
            </Link>
            <Link href="/contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Contact
            </Link>
            <a
              href="https://code.prioritech.co.id"
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-accent/70 hover:text-accent transition-colors"
            >
              code.prioritech ↗
            </a>
          </nav>

          <button
            type="button"
            onClick={() =>
              window.scrollTo({
                top: 0,
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
              })
            }
            className="group inline-flex items-center gap-2 text-muted-foreground hover:text-accent text-xs font-mono transition-colors"
            aria-label="Scroll to top"
          >
            TOP
            <ArrowUp className="w-3 h-3 transition-transform group-hover:-translate-y-0.5" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-border flex flex-col sm:flex-row justify-between items-center gap-2">
          <p className="text-[10px] font-mono text-foreground/25">
            © {currentYear} PT Prioritech Indonesia Optima
          </p>
          <p className="text-[10px] font-mono text-foreground/25">
            Jakarta, Indonesia
          </p>
        </div>
      </div>
    </footer>
  )
}
