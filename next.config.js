/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/collaborations/rafael',
        destination: '/collaborations/elida-y-rafa',
        permanent: true,
      },
    ]
  },
}

module.exports = nextConfig
