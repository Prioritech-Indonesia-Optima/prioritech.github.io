/**
 * Resource hints component for performance optimization.
 * 
 * Provides preconnect, dns-prefetch, and preload hints to browsers
 * for faster resource loading.
 */

export function ResourceHints() {
  return (
    <>
      {/* Preload the splash screen logo — the only image the first paint needs.
          (Previously preloaded /logos/new/Asset 10.png, which nothing uses.) */}
      <link
        rel="preload"
        href="/prioritech-logo-navbar.webp"
        as="image"
        type="image/webp"
      />
    </>
  )
}
