"use client"

import { useEffect, useRef, useState } from "react"
import { SCENE_CONFIGS } from "./sceneConfigs"
import { measureSceneStepStarts } from "./sceneSteps"

export function PageScene({ pageId, onProgress }: { pageId: string; onProgress?: (p: number) => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    // three.js is ~550KB minified — importing it eagerly blocks first paint of
    // the whole page. Load it after mount so text/content render immediately,
    // then fade the canvas in (no pop).
    let disposed = false
    let scene: import("./AssemblyScene").AssemblyScene | null = null
    let cleanup: (() => void) | null = null
    const config = SCENE_CONFIGS[pageId] ?? SCENE_CONFIGS.home

    import("./AssemblyScene").then(({ AssemblyScene }) => {
      if (disposed) return
      const canvas = canvasRef.current
      if (!canvas) return
      scene = new AssemblyScene(canvas, config)
      if (onProgress) scene.setOnProgress(onProgress)

      // Total scrollable distance is cached and only refreshed on resize /
      // content changes — reading document.scrollHeight inside the scroll
      // handler forces a synchronous layout every frame.
      let total = 0
      const syncBounds = () => {
        total = document.documentElement.scrollHeight - window.innerHeight
        const starts = measureSceneStepStarts()
        if (starts && scene && starts.length === config.chapters.length) scene.setChapterBounds(starts)
      }

      let raf = 0
      const onScroll = () => {
        cancelAnimationFrame(raf)
        raf = requestAnimationFrame(() => {
          if (scene) scene.setScroll(total > 0 ? window.scrollY / total : 0)
        })
      }
      syncBounds()
      onScroll()
      window.addEventListener("scroll", onScroll, { passive: true })

      let resizeRaf = 0
      const onResize = () => {
        cancelAnimationFrame(resizeRaf)
        resizeRaf = requestAnimationFrame(syncBounds)
      }
      window.addEventListener("resize", onResize)
      const ro = new ResizeObserver(onResize)
      ro.observe(document.documentElement)
      document.fonts?.ready.then(syncBounds).catch(() => {})
      const settle = setTimeout(syncBounds, 800)

      cleanup = () => {
        window.removeEventListener("scroll", onScroll)
        window.removeEventListener("resize", onResize)
        cancelAnimationFrame(raf)
        cancelAnimationFrame(resizeRaf)
        clearTimeout(settle)
        ro.disconnect()
        scene?.dispose()
      }
      setReady(true)
    })

    return () => {
      disposed = true
      cleanup?.()
    }
  }, [pageId, onProgress])

  return (
    <canvas
      ref={canvasRef}
      className={`fixed inset-0 w-full h-full z-0 transition-opacity duration-500 ${ready ? "opacity-100" : "opacity-0"}`}
      aria-hidden="true"
    />
  )
}
