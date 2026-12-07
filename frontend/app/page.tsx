"use client"

import { Suspense, lazy } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/common/Navbar"
import { PageScene } from "@/components/three/PageScene"
import { SectionIndicator, ScrollProgress, useScrollProgress } from "@/components/three/ScrollScene"
import { useStageScroll } from "@/lib/animations"

const Footer = lazy(() => import("@/components/common/Footer").then((m) => ({ default: m.Footer })))

const DIVISIONS = [
  { num: "01", slug: "ai-systems", name: "AI Systems & Orchestration", desc: "LLM pipelines, agent frameworks, RAG architectures" },
  { num: "02", slug: "cybersecurity", name: "Cybersecurity Intelligence", desc: "Threat modeling, SOC automation, red teaming" },
  { num: "03", slug: "quantitative", name: "Quantitative Engineering", desc: "Pricing models, risk engines, execution systems" },
  { num: "04", slug: "automation", name: "Automation & Robotics", desc: "Edge vision, PLC integration, physical AI" },
  { num: "05", slug: "applied", name: "Applied Product Engineering", desc: "Full-stack systems, data platforms, integrations" },
]

const CAPABILITIES = [
  { label: "Architecture", detail: "System design that survives contact with production" },
  { label: "Implementation", detail: "Typed, tested, documented. \"It works\" isn't a deliverable." },
  { label: "Operations", detail: "Monitoring, alerting, and runbooks from day one" },
  { label: "Evolution", detail: "Systems designed to be modified, not replaced" },
]

const PROCESS = [
  { phase: "Discover", desc: "We map your domain, constraints, and failure modes before writing a line of code." },
  { phase: "Architect", desc: "System design with explicit tradeoffs. You see the blueprint before build." },
  { phase: "Build", desc: "Incremental delivery. Working software in production within weeks, not quarters." },
  { phase: "Operate", desc: "We stay. Monitoring, iteration, and evolution are part of the engagement." },
]

export default function HomePage() {
  const [containerRef, barRef, activeSection] = useScrollProgress()
  useStageScroll()

  return (
    <div ref={containerRef} className="relative">
      <PageScene pageId="home" />

      <div className="fixed inset-0 z-[1] pointer-events-none vignette" />

      <ScrollProgress barRef={barRef} />
      <SectionIndicator activeIndex={activeSection} />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <HeroSection />
        <StageSection
          index="Stage 02 — Disassembly"
          title="First job on an inherited system: take it apart."
          line="Panels first, then every module out, one at a time. We do the same with software nobody else wants to touch."
          align="right"
        />
        <StageSection
          index="Stage 03 — Exploded view"
          title="Every system, drawn in parts."
          line="If we can't sketch how it comes apart, we don't understand it well enough to build it. Strangers maintain this — plan for that."
          align="left"
        />
        <DivisionsSection />
        <StageSection
          index="Stage 04 — Reassembly"
          title="Handover should be boring."
          line="Parts go back in reverse order, same tolerances, same labels. Nobody should need us to run it afterwards."
          align="right"
        />
        <PrinciplesSection />
        <EngineeringSection />
        <StageSection
          index="Stage 05 — Intake"
          title="We ask hard questions before we design anything."
          line="This engine pulls in 1,250 kilos of air a second. Requirements gathering works the same way: volume first, pressure later."
          align="left"
        />
        <StageSection
          index="Stage 06 — Compression"
          title="Constraints are useful."
          line="Budget, deadlines, legacy hardware — they tell us where the engineering matters. We'd rather have them than guess."
          align="right"
        />
        <QuoteSection />
        <StageSection
          index="Stage 07 — Combustion"
          title="A demo that runs under load beats a deck."
          line="We ship working systems to production and let them take the heat. Slides never get paged at 3 a.m."
          align="left"
        />
        <ProcessSection />
        <StageSection
          index="Stage 08 — Exhaust"
          title="If monitoring doesn't show it, it isn't done."
          line="Metrics, SLOs, runbooks. You should be able to see what a system is doing without asking it politely."
          align="right"
        />
        <StageSection
          index="Stage 09 — Full throttle"
          title="The goal is a quiet production log."
          line="N1 at 98%, nothing on fire, no heroics. That's what healthy looks like."
          align="left"
        />
        <ContactSection />
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>
    </div>
  )
}

