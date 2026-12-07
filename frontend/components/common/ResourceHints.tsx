/**
 * Resource hints component for performance optimization.
 *
 * Provides preconnect and dns-prefetch hints to browsers for faster
 * resource loading.
 *
 * Note: the navbar/splash logos are plain <img fetchPriority="high"> elements,
 * so Next.js already emits matching image preload hints automatically —
 * no manual logo preload needed here.
 */

export function ResourceHints() {
  return (
    <>
      {/* Preconnect to Vercel Analytics */}
      <link rel="preconnect" href="https://vitals.vercel-insights.com" />
      <link rel="dns-prefetch" href="https://vitals.vercel-insights.com" />
    </>
  )
}
