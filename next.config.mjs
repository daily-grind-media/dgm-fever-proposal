/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: '/bottger&associates', destination: '/bottger-associates', permanent: false },
      { source: '/bottger%26associates', destination: '/bottger-associates', permanent: false },
    ]
  },
}

export default nextConfig