const PRINCIPLES = [
  { num: "I", title: "We own what we ship", desc: "If it's running in production, it's our problem too. No handoffs to a later team, no ticket tennis." },
  { num: "II", title: "Code quality is a requirement", desc: "Naming, structure, and how obvious the code is all affect maintenance. We treat them as engineering, not decoration." },
  { num: "III", title: "Innovation only where it pays", desc: "Proven tools everywhere except the one part that's actually new. The new part gets all the attention, then." },
  { num: "IV", title: "We show working software early", desc: "Estimates stay conservative and demos stay live. You see progress in a browser, not in a status deck." },
]

function StageSection({ index, title, line, align }: { index: string; title: string; line: string; align: "left" | "right" }) {
  return (
    <section data-scene-step className="relative h-[110vh] flex items-center px-6 sm:px-12 lg:px-20">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        className={`max-w-sm text-backdrop p-6 sm:p-8 ${align === "right" ? "ml-auto text-right" : ""}`}
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent block mb-4 text-shadow-subtle">
          {index}
        </span>
        <h2 className="text-xl sm:text-2xl font-mono font-bold leading-snug text-foreground/90 mb-4 text-shadow-deep">
          {title}
        </h2>
        <p className="text-xs sm:text-sm font-mono text-foreground/50 leading-relaxed text-shadow-subtle">
          {line}
        </p>
      </motion.div>
    </section>
  )
}

