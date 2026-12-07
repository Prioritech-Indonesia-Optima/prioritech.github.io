"use client"

import { Suspense, lazy } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/common/Navbar"
import { PageScene } from "@/components/three/PageScene"
import { easing, duration } from "@/lib/motion"

const Footer = lazy(() => import("@/components/common/Footer").then((m) => ({ default: m.Footer })))

const MAILTO =
  "mailto:ivan.aurelius@prioritech.co.id" +
  "?subject=Project%20Inquiry%20%E2%80%94%20Prioritech" +
  "&body=Hi%20Prioritech%20team%2C%0A%0ACompany%3A%20%0AName%3A%20%0ARole%3A%20%0A%0AWhat%20I%27m%20looking%20to%20build%3A%20%0ATimeline%3A%20%0ABudget%20range%3A%20%0A%0AAnything%20else%3A%20%0A"

const EMAIL = "ivan.aurelius@prioritech.co.id"

const FIND_US = [
  { label: "Company", lines: ["PT PRIORITECH INDONESIA OPTIMA"] },
  { label: "Office", lines: ["NEO SOHO Podomoro City, Unit 3106", "Jl. Letjen S. Parman Kav. 28", "Jakarta Barat, DKI Jakarta 11470"] },
  { label: "Hours", lines: ["Weekdays, 09.00–18.00 WIB", "Email answered within one business day"] },
]

const PROCESS_STEPS = [
  { num: "01", title: "We respond", body: "Expect a reply within one business day — usually the same afternoon, Jakarta time." },
  { num: "02", title: "Discovery call", body: "A short call to scope the system, understand constraints, and ask the right questions." },
  { num: "03", title: "Written proposal", body: "Approach, architecture, timeline, and pricing in writing. No lock-in before you've read it." },
]

const FAQS = [
  { q: "How quickly do you respond?", a: "Within one business day from our Jakarta office. Usually the same afternoon." },
  { q: "Where are you based?", a: "NEO SOHO Podomoro City, Jakarta Barat. We deliver remote engagements globally." },
  { q: "What kind of projects do you take on?", a: "Production-grade systems across AI, cybersecurity, quantitative finance, industrial automation, and enterprise software." },
  { q: "Do you work with international clients?", a: "Yes. Cloud-agnostic delivery means we can work with teams anywhere." },
  { q: "How does an engagement start?", a: "Inquiry → discovery call → written proposal. No commitment until you've read what we're proposing." },
]

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: duration.slow, ease: easing.outExpo },
}

export default function ContactClient() {
  return (
    <div className="min-h-screen bg-background">
      <PageScene pageId="contact" />
      <div className="fixed inset-0 z-[1] pointer-events-none vignette" />
      <Navbar />
      <main id="main-content" className="relative z-10 pt-16">

        {/* The statement — the email is the headline */}
        <section className="px-6 sm:px-12 lg:px-20 pt-20 sm:pt-28 pb-14 sm:pb-20">
          <motion.div {...reveal} className="text-backdrop p-8 sm:p-12 max-w-5xl">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4 mb-10 sm:mb-14">
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent">
                Contact
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
                Direct line — Jakarta
              </span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-mono font-bold leading-[0.95] tracking-tight mb-10">
              <span className="block">An engineer</span>
              <span className="block text-muted-foreground">reads every message.</span>
            </h1>

            <a
              href={MAILTO}
              className="group inline-flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono text-accent underline-offset-8 decoration-1 underline cursor-pointer hover:decoration-2 transition-[text-decoration-thickness] max-w-full"
            >
              <span className="text-lg sm:text-2xl lg:text-3xl break-all">{EMAIL}</span>
              <span className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground group-hover:text-accent transition-colors">
                opens your email client, pre-filled
              </span>
            </a>

            <p className="text-sm text-foreground/70 font-mono leading-relaxed max-w-xl mt-10">
              Straight to the engineers who will actually build it. Company, name,
              role, what you&apos;re looking to build — the template asks; you answer.
            </p>
          </motion.div>
        </section>

        {/* Find us — ledger */}
        <section className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20">
          <motion.div {...reveal} className="max-w-5xl">
            <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3 mb-2">
              <h2 className="text-xl sm:text-3xl font-mono font-bold tracking-tight leading-none pb-0.5">Find us</h2>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">Jakarta, Indonesia</span>
            </div>

            <dl className="ink-slab">
              {FIND_US.map((row) => (
                <div key={row.label} className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 px-5 sm:px-8 py-6 border-t border-border first:border-t-0">
                  <dt className="md:col-span-3 text-[10px] font-mono tracking-[0.25em] uppercase text-muted-foreground md:pt-1">
                    {row.label}
                  </dt>
                  <dd className="md:col-span-9 space-y-1">
                    {row.lines.map((line) => (
                      <p key={line} className="break-words text-sm font-mono text-foreground/70 leading-relaxed">
                        {line}
                      </p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </section>

        {/* What happens next — numbered ledger */}
        <section className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20">
          <motion.div {...reveal} className="max-w-5xl">
            <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3 mb-2">
              <h2 className="text-xl sm:text-3xl font-mono font-bold tracking-tight leading-none pb-0.5">What happens next</h2>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">Three steps</span>
            </div>

            <ol className="ink-slab">
              {PROCESS_STEPS.map((step) => (
                <li key={step.num} className="group border-t border-border first:border-t-0">
                  <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 px-5 sm:px-8 py-6 transition-colors duration-200 hover:bg-foreground/[0.03]">
                    <span aria-hidden="true" className="md:col-span-1 text-2xl sm:text-3xl font-mono font-bold text-foreground/10 group-hover:text-accent/30 transition-colors duration-200 leading-none">
                      {step.num}
                    </span>
                    <h3 className="md:col-span-4 text-sm sm:text-base font-mono font-semibold text-foreground/90 leading-snug">
                      {step.title}
                    </h3>
                    <p className="md:col-span-7 text-xs sm:text-sm font-mono text-foreground/70 leading-relaxed">
                      {step.body}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </motion.div>
        </section>

        {/* FAQ — definition rows */}
        <section className="px-6 sm:px-12 lg:px-20 pb-24 sm:pb-32">
          <motion.div {...reveal} className="max-w-5xl">
            <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3 mb-2">
              <h2 className="text-xl sm:text-3xl font-mono font-bold tracking-tight leading-none pb-0.5">FAQ</h2>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">Before you write</span>
            </div>

            <dl className="ink-slab">
              {FAQS.map((faq) => (
                <div key={faq.q} className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-2 px-5 sm:px-8 py-6 border-t border-border first:border-t-0">
                  <dt className="md:col-span-4 text-xs sm:text-sm font-mono font-semibold text-foreground/80 leading-snug">
                    {faq.q}
                  </dt>
                  <dd className="md:col-span-8 text-xs sm:text-sm font-mono text-foreground/70 leading-relaxed">
                    {faq.a}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </section>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  )
}