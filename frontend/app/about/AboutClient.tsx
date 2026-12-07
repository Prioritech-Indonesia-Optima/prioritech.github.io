"use client"

import { Suspense, lazy } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/common/Navbar"
import { PageScene } from "@/components/three/PageScene"
import { easing, duration } from "@/lib/motion"

const Footer = lazy(() => import("@/components/common/Footer").then((m) => ({ default: m.Footer })))

const PRINCIPLES = [
  { num: "01", title: "Production first", desc: "Everything we ship is built to run without us hovering over it. If it needs babysitting, it isn't done." },
  { num: "02", title: "Auditable by default", desc: "Every decision is traceable and every output explainable. When someone asks 'why did it do that?', there's an answer." },
  { num: "03", title: "Boring technology", desc: "We pick tools that will still be maintained in five years, not the ones trending this quarter." },
  { num: "04", title: "Small team, deep work", desc: "No account managers. No handoffs. The people who scope your system are the people who build it." },
]

const ANTI_FEATURES = [
  "We don't do slide decks. We do working software.",
  "We don't subcontract. Ever.",
  "We don't build prototypes that die in a drawer.",
  "We don't chase frameworks. We solve problems.",
]

const TIMELINE = [
  { year: "Oct 2025", event: "Registered in Jakarta. First production system shipped within six weeks." },
  { year: "Q1 2026", event: "Three flagship platforms in daily production use. Five divisions formalized." },
  { year: "Late 2026", event: "21 systems live or deployed across AI, security, markets, automation, and enterprise — industrial and edge deployments included." },
]

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: duration.slow, ease: easing.outExpo },
}

export default function AboutClient() {
  return (
    <div className="min-h-screen bg-background">
      <PageScene pageId="about" />
      <div className="fixed inset-0 z-[1] pointer-events-none vignette" />
      <Navbar />
      <main id="main-content" className="relative z-10 pt-16">

        {/* Masthead */}
        <section className="px-6 sm:px-12 lg:px-20 pt-20 sm:pt-28 pb-14 sm:pb-20">
          <motion.div {...reveal} className="text-backdrop p-8 sm:p-12 max-w-5xl">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4 mb-10 sm:mb-14">
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent">
                About
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
                Est. 2025 — Jakarta
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-mono font-bold leading-[0.95] tracking-tight mb-8">
              <span className="block">Built in Jakarta.</span>
              <span className="block text-muted-foreground">Maintained by us.</span>
            </h1>

            <p className="text-base sm:text-lg text-foreground/70 font-mono leading-relaxed max-w-xl">
              Prioritech Indonesia Optima is an engineering firm based in Jakarta.
              We design and build production-grade systems across AI, cybersecurity,
              quantitative finance, industrial automation, and enterprise software.
            </p>
            <p className="text-sm sm:text-base text-foreground/60 font-mono leading-relaxed max-w-xl mt-5">
              We started Prioritech because most software projects end at handover.
              We wanted the opposite: systems that stay understood, maintained, and
              alive long after the invoices are paid.
            </p>
          </motion.div>
        </section>

        {/* Principles — statement ledger */}
        <section className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20">
          <motion.div {...reveal} className="max-w-5xl">
            <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3 mb-2">
              <h2 className="text-xl sm:text-3xl font-mono font-bold tracking-tight leading-none pb-0.5">Principles</h2>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">Four of them</span>
            </div>

            <ol className="ink-slab">
              {PRINCIPLES.map((p) => (
                <li key={p.num} className="group border-t border-border first:border-t-0">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 px-5 sm:px-8 py-6 transition-colors duration-200 hover:bg-foreground/[0.03]">
                    <span aria-hidden="true" className="md:col-span-1 text-2xl sm:text-3xl font-mono font-bold text-foreground/10 group-hover:text-accent/30 transition-colors duration-200 leading-none">
                      {p.num}
                    </span>
                    <h3 className="md:col-span-4 text-sm sm:text-base font-mono font-semibold text-foreground/90 leading-snug">
                      {p.title}
                    </h3>
                    <p className="md:col-span-7 text-xs sm:text-sm font-mono text-foreground/70 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </section>

        {/* What we don't do — pull-quote statements */}
        <section className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20">
          <motion.div {...reveal} className="max-w-5xl">
            <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3 mb-10">
              <h2 className="text-xl sm:text-3xl font-mono font-bold tracking-tight leading-none pb-0.5">
                What we don&apos;t do
              </h2>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">By refusal</span>
            </div>

            <div className="space-y-8 sm:space-y-10">
              {ANTI_FEATURES.map((item, i) => (
                <p key={i} className="flex items-baseline gap-4 sm:gap-6 max-w-3xl">
                  <span aria-hidden="true" className="text-[10px] font-mono text-accent/60 shrink-0 pt-2">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="text-lg sm:text-2xl font-mono font-semibold leading-snug text-foreground/85">
                    {item}
                  </span>
                </p>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Timeline — ledger */}
        <section className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20">
          <motion.div {...reveal} className="max-w-5xl">
            <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3 mb-2">
              <h2 className="text-xl sm:text-3xl font-mono font-bold tracking-tight leading-none pb-0.5">Timeline</h2>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">Short memory, long horizon</span>
            </div>

            <dl className="ink-slab">
              {TIMELINE.map((t) => (
                <div key={t.year} className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-1 px-5 sm:px-8 py-6 border-t border-border first:border-t-0">
                  <dt className="md:col-span-3 text-[11px] font-mono tracking-[0.2em] uppercase text-accent md:pt-0.5">
                    {t.year}
                  </dt>
                  <dd className="md:col-span-9 text-sm font-mono text-foreground/70 leading-relaxed">
                    {t.event}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </section>

        {/* Location + quiet closing line */}
        <section className="px-6 sm:px-12 lg:px-20 pb-24 sm:pb-32">
          <motion.div {...reveal} className="text-backdrop px-8 py-6 sm:px-10 sm:py-8 max-w-5xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-mono text-foreground/70 leading-relaxed">
              NEO SOHO Podomoro City, Unit 3106
              <span className="block text-muted-foreground">Jl. Letjen S. Parman Kav. 28, Tanjung Duren Selatan, Jakarta Barat</span>
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-mono text-accent underline-offset-4 hover:underline cursor-pointer shrink-0"
            >
              Get in touch
              <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </section>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  )
}