function PrinciplesSection() {
  return (
    <section id="principles" data-scene-step className="relative min-h-[140vh] flex items-center px-6 sm:px-12 lg:px-20 py-32">
      <div className="w-full max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-backdrop p-6 sm:p-8"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent block mb-4 text-shadow-subtle">
            04 — Principles
          </span>
          <h2 className="text-3xl sm:text-5xl font-mono font-bold tracking-tight text-shadow-deep">
            How we behave<br />
            <span className="text-muted-foreground">when a project goes sideways.</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-px bg-border/30">
          {PRINCIPLES.map((pr, i) => (
            <motion.div
              key={pr.num}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="ink-slab p-6 sm:p-8 group"
            >
              <span
                aria-hidden="true"
                className="block text-4xl sm:text-5xl font-mono font-bold leading-none text-foreground/10 group-hover:text-accent/25 transition-colors duration-200 mb-5"
              >
                {pr.num}
              </span>
              <h3 className="text-sm sm:text-base font-mono font-semibold text-foreground/90 mb-3 leading-snug text-shadow-subtle">
                {pr.title}
              </h3>
              <p className="text-xs sm:text-sm font-mono text-foreground/70 leading-relaxed text-shadow-subtle">
                {pr.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function QuoteSection() {
  return (
    <section data-scene-step className="relative h-[110vh] flex items-center px-6 sm:px-12 lg:px-20">
      <motion.blockquote
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto text-center text-backdrop p-8 sm:p-10"
      >
        <p className="text-2xl sm:text-4xl font-mono font-bold leading-snug tracking-tight text-foreground/90 text-shadow-deep">
          &ldquo;The job isn&rsquo;t done at launch.<br />
          <span className="text-muted-foreground">It&rsquo;s done when someone else can run it at 3 a.m.&rdquo;</span>
        </p>
        <footer className="mt-8 text-[10px] font-mono tracking-[0.3em] uppercase text-accent text-shadow-subtle">
          — How we staff engagements
        </footer>
      </motion.blockquote>
    </section>
  )
}

function HeroSection() {
  return (
    <section id="hero" data-scene-step className="relative min-h-screen flex items-end pb-20 sm:pb-28 px-6 sm:px-12 lg:px-20">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-4xl min-w-0 text-backdrop p-8 sm:p-10"
      >
        <div className="flex items-center gap-3 mb-8">
          <span className="text-[11px] font-mono tracking-[0.2em] uppercase text-foreground/50 text-shadow-subtle">
            Prioritech Indonesia Optima
          </span>
        </div>

        <h1 className="text-4xl sm:text-7xl lg:text-8xl font-mono font-bold leading-[0.9] tracking-tight mb-8 text-shadow-deep">
          <span className="block">We build it.</span>
          <span className="block text-muted-foreground">We run it.</span>
        </h1>

        <p className="text-base sm:text-lg text-foreground/70 max-w-lg leading-relaxed font-mono text-shadow-subtle">
          A Jakarta engineering firm. We build production systems across AI, security,
          markets, automation, and enterprise software — and stay on to run them after launch.
        </p>

        <div className="mt-12 flex items-center gap-6">
          <Link
            href="#divisions"
            className="group inline-flex items-center gap-2 text-sm font-mono text-foreground/70 hover:text-accent transition-colors text-shadow-subtle"
          >
            <span className="w-8 h-px bg-foreground/30 group-hover:bg-accent transition-colors" />
            Explore
          </Link>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-mono text-foreground/70 hover:text-accent transition-colors text-shadow-subtle"
          >
            Live Demos
            <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <a
          href="https://code.prioritech.co.id"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex items-center gap-2 border border-accent/40 px-4 py-2.5 font-mono text-xs text-foreground/80 hover:border-accent hover:text-accent transition-colors"
        >
          Now open source — code.prioritech.co.id
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </motion.div>

      <div className="absolute bottom-8 left-6 sm:left-12 lg:left-20 flex items-center gap-2 text-muted-foreground/70">
        <span className="text-[10px] font-mono tracking-wider">SCROLL</span>
        <span className="w-px h-4 bg-foreground/20 animate-pulse" />
      </div>
    </section>
  )
}

function DivisionsSection() {
  return (
    <section id="divisions" data-scene-step className="relative min-h-[140vh] flex items-center px-6 sm:px-12 lg:px-20 py-32">

      <div className="w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-backdrop p-6 sm:p-8"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent block mb-4 text-shadow-subtle">
            02 — Divisions
          </span>
          <h2 className="text-3xl sm:text-5xl font-mono font-bold tracking-tight text-shadow-deep">
            Five divisions.<br />
            <span className="text-muted-foreground">One standard.</span>
          </h2>
        </motion.div>

        <div className="ink-slab">
          <ol>
            {DIVISIONS.map((d, i) => (
              <motion.li
                key={d.num}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
                className="border-t border-border first:border-t-0"
              >
                <Link
                  href={`/divisions#${d.slug}`}
                  className="group grid grid-cols-1 sm:grid-cols-12 gap-x-6 gap-y-1 px-5 sm:px-8 py-5 sm:py-6 transition-colors duration-200 hover:bg-foreground/[0.03] cursor-pointer"
                >
                  <span aria-hidden="true" className="sm:col-span-1 text-[11px] font-mono text-muted-foreground/70 pt-0.5">
                    {d.num}
                  </span>
                  <h3 className="sm:col-span-5 text-sm sm:text-base font-mono font-semibold text-foreground/90 leading-snug transition-colors duration-200 group-hover:text-accent text-shadow-subtle">
                    {d.name}
                  </h3>
                  <p className="sm:col-span-6 text-xs sm:text-sm font-mono text-foreground/70 leading-relaxed text-shadow-subtle">
                    {d.desc}
                  </p>
                </Link>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function EngineeringSection() {
  return (
    <section id="engineering" data-scene-step className="relative min-h-[140vh] flex items-center px-6 sm:px-12 lg:px-20 py-32">

      <div className="w-full max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-backdrop p-6 sm:p-8"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent block mb-4 text-shadow-subtle">
            03 — Engineering
          </span>
          <h2 className="text-3xl sm:text-5xl font-mono font-bold tracking-tight text-shadow-deep">
            What that looks like<br />
            <span className="text-muted-foreground">in practice.</span>
          </h2>
        </motion.div>

        <div className="text-backdrop p-8 sm:p-10 grid grid-cols-1 sm:grid-cols-2 gap-12 sm:gap-16">
          {CAPABILITIES.map((c, i) => (
            <motion.div
              key={c.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-6"
            >
              <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-accent/40 to-transparent" />
              <h3 className="text-lg sm:text-xl font-mono font-semibold text-foreground/90 mb-3 text-shadow-subtle">
                {c.label}
              </h3>
              <p className="text-sm text-foreground/70 font-mono leading-relaxed max-w-sm text-shadow-subtle">
                {c.detail}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 p-6 sm:p-8 ink-slab"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-mono text-foreground/70 text-shadow-subtle">
              <span className="text-accent">21</span> systems live or deployed.
              <span className="text-muted-foreground/70 mx-2">·</span>
              No subcontractors, ever.
            </p>
            <Link
              href="/projects"
              className="group inline-flex items-center gap-2 text-sm font-mono text-foreground/70 hover:text-accent transition-colors text-shadow-subtle"
            >
              See the work
              <ArrowRight size={14} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ProcessSection() {
  return (
    <section id="process" data-scene-step className="relative min-h-[140vh] flex items-center px-6 sm:px-12 lg:px-20 py-32">

      <div className="w-full max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="mb-20 text-backdrop p-6 sm:p-8"
        >
          <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent block mb-4 text-shadow-subtle">
            05 — Process
          </span>
          <h2 className="text-3xl sm:text-5xl font-mono font-bold tracking-tight text-shadow-deep">
            How an engagement runs.<br />
            <span className="text-muted-foreground">Start to finish.</span>
          </h2>
        </motion.div>

        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-px bg-border/50" />

          {PROCESS.map((p, i) => (
            <motion.div
              key={p.phase}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="relative pl-8 sm:pl-12 pb-16 last:pb-0"
            >
              <div className="absolute left-[-3px] top-1 w-[7px] h-[7px] rounded-full bg-accent" />
              <div className="text-backdrop p-5 sm:p-6">
                <div className="flex items-baseline gap-4 mb-2">
                  <span
                    aria-hidden="true"
                    className="text-3xl sm:text-4xl font-mono font-bold leading-none text-accent/30"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="text-xl sm:text-2xl font-mono font-semibold text-foreground/90 text-shadow-subtle">
                    {p.phase}
                  </h3>
                </div>
                <p className="text-sm text-foreground/70 font-mono leading-relaxed max-w-md text-shadow-subtle">
                  {p.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

function ContactSection() {
  return (
    <section id="contact" data-scene-step className="relative min-h-[140vh] flex items-end pb-24 sm:pb-32 px-6 sm:px-12 lg:px-20">

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative max-w-3xl w-full text-backdrop p-8 sm:p-10"
      >
        <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent block mb-6 text-shadow-subtle">
          06 — Contact
        </span>

        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-mono font-bold leading-[0.95] tracking-tight mb-8 text-shadow-deep">
          <span className="block">Got a system</span>
          <span className="block text-muted-foreground">that needs building?</span>
        </h2>

        <p className="text-base sm:text-lg text-foreground/70 font-mono leading-relaxed mb-12 max-w-lg text-shadow-subtle">
          Send us the problem, the constraints, and what success looks like
          a year from now. We&apos;ll come back with an architecture and an honest timeline.
        </p>

        <div className="flex flex-col sm:flex-row gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-accent text-background font-mono text-sm font-semibold hover:bg-accent/90 transition-colors"
          >
            Start a conversation
            <ArrowRight size={16} />
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center justify-center gap-3 px-8 py-4 border border-foreground/20 text-foreground/70 font-mono text-sm hover:border-foreground/40 hover:text-foreground transition-colors bg-foreground/5"
          >
            View live demos
          </Link>
        </div>

        <div className="mt-16 pt-8 border-t border-border/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <span className="text-[11px] font-mono text-muted-foreground/70 text-shadow-subtle">
            Jakarta, Indonesia — operating since 2025
          </span>
          <a
            href="mailto:ivan.aurelius@prioritech.co.id"
            className="text-[11px] font-mono text-muted-foreground hover:text-accent transition-colors text-shadow-subtle"
          >
            ivan.aurelius@prioritech.co.id
          </a>
        </div>
      </motion.div>
    </section>
  )
}
