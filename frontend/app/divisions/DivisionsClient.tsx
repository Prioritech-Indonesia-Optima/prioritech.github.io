"use client"

import { Suspense, lazy } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/common/Navbar"
import { PageScene } from "@/components/three/PageScene"
import { easing, duration } from "@/lib/motion"

const Footer = lazy(() => import("@/components/common/Footer").then((m) => ({ default: m.Footer })))

const DIVISIONS = [
  {
    id: "ai-systems",
    projectAnchor: "ai-systems",
    num: "01",
    name: "AI Systems & Orchestration",
    title: "AI you can audit.",
    body: "We build retrieval, agent orchestration, and workflow engines where every output traces back to its source — and anything the system isn't sure about gets routed to a human instead of guessed at.",
    capabilities: ["RAG pipelines", "Multi-agent orchestration", "Workflow engines with audit", "Custom evals & guardrails", "Vector + structured stores", "On-prem & cloud deployment"],
    projects: ["Intelligent Query Assistant", "Context-Aware Data Engine", "Code Prioritech"],
  },
  {
    id: "cybersecurity",
    projectAnchor: "cybersecurity",
    num: "02",
    name: "Cybersecurity Intelligence",
    title: "Security that keeps up.",
    body: "Autonomous pentesting with sandboxed exploit chains, plus graph correlation across logs, network, and identity. Every finding arrives with evidence and a fix path — not just an alert.",
    capabilities: ["AI-assisted pentesting", "Anomaly detection", "Graph-based risk modeling", "Threat intel pipelines", "Zero-trust architecture", "Security posture automation"],
    projects: ["Virtual Penetration Framework", "Threat Graph Correlator"],
  },
  {
    id: "quantitative",
    projectAnchor: "quantitative",
    num: "03",
    name: "Quantitative Engineering",
    title: "ML forecasts that ship to production.",
    body: "Trained on tick data, with confidence bands wide enough to trust and volatility regime detection that drives signal sizing in real time. Built for the desk, not the backtest.",
    capabilities: ["Predictive modeling", "Real-time signal generation", "Trading automation", "Volatility regime detection", "Portfolio optimization", "Risk management"],
    projects: ["Market Forecast Engine", "Breakout Probability Model", "Agentic Finance Tracker"],
  },
  {
    id: "automation",
    projectAnchor: "automation",
    num: "04",
    name: "Automation & Robotics",
    title: "Software that drives real machines.",
    body: "PLC, robotics, and IoT automation that has to behave deterministically on a factory floor. Edge inference on commodity hardware — the cloud is never close enough for control loops.",
    capabilities: ["PLC programming", "Robotics & ROS", "IoT framework integration", "Edge computing & vision", "Industrial data connectivity", "Motion control systems"],
    projects: ["Edge-Vision Analytics", "PLC Automation Suite", "Robotic R&D Series"],
  },
  {
    id: "applied",
    projectAnchor: "enterprise",
    num: "05",
    name: "Applied Product Engineering",
    title: "The systems the business runs on.",
    body: "ERP, WMS, SCM, CRM, HRIS, and MES built for the people who actually use them. One ledger of truth, modular where it matters, running on infrastructure you control.",
    capabilities: ["Enterprise backend systems", "Full-stack web applications", "API design at scale", "Database optimization", "Cloud-agnostic deployment", "Mobile development"],
    projects: ["ERP Suite", "WMS / SCM / CRM", "Therapeutic Dialogue AI"],
  },
]

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: duration.slow, ease: easing.outExpo },
}

