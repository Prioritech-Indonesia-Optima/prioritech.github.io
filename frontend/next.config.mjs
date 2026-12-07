/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  compiler: {
    // Remove console.log in production
    removeConsole: process.env.NODE_ENV === 'production' ? {
      exclude: ['error', 'warn'],
    } : false,
  },
  // Optimize production builds
  compress: true,
  // Enable experimental features for better tree shaking
  experimental: {
    optimizePackageImports: ['framer-motion', 'lucide-react', '@radix-ui/react-accordion', '@radix-ui/react-dialog', '@radix-ui/react-tooltip'],
    optimizeCss: true,
  },
  // Disable source maps in production
  productionBrowserSourceMaps: false,
  // NOTE: a custom splitChunks `vendor` cacheGroup with chunks:'all' used to
  // live here. It collapsed every node_modules dependency into shared vendor
  // chunks attached to ALL page entries (~1.5 MB on every route, even
  // /_not-found), destroying per-route code splitting. Next.js' default
  // splitting is used instead — do not reintroduce a global vendor group.
}

export default nextConfig
