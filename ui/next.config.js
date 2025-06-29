/** @type {import('next').NextConfig} */
const nextConfig = {
    output: 'export',
    // distDir: 'dist'
}

// module.exports = nextConfig

module.exports = {
    async rewrites() {
      return [
        {
          source: '/auth/:path*',
          destination: 'http://localhost:9000/:path*'
          // destination: 'https://openodha.animeshchouhan.com/auth/:path*' // Proxy to Backend
        }
      ]
    }
  }