export default function DivisionsClient() {
  return (
    <div className="min-h-screen bg-background">
      <PageScene pageId="divisions" />
      <div className="fixed inset-0 z-[1] pointer-events-none vignette" />
      <Navbar />
      <main id="main-content" className="relative z-10 pt-16">

        {/* Masthead */}
        <section className="px-6 sm:px-12 lg:px-20 pt-20 sm:pt-28 pb-14 sm:pb-20">
          <motion.div {...reveal} className="text-backdrop p-8 sm:p-12 max-w-5xl">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4 mb-10 sm:mb-14">
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent">
                Divisions
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
                05 operating units
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-mono font-bold leading-[0.9] tracking-tight mb-8">
              <span className="block">Five divisions.</span>
              <span className="block text-muted-foreground">One standard.</span>
            </h1>

            <p className="text-base sm:text-lg text-foreground/70 font-mono leading-relaxed max-w-xl">
              Each division operates independently but shares the same engineering
              bar: production-grade, auditable, built to be maintained.
            </p>
          </motion.div>
        </section>

        {/* Division spec spreads */}
        {DIVISIONS.map((d, i) => (
          <section key={d.id} id={d.id} className="px-6 sm:px-12 lg:px-20 py-14 sm:py-20 border-t border-border scroll-mt-20">
            <motion.div {...reveal} className="grid grid-cols-1 lg:grid-cols-12 gap-x-10 gap-y-8 max-w-6xl">

              {/* Ghost numeral + division name */}
              <div className={`lg:col-span-4 ${i % 2 === 1 ? "lg:order-2 lg:text-right" : ""}`}>
                <span
                  aria-hidden="true"
                  className="block text-7xl sm:text-8xl lg:text-9xl font-mono font-bold leading-[0.8] text-foreground/[0.16] select-none"
                >
                  {d.num}
                </span>
                <h2 className="text-[11px] font-mono tracking-[0.25em] uppercase text-accent mt-4">
                  {d.name}
                </h2>
              </div>

              {/* Spec body */}
              <div className={`lg:col-span-8 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <h3 className="text-2xl sm:text-4xl font-mono font-bold tracking-tight leading-tight mb-5">
                  {d.title}
                </h3>

                <p className="text-sm sm:text-base text-foreground/70 font-mono leading-relaxed max-w-2xl mb-10">
                  {d.body}
                </p>

                {/* Capability ledger */}
                <ul className={`grid sm:grid-cols-2 gap-x-12 border-t border-border ${i % 2 === 1 ? "sm:text-right" : ""}`}>
                  {d.capabilities.map((cap) => (
                    <li
                      key={cap}
                      className={`flex items-center gap-3 py-2.5 border-b border-border/60 text-xs sm:text-sm font-mono text-foreground/70 ${i % 2 === 1 ? "sm:flex-row-reverse" : ""}`}
                    >
                      <span aria-hidden="true" className={`w-1 h-px bg-accent/50 shrink-0 ${i % 2 === 1 ? "" : ""}`} />
                      {cap}
                    </li>
                  ))}
                </ul>

                {/* Related systems — text links, not chips */}
                <div className={`flex flex-wrap gap-x-8 gap-y-3 mt-8 ${i % 2 === 1 ? "sm:justify-end" : ""}`}>
                  {d.projects.map((p) => (
                    <Link
                      key={p}
                      href={`/projects#${d.projectAnchor}`}
                      className="group inline-flex items-center gap-2 text-xs font-mono text-foreground/70 hover:text-accent underline-offset-4 hover:underline transition-colors cursor-pointer"
                    >
                      {p}
                      <ArrowRight size={12} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                    </Link>
                  ))}
                </div>
              </div>
            </motion.div>
          </section>
        ))}

        {/* Quiet closing line */}
        <section className="px-6 sm:px-12 lg:px-20 py-16 sm:py-24 border-t border-border">
          <motion.div {...reveal} className="text-backdrop px-8 py-6 sm:px-10 sm:py-8 max-w-5xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-mono text-foreground/70">
              Ready to scope something?
              <span className="text-muted-foreground"> Tell us what you&apos;re trying to build.</span>
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-mono text-accent underline-offset-4 hover:underline cursor-pointer shrink-0"
            >
              Start a conversation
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