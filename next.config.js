/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'],
  },
  async rewrites() {
    return [
      // The AIGIS product site is a static Vite build in public/aigis.
      { source: '/aigis', destination: '/aigis/index.html' },
      // The AIGIS pitch deck: a self-contained page, kept out of search results.
      { source: '/aigis/deck', destination: '/aigis-deck/index.html' },
    ]
  },
}

module.exports = nextConfig
