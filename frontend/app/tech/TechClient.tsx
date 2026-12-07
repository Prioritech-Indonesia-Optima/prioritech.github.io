"use client"

import { Suspense, lazy } from "react"
import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { Navbar } from "@/components/common/Navbar"
import { PageScene } from "@/components/three/PageScene"
import { easing, duration } from "@/lib/motion"

const Footer = lazy(() => import("@/components/common/Footer").then((m) => ({ default: m.Footer })))

const STACK = [
  {
    category: "Languages",
    why: "One language per problem — typed by default, chosen for the job.",
    items: ["Python", "TypeScript", "Go", "Rust", "C++", "Java"],
  },
  {
    category: "AI / ML",
    why: "Frameworks we can debug when they misbehave.",
    items: ["PyTorch", "LangChain", "Hugging Face", "ONNX Runtime", "TensorRT"],
  },
  {
    category: "Backend",
    why: "Proven databases and message brokers where it counts.",
    items: ["FastAPI", "Node.js", "PostgreSQL", "Redis", "Kafka", "gRPC"],
  },
  {
    category: "Frontend",
    why: "Pages that stay fast on hotel wifi.",
    items: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Three.js"],
  },
  {
    category: "Infrastructure",
    why: "Every environment reproducible from a repo.",
    items: ["AWS", "Docker", "Kubernetes", "Terraform", "Grafana", "Prometheus"],
  },
  {
    category: "Industrial",
    why: "Protocols the factory floor already speaks.",
    items: ["PLC (Siemens, Allen-Bradley)", "ROS 2", "MQTT", "OPC-UA", "Edge TPU"],
  },
]

const PRINCIPLES = [
  { num: "01", title: "Type safety everywhere", desc: "If it compiles, it probably works. We use types as our first line of defense, not an afterthought." },
  { num: "02", title: "Observability over logging", desc: "Structured metrics, traces, and alerts. If you can't see it, you can't fix it." },
  { num: "03", title: "Infrastructure as code", desc: "Every environment is reproducible. No snowflake servers, no 'it works in staging'." },
  { num: "04", title: "Boring on purpose", desc: "We choose technology that will still be supported in 5 years. Innovation where it matters, stability where it doesn't." },
]

const TOTAL_ITEMS = STACK.reduce((n, g) => n + g.items.length, 0)

const reveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: duration.slow, ease: easing.outExpo },
}

export default function TechClient() {
  return (
    <div className="min-h-screen bg-background">
      <PageScene pageId="tech" />
      <div className="fixed inset-0 z-[1] pointer-events-none vignette" />
      <Navbar />
      <main id="main-content" className="relative z-10 pt-16">

        {/* Masthead */}
        <section className="px-6 sm:px-12 lg:px-20 pt-20 sm:pt-28 pb-14 sm:pb-20">
          <motion.div {...reveal} className="text-backdrop p-8 sm:p-12 max-w-5xl">
            <div className="flex items-baseline justify-between gap-4 border-b border-border pb-4 mb-10 sm:mb-14">
              <span className="text-[10px] font-mono tracking-[0.3em] uppercase text-accent">
                Technology manifest
              </span>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground">
                {TOTAL_ITEMS} tools, chosen deliberately
              </span>
            </div>

            <h1 className="text-5xl sm:text-7xl lg:text-8xl font-mono font-bold leading-[0.9] tracking-tight mb-8">
              <span className="block">The stack.</span>
              <span className="block text-muted-foreground">Chosen deliberately.</span>
            </h1>

            <p className="text-base sm:text-lg text-foreground/70 font-mono leading-relaxed max-w-xl">
              We don&apos;t use technology because it&apos;s new. We use it because
              it solves the problem and will still be here when the system needs maintenance.
            </p>
          </motion.div>
        </section>

        {/* Stack ledger — one sheet, ruled rows */}
        <section className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20">
          <motion.div {...reveal} className="ink-slab max-w-6xl">
            {STACK.map((group, gi) => (
              <div
                key={group.category}
                className="grid grid-cols-1 md:grid-cols-12 gap-x-10 gap-y-3 px-5 sm:px-8 py-7 border-t border-border first:border-t-0"
              >
                <div className="md:col-span-3 flex md:block items-baseline justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-mono font-semibold tracking-[0.15em] uppercase text-foreground/90">
                      {group.category}
                    </h2>
                    <p className="text-[11px] font-mono text-muted-foreground mt-2 leading-relaxed">
                      {group.why}
                    </p>
                  </div>
                  <span aria-hidden="true" className="text-[10px] font-mono text-muted-foreground/70 md:hidden">
                    {String(gi + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="md:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline justify-between gap-4 border-b border-border/50 py-2 text-xs sm:text-sm font-mono text-foreground/70"
                    >
                      {item}
                      <span aria-hidden="true" className="text-[10px] font-mono text-muted-foreground/50 hidden lg:inline">
                        {String(gi + 1).padStart(2, "0")}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </motion.div>
        </section>

        {/* Engineering principles — numbered ledger */}
        <section className="px-6 sm:px-12 lg:px-20 pb-14 sm:pb-20">
          <motion.div {...reveal} className="max-w-6xl">
            <div className="flex items-end justify-between gap-6 border-b border-foreground/20 pb-3 mb-2">
              <h2 className="text-xl sm:text-3xl font-mono font-bold tracking-tight leading-none pb-0.5">
                Engineering principles
              </h2>
              <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-muted-foreground shrink-0 pb-1">
                Non-negotiable
              </span>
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

        {/* Quiet closing line */}
        <section className="px-6 sm:px-12 lg:px-20 pb-24 sm:pb-32">
          <motion.div {...reveal} className="text-backdrop px-8 py-6 sm:px-10 sm:py-8 max-w-5xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm font-mono text-foreground/70">
              Have a specific technical challenge?
              <span className="text-muted-foreground"> Tell us the constraints. We&apos;ll tell you what will work.</span>
            </p>
            <Link
              href="/contact"
              className="group inline-flex items-center gap-2 text-sm font-mono text-accent underline-offset-4 hover:underline cursor-pointer shrink-0"
            >
              Talk to an engineer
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