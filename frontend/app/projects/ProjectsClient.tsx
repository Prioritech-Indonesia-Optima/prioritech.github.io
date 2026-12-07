"use client"

import { Suspense, lazy, useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, ArrowUpRight } from "lucide-react"
import { Navbar } from "@/components/common/Navbar"
import { PageScene } from "@/components/three/PageScene"
import { ProjectDemoModal } from "@/components/projects/ProjectDemoModal"
import { easing, duration } from "@/lib/motion"

const Footer = lazy(() => import("@/components/common/Footer").then((m) => ({ default: m.Footer })))

type ProjectCard = { title: string; desc: string; impact: string; stack: string[]; external?: string }

const CATEGORIES: { id: string; title: string; projects: ProjectCard[] }[] = [
  {
    id: "ai-systems",
    title: "AI Systems",
    projects: [
      { title: "Code Prioritech", desc: "Open-source AI coding agent for production engineering workflows.", impact: "Open source — code.prioritech.co.id", stack: ["TypeScript", "LLM Orchestration", "Open Source"], external: "https://code.prioritech.co.id" },
      { title: "Intelligent Query Assistant", desc: "Natural-language analytics over structured enterprise data.", impact: "80% faster data retrieval", stack: ["LangChain", "FastAPI", "PostgreSQL"] },
      { title: "Context-Aware Data Engine", desc: "Adaptive retrieval and feedback system for precision analytics.", impact: "Self-improving retrieval", stack: ["RAG", "Vector Stores", "Feedback Loops"] },
      { title: "Therapeutic Dialogue AI", desc: "Sentiment-aware conversational engine with on-device privacy.", impact: "Sensitivity-first, zero cloud", stack: ["On-device LLM", "Sentiment", "Guardrails"] },
      { title: "Offline Transcriber", desc: "On-device transcription + summarization with zero cloud dependency.", impact: "180ms latency, 4.1% WER", stack: ["whisper.cpp", "VAD", "Local LLM"] },
    ],
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity",
    projects: [
      { title: "Virtual Penetration Framework", desc: "Autonomous AI-driven pentest system with sandboxed exploit chains.", impact: "70% reduction in manual review time", stack: ["AI Pentesting", "Security Automation"] },
      { title: "Threat Graph Correlator", desc: "Graph intelligence engine linking cross-system anomalies.", impact: "Cross-system correlation, in real time", stack: ["Graph Intelligence", "Anomaly Detection"] },
    ],
  },
  {
    id: "quantitative",
    title: "Quantitative",
    projects: [
      { title: "Market Forecast Engine", desc: "ML pipeline predicting volatility and momentum.", impact: "+38% ROI over baseline", stack: ["Machine Learning", "Time Series"] },
      { title: "Breakout Probability Model", desc: "Real-time signal recognition and risk analysis.", impact: "Predictions with confidence bands", stack: ["Signal Processing", "Risk Analysis"] },
      { title: "Agentic Finance Tracker", desc: "Conversational finance system identifying inefficiencies.", impact: "12% reduction in wasted spend", stack: ["Conversational AI", "Financial Analysis"] },
    ],
  },
  {
    id: "automation",
    title: "Automation & Robotics",
    projects: [
      { title: "Edge-Vision Analytics", desc: "Real-time vision at the edge for manufacturing optimization.", impact: "Inference at the edge — no cloud round-trip", stack: ["Edge AI", "Computer Vision"] },
      { title: "PLC Automation Suite", desc: "Industrial automation with precision timing and error resilience.", impact: "Deterministic scan cycles", stack: ["PLC", "SCADA", "Industrial IoT"] },
      { title: "Robotic R&D Series", desc: "Drones, AI CCTV, and robotics integrating autonomy with reliability.", impact: "ROS-based autonomy stack", stack: ["Robotics", "ROS", "AI Vision"] },
    ],
  },
  {
    id: "enterprise",
    title: "Enterprise Systems",
    projects: [
      { title: "ERP Suite", desc: "Unified finance, sales, inventory, HR on a single ledger.", impact: "Four functions, one ledger", stack: ["Postgres", "Event Sourcing", "Next.js"] },
      { title: "Warehouse Management", desc: "Bay-level inventory, pick paths, forklift orchestration.", impact: "184 picks/hr, 82% fill rate", stack: ["Realtime DB", "Path Optimization"] },
      { title: "Supply Chain Management", desc: "End-to-end supplier-to-retail visibility with risk scoring.", impact: "96% on-time, 18% shorter lead times", stack: ["EDI", "Risk Models", "Event Streaming"] },
      { title: "CRM Platform", desc: "Pipeline visibility, deal flow, revenue intelligence.", impact: "+34% win rate, -24% sales cycle", stack: ["ML Scoring", "TypeScript"] },
      { title: "HRIS / HCM Platform", desc: "Workforce intelligence, payroll, retention analytics.", impact: "Payroll: 3 days to 4 hours", stack: ["Payroll Engine", "Compliance"] },
      { title: "Manufacturing Execution", desc: "Live OEE, work orders, alarms across production lines.", impact: "OEE +9pp, scrap -36%", stack: ["OPC-UA", "MQTT", "TimescaleDB"] },
      { title: "Transportation Management", desc: "Fleet tracking with route optimization and POD capture.", impact: "-18% fuel, 94% on-time", stack: ["Route Optimization", "GPS"] },
      { title: "Point of Sale Platform", desc: "Live transactions, product mix, end-of-day reconciliation.", impact: "Sub-second checkout", stack: ["Edge Sync", "Tax Engine"] },
    ],
  },
]

