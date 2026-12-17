/** @type {import('next').NextConfig} */
const nextConfig = {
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