const TOTAL = CATEGORIES.reduce((n, c) => n + c.projects.length, 0)
const DEMOS = CATEGORIES.reduce((n, c) => n + c.projects.filter((p) => !p.external).length, 0)

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: duration.slow, ease: easing.outExpo },
}

export default function ProjectsClient() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const handleOpenDemo = (title: string) => {
    setSelectedProject(title)
    setIsModalOpen(true)
  }

  return (
    <div className="min-h-screen bg-background">
      <PageScene pageId="projects" />
      <div className="fixed inset-0 z-[1] pointer-events-none vignette" />
      <Navbar />
      <main id="main-content" className="relative z-10 pt-16">

        {/* Masthead */}
        <section className="px-6 sm:px-12 lg:px-20 pt-20 sm:pt-28 pb-14 sm:pb-20">
          <motion.div {...reveal} className="text-backdrop p-8 sm:p-12 max-w-5xl">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4 mb-10 sm:mb-14">
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent">
                Project index
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
                Jakarta — 2025/2026
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-mono font-bold leading-[0.9] tracking-tight mb-8">
              <span className="block">Systems in</span>
              <span className="block text-muted-foreground">production.</span>
            </h1>

            <p className="text-base sm:text-lg text-foreground/70 font-mono leading-relaxed max-w-xl">
              Every system below is live or was deployed to a client environment.
              Most run an interactive demo, in the browser, right here.
            </p>

            <dl className="mt-12 sm:mt-16 grid grid-cols-3 gap-6 border-t border-border pt-6 max-w-lg">
              {[
                { n: String(TOTAL).padStart(2, "0"), label: "Systems" },
                { n: String(CATEGORIES.length).padStart(2, "0"), label: "Categories" },
                { n: String(DEMOS).padStart(2, "0"), label: "Live demos" },
              ].map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-2xl sm:text-4xl font-mono font-bold text-foreground/80 leading-none">{s.n}</dd>
                  <dd className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground mt-2">{s.label}</dd>
                </div>
              ))}
            </dl>
          </motion.div>
        </section>

        {/* Category ledgers */}
        {CATEGORIES.map((cat, ci) => {
          const start = CATEGORIES.slice(0, ci).reduce((n, c) => n + c.projects.length, 0)
          return (
            <section key={cat.id} id={cat.id} className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20 scroll-mt-20">
              <motion.div {...reveal}>
                {/* Category rule — oversized ghost numeral + name + count */}
                <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3">
                  <div className="flex items-end gap-4 sm:gap-6 min-w-0">
                    <span
                      aria-hidden="true"
                      className="text-5xl sm:text-7xl font-mono font-bold leading-[0.8] text-foreground/10 select-none"
                    >
                      {String(ci + 1).padStart(2, "0")}
                    </span>
                    <h2 className="text-xl sm:text-3xl lg:text-4xl font-mono font-bold tracking-tight leading-none pb-0.5 truncate">
                      {cat.title}
                    </h2>
                  </div>
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">
                    {cat.projects.length} {cat.projects.length === 1 ? "entry" : "entries"}
                  </span>
                </div>

                {/* Ledger sheet — one panel, hairline rows, no per-card boxes */}
                <div className="ink-slab">
                  <ol>
                    {cat.projects.map((p, pi) => (
                      <li key={p.title} className="group border-t border-border first:border-t-0">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-x-6 gap-y-4 px-5 sm:px-8 py-6 sm:py-7 transition-colors duration-200 hover:bg-foreground/[0.03]">
                          <span aria-hidden="true" className="hidden md:block md:col-span-1 text-[11px] font-mono text-muted-foreground/70 pt-1">
                            {String(start + pi + 1).padStart(2, "0")}
                          </span>

                          <div className="md:col-span-6 min-w-0">
                            <h3 className="text-base sm:text-lg font-mono font-semibold text-foreground/90 leading-snug transition-colors duration-200 group-hover:text-accent">
                              {p.title}
                            </h3>
                            <p className="text-xs sm:text-sm text-foreground/70 font-mono leading-relaxed mt-2 max-w-md">
                              {p.desc}
                            </p>
                            <p className="text-[10px] font-mono text-muted-foreground mt-3 tracking-wide">
                              {p.stack.join("  ·  ")}
                            </p>
                          </div>

                          <div className="md:col-span-3 md:text-right">
                            <p className="text-xs sm:text-sm font-mono text-foreground/70 leading-relaxed md:pt-1">
                              {p.impact}
                            </p>
                          </div>

                          <div className="md:col-span-2 md:text-right md:pt-1">
                            {p.external ? (
                              <a
                                href={p.external}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-accent underline-offset-4 hover:underline cursor-pointer"
                              >
                                Visit site
                                <ArrowUpRight size={11} aria-hidden="true" />
                              </a>
                            ) : (
                              <button
                                onClick={() => handleOpenDemo(p.title)}
                                className="inline-flex items-center gap-1.5 text-[11px] font-mono text-foreground/70 hover:text-accent underline-offset-4 hover:underline transition-colors cursor-pointer"
                              >
                                View demo
                                <ArrowRight size={11} aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </section>
          )
        })}

        {/* Quiet closing line — not another CTA card */}
        <section className="px-6 sm:px-12 lg:px-20 pb-24 sm:pb-32">
          <motion.div {...reveal} className="text-backdrop px-8 py-6 sm:px-10 sm:py-8 max-w-5xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-mono text-foreground/70">
              Need something similar?
              <span className="text-muted-foreground"> These are references, not products — yours gets scoped from scratch.</span>
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-mono text-accent underline-offset-4 hover:underline cursor-pointer shrink-0"
            >
              Scope your system
              <ArrowRight size={14} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </section>
      </main>

      <Suspense fallback={null}>
        <Footer />
      </Suspense>

      {selectedProject && (
        <ProjectDemoModal
          open={isModalOpen}
          onOpenChange={setIsModalOpen}
          projectTitle={selectedProject}
        />
      )}
    </div>
  )